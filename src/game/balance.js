// Números de balanceamento num só lugar (ajustados com tools/sim.mjs).
export const BAL = {
  xpBase: 60, xpExp: 2.75,         // XP para o próximo nível: xpBase * nível^xpExp + 100
  gemXpBase: 150, gemXpExp: 2.65,  // XP da gema para o próximo nível
  gemXpShare: 0.3,                 // fração do XP do abate que vai para cada gema equipada
  goldBase: 1.0, goldGrowth: 1.07, // ouro por abate comum na área 1 e crescimento por nível
  enemyHpGrowth: 1.155,            // vida dos inimigos por nível de área
  enemyDmgGrowth: 1.115,           // dano dos inimigos por nível de área
  // multiplicador do dano por nível de área [nível, vezes]; entre os pontos a curva é suave
  enemyDmgCurve: [[1, 1.5], [5, 4.3], [12, 6], [18, 3.7], [28, 1.9], [36, 0.76], [44, 0.33], [60, 0.1]],
  areaLead: 0,                     // área pode estar até N níveis acima do personagem
  cleanMapsToAdvance: 2,           // mapas seguidos sem morrer para subir de área (depois de uma morte)
  deathXpLoss: 0.05,               // fração do XP do nível perdida ao morrer
  rollCd: 4,                       // recarga da esquiva (s)
  slamCd: 6, slamTime: 1.3, slamDmg: 2.6, slamRadius: 2.2, // golpe carregado do chefe
  hero: {
    guardPer: 8, guardMax: 32, guardRadius: 2.6, // Quebra-Ferro: % de dano a menos por inimigo perto
    kiteDist: 3.2, kiteSpeed: 0.7,              // Rastreadora: recua se o inimigo estiver mais perto que isso
    manaShield: 30,                             // Brasário: % da mana máxima que vira escudo de energia
  },
  drop: {
    item: 0.06,                    // chance de item por inimigo comum
    orb: 0.006, orbRare: 0.08,     // chance de orbe: comum / raro
    orbBoss: 0.4, orbBoss2: 0.08,  // chefe: primeiro e segundo orbe
    gem: 0.004, gemRare: 0.05, gemBoss: 0.2,
  },
};

// Dano base de um inimigo na área `lvl`
export function enemyDamage(lvl) {
  const c = BAL.enemyDmgCurve;
  let i = 1;
  while (i < c.length - 1 && lvl > c[i][0]) i++;
  const [l0, m0] = c[i - 1], [l1, m1] = c[i], k = (Math.min(lvl, c.at(-1)[0]) - l0) / (l1 - l0);
  return 2.6 * Math.pow(BAL.enemyDmgGrowth, lvl - 1) * m0 * Math.pow(m1 / m0, k);
}
