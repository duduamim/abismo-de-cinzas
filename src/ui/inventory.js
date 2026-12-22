// Inventário (equipamentos + gemas + grade 12x8) e Baú com abas (12x12).
// As duas grades compartilham o mesmo "item na mão": dá para arrastar entre elas.
import { CLASSES } from '../data/items.js';
import {
  state, INV_W, INV_H, STASH_W, STASH_H, invC, stashC, fitsC, itemsInRectC, addToC, removeFromC, findSpotC,
  addToInventory, slotAccepts, markDirty, itemRect, depositAll, SKILL_SLOTS, upgradeInfo, equipBest, stow,
} from '../game/state.js';
import { getBase, applyCurrency, vendorPrice, itemDisplayName } from '../game/itemgen.js';
import { iconSVG } from './icons.js';
import { showTooltip, hideTooltip } from './tooltip.js';

const CELL = 34;
// posição dos espaços em células (x, y, w, h)
const SLOT_LAYOUT = {
  weapon: [0.4, 0.4, 2, 4], offhand: [9.6, 0.4, 2, 4],
  helmet: [5, 0.2, 2, 2], amulet: [7.4, 1.0, 1, 1],
  body: [5, 2.4, 2, 3], ring1: [3.6, 3.2, 1, 1], ring2: [7.4, 3.2, 1, 1],
  gloves: [1.6, 5.0, 2, 2], boots: [8.4, 5.0, 2, 2],
  belt: [5, 5.8, 2, 1], flask1: [3.9, 5.5, 1, 2], flask2: [7.1, 5.5, 1, 2],
  skill1: [3.7, 8.0, 1, 1], skill2: [4.9, 8.0, 1, 1], skill3: [6.1, 8.0, 1, 1], skill4: [7.3, 8.0, 1, 1],
};
const SLOT_HINT = {
  weapon: 'Arma', offhand: 'Mão Secundária', helmet: 'Elmo', amulet: 'Amuleto', body: 'Armadura', ring1: 'Anel', ring2: 'Anel',
  gloves: 'Luvas', boots: 'Botas', belt: 'Cinto', flask1: 'Frasco', flask2: 'Frasco',
  skill1: 'Gema', skill2: 'Gema', skill3: 'Gema', skill4: 'Gema',
};

let invPanel, stashPanel, equipEl, heldEl, hooks = {};
let held = null; // { item, from: 'grid'|'slot', slot }
let applying = null; // { item, getC } moeda em uso
let pickHandler = null; // usado pelo mercado
const mouse = { x: 0, y: 0 };
const views = {}; // 'inv' | 'stash' -> { el, getC }

