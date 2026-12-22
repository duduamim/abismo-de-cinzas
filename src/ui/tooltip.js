// Card de item ao passar o mouse (painel de arte à esquerda + card estilo ARPG).
import { CLASSES, UNIQUE_BY_ID } from '../data/items.js';
import { getBase, itemProps, itemMods, implicitMods, totalsLines, itemDisplayName, vendorPrice, fmt } from '../game/itemgen.js';
import { itemIcon } from './icons.js';
import { SKILLS, REQ_TEXT, GEM_MAX_LEVEL, gemXpToNext } from '../data/skills.js';

const el = document.createElement('div');
el.id = 'tooltip';
document.body.appendChild(el);

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const sep = '<div class="tt-sep"></div>';
const range = (r) => `${r[0]}-${r[1]}`;

export function tooltipHTML(item, opts = {}) {
  const base = getBase(item);
  const cls = CLASSES[base.cls];
  const p = itemProps(item);
  const rows = [];
  const name = itemDisplayName(item);
  const twoLines = item.rarity === 'rare' || item.rarity === 'unique';

  // Gema de habilidade
  if (base.cls === 'gem') {
    const sk = SKILLS[base.skill];
    const L = item.level || 1;
    rows.push(`<div class="tt-dim">${sk.tags.join(', ')}</div>`);
    rows.push(`<div class="tt-dim">Nível: <span class="tt-w">${L}${L >= GEM_MAX_LEVEL ? ' (Máx)' : ''}</span></div>`);
    rows.push(`<div class="tt-dim">Custo: <span class="tt-w">${sk.mana(L)} de Mana</span></div>`);
    rows.push(`<div class="tt-dim">Recarga: <span class="tt-w">${sk.cd} s</span></div>`);
    if (sk.cast) rows.push(`<div class="tt-dim">Tempo de Conjuração: <span class="tt-w">${sk.cast} s</span></div>`);
    if (sk.req) rows.push(`<div class="tt-dim">Requer: <span class="tt-w">${REQ_TEXT[sk.req]}</span></div>`);
    rows.push(sep);
    rows.push(`<div class="tt-gemdesc">${esc(sk.desc(L, sk))}</div>`);
    if (L < GEM_MAX_LEVEL) {
      const need = gemXpToNext(L);
      rows.push(sep);
      rows.push(`<div class="tt-dim">Experiência: <span class="tt-w">${Math.floor(item.xp || 0)}/${need}</span></div>`);
      rows.push(`<div class="tt-xpbar"><div style="width:${Math.min(100, ((item.xp || 0) / need) * 100)}%"></div></div>`);
    }
    rows.push(`<div class="tt-help">Coloque num espaço de habilidade. A gema ganha experiência enquanto estiver equipada.</div>`);
    rows.push(sep);
    rows.push(`<div class="tt-vendor">Valor no mercador: ${vendorPrice(item)} ouro</div>`);
    return wrapCard(item, name, false, rows, '', opts);
  }

  // Propriedades
  if (base.cls === 'currency') {
    rows.push(`<div class="tt-dim">Tamanho da pilha: <span class="tt-w">${item.stack}/${base.stack}</span></div>`);
  } else {
    rows.push(`<div class="tt-dim">${cls.name}</div>`);
    if (base.weapon) {
      rows.push(`<div class="tt-dim">${cls.magic ? 'Dano Mágico' : 'Dano Físico'}: <span class="${p.physMod ? 'tt-mod' : 'tt-w'}">${range(p.phys)}</span></div>`);
      if (p.fire) rows.push(`<div class="tt-dim">Dano de Fogo: <span class="tt-fire">${range(p.fire)}</span></div>`);
      if (p.cold) rows.push(`<div class="tt-dim">Dano de Gelo: <span class="tt-cold">${range(p.cold)}</span></div>`);
      if (p.light) rows.push(`<div class="tt-dim">Dano de Raio: <span class="tt-light">${range(p.light)}</span></div>`);
      rows.push(`<div class="tt-dim">Chance de Acerto Crítico: <span class="${p.critMod ? 'tt-mod' : 'tt-w'}">${p.crit.toFixed(2)}%</span></div>`);
      rows.push(`<div class="tt-dim">Ataques por Segundo: <span class="${p.apsMod ? 'tt-mod' : 'tt-w'}">${p.aps.toFixed(2)}</span></div>`);
      if (p.range > 3) rows.push(`<div class="tt-dim">Alcance: <span class="tt-w">${p.range}</span></div>`);
    }
    if (p.armour != null) rows.push(`<div class="tt-dim">Armadura: <span class="${p.armourMod ? 'tt-mod' : 'tt-w'}">${p.armour}</span></div>`);
    if (p.evasion != null) rows.push(`<div class="tt-dim">Avaliação de Evasão: <span class="${p.evasionMod ? 'tt-mod' : 'tt-w'}">${p.evasion}</span></div>`);
    if (p.es != null) rows.push(`<div class="tt-dim">Escudo de Energia: <span class="${p.esMod ? 'tt-mod' : 'tt-w'}">${p.es}</span></div>`);
    if (base.flask) {
      rows.push(`<div class="tt-dim">Recupera <span class="tt-w">${base.flask.amount}</span> de Vida em <span class="tt-w">${base.flask.dur}</span> segundos</div>`);
      rows.push(`<div class="tt-dim">Consome <span class="tt-w">${base.flask.use}</span> de <span class="tt-w">${base.flask.max}</span> Cargas por uso</div>`);
      rows.push(`<div class="tt-dim">Cargas atuais: <span class="tt-w">${item.charges ?? base.flask.max}</span></div>`);
    }
    rows.push(sep);
    rows.push(`<div class="tt-dim">Nível do Item: <span class="tt-w">${item.ilvl}</span></div>`);
    if (base.lvl > 1) rows.push(`<div class="tt-dim">Requer Nível <span class="tt-w">${base.lvl}</span></div>`);
  }

  // Implícitos
  const imps = implicitMods(item);
  if (imps.length) {
    rows.push(sep);
    for (const m of imps) rows.push(`<div class="tt-row"><span class="tt-tag"></span><span class="tt-mod">${esc(m.text)}</span></div>`);
  }

  // Explícitos com tier (P = prefixo, S = sufixo)
  const order = { prefix: 0, suffix: 1, unique: 2 };
  const mods = itemMods(item).sort((a, b) => order[a.kind] - order[b.kind]);
  if (mods.length) {
    rows.push(sep);
    for (const m of mods) {
      const tag = m.kind === 'prefix' ? `<span class="tt-tag tt-p">P${m.tier}</span>` : m.kind === 'suffix' ? `<span class="tt-tag tt-s">S${m.tier}</span>` : '<span class="tt-tag"></span>';
      rows.push(`<div class="tt-row">${tag}<span class="tt-mod">${esc(m.text)}</span></div>`);
    }
    for (const t of totalsLines(item)) rows.push(`<div class="tt-row"><span class="tt-tag"></span><span class="tt-total">${esc(t)}</span></div>`);
  }

  if (base.cls === 'currency') {
    rows.push(sep);
    rows.push(`<div class="tt-desc">${esc(base.desc)}</div>`);
    rows.push(`<div class="tt-help">Clique com o botão direito para usar e depois clique no item alvo.</div>`);
  }
  if (item.rarity === 'unique') {
    const u = UNIQUE_BY_ID[item.unique];
    rows.push(sep);
    rows.push(`<div class="tt-flavour">${esc(u.flavour).replace(/\n/g, '<br>')}</div>`);
  }
  if (opts.price) {
    rows.push(sep);
    rows.push(`<div class="tt-price">~b/o ${opts.price}</div>`);
  } else if (!opts.noVendor) {
    rows.push(sep);
    rows.push(`<div class="tt-vendor">Valor no mercador: ${vendorPrice(item)} ouro</div>`);
  }

  // Rodapé com o número principal
  let foot = '';
  if (base.weapon) foot = `DPS: ${p.dps.toFixed(1)} <span class="tt-foot-dim">(${cls.magic ? 'Mágico' : 'Físico'} ${p.pdps.toFixed(1)}${p.edps ? ` · Elemental ${p.edps.toFixed(1)}` : ''})</span>`;
  else if (p.armour != null) foot = `Armadura: ${p.armour}`;
  else if (p.evasion != null) foot = `Evasão: ${p.evasion}`;
  else if (p.es != null) foot = `Escudo de Energia: ${p.es}`;

  return wrapCard(item, name, twoLines, rows, foot, opts);
}

