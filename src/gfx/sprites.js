// Folhas de sprites (geradas dos modelos, sob demanda) e tiles procedurais por tema.
import { iconSVG } from '../ui/icons.js';
import { Raster, ramp } from './raster.js';
import { MODELS, PROPS, DECALS, FLAT, playerModel } from './models.js';
import { BASE_BY_ID } from '../data/items.js';

export const ART = 24; // pixels de arte por tile
export const WALL_H = 18; // altura da parede em pixels de arte
export const PATCH = 6; // o padrão do chão se repete a cada 6 tiles

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tinted(src, color) {
  const c = canvas(src.width, src.height), x = c.getContext('2d');
  x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height);
  return c;
}

// ---------------- Folhas animadas ----------------
const IDLE = 4, WALK = 8, ATK = 6, COLS = IDLE + WALK + ATK;
export const FRAME = {
  idle: (t) => Math.floor(t * 4) % IDLE,
  walk: (t) => IDLE + (Math.floor(t * WALK) % WALK),
  atk: (k) => IDLE + WALK + Math.min(ATK - 1, Math.floor(k * ATK)),
};
const sheets = new Map();
function buildSheet(model, s, opts = {}) {
  const fw = Math.ceil(62 * s), fh = Math.ceil(56 * s), ox = Math.round(28 * s), oy = Math.round(51 * s);
  const img = canvas(fw * COLS, fh * 2), ctx = img.getContext('2d');
  for (let row = 0; row < 2; row++) for (let i = 0; i < COLS; i++) {
    const P = { ph: null, at: null, br: Math.sin((i / IDLE) * Math.PI * 2), back: row === 1 };
    if (i >= IDLE + WALK) { P.at = (i - IDLE - WALK + 0.5) / ATK; P.br = 0; } else if (i >= IDLE) { P.ph = (i - IDLE) / WALK; P.br = Math.sin(P.ph * Math.PI * 2); }
    const r = new Raster(fw, fh, ox, oy, s);
    model(r, P, opts);
    r.blit(ctx, i * fw, row * fh, { alpha: opts.alpha || 255 });
  }
  return { img, white: tinted(img, '#fff'), black: tinted(img, '#000'), fw, fh, ox, oy };
}
const SIZE = { brute: 1.1, ghoul: 0.95, sentinel: 1.05 };
const TIER = { normal: 1, rare: 1.2, boss: 1.6 };
export const visScale = (type, tier = 'normal') => (SIZE[type] || 1) * TIER[tier];
export function creatureSheet(type, tier = 'normal') {
  const key = type + ':' + tier;
  let sh = sheets.get(key);
  if (!sh) { sh = buildSheet(MODELS[type], visScale(type, tier), { boss: tier === 'boss', alpha: type === 'wraith' ? 215 : 255 }); sheets.set(key, sh); }
  return sh;
}

// Aparência do personagem a partir do que ele veste
export function lookOf(eq) {
  const b = (slot) => eq[slot] && BASE_BY_ID[eq[slot].base];
  const body = b('body'), helm = b('helmet'), gl = b('gloves'), bo = b('boots'), w = b('weapon'), off = b('offhand');
  return {
    kind: body ? { plate: 'plate', robe: 'robe' }[body.icon] || 'vest' : 'vest', body: body?.tint || '#7a6450',
    head: helm ? { helm: 'helm', hood: 'hood', circlet: 'circlet' }[helm.icon] || 'hood' : null, helm: helm?.tint,
    gloves: gl?.tint, boots: bo?.tint || '#3a2c24',
    weapon: w ? { sword: 'sword', axe: 'axe', mace: 'mace', bow: 'bow' }[w.icon] : null, weaponCol: w?.tint,
    off: off ? (off.icon === 'focus' ? 'focus' : 'shield') : null, offCol: off?.tint,
    cape: eq.body?.rarity === 'unique' ? '#b8742a' : eq.body?.rarity === 'rare' ? '#8a2420' : '#5a3430',
  };
}
let pKey = '', pSheet = null;
export function playerSheet(eq) {
  const key = ['body', 'helmet', 'gloves', 'boots', 'weapon', 'offhand'].map((k) => eq[k]?.base || '').join() + (eq.body?.rarity || '');
  if (key !== pKey) { pKey = key; pSheet = buildSheet(playerModel(lookOf(eq)), 1); }
  return pSheet;
}