export function initInventory(h) {
  hooks = h;
  // ----- Inventário -----
  invPanel = document.createElement('div');
  invPanel.id = 'inventory';
  invPanel.className = 'panel hidden';
  invPanel.innerHTML = `
    <div class="panel-title"><span>Inventário</span><button class="close" title="Fechar (I)">✕</button></div>
    <div class="equip" style="width:${INV_W * CELL}px;height:${9.2 * CELL}px">
      <div class="skills-label" style="top:${8.0 * CELL - 16}px">Habilidades</div>
    </div>
    <div class="inv-currency"><span class="fill-txt" id="inv-fill"></span><span class="gold-ico"></span><b id="inv-gold">0</b><span class="gem-ico"></span><b id="inv-gems">0</b></div>
    <div class="grid" data-view="inv" style="width:${INV_W * CELL}px;height:${INV_H * CELL}px"></div>
    <div class="inv-actions">
      <button id="inv-best" class="primary" title="Equipa as melhores peças do inventário e do baú, sem trocar entre arco e corpo a corpo">Equipar melhores</button>
      <button id="inv-sell" title="Segure um item e clique aqui para vender">Vender segurado</button>
      <button id="inv-sort">Organizar</button>
      <button id="inv-stash">Baú <kbd>B</kbd></button>
    </div>
    <div class="inv-help">Clique: pegar/soltar · Ctrl+clique: equipar ou mover para o baú · Botão direito no orbe: usar · Shift: comparar</div>`;
  document.getElementById('ui').appendChild(invPanel);
  equipEl = invPanel.querySelector('.equip');
  invPanel.querySelector('.close').onclick = () => toggleInventory(false);

  // ----- Baú -----
  stashPanel = document.createElement('div');
  stashPanel.id = 'stash';
  stashPanel.className = 'panel hidden';
  stashPanel.innerHTML = `
    <div class="panel-title"><span>Baú</span><button class="close" title="Fechar (B)">✕</button></div>
    <div class="stash-tabs"></div>
    <div class="grid" data-view="stash" style="width:${STASH_W * CELL}px;height:${STASH_H * CELL}px"></div>
    <div class="inv-actions">
      <button id="st-deposit" title="Guarda todo o inventário no baú">Guardar tudo</button>
      <button id="st-sort">Organizar aba</button>
    </div>
    <div class="inv-help">Ctrl+clique move entre o baú e o inventário. O personagem guarda tudo sozinho quando o inventário enche.</div>`;
  document.getElementById('ui').appendChild(stashPanel);
  stashPanel.querySelector('.close').onclick = () => toggleStash(false);

  setupGrid('inv', invPanel.querySelector('.grid'), invC);
  setupGrid('stash', stashPanel.querySelector('.grid'), () => stashC());

  heldEl = document.createElement('div');
  heldEl.id = 'held';
  document.body.appendChild(heldEl);

  invPanel.querySelector('#inv-sell').onclick = () => {
    if (!held) return hooks.toast('Segure um item primeiro.');
    const g = vendorPrice(held.item);
    state.player.gold += g;
    hooks.log(`Vendeu ${itemDisplayName(held.item)} por ${g} ouro.`, '#e0c060');
    held = null;
    changed();
  };
  invPanel.querySelector('#inv-best').onclick = () => {
    const n = equipBest();
    hooks.toast(n ? `${n} ${n === 1 ? 'peça trocada' : 'peças trocadas'}.` : 'Você já usa o melhor que tem.');
    changed();
  };
  invPanel.querySelector('#inv-sort').onclick = () => sortContainer(invC());
  invPanel.querySelector('#inv-stash').onclick = () => toggleStash();
  stashPanel.querySelector('#st-sort').onclick = () => sortContainer(stashC());
  stashPanel.querySelector('#st-deposit').onclick = () => {
    const n = depositAll();
    hooks.log(`Guardou ${n} itens no baú.`, '#c8b088');
    changed();
  };

  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; positionHeld(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { cancelHeld(); cancelApply(); } });
  // botão direito fora das grades cancela o uso da moeda
  window.addEventListener('contextmenu', (e) => {
    if (!applying || e.target.closest?.('.grid')) return;
    e.preventDefault();
    cancelApply();
  });
  render();
}

function sortContainer(c) {
  const items = [...c.items].sort((a, b) => {
    const A = getBase(a), B = getBase(b);
    return (B.w * B.h - A.w * A.h) || A.cls.localeCompare(B.cls) || a.rarity.localeCompare(b.rarity);
  });
  c.items.length = 0;
  for (const it of items) addToC(c, it);
  changed();
}

export function toggleInventory(force) {
  const show = force ?? invPanel.classList.contains('hidden');
  invPanel.classList.toggle('hidden', !show);
  if (show) render(); else { cancelHeld(); cancelApply(); hideTooltip(); }
}
export function toggleStash(force) {
  const show = force ?? stashPanel.classList.contains('hidden');
  stashPanel.classList.toggle('hidden', !show);
  if (show) { hooks.onStashOpen?.(); toggleInventory(true); render(); } else { hideTooltip(); }
}
export const isInventoryOpen = () => !invPanel.classList.contains('hidden');
const isStashOpen = () => !stashPanel.classList.contains('hidden');
export function setPickHandler(fn) { pickHandler = fn; invPanel.classList.toggle('picking', !!fn); }

function changed() {
  markDirty();
  hooks.onChange?.();
  render();
}

// ---------- Render ----------
export function render() {
  if (!invPanel || (!isInventoryOpen() && !isStashOpen())) return;
  renderEquip();
  renderGrid(views.inv);
  if (isStashOpen()) { renderTabs(); renderGrid(views.stash); }
  invPanel.querySelector('#inv-gold').textContent = fmtNum(state.player.gold);
  invPanel.querySelector('#inv-gems').textContent = fmtNum(state.player.gems);
  let used = 0;
  for (const it of state.inventory) { const b = getBase(it); used += b.w * b.h; }
  invPanel.querySelector('#inv-fill').textContent = `Ocupado ${Math.round((used / (INV_W * INV_H)) * 100)}%`;
  positionHeld();
}

function renderTabs() {
  const el = stashPanel.querySelector('.stash-tabs');
  el.innerHTML = state.stash.tabs.map((t, i) => {
    const n = t.items.length;
    return `<button data-tab="${i}" class="${i === state.stash.active ? 'on' : ''}">${t.name}<small>${n}</small></button>`;
  }).join('');
  el.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { state.stash.active = +b.dataset.tab; render(); }));
}