function wrapCard(item, name, twoLines, rows, foot, opts) {
  const base = getBase(item);
  return `
    <div class="tt-wrap">
      ${opts.art === false ? '' : `<div class="tt-art">${itemIcon(item)}</div>`}
      <div class="tt-card r-${item.rarity}">
        ${opts.label ? `<div class="tt-label">${esc(opts.label)}</div>` : ''}
        <div class="tt-head ${twoLines ? 'two' : ''}">
          <span class="tt-orn l"></span><span class="tt-orn r"></span>
          <div class="tt-name">${esc(name)}</div>
          ${twoLines ? `<div class="tt-name">${esc(base.name)}</div>` : ''}
        </div>
        <div class="tt-body">${rows.join('')}</div>
        ${foot ? `<div class="tt-foot">${foot}</div>` : ''}
      </div>
    </div>`;
}

let lastKey = null;
export function showTooltip(item, x, y, opts = {}) {
  const key = item.uid + JSON.stringify(item.mods) + (item.level || '') + ':' + Math.floor(item.xp || 0) + (item.stack || '') + (item.charges || '') + (opts.compare?.uid || '') + (opts.price || '');
  if (key !== lastKey) {
    let html = tooltipHTML(item, opts);
    if (opts.compare) html += `<div class="tt-compare">${tooltipHTML(opts.compare, { label: 'Equipado', art: false, noVendor: true })}</div>`;
    el.innerHTML = html;
    lastKey = key;
  }
  el.style.display = 'flex';
  const r = el.getBoundingClientRect();
  let left = x + 18, top = y - r.height / 2;
  if (left + r.width > window.innerWidth - 8) left = x - r.width - 18;
  if (left < 8) left = 8;
  top = Math.max(8, Math.min(window.innerHeight - r.height - 8, top));
  el.style.left = left + 'px';
  el.style.top = top + 'px';
}
export function hideTooltip() {
  el.style.display = 'none';
  lastKey = null;
}
