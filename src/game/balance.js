// Números de balanceamento num só lugar (ajustados com tools/sim.mjs).
export const BAL = {
  xpBase: 60, xpExp: 2.75,         // XP para o próximo nível: xpBase * nível^xpExp + 100
  gemXpBase: 150, gemXpExp: 2.65,  // XP da gema para o próximo nível
  gemXpShare: 0.3,                 // fração do XP do abate que vai para cada gema equipada
  goldBase: 1.0, goldGrowth: 1.07, // ouro por abate comum na área 1 e crescimento por nível
  enemyHpGrowth: 1.155,            // vida dos inimigos por nível de área
  enemyDmgGrowth: 1.115,           // dano dos inimigos por nível de área
  areaLead: 0,                     // área pode estar até N níveis acima do personagem
  cleanMapsToAdvance: 2,           // mapas seguidos sem morrer para subir de área (depois de uma morte)
  deathXpLoss: 0.05,               // fração do XP do nível perdida ao morrer
  rollCd: 4,                       // recarga da esquiva (s)
  slamCd: 6, slamTime: 1.3, slamDmg: 2.6, slamRadius: 2.2, // golpe carregado do chefe
  hero: {
    guardPer: 5, guardMax: 20, guardRadius: 2.6, // Quebra-Ferro: % de dano a menos por inimigo perto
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
