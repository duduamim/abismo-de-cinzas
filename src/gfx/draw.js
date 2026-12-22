// Desenho das entidades em pixel art: personagem, criaturas, loot, portais e efeitos.
import { creatureSheet, playerSheet, propSprite, decalSprite, itemImage, visScale, FRAME } from './sprites.js';
import { RARITIES, BASE_BY_ID } from '../data/items.js';
import { state } from '../game/state.js';
import { tex } from './textures.js';

// Quadro de uma folha de efeito, centrado em (x, y). Devolve false se o PNG não existe.
// Nas folhas sobre preto o contexto precisa estar em 'lighter': preto não soma luz.
function fx(ctx, name, sx, sy, w, h, x, y, k, { alpha = 1, rot = 0, kx = k } = {}) {
  const img = tex('efeitos/' + name);
  if (!img) return false;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(Math.round(x), Math.round(y));
  if (rot) ctx.rotate(rot);
  ctx.drawImage(img, sx, sy, w, h, Math.round((-w * kx) / 2), Math.round((-h * k) / 2), Math.round(w * kx), Math.round(h * k));
  ctx.restore();
  return true;
}
const additive = (ctx, fn) => { const o = ctx.globalCompositeOperation; ctx.globalCompositeOperation = 'lighter'; const ok = fn(); ctx.globalCompositeOperation = o; return ok; };
const HAZARD = { phys: 0, fire: 1, cold: 2, light: 3, chaos: 4 };
const ORB_ROW = { cultist: 0, wraith: 1, sentinel: 2 };
const BEAM = { rare: 0, unique: 1, currency: 2, gem: 3 };
const AIR = { swamp: 1, ice: 2, void: 3 };
// efeitos de habilidade: arquivo, y da faixa, célula e quantos pixels de arte valem o raio (0: tamanho fixo)
const BURST = {
  impact: ['golpe_esmagador', 0, 48, 48, 0], slam: ['golpe_esmagador', 0, 48, 48, 22], whirl: ['redemoinho', 0, 128, 104, 62],
  cry: ['brado', 0, 96, 80, 48], nova: ['nova_geada', 0, 144, 116, 72], blast: ['esfera_ignea', 24, 64, 64, 30],
  rain: ['chuva_flechas', 0, 144, 116, 70],
};

const BOLT = { fire: ['255,138,60', 0], cold: ['150,210,255', 1], light: ['255,240,120', 2], void: ['176,112,224', 3] };
const hash = (n) => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); };

