// Lógica do jogo: personagem automático, habilidades, inimigos, combate, loot,
// portal da área e ida ao Acampamento para guardar itens no baú.
import { areaName, themeFor } from './world.js';
import {
  state, getStats, markDirty, addToInventory, canFit, xpToNext, isVip,
  inventoryFill, lootAction, depositAll, sellByRules, sellOverflow, SKILL_SLOTS,
} from './state.js';
import { rollEquipment, rollCurrency, rollGem, getBase, itemDisplayName, pick, rand, randInt } from './itemgen.js';
import { RARITIES } from '../data/items.js';
import { SKILLS, skillFits, GEM_MAX_LEVEL, gemXpToNext } from '../data/skills.js';
import { BAL, enemyDamage } from './balance.js';

// ---------- Eventos simples para a UI ----------
const listeners = {};
export const bus = {
  on(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
  emit(ev, data) { (listeners[ev] || []).forEach((fn) => fn(data)); },
};
const sfx = (name) => bus.emit('sfx', name);
export const log = (text, color) => bus.emit('log', { text, color });

// ---------- Taxas de drop por inimigo comum (raros e chefes têm as suas) ----------
export const DROP = BAL.drop;

// ---------- Inimigos ----------
const ENEMY_TYPES = {
  skeleton: { name: 'Esqueleto Errante', hp: 1, dmg: 1, speed: 2.3, aps: 1.1, range: 1.3, color: 0xd8d0bc, scale: 1 },
  ghoul: { name: 'Carniçal Faminto', hp: 0.75, dmg: 0.75, speed: 3.4, aps: 1.5, range: 1.2, color: 0x6f7f5c, scale: 0.9 },
  brute: { name: 'Bruto Corrompido', hp: 2.2, dmg: 0.95, speed: 1.7, aps: 0.8, range: 1.5, color: 0x6a4636, scale: 1.45 },
  cultist: { name: 'Cultista da Brasa', hp: 0.8, dmg: 0.85, speed: 2.0, aps: 0.75, range: 6, color: 0x7a2222, scale: 1, dmgType: 'fire', ranged: true, proj: '255,120,50' },
  wraith: { name: 'Espectro Gélido', hp: 0.9, dmg: 0.85, speed: 2.6, aps: 0.85, range: 5.5, color: 0x6aa0c8, scale: 1, dmgType: 'cold', ranged: true, proj: '150,210,255' },
  spider: { name: 'Viúva do Vazio', hp: 0.7, dmg: 0.7, speed: 3.6, aps: 1.4, range: 1.3, scale: 1, dmgType: 'chaos' },
  sentinel: { name: 'Sentinela da Tormenta', hp: 1.3, dmg: 0.9, speed: 1.8, aps: 0.7, range: 5, scale: 1.1, dmgType: 'light', ranged: true, proj: '255,240,120' },
};
// Modificadores de inimigos raros
const RARE_MODS = [
  { id: 'fast', name: 'Veloz', speed: 1.35, aps: 1.25 },
  { id: 'tough', name: 'Couraçado', hp: 1.6 },
  { id: 'vamp', name: 'Vampírico', leech: 0.04 },
  { id: 'fire', name: 'Incendiário', extra: 'fire' },
  { id: 'cold', name: 'Gélido', extra: 'cold' },
  { id: 'light', name: 'Voltaico', extra: 'light' },
];
const DMG_COLOR = { phys: '#ff5050', fire: '#ff8040', cold: '#80c0ff', light: '#ffe860', chaos: '#d070e0' };
const RARE_FIRST = ['Grask', 'Vorhul', 'Ixara', 'Murn', 'Sethe', 'Kalvo', 'Odrah', 'Brennoc', 'Yzel', 'Thalgor'];
const RARE_EPI = ['o Profanado', 'a Insaciável', 'o Pútrido', 'o Sem-Olhos', 'a Chorosa', 'o Faminto', 'a Esquecida', 'o Rachado'];

// ---------- Jogo ----------
export class Game {
  constructor(world) {
    this.world = world;
    this.enemies = [];
    this.corpses = [];
    this.loot = [];
    this.projectiles = [];
    this.effects = [];
    this.floats = [];
    this.player = null;
    this.time = 0;
    this.inTown = false;
    this.saved = null;
    this.wantTown = false;
    this.townCooldown = 0;
    this.sessionGain = { xp: 0, gold: 0, orbs: 0, t: 0 };
    this.hazards = [];
    this.bolts = [];
    this.traps = []; // armadilhas no chão
    this.zones = []; // áreas que acertam em ondas (Chuva de Flechas)
  }

  // ---------- Mapa ----------
  startMap() {
    this.saved = null;
    this.inTown = false;
    this.town = null;
    this.wantTown = false;
    this.enemies = []; this.loot = []; this.projectiles = []; this.effects = []; this.corpses = []; this.hazards = []; this.bolts = []; this.traps = []; this.zones = [];
    const lvl = state.area.level;
    this.world.generate(lvl);
    this.mapLevel = lvl;
    this.bossDead = false;
    this.portalOpen = false;
    this.mapTime = 0;
    this.mapDeaths = 0;
    this.spawnPlayer();
    this.spawnMonsters(lvl);
    this.spawnPortal();
    this.world.updateFog(this.player.x, this.player.y, this.lightRadius(), true);
    this.world.follow(this.player.x, this.player.y, 0, true);
    log(`Você entrou em ${areaName(lvl)} (nível ${lvl}).`, '#d8c8a0');
    bus.emit('map', { level: lvl, name: areaName(lvl) });
  }

  areaTitle() { return this.inTown ? 'Acampamento dos Exilados' : areaName(state.area.level); }
  lightRadius() { return this.inTown ? 30 : 7.5 * (1 + getStats().lightRadius / 100); }

  spawnPlayer() {
    const r = this.world.startRoom;
    const s = getStats();
    const first = !this.player;
    this.player = {
      x: r.cx, y: r.cy, path: null, target: null, atk: 0, think: 0, face: 0, cd: {}, castLock: 0,
      dead: false, deadT: 0, lastHit: 99, heal: 0, healT: 0, lunge: 0, lootTarget: null, buffUntil: 0, buffDmg: 0, veil: null, rollCd: 0, roll: null,
    };
    if (first) {
      state.player.life = Math.min(state.player.life || s.life, s.life);
      state.player.mana = Math.min(state.player.mana ?? s.mana, s.mana);
    }
  }

  spawnMonsters(lvl) {
    const pool = themeFor(lvl).enemies;
    for (const r of this.world.rooms) {
      if (r === this.world.startRoom) continue;
      const packs = r === this.world.exitRoom ? 1 : randInt(1, 2);
      for (let p = 0; p < packs; p++) {
        const type = pool[Math.min(pool.length - 1, Math.floor(Math.random() ** 1.6 * pool.length))];
        const n = randInt(2, 5);
        const cx = r.x + 1 + randInt(0, r.w - 3), cy = r.y + 1 + randInt(0, r.h - 3);
        const rareLeader = Math.random() < (lvl < 3 ? 0.05 : 0.11);
        for (let i = 0; i < n; i++) {
          const x = cx + rand(-1.2, 1.2), y = cy + rand(-1.2, 1.2);
          if (!this.world.isFloor(Math.round(x), Math.round(y))) continue;
          this.spawnEnemy(type, lvl, x, y, rareLeader && i === 0 ? 'rare' : 'normal');
        }
      }
    }
    const er = this.world.exitRoom;
    this.boss = this.spawnEnemy(themeFor(lvl).boss.type, lvl, er.cx, er.cy, 'boss');
  }

  spawnEnemy(typeId, lvl, x, y, tier = 'normal') {
    const t = ENEMY_TYPES[typeId];
    const mult = { normal: 1, rare: 3, boss: 5 }[tier];
    const mods = [];
    if (tier === 'rare') while (mods.length < (lvl < 10 ? 1 : 2)) { const m = pick(RARE_MODS); if (!mods.includes(m)) mods.push(m); }
    const mm = (k) => mods.reduce((a, m) => a * (m[k] || 1), 1);
    const hp = Math.round(22 * Math.pow(BAL.enemyHpGrowth, lvl - 1) * t.hp * mult * mm('hp'));
    const e = {
      type: typeId, def: t, tier, lvl, x, y, hp, maxHp: hp, mods, chill: 0, shock: 0, ignite: 0, igniteDps: 0, slamCd: 3, cast: 0,
      dmg: enemyDamage(lvl) * t.dmg * (tier === 'boss' ? 1.25 : tier === 'rare' ? 1.3 : 1),
      speed: t.speed * (tier === 'boss' ? 0.85 : 1) * mm('speed'), aps: t.aps * (tier === 'boss' ? 0.8 : 1) * mm('aps'), range: t.range * (tier === 'boss' ? 1.2 : 1),
      xp: 9 * Math.pow(1.13, lvl - 1) * (tier === 'boss' ? 20 : tier === 'rare' ? 5 : 1),
      gold: Math.ceil(BAL.goldBase * Math.pow(BAL.goldGrowth, lvl - 1) * (tier === 'boss' ? 25 : tier === 'rare' ? 5 : 1)),
      aggro: false, path: null, repath: Math.random() * 0.5, atk: Math.random(), flash: 0, dying: 0, lunge: 0,
      name: tier === 'boss' ? themeFor(lvl).boss.name : tier === 'rare' ? `${pick(RARE_FIRST)}, ${pick(RARE_EPI)}` : t.name,
    };
    this.enemies.push(e);
    return e;
  }

  spawnPortal() {
    const er = this.world.exitRoom;
    let px = er.cx + 2, py = er.cy;
    if (!this.world.isFloor(px, py)) { px = er.cx; py = er.cy; }
    this.portal = { x: px, y: py };
  }

  openPortal() {
    this.portalOpen = true;
    sfx('portal');
    log('O portal para a próxima área se abriu.', '#80b0ff');
  }

  nextMap() {
    state.stats.mapsDone++;
    if (!state.area.farm) {
      const nextLvl = state.area.level + 1;
      if (this.mapDeaths > 0) {
        // morreu: desce uma área e precisa de mapas limpos seguidos para voltar a subir
        state.area.clean = 0;
        if (state.area.level > 1) state.area.level--;
        log(`Houve mortes neste mapa: descendo para a área ${state.area.level} para se fortalecer.`, '#ff9060');
      } else {
        state.area.clean = (state.area.clean || 0) + 1;
        if (state.player.level < nextLvl - BAL.areaLead) log(`Para avançar à área ${nextLvl} é preciso nível ${nextLvl - BAL.areaLead}. Repetindo a área.`, '#c8b088');
        else if (state.area.clean < BAL.cleanMapsToAdvance) log(`Mais ${BAL.cleanMapsToAdvance - state.area.clean} mapa(s) sem mortes para avançar.`, '#c8b088');
        else state.area.level = nextLvl;
      }
    }
    state.area.best = Math.max(state.area.best, state.area.level);
    this.startMap();
  }

  // ---------- Acampamento ----------
  requestTown() {
    if (this.inTown) return;
    this.wantTown = true;
    this.townCooldown = 0;
    log('O exilado vai voltar ao Acampamento assim que estiver seguro.', '#80b0ff');
  }

  goToTown() {
    const p = this.player;
    this.wantTown = false;
    state.stats.townTrips++;
    for (const e of this.enemies) { e.aggro = false; e.path = null; }
    this.saved = {
      world: this.world.saveLevel(), enemies: this.enemies, loot: this.loot, corpses: this.corpses,
      portal: this.portal, boss: this.boss, portalOpen: this.portalOpen, px: p.x, py: p.y,
    };
    this.enemies = []; this.loot = []; this.projectiles = []; this.effects = []; this.corpses = []; this.hazards = []; this.bolts = []; this.traps = []; this.zones = [];
    this.world.generateTown();
    this.inTown = true;
    this.buildTown();
    Object.assign(p, { x: this.town.portal.x, y: this.town.portal.y - 1, path: null, target: null, chase: null, lootTarget: null });
    this.townPhase = 'vendor';
    this.townWait = 0.6;
    this.world.updateFog(p.x, p.y, this.lightRadius(), true);
    this.world.follow(p.x, p.y, 0, true);
    log('Abriu um portal para o Acampamento.', '#80b0ff');
    bus.emit('map');
  }

  buildTown() {
    this.world.props = [
      { kind: 'tent', x: 5, y: 6, scale: 1.6 }, { kind: 'tent', x: 21, y: 6, scale: 1.6 },
      { kind: 'crate', x: 4, y: 9 }, { kind: 'barrel', x: 5, y: 10 }, { kind: 'crate', x: 21, y: 15 },
      { kind: 'barrel', x: 20, y: 16 }, { kind: 'barrel', x: 4, y: 16 }, { kind: 'crate', x: 16, y: 6 },
    ];
    this.town = {
      stash: { x: 9, y: 7, label: 'Baú' },
      vendor: { x: 18, y: 8, label: 'Mercadora Ilsa' },
      portal: { x: 13, y: 16, label: 'Portal' },
    };
    this.portal = { x: 13, y: 16 };
    this.portalOpen = true;
    this.boss = null;
  }

  returnToDungeon() {
    const sv = this.saved;
    const p = this.player;
    this.world.restoreLevel(sv.world);
    Object.assign(this, { enemies: sv.enemies, loot: sv.loot, corpses: sv.corpses, projectiles: [], effects: [], traps: [], zones: [], portal: sv.portal, boss: sv.boss, portalOpen: sv.portalOpen });
    Object.assign(p, { x: sv.px, y: sv.py, path: null, target: null, chase: null, lootTarget: null });
    this.inTown = false;
    this.town = null;
    this.saved = null;
    for (const l of this.loot) l.wanted = lootAction(l.item) === 'pick';
    this.world.updateFog(p.x, p.y, this.lightRadius(), true);
    this.world.follow(p.x, p.y, 0, true);
    log(`Voltou para ${areaName(state.area.level)}.`, '#d8c8a0');
    bus.emit('map');
  }

  decideTown() {
    const p = this.player;
    if (this.townWait > 0) return;
    const T = this.town;
    const goal = this.townPhase === 'vendor' ? T.vendor : this.townPhase === 'stash' ? T.stash : T.portal;
    const d = Math.hypot(goal.x - p.x, goal.y - p.y);
    const reach = this.townPhase === 'portal' ? 0.6 : 1.7;
    if (d <= reach) {
      p.path = null;
      this.face(p, goal.x, goal.y);
      if (this.townPhase === 'vendor') {
        const r = sellByRules();
        if (r.n) log(`Vendeu ${r.n} itens para a mercadora por ${r.gold} ouro.`, '#e0c060');
        this.townPhase = 'stash';
        this.townWait = 0.8;
      } else if (this.townPhase === 'stash') {
        const n = depositAll();
        log(`Guardou ${n} itens no baú.`, '#c8b088');
        // o que não coube no baú (equipamento) é vendido, para sempre sobrar espaço para orbes
        const over = sellOverflow();
        if (over.n) log(`Baú cheio: vendeu ${over.n} itens que não couberam, por ${over.gold} ouro. Esvazie o baú (B).`, '#ff9060');
        if (inventoryFill() * 100 >= state.settings.filter.townAt * 0.6) {
          // o baú não aceitou quase nada: pausa as viagens para não ficar indo e voltando
          log('O baú está cheio! Libere espaço (B). Viagens pausadas por 5 minutos.', '#ff7060');
          this.townCooldown = 300;
        }
        this.townPhase = 'portal';
        this.townWait = 1;
      } else this.returnToDungeon();
      bus.emit('inventory');
      return;
    }
    if (!p.path || !p.path.length) {
      const gx = goal.x, gy = goal.y;
      if (this.townPhase === 'portal') {
        p.path = this.world.bfs(p.x, p.y, (x, y) => x === gx && y === gy, 3000);
        if (p.path) p.path.push([gx, gy]);
      } else p.path = this.world.bfs(p.x, p.y, (x, y) => Math.hypot(x - gx, y - gy) <= 1.5, 3000);
    }
  }

  // ---------- Atualização ----------
  update(dt) {
    this.time += dt;
    this.mapTime += dt;
    this.sessionGain.t += dt;
    if (this.townWait > 0) this.townWait -= dt;
    if (this.townCooldown > 0) this.townCooldown -= dt;
    this.updatePlayer(dt);
    for (const e of this.enemies) this.updateEnemy(e, dt);
    for (const e of this.enemies) if (e.dying > 1) this.corpses.push({ x: e.x, y: e.y, type: e.type, tier: e.tier, scale: e.def.scale * (e.tier === 'boss' ? 1.8 : e.tier === 'rare' ? 1.25 : 1), flip: Math.random() < 0.5, t: 0, blood: e.type !== 'skeleton' && e.type !== 'wraith' });
    this.enemies = this.enemies.filter((e) => !(e.dying > 1));
    for (const c of this.corpses) c.t += dt;
    this.corpses = this.corpses.filter((c) => c.t < 25);
    this.separate();
    this.updateProjectiles(dt);
    this.updateEffects(dt);
    this.updateHazards(dt);
    this.updateGround(dt);
    this.updateLoot(dt);
    for (const f of this.floats) f.t += dt;
    this.floats = this.floats.filter((f) => f.t < 1.1);
    this.world.updateFog(this.player.x, this.player.y, this.lightRadius());
    this.world.follow(this.player.x, this.player.y, dt);
  }

  moveAlong(ent, speed, dt) {
    if (!ent.path || !ent.path.length) return false;
    let remaining = speed * dt;
    while (remaining > 0 && ent.path.length) {
      const [tx, ty] = ent.path[0];
      const dx = tx - ent.x, dy = ty - ent.y;
      const d = Math.hypot(dx, dy);
      if (d <= remaining) { ent.x = tx; ent.y = ty; ent.path.shift(); remaining -= d; } else {
        ent.x += (dx / d) * remaining; ent.y += (dy / d) * remaining; remaining = 0;
      }
      ent.face = Math.atan2(dx, dy);
    }
    return true;
  }

  face(ent, tx, ty) { ent.face = Math.atan2(tx - ent.x, ty - ent.y); }

  // ---------- Personagem ----------
  updatePlayer(dt) {
    const p = this.player;
    const s = getStats();
    const pl = state.player;
    if (p.dead) {
      p.deadT += dt;
      if (p.deadT > 3) this.respawn();
      return;
    }
    // regeneração, frasco, mana e escudo de energia
    p.lastHit += dt;
    p.rollCd = Math.max(0, p.rollCd - dt);
    // esquiva: rola para fora do golpe carregado do chefe
    if (p.roll) {
      const r = p.roll;
      r.t += dt;
      const k = Math.min(1, r.t / r.dur);
      p.x = r.sx + (r.x - r.sx) * k; p.y = r.sy + (r.y - r.sy) * k;
      if (k >= 1) p.roll = null;
      return;
    }
    if (p.rollCd <= 0) {
      const h = this.hazards.find((z) => z.t > z.dur * 0.45 && Math.hypot(z.x - p.x, z.y - p.y) < z.r + 0.2);
      if (h && this.startRoll(h)) return;
    }
    pl.life = Math.min(s.life, pl.life + s.regen * dt);
    pl.mana = Math.min(s.mana, (pl.mana || 0) + s.manaRegen * dt);
    if (p.healT > 0) { const h = Math.min(p.healT, dt); pl.life = Math.min(s.life, pl.life + p.heal * h); p.healT -= h; }
    if (p.lastHit > 3 && pl.es < s.es) pl.es = Math.min(s.es, pl.es + s.es * 0.25 * dt);
    if (pl.es > s.es) pl.es = s.es;
    if (pl.life < s.life * 0.55 && p.healT <= 0) this.useFlask();
    for (const k of SKILL_SLOTS) if (p.cd[k] > 0) p.cd[k] -= dt;
    p.castLock = Math.max(0, p.castLock - dt);
    if (p.veil && this.time >= p.veil.until) p.veil = null;

    p.think -= dt;
    if (p.think <= 0) { p.think = 0.2; if (this.inTown) this.decideTown(); else this.decide(); }

    p.atk = Math.max(0, p.atk - dt);
    const tgt = p.target;
    if (tgt && tgt.hp > 0) {
      const d = Math.hypot(tgt.x - p.x, tgt.y - p.y);
      const los = this.world.los(p.x, p.y, tgt.x, tgt.y);
      if (p.atk <= 0 && this.trySkill(p, s, tgt, d, los)) p.path = null;
      else {
        const inRange = d <= s.range + (tgt.def.scale > 1.3 ? 0.4 : 0) && (!s.ranged || los);
        if (inRange) {
          p.path = null;
          this.face(p, tgt.x, tgt.y);
          if (p.atk <= 0) { p.atk = 1 / s.aps; this.playerAttack(tgt, s); } else if (pl.cls === 'rastreador' && s.ranged && p.castLock <= 0 && d < BAL.hero.kiteDist) this.backOff(p, tgt, dt);
        } else if (p.castLock <= 0) this.moveAlong(p, this.moveSpeed(), dt);
      }
    } else if (p.castLock <= 0) this.moveAlong(p, this.moveSpeed(), dt);

    if (!this.inTown) {
      if (p.lootTarget) {
        const l = p.lootTarget;
        if (!this.loot.includes(l)) p.lootTarget = null;
        else if (Math.hypot(l.x - p.x, l.y - p.y) < 0.9) { this.pickUp(l); p.lootTarget = null; }
      }
      if (this.portalOpen && Math.hypot(this.portal.x - p.x, this.portal.y - p.y) < 0.8 && !p.target) {
        this.nextMap();
        return;
      }
    }
    p.lunge = Math.max(0, p.lunge - dt * 4);
    p.flash = Math.max(0, (p.flash || 0) - dt);
  }

  // Rastreadora: anda para trás enquanto recarrega, desviando de paredes
  backOff(p, from, dt) {
    const a = Math.atan2(p.y - from.y, p.x - from.x), step = this.moveSpeed() * BAL.hero.kiteSpeed * dt;
    for (const turn of [0, 0.6, -0.6, 1.2, -1.2]) {
      const dx = Math.cos(a + turn), dy = Math.sin(a + turn);
      // olha meio passo à frente para não encostar na parede
      if (!this.world.isFloor(Math.round(p.x + dx * 0.5), Math.round(p.y + dy * 0.5)) || !this.world.isFloor(Math.round(p.x + dx * step), Math.round(p.y + dy * step))) continue;
      p.x += dx * step; p.y += dy * step;
      return;
    }
  }

  // Passo de Sombra: o ponto alcançável mais longe dos inimigos, sem sair do alcance do alvo
  shadowStep(tgt, s) {
    const p = this.player, near = this.enemiesNear(p.x, p.y, 8);
    let best = null, bs = 2.5;
    for (let y = Math.round(p.y) - 4; y <= Math.round(p.y) + 4; y++) for (let x = Math.round(p.x) - 4; x <= Math.round(p.x) + 4; x++) {
      if (!this.world.isFloor(x, y) || Math.hypot(x - tgt.x, y - tgt.y) > s.range - 0.5) continue;
      const free = Math.min(...near.map((e) => Math.hypot(e.x - x, e.y - y)));
      if (free > bs && this.world.los(p.x, p.y, x, y) && this.world.los(x, y, tgt.x, tgt.y)) { bs = free; best = [x, y]; }
    }
    if (!best) return false;
    p.path = null;
    p.roll = { sx: p.x, sy: p.y, x: best[0], y: best[1], t: 0, dur: 0.22, shadow: true };
    this.effect(p.x, p.y, 1, '122,154,120', 'step', { dur: 0.5 });
    this.effect(best[0], best[1], 1, '122,154,120', 'step', { dur: 0.5 });
    return true;
  }

  startRoll(h) {
    const p = this.player;
    let best = null, bd = 1e9;
    const R = Math.ceil(h.r + 2);
    for (let y = Math.round(p.y) - R; y <= Math.round(p.y) + R; y++) for (let x = Math.round(p.x) - R; x <= Math.round(p.x) + R; x++) {
      if (!this.world.isFloor(x, y) || Math.hypot(x - h.x, y - h.y) < h.r + 0.5) continue;
      const d = Math.hypot(x - p.x, y - p.y);
      if (d < bd && d < 5 && this.world.los(p.x, p.y, x, y)) { bd = d; best = [x, y]; }
    }
    if (!best) return false;
    p.rollCd = BAL.rollCd;
    p.path = null;
    this.face(p, best[0], best[1]);
    p.roll = { sx: p.x, sy: p.y, x: best[0], y: best[1], t: 0, dur: 0.32 };
    sfx('roll');
    return true;
  }

  moveSpeed() { return 3.3 * (1 + getStats().ms / 100) * (this.inTown ? 1.3 : 1); }

  decide() {
    const p = this.player;
    const s = getStats();
    // 1) inimigo visível mais próximo
    let best = null, bd = 1e9;
    for (const e of this.enemies) {
      if (e.hp <= 0 || !this.world.isVisible(e.x, e.y)) continue;
      const d = Math.hypot(e.x - p.x, e.y - p.y);
      if (d < bd) { bd = d; best = e; }
    }
    if (best) {
      p.target = best;
      p.lootTarget = null;
      p.chase = null;
      const inRange = bd <= s.range && (!s.ranged || this.world.los(p.x, p.y, best.x, best.y));
      if (!inRange) {
        const bx = Math.round(best.x), by = Math.round(best.y);
        p.path = this.world.bfs(p.x, p.y, (x, y) => (s.ranged && !(best.lost > 1) ? Math.hypot(x - best.x, y - best.y) <= s.range - 0.5 && this.world.los(x, y, best.x, best.y) : Math.abs(x - bx) <= 1 && Math.abs(y - by) <= 1), 3000);
        if (p.path) { p.chase = best; p.exploring = false; }
      }
      return;
    }
    p.target = null;
    // perdeu o inimigo de vista numa quina: termina o caminho até ele, senão fica indo e voltando
    if (p.chase) {
      if (p.chase.hp > 0 && p.path && p.path.length) return;
      if (p.chase.hp > 0) p.chase.lost = (p.chase.lost || 0) + 1; // chegou e não viu: da próxima vez vai até encostar
      p.chase = null;
    }
    // 2) inventário cheio: volta ao acampamento (sem inimigos por perto)
    if (this.wantTown && this.townCooldown <= 0) { this.goToTown(); return; }
    // 3) loot desejado
    // (a esquiva apaga o caminho: sem ele, escolhe de novo em vez de ficar parado)
    if (p.lootTarget && this.loot.includes(p.lootTarget) && p.path && p.path.length) return;
    let lt = null, ld = 1e9;
    for (const l of this.loot) {
      if (!l.wanted || !this.world.isSeen(l.x, l.y)) continue;
      const d = Math.hypot(l.x - p.x, l.y - p.y);
      if (d < ld) { ld = d; lt = l; }
    }
    if (lt) {
      if (ld < 0.9) { this.pickUp(lt); return; }
      p.lootTarget = lt;
      const lx = Math.round(lt.x), ly = Math.round(lt.y);
      p.path = lx === Math.round(p.x) && ly === Math.round(p.y) ? [] : this.world.bfs(p.x, p.y, (x, y) => x === lx && y === ly, 5000);
      if (p.path) p.path.push([lt.x, lt.y]);
      else p.lootTarget = null;
      return;
    }
    // 4) explorar
    const w = this.world;
    if (p.path && p.path.length && p.exploring) {
      const [gx, gy] = p.path[p.path.length - 1];
      if (!w.seen[gy * w.W + gx]) return;
    }
    p.exploring = false;
    const path = w.bfs(p.x, p.y, (x, y) => !w.seen[y * w.W + x], 5000);
    if (path) { p.path = path; p.exploring = true; return; }
    if (p.path && p.path.length) return;
    // 5) tudo explorado: chefe e depois portal
    if (!this.portalOpen && this.boss && this.boss.hp > 0) {
      const bx = Math.round(this.boss.x), by = Math.round(this.boss.y);
      p.path = w.bfs(p.x, p.y, (x, y) => Math.abs(x - bx) <= 1 && Math.abs(y - by) <= 1, 5000);
      return;
    }
    if (this.portalOpen) {
      const same = Math.round(p.x) === this.portal.x && Math.round(p.y) === this.portal.y;
      p.path = same ? [] : w.bfs(p.x, p.y, (x, y) => x === this.portal.x && y === this.portal.y, 5000);
      if (p.path) p.path.push([this.portal.x, this.portal.y]);
    }
  }

  // ---------- Habilidades ----------
  trySkill(p, s, tgt, d, los) {
    for (const slot of SKILL_SLOTS) {
      const gem = state.equipment[slot];
      if (!gem) continue;
      const sk = SKILLS[getBase(gem).skill];
      const L = gem.level || 1;
      if ((p.cd[slot] || 0) > 0) continue;
      const cost = Math.round(sk.mana(L) * s.manaCost);
      if (state.player.mana < cost) continue;
      if (!skillFits(sk, s)) continue;
      let ok = false;
      switch (sk.type) {
        case 'melee_single': ok = d <= s.range + 0.4; break;
        case 'melee_aoe': ok = d <= Math.max(s.range + 0.4, sk.radius * 0.7); break;
        case 'multi_proj': ok = d <= s.range && los; break;
        case 'spell_chain':
        case 'spell_proj': ok = d <= sk.range && los; break;
        case 'spell_nova': ok = d <= sk.radius * 0.85; break;
        case 'line': ok = d <= Math.min(sk.length, s.range + 2) && los; break;
        case 'rain': ok = d <= s.range && los; break;
        case 'trap': ok = d <= 5 && los && this.traps.filter((t) => !t.fired).length < sk.max; break;
        case 'step': ok = d <= sk.near && this.shadowStep(tgt, s); break;
        case 'veil': ok = !p.veil && d <= 6 && p.lastHit < 2; break;
        case 'buff': ok = d <= 7 && this.time >= p.buffUntil; break;
      }
      if (!ok) continue;
      state.player.mana -= cost;
      p.cd[slot] = sk.cd / s.cdr;
      p.atk = sk.type === 'step' ? 0.22 : sk.cast || 1 / s.aps;
      p.castLock = Math.min(p.atk, 0.5);
      this.castSkill(sk, L, tgt, s);
      return true;
    }
    return false;
  }

  castSkill(sk, L, tgt, s) {
    const p = this.player;
    if (sk.type !== 'step') p.lunge = 1;
    this.face(p, tgt.x, tgt.y);
    switch (sk.type) {
      case 'melee_single':
        this.effect(tgt.x, tgt.y, 1.1, '255,180,90', 'impact');
        this.hitEnemy(tgt, s, sk.mult(L));
        break;
      case 'melee_aoe':
        this.effect(p.x, p.y, sk.radius, '230,230,255', 'whirl');
        for (const e of this.enemiesNear(p.x, p.y, sk.radius)) this.hitEnemy(e, s, sk.mult(L));
        break;
      case 'multi_proj': {
        const targets = this.enemiesNear(p.x, p.y, s.range)
          .filter((e) => this.world.isVisible(e.x, e.y) && this.world.los(p.x, p.y, e.x, e.y))
          .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))
          .slice(0, sk.arrows(L));
        if (!targets.includes(tgt)) targets[0] = tgt;
        for (const t of targets) this.shootArrow(t, sk.mult(L));
        break;
      }
      case 'spell_proj': {
        this.projectiles.push({ x: p.x, y: p.y, target: tgt, speed: 12, from: 'player', spell: { sk, L }, kind: 'fireball' });
        sfx('fireball');
        break;
      }
      case 'spell_chain': {
        sfx('chain');
        const hit = [];
        let from = p, cur = tgt;
        while (cur && hit.length < sk.chains(L)) {
          hit.push(cur);
          this.bolts.push({ x0: from.x, y0: from.y, x1: cur.x, y1: cur.y, t: 0, seed: Math.random() * 99 });
          this.spellHit(cur, sk, L, s);
          const c = cur;
          from = c;
          cur = this.enemiesNear(c.x, c.y, sk.jump).filter((e) => !hit.includes(e) && this.world.los(c.x, c.y, e.x, e.y))
            .sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0];
        }
        break;
      }
      case 'spell_nova':
        this.effect(p.x, p.y, sk.radius, '140,210,255', 'nova');
        for (const e of this.enemiesNear(p.x, p.y, sk.radius)) this.spellHit(e, sk, L, s);
        break;
      case 'line': {
        const a = Math.atan2(tgt.y - p.y, tgt.x - p.x), cx = Math.cos(a), cy = Math.sin(a);
        this.effect(p.x, p.y, sk.length, '255,90,50', 'rift', { rot: a, dur: 0.55, seed: Math.random() * 99 });
        for (const e of this.enemiesNear(p.x, p.y, sk.length + 0.5)) {
          const dx = e.x - p.x, dy = e.y - p.y, along = dx * cx + dy * cy;
          if (along > -0.3 && Math.abs(dy * cx - dx * cy) <= sk.width && this.world.los(p.x, p.y, e.x, e.y)) this.hitEnemy(e, s, sk.mult(L));
        }
        break;
      }
      case 'rain':
        this.zones.push({ x: tgt.x, y: tgt.y, r: sk.radius, t: 0, gap: 0.3, left: sk.waves, mult: sk.mult(L) });
        this.effect(tgt.x, tgt.y, sk.radius, '184,240,160', 'rain', { dur: 0.3 * sk.waves + 0.25, seed: Math.random() * 99 });
        break;
      case 'trap': {
        // entre os dois, para o inimigo pisar no caminho
        const d = Math.hypot(tgt.x - p.x, tgt.y - p.y) || 1, k = Math.min(1.2, d * 0.5) / d;
        let x = p.x + (tgt.x - p.x) * k, y = p.y + (tgt.y - p.y) * k;
        if (!this.world.isFloor(Math.round(x), Math.round(y))) { x = p.x; y = p.y; }
        this.traps.push({ x, y, r: sk.radius, t: 0, life: sk.life, mult: sk.mult(L), fired: false });
        sfx('trapset');
        break;
      }
      case 'step':
        if (this.time >= p.buffUntil || p.buffDmg <= sk.buff(L)) { p.buffUntil = this.time + sk.dur; p.buffDmg = sk.buff(L); }
        break;
      case 'veil': {
        const hp = Math.round(sk.absorb(L) * (1 + s.spellInc / 200));
        p.veil = { hp, max: hp, until: this.time + sk.dur };
        sfx('veil');
        break;
      }
      case 'buff':
        p.buffUntil = this.time + sk.dur;
        p.buffDmg = sk.buff(L);
        this.effect(p.x, p.y, 2, '255,80,50', 'cry');
        this.float(p.x, p.y, sk.name, '#ff9070', 14);
        break;
    }
  }

  enemiesNear(x, y, r) {
    return this.enemies.filter((e) => e.hp > 0 && Math.hypot(e.x - x, e.y - y) <= r);
  }

  effect(x, y, radius, rgb, kind, more) {
    sfx(kind || 'slam');
    this.effects.push({ x, y, r: radius, rgb, kind, t: 0, dur: 0.35, ...more });
  }

  updateEffects(dt) {
    for (const f of this.effects) f.t += dt;
    this.effects = this.effects.filter((f) => f.t < f.dur);
    for (const b of this.bolts) b.t += dt;
    this.bolts = this.bolts.filter((b) => b.t < 0.25);
  }

  // Golpes carregados: um círculo avisa onde vai cair
  updateHazards(dt) {
    const p = this.player;
    for (const h of this.hazards) {
      h.t += dt;
      if (h.src.hp <= 0) h.done = true;
      else if (h.t >= h.dur) {
        h.done = true;
        this.effect(h.x, h.y, h.r, h.rgb, { phys: 'slam', fire: 'blast', cold: 'nova' }[h.type]);
        this.world.shake = 1;
        if (Math.hypot(p.x - h.x, p.y - h.y) <= h.r) this.damagePlayer(h.dmg, h.type, h.src, false);
      }
    }
    this.hazards = this.hazards.filter((h) => !h.done);
  }

  // Armadilhas armadas e áreas que acertam em ondas
  updateGround(dt) {
    const s = getStats();
    for (const t of this.traps) {
      t.t += dt;
      if (t.fired) { if (t.t > 0.6) t.done = true; continue; }
      if (t.t > t.life) { t.done = true; continue; }
      if (t.t < 0.25 || !this.enemiesNear(t.x, t.y, 0.7).length) continue;
      t.fired = true; t.t = 0;
      this.effect(t.x, t.y, t.r, '184,240,160', 'trap');
      for (const e of this.enemiesNear(t.x, t.y, t.r)) this.hitEnemy(e, s, t.mult);
    }
    this.traps = this.traps.filter((t) => !t.done);
    for (const z of this.zones) {
      z.t += dt;
      if (z.t < z.gap) continue;
      z.t -= z.gap; z.left--;
      for (const e of this.enemiesNear(z.x, z.y, z.r)) this.hitEnemy(e, s, z.mult);
    }
    this.zones = this.zones.filter((z) => z.left > 0);
  }

  playerAttack(tgt, s) {
    this.player.lunge = 1;
    if (s.ranged) this.shootArrow(tgt, 1);
    else this.hitEnemy(tgt, s);
  }

  shootArrow(tgt, mult) {
    const p = this.player;
    sfx(getStats().style === 'magic' ? 'magic' : 'arrow');
    this.projectiles.push({ x: p.x, y: p.y, target: tgt, speed: 16, from: 'player', kind: getStats().style === 'magic' ? 'magic' : 'arrow', bolt: getStats().bolt, mult });
  }

  hitEnemy(e, s, mult = 1) {
    if (e.hp <= 0) return;
    const roll = (r) => (r ? randInt(r[0], r[1]) : 0);
    const hitChance = Math.min(1, Math.max(0.6, (s.acc * 1.2) / (s.acc + (20 + e.lvl * 10) * 0.35)));
    if (s.style !== 'magic' && Math.random() > hitChance) { this.float(e.x, e.y, 'Errou', '#9a9a9a', 13); return; }
    const buff = this.time < this.player.buffUntil ? 1 + this.player.buffDmg / 100 : 1;
    const part = { fire: roll(s.fire), cold: roll(s.cold), light: roll(s.light) };
    let dmg = (roll(s.phys) + part.fire + part.cold + part.light) * mult * buff;
    const crit = Math.random() * 100 < s.crit;
    if (crit) dmg = dmg * s.critMulti / 100;
    for (const k of Object.keys(part)) if (part[k] > 0) this.ailment(e, k, part[k] * mult * buff, s);
    this.applyDamage(e, Math.round(dmg), crit ? '#ffd040' : '#ffffff', crit);
  }

  // Fogo queima, gelo deixa lento, raio aumenta o dano recebido
  ailment(e, type, dmg, s) {
    if (Math.random() > 0.25 * s.ailment) return;
    if (type === 'fire') { e.igniteDps = Math.max(e.ignite > 0 ? e.igniteDps : 0, dmg * 0.35); e.ignite = 3; } else if (type === 'cold') e.chill = 2.5; else if (type === 'light') e.shock = 3;
  }

  spellHit(e, sk, L, s) {
    if (e.hp <= 0) return;
    const b = sk.base(L);
    let dmg = randInt(b[0], b[1]) * (1 + s.spellInc / 100);
    const crit = Math.random() * 100 < s.spellCrit;
    if (crit) dmg = dmg * s.critMulti / 100;
    const color = DMG_COLOR[sk.dmgType] || '#ffffff';
    this.ailment(e, sk.dmgType, dmg, s);
    this.applyDamage(e, Math.round(dmg), crit ? '#ffd040' : color, crit);
  }

  applyDamage(e, dmg, color, crit) {
    if (e.shock > 0) dmg = Math.round(dmg * 1.2);
    e.hp -= dmg;
    e.flash = 0.12;
    sfx(crit ? 'crit' : 'hit');
    e.aggro = true;
    this.float(e.x, e.y, String(dmg), color, crit ? 20 : 15);
    if (e.hp <= 0) this.killEnemy(e);
  }

  killEnemy(e) {
    e.hp = 0;
    e.dying = 0.001;
    sfx(e.tier === 'normal' ? 'kill' : 'killBig');
    const s = getStats();
    const pl = state.player;
    const boost = isVip() ? 1.25 : 1;
    const xpMult = Date.now() < state.boosts.xpUntil ? 1.5 : 1;
    const diff = pl.level - e.lvl;
    const pen = diff > 5 ? Math.max(0.1, 1 - (diff - 5) * 0.15) : 1;
    const xp = Math.round(e.xp * boost * xpMult * pen);
    const gold = Math.round(e.gold * boost);
    this.gainXp(xp);
    this.gainGemXp(xp * BAL.gemXpShare);
    pl.gold += gold;
    this.sessionGain.xp += xp; this.sessionGain.gold += gold;
    state.stats.kills++;
    state.area.kills++;
    pl.life = Math.min(s.life, pl.life + s.lifeOnKill);
    for (const slot of ['flask1', 'flask2']) {
      const f = state.equipment[slot];
      if (f) f.charges = Math.min(getBase(f).flask.max, (f.charges || 0) + (e.tier === 'boss' ? 10 : e.tier === 'rare' ? 3 : 1));
    }
    if (e.tier !== 'normal') this.float(e.x, e.y, `+${gold} ouro`, '#e0c060', 13, 0.4);
    // drops
    const rarity = s.rarity + (Date.now() < state.boosts.rarityUntil ? 50 : 0);
    const nItems = e.tier === 'boss' ? randInt(2, 4) : e.tier === 'rare' ? randInt(1, 2) : Math.random() < DROP.item ? 1 : 0;
    for (let i = 0; i < nItems; i++) {
      const it = rollEquipment(e.lvl, rarity, e.tier === 'boss' && i === 0 ? 'rare' : null);
      it.ilvl = e.lvl;
      this.dropItem(it, e.x + rand(-0.8, 0.8), e.y + rand(-0.8, 0.8));
    }
    const orbs = e.tier === 'boss' ? (Math.random() < DROP.orbBoss ? 1 : 0) + (Math.random() < DROP.orbBoss2 ? 1 : 0) : Math.random() < (e.tier === 'rare' ? DROP.orbRare : DROP.orb) ? 1 : 0;
    for (let k = 0; k < orbs; k++) this.dropItem(rollCurrency(e.lvl), e.x + rand(-0.6, 0.6), e.y + rand(-0.6, 0.6));
    const gemChance = e.tier === 'boss' ? DROP.gemBoss : e.tier === 'rare' ? DROP.gemRare : DROP.gem;
    if (Math.random() < gemChance) this.dropItem(rollGem(e.lvl), e.x + rand(-0.6, 0.6), e.y + rand(-0.6, 0.6));
    if (e.tier === 'boss') {
      this.bossDead = true;
      log(`${e.name} foi derrotado!`, '#ff9040');
      this.openPortal();
    } else if (e.tier === 'rare') log(`${e.name} foi derrotado.`, '#ffff77');
    bus.emit('stats');
  }

  gainXp(xp) {
    const pl = state.player;
    pl.xp += xp;
    while (pl.xp >= xpToNext(pl.level)) {
      pl.xp -= xpToNext(pl.level);
      pl.level++;
      markDirty();
      const s = getStats();
      pl.life = s.life; pl.es = s.es; pl.mana = s.mana;
      log(`Você alcançou o nível ${pl.level}!`, '#ffe08a');
      if (this.player) this.float(this.player.x, this.player.y, 'Nível!', '#ffe08a', 22, 0.6);
      bus.emit('levelup');
    }
  }

  gainGemXp(xp) {
    for (const slot of SKILL_SLOTS) {
      const gem = state.equipment[slot];
      if (!gem || gem.level >= GEM_MAX_LEVEL) continue;
      gem.xp = (gem.xp || 0) + xp;
      while (gem.level < GEM_MAX_LEVEL && gem.xp >= gemXpToNext(gem.level)) {
        gem.xp -= gemXpToNext(gem.level);
        gem.level++;
        log(`${getBase(gem).name} subiu para o nível ${gem.level}.`, RARITIES.gem.color);
      }
    }
  }

  useFlask() {
    for (const slot of ['flask1', 'flask2']) {
      const f = state.equipment[slot];
      if (!f) continue;
      const fb = getBase(f).flask;
      if ((f.charges || 0) >= fb.use) {
        f.charges -= fb.use;
        this.player.heal = fb.amount / fb.dur;
        this.player.healT = fb.dur;
        bus.emit('flask', slot);
        return true;
      }
    }
    return false;
  }

  damagePlayer(raw, type, src, evadable) {
    const p = this.player;
    if (p.dead || this.inTown || p.roll) return;
    const s = getStats();
    const pl = state.player;
    if (evadable) {
      const ev = Math.min(0.75, s.evasion / (s.evasion + 50 + 20 * src.lvl));
      if (Math.random() < ev) { this.float(p.x, p.y, 'Evadido', '#a0e0a0', 13); return; }
    }
    let dmg = raw;
    if (type === 'phys') dmg *= 1 - Math.min(0.85, s.armour / (s.armour + 8 * raw));
    else if (type === 'fire') dmg *= 1 - s.res_fire / 100;
    else if (type === 'cold') dmg *= 1 - s.res_cold / 100;
    else if (type === 'light') dmg *= 1 - s.res_light / 100;
    else if (type === 'chaos') dmg *= 1 - s.res_chaos / 100;
    if (pl.cls === 'quebraferro') dmg *= 1 - Math.min(BAL.hero.guardMax, BAL.hero.guardPer * this.enemiesNear(p.x, p.y, BAL.hero.guardRadius).length) / 100;
    dmg = Math.max(1, Math.round(dmg));
    p.lastHit = 0;
    if (p.veil) {
      const a = Math.min(p.veil.hp, dmg);
      p.veil.hp -= a; dmg -= a;
      if (p.veil.hp <= 0) { p.veil = null; this.effect(p.x, p.y, 1, '156,196,255', 'veilbreak', { dur: 0.45 }); }
      if (dmg <= 0) { this.float(p.x, p.y, 'Absorvido', '#9cc4ff', 13); return; }
    }
    const absorbed = Math.min(pl.es, dmg);
    pl.es -= absorbed;
    pl.life -= dmg - absorbed;
    this.float(p.x, p.y, String(dmg), DMG_COLOR[type] || '#ff5050', 14);
    p.flash = 0.15;
    sfx('hurt');
    if (pl.life <= 0) {
      pl.life = 0;
      p.dead = true; p.deadT = 0; p.path = null; p.target = null;
      state.stats.deaths++;
      // morrer custa parte do XP do nível atual
      const lost = Math.floor(xpToNext(pl.level) * BAL.deathXpLoss);
      pl.xp = Math.max(0, pl.xp - lost);
      log(`Você foi morto por ${src.name}.`, '#ff5050');
      bus.emit('death');
    }
  }

  respawn() {
    this.mapDeaths = (this.mapDeaths || 0) + 1;
    if (this.mapDeaths >= 3 && state.area.level > 1) {
      state.area.level--;
      log('Inimigos fortes demais. Recuando uma área para fortalecer.', '#ff9060');
      const s = getStats();
      state.player.life = s.life; state.player.es = s.es;
      this.startMap();
      return;
    }
    const p = this.player;
    const s = getStats();
    const r = this.world.startRoom;
    Object.assign(p, { x: r.cx, y: r.cy, dead: false, deadT: 0, path: null, target: null, chase: null, healT: 0, cd: {}, roll: null });
    this.hazards = []; this.traps = []; this.zones = [];
    p.veil = null;
    state.player.life = s.life; state.player.es = s.es; state.player.mana = s.mana;
    for (const e of this.enemies) { if (e.hp > 0) { e.aggro = false; e.path = null; e.hp = e.maxHp; } }
    log('Você renasceu no início da área.', '#c0c0c0');
  }

  // ---------- Inimigos ----------
  updateEnemy(e, dt) {
    if (e.dying > 0) {
      e.dying += dt * 1.2;
      return;
    }
    e.flash = Math.max(0, e.flash - dt);
    e.chill = Math.max(0, e.chill - dt);
    e.shock = Math.max(0, e.shock - dt);
    if (e.ignite > 0) {
      e.ignite -= dt;
      e.hp -= e.igniteDps * dt;
      if (e.hp <= 0) { this.killEnemy(e); return; }
    }
    const slow = e.chill > 0 ? 0.6 : 1;
    const p = this.player;
    const d = Math.hypot(p.x - e.x, p.y - e.y);
    if (!e.aggro && !p.dead && this.world.isVisible(e.x, e.y) && d < 7.5) {
      e.aggro = true;
      for (const o of this.enemies) if (!o.aggro && Math.hypot(o.x - e.x, o.y - e.y) < 4) o.aggro = true;
    }
    if (!e.aggro || p.dead) return;
    e.atk = Math.max(0, e.atk - dt * slow);
    if (e.tier === 'boss') {
      if (e.cast > 0) { e.cast -= dt; return; }
      e.slamCd -= dt;
      if (e.slamCd <= 0 && d < 7 && this.world.isVisible(e.x, e.y)) {
        e.slamCd = BAL.slamCd;
        e.cast = BAL.slamTime;
        sfx('warn');
        e.path = null;
        this.face(e, p.x, p.y);
        const type = e.def.dmgType || 'phys';
        this.hazards.push({ x: p.x, y: p.y, r: BAL.slamRadius, t: 0, dur: BAL.slamTime, dmg: e.dmg * BAL.slamDmg, type, src: e, rgb: { phys: '255,90,50', fire: '255,120,40', cold: '120,200,255', light: '255,235,110', chaos: '200,90,230' }[type] });
        return;
      }
    }
    const inRange = d <= e.range && (!e.def.ranged || this.world.los(e.x, e.y, p.x, p.y));
    if (inRange) {
      e.path = null;
      this.face(e, p.x, p.y);
      if (e.atk <= 0) {
        e.atk = 1 / e.aps;
        e.lunge = 1;
        if (e.def.ranged) {
          this.projectiles.push({ x: e.x, y: e.y, target: p, speed: 9, from: 'enemy', src: e, kind: 'orb', rgb: e.def.proj });
        } else this.enemyHit(e, true);
      }
    } else {
      e.repath -= dt;
      if (e.repath <= 0 || !e.path || !e.path.length) {
        e.repath = 0.5 + Math.random() * 0.3;
        const px = Math.round(p.x), py = Math.round(p.y);
        e.path = this.world.bfs(e.x, e.y, (x, y) => Math.abs(x - px) <= 1 && Math.abs(y - py) <= 1, 1500);
      }
      this.moveAlong(e, e.speed * slow, dt);
    }
    e.lunge = Math.max(0, e.lunge - dt * 5);
  }

  enemyHit(e, evadable) {
    const dmg = e.dmg * rand(0.85, 1.15);
    this.damagePlayer(dmg, e.def.dmgType || 'phys', e, evadable);
    for (const m of e.mods) {
      if (m.extra) this.damagePlayer(dmg * 0.35, m.extra, e, false);
      // o roubo de vida soma no máximo uma vida inteira por luta, senão alguns combates não terminam
      if (m.leech && (e.leeched || 0) < 1) { e.leeched = (e.leeched || 0) + m.leech; e.hp = Math.min(e.maxHp, e.hp + e.maxHp * m.leech); }
    }
  }

  separate() {
    const list = this.enemies.filter((e) => e.aggro && e.hp > 0);
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy);
      const min = 0.55 * (a.def.scale + b.def.scale) / 2;
      if (d > 0.001 && d < min) {
        const push = (min - d) / 2;
        const nx = dx / d, ny = dy / d;
        const ax = a.x - nx * push, ay = a.y - ny * push, bx = b.x + nx * push, by = b.y + ny * push;
        if (this.world.isFloor(Math.round(ax), Math.round(ay))) { a.x = ax; a.y = ay; }
        if (this.world.isFloor(Math.round(bx), Math.round(by))) { b.x = bx; b.y = by; }
      }
    }
  }

  updateProjectiles(dt) {
    const s = getStats();
    for (const pr of this.projectiles) {
      const t = pr.target;
      const dx = t.x - pr.x, dy = t.y - pr.y;
      const d = Math.hypot(dx, dy);
      const step = pr.speed * dt;
      if (d <= step + 0.2 || (pr.from === 'player' && t.hp <= 0)) {
        pr.done = true;
        if (pr.from === 'player') {
          if (pr.spell) {
            const { sk, L } = pr.spell;
            const ex = t.hp > 0 ? t.x : pr.x, ey = t.hp > 0 ? t.y : pr.y;
            this.effect(ex, ey, sk.radius, '255,120,50', 'blast');
            for (const e of this.enemiesNear(ex, ey, sk.radius)) this.spellHit(e, sk, L, s);
          } else if (t.hp > 0) this.hitEnemy(t, s, pr.mult || 1);
        } else this.enemyHit(pr.src, false);
      } else {
        pr.x += (dx / d) * step; pr.y += (dy / d) * step;
      }
    }
    this.projectiles = this.projectiles.filter((p) => !p.done);
  }

  // ---------- Loot ----------
  dropItem(item, x, y) {
    const action = lootAction(item);
    if (action === 'hide') return; // o filtro esconde: nem aparece no chão
    if (!this.world.isFloor(Math.round(x), Math.round(y))) { x = Math.round(x); y = Math.round(y); }
    if (!this.world.isFloor(Math.round(x), Math.round(y))) return;
    this.loot.push({ item, x, y, t: 0, wanted: action === 'pick', action });
  }

  // Reaplica o filtro ao loot que já está no chão
  refreshLootFilter() {
    const all = [...this.loot, ...(this.saved ? this.saved.loot : [])];
    for (const l of all) {
      l.action = lootAction(l.item);
      l.wanted = l.action === 'pick';
    }
  }

  updateLoot(dt) {
    for (const l of this.loot) {
      l.t += dt;
      if (!l.wanted && l.t > 30) l.gone = true;
    }
    this.loot = this.loot.filter((l) => !l.gone);
  }

  pickUp(l) {
    const it = l.item;
    const name = itemDisplayName(it);
    const color = RARITIES[it.rarity].color;
    if (!(canFit(it) && addToInventory(it))) {
      // sem espaço: deixa no chão e volta ao acampamento para esvaziar
      if (this.townCooldown <= 0) {
        if (!this.wantTown) log('Inventário cheio. Voltando ao Acampamento para guardar os itens.', '#80b0ff');
        this.wantTown = true;
      } else l.wanted = false;
      return;
    }
    state.stats.itemsFound++;
    if (it.rarity === 'currency') { state.stats.orbsFound += it.stack || 1; this.sessionGain.orbs += it.stack || 1; }
    if (it.rarity === 'currency' || it.rarity === 'gem' || it.rarity === 'rare' || it.rarity === 'unique') bus.emit('drop', { ...it });
    log(`Pegou: ${it.stack > 1 ? it.stack + 'x ' : ''}${name}`, color);
    l.gone = true;
    this.loot = this.loot.filter((x) => x !== l);
    if (this.townCooldown <= 0 && inventoryFill() * 100 >= state.settings.filter.townAt && !this.wantTown) {
      this.wantTown = true;
      log('Inventário quase cheio. Voltando ao Acampamento.', '#80b0ff');
    }
    bus.emit('inventory');
  }

  float(x, y, text, color, size = 14, delay = 0) {
    this.floats.push({ x: x + rand(-0.3, 0.3), y, text, color, size, t: -delay });
  }

  sampleRates() {
    if (this.sessionGain.t < 30) return;
    const a = 0.3;
    state.rates.xp = state.rates.xp ? state.rates.xp * (1 - a) + (this.sessionGain.xp / this.sessionGain.t) * a : this.sessionGain.xp / this.sessionGain.t;
    state.rates.gold = state.rates.gold ? state.rates.gold * (1 - a) + (this.sessionGain.gold / this.sessionGain.t) * a : this.sessionGain.gold / this.sessionGain.t;
    const o = this.sessionGain.orbs / this.sessionGain.t;
    state.rates.orbs = state.rates.orbs ? state.rates.orbs * 0.9 + o * 0.1 : o;
    this.sessionGain = { xp: 0, gold: 0, orbs: 0, t: 0 };
  }
}
