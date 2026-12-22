// Geração e cálculo de itens.
import {
  BASES, BASE_BY_ID, CLASSES, AFFIXES, AFFIX_BY_ID, UNIQUES, UNIQUE_BY_ID,
  RARE_WORDS, RARE_NOUNS, STAT_TEXT, STAT_LABEL,
} from '../data/items.js';

export const rand = (a, b) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export function pickWeighted(arr, wf) {
  let t = 0;
  for (const x of arr) t += wf(x);
  let r = Math.random() * t;
  for (const x of arr) { r -= wf(x); if (r <= 0) return x; }
  return arr[arr.length - 1];
}

let uidSeq = 0;
export const newUid = () => Date.now().toString(36) + (uidSeq++).toString(36) + Math.random().toString(36).slice(2, 5);

export const getBase = (item) => BASE_BY_ID[item.base];
export const getClass = (item) => CLASSES[getBase(item).cls];

function rollValue(min, max) {
  if (Array.isArray(min)) return [randInt(min[0], min[1]), randInt(max[0], max[1])];
  if (!Number.isInteger(min) || !Number.isInteger(max)) return Math.round(rand(min, max) * 10) / 10;
  return randInt(min, max);
}

// ---------- Afixos ----------
function affixAllowed(a, base, item) {
  if (!a.classes.includes(base.cls)) return false;
  if (a.req && !(base.def && base.def[a.req])) return false;
  if (item.mods.some((m) => m.id === a.id)) return false;
  // evita dois afixos do mesmo stat (ex.: aps e aps_local)
  if (item.mods.some((m) => AFFIX_BY_ID[m.id]?.stat === a.stat)) return false;
  return true;
}

function countKind(item, kind) {
  return item.mods.filter((m) => AFFIX_BY_ID[m.id]?.kind === kind).length;
}

export function maxAffixes(rarity) {
  return rarity === 'magic' ? 1 : rarity === 'rare' ? 3 : 0;
}

export function addRandomAffix(item) {
  const base = getBase(item);
  const cap = maxAffixes(item.rarity);
  const kinds = [];
  if (countKind(item, 'prefix') < cap) kinds.push('prefix');
  if (countKind(item, 'suffix') < cap) kinds.push('suffix');
  if (!kinds.length) return false;
  const pool = AFFIXES.filter((a) => kinds.includes(a.kind) && affixAllowed(a, base, item) && a.tiers[0].lvl <= item.ilvl);
  if (!pool.length) return false;
  const a = pick(pool);
  const avail = a.tiers.map((t, i) => ({ t, i })).filter((x) => x.t.lvl <= item.ilvl);
  // tiers mais altos um pouco mais raros
  const chosen = pickWeighted(avail, (x) => 1 + (avail.length - x.i) * 0.6);
  item.mods.push({ id: a.id, tier: chosen.i, value: rollValue(chosen.t.min, chosen.t.max) });
  return true;
}

export function rerollValues(item) {
  for (const m of item.mods) {
    if (item.rarity === 'unique') {
      const u = UNIQUE_BY_ID[item.unique];
      const um = u.mods[m.idx];
      m.value = rollValue(um.min, um.max);
    } else {
      const t = AFFIX_BY_ID[m.id].tiers[m.tier];
      m.value = rollValue(t.min, t.max);
    }
  }
}

// ---------- Criação ----------
export function makeItem(baseId, rarity = 'normal', ilvl = 1) {
  const base = BASE_BY_ID[baseId];
  const item = { uid: newUid(), base: baseId, rarity, ilvl, mods: [], implicits: [] };
  if (base.cls === 'currency') {
    item.rarity = 'currency';
    item.stack = 1;
    return item;
  }
  if (base.cls === 'gem') {
    item.rarity = 'gem';
    item.level = 1;
    item.xp = 0;
    return item;
  }
  if (base.implicits) item.implicits = base.implicits.map((im) => ({ stat: im.stat, value: rollValue(im.min, im.max) }));
  if (base.flask) item.charges = base.flask.max;
  if (base.cls === 'flask') { item.rarity = 'normal'; return item; }
  if (rarity === 'magic') {
    const n = Math.random() < 0.5 ? 1 : 2;
    for (let i = 0; i < n; i++) addRandomAffix(item);
  } else if (rarity === 'rare') {
    const n = randInt(3, 6);
    for (let i = 0; i < n; i++) addRandomAffix(item);
    item.name = rareName(base);
  }
  return item;
}

export function makeUnique(uniqueId, ilvl) {
  const u = UNIQUE_BY_ID[uniqueId];
  const item = makeItem(u.base, 'normal', ilvl);
  item.rarity = 'unique';
  item.unique = u.id;
  item.name = u.name;
  item.mods = u.mods.map((m, idx) => ({ stat: m.stat, idx, value: rollValue(m.min, m.max) }));
  return item;
}

export function rareName(base) {
  return `${pick(RARE_NOUNS[base.cls] || ['Relíquia'])} de ${pick(RARE_WORDS)}`;
}

