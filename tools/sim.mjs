// Simulador de balanceamento: roda a lógica real do jogo sem navegador.
// Uso: node tools/sim.mjs [horas=6] [seed-runs=1]
// Um "jogador automático" equipa o melhor equipamento e as gemas a cada mapa.
const noop = () => {};
const ctxStub = new Proxy({}, { get: () => noop });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctxStub, addEventListener: noop, style: {} }) };
globalThis.ImageData = class { constructor(a, b, c) { if (typeof a === 'number') { this.width = a; this.height = b; this.data = new Uint8ClampedArray(a * b * 4); } else { this.data = a; this.width = b; this.height = c; } } };
globalThis.window = { addEventListener: noop, innerWidth: 1000, innerHeight: 800 };
globalThis.localStorage = { getItem: () => null, setItem: noop, removeItem: noop };
globalThis.Image = class {};

const { World } = await import('../src/game/world.js');
const { Game, bus } = await import('../src/game/game.js');
const st = await import('../src/game/state.js');
const { getBase } = await import('../src/game/itemgen.js');
const { CLASSES } = await import('../src/data/items.js');
const { SKILLS } = await import('../src/data/skills.js');

const { NODES, canAllocate } = await import('../src/data/passives.js');
// BAL='{"xpExp":2.6}' testa outros números sem editar o arquivo
const { BAL } = await import('../src/game/balance.js');
if (process.env.BAL) { const o = JSON.parse(process.env.BAL); Object.assign(BAL.drop, o.drop || {}); delete o.drop; Object.assign(BAL, o); }
const HOURS = +(process.argv[2] || 6);
const DT = 0.05;

const world = Object.create(World.prototype);
Object.assign(world, { zoom: 3, time: 0, camX: 0, camY: 0, radius: 8 });
const game = new Game(world);
st.newCharacter();
game.startMap();

function allItems() {
  const out = [];
  for (const it of st.state.inventory) out.push({ it, from: st.state.inventory });
  for (const t of st.state.stash.tabs) for (const it of t.items) out.push({ it, from: t.items });
  return out;
}
// ordem de passivas do jogador automático (guerreiro simples)
const BUILD = ['str', 'sd', 'is', 'dex'].flatMap((k) => ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'c0', 'c1', 'c2', 'x'].map((n) => `${k}_${n}`)).concat(NODES.filter((n) => n.kind !== 'keystone').map((n) => n.id));
if (process.env.SELLWORSE !== '0') st.state.settings.filter.sellWorse = true;
function autoEquip() {
  st.equipBest();
  while (st.passivePoints() > 0) { const id = BUILD.find((x) => canAllocate(st.state.passives, x)); if (!id || !st.allocate(id)) break; }
  // gemas: preenche os espaços vazios com as de maior nível compatíveis
  const s = st.getStats();
  for (const slot of st.SKILL_SLOTS) {
    if (st.state.equipment[slot]) continue;
    const ok = allItems().filter(({ it }) => getBase(it).cls === 'gem').filter(({ it }) => {
      const sk = SKILLS[getBase(it).skill];
      return !(sk.req === 'bow' && !s.ranged) && !(sk.req === 'melee' && s.ranged)
        && !st.SKILL_SLOTS.some((k) => st.state.equipment[k] && getBase(st.state.equipment[k]).skill === sk.id);
    }).sort((a, b) => b.it.level - a.it.level)[0];
    if (ok) { ok.from.splice(ok.from.indexOf(ok.it), 1); st.state.equipment[slot] = ok.it; }
  }
  st.markDirty();
}
bus.on('map', autoEquip);
// quem mata o personagem
const killers = {};
const dp = game.damagePlayer.bind(game);
game.damagePlayer = (raw, type, src, ev) => { const was = game.player.dead; dp(raw, type, src, ev); if (!was && game.player.dead) { const k = src.tier + ':' + src.type; killers[k] = (killers[k] || 0) + 1; } };