// Efeitos das classes: usa o PNG se existir; sem ele, um desenho em blocos de pixel. (cx, cy) é o centro do tile.
const CLASS_FX = {
  rift(ctx, f, k, cx, cy, T, P) {
    const len = f.r * T, y = cy + T * 0.2;
    if (fx(ctx, 'fenda_rubra', Math.min(5, Math.floor(k * 6)) * 144, 0, 144, 48, cx + Math.cos(f.rot) * len / 2, y + Math.sin(f.rot) * len / 2, P, { rot: f.rot, kx: len / 144 })) return;
    const grow = Math.min(1, k / 0.35), al = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4, n = Math.floor((len / P / 2) * grow);
    ctx.save(); ctx.translate(Math.round(cx), Math.round(y)); ctx.rotate(f.rot);
    for (let i = 0; i < n; i++) {
      const j = Math.round((hash(f.seed + Math.floor(i / 3)) - 0.5) * 7), w = 1 + Math.round(3 * Math.sin((i / Math.max(1, n)) * Math.PI));
      ctx.fillStyle = `rgba(255,70,30,${0.75 * al})`; ctx.fillRect(i * 2 * P, (j - w) * P, 2 * P, w * 2 * P);
      ctx.fillStyle = `rgba(255,200,110,${al})`; ctx.fillRect(i * 2 * P, (j - 0.5) * P, 2 * P, P);
      if (hash(f.seed + i * 3) > 0.8) ctx.fillRect(i * 2 * P, (j - w - 6 * k * hash(i)) * P, P, P);
    }
    ctx.restore();
  },
  rain(ctx, f, k, cx, cy, T, P) {
    const R = f.r * T, y = cy + T * 0.2;
    ctx.fillStyle = `rgba(${f.rgb},${0.1 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(cx, y, R, R * 0.8, 0, 0, 7); ctx.fill();
    for (let i = 0; i < 30; i++) {
      const a = hash(f.seed + i) * 6.28, d = Math.sqrt(hash(f.seed + i * 2.3)) * R, t = (k - hash(f.seed + i * 5.1) * 0.7) / 0.3;
      if (t < 0 || t > 1) continue;
      const x = Math.round(cx + Math.cos(a) * d), gy = Math.round(y + Math.sin(a) * d * 0.8), h = t < 0.6 ? (1 - t / 0.6) * 70 : 0;
      ctx.fillStyle = `rgba(${f.rgb},${t < 0.6 ? 0.9 : (1 - t) * 2})`;
      if (t < 0.6) { ctx.fillRect(x, gy - (h + 9) * P, P, 9 * P); ctx.fillRect(x - P, gy - (h + 2) * P, 3 * P, P); } else { ctx.fillRect(x - 3 * P, gy, 7 * P, P); ctx.fillRect(x, gy - 2 * P, P, 3 * P); }
    }
  },
  trap(ctx, f, k, cx, cy, T, P) {
    const y = cy + T * 0.2;
    if (fx(ctx, 'armadilha_disparo', Math.min(5, Math.floor(k * 6)) * 64, 0, 64, 64, cx, y - 8 * P, P)) return;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.28, d = f.r * T * Math.sqrt(k) * (0.6 + 0.4 * hash(i)), s = (hash(i * 3) > 0.5 ? 2 : 3) * P;
      ctx.fillStyle = i % 3 ? `rgba(${f.rgb},${1 - k})` : `rgba(255,255,255,${1 - k})`;
      ctx.fillRect(Math.round(cx + Math.cos(a) * d), Math.round(y + Math.sin(a) * d * 0.8 - Math.sin(k * 3.1) * 8 * P), s, s);
    }
  },
  step(ctx, f, k, cx, cy, T, P) {
    const base = cy + T * 0.3;
    if (fx(ctx, 'passo_sombra', Math.min(5, Math.floor(k * 6)) * 48, 0, 48, 56, cx, base - 23 * P, P)) return;
    for (let i = 0; i < 26; i++) {
      const h = hash(i * 1.7) * 30, s = Math.max(1, Math.round((2 + hash(i) * 3) * (1 - k)));
      ctx.fillStyle = `rgba(${f.rgb},${0.55 * (1 - k)})`;
      ctx.fillRect(Math.round(cx + ((hash(i * 4.4) - 0.5) * 14 + (hash(i * 9) - 0.5) * 16 * k) * P), Math.round(base - (h + 14 * k) * P), s * P, s * P);
    }
  },
  veilbreak(ctx, f, k, cx, cy, T, P) {
    const y = cy - T * 0.3;
    if (fx(ctx, 'veu_cinzas', Math.min(5, Math.floor(k * 6)) * 64, 64, 64, 64, cx, y, P)) return;
    for (let i = 0; i < 22; i++) { const a = i * 0.29, d = (20 + 14 * k) * P; ctx.fillStyle = `rgba(${i % 5 ? f.rgb : '255,138,60'},${1 - k})`; ctx.fillRect(Math.round(cx + Math.cos(a) * d), Math.round(y + Math.sin(a) * d), 2 * P, 2 * P); }
  },
};
function drawVeil(ctx, veil, t, cx, cy, T, P) {
  const y = cy - T * 0.3;
  if (fx(ctx, 'veu_cinzas', (Math.floor(t * 9) % 6) * 64, 0, 64, 64, cx, y, P)) return;
  const al = 0.35 + 0.5 * (veil.hp / veil.max);
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * 6.283 + t * 0.9, w = Math.round(1 + hash(i) * 2);
    ctx.fillStyle = `rgba(${i % 7 ? '156,196,255' : '255,138,60'},${al * (0.4 + 0.6 * hash(i * 3 + Math.floor(t * 6)))})`;
    ctx.fillRect(Math.round(cx + Math.cos(a) * 20 * P), Math.round(y + Math.sin(a) * 22 * P), w * P, w * P);
  }
}
// Armadilha no chão: aberta à espera ou já fechada
function drawTrap(ctx, t, cx, cy, T, Z) {
  const img = tex('objetos/armadilha'), by = cy + T * 0.38;
  if (img) { ctx.drawImage(img, t.fired ? 32 : 0, 0, 32, 32, Math.round(cx - 16 * Z), Math.round(by - 31 * Z), 32 * Z, 32 * Z); return; }
  const b = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(cx) + x * Z, Math.round(by) + y * Z, w * Z, h * Z); };
  if (t.fired) { b(-9, -11, 18, 11, '#100c0c'); b(-8, -10, 16, 9, '#3b332d'); for (let i = -7; i < 8; i += 3) b(i, -8, 1, 6, '#a0a0a8'); return; }
  b(-11, -7, 22, 8, '#100c0c'); b(-10, -6, 20, 6, '#3b332d'); b(-7, -5, 14, 4, '#171311'); b(-2, -4, 4, 2, '#3aa84a');
  for (let i = -9; i < 10; i += 3) { b(i, -8, 1, 3, '#a0a0a8'); b(i, -1, 1, 2, '#a0a0a8'); }
}

const anim = new WeakMap(); // estado de animação por entidade
function animOf(ent, dt) {
  let a = anim.get(ent);
  if (!a) { a = { walk: Math.random(), t: Math.random() * 9, lx: ent.x, ly: ent.y, flip: false, back: false, moving: 0 }; anim.set(ent, a); }
  const dx = ent.x - a.lx, dy = ent.y - a.ly, moved = Math.hypot(dx, dy);
  a.t += dt;
  if (moved > 0.0005) {
    a.walk += moved * 0.55;
    if (Math.abs(dx) > 0.002) a.flip = dx < 0;
    a.back = dy < 0 && -dy > Math.abs(dx) * 0.9;
    a.moving = 0.12;
  } else a.moving = Math.max(0, a.moving - dt);
  a.lx = ent.x; a.ly = ent.y;
  return a;
}
const TIER_RING = { rare: '255,215,60', boss: '255,110,40' };

// Desenha o quadro certo da folha, com os pés em (fx, fy)
function drawSheet(ctx, sh, a, fx, fy, Z, opts = {}) {
  const col = opts.atk != null ? FRAME.atk(opts.atk) : a.moving > 0 ? FRAME.walk(a.walk) : FRAME.idle(a.t);
  const row = a.back && opts.atk == null ? 1 : 0;
  const { fw, fh, ox, oy } = sh;
  ctx.save();
  ctx.translate(Math.round(fx), Math.round(fy));
  if (opts.rot) ctx.rotate(opts.rot);
  if (a.flip) ctx.scale(-1, 1);
  if (sh.k) Z *= sh.k;
  const put = (img, al) => { ctx.globalAlpha = al; ctx.drawImage(img, col * fw, row * fh, fw, fh, -ox * Z, -oy * Z, fw * Z, fh * Z); };
  const al = opts.alpha ?? 1;
  put(sh.img, al);
  if (opts.dark > 0.01) put(sh.black, al * opts.dark);
  if (opts.flash > 0) put(sh.white, al * opts.flash);
  ctx.restore();
}
function drawSingle(ctx, sp, cx, by, Z, dark = 0) {
  const x = Math.round(cx - sp.ox * Z), y = Math.round(by - sp.oy * Z);
  ctx.drawImage(sp.img, x, y, sp.w * Z, sp.h * Z);
  if (dark > 0.01) { ctx.globalAlpha = dark; ctx.drawImage(sp.black, x, y, sp.w * Z, sp.h * Z); ctx.globalAlpha = 1; }
}

function shadow(ctx, x, y, rx, a = 0.38) {
  ctx.fillStyle = `rgba(0,0,0,${a})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
}

const center = (ox, oy, T, x, y) => [ox + (x + 0.5) * T, oy + (y + 0.5) * T];

// ---------- Camada do chão ----------
export function drawFloorLayer(ctx, world, game, ox, oy, T, Z) {
  // corpos
  for (const c of game.corpses || []) {
    if (!world.isSeen(c.x, c.y)) continue;
    const [cx, cy] = center(ox, oy, T, c.x, c.y);
    const fade = Math.min(1, (25 - c.t) / 5);
    if (c.blood) { const b = decalSprite('blood'); ctx.globalAlpha = fade * 0.8; ctx.drawImage(b.img, Math.round(cx - 12 * Z), Math.round(cy - 10 * Z), b.w * Z, b.h * Z); ctx.globalAlpha = 1; }
    const sh = creatureSheet(c.type, c.tier);
    drawSheet(ctx, sh, { flip: c.flip, moving: 0, t: 0 }, cx, cy + 4 * Z, Z, { rot: c.flip ? 1.5 : -1.5, alpha: fade * 0.9, dark: 0.45 });
  }
  // portal da área (base no chão)
  // golpes carregados: círculo de aviso que se enche até cair
  for (const h of game.hazards || []) {
    const [hx, hy] = center(ox, oy, T, h.x, h.y), k = Math.min(1, h.t / h.dur), R = h.r * T;
    const art = additive(ctx, () => fx(ctx, 'aviso_golpe', HAZARD[h.type] * 96, 0, 96, 78, hx, hy + T * 0.2, R / 46));
    if (!art) { ctx.fillStyle = `rgba(${h.rgb},.16)`; ctx.beginPath(); ctx.ellipse(hx, hy + T * 0.2, R, R * 0.8, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = `rgba(${h.rgb},.3)`; ctx.beginPath(); ctx.ellipse(hx, hy + T * 0.2, R * k, R * 0.8 * k, 0, 0, 7); ctx.fill();
    if (art) continue;
    ctx.strokeStyle = `rgba(${h.rgb},.95)`; ctx.lineWidth = Z; ctx.beginPath(); ctx.ellipse(hx, hy + T * 0.2, R, R * 0.8, 0, 0, 7); ctx.stroke();
  }
  for (const t of game.traps || []) if (world.isSeen(t.x, t.y)) { const [tx, ty] = center(ox, oy, T, t.x, t.y); drawTrap(ctx, t, tx, ty, T, Z); }
  const portals = [];
  if (game.portal && world.isSeen(game.portal.x, game.portal.y)) portals.push([game.portal, game.portalOpen]);
  for (const [p] of portals) { const [px, py] = center(ox, oy, T, p.x, p.y); shadow(ctx, px, py + T * 0.28, T * 0.42, 0.5); }
  // loot
  for (const l of game.loot) {
    if (l.action === 'hide' || !world.isSeen(l.x, l.y)) continue;
    const [lx, ly] = center(ox, oy, T, l.x, l.y);
    const col = RARITIES[l.item.rarity].color;
    ctx.fillStyle = col + '40';
    ctx.beginPath(); ctx.ellipse(lx, ly + T * 0.12, T * 0.3, T * 0.12, 0, 0, Math.PI * 2); ctx.fill();
    const img = itemImage(l.item);
    if (img) {
      const s = T * 0.8, f = s / Math.max(img.naturalWidth, img.naturalHeight), w = img.naturalWidth * f, h = img.naturalHeight * f;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, lx - w / 2, ly - h / 2, w, h);
      ctx.imageSmoothingEnabled = false;
    }
  }
  // sombras das criaturas e do personagem
  for (const e of game.enemies) {
    if (!world.isVisible(e.x, e.y) || e.dying > 0.6) continue;
    const s = visScale(e.type, e.tier) * (e.type === 'brute' ? 1.4 : 1);
    const [ex, ey] = center(ox, oy, T, e.x, e.y);
    if (e.type !== 'wraith') shadow(ctx, ex, ey + T * 0.3, T * 0.3 * s);
    if (TIER_RING[e.tier] && !additive(ctx, () => fx(ctx, 'anel_elite', e.tier === 'boss' ? 48 : 0, 0, 48, 20, ex, ey + T * 0.3, e.tier === 'boss' ? Z * 1.5 : Z))) {
      ctx.strokeStyle = `rgba(${TIER_RING[e.tier]},.7)`;
      ctx.lineWidth = Z;
      ctx.beginPath(); ctx.ellipse(ex, ey + T * 0.3, T * 0.4 * s, T * 0.17 * s, 0, 0, Math.PI * 2); ctx.stroke();
    }
  }
  const p = game.player;
  if (p) { const [px, py] = center(ox, oy, T, p.x, p.y); shadow(ctx, px, py + T * 0.3, T * 0.3); }
  if (game.town) {
    for (const t of [game.town.vendor]) { const [tx, ty] = center(ox, oy, T, t.x, t.y); shadow(ctx, tx, ty + T * 0.3, T * 0.32); }
  }
}

// ---------- Entidades ordenadas por linha ----------
export function drawEntities(world, game, ox, oy, T, Z) {
  const list = [];
  const dt = world.lastDt || 0.016;
  const L = (x, y) => world.lightAt(x, y);

  // objetos decorativos do mapa e do acampamento
  for (const pr of world.props || []) {
    if (!world.isSeen(pr.x, pr.y)) continue;
    list.push({ row: pr.y, y: pr.y, draw: (ctx) => {
      const [cx, cy] = center(ox, oy, T, pr.x, pr.y);
      drawSingle(ctx, propSprite(pr.kind), cx, cy + T * 0.38, Z, 1 - Math.max(L(pr.x, pr.y), 0.14));
    } });
  }
  // braseiros
  for (const i of world.braziers || []) {
    const bx = i % world.W, by = (i / world.W) | 0;
    if (!world.seen[i]) continue;
    list.push({ row: by, y: by, draw: (ctx) => { const [cx, cy] = center(ox, oy, T, bx, by); drawSingle(ctx, propSprite('brazier'), cx, cy + T * 0.38, Z); } });
  }
  // acampamento: baú e mercadora
  if (game.town) {
    const st = game.town.stash, vd = game.town.vendor;
    list.push({ row: st.y, y: st.y, draw: (ctx) => { const [cx, cy] = center(ox, oy, T, st.x, st.y); drawSingle(ctx, propSprite('chest'), cx, cy + T * 0.38, Z); } });
    const va = animOf(vd, dt);
    va.flip = game.player && game.player.x < vd.x;
    list.push({ row: vd.y, y: vd.y, draw: (ctx) => { const [cx, cy] = center(ox, oy, T, vd.x, vd.y); drawSheet(ctx, creatureSheet('vendor'), va, cx, cy + T * 0.3, Z); } });
  }
  // portal (de pé)
  if (game.portal && world.isSeen(game.portal.x, game.portal.y)) {
    const p = game.portal;
    list.push({ row: p.y, y: p.y, draw: (ctx) => drawPortal(ctx, world, ox, oy, T, Z, p, game.portalOpen) });
  }
  // criaturas
  for (const e of game.enemies) {
    if (!world.isVisible(e.x, e.y) && !(e.dying > 0)) continue;
    const a = animOf(e, dt);
    if (e.lunge > 0.5 && game.player) a.flip = game.player.x < e.x;
    const sh = creatureSheet(e.type, e.tier);
    list.push({ row: Math.round(e.y), y: e.y, draw: (ctx) => {
      const [cx, cy] = center(ox, oy, T, e.x, e.y);
      const dir = a.flip ? -1 : 1;
      const dying = e.dying > 0 ? Math.min(1, e.dying * 2.5) : 0;
      const atk = e.cast > 0 ? 0.25 : e.lunge > 0 ? 1 - e.lunge : null;
      drawSheet(ctx, sh, a, cx + Math.sin((1 - e.lunge) * Math.PI) * (e.lunge > 0 ? 1 : 0) * T * 0.16 * dir, cy + T * 0.3, Z, {
        atk, rot: dying * (a.flip ? 1.5 : -1.5),
        alpha: e.dying > 0 ? Math.max(0, 1 - e.dying) : 1,
        flash: e.flash > 0 ? e.flash / 0.12 * 0.8 : 0,
        dark: 1 - Math.max(L(e.x, e.y), 0.2),
      });
      // estados elementais
      const st = e.ignite > 0 ? '#ff8a30' : e.chill > 0 ? '#8ad0ff' : e.shock > 0 ? '#ffe860' : null;
      const row = e.ignite > 0 ? 0 : e.chill > 0 ? 1 : 2;
      if (st && e.hp > 0 && !additive(ctx, () => fx(ctx, 'estados', (Math.floor(world.time * 8) % 4) * 24, row * 32, 24, 32, cx, cy + T * 0.3 - 16 * Z, Z))) for (let k = 0; k < 4; k++) { const t = world.time * 2 + k * 0.27; ctx.fillStyle = st; ctx.globalAlpha = 1 - (t % 1); ctx.fillRect(Math.round(cx + Math.sin(k * 2.4 + Math.floor(t)) * T * 0.26), Math.round(cy + T * 0.2 - (t % 1) * T * 0.8), Z, Z); }
      ctx.globalAlpha = 1;
    } });
  }
  // personagem
  const p = game.player;
  if (p) {
    const a = animOf(p, dt);
    if (p.target && p.target.hp > 0 && (p.lunge > 0 || !a.moving)) { a.flip = p.target.x < p.x; a.back = false; }
    const sh = playerSheet(state.equipment, state.player.cls);
    list.push({ row: Math.round(p.y), y: p.y + 0.01, draw: (ctx) => {
      const [cx, cy] = center(ox, oy, T, p.x, p.y);
      const dir = a.flip ? -1 : 1;
      const rk = p.roll ? p.roll.t / p.roll.dur : 0;
      const hop = p.roll ? Math.sin(rk * Math.PI) * T * 0.3 : 0;
      drawSheet(ctx, sh, a, cx, cy + T * 0.3 - hop, Z, {
        atk: p.lunge > 0 && !p.roll && !p.dead ? 1 - p.lunge : null,
        rot: p.dead ? Math.min(1, p.deadT * 3) * -1.5 * dir : p.roll ? Math.sin(rk * Math.PI) * 0.9 * dir : 0,
        flash: p.flash > 0 ? p.flash * 3 : 0, alpha: p.roll ? 0.75 : 1,
      });
    } });
  }
  list.sort((a, b) => a.row - b.row || a.y - b.y);
  return list;
}

const openedAt = new WeakMap();
function drawPortal(ctx, world, ox, oy, T, _z, p, open) {
  const art = tex('efeitos/portal');
  if (art) {
    const [px, py] = center(ox, oy, T, p.x, p.y);
    if (open && !openedAt.has(p)) openedAt.set(p, world.time);
    const t = open ? world.time - openedAt.get(p) : 0, waking = open && t < 0.35;
    const sx = waking ? 32 : open ? (Math.floor(t * 9) % 6) * 32 : 0, sy = open && !waking ? 48 : 0;
    const x = Math.round(px - 16 * _z), y = Math.round(py + T * 0.42 - 48 * _z);
    ctx.save();
    if (!open) ctx.filter = `brightness(${Math.max(world.lightAt(p.x, p.y), 0.15)})`;
    ctx.drawImage(art, sx, sy, 32, 48, x, y, 32 * _z, 48 * _z);
    ctx.restore();
    return;
  }
  const Z = T / 16;
  const [cx, cy] = center(ox, oy, T, p.x, p.y);
  const bx = cx, by = cy + T * 0.3 - T * 0.62;
  const rx = T * 0.36, ry = T * 0.6;
  // moldura de pedra
  ctx.fillStyle = '#3a3634';
  ctx.beginPath(); ctx.ellipse(bx, by, rx + 3 * Z, ry + 3 * Z, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6a6460';
  ctx.beginPath(); ctx.ellipse(bx, by, rx + Z, ry + Z, 0, 0, Math.PI * 2); ctx.fill();
  // interior
  const g = ctx.createRadialGradient(bx, by, 2, bx, by, ry);
  if (open) { g.addColorStop(0, '#d8f0ff'); g.addColorStop(0.35, '#4a90ff'); g.addColorStop(1, '#0a1a60'); } else { g.addColorStop(0, '#1a1a22'); g.addColorStop(1, '#050508'); }
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  if (open) {
    ctx.fillStyle = 'rgba(220,240,255,.85)';
    for (let k = 0; k < 10; k++) {
      const a = world.time * 2.2 + k * 0.63;
      const r = 0.25 + ((k * 37) % 10) / 14;
      ctx.fillRect(Math.round(bx + Math.cos(a) * rx * r), Math.round(by + Math.sin(a) * ry * r), Z, Z);
    }
  }
  const d = 1 - Math.max(world.lightAt(p.x, p.y), 0.15);
  if (d > 0.01 && !open) { ctx.fillStyle = `rgba(0,0,0,${d})`; ctx.beginPath(); ctx.ellipse(bx, by, rx + 3 * Z, ry + 3 * Z, 0, 0, Math.PI * 2); ctx.fill(); }
}

// ---------- Brilhos (modo aditivo) ----------
export function drawGlowLayer(ctx, world, game, ox, oy, T, P) { // P: pixels de tela por pixel de arte
  const Z = T / 16;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const tc = world.theme.torch;
  // tocha do personagem
  const p = game.player;
  if (p && !world.fullBright) {
    const [px, py] = center(ox, oy, T, p.x, p.y);
    const flick = 0.9 + Math.sin(world.time * 9) * 0.04 + Math.sin(world.time * 23) * 0.03;
    const R = world.radius * T * 0.9;
    const g = ctx.createRadialGradient(px, py, 0, px, py, R);
    g.addColorStop(0, `rgba(${tc},${0.2 * flick})`);
    g.addColorStop(0.5, `rgba(${tc},${0.07 * flick})`);
    g.addColorStop(1, `rgba(${tc},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(px - R, py - R, R * 2, R * 2);
  }
  // chamas dos braseiros
  for (const i of world.braziers || []) {
    if (!world.seen[i]) continue;
    const bx = i % world.W, by = (i / world.W) | 0;
    const [cx, cy] = center(ox, oy, T, bx, by);
    const fy = cy + T * 0.38 - 8 * Z;
    const vis = world.vis[i] > 0 ? 1 : 0.35;
    const g = ctx.createRadialGradient(cx, fy, 0, cx, fy, T * 2.2);
    g.addColorStop(0, `rgba(${tc},${0.32 * vis})`);
    g.addColorStop(1, `rgba(${tc},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(cx - T * 2.2, fy - T * 2.2, T * 4.4, T * 4.4);
    const fr = (Math.floor(world.time * 9) + i) % 6;
    if (!fx(ctx, 'chama_braseiro', fr * 24, 0, 24, 24, cx, cy + T * 0.38 - 28 * P, P, { alpha: vis })) for (let k = 0; k < 7; k++) {
      const t = world.time * 8 + k * 1.7 + i;
      const h = (2 + ((Math.sin(t) + 1) * 2.5)) | 0;
      const xx = cx + (k - 3) * Z;
      ctx.fillStyle = k % 3 === 0 ? `rgba(255,240,170,${vis})` : `rgba(${tc},${0.9 * vis})`;
      ctx.fillRect(Math.round(xx), Math.round(fy - h * Z), Z, h * Z);
    }
  }
  // portal aberto
  if (game.portal && game.portalOpen && world.isSeen(game.portal.x, game.portal.y)) {
    const [cx, cy] = center(ox, oy, T, game.portal.x, game.portal.y);
    const g = ctx.createRadialGradient(cx, cy - T * 0.3, 0, cx, cy - T * 0.3, T * 1.6);
    g.addColorStop(0, 'rgba(80,140,255,.35)'); g.addColorStop(1, 'rgba(80,140,255,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - T * 1.6, cy - T * 1.9, T * 3.2, T * 3.2);
  }
  // raios de luz do loot valioso
  for (const l of game.loot) {
    if (l.action === 'hide' || !world.isSeen(l.x, l.y)) continue;
    const r = l.item.rarity;
    const big = r === 'rare' || r === 'unique' || r === 'gem' || (r === 'currency' && (BASE_BY_ID[l.item.base]?.value || 0) >= 150);
    if (!big) continue;
    const [lx, ly] = center(ox, oy, T, l.x, l.y);
    if (fx(ctx, 'feixe_loot', BEAM[r] * 8, 0, 8, 72, lx, ly - 36 * P, P, { alpha: 0.8 + 0.2 * Math.sin(world.time * 3 + l.x) })) continue;
    const col = hexRgb(RARITIES[r].color);
    const g = ctx.createLinearGradient(0, ly - T * 3, 0, ly);
    g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},.45)`);
    ctx.fillStyle = g;
    ctx.fillRect(Math.round(lx - 2 * Z), ly - T * 3, 4 * Z, T * 3);
  }
  // efeitos de habilidade
  for (const f of game.effects) {
    const k = Math.min(1, f.t / f.dur);
    const [cx, cy] = center(ox, oy, T, f.x, f.y);
    const b = BURST[f.kind];
    if (b) {
      const [name, sy, w, h, full] = b, z = full ? (f.r * T) / full : P;
      if (fx(ctx, name, Math.min(5, Math.floor(k * 6)) * w, sy, w, h, cx, cy + T * 0.2, z)) continue;
    }
    if (CLASS_FX[f.kind]) { CLASS_FX[f.kind](ctx, f, k, cx, cy, T, P); continue; }
    const r = Math.max(1, f.r * T * (0.15 + 0.85 * k));
    ctx.strokeStyle = `rgba(${f.rgb},${0.9 * (1 - k)})`;
    ctx.lineWidth = 3 * Z;
    ctx.beginPath(); ctx.ellipse(cx, cy + T * 0.2, r, r * 0.8, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(${f.rgb},${0.18 * (1 - k)})`;
    ctx.fill();
  }
  if (p && p.veil && !p.dead) { const [vx, vy] = center(ox, oy, T, p.x, p.y); drawVeil(ctx, p.veil, world.time, vx, vy, T, P); }
  // raios encadeados
  for (const b of game.bolts || []) {
    const [ax, ay] = center(ox, oy, T, b.x0, b.y0 - 0.5), [bx, by] = center(ox, oy, T, b.x1, b.y1 - 0.4), al = 1 - b.t / 0.25;
    const len = Math.hypot(bx - ax, by - ay);
    if (fx(ctx, 'corrente_raios', (Math.floor(b.t * 24 + b.seed) % 4) * 96, 0, 96, 24, (ax + bx) / 2, (ay + by) / 2, P, { alpha: Math.min(1, al * 1.6), rot: Math.atan2(by - ay, bx - ax), kx: len / 96 })) continue;
    for (const [w, c] of [[4 * Z, `rgba(255,220,80,${0.35 * al})`], [Z, `rgba(255,255,230,${al})`]]) {
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(ax, ay);
      for (let k = 1; k < 7; k++) { const j = Math.sin(b.seed + k * 7.3 + Math.floor(b.t * 30)) * T * 0.22; ctx.lineTo(ax + ((bx - ax) * k) / 7 + j, ay + ((by - ay) * k) / 7 - j * 0.6); }
      ctx.lineTo(bx, by); ctx.stroke();
    }
  }
  // partículas no ar: brasas, vaga-lumes, neve
  if (!world.calm) {
    const cw = ctx.canvas.width, ch = ctx.canvas.height, snow = world.theme.style === 'ice';
    for (let k = 0; k < 34; k++) {
      const h1 = (k * 0.618) % 1, h2 = (k * 0.381) % 1, t = world.time * (0.03 + h2 * 0.05) + h1;
      const x = (((h1 * cw * 3 + ox + Math.sin(world.time + k) * 14) % cw) + cw) % cw, y0 = snow ? t % 1 : 1 - (t % 1), y = (((y0 * ch + oy) % ch) + ch) % ch;
      if (fx(ctx, 'particulas_ar', (AIR[world.theme.style] || 0) * 8, 0, 8, 8, x, y, P * 0.5, { alpha: 0.15 + 0.4 * Math.abs(Math.sin(world.time * 1.3 + k * 2)) })) continue;
      ctx.fillStyle = `rgba(${snow ? '220,235,255' : tc},${0.1 + 0.3 * Math.abs(Math.sin(world.time * 1.3 + k * 2))})`;
      const z = Math.max(1, Math.round(Z * (0.4 + h2 * 0.5)));
      ctx.fillRect(Math.round(x), Math.round(y), z, z);
    }
  }
  // projéteis
  for (const pr of game.projectiles) {
    if (!world.isVisible(pr.x, pr.y)) continue;
    const [cx, cy] = center(ox, oy, T, pr.x, pr.y);
    const y = cy - T * 0.35;
    const t = pr.target;
    const ang = Math.atan2(t.y - pr.y, t.x - pr.x);
    const fr = Math.floor(world.time * 12) % 4;
    const bolt = pr.kind === 'magic' && (BOLT[pr.bolt] || BOLT.fire);
    if (bolt ? fx(ctx, 'projetil_magico', fr * 16, bolt[1] * 16, 16, 16, cx, y, P, { rot: ang }) : pr.kind === 'arrow' ? fx(ctx, 'flecha', 0, 0, 24, 8, cx, y, P, { rot: ang }) : pr.kind === 'fireball' ? fx(ctx, 'esfera_ignea', fr * 24, 0, 24, 24, cx, y, P, { rot: ang }) : pr.src && fx(ctx, 'orbe_inimigo', fr * 16, (ORB_ROW[pr.src.type] || 0) * 16, 16, 16, cx, y, P, { rot: ang })) continue;
    if (pr.kind === 'arrow') {
      ctx.strokeStyle = 'rgba(240,225,180,.95)';
      ctx.lineWidth = Z;
      ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx - Math.cos(ang) * T * 0.5, y - Math.sin(ang) * T * 0.5); ctx.stroke();
    } else {
      const big = pr.kind === 'fireball';
      const rgb = big ? '255,120,40' : bolt ? bolt[0] : pr.rgb;
      const R = (big ? 0.5 : 0.3) * T;
      const g = ctx.createRadialGradient(cx, y, 0, cx, y, R);
      g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.3, `rgba(${rgb},.9)`); g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(cx - R, y - R, R * 2, R * 2);
      for (let k = 1; k <= 3; k++) {
        ctx.fillStyle = `rgba(${rgb},${0.5 - k * 0.12})`;
        const s = (4 - k) * Z;
        ctx.fillRect(Math.round(cx - Math.cos(ang) * k * T * 0.14 - s / 2), Math.round(y - Math.sin(ang) * k * T * 0.14 - s / 2), s, s);
      }
    }
  }
  ctx.restore();
}

function hexRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}
