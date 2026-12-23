// HUD: a cena ocupa a tela, com mapa e orbes à direita, registro à esquerda e o console (vida, habilidades, menu) embaixo.
import { HEROES } from '../data/classes.js';
import { state, getStats, xpToNext, isVip, save, SKILL_SLOTS, ORB_IDS, FILTER_CLASSES, passivePoints } from '../game/state.js';
import { getBase, itemDisplayName, makeItem } from '../game/itemgen.js';
import { RARITIES, CLASSES, BASE_BY_ID } from '../data/items.js';
import { itemIcon } from './icons.js';
import { pixIcon } from './pixicons.js';
import { menuIcon } from './skin.js';
import { tex, texUrl } from '../gfx/textures.js';
import { showTooltip, hideTooltip } from './tooltip.js';
import { fmtNum, toggleInventory, toggleStash } from './inventory.js';
import { SKILLS } from '../data/skills.js';
import { toggleMarket, openExchange, orbPrice } from './market.js';
import { togglePassives } from './passives.js';
import { volume, setVolume, play } from '../audio/sound.js';
import { playerSheet } from '../gfx/sprites.js';

let game, world, overlay, ctx, mini, mctx, labelRects = [], drops = [], portraitSheet = null;
const $ = (id) => document.getElementById(id);
const orbItem = Object.fromEntries(ORB_IDS.map((id) => [id, makeItem(id, 'currency', 1)]));

export function orbTotals() {
  const c = {};
  for (const l of [state.inventory, ...state.stash.tabs.map((t) => t.items)]) for (const it of l) if (orbItem[it.base]) c[it.base] = (c[it.base] || 0) + (it.stack || 1);
  return c;
}

const MENU = [
  ['btn-inv', 'Inventário', 'I', 'bag', () => toggleInventory()], ['btn-stash', 'Baú', 'B', 'chest', () => toggleStash()],
  ['btn-char', 'Atributos', 'C', 'helm', () => toggleChar()], ['btn-pass', 'Passivas', 'P', 'tree', () => togglePassives()],
  ['btn-filter', 'Filtro', 'L', 'funnel', () => toggleFilter()], ['btn-market', 'Mercado', 'M', 'scales', () => toggleMarket()],
  ['btn-opt', 'Opções', 'O', 'gear', () => toggleOptions()],
];
const FONT = '20px "Jersey 10", "Trebuchet MS", sans-serif';

