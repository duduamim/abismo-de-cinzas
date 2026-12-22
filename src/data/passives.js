// Árvore de passivas: 6 setores em volta do centro, com 2 ramos e uma pedra angular cada.
// 1 ponto por nível. No máximo MAX_KEYSTONES pedras angulares.
export const MAX_KEYSTONES = 2;
export const RESPEC_GOLD = (lvl) => 40 * lvl; // por ponto devolvido

// Texto dos atributos concedidos pela árvore
export const PASSIVE_TEXT = {
  str: '+# à Força', dex: '+# à Destreza', int: '+# à Inteligência',
  life: '+# à Vida máxima', life_inc: '#% de aumento de Vida máxima', mana_inc: '#% de aumento de Mana máxima',
  regen_pct: 'Regenera #% da Vida por segundo',
  phys_g: '#% de aumento de Dano Físico', ele_g: '#% de aumento de Dano Elemental de Ataques', spell_g: '#% de aumento de Dano Mágico',
  aps: '#% de aumento de Velocidade de Ataque', crit: '#% de aumento de Chance de Acerto Crítico', crit_multi: '+#% ao Multiplicador de Dano Crítico',
  armour_g: '#% de aumento de Armadura', evasion_g: '#% de aumento de Evasão', es_g: '#% de aumento de Escudo de Energia',
  res_all: '+#% a todas as Resistências Elementais', res_chaos: '+#% de Resistência a Caos',
  ms: '#% de aumento de Velocidade de Movimento', life_on_kill: 'Ganha # de Vida por Inimigo Morto',
  ailment: '#% de aumento de chance de Queimar, Resfriar e Eletrizar', cdr: 'Habilidades recarregam #% mais rápido',
  mana_cost: '#% de custo de Mana das habilidades', phys_as_fire: 'Ganha #% do Dano Físico como Dano de Fogo extra',
  rarity: '#% de aumento de Raridade de Itens Encontrados', acc: '+# à Precisão',
};
export function passiveText(stat, v) {
  let t = PASSIVE_TEXT[stat] || stat;
  if (v < 0) t = t.replace(' de aumento de ', ' de redução de ').replace('+#', '#');
  if (v < 0 && t.includes('redução')) v = -v;
  if (stat === 'mana_cost') t = v > 0 ? '+' + t : t;
  return t.replace('#', v);
}

// a: 3 nós de entrada (o último é notável); b e c: ramos; k: pedra angular; x: ponte para o próximo setor
const SECTORS = [
  { id: 'str', color: '#e0604a', name: 'Força',
    a: [{ str: 8 }, { life_inc: 4 }, ['Corpo de Ferro', { life_inc: 8, str: 10 }]],
    b: [{ phys_g: 8 }, { phys_g: 8 }, ['Golpe do Carrasco', { phys_g: 20, crit_multi: 10 }]],
    c: [{ armour_g: 10 }, { life_inc: 4 }, ['Muralha Viva', { armour_g: 25, regen_pct: 0.6 }]],
    k: ['Sangue de Ferro', { life_inc: 25, aps: -12 }], x: { life: 20 } },
  { id: 'sd', color: '#d8a040', name: 'Combate',
    a: [{ aps: 3 }, { phys_g: 6 }, ['Ímpeto', { aps: 6, ms: 5 }]],
    b: [{ aps: 3 }, { life_on_kill: 3 }, ['Sede de Batalha', { life_on_kill: 8, phys_g: 12 }]],
    c: [{ acc: 40 }, { aps: 3 }, ['Mãos Velozes', { aps: 8, acc: 60 }]],
    k: ['Dança das Lâminas', { aps: 22, armour_g: -30, evasion_g: -15 }], x: { aps: 3 } },
  { id: 'dex', color: '#5ac46a', name: 'Destreza',
    a: [{ dex: 8 }, { evasion_g: 8 }, ['Passo do Vento', { evasion_g: 15, ms: 6 }]],
    b: [{ crit: 12 }, { crit: 12 }, ['Olho do Predador', { crit: 30, crit_multi: 15 }]],
    c: [{ evasion_g: 10 }, { life_inc: 4 }, ['Sombra Esguia', { evasion_g: 25, life_inc: 5 }]],
    k: ['Olho da Tempestade', { crit: 90, crit_multi: 25, life_inc: -15 }], x: { crit: 10 } },
  { id: 'di', color: '#3ac0b0', name: 'Astúcia',
    a: [{ rarity: 4 }, { ailment: 12 }, ['Faro de Tesouro', { rarity: 12, ms: 4 }]],
    b: [{ ele_g: 8 }, { ailment: 15 }, ['Mestre das Pragas', { ailment: 40, ele_g: 12 }]],
    c: [{ es_g: 8 }, { evasion_g: 8 }, ['Véu Cinzento', { es_g: 18, evasion_g: 18 }]],
    k: ['Alma Elemental', { ele_g: 60, phys_g: -25 }], x: { res_all: 4 } },
  { id: 'int', color: '#5a86f0', name: 'Inteligência',
    a: [{ int: 8 }, { spell_g: 8 }, ['Estudo Profano', { spell_g: 15, mana_inc: 10 }]],
    b: [{ spell_g: 10 }, { cdr: 5 }, ['Conjuração Veloz', { cdr: 12, spell_g: 10 }]],
    c: [{ es_g: 10 }, { mana_inc: 8 }, ['Mente Blindada', { es_g: 30, mana_inc: 10 }]],
    k: ['Mente Estilhaçada', { spell_g: 60, mana_cost: 40, life_inc: -8 }], x: { mana_inc: 8 } },
  { id: 'is', color: '#b070e0', name: 'Fé',
    a: [{ res_all: 4 }, { regen_pct: 0.3 }, ['Pele de Cinzas', { res_all: 8, res_chaos: 6 }]],
    b: [{ ele_g: 8 }, { spell_g: 8 }, ['Chama Interior', { ele_g: 15, spell_g: 15 }]],
    c: [{ res_all: 5 }, { life_inc: 4 }, ['Bênção Sombria', { res_all: 8, life_inc: 8 }]],
    k: ['Juramento de Cinzas', { phys_as_fire: 30, res_chaos: -15 }], x: { regen_pct: 0.3 } },
];

