// Estado do jogador, inventário, baú, filtro de loot, atributos e save.
import { BASE_BY_ID, CLASSES } from '../data/items.js';
import { makeItem, itemProps, getBase, vendorPrice } from './itemgen.js';
import { BAL } from './balance.js';
import { passiveStats, NODE_BY_ID, canAllocate, canRefund, RESPEC_GOLD } from '../data/passives.js';

import { HEROES } from '../data/classes.js';

export const INV_W = 12;
export const INV_H = 8;
export const STASH_W = 12;
export const STASH_H = 12;
export const SAVE_KEY = 'abismo-idle-save-v1';

export const SKILL_SLOTS = ['skill1', 'skill2', 'skill3', 'skill4'];
export const EQUIP_SLOTS = ['weapon', 'offhand', 'helmet', 'body', 'gloves', 'boots', 'belt', 'amulet', 'ring1', 'ring2', 'flask1', 'flask2', ...SKILL_SLOTS];

// Ações do filtro: 'hide' (some do chão), 'show' (mostra, não pega), 'pick' (mostra e pega)
export const ORB_IDS = ['c_frag', 'c_aug', 'c_regal', 'c_chaos', 'c_balance', 'c_exalt'];
export const FILTER_CLASSES = Object.keys(CLASSES).filter((k) => k !== 'currency' && k !== 'gem');
export const defaultFilter = () => ({
  normal: 'show', magic: 'pick', rare: 'pick', unique: 'pick', gem: 'pick',
  orbs: Object.fromEntries(ORB_IDS.map((id) => [id, 'pick'])),
  classes: Object.fromEntries(FILTER_CLASSES.map((k) => [k, k !== 'flask'])),
  minIlvl: { normal: 0, magic: 0, rare: 0 },
  gemMinLevel: 1,
  sellNormal: true, sellMagic: false, sellWorse: false,
  townAt: 85, // % do inventário ocupado para voltar ao acampamento
});

const defaultStash = () => ({
  active: 0,
  tabs: [
    { name: 'Orbes', kind: 'currency', items: [] },
    { name: 'Gemas', kind: 'gem', items: [] },
    { name: 'Geral 1', kind: 'any', items: [] },
    { name: 'Geral 2', kind: 'any', items: [] },
    { name: 'Geral 3', kind: 'any', items: [] },
  ],
});

export const state = freshState();

function freshState() {
  return {
    version: 3,
    player: { level: 1, xp: 0, gold: 0, gems: 0, life: 1, es: 0, mana: 0, name: 'Exilado', cls: null },
    inventory: [],
    equipment: {},
    stash: defaultStash(),
    area: { level: 1, best: 1, farm: false, kills: 0, clean: 99 },
    settings: { filter: defaultFilter() },
    market: { listings: [], mine: [], nextGen: 0, history: [] },
    passives: [],
    boosts: { vipUntil: 0, rarityUntil: 0, xpUntil: 0 },
    rates: { xp: 0, gold: 0, orbs: 0 },
    stats: { kills: 0, deaths: 0, itemsFound: 0, mapsDone: 0, townTrips: 0, orbsFound: 0 },
    lastSeen: Date.now(),
  };
}

// Sem `cls`, monta um personagem provisório até o jogador escolher a classe (não é salvo)
export function newCharacter(cls = null) {
  Object.assign(state, freshState());
  const hero = HEROES[cls || 'quebraferro'];
  state.player.cls = cls;
  if (cls) state.player.name = hero.name;
  for (const [slot, id] of Object.entries(hero.equip)) state.equipment[slot] = makeItem(id, 'normal', 1);
  state.equipment.flask1 = makeItem('fl_small', 'normal', 1);
  const f = makeItem('c_frag', 'currency', 1); f.stack = 3;
  addToInventory(f);
  for (const id of hero.bag) addToInventory(makeItem(id, 'normal', 1));
  markDirty();
  const s = getStats();
  state.player.life = s.life;
  state.player.es = s.es;
  state.player.mana = s.mana;
}

// ---------- Containers (inventário e abas do baú) ----------
// Um container é { items, W, H }
export const invC = () => ({ items: state.inventory, W: INV_W, H: INV_H, id: 'inv' });
export const stashC = (i = state.stash.active) => ({ items: state.stash.tabs[i].items, W: STASH_W, H: STASH_H, id: 'stash' + i });

