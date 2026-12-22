// As três classes. Qualquer uma usa qualquer item: muda o começo, o bônus próprio e a entrada na árvore de passivas.
import { BAL } from '../game/balance.js';

export const HEROES = {
  quebraferro: {
    name: 'Quebra-Ferro', attr: 'str', attrName: 'Força', color: '#c84a3a', sector: 'str',
    who: 'Ferreiro que sobreviveu ao incêndio da própria forja.',
    how: 'Entra no meio dos inimigos e aguenta.',
    bonus: () => `Recebe ${BAL.hero.guardPer}% menos dano por inimigo próximo, até ${BAL.hero.guardMax}%.`,
    equip: { weapon: 'w_mace', offhand: 's_buckler', body: 'b_doublet', skill1: 'gem_heavy' }, bag: ['h_hood'],
    skin: ['#4a2028', '#9a4e3a', '#db9a74', '#f2be94'], hair: '#8a3a20',
  },
  rastreador: {
    name: 'Rastreadora', attr: 'dex', attrName: 'Destreza', color: '#3aa84a', sector: 'dex',
    who: 'Caçadora que segue rastros nas cinzas.',
    how: 'Atira de longe e recua quando encostam.',
    bonus: () => 'Com arma à distância, mantém o inimigo longe e recua entre um disparo e outro.',
    equip: { weapon: 'w_bow', helmet: 'h_hood', body: 'b_doublet', skill1: 'gem_split' }, bag: [],
    skin: ['#2a1622', '#5a3226', '#8a5638', '#b87c50'], hair: '#1e1a22',
  },
  brasario: {
    name: 'Brasário', attr: 'int', attrName: 'Inteligência', color: '#3a6ad8', sector: 'int',
    who: 'Guarda no corpo a última brasa de um templo.',
    how: 'Queima grupos inteiros com magia. Frágil de perto.',
    bonus: () => `Ganha Escudo de Energia igual a ${BAL.hero.manaShield}% da mana máxima.`,
    equip: { weapon: 'w_staff', body: 'b_robe', skill1: 'gem_fire' }, bag: ['h_hood'],
    skin: ['#3a2a3c', '#7e6468', '#c0a69c', '#e2d0c0'], hair: '#b8b4b0',
  },
};
export const HERO_IDS = Object.keys(HEROES);