let hooks = {};
export function initHud(g, h = {}) {
  hooks = h;
  game = g; world = g.world;
  $('menu').innerHTML = MENU.map(([id, n, k]) => `<button id="${id}" title="${n} (${k})" aria-label="${n}"><kbd>${k}</kbd><span>${n}</span></button>`).join('');
  MENU.forEach(([id, , , ico], i) => $(id).prepend(menuIcon(i) || pixIcon(ico)));
  $('btn-pass').insertAdjacentHTML('beforeend', '<em id="pass-pts" class="hidden"></em>');
  $('char').innerHTML = `
    <canvas id="portrait" width="96" height="96"></canvas>
    <div class="vitals">
      <div class="who"><b id="pf-name"></b><span id="pf-lvl"></span></div>
      <div class="bar life"><i></i><span id="life-txt"></span></div>
      <div class="bar es hidden"><i></i><span id="es-txt"></span></div>
      <div class="bar mana"><i></i><span id="mana-txt"></span></div>
    </div>`;
  $('hot').innerHTML = `
    <div class="slots">${['flask1', 'flask2'].map((k) => `<div class="flask-slot" data-slot="${k}"></div>`).join('')}${SKILL_SLOTS.map((k) => `<div class="sk-slot" data-slot="${k}"><div class="sk-ico"></div><div class="sk-cd"></div><span class="sk-cost"></span></div>`).join('')}</div>
    <div id="xp-txt"></div>`;
  $('purse').innerHTML = '<div title="Ouro"><i class="gold-ico"></i><b id="w-gold">0</b><small id="gold-h"></small></div><div title="Gemas"><i class="gem-ico"></i><b id="w-gems">0</b></div>';
  $('orb-x').innerHTML = '<span>Orbes</span><small id="orb-h"></small>';
  $('ui').insertAdjacentHTML('beforeend', '<div id="charpanel" class="panel hidden"></div><div id="options" class="panel hidden"></div><div id="filterpanel" class="panel hidden"></div>');
  overlay = $('overlay'); ctx = overlay.getContext('2d');
  mini = $('minimap'); mctx = mini.getContext('2d');
  new ResizeObserver(resize).observe($('stage'));
  resize();

  for (const [id, , , , fn] of MENU) $(id).onclick = fn;
  $('orb-x').onclick = () => openExchange();
  $('btn-town').onclick = () => game.requestTown();
  $('btn-farm').onclick = () => { state.area.farm = !state.area.farm; refresh(); };
  document.querySelectorAll('.sk-slot, .flask-slot').forEach((f) => {
    f.addEventListener('mousemove', (e) => { const it = state.equipment[f.dataset.slot]; if (it) showTooltip(it, e.clientX, e.clientY); });
    f.addEventListener('mouseleave', hideTooltip);
    f.onclick = () => toggleInventory(true);
  });
  $('orbs').addEventListener('mousemove', (e) => { const r = e.target.closest('[data-orb]'); if (r) showTooltip(orbItem[r.dataset.orb], e.clientX, e.clientY, { noVendor: true }); });
  $('orbs').addEventListener('mouseleave', hideTooltip);
  $('drops').addEventListener('mousemove', (e) => { const r = e.target.closest('[data-i]'); if (r && drops[r.dataset.i]) showTooltip(drops[r.dataset.i], e.clientX, e.clientY); });
  $('drops').addEventListener('mouseleave', hideTooltip);

  // passar o mouse no rótulo do loot mostra o card; clicar manda o personagem pegar
  overlay.addEventListener('mousemove', (e) => {
    const l = labelAt(e.offsetX, e.offsetY);
    overlay.style.cursor = l && !tex('interface/cursores') ? 'pointer' : '';
    overlay.classList.toggle('grab', !!l);
    if (l) showTooltip(l.item, e.clientX, e.clientY); else hideTooltip();
  });
  overlay.addEventListener('mouseleave', hideTooltip);
  overlay.addEventListener('wheel', (e) => { e.preventDefault(); world.setZoom(-Math.sign(e.deltaY)); }, { passive: false });
  overlay.addEventListener('click', (e) => {
    const l = labelAt(e.offsetX, e.offsetY);
    if (l) { l.wanted = true; game.player.lootTarget = null; game.player.path = null; }
  });
  refresh();
}

export function addDrop(item) {
  drops.unshift(item);
  drops = drops.slice(0, 14);
  renderDrops();
}
function renderDrops() {
  $('drops').innerHTML = drops.map((d, i) => `<div class="drop" data-i="${i}">${itemIcon(d)}<span style="color:${RARITIES[d.rarity].color}">${d.stack > 1 ? d.stack + 'x ' : ''}${itemDisplayName(d)}</span></div>`).join('');
}

function labelAt(x, y) {
  for (const r of labelRects) if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.loot;
  return null;
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio, 2), w = $('stage').clientWidth, h = $('stage').clientHeight;
  overlay.width = w * dpr; overlay.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

export function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2200);
}

export function addLog(text, color = '#c8c0b0') {
  const el = $('log');
  const d = document.createElement('div');
  d.textContent = text;
  d.style.color = color;
  el.appendChild(d);
  while (el.children.length > 60) el.firstChild.remove();
  if (!el.matches(':hover, :focus')) el.scrollTop = el.scrollHeight;
}

export function confirmDialog(msg, onYes) {
  const dlg = document.createElement('div');
  dlg.className = 'modal';
  dlg.innerHTML = `<div class="modal-box"><p style="white-space:pre-line">${msg}</p>
    <div class="modal-actions"><button class="primary" id="cf-y">Confirmar</button><button id="cf-n">Cancelar</button></div></div>`;
  document.body.appendChild(dlg);
  dlg.querySelector('#cf-y').onclick = () => { dlg.remove(); onYes(); };
  dlg.querySelector('#cf-n').onclick = () => dlg.remove();
}