function renderEquip() {
  for (const n of [...equipEl.querySelectorAll('.slot')]) n.remove();
  for (const [slot, [x, y, w, h]] of Object.entries(SLOT_LAYOUT)) {
    const d = document.createElement('div');
    d.className = 'slot' + (slot.startsWith('skill') ? ' skill-slot' : '');
    d.dataset.slot = slot;
    Object.assign(d.style, { left: x * CELL + 'px', top: y * CELL + 'px', width: w * CELL + 'px', height: h * CELL + 'px' });
    const it = state.equipment[slot];
    const blocked = slot === 'offhand' && state.equipment.weapon && CLASSES[getBase(state.equipment.weapon).cls].twoHanded;
    if (it) {
      d.innerHTML = iconSVG(it);
      d.classList.add('r-' + it.rarity, 'filled');
      const b = getBase(it);
      if (b.flask) d.innerHTML += `<div class="charges"><div style="height:${Math.round(((it.charges || 0) / b.flask.max) * 100)}%"></div></div>`;
      if (b.cls === 'gem') d.innerHTML += `<span class="gem-lvl">${it.level}</span>`;
    } else if (blocked) {
      d.innerHTML = iconSVG(state.equipment.weapon, 'ghost');
      d.classList.add('blocked');
    } else d.innerHTML = `<span class="slot-hint">${SLOT_HINT[slot]}</span>`;
    d.addEventListener('mousedown', (e) => onSlotClick(e, slot));
    d.addEventListener('contextmenu', (e) => e.preventDefault());
    d.addEventListener('mousemove', (e) => {
      if (held) { d.classList.toggle('ok', slotAccepts(slot, held.item)); d.classList.toggle('bad', !slotAccepts(slot, held.item)); hideTooltip(); return; }
      const cur = state.equipment[slot];
      if (cur) showTooltip(cur, e.clientX, e.clientY);
    });
    d.addEventListener('mouseleave', () => { d.classList.remove('ok', 'bad'); hideTooltip(); });
    equipEl.appendChild(d);
  }
}

function renderGrid(v) {
  const c = v.getC();
  for (const n of [...v.el.querySelectorAll('.inv-item, .hl')]) n.remove();
  for (const it of c.items) {
    const b = getBase(it);
    const d = document.createElement('div');
    d.className = `inv-item r-${it.rarity}`;
    Object.assign(d.style, { left: it.x * CELL + 'px', top: it.y * CELL + 'px', width: b.w * CELL + 'px', height: b.h * CELL + 'px' });
    d.innerHTML = iconSVG(it) + (b.stack ? `<span class="stack">${it.stack}</span>` : '') + (b.cls === 'gem' ? `<span class="gem-lvl">${it.level}</span>` : '');
    const up = v === views.inv ? upgradeInfo(it) : null;
    if (up && up.gain > 0.5) d.innerHTML += '<span class="up" title="Melhoria">▲</span>';
    if (applying && applying.item.uid === it.uid) d.classList.add('applying');
    v.el.appendChild(d);
  }
}

export const fmtNum = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? (n / 1e3).toFixed(1) + 'k' : String(Math.floor(n)));

function positionHeld() {
  if (!heldEl) return;
  const item = held?.item || applying?.item;
  if (!item) { heldEl.style.display = 'none'; heldEl.dataset.uid = ''; return; }
  const b = getBase(item);
  const w = held ? b.w * CELL : CELL, h = held ? b.h * CELL : CELL;
  const key = item.uid + (held ? 'h' : 'a');
  if (heldEl.dataset.uid !== key) {
    heldEl.innerHTML = iconSVG(item);
    heldEl.dataset.uid = key;
    heldEl.className = held ? `r-${item.rarity}` : 'applying-cursor';
  }
  Object.assign(heldEl.style, { display: 'block', width: w + 'px', height: h + 'px', left: mouse.x - w / 2 + 'px', top: mouse.y - h / 2 + 'px' });
}

// ---------- Grades ----------
function setupGrid(id, el, getC) {
  const bg = document.createElement('div');
  bg.className = 'grid-bg';
  bg.style.backgroundSize = `${CELL}px ${CELL}px`;
  el.appendChild(bg);
  const v = { id, el, getC };
  views[id] = v;
  el.addEventListener('mousedown', (e) => onGridClick(e, v));
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  el.addEventListener('mousemove', (e) => onGridHover(e, v));
  el.addEventListener('mouseleave', () => { hideTooltip(); clearHighlight(v); });
}