export function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
export function itemRect(it) {
  const b = getBase(it);
  return { x: it.x, y: it.y, w: b.w, h: b.h };
}
export function itemsInRectC(c, r, ignoreUid) {
  return c.items.filter((it) => it.uid !== ignoreUid && rectsOverlap(itemRect(it), r));
}
export function fitsC(c, item, x, y, ignoreUid) {
  const b = getBase(item);
  if (x < 0 || y < 0 || x + b.w > c.W || y + b.h > c.H) return false;
  return itemsInRectC(c, { x, y, w: b.w, h: b.h }, ignoreUid).length === 0;
}
// Preenche por colunas, de cima para baixo
export function findSpotC(c, item) {
  for (let x = 0; x < c.W; x++) for (let y = 0; y < c.H; y++) if (fitsC(c, item, x, y)) return { x, y };
  return null;
}
export function addToC(c, item) {
  const base = getBase(item);
  if (base.stack) {
    for (const it of c.items) {
      if (it.base === item.base && it.stack < base.stack) {
        const mv = Math.min(base.stack - it.stack, item.stack);
        it.stack += mv;
        item.stack -= mv;
        if (item.stack <= 0) return true;
      }
    }
  }
  const spot = findSpotC(c, item);
  if (!spot) return false;
  item.x = spot.x; item.y = spot.y;
  c.items.push(item);
  return true;
}
export function removeFromC(c, uid) {
  const i = c.items.findIndex((it) => it.uid === uid);
  if (i >= 0) return c.items.splice(i, 1)[0];
  return null;
}
export function usedCells(c) {
  let n = 0;
  for (const it of c.items) { const b = getBase(it); n += b.w * b.h; }
  return n;
}

// Atalhos do inventário
export const itemsInRect = (r, ignoreUid) => itemsInRectC(invC(), r, ignoreUid);
export const fits = (item, x, y, ignoreUid) => fitsC(invC(), item, x, y, ignoreUid);
export const findSpot = (item) => findSpotC(invC(), item);
export const addToInventory = (item) => addToC(invC(), item);
export const removeFromInventory = (uid) => removeFromC(invC(), uid);
export function canFit(item) {
  const base = getBase(item);
  if (base.stack && state.inventory.some((it) => it.base === item.base && it.stack + item.stack <= base.stack)) return true;
  return !!findSpot(item);
}
export const inventoryFill = () => usedCells(invC()) / (INV_W * INV_H);

export function slotAccepts(slot, item) {
  const c = CLASSES[getBase(item).cls];
  return c.slots.includes(slot);
}

// ---------- Filtro de loot ----------
export function lootAction(item) {
  const f = state.settings.filter;
  const base = getBase(item);
  if (base.cls === 'currency') return f.orbs[item.base] || 'pick';
  if (base.cls === 'gem') return (item.level || 1) < (f.gemMinLevel || 1) ? 'hide' : f.gem;
  let a = f[item.rarity] || 'show';
  if (a !== 'hide' && item.ilvl < (f.minIlvl[item.rarity] || 0)) a = 'hide';
  if (a === 'pick' && f.classes[base.cls] === false) a = 'show';
  return a;
}

// ---------- Baú ----------
// Guarda todos os itens do inventário no baú, escolhendo a aba pelo tipo
export function depositAll() {
  let moved = 0;
  for (const it of [...state.inventory]) {
    const cls = getBase(it).cls;
    const kind = cls === 'currency' ? 'currency' : cls === 'gem' ? 'gem' : 'any';
    const order = state.stash.tabs.map((t, i) => i).sort((a, b) => (state.stash.tabs[b].kind === kind) - (state.stash.tabs[a].kind === kind));
    for (const i of order) {
      const tab = state.stash.tabs[i];
      if (tab.kind !== 'any' && tab.kind !== kind) continue;
      removeFromInventory(it.uid);
      if (addToC(stashC(i), it)) { moved++; break; }
      addToInventory(it); // volta se não coube
    }
  }
  return moved;
}