// Quadro de abertura com o título por cima; sem a arte, só o título
export const introArt = () => (tex('interface/abertura') ? `<div class="intro-art"><img src="${texUrl('interface/abertura')}" alt=""><h2>Abismo de Cinzas</h2></div>` : '<h2>Abismo de Cinzas</h2>');
export function infoDialog(html, cls = '') {
  const dlg = document.createElement('div');
  dlg.className = 'modal';
  dlg.innerHTML = `<div class="modal-box ${cls}">${html}<div class="modal-actions"><button class="primary">OK</button></div></div>`;
  document.body.appendChild(dlg);
  dlg.querySelector('button').onclick = () => dlg.remove();
}

// ---------- Atualização lenta (texto, barras) ----------
const setText = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
export function refresh() {
  if (!overlay || !game.player) return;
  const s = getStats(), pl = state.player;
  $('mapbox').classList.toggle('hidden', game.inTown);
  setText('w-gold', fmtNum(pl.gold)); setText('w-gems', fmtNum(pl.gems));
  setText('area-name', game.areaTitle());
  setText('area-sub', game.inTown ? 'Guardando itens no baú' : `Área de nível ${state.area.level}, ${Math.round(world.exploredPct() * 100)}% explorada${game.wantTown ? '. Voltando ao acampamento' : ''}`);
  $('btn-town').disabled = game.inTown || game.wantTown;
  setText('btn-farm', state.area.farm ? 'No fim: repetir área' : 'No fim: avançar');
  $('btn-farm').title = state.area.farm ? 'Clique para voltar a avançar de área' : 'Clique para repetir a mesma área';
  $('btn-farm').classList.toggle('on', state.area.farm);
  // perfil
  setText('pf-name', pl.name); setText('pf-lvl', `Nível ${pl.level}, ${fmtNum(s.dps)} DPS`);
  drawPortrait();
  const pts = passivePoints();
  $('pass-pts').classList.toggle('hidden', pts <= 0);
  setText('pass-pts', String(pts));
  $('btn-pass').classList.toggle('alert', pts > 0);
  // habilidades e frascos
  document.querySelectorAll('.sk-slot').forEach((f) => {
    const gem = state.equipment[f.dataset.slot], key = gem ? gem.uid + ':' + gem.level : '-';
    if (f.dataset.key === key) return;
    f.dataset.key = key;
    f.querySelector('.sk-ico').innerHTML = gem ? itemIcon(gem) : '';
    f.querySelector('.sk-cost').textContent = gem ? gem.level : '';
    f.classList.toggle('empty', !gem);
  });
  document.querySelectorAll('#hot .flask-slot').forEach((f) => {
    const it = state.equipment[f.dataset.slot], key = it ? it.uid + ':' + it.charges : '-';
    if (f.dataset.key === key) return;
    f.dataset.key = key;
    if (!it) { f.innerHTML = ''; return; }
    const fb = getBase(it).flask;
    f.innerHTML = itemIcon(it) + `<div class="charges"><div style="height:${Math.round(((it.charges || 0) / fb.max) * 100)}%"></div></div>`;
    f.classList.toggle('empty', (it.charges || 0) < fb.use);
  });
  const rt = state.rates;
  setText('gold-h', rt.gold ? `${fmtNum(rt.gold * 3600)}/h` : '');
  setText('orb-h', rt.xp ? `${(rt.orbs * 3600).toFixed(0)}/h` : 'Negociar');
  // orbes
  const tot = orbTotals();
  $('orbs').innerHTML = ORB_IDS.map((id) => `<div class="orb-row ${tot[id] ? '' : 'zero'}" data-orb="${id}">${itemIcon(orbItem[id])}<span>${BASE_BY_ID[id].name.replace('Orbe ', '')}</span><b>${tot[id] || 0}</b><small><i class="gem-ico"></i>${orbPrice(id).toFixed(id === 'c_frag' || id === 'c_aug' ? 2 : 1)}</small></div>`).join('');
  // bônus
  const left = (t) => { const m = Math.ceil((t - Date.now()) / 60000); return m > 1440 ? Math.ceil(m / 1440) + ' dias' : m + ' min'; };
  const bs = [];
  if (isVip()) bs.push(['VIP: +25% XP e ouro', state.boosts.vipUntil]);
  if (Date.now() < state.boosts.rarityUntil) bs.push(['Lanterna: +50% raridade', state.boosts.rarityUntil]);
  if (Date.now() < state.boosts.xpUntil) bs.push(['Tomo: +50% XP', state.boosts.xpUntil]);
  $('boosts').innerHTML = bs.map(([n, t]) => `<div class="boost"><span>${n}</span><b>${left(t)}</b></div>`).join('') ;
  const xpN = xpToNext(pl.level);
  document.querySelector('#xpbar i').style.width = (pl.xp / xpN) * 100 + '%';
  setText('xp-txt', `${fmtNum(pl.xp)} / ${fmtNum(xpN)} XP para o nível ${pl.level + 1}${rt.xp ? ` (${fmtNum(rt.xp * 3600)}/h)` : ''}`);
  if (!$('charpanel').classList.contains('hidden')) renderChar();
}