// ---------------- Objetos e decalques (um quadro) ----------------
const singles = new Map();
function single(kind, table, w, h, ox, oy, outline) {
  let s = singles.get(kind);
  if (!s) {
    const r = new Raster(w, h, ox, oy);
    table[kind](r);
    const img = canvas(w, h);
    r.blit(img.getContext('2d'), 0, 0, { outline });
    s = { img, black: tinted(img, '#000'), w, h, ox, oy };
    singles.set(kind, s);
  }
  return s;
}
export const propSprite = (k) => (k === 'tent' ? single(k, PROPS, 46, 42, 22, 39) : single(k, PROPS, 32, 32, 16, 28));
export const decalSprite = (k) => single(k, DECALS, 24, 24, 12, 12, FLAT.has(k) ? null : '#100c0c');

// ---------------- Tiles procedurais por tema ----------------
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

// ruído suave que se repete a cada N pixels
function noise(N, cells, seed) {
  const r = rng(seed), g = Array.from({ length: cells * cells }, r), sm = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const fx = (x / N) * cells, fy = (y / N) * cells, x0 = Math.floor(fx), y0 = Math.floor(fy), u = sm(fx - x0), v = sm(fy - y0);
    const G = (i, j) => g[(((j % cells) + cells) % cells) * cells + (((i % cells) + cells) % cells)];
    return (G(x0, y0) * (1 - u) + G(x0 + 1, y0) * u) * (1 - v) + (G(x0, y0 + 1) * (1 - u) + G(x0 + 1, y0 + 1) * u) * v;
  };
}
function paint(w, h, fn) {
  const c = canvas(w, h), img = new ImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = fn(x, y), i = (y * w + x) * 4; img.data[i] = p[0]; img.data[i + 1] = p[1]; img.data[i + 2] = p[2]; img.data[i + 3] = 255; }
  c.getContext('2d').putImageData(img, 0, 0);
  return c;
}
const mul = (c, f) => [c[0] * f, c[1] * f, c[2] * f];

// fiadas de pedras com larguras variadas; devolve distância às bordas e um número por pedra
function masonry(N, rowH, minW, maxW, seed, H = N) {
  const r = rng(seed), rows = [];
  for (let y = 0; y < H; y += rowH) {
    const cuts = []; let x = Math.floor(r() * minW);
    const first = x;
    while (x < first + N - minW) { cuts.push(x); x += minW + Math.floor(r() * (maxW - minW + 1)); }
    rows.push(cuts.map((c, i) => ({ x: c, w: (cuts[i + 1] ?? first + N) - c, v: r() })));
  }
  return (x, y) => {
    const row = rows[Math.floor(y / rowH) % rows.length], dy = y % rowH;
    for (const s of row) { const dx = (((x - s.x) % N) + N) % N; if (dx < s.w) return { dx, dy, rx: s.w - 1 - dx, ry: rowH - 1 - dy, v: s.v }; }
    return { dx: 0, dy, rx: 0, ry: 0, v: 0.5 };
  };
}