// Vende ao mercador o que as regras do filtro mandam vender
export function sellByRules() {
  const f = state.settings.filter;
  let gold = 0, n = 0;
  for (const it of [...state.inventory]) {
    const cls = getBase(it).cls;
    if (cls === 'currency' || cls === 'gem') continue;
    const worse = f.sellWorse && it.rarity === 'rare' && cls !== 'flask' && !(upgradeInfo(it)?.gain > 0);
    if ((it.rarity === 'normal' && f.sellNormal) || (it.rarity === 'magic' && f.sellMagic) || worse) {
      gold += vendorPrice(it); n++;
      removeFromInventory(it.uid);
    }
  }
  state.player.gold += gold;
  return { gold, n };
}

// Vende os equipamentos que sobraram no inventário depois de guardar no baú
export function sellOverflow() {
  let gold = 0, n = 0;
  for (const it of [...state.inventory]) {
    const cls = getBase(it).cls;
    if (cls === 'currency' || it.rarity === 'unique') continue;
    gold += vendorPrice(it); n++;
    removeFromInventory(it.uid);
  }
  state.player.gold += gold;
  return { gold, n };
}

// ---------- Atributos ----------
// Estilo de luta que a arma impõe: 'melee', 'bow' ou 'magic'
export const weaponStyle = (it) => { const c = it && CLASSES[getBase(it).cls]; return c?.magic ? 'magic' : c?.ranged ? 'bow' : 'melee'; };

let dirty = true;
let cached = null;
export const markDirty = () => { dirty = true; };

const add = (o, k, v) => {
  if (Array.isArray(v)) { const c = o[k] || [0, 0]; o[k] = [c[0] + v[0], c[1] + v[1]]; } else o[k] = (o[k] || 0) + v;
};

export function getStats() {
  if (!dirty && cached) return cached;
  const lvl = state.player.level;
  const g = {};
  let armour = 0, evasion = 0, es = 0, weapon = null;
  for (const slot of EQUIP_SLOTS) {
    const it = state.equipment[slot];
    if (!it) continue;
    const cls = getBase(it).cls;
    if (cls === 'flask' || cls === 'gem') continue;
    const p = itemProps(it);
    for (const [k, v] of Object.entries(p.global)) add(g, k, v);
    armour += p.armour || 0;
    evasion += p.evasion || 0;
    es += p.es || 0;
    if (slot === 'weapon') weapon = p;
  }
  for (const [k, v] of Object.entries(passiveStats(state.passives))) add(g, k, v);
  const inc = (k) => Math.max(0.1, 1 + (g[k] || 0) / 100);
  const str = 10 + (lvl - 1) * 2 + (g.str || 0);
  const dex = 10 + (lvl - 1) * 2 + (g.dex || 0);
  const int = 10 + (lvl - 1) * 2 + (g.int || 0);
  const s = { str, dex, int };
  s.life = Math.round((85 + (lvl - 1) * 12 + (g.life || 0) + str * 0.5) * inc('life_inc'));
  s.mana = Math.round((40 + (lvl - 1) * 6 + (g.mana || 0) + int * 0.5) * inc('mana_inc'));
  s.manaRegen = 2 + s.mana * 0.035;
  s.armour = Math.round(armour * inc('armour_g'));
  s.evasion = Math.round(evasion * (1 + dex * 0.002) * inc('evasion_g'));
  s.es = Math.round((es * (1 + int * 0.002) + (state.player.cls === 'brasario' ? s.mana * BAL.hero.manaShield / 100 : 0)) * inc('es_g'));
  s.acc = Math.round(40 + lvl * 4 + dex * 2 + (g.acc || 0));
  const ra = g.res_all || 0;
  s.res_fire = Math.min(75, (g.res_fire || 0) + ra);
  s.res_cold = Math.min(75, (g.res_cold || 0) + ra);
  s.res_light = Math.min(75, (g.res_light || 0) + ra);
  s.res_chaos = Math.min(75, g.res_chaos || 0);
  s.regen = (g.regen || 0) + s.life * (0.005 + (g.regen_pct || 0) / 100);
  s.ms = g.ms || 0;
  s.rarity = g.rarity || 0; // a Lanterna da Sorte entra na hora do drop
  s.lifeOnKill = g.life_on_kill || 0;
  s.lightRadius = g.light_radius || 0;
  s.critMulti = 150 + (g.crit_multi || 0);
  s.ailment = 1 + (g.ailment || 0) / 100;
  s.cdr = 1 + (g.cdr || 0) / 100;
  s.manaCost = 1 + (g.mana_cost || 0) / 100;
  s.spellInc = int * 0.4 + (g.spell_g || 0); // % de dano de magia vindo da inteligência

  s.style = weaponStyle(state.equipment.weapon);
  const w = weapon || { phys: [2, 6], aps: 1.2, crit: 5, range: 1.4 };
  const ap = g.attack_phys || [0, 0];
  // nível e força aumentam o dano físico; em cajados e varinhas vale o dano mágico
  const strBonus = (1 + (lvl - 1) * 0.04) * (s.style === 'magic' ? 1 + s.spellInc / 100 : (1 + str * 0.002) * inc('phys_g'));
  s.phys = [Math.round((w.phys[0] + ap[0]) * strBonus), Math.round((w.phys[1] + ap[1]) * strBonus)];
  const el = (r) => (r ? [Math.round(r[0] * inc('ele_g')), Math.round(r[1] * inc('ele_g'))] : null);
  s.fire = el(w.fire); s.cold = el(w.cold); s.light = el(w.light);
  if (g.phys_as_fire) { const f = g.phys_as_fire / 100; s.fire = [Math.round((s.fire?.[0] || 0) + s.phys[0] * f), Math.round((s.fire?.[1] || 0) + s.phys[1] * f)]; }
  s.aps = Math.round(w.aps * (1 + (g.aps || 0) / 100) * 100) / 100;
  s.crit = Math.round(w.crit * (1 + (g.crit || 0) / 100) * 100) / 100;
  s.spellCrit = Math.round(6 * (1 + (g.crit || 0) / 100) * 100) / 100;
  s.range = w.range || 1.4;
  s.ranged = s.range > 3;
  // elemento do projétil mágico: o dano elemental mais forte da arma, ou o da base
  s.bolt = weapon && getBase(state.equipment.weapon).weapon.bolt || 'fire';
  if (w.fire || w.cold || w.light) s.bolt = ['fire', 'cold', 'light'].sort((a, b) => (w[b]?.[1] || 0) - (w[a]?.[1] || 0))[0];
  const avg = (r) => (r ? (r[0] + r[1]) / 2 : 0);
  const hit = avg(s.phys) + avg(s.fire) + avg(s.cold) + avg(s.light);
  s.dps = Math.round(hit * s.aps * (1 + (s.crit / 100) * (s.critMulti / 100 - 1)) * 10) / 10;
  cached = s;
  dirty = false;
  return s;
}

