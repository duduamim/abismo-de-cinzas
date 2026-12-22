// Folhas de sprites (geradas dos modelos, sob demanda) e tiles procedurais por tema.
import { iconSVG } from '../ui/icons.js';
import { tex, itemTex } from './textures.js';
import { HANDS } from './hands.js';
import { Raster, ramp } from './raster.js';
import { MODELS, PROPS, DECALS, FLAT, playerModel, weapon, swing } from './models.js';
import { HEROES } from '../data/classes.js';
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
  // as folhas guardam o passo de trás para a frente (o pé no ar recua), por isso a leitura é invertida
  walk: (t) => IDLE + WALK - 1 - (Math.floor(t * WALK) % WALK),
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
// Folha pronta em PNG: 18 colunas (4 na mercadora) e pivô proporcional à malha de 62 x 56.
// k: ampliação ao desenhar (raros usam a arte comum 20% maior; chefes já vêm grandes).
function pngSheet(img, cols = COLS, rows = 2, k = 1) {
  const fw = img.width / cols, fh = img.height / rows;
  return { img, white: tinted(img, '#fff'), black: tinted(img, '#000'), fw, fh, ox: Math.round((28 * fw) / 62), oy: Math.round((51 * fh) / 56), k };
}
function creaturePng(type, tier) {
  if (type === 'vendor') { const t = tex('criaturas/mercadora_ilsa'); return t && pngSheet(t, 4, 1); }
  const t = tex(`criaturas/${tier === 'boss' ? 'chefe_' : ''}${type}`);
  return t && pngSheet(t, COLS, 2, tier === 'rare' ? TIER.rare : 1);
}
const SIZE = { brute: 1.1, ghoul: 0.95, sentinel: 1.05 };
const TIER = { normal: 1, rare: 1.2, boss: 1.6 };
export const visScale = (type, tier = 'normal') => (SIZE[type] || 1) * TIER[tier];
export function creatureSheet(type, tier = 'normal') {
  const key = type + ':' + tier;
  let sh = sheets.get(key);
  if (!sh) { sh = creaturePng(type, tier) || buildSheet(MODELS[type], visScale(type, tier), { boss: tier === 'boss', alpha: type === 'wraith' ? 215 : 255 }); sheets.set(key, sh); }
  return sh;
}

// Aparência do personagem a partir do que ele veste
export function lookOf(eq, cls) {
  const b = (slot) => eq[slot] && BASE_BY_ID[eq[slot].base];
  const body = b('body'), helm = b('helmet'), gl = b('gloves'), bo = b('boots'), w = b('weapon'), off = b('offhand');
  const hero = HEROES[cls];
  return {
    cls, skin: hero?.skin[2], hair: hero?.hair,
    kind: body ? { plate: 'plate', robe: 'robe' }[body.icon] || 'vest' : 'vest', body: body?.tint || '#7a6450',
    head: helm ? { helm: 'helm', hood: 'hood', circlet: 'circlet' }[helm.icon] || 'hood' : null, helm: helm?.tint,
    gloves: gl?.tint, boots: bo?.tint || '#3a2c24',
    weapon: w ? { sword: 'sword', axe: 'axe', mace: 'mace', bow: 'bow', staff: 'staff', wand: 'wand' }[w.icon] : null, weaponCol: w?.tint,
    off: off ? (off.icon === 'focus' ? 'focus' : 'shield') : null, offCol: off?.tint,
    cape: eq.body?.rarity === 'unique' ? '#b8742a' : eq.body?.rarity === 'rare' ? '#8a2420' : '#5a3430',
  };
}