function drawPortrait() {
  const sh = playerSheet(state.equipment, state.player.cls);
  if (sh === portraitSheet) return;
  portraitSheet = sh;
  const c = $('portrait').getContext('2d');
  c.imageSmoothingEnabled = false;
  c.clearRect(0, 0, 96, 96);
  c.drawImage(sh.img, sh.ox - 15, sh.oy - 35, 32, 32, 0, 0, 96, 96);
}

// ---------- Atualização por frame ----------
export function frame() {
  const s = getStats(), pl = state.player, p = game.player;
  const bar = (sel, v, max) => { document.querySelector(sel + ' i').style.width = Math.max(0, Math.min(1, v / max)) * 100 + '%'; };
  bar('.bar.life', pl.life, s.life); setText('life-txt', `Vida ${Math.ceil(pl.life)} / ${s.life}`);
  document.querySelector('.bar.es').classList.toggle('hidden', !s.es);
  if (s.es) { bar('.bar.es', pl.es, s.es); setText('es-txt', `Escudo ${Math.ceil(pl.es)} / ${s.es}`); }
  bar('.bar.mana', pl.mana || 0, s.mana); setText('mana-txt', `Mana ${Math.floor(pl.mana || 0)} / ${s.mana}`);
  document.querySelectorAll('.sk-slot').forEach((f) => {
    const gem = state.equipment[f.dataset.slot];
    if (!gem || !p) { f.querySelector('.sk-cd').style.height = '0'; return; }
    const sk = SKILLS[getBase(gem).skill];
    f.querySelector('.sk-cd').style.height = (Math.max(0, p.cd[f.dataset.slot] || 0) / (sk.cd / s.cdr)) * 100 + '%';
    f.classList.toggle('nomana', (pl.mana || 0) < sk.mana(gem.level) * s.manaCost);
  });
  const b = game.boss, showB = !game.inTown && b && b.aggro && b.hp > 0;
  $('bossbar').classList.toggle('hidden', !showB);
  if (showB) { $('bossbar').querySelector('b').textContent = b.name; $('bossbar').querySelector('i').style.width = (b.hp / b.maxHp) * 100 + '%'; }
  drawOverlay();
}

