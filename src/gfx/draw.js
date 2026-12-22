// Desenho das entidades em pixel art: personagem, criaturas, loot, portais e efeitos.
import { creatureSheet, playerSheet, propSprite, decalSprite, itemImage, visScale, FRAME } from './sprites.js';
import { RARITIES, BASE_BY_ID } from '../data/items.js';
import { state } from '../game/state.js';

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
    ctx.fillStyle = `rgba(${h.rgb},.16)`; ctx.beginPath(); ctx.ellipse(hx, hy + T * 0.2, R, R * 0.8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = `rgba(${h.rgb},.3)`; ctx.beginPath(); ctx.ellipse(hx, hy + T * 0.2, R * k, R * 0.8 * k, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = `rgba(${h.rgb},.95)`; ctx.lineWidth = Z; ctx.beginPath(); ctx.ellipse(hx, hy + T * 0.2, R, R * 0.8, 0, 0, 7); ctx.stroke();
  }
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
      const s = T * 0.62;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, lx - s / 2, ly - s / 2, s, s);
      ctx.imageSmoothingEnabled = false;
    }
  }
  // sombras das criaturas e do personagem
  for (const e of game.enemies) {
    if (!world.isVisible(e.x, e.y) || e.dying > 0.6) continue;
    const s = visScale(e.type, e.tier) * (e.type === 'brute' ? 1.4 : 1);
    const [ex, ey] = center(ox, oy, T, e.x, e.y);
    if (e.type !== 'wraith') shadow(ctx, ex, ey + T * 0.3, T * 0.3 * s);
    if (TIER_RING[e.tier]) {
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
      if (st && e.hp > 0) for (let k = 0; k < 4; k++) { const t = world.time * 2 + k * 0.27; ctx.fillStyle = st; ctx.globalAlpha = 1 - (t % 1); ctx.fillRect(Math.round(cx + Math.sin(k * 2.4 + Math.floor(t)) * T * 0.26), Math.round(cy + T * 0.2 - (t % 1) * T * 0.8), Z, Z); }
      ctx.globalAlpha = 1;
    } });
  }
  // personagem
  const p = game.player;
  if (p) {
    const a = animOf(p, dt);
    if (p.target && p.target.hp > 0 && (p.lunge > 0 || !a.moving)) { a.flip = p.target.x < p.x; a.back = false; }
    const sh = playerSheet(state.equipment);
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

function drawPortal(ctx, world, ox, oy, T, _z, p, open) {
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
export function drawGlowLayer(ctx, world, game, ox, oy, T, _z) {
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
    for (let k = 0; k < 7; k++) {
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
    const r = Math.max(1, f.r * T * (0.15 + 0.85 * k));
    ctx.strokeStyle = `rgba(${f.rgb},${0.9 * (1 - k)})`;
    ctx.lineWidth = 3 * Z;
    ctx.beginPath(); ctx.ellipse(cx, cy + T * 0.2, r, r * 0.8, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(${f.rgb},${0.18 * (1 - k)})`;
    ctx.fill();
  }
  // raios encadeados
  for (const b of game.bolts || []) {
    const [ax, ay] = center(ox, oy, T, b.x0, b.y0 - 0.5), [bx, by] = center(ox, oy, T, b.x1, b.y1 - 0.4), al = 1 - b.t / 0.25;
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
    if (pr.kind === 'arrow') {
      ctx.strokeStyle = 'rgba(240,225,180,.95)';
      ctx.lineWidth = Z;
      ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx - Math.cos(ang) * T * 0.5, y - Math.sin(ang) * T * 0.5); ctx.stroke();
    } else {
      const big = pr.kind === 'fireball';
      const rgb = big ? '255,120,40' : pr.rgb;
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