// ---------------- Personagem em camadas ----------------
const GRAYS = [48, 89, 136, 184, 232];
const LAYER = {
  body: { vest: 'armadura_gibao', plate: 'armadura_placas', robe: 'armadura_tunica' },
  head: { hood: 'cabeca_capuz', helm: 'cabeca_elmo', circlet: 'cabeca_tiara' },
  off: { shield: 'mao_escudo', focus: 'mao_foco' },
  weapon: { sword: 'mao_espada', axe: 'mao_machado', mace: 'mao_maca', bow: 'mao_arco', staff: 'mao_cajado', wand: 'mao_varinha' },
};
// cores do corpo base que mudam com botas e luvas, na ordem da rampa (sombra a luz)
const BOOT = { '32,25,36': 0, '48,35,42': 1, '58,44,36': 2, '103,68,50': 3, '150,99,73': 4 };
const SKIN = { '69,35,43': 0, '148,81,60': 1, '179,100,57': 1, '216,160,120': 2, '239,184,127': 4 };

const HAIR = { '36,20,34': 0, '52,29,30': 1, '74,48,32': 2, '135,68,42': 3 };
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255, 255]; };
// a pele de cada classe tem 4 tons, que correspondem aos tons 0, 1, 2 e 4 da rampa de luvas
const skinTable = (hero) => (hero ? { ...SKIN, ...Object.fromEntries(hero.skin.map((h, i) => [rgb(h).slice(0, 3).join(), [0, 1, 2, 4][i]])) } : SKIN);