const headH = (e) => ({ brute: 4.4, spider: 2, ghoul: 2.7, wraith: 4, sentinel: 4.4 }[e.type] || 3.7) * (e.tier === 'rare' ? 1.2 : 1);
function outlined(t, x, y) { ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(t, x, y); ctx.fillText(t, x, y); }
function drawOverlay() {
  const W = overlay.clientWidth, H = overlay.clientHeight;
  ctx.clearRect(0, 0, W, H);
  labelRects = [];
  // rótulos de loot
  ctx.font = FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const used = [];
  for (const l of game.loot) {
    if (!world.isSeen(l.x, l.y)) continue;
    if (l.action === 'hide') continue;
    const p = world.toScreen(l.x, l.y, 0.5);
    const name = (l.item.stack > 1 ? l.item.stack + 'x ' : '') + itemDisplayName(l.item);
    const w = ctx.measureText(name).width + 12, h = 22;
    let y = p.y - 16;
    for (let k = 0; k < 6 && used.some((r) => Math.abs(r.x - p.x) < (r.w + w) / 2 && Math.abs(r.y - y) < h); k++) y -= h + 2;
    used.push({ x: p.x, y, w });
    const color = RARITIES[l.item.rarity].color;
    ctx.fillStyle = l.item.rarity === 'unique' ? 'rgba(40,18,4,.92)' : 'rgba(0,0,0,.82)';
    ctx.fillRect(p.x - w / 2, y - h / 2, w, h);
    ctx.strokeStyle = color; ctx.globalAlpha = l.item.rarity === 'normal' ? 0.25 : 0.8;
    ctx.strokeRect(p.x - w / 2 + 0.5, y - h / 2 + 0.5, w - 1, h - 1);
    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.fillText(name, p.x, y + 1);
    labelRects.push({ x: p.x - w / 2, y: y - h / 2, w, h, loot: l });
  }
  // nomes no acampamento
  if (game.inTown && game.town) {
    ctx.font = FONT;
    for (const t of Object.values(game.town)) {
      const p = world.toScreen(t.x, t.y, 3.2);
      const w = ctx.measureText(t.label).width + 14;
      ctx.fillStyle = 'rgba(0,0,0,.7)';
      ctx.fillRect(p.x - w / 2, p.y - 11, w, 22);
      ctx.fillStyle = '#e8d8a8';
      ctx.fillText(t.label, p.x, p.y + 1);
    }
  }
  // barras de vida dos inimigos
  for (const e of game.enemies) {
    if (e.hp <= 0 || !e.aggro || e.tier === 'boss' || !world.isVisible(e.x, e.y)) continue;
    const p = world.toScreen(e.x, e.y, headH(e));
    const w = e.tier === 'boss' ? 90 : e.tier === 'rare' ? 64 : 42;
    ctx.fillStyle = 'rgba(0,0,0,.75)';
    ctx.fillRect(p.x - w / 2 - 1, p.y - 1, w + 2, 6);
    ctx.fillStyle = e.tier === 'boss' ? '#d04010' : e.tier === 'rare' ? '#c0a020' : '#b02020';
    ctx.fillRect(p.x - w / 2, p.y, w * (e.hp / e.maxHp), 4);
    if (e.tier !== 'normal') {
      ctx.font = FONT;
      ctx.fillStyle = e.tier === 'boss' ? '#ff9040' : '#ffff77';
      outlined(e.name, p.x, p.y - 32);
      ctx.fillStyle = '#b8b0d8'; ctx.font = FONT;
      outlined(e.mods.map((m) => m.name).join(' · '), p.x, p.y - 13);
    }
  }
  // números flutuantes
  for (const f of game.floats) {
    if (f.t < 0) continue;
    const p = world.toScreen(f.x, f.y, 2);
    const a = Math.max(0, 1 - f.t / 1.1);
    ctx.globalAlpha = a;
    ctx.font = `${Math.round(f.size * 1.35)}px "Jersey 10", sans-serif`;
    ctx.lineWidth = 3; ctx.strokeStyle = '#000';
    ctx.strokeText(f.text, p.x, p.y - f.t * 40);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, p.x, p.y - f.t * 40);
  }
  ctx.globalAlpha = 1;
  // morte
  if (game.player.dead) {
    ctx.fillStyle = 'rgba(60,0,0,.35)';
    ctx.fillRect(0, 0, W, H);
    ctx.font = '72px "Jacquard 24", Georgia, serif';
    ctx.fillStyle = '#c02020';
    ctx.fillText('Você morreu', W / 2, H / 2 - 40);
    ctx.font = FONT;
    ctx.fillStyle = '#ccc';
    ctx.fillText(`Renascendo em ${Math.max(0, 3 - game.player.deadT).toFixed(1)}s`, W / 2, H / 2);
  }
}