// contadores de orbes (inventário + baú)
function orbCount() {
  const c = {};
  for (const { it } of allItems()) if (getBase(it).cls === 'currency') c[it.base] = (c[it.base] || 0) + (it.stack || 1);
  return c;
}

const rows = [];
let t = 0, nextReport = 1800;
const t0 = Date.now();
let lastProg = 0, lastKey = '';
while (t < HOURS * 3600) {
  game.update(DT);
  t += DT;
  const key = st.state.stats.kills + ':' + world.exploredCount + ':' + game.inTown + ':' + st.state.stats.mapsDone;
  if (key !== lastKey) { lastKey = key; lastProg = t; }
  if (process.env.STALL && t - lastProg > 300) {
    const p = game.player;
    console.log('TRAVOU em', (t / 3600).toFixed(2), 'h', { inTown: game.inTown, phase: game.townPhase, wantTown: game.wantTown, cd: game.townCooldown,
      pos: [p.x, p.y], dead: p.dead, path: p.path && p.path.slice(0, 4), exploring: p.exploring, target: p.target && [p.target.x, p.target.y, p.target.hp, p.target.type],
      lootT: p.lootTarget && [p.lootTarget.x, p.lootTarget.y, p.lootTarget.wanted], castLock: p.castLock, atk: p.atk,
      portal: game.portal, portalOpen: game.portalOpen, explored: world.exploredPct(), boss: game.boss && [game.boss.x, game.boss.y, game.boss.hp],
      floorHere: world.isFloor(Math.round(p.x), Math.round(p.y)), alive: game.enemies.filter((e) => e.hp > 0).length });
    break;
  }
  if (t >= nextReport) {
    nextReport += 1800;
    const s = st.getStats();
    const o = orbCount();
    rows.push({
      h: (t / 3600).toFixed(1), lvl: st.state.player.level, area: st.state.area.level, best: st.state.area.best,
      maps: st.state.stats.mapsDone, kills: st.state.stats.kills, deaths: st.state.stats.deaths, found: st.state.stats.orbsFound, trips: st.state.stats.townTrips,
      dps: Math.round(s.dps), life: s.life, gold: st.state.player.gold,
      orbs: st.ORB_IDS.map((id) => o[id] || 0).join('/'),
      gems: st.SKILL_SLOTS.map((k) => st.state.equipment[k] ? st.state.equipment[k].level : '-').join(','),
    });
  }
}
console.table(rows);
console.log('mortes por inimigo', killers);
if (process.env.DUMP) {
  const p0 = game.player;
  console.log('castLock', p0.castLock, 'atk', p0.atk, 'speed', game.moveSpeed(), 'ms', st.getStats().ms, 'path0', p0.path && p0.path.slice(0,3), 'think', p0.think, 'exploring', p0.exploring);
  const before = [p0.x, p0.y]; for (let k = 0; k < 20; k++) game.update(DT); console.log('moved', before, [p0.x, p0.y], p0.path && p0.path.slice(0,3));
  const p = game.player;
  console.log({ inTown: game.inTown, phase: game.townPhase, wantTown: game.wantTown, cd: game.townCooldown, wait: game.townWait,
    pos: [p.x, p.y], dead: p.dead, path: p.path && p.path.length, target: !!p.target, loot: game.loot.length, lootT: !!p.lootTarget,
    wanted: game.loot.filter(l=>l.wanted).length, enemies: game.enemies.length, alive: game.enemies.filter(e=>e.hp>0).length,
    portalOpen: game.portalOpen, explored: world.exploredPct(), boss: game.boss && game.boss.hp, fill: st.inventoryFill(),
    stash: st.state.stash.tabs.map(t=>t.items.length), area: st.state.area });
}
console.log(`orbes = Turvo/Acréscimo/Régio/Caótico/Equilíbrio/Exaltado · simulado em ${((Date.now() - t0) / 1000).toFixed(0)}s`);
