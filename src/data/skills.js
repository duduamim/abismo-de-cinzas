// Gemas de habilidade. Cada gema equipada num espaço de habilidade vira uma habilidade
// que o personagem usa sozinho quando faz sentido.

export const SKILL_SLOTS = ['skill1', 'skill2', 'skill3', 'skill4'];
export const GEM_MAX_LEVEL = 20;
export const gemXpToNext = (lvl) => Math.round(BAL.gemXpBase * Math.pow(lvl, BAL.gemXpExp));
import { BAL } from '../game/balance.js';

const g = (l, a, b) => a * Math.pow(b, l - 1);

export const SKILLS = {
  heavy_strike: {
    name: 'Golpe Esmagador', attr: 'str', tags: ['Ataque', 'Corpo a corpo'], req: 'melee',
    type: 'melee_single', mana: (l) => 5 + Math.floor(l / 3), cd: 2.5,
    mult: (l) => 1.8 + 0.07 * (l - 1),
    desc: (l, s) => `Golpeia um inimigo com força bruta, causando ${pct(s.mult(l))} do dano da arma.`,
  },
  whirl: {
    name: 'Redemoinho de Aço', attr: 'str', tags: ['Ataque', 'Área', 'Corpo a corpo'], req: 'melee',
    type: 'melee_aoe', mana: (l) => 8 + Math.floor(l / 2), cd: 4, radius: 2.6,
    mult: (l) => 0.95 + 0.04 * (l - 1),
    desc: (l, s) => `Gira a arma e atinge todos os inimigos num raio de ${s.radius} metros com ${pct(s.mult(l))} do dano da arma.`,
  },
  war_cry: {
    name: 'Brado de Guerra', attr: 'str', tags: ['Grito', 'Duração'], req: null,
    type: 'buff', mana: (l) => 8, cd: 14, dur: 6,
    buff: (l) => 30 + 2 * (l - 1),
    desc: (l, s) => `Por ${s.dur} segundos, seus ataques causam ${s.buff(l)}% de dano a mais.`,
  },
  split_arrow: {
    name: 'Flecha Fendida', attr: 'dex', tags: ['Ataque', 'Projétil', 'Arco'], req: 'bow',
    type: 'multi_proj', mana: (l) => 6 + Math.floor(l / 3), cd: 2,
    arrows: (l) => 3 + Math.floor(l / 6), mult: (l) => 0.85 + 0.04 * (l - 1),
    desc: (l, s) => `Dispara ${s.arrows(l)} flechas em inimigos diferentes, cada uma com ${pct(s.mult(l))} do dano da arma.`,
  },
  fireball: {
    name: 'Esfera Ígnea', attr: 'int', tags: ['Magia', 'Fogo', 'Projétil', 'Área'], req: null,
    type: 'spell_proj', mana: (l) => 9 + Math.floor(l / 2), cd: 1.6, cast: 0.75, radius: 1.6, dmgType: 'fire', range: 7.5,
    base: (l) => [Math.round(g(l, 7, 1.17)), Math.round(g(l, 12, 1.17))],
    desc: (l, s) => { const b = s.base(l); return `Lança uma esfera de fogo que explode no alvo, causando ${b[0]}-${b[1]} de Dano de Fogo num raio de ${s.radius} metros.`; },
  },
  chain_light: {
    name: 'Corrente de Raios', attr: 'int', tags: ['Magia', 'Raio', 'Encadeamento'], req: null,
    type: 'spell_chain', mana: (l) => 10 + Math.floor(l / 2), cd: 2.4, cast: 0.6, jump: 3.5, dmgType: 'light', range: 6.5,
    chains: (l) => 3 + Math.floor(l / 5),
    base: (l) => [Math.round(g(l, 3, 1.17)), Math.round(g(l, 17, 1.17))],
    desc: (l, s) => { const b = s.base(l); return `Um raio salta entre até ${s.chains(l)} inimigos, causando ${b[0]}-${b[1]} de Dano de Raio a cada um.`; },
  },
  frost_nova: {
    name: 'Nova de Geada', attr: 'int', tags: ['Magia', 'Gelo', 'Área'], req: null,
    type: 'spell_nova', mana: (l) => 12 + Math.floor(l / 2), cd: 4.5, cast: 0.6, radius: 3, dmgType: 'cold',
    base: (l) => [Math.round(g(l, 6, 1.17)), Math.round(g(l, 10, 1.17))],
    desc: (l, s) => { const b = s.base(l); return `Libera uma onda de gelo ao seu redor, causando ${b[0]}-${b[1]} de Dano de Gelo num raio de ${s.radius} metros.`; },
  },
};

const pct = (m) => `${Math.round(m * 100)}%`;
export const ATTR_COLOR = { str: '#c84a3a', dex: '#3aa84a', int: '#3a6ad8' };