export const NODES = [];
const LINKS = [];
const pos = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return { x: Math.round(Math.cos(a) * r), y: Math.round(Math.sin(a) * r) }; };
SECTORS.forEach((s, i) => {
  const ang = i * 60;
  const add = (id, deg, r, def, kind) => {
    const named = Array.isArray(def);
    NODES.push({ id: `${s.id}_${id}`, sector: s.id, color: s.color, kind: kind || (named ? 'notable' : 'small'), name: named ? def[0] : s.name, stats: named ? def[1] : def, ...pos(ang + deg, r) });
  };
  const link = (a, b) => LINKS.push([a === 'start' ? 'start' : `${s.id}_${a}`, `${s.id}_${b}`]);
  add('a0', 0, 74, s.a[0]); add('a1', 0, 120, s.a[1]); add('a2', 0, 170, s.a[2]);
  add('b0', -13, 218, s.b[0]); add('b1', -17, 268, s.b[1]); add('b2', -13, 320, s.b[2]);
  add('c0', 13, 218, s.c[0]); add('c1', 17, 268, s.c[1]); add('c2', 13, 320, s.c[2]);
  add('k', 0, 372, s.k, 'keystone');
  add('x', 30, 232, s.x);
  link('start', 'a0'); link('a0', 'a1'); link('a1', 'a2'); link('a2', 'b0'); link('a2', 'c0');
  link('b0', 'b1'); link('b1', 'b2'); link('c0', 'c1'); link('c1', 'c2'); link('b2', 'k'); link('c2', 'k'); link('c0', 'x');
  LINKS.push([`${s.id}_x`, `${SECTORS[(i + 1) % 6].id}_b0`]);
});
export const NODE_BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n]));
export { LINKS };
const NEIGH = { start: [] };
for (const n of NODES) NEIGH[n.id] = [];
for (const [a, b] of LINKS) { NEIGH[a].push(b); NEIGH[b].push(a); }

export const keystones = (list) => list.filter((id) => NODE_BY_ID[id]?.kind === 'keystone').length;
// `sector`: por onde a classe entra na árvore. Os outros setores se alcançam pelas pontes.
export function canAllocate(list, id, sector) {
  if (list.includes(id)) return false;
  if (NODE_BY_ID[id].kind === 'keystone' && keystones(list) >= MAX_KEYSTONES) return false;
  return NEIGH[id].some((n) => (n === 'start' ? !sector || NODE_BY_ID[id].sector === sector : list.includes(n)));
}
// pode devolver só se o resto continuar ligado ao centro
export function canRefund(list, id) {
  const rest = new Set(list.filter((x) => x !== id));
  const seen = new Set(), q = ['start'];
  while (q.length) for (const n of NEIGH[q.pop()]) if (rest.has(n) && !seen.has(n)) { seen.add(n); q.push(n); }
  return seen.size === rest.size;
}
export function passiveStats(list) {
  const g = {};
  for (const id of list) for (const [k, v] of Object.entries(NODE_BY_ID[id]?.stats || {})) g[k] = (g[k] || 0) + v;
  return g;
}