function cellFromEvent(e, v) {
  const r = v.el.getBoundingClientRect();
  return { cx: (e.clientX - r.left) / CELL, cy: (e.clientY - r.top) / CELL };
}
function itemAtCell(c, cx, cy) {
  return c.items.find((it) => {
    const r = itemRect(it);
    return cx >= r.x && cx < r.x + r.w && cy >= r.y && cy < r.y + r.h;
  });
}
function targetPos(c, item, cx, cy) {
  const b = getBase(item);
  return {
    x: Math.max(0, Math.min(c.W - b.w, Math.round(cx - b.w / 2))),
    y: Math.max(0, Math.min(c.H - b.h, Math.round(cy - b.h / 2))),
  };
}
function clearHighlight(v) { for (const n of [...v.el.querySelectorAll('.hl')]) n.remove(); }
function hl(v, cls, r) {
  const d = document.createElement('div');
  d.className = 'hl ' + cls;
  Object.assign(d.style, { left: r.x * CELL + 'px', top: r.y * CELL + 'px', width: r.w * CELL + 'px', height: r.h * CELL + 'px' });
  v.el.appendChild(d);
}

function onGridHover(e, v) {
  const c = v.getC();
  const { cx, cy } = cellFromEvent(e, v);
  clearHighlight(v);
  if (held) {
    hideTooltip();
    const b = getBase(held.item);
    const { x, y } = targetPos(c, held.item, cx, cy);
    const over = itemsInRectC(c, { x, y, w: b.w, h: b.h });
    hl(v, over.length <= 1 ? 'ok' : 'bad', { x, y, w: b.w, h: b.h });
    return;
  }
  const it = itemAtCell(c, cx, cy);
  if (!it) return hideTooltip();
  hl(v, 'hover', itemRect(it));
  let compare = null;
  if (e.shiftKey) compare = CLASSES[getBase(it).cls].slots.map((s) => state.equipment[s]).find(Boolean) || null;
  showTooltip(it, e.clientX, e.clientY, { compare });
}

function onGridClick(e, v) {
  e.preventDefault();
  const c = v.getC();
  const { cx, cy } = cellFromEvent(e, v);
  const under = itemAtCell(c, cx, cy);

  if (e.button === 2) {
    if (held) return;
    if (under && getBase(under).cls === 'currency') { applying = { item: under, getC: v.getC }; render(); }
    return;
  }
  if (e.button !== 0) return;

  if (pickHandler && v.id === 'inv' && under && !held) { pickHandler(under); return; }

  if (applying) {
    if (!under || under.uid === applying.item.uid) { cancelApply(); return; }
    useCurrencyOn(under, e.shiftKey);
    onGridHover(e, v);
    return;
  }

  // ctrl+clique: mover entre baú e inventário, ou equipar
  if (!held && under && (e.ctrlKey || e.metaKey)) {
    if (v.id === 'stash') moveTo(under, c, invC(), 'Sem espaço no inventário.');
    else if (isStashOpen()) moveToStash(under);
    else quickEquip(under);
    return;
  }

  if (!held) {
    if (!under) return;
    removeFromC(c, under.uid);
    held = { item: under, from: 'grid' };
    hideTooltip();
    render();
    onGridHover(e, v);
    return;
  }

  // soltando
  const b = getBase(held.item);
  const { x, y } = targetPos(c, held.item, cx, cy);
  const over = itemsInRectC(c, { x, y, w: b.w, h: b.h });
  if (over.length === 1 && b.stack && over[0].base === held.item.base) {
    const tgt = over[0];
    const mv = Math.min(b.stack - tgt.stack, held.item.stack);
    tgt.stack += mv; held.item.stack -= mv;
    if (held.item.stack <= 0) held = null;
    changed();
    return;
  }
  if (over.length > 1) return;
  const placed = held.item;
  placed.x = x; placed.y = y;
  if (over.length === 1) {
    removeFromC(c, over[0].uid);
    c.items.push(placed);
    held = { item: over[0], from: 'grid' };
  } else {
    c.items.push(placed);
    held = null;
  }
  changed();
  onGridHover(e, v);
}

