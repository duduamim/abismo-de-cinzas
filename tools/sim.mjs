// Simulador de balanceamento: roda a lógica real do jogo sem navegador.
// Uso: node tools/sim.mjs [horas=6]   CLASSE=rastreador escolhe a classe (quebraferro, rastreador, brasario)
// Um "jogador automático" equipa o melhor equipamento e as gemas a cada mapa.
// A linha "risco" mostra, por faixa de área: mortes por hora, tempo na faixa e a menor vida média por mapa
// SEED=7 repete a mesma partida
if (process.env.SEED) { let r = +process.env.SEED >>> 0; Math.random = () => { r = (r + 0x6D2B79F5) >>> 0; let x = Math.imul(r ^ (r >>> 15), 1 | r); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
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
const { SKILLS, skillFits } = await import('../src/data/skills.js');

const { HEROES } = await import('../src/data/classes.js');
const HERO = process.env.CLASSE || 'quebraferro';
if (!HEROES[HERO]) throw new Error('CLASSE desconhecida: ' + HERO);
const { NODES } = await import('../src/data/passives.js');
// BAL='{"xpExp":2.6}' testa outros números sem editar o arquivo
const { BAL } = await import('../src/game/balance.js');
if (process.env.BAL) { const o = JSON.parse(process.env.BAL); Object.assign(BAL.drop, o.drop || {}); delete o.drop; Object.assign(BAL, o); }
const HOURS = +(process.argv[2] || 6);
const DT = 0.05;

const world = Object.create(World.prototype);
Object.assign(world, { zoom: 3, time: 0, camX: 0, camY: 0, radius: 8 });
const game = new Game(world);
st.newCharacter(HERO);
game.startMap();

function allItems() {
  const out = [];
  for (const it of st.state.inventory) out.push({ it, from: st.state.inventory });
  for (const t of st.state.stash.tabs) for (const it of t.items) out.push({ it, from: t.items });
  return out;
}
// ordem de passivas do jogador automático
const BUILD = { quebraferro: ['str', 'sd', 'is', 'dex'], rastreador: ['dex', 'sd', 'di', 'str'], brasario: ['int', 'is', 'di', 'str'] }[HERO].flatMap((k) => ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'c0', 'c1', 'c2', 'x'].map((n) => `${k}_${n}`)).concat(NODES.filter((n) => n.kind !== 'keystone').map((n) => n.id));
if (process.env.SELLWORSE !== '0') st.state.settings.filter.sellWorse = true;
function autoEquip() {
  st.equipBest();
  while (st.passivePoints() > 0) { const id = BUILD.find((x) => st.canTake(x)); if (!id || !st.allocate(id)) break; }
  // gemas: preenche os espaços vazios com as de maior nível compatíveis
  const s = st.getStats();
  for (const slot of st.SKILL_SLOTS) {
    if (st.state.equipment[slot]) continue;
    const ok = allItems().filter(({ it }) => getBase(it).cls === 'gem').filter(({ it }) => {
      const sk = SKILLS[getBase(it).skill];
      // o jogador automático usa só gemas do atributo da classe e não repete habilidade
      return sk.attr === HEROES[HERO].attr && skillFits(sk, s)
        && !st.SKILL_SLOTS.some((k) => st.state.equipment[k] && getBase(st.state.equipment[k]).skill === getBase(it).skill);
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

// risco por faixa de 4 áreas: horas, mortes por hora e a menor vida média por mapa
const risk = {};
let low = 1, lowArea = 0;
const band = (l) => { const b = Math.floor((l - 1) / 4) * 4 + 1; return risk[b] ||= { h: 0, deaths: 0, low: 0, maps: 0 }; };
bus.on('death', () => band(game.mapLevel).deaths++);
bus.on('map', () => { if (game.inTown || game.mapTime > 0) return; if (lowArea) { const r = band(lowArea); r.low += low; r.maps++; } low = 1; lowArea = game.mapLevel; });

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
  band(game.mapLevel).h += DT / 3600;
  low = Math.min(low, (st.state.player.life + st.state.player.es) / (st.getStats().life + st.getStats().es));
  const key = st.state.stats.kills + ':' + world.exploredCount + ':' + game.inTown + ':' + st.state.stats.mapsDone;
  if (key !== lastKey) { lastKey = key; lastProg = t; }
  if (process.env.STALL && t - lastProg > 300) {
    const p = game.player;
    console.log('TRAVOU em', (t / 3600).toFixed(2), 'h', { inTown: game.inTown, phase: game.townPhase, wantTown: game.wantTown, cd: game.townCooldown,
      pos: [p.x, p.y], dead: p.dead, path: p.path && p.path.slice(0, 4), exploring: p.exploring, target: p.target && [p.target.x, p.target.y, p.target.hp, p.target.type],
      lootT: p.lootTarget && [p.lootTarget.x, p.lootTarget.y, p.lootTarget.wanted], castLock: p.castLock, atk: p.atk,
      portal: game.portal, portalOpen: game.portalOpen, explored: world.exploredPct(), boss: game.boss && [game.boss.x, game.boss.y, game.boss.hp],
      floorHere: world.isFloor(Math.round(p.x), Math.round(p.y)), alive: game.enemies.filter((e) => e.hp > 0).length });
    // últimos passos do ciclo em que ele ficou preso
    for (let k = 0; k < 60; k++) {
      game.update(DT);
      const e = p.target;
      console.log(p.x.toFixed(2), p.y.toFixed(2), 'alvo', e ? `${e.type} ${e.x.toFixed(2)},${e.y.toFixed(2)} hp ${Math.round(e.hp)} visao ${world.los(p.x, p.y, e.x, e.y)}` : '-', 'fim', p.path && p.path[p.path.length - 1], 'explora', p.exploring, 'loot', !!p.lootTarget, 'atk', p.atk.toFixed(2));
    }
    process.exitCode = 1;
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
console.log(HERO, 'mortes por inimigo', killers);
console.log('risco', Object.entries(risk).map(([b, r]) => `${b}-${+b + 3}: ${(r.deaths / r.h).toFixed(1)}/h ${r.h.toFixed(1)}h vida ${Math.round(100 * r.low / Math.max(1, r.maps))}%`).join(' | '));
if (process.env.GEAR) console.log(Object.entries(st.state.equipment).map(([k, i]) => `${k}: ${i.name || getBase(i).name} ${i.level || i.rarity}`).join('\n'), '\npassivas', st.state.passives.length, 'es', st.getStats().es, 'magia', Math.round(st.getStats().spellInc));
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