// ---------- Árvore de passivas ----------
export const passivePoints = () => state.player.level - 1 - state.passives.length;
export const canTake = (id) => canAllocate(state.passives, id, HEROES[state.player.cls]?.sector);
export function allocate(id) {
  if (passivePoints() <= 0 || !canTake(id)) return false;
  state.passives.push(id); markDirty();
  return true;
}
export function refund(id) {
  const cost = RESPEC_GOLD(state.player.level);
  if (!state.passives.includes(id) || !canRefund(state.passives, id) || state.player.gold < cost) return false;
  state.player.gold -= cost;
  state.passives.splice(state.passives.indexOf(id), 1); markDirty();
  return true;
}

// ---------- Comparação de equipamento ----------
// "Poder" junta dano e resistência num número só, para achar melhorias
export function power() {
  const s = getStats();
  const res = (s.res_fire + s.res_cold + s.res_light + s.res_chaos * 0.6) / 450;
  const def = s.armour + s.evasion;
  const ehp = (s.life + s.es) * (1 + def / (400 + def)) * (1 + res) * (1 + s.regen / s.life * 4);
  return Math.sqrt(Math.max(1, s.dps)) * Math.sqrt(ehp) * (1 + s.ms / 1000);
}
// Melhor espaço para o item e quanto o poder muda (em %). null = não dá para equipar
export function upgradeInfo(item) {
  const base = getBase(item), c = CLASSES[base.cls], eq = state.equipment;
  if (!c.slots.length || base.cls === 'gem' || base.cls === 'flask' || base.lvl > state.player.level) return null;
  const twoH = eq.weapon && CLASSES[getBase(eq.weapon).cls].twoHanded;
  if (c.slots[0] === 'offhand' && twoH) return null;
  if (base.weapon && eq.weapon && weaponStyle(item) !== weaponStyle(eq.weapon)) return null; // não troca de estilo de luta
  const before = power();
  let best = null;
  for (const slot of c.slots) {
    const prev = eq[slot], off = eq.offhand;
    eq[slot] = item;
    if (c.twoHanded) delete eq.offhand;
    markDirty();
    const gain = (power() / before - 1) * 100;
    if (prev) eq[slot] = prev; else delete eq[slot];
    if (c.twoHanded && off) eq.offhand = off;
    markDirty();
    if (!best || gain > best.gain) best = { slot, gain };
  }
  getStats();
  return best;
}
// Equipa as melhores peças do inventário e do baú. Devolve quantas trocou
export function equipBest() {
  let n = 0;
  for (let guard = 0; guard < 30; guard++) {
    let best = null;
    for (const c of [invC(), ...state.stash.tabs.map((_, i) => stashC(i))]) for (const it of c.items) {
      const u = upgradeInfo(it);
      if (u && u.gain > 0.5 && (!best || u.gain > best.gain)) best = { ...u, it, c };
    }
    if (!best) break;
    removeFromC(best.c, best.it.uid);
    const back = [state.equipment[best.slot]];
    state.equipment[best.slot] = best.it;
    if (CLASSES[getBase(best.it).cls].twoHanded) { back.push(state.equipment.offhand); delete state.equipment.offhand; }
    markDirty();
    for (const b of back) if (b) stow(b);
    n++;
  }
  return n;
}
// Guarda um item onde couber (inventário, depois baú); em último caso vende
export function stow(item) {
  if (addToInventory(item)) return true;
  for (let i = 0; i < state.stash.tabs.length; i++) if (state.stash.tabs[i].kind === 'any' && addToC(stashC(i), item)) return true;
  state.player.gold += vendorPrice(item);
  return false;
}