// troca os cinzas neutros da peça pela rampa da cor do item
function tintLayer(img, color) {
  const c = canvas(img.width, img.height), x = c.getContext('2d'), R = ramp(color);
  x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    if (!p[i + 3] || p[i] !== p[i + 1] || p[i] !== p[i + 2]) continue;
    const k = GRAYS.indexOf(p[i]);
    if (k >= 0) p.set(R[k], i);
  }
  x.putImageData(d, 0, 0);
  return c;
}
// own: a folha já é da classe. Sem ela, o corpo comum recebe a pele e o cabelo da classe.
function tintBase(img, L, own) {
  const c = canvas(img.width, img.height), x = c.getContext('2d'), boots = ramp(L.boots), gloves = L.gloves && ramp(L.gloves);
  x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data, W = c.width;
  const swap = (px, py, table, R) => { const i = (py * W + px) * 4, k = p[i + 3] ? table[`${p[i]},${p[i + 1]},${p[i + 2]}`] : undefined; if (k !== undefined) p.set(R[k], i); };
  const hero = HEROES[L.cls], skins = skinTable(hero), hairR = hero && ramp(hero.hair), sk = hero && hero.skin.map(rgb), skinR = sk && [sk[0], sk[1], sk[2], sk[3], sk[3]];
  HANDS.forEach(([ax, ay, bx, by], f) => {
    const cx = (f % COLS) * 62, cy = Math.floor(f / COLS) * 56;
    if (L.boots !== '#3a2c24') for (let y = 42; y < 54; y++) for (let u = 0; u < 62; u++) swap(cx + u, cy + y, BOOT, boots);
    if (gloves) for (const [hx, hy] of [[ax, ay], [bx, by]]) for (let y = -3; y <= 3; y++) for (let u = -3; u <= 3; u++) swap(cx + hx + u, cy + hy + y, skins, gloves);
    if (own || !hero) return;
    for (let y = 0; y < 56; y++) for (let u = 0; u < 62; u++) { swap(cx + u, cy + y, SKIN, skinR); if (y < 30) swap(cx + u, cy + y, HAIR, hairR); }
  });
  x.putImageData(d, 0, 0);
  return c;
}
// cajado e varinha desenhados por código na mão de cada quadro, enquanto o PNG não existe
function codeWeapon(kind, color, w, h) {
  const c = canvas(w, h), x = c.getContext('2d');
  HANDS.forEach(([hx, hy], f) => {
    const i = f % COLS, at = i >= IDLE + WALK ? (i - IDLE - WALK + 0.5) / ATK : null, r = new Raster(62, 56, 28, 51);
    weapon(r, kind, hx - 28, hy - 51, swing({ at }, kind === 'staff' ? -1.45 : -1), color);
    r.blit(x, i * 62, Math.floor(f / COLS) * 56);
  });
  return c;
}
// null se faltar qualquer peça: aí o personagem inteiro volta ao modelo por código
function playerPng(L) {
  const own = tex('jogador/base_' + L.cls), base = own || tex('jogador/base');
  if (!base) return null;
  const parts = { cape: ['cabeca_capa', L.cape], body: [LAYER.body[L.kind], L.body], head: [LAYER.head[L.head], L.helm], off: [LAYER.off[L.off], L.offCol], weapon: [LAYER.weapon[L.weapon], L.weaponCol] };
  const art = { base: tintBase(base, L, !!own) };
  for (const [k, [file, color]] of Object.entries(parts)) {
    if (!file) continue;
    const t = tex('jogador/' + file);
    if (!t && (L.weapon === 'staff' || L.weapon === 'wand') && k === 'weapon') { art[k] = codeWeapon(L.weapon, color, base.width, base.height); continue; }
    if (!t) return null;
    art[k] = tintLayer(t, color);
  }
  const quiver = L.weapon === 'bow' && tex('jogador/costas_aljava');
  if (quiver) art.quiver = tintLayer(quiver, '#6b4e36');
  const img = canvas(base.width, base.height), x = img.getContext('2d'), h = base.height / 2;
  [['cape', 'base', 'body', 'quiver', 'head', 'off', 'weapon'], ['base', 'body', 'cape', 'quiver', 'head', 'off', 'weapon']].forEach((order, row) => {
    for (const k of order) if (art[k]) x.drawImage(art[k], 0, row * h, base.width, h, 0, row * h, base.width, h);
  });
  return pngSheet(img);
}
let pKey = '', pSheet = null;
export function playerSheet(eq, cls) {
  const key = cls + ['body', 'helmet', 'gloves', 'boots', 'weapon', 'offhand'].map((k) => eq[k]?.base || '').join() + (eq.body?.rarity || '');
  if (key !== pKey) { pKey = key; const L = lookOf(eq, cls); pSheet = playerPng(L) || buildSheet(playerModel(L), 1); }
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
// PNG de um quadro; (ox, oy) é o ponto de apoio
function singlePng(path, ox, oy) {
  let s = singles.get(path);
  const img = !s && tex(path);
  if (img) { s = { img, black: tinted(img, '#000'), w: img.width, h: img.height, ox, oy }; singles.set(path, s); }
  return s;
}
export const propSprite = (k) => (k === 'tent' ? singlePng('objetos/tent', 23, 41) : singlePng(`objetos/${k}`, 16, 31)) || (k === 'tent' ? single(k, PROPS, 46, 42, 22, 39) : single(k, PROPS, 32, 32, 16, 28));
export const decalSprite = (k) => singlePng(`detalhes/${k}`, 12, 12) || single(k, DECALS, 24, 24, 12, 12, FLAT.has(k) ? null : '#100c0c');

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
  const png = tex(`cenarios/${theme.style}_chao`);
  if (png) return png;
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
  return { face: tex(`cenarios/${theme.style}_parede`) || face, cap: tex(`cenarios/${theme.style}_topo`) || cap, rim: `rgb(${mul(base, 1.25).map((v) => Math.min(255, v | 0)).join()})`, rimDark: `rgb(${mul(base, 0.72).map((v) => v | 0).join()})` };
}

// ---------------- Itens no chão (usam os mesmos ícones do inventário) ----------------
const itemImgs = new Map();
export function itemImage(item) {
  const png = itemTex(item);
  if (png) return tex(png);
  let e = itemImgs.get(item.base);
  if (!e) {
    e = new Image();
    e.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSVG(item).replace('<svg ', '<svg width="64" height="64" '));
    itemImgs.set(item.base, e);
  }
  return e.complete && e.naturalWidth ? e : null;
}

// Descarta o que foi montado, para usar PNGs que chegaram depois do prazo
export function clearArt() { sheets.clear(); singles.clear(); pKey = ''; }