// ---------- Minimapa ----------
export function drawMinimap() {
  const S = 192;
  const w = world;
  const sc = 3; // pixels por tile
  const icons = tex('interface/minimapa');
  const mark = (i, x, y) => { if (icons) mctx.drawImage(icons, i * 8, 0, 8, 8, Math.round(x * sc + 1.5) - 4, Math.round(y * sc + 1.5) - 4, 8, 8); return !!icons; };
  mctx.clearRect(0, 0, S, S);
  mctx.save();
  mctx.translate(S / 2, S / 2);
  mctx.translate(-game.player.x * sc, -game.player.y * sc);
  for (let y = 0; y < w.H; y++) for (let x = 0; x < w.W; x++) {
    const i = y * w.W + x;
    if (!w.seen[i]) continue;
    mctx.fillStyle = w.g[i] ? (w.vis[i] > 0 ? 'rgba(190,170,140,.55)' : 'rgba(140,125,105,.35)') : 'rgba(220,200,160,.85)';
    if (w.g[i]) mctx.fillRect(x * sc, y * sc, sc, sc);
    else mctx.fillRect(x * sc, y * sc, sc, sc);
  }
  for (const e of game.enemies) {
    if (e.hp <= 0 || !w.isVisible(e.x, e.y)) continue;
    if (e.tier !== 'normal' && mark(e.tier === 'boss' ? 3 : 2, e.x, e.y)) continue;
    mctx.fillStyle = e.tier === 'boss' ? '#ff8030' : e.tier === 'rare' ? '#ffff60' : '#e03030';
    mctx.fillRect(e.x * sc - 1, e.y * sc - 1, 3, 3);
  }
  if (w.isSeen(game.portal.x, game.portal.y) && !mark(game.portalOpen ? 4 : 5, game.portal.x, game.portal.y)) {
    mctx.fillStyle = game.portalOpen ? '#60a0ff' : '#666';
    mctx.beginPath(); mctx.arc(game.portal.x * sc + 1.5, game.portal.y * sc + 1.5, 4, 0, 7); mctx.fill();
  }
  if (!mark(0, game.player.x, game.player.y)) {
    mctx.fillStyle = '#40ff60';
    mctx.beginPath(); mctx.arc(game.player.x * sc + 1.5, game.player.y * sc + 1.5, 3, 0, 7); mctx.fill();
  }
  mctx.restore();
  $('mini-pct').textContent = game.portalOpen ? 'Portal aberto' : '';
}

// ---------- Painel de personagem ----------
function toggleChar(force) {
  const p = $('charpanel');
  const show = force ?? p.classList.contains('hidden');
  p.classList.toggle('hidden', !show);
  if (show) renderChar();
}
export { toggleChar };

function renderChar() {
  const s = getStats();
  const pl = state.player;
  const hero = HEROES[pl.cls];
  const row = (k, v, c = '') => `<div class="cs-row"><span>${k}</span><b class="${c}">${v}</b></div>`;
  const rng = (r) => (r ? `${r[0]}-${r[1]}` : null);
  $('charpanel').innerHTML = `
    <div class="panel-title"><span>Atributos</span><button class="close">✕</button></div>
    <div class="cs">
      ${row(hero ? hero.name : pl.name, `Nível ${pl.level}`)}
      ${hero ? `<p class="cs-note">${hero.bonus()}</p>` : ''}
      <div class="cs-h">Básicos</div>
      ${row('Força', s.str, 'c-str')}${row('Destreza', s.dex, 'c-dex')}${row('Inteligência', s.int, 'c-int')}
      <div class="cs-h">Defesa</div>
      ${row('Vida', s.life)}${row('Escudo de Energia', s.es)}${row('Armadura', s.armour)}${row('Avaliação de Evasão', s.evasion)}
      ${row('Regeneração de Vida', s.regen.toFixed(1) + '/s')}
      ${row('Resistência a Fogo', s.res_fire + '%', 'c-fire')}${row('Resistência a Gelo', s.res_cold + '%', 'c-cold')}
      ${row('Resistência a Raio', s.res_light + '%', 'c-light')}${row('Resistência a Caos', s.res_chaos + '%', 'c-chaos')}
      <div class="cs-h">Ataque</div>
      ${row('DPS estimado', s.dps)}${row(s.style === 'magic' ? 'Dano Mágico' : 'Dano Físico', rng(s.phys))}
      ${s.fire ? row('Dano de Fogo', rng(s.fire), 'c-fire') : ''}${s.cold ? row('Dano de Gelo', rng(s.cold), 'c-cold') : ''}${s.light ? row('Dano de Raio', rng(s.light), 'c-light') : ''}
      ${row('Ataques por segundo', s.aps.toFixed(2))}${row('Chance de Crítico', s.crit.toFixed(2) + '%')}${row('Multiplicador Crítico', s.critMulti + '%')}
      ${row('Precisão', s.acc)}${row('Alcance', s.ranged ? 'À distância' : 'Corpo a corpo')}
      <div class="cs-h">Outros</div>
      ${row('Velocidade de Movimento', '+' + s.ms + '%')}${row('Raridade de Itens', '+' + s.rarity + '%')}${row('Raio de Luz', '+' + s.lightRadius + '%')}
      ${row('Vida por abate', s.lifeOnKill)}${row('Dano mágico', '+' + Math.round(s.spellInc) + '%')}${row('Recarga de habilidades', '+' + Math.round((s.cdr - 1) * 100) + '%')}
      <div class="cs-h">Registro</div>
      ${row('Abates', state.stats.kills)}${row('Orbes encontrados', state.stats.orbsFound)}${row('Mortes', state.stats.deaths)}${row('Mapas concluídos', state.stats.mapsDone)}${row('Melhor área', state.area.best)}
    </div>`;
  $('charpanel').querySelector('.close').onclick = () => toggleChar(false);
}