// Escolhe a base: bases de nível mais próximo do nível da área pesam mais
function pickBase(ilvl, filter) {
  const pool = BASES.filter((x) => x.cls !== 'currency' && x.cls !== 'gem' && x.lvl <= ilvl && (!filter || filter(x)));
  return pickWeighted(pool, (x) => (x.cls === 'flask' ? 0.35 : 1) * (1 + x.lvl / 6));
}

export function rollRarity(rarityInc = 0, minRarity = null) {
  const m = 1 + rarityInc / 100;
  const r = Math.random();
  const uniq = 0.0025 * m, rare = 0.06 * m, magic = 0.25 * m;
  let res = r < uniq ? 'unique' : r < uniq + rare ? 'rare' : r < uniq + rare + magic ? 'magic' : 'normal';
  const order = ['normal', 'magic', 'rare', 'unique'];
  if (minRarity && order.indexOf(res) < order.indexOf(minRarity)) res = minRarity;
  return res;
}

export function rollEquipment(ilvl, rarityInc = 0, minRarity = null) {
  const rarity = rollRarity(rarityInc, minRarity);
  if (rarity === 'unique') {
    const pool = UNIQUES.filter((u) => u.lvl <= ilvl);
    if (pool.length) return makeUnique(pick(pool).id, ilvl);
  }
  const base = pickBase(ilvl);
  return makeItem(base.id, rarity === 'unique' ? 'rare' : rarity, ilvl);
}

export function rollCurrency(ilvl) {
  const pool = BASES.filter((x) => x.cls === 'currency' && x.lvl <= ilvl);
  const base = pickWeighted(pool, (x) => x.weight);
  const it = makeItem(base.id, 'currency', ilvl);
  return it;
}

export function rollGem(ilvl) {
  const pool = BASES.filter((x) => x.cls === 'gem' && x.lvl <= ilvl);
  const it = makeItem(pick(pool).id, 'gem', ilvl);
  it.level = Math.max(1, Math.min(10, 1 + Math.floor(Math.random() * (1 + ilvl / 5))));
  return it;
}

// ---------- Orbes ----------
export function applyCurrency(curItem, target) {
  const id = curItem.base;
  const tb = getBase(target);
  if (tb.cls === 'currency' || tb.cls === 'flask' || tb.cls === 'gem') return 'Não pode ser usada neste item.';
  if (target.rarity === 'unique' && id !== 'c_balance') return 'Itens únicos não podem ser modificados.';
  switch (id) {
    case 'c_frag':
      if (target.rarity !== 'normal') return 'O item precisa ser Normal.';
      target.rarity = 'magic';
      addRandomAffix(target);
      if (Math.random() < 0.5) addRandomAffix(target);
      return null;
    case 'c_aug':
      if (target.rarity !== 'magic') return 'O item precisa ser Mágico.';
      if (target.mods.length >= 2) return 'O item já tem o máximo de modificadores.';
      return addRandomAffix(target) ? null : 'Nenhum modificador disponível.';
    case 'c_regal':
      if (target.rarity !== 'magic') return 'O item precisa ser Mágico.';
      target.rarity = 'rare';
      target.name = rareName(tb);
      addRandomAffix(target);
      return null;
    case 'c_exalt':
      if (target.rarity !== 'rare') return 'O item precisa ser Raro.';
      if (target.mods.length >= 6) return 'O item já tem o máximo de modificadores.';
      return addRandomAffix(target) ? null : 'Nenhum modificador disponível.';
    case 'c_chaos': {
      if (target.rarity !== 'rare') return 'O item precisa ser Raro.';
      if (target.mods.length) target.mods.splice(randInt(0, target.mods.length - 1), 1);
      addRandomAffix(target);
      return null;
    }
    case 'c_balance':
      if (!['magic', 'rare', 'unique'].includes(target.rarity)) return 'O item precisa ter modificadores.';
      rerollValues(target);
      return null;
  }
  return 'Orbe desconhecido.';
}

// ---------- Leitura de modificadores ----------
// Retorna lista uniforme { stat, value, local, kind, tier, tierCount, text }
export function itemMods(item) {
  const out = [];
  if (item.rarity === 'unique') {
    const u = UNIQUE_BY_ID[item.unique];
    item.mods.forEach((m) => {
      const um = u.mods[m.idx];
      out.push({ stat: um.stat, value: m.value, local: !!um.local, kind: 'unique', text: fmt(STAT_TEXT[um.stat] || um.stat, m.value) });
    });
  } else {
    for (const m of item.mods) {
      const a = AFFIX_BY_ID[m.id];
      if (!a) continue;
      out.push({
        stat: a.stat, value: m.value, local: !!a.local, kind: a.kind,
        tier: a.tiers.length - m.tier, text: fmt(a.text, m.value), affix: a,
      });
    }
  }
  return out;
}

export function implicitMods(item) {
  return (item.implicits || []).map((im) => ({ stat: im.stat, value: im.value, local: false, kind: 'implicit', text: fmt(STAT_TEXT[im.stat], im.value) }));
}