export const xpToNext = (lvl) => Math.round(BAL.xpBase * Math.pow(lvl, BAL.xpExp) + 100);

export function isVip() { return Date.now() < state.boosts.vipUntil; }

// ---------- Save ----------
export function save() {
  if (!state.player.cls) return; // ainda na escolha de classe
  state.lastSeen = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { console.warn('save falhou', e); }
}
export function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    const fresh = freshState();
    Object.assign(state, fresh, data);
    for (const k of ['player', 'area', 'settings', 'market', 'boosts', 'rates', 'stats']) state[k] = { ...fresh[k], ...(data[k] || {}) };
    const df = defaultFilter();
    const of = data.settings?.filter || {};
    state.settings.filter = { ...df, ...of };
    for (const k of ['orbs', 'classes', 'minIlvl']) state.settings.filter[k] = { ...df[k], ...(of[k] || {}) };
    delete state.settings.filter.cats; delete state.settings.filter.currency; delete state.settings.filter.minIlvlNormal;
    delete state.settings.speed;
    for (const t of state.stash.tabs) if (t.kind === 'currency') t.name = 'Orbes';
    if (!data.stash?.tabs) state.stash = defaultStash();
    // descarta itens com bases removidas
    const ok = (it) => it && BASE_BY_ID[it.base];
    state.inventory = state.inventory.filter(ok);
    for (const t of state.stash.tabs) t.items = t.items.filter(ok);
    for (const s of Object.keys(state.equipment)) if (!ok(state.equipment[s])) delete state.equipment[s];
    // saves antigos (v1) ganham a gema inicial
    if ((data.version || 1) < 2) {
      if (!state.equipment.skill1) state.equipment.skill1 = makeItem('gem_heavy', 'gem', 1);
    }
    // quem jogava antes das classes vira Quebra-Ferro e mantém nível, itens e passivas
    if (!HEROES[state.player.cls]) { state.player.cls = 'quebraferro'; state.player.name = HEROES.quebraferro.name; }
    state.version = 3;
    state.passives = (state.passives || []).filter((id) => NODE_BY_ID[id]).slice(0, state.player.level - 1);
    markDirty();
    return true;
  } catch (e) {
    console.warn('load falhou', e);
    return false;
  }
}
export function wipe() {
  localStorage.removeItem(SAVE_KEY);
  newCharacter();
}