export function toggleOptions() {
  const p = $('options');
  const show = p.classList.contains('hidden');
  p.classList.toggle('hidden', !show);
  if (!show) return;
  const st = state.settings;
  p.innerHTML = `
    <div class="panel-title"><span>Opções</span><button class="close">✕</button></div>
    <label class="op-vol">Efeitos <input type="range" min="0" max="100" step="5" data-vol="fx" value="${volume.fx}"><output>${volume.fx}%</output></label>
    <label class="op-vol">Ambiente <input type="range" min="0" max="100" step="5" data-vol="amb" value="${volume.amb}"><output>${volume.amb}%</output></label>
    <div class="op-note">O que pegar, vender e guardar fica no Filtro de Loot (L).</div>
    <label>Área atual <input type="number" id="op-area" min="1" max="${state.area.best}" value="${state.area.level}"> <small>(até ${state.area.best})</small></label>
    <div class="modal-actions">
      <button id="op-go">Ir para a área</button>
      <button id="op-save">Salvar agora</button>
      <button id="op-chars">Personagens e conta</button>
    </div>`;
  p.querySelector('.close').onclick = () => p.classList.add('hidden');
  p.querySelectorAll('[data-vol]').forEach((r) => {
    r.oninput = () => { setVolume(r.dataset.vol, +r.value); r.nextElementSibling.textContent = r.value + '%'; };
    r.onchange = () => { if (r.dataset.vol === 'fx') play('orb'); };
  });
  p.querySelector('#op-go').onclick = () => {
    const v = Math.max(1, Math.min(state.area.best, +p.querySelector('#op-area').value || 1));
    state.area.level = v;
    game.startMap();
    refresh();
  };
  p.querySelector('#op-save').onclick = () => { save(); toast('Jogo salvo.'); };
  p.querySelector('#op-chars').onclick = () => { p.classList.add('hidden'); hooks.openRoster(); };
}

// ---------- Filtro de loot ----------
export function toggleFilter(force) {
  const p = $('filterpanel');
  const show = force ?? p.classList.contains('hidden');
  p.classList.toggle('hidden', !show);
  if (show) renderFilter();
}

const PRESETS = {
  all: ['Pegar tudo', { normal: 'pick', magic: 'pick', rare: 'pick', unique: 'pick', gem: 'pick' }],
  std: ['Equilibrado', { normal: 'show', magic: 'pick', rare: 'pick', unique: 'pick', gem: 'pick' }],
  strict: ['Rigoroso', { normal: 'hide', magic: 'hide', rare: 'pick', unique: 'pick', gem: 'pick' }],
  orbs: ['Só orbes', { normal: 'hide', magic: 'hide', rare: 'hide', unique: 'pick', gem: 'hide' }],
};