export function makeFloor(theme) {
  const N = ART * PATCH, base = hex(theme.floorHex), r = rng(theme.seed), big = noise(N, 6, theme.seed + 1), fine = noise(N, 36, theme.seed + 2);
  let c;
  if (theme.style === 'swamp' || theme.style === 'camp') {
    const grassN = noise(N, 9, theme.seed + 3), gc = hex(theme.style === 'swamp' ? '#465c30' : '#56703a');
    c = paint(N, N, (x, y) => {
      const n = big(x, y) * 0.5 + fine(x, y) * 0.5, g = grassN(x, y) + (fine(x, y) - 0.5) * 0.5;
      if (g > 0.6) return mul(gc, g > 0.74 ? 1.12 : 0.92);
      return mul(base, n > 0.62 ? 1.12 : n > 0.42 ? 0.98 : 0.84);
    });
  } else {
    const st = theme.style === 'marble' ? masonry(N, 24, 24, 24, 5) : theme.style === 'void' ? masonry(N, 18, 14, 34, theme.seed) : masonry(N, 12, 13, 25, theme.seed);
    c = paint(N, N, (x, y) => {
      const s = st(x, y), n = fine(x, y);
      if (!s.dx || !s.dy) return theme.style === 'void' && big(x, y) > 0.62 ? [120, 70, 190] : mul(base, 0.48);
      let f = 0.88 + s.v * 0.2 + (big(x, y) - 0.5) * 0.24 + (n > 0.72 ? 0.05 : n < 0.28 ? -0.06 : 0);
      if (theme.style === 'marble') f *= (Math.floor(x / 24) + Math.floor(y / 24)) % 2 ? 0.74 : 1.02;
      if (s.dx === 1 || s.dy === 1) f *= 1.14; else if (!s.rx || !s.ry) f *= 0.8;
      const o = mul(base, f);
      if (theme.style === 'ice' && big(x, y) > 0.6 && n > 0.45) return [o[0] * 0.55 + 90, o[1] * 0.55 + 104, o[2] * 0.55 + 118];
      return o;
    });
  }
  // rachaduras e pedrinhas
  const ctx = c.getContext('2d');
  for (let k = 0; k < 16; k++) {
    let x = r() * N, y = r() * N; const dir = r() * 6.28;
    ctx.fillStyle = 'rgba(0,0,0,.34)';
    if (theme.style !== 'swamp' && theme.style !== 'camp' && k < 9) for (let s = 0; s < 9; s++) { ctx.fillRect(x | 0, y | 0, 1, 1); x += Math.cos(dir) + (r() - 0.5); y += Math.sin(dir) + (r() - 0.5); } else { ctx.fillRect(x | 0, (y | 0) + 1, 2, 1); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x | 0, y | 0, 2, 1); }
  }
  return c;
}

export function makeWall(theme) {
  const N = ART * PATCH, base = hex(theme.wallHex), R = ramp(theme.wallHex), fine = noise(N, 36, theme.seed + 9), big = noise(N, 6, theme.seed + 8);
  const st = masonry(N, 6, 9, 17, theme.seed + 40, WALL_H);
  const face = paint(N, WALL_H, (x, y) => {
    const s = st(x, y);
    if (!s.dx || !s.dy) return mul(base, 0.4);
    let f = 0.86 + s.v * 0.24 + (fine(x, y) - 0.5) * 0.14;
    if (s.dy === 1) f *= 1.16; else if (!s.ry || !s.rx) f *= 0.78;
    f *= 1.12 - (y / WALL_H) * 0.42; // escurece perto do chão
    if (theme.style === 'swamp' && y > 9 && big(x, y * 4) > 0.5 && fine(x, y) > 0.4) return [62, 86, 42];
    if (theme.style === 'ice' && y < 3 + fine(x, 0) * 7) return [178, 204, 228];
    if (theme.style === 'void' && s.v > 0.86 && !(s.dx % 4)) return [150, 90, 230];
    return mul(base, f);
  });
  const cap = paint(N, N, (x, y) => mul(R[0], 0.62 + (fine(x, y) - 0.5) * 0.22 + (big(x, y) - 0.5) * 0.2));
  return { face, cap, rim: `rgb(${mul(base, 1.25).map((v) => Math.min(255, v | 0)).join()})`, rimDark: `rgb(${mul(base, 0.72).map((v) => v | 0).join()})` };
}

// ---------------- Itens no chão (usam os mesmos ícones do inventário) ----------------
const itemImgs = new Map();
export function itemImage(item) {
  let e = itemImgs.get(item.base);
  if (!e) {
    e = new Image();
    e.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSVG(item).replace('<svg ', '<svg width="64" height="64" '));
    itemImgs.set(item.base, e);
  }
  return e.complete && e.naturalWidth ? e : null;
}