export function fmt(tpl, v) {
  const vals = Array.isArray(v) ? v : [v];
  let i = 0;
  return tpl.replace(/#/g, () => {
    const x = vals[Math.min(i++, vals.length - 1)];
    return Number.isInteger(x) ? String(x) : x.toFixed(1);
  });
}

function addTo(sum, stat, v) {
  if (Array.isArray(v)) {
    const cur = sum[stat] || [0, 0];
    sum[stat] = [cur[0] + v[0], cur[1] + v[1]];
  } else sum[stat] = (sum[stat] || 0) + v;
}

// Propriedades locais do item (defesa e arma) + stats globais que ele concede
export function itemProps(item) {
  const base = getBase(item);
  const local = {};
  const global = {};
  for (const m of [...implicitMods(item), ...itemMods(item)]) addTo(m.local ? local : global, m.stat, m.value);
  const p = { global, local };
  if (base.def) {
    for (const k of ['armour', 'evasion', 'es']) {
      if (!base.def[k]) continue;
      const flat = local[k + '_flat'] || 0;
      const inc = local[k + '_inc'] || 0;
      p[k] = Math.round((base.def[k] + flat) * (1 + inc / 100));
      p[k + 'Mod'] = !!(flat || inc);
    }
  }
  if (base.weapon) {
    const w = base.weapon;
    const pf = local.phys_flat || [0, 0];
    const pi = local.phys_inc || 0;
    p.phys = [Math.round((w.min + pf[0]) * (1 + pi / 100)), Math.round((w.max + pf[1]) * (1 + pi / 100))];
    p.physMod = !!(pi || local.phys_flat);
    p.fire = local.fire_flat || null;
    p.cold = local.cold_flat || null;
    p.light = local.light_flat || null;
    p.aps = Math.round(w.aps * (1 + (local.aps_local || 0) / 100) * 100) / 100;
    p.apsMod = !!local.aps_local;
    p.crit = Math.round(w.crit * (1 + (local.crit_local || 0) / 100) * 100) / 100;
    p.critMod = !!local.crit_local;
    p.range = w.range;
    const avg = (r) => (r ? (r[0] + r[1]) / 2 : 0);
    p.pdps = avg(p.phys) * p.aps;
    p.edps = (avg(p.fire) + avg(p.cold) + avg(p.light)) * p.aps;
    p.dps = p.pdps + p.edps;
  }
  return p;
}

// Linhas "total" quando a mesma estatística aparece em mais de uma fonte
export function totalsLines(item) {
  const all = [...implicitMods(item), ...itemMods(item)].filter((m) => !m.local && !Array.isArray(m.value));
  const by = {};
  for (const m of all) (by[m.stat] = by[m.stat] || []).push(m.value);
  const lines = [];
  for (const [stat, vals] of Object.entries(by)) {
    if (vals.length > 1 && STAT_LABEL[stat]) {
      const t = vals.reduce((a, c) => a + c, 0);
      const pct = stat.startsWith('res_') ? '%' : '';
      lines.push(`+${t}${pct} total de ${STAT_LABEL[stat]}`);
    }
  }
  return lines;
}

// ---------- Valor ----------
export function vendorPrice(item) {
  const base = getBase(item);
  if (base.cls === 'currency') return Math.max(1, Math.round(base.value * 0.3)) * (item.stack || 1);
  if (base.cls === 'gem') return base.value * item.level;
  const mult = { normal: 1, magic: 2.5, rare: 6, unique: 12 }[item.rarity] || 1;
  return Math.max(1, Math.round((2 + item.ilvl * 0.8) * mult));
}

// Valor "justo" de mercado em ouro (usado pela simulação de compradores)
export function marketValue(item) {
  const base = getBase(item);
  if (base.cls === 'currency') return base.value * (item.stack || 1);
  if (base.cls === 'gem') return Math.round(base.value * 8 * Math.pow(item.level, 1.5));
  let score = 0;
  for (const m of itemMods(item)) {
    if (m.kind === 'unique') score += 4;
    else score += Math.pow(Math.max(1, (m.affix.tiers.length - m.tier + 1)), 1.6);
  }
  const mult = { normal: 0.5, magic: 1, rare: 2.5, unique: 6 }[item.rarity] || 1;
  return Math.round((20 + item.ilvl * 6 + score * 12) * mult);
}

export function itemDisplayName(item) {
  const base = getBase(item);
  if (item.rarity === 'magic') {
    const pre = item.mods.map((m) => AFFIX_BY_ID[m.id]).find((a) => a?.kind === 'prefix');
    const suf = item.mods.map((m) => AFFIX_BY_ID[m.id]).find((a) => a?.kind === 'suffix');
    const gi = base.g === 'f' ? 1 : 0;
    return [base.name, pre ? pre.name[gi] : '', suf ? suf.name[gi] : ''].filter(Boolean).join(' ');
  }
  if (item.name) return item.name;
  return base.name;
}