function moveTo(item, from, to, err) {
  removeFromC(from, item.uid);
  if (!addToC(to, item)) { from.items.push(item); hooks.toast(err); return false; }
  hideTooltip();
  changed();
  return true;
}
function moveToStash(item) {
  // tenta a aba aberta; se não couber, qualquer aba compatível
  const cls = getBase(item).cls;
  const kind = cls === 'currency' ? 'currency' : cls === 'gem' ? 'gem' : 'any';
  const order = [state.stash.active, ...state.stash.tabs.map((_, i) => i).filter((i) => i !== state.stash.active)];
  removeFromC(invC(), item.uid);
  for (const i of order) {
    const t = state.stash.tabs[i];
    if (i !== state.stash.active && t.kind !== 'any' && t.kind !== kind) continue;
    if (addToC(stashC(i), item)) { hideTooltip(); changed(); return; }
  }
  addToInventory(item);
  hooks.toast('O baú está cheio.');
}

function useCurrencyOn(target, keep) {
  const cur = applying.item;
  // a pilha pode ter ido para o baú enquanto o orbe estava selecionado
  if (cur.stack <= 0 || !applying.getC().items.includes(cur)) { hooks.toast('Esse orbe mudou de lugar. Selecione de novo.'); cancelApply(); return; }
  const err = applyCurrency(cur, target);
  if (err) { hooks.toast(err); return; }
  cur.stack--;
  hooks.log(`${getBase(cur).name} usado em ${getBase(target).name}.`, '#aa9e82');
  if (cur.stack <= 0) { removeFromC(applying.getC(), cur.uid); applying = null; } else if (!keep) applying = null;
  changed();
}

function onSlotClick(e, slot) {
  e.preventDefault();
  if (e.button !== 0) return;
  const cur = state.equipment[slot];
  if (applying) {
    if (!cur) return cancelApply();
    useCurrencyOn(cur, e.shiftKey);
    return;
  }
  if (!held) {
    if (!cur) return;
    if (e.ctrlKey || e.metaKey) {
      if (!addToInventory(cur)) return hooks.toast('Sem espaço no inventário.');
      delete state.equipment[slot];
      changed();
      return;
    }
    delete state.equipment[slot];
    held = { item: cur, from: 'slot', slot };
    hideTooltip();
    changed();
    return;
  }
  if (!slotAccepts(slot, held.item)) return hooks.toast('Esse item não vai nesse espaço.');
  if (!checkHands(slot, held.item)) return;
  const prev = state.equipment[slot];
  state.equipment[slot] = held.item;
  held = prev ? { item: prev, from: 'slot', slot } : null;
  changed();
}

function checkHands(slot, item) {
  const c = CLASSES[getBase(item).cls];
  if (getBase(item).lvl > state.player.level) { hooks.toast(`Requer nível ${getBase(item).lvl}.`); return false; }
  if (slot === 'weapon' && c.twoHanded && state.equipment.offhand) {
    if (!addToInventory(state.equipment.offhand)) { hooks.toast('Sem espaço para guardar a mão secundária.'); return false; }
    delete state.equipment.offhand;
  }
  if (slot === 'offhand' && state.equipment.weapon && CLASSES[getBase(state.equipment.weapon).cls].twoHanded) {
    hooks.toast('Sua arma usa as duas mãos.');
    return false;
  }
  return true;
}

function quickEquip(it) {
  const slots = CLASSES[getBase(it).cls].slots;
  if (!slots.length) return;
  const slot = slots.find((s) => !state.equipment[s]) || slots[0];
  const c = invC();
  removeFromC(c, it.uid);
  if (!checkHands(slot, it)) { addToInventory(it); return; }
  const prev = state.equipment[slot];
  state.equipment[slot] = it;
  if (prev) {
    const spot = fitsC(c, prev, it.x, it.y) ? { x: it.x, y: it.y } : findSpotC(c, prev);
    if (spot) { prev.x = spot.x; prev.y = spot.y; c.items.push(prev); } else held = { item: prev, from: 'slot', slot };
  }
  hideTooltip();
  changed();
}

function cancelHeld() {
  if (!held) return;
  const it = held.item;
  if (held.from === 'slot' && !state.equipment[held.slot]) state.equipment[held.slot] = it;
  else if (!addToInventory(it)) return;
  held = null;
  changed();
}
function cancelApply() {
  if (!applying) return;
  applying = null;
  render();
}

// Nada fica preso na mão ao fechar a página
export function stowHeld() {
  if (!held) return;
  if (held.from === 'slot' && !state.equipment[held.slot]) state.equipment[held.slot] = held.item; else stow(held.item);
  held = null;
}
export const isHolding = () => !!held || !!applying;
export { SKILL_SLOTS };