function renderFilter() {
  const p = $('filterpanel'), f = state.settings.filter, top = p.querySelector('.lf')?.scrollTop || 0;
  const NAMES = { hide: 'Ocultar', show: 'Mostrar', pick: 'Pegar' };
  const opt = (path, cur) => `<div class="lf-opts">${['hide', 'show', 'pick'].map((a) => `<button data-p="${path}" data-a="${a}" class="${cur === a ? 'on' : ''}">${NAMES[a]}</button>`).join('')}</div>`;
  const lvl = (k) => (k in f.minIlvl ? `<label class="lf-min">nível mín. <input type="number" min="0" max="100" data-min="${k}" value="${f.minIlvl[k]}"></label>` : k === 'gem' ? `<label class="lf-min">nível mín. <input type="number" min="1" max="20" data-min="gem" value="${f.gemMinLevel}"></label>` : '<span class="lf-min"></span>');
  const rows = [['normal', 'Normais'], ['magic', 'Mágicos'], ['rare', 'Raros'], ['unique', 'Únicos'], ['gem', 'Gemas']];
  p.innerHTML = `
    <div class="panel-title"><span>Filtro de Loot</span><button class="close" aria-label="Fechar">✕</button></div>
    <div class="lf">
      <div class="lf-row"><span>Modelos prontos</span><div class="lf-opts">${Object.entries(PRESETS).map(([k, [n]]) => `<button data-preset="${k}">${n}</button>`).join('')}</div></div>
      <div class="lf-h">Itens no chão</div>
      ${rows.map(([k, n]) => `<div class="lf-row"><span style="color:${RARITIES[k].color}">${n}</span>${lvl(k)}${opt(k, f[k])}</div>`).join('')}
      <div class="lf-note">Ocultar: nem aparece. Mostrar: aparece com nome, mas fica no chão. Pegar: o personagem vai buscar.</div>
      <div class="lf-h">Orbes</div>
      ${ORB_IDS.map((id) => `<div class="lf-row"><span class="lf-orb">${itemIcon(orbItem[id])}${BASE_BY_ID[id].name}</span>${opt('orbs.' + id, f.orbs[id])}</div>`).join('')}
      <div class="lf-h">Tipos de equipamento que ele pega</div>
      <div class="lf-cats">${FILTER_CLASSES.map((k) => `<label class="chk"><input type="checkbox" data-cls="${k}" ${f.classes[k] ? 'checked' : ''}> ${CLASSES[k].name}</label>`).join('')}</div>
      <div class="lf-h">Vender no Acampamento</div>
      ${[['sellNormal', 'Itens normais'], ['sellMagic', 'Itens mágicos'], ['sellWorse', 'Raros piores que o que você usa']].map(([k, n]) => `<label class="chk"><input type="checkbox" data-sell="${k}" ${f[k] ? 'checked' : ''}> ${n}</label>`).join('')}
      <div class="lf-row"><span>Voltar quando o inventário estiver</span><span><input type="range" id="lf-town" min="50" max="100" step="5" value="${f.townAt}"> <b id="lf-town-v">${f.townAt}%</b></span></div>
    </div>`;
  p.querySelector('.lf').scrollTop = top;
  p.querySelector('.close').onclick = () => toggleFilter(false);
  const done = () => { game.refreshLootFilter(); renderFilter(); };
  p.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => { const [k, sub] = b.dataset.p.split('.'); if (sub) f[k][sub] = b.dataset.a; else f[k] = b.dataset.a; done(); }));
  p.querySelectorAll('[data-preset]').forEach((b) => (b.onclick = () => { Object.assign(f, PRESETS[b.dataset.preset][1]); for (const id of ORB_IDS) f.orbs[id] = 'pick'; done(); toast(`Filtro: ${PRESETS[b.dataset.preset][0]}`); }));
  p.querySelectorAll('[data-min]').forEach((i) => (i.onchange = () => { const v = Math.max(0, +i.value || 0); if (i.dataset.min === 'gem') f.gemMinLevel = Math.max(1, v); else f.minIlvl[i.dataset.min] = v; done(); }));
  p.querySelectorAll('[data-cls]').forEach((c) => (c.onchange = () => { f.classes[c.dataset.cls] = c.checked; game.refreshLootFilter(); }));
  p.querySelectorAll('[data-sell]').forEach((c) => (c.onchange = () => { f[c.dataset.sell] = c.checked; }));
  p.querySelector('#lf-town').oninput = (e) => { f.townAt = +e.target.value; p.querySelector('#lf-town-v').textContent = f.townAt + '%'; };
}
