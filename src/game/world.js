// Mapa: geração de masmorra, desenho 2D em pixel art (visão de cima) e névoa de guerra.
import { ART, WALL_H, PATCH, decalSprite, makeFloor, makeWall } from '../gfx/sprites.js';
import { drawEntities, drawFloorLayer, drawGlowLayer } from '../gfx/draw.js';

export const TILE = 1;

export const THEMES = [
  { name: 'Criptas Esquecidas', style: 'stone', floorHex: '#5c5248', wallHex: '#5a4e44', torch: '255,150,70', seed: 11, decals: ['bones', 'skull', 'rubble', 'blood', 'candle'], enemies: ['skeleton', 'ghoul', 'cultist', 'brute'], boss: { type: 'skeleton', name: 'Guardião das Criptas' } },
  { name: 'Pântano Pútrido', style: 'swamp', floorHex: '#3c4630', wallHex: '#46503a', torch: '200,235,130', seed: 23, decals: ['grass', 'grass', 'puddle', 'bones', 'mushroom'], enemies: ['ghoul', 'spider', 'brute', 'cultist'], boss: { type: 'spider', name: 'Matriarca do Lodo' } },
  { name: 'Catedral Profanada', style: 'marble', floorHex: '#64525a', wallHex: '#5a444e', torch: '255,110,90', seed: 37, decals: ['candle', 'blood', 'skull', 'rubble', 'candle'], enemies: ['cultist', 'skeleton', 'sentinel', 'brute'], boss: { type: 'cultist', name: 'Bispo Profanado' } },
  { name: 'Ruínas Congeladas', style: 'ice', floorHex: '#566474', wallHex: '#4c5c70', torch: '160,205,255', seed: 53, decals: ['snow', 'snow', 'bones', 'rubble', 'skull'], enemies: ['wraith', 'skeleton', 'ghoul', 'sentinel'], boss: { type: 'wraith', name: 'Rainha do Gelo Eterno' } },
  { name: 'Fosso do Vazio', style: 'void', floorHex: '#3c3450', wallHex: '#463a5e', torch: '190,120,255', seed: 71, decals: ['crystal', 'bones', 'rubble', 'crystal', 'skull'], enemies: ['spider', 'wraith', 'cultist', 'brute'], boss: { type: 'brute', name: 'Aquele que Devora' } },
];

export const themeFor = (lvl) => THEMES[Math.floor((lvl - 1) / 5) % THEMES.length];
const ROMAN = ['I', 'II', 'III', 'IV', 'V'];
export const areaName = (lvl) => `${themeFor(lvl).name} ${ROMAN[(lvl - 1) % 5]}`;

const PROP_KINDS = { stone: ['barrel', 'crate', 'urn', 'tomb'], swamp: ['tomb', 'barrel', 'urn'], marble: ['urn', 'urn', 'tomb'], ice: ['crate', 'barrel', 'tomb'], void: ['stalag', 'stalag', 'urn'] };
const pickOf = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (n) => Math.floor(Math.random() * n);

export function generateDungeon(W = 64, H = 64) {
  const g = new Uint8Array(W * H);
  const rooms = [];
  for (let i = 0; i < 300 && rooms.length < 16; i++) {
    const w = 6 + rnd(7), h = 6 + rnd(7);
    const x = 2 + rnd(W - w - 4), y = 2 + rnd(H - h - 4);
    if (rooms.some((r) => x < r.x + r.w + 3 && x + w + 3 > r.x && y < r.y + r.h + 3 && y + h + 3 > r.y)) continue;
    rooms.push({ x, y, w, h, cx: x + (w >> 1), cy: y + (h >> 1) });
  }
  const set = (x, y) => { if (x > 0 && y > 0 && x < W - 1 && y < H - 1) g[y * W + x] = 1; };
  for (const r of rooms) {
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) set(x, y);
    // pilares em salas grandes
    if (r.w >= 9 && r.h >= 9) {
      for (const [px, py] of [[r.x + 2, r.y + 2], [r.x + r.w - 3, r.y + 2], [r.x + 2, r.y + r.h - 3], [r.x + r.w - 3, r.y + r.h - 3]]) g[py * W + px] = 0;
    }
  }
  // árvore mínima (Prim) + algumas conexões extras
  const carve = (ax, ay, bx, by) => {
    const hFirst = Math.random() < 0.5;
    const line = (x0, y0, x1, y1) => {
      const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0);
      let x = x0, y = y0;
      while (true) {
        set(x, y); set(x + 1, y); set(x, y + 1); set(x + 1, y + 1);
        if (x === x1 && y === y1) break;
        x += dx; y += dy;
      }
    };
    if (hFirst) { line(ax, ay, bx, ay); line(bx, ay, bx, by); } else { line(ax, ay, ax, by); line(ax, by, bx, by); }
  };
  const conn = [0];
  const left = rooms.map((_, i) => i).slice(1);
  const d2 = (a, b) => (a.cx - b.cx) ** 2 + (a.cy - b.cy) ** 2;
  while (left.length) {
    let best = null;
    for (const i of conn) for (const j of left) {
      const d = d2(rooms[i], rooms[j]);
      if (!best || d < best.d) best = { i, j, d };
    }
    carve(rooms[best.i].cx, rooms[best.i].cy, rooms[best.j].cx, rooms[best.j].cy);
    conn.push(best.j);
    left.splice(left.indexOf(best.j), 1);
  }
  for (let k = 0; k < 2; k++) {
    const a = rooms[rnd(rooms.length)], b = rooms[rnd(rooms.length)];
    if (a !== b) carve(a.cx, a.cy, b.cx, b.cy);
  }
  return { g, W, H, rooms };
}


const CAMP_THEME = { name: 'Acampamento dos Exilados', style: 'camp', floorHex: '#6a5a40', wallHex: '#5e4a34', torch: '255,190,120', seed: 71, decals: ['grass', 'grass', 'rubble'], enemies: [] };
const tileCache = new Map();
export const clearTiles = () => tileCache.clear();
function tilesFor(theme) {
  let t = tileCache.get(theme.name);
  if (!t) { t = { floor: makeFloor(theme), ...makeWall(theme) }; tileCache.set(theme.name, t); }
  return t;
}

export class World {
  constructor(parent) {
    this.parent = parent;
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    parent.appendChild(this.canvas);
    this.light = this.lightCanvas = null;
    this.zoom = 2; // pixels de tela por pixel de arte
    this.camX = 0; this.camY = 0;
    this.radius = 8;
    this.time = 0;
    this.resize();
    new ResizeObserver(() => this.resize()).observe(parent);
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  setZoom(d) { this.zoom = Math.min(3, Math.max(1, this.zoom + d)); }

  get T() { return ART * this.zoom; }

  resize() {
    this.canvas.width = Math.max(1, this.parent.clientWidth);
    this.canvas.height = Math.max(1, this.parent.clientHeight);
  }

  // ---------- Troca de nível (masmorra <-> acampamento) ----------
  static LEVEL_KEYS = ['g', 'W', 'H', 'rooms', 'theme', 'seen', 'vis', 'visList', 'startRoom', 'exitRoom', 'isTile', 'tileVar',
    'decals', 'braziers', 'props', 'light', 'lightCanvas', 'lightImg', 'floorCount', 'exploredCount', 'fullBright', 'isTown'];

  saveLevel() {
    const o = {};
    for (const k of World.LEVEL_KEYS) o[k] = this[k];
    return o;
  }
  restoreLevel(o) {
    Object.assign(this, o);
    this.lastFogTile = -1;
  }

  generate(level) {
    this.build(generateDungeon(), themeFor(level), false);
  }

  // Acampamento: uma praça iluminada, sem névoa, com baú, mercadora e portal
  generateTown() {
    const W = 26, H = 22;
    const g = new Uint8Array(W * H);
    for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++) g[y * W + x] = 1;
    for (const [x, y] of [[8, 10], [8, 11], [17, 10], [17, 11]]) g[y * W + x] = 0;
    const room = { x: 3, y: 3, w: W - 6, h: H - 6, cx: 13, cy: 12 };
    this.build({ g, W, H, rooms: [room] }, CAMP_THEME, true);
    this.braziers = [5 * W + 5, 5 * W + 20, 17 * W + 5, 17 * W + 20, 9 * W + 13];
    this.seen.fill(1);
    this.exploredCount = this.floorCount;
  }

  build(d, theme, isTown) {
    Object.assign(this, d);
    this.isTown = isTown;
    this.fullBright = isTown;
    this.theme = theme;
    const N = this.W * this.H;
    this.seen = new Uint8Array(N);
    this.vis = new Float32Array(N);
    this.light = new Float32Array(N);
    this.visList = [];
    this.lastFogTile = -1;
    this.lightCanvas = document.createElement('canvas');
    this.lightCanvas.width = this.W; this.lightCanvas.height = this.H;
    this.lightImg = new ImageData(this.W, this.H);

    this.startRoom = this.rooms[0];
    const dist = this.distanceField(this.startRoom.cx, this.startRoom.cy);
    let far = this.rooms[0], fd = -1;
    for (const r of this.rooms) { const dd = dist[r.cy * this.W + r.cx]; if (dd > fd) { fd = dd; far = r; } }
    this.exitRoom = far;

    this.isTile = new Uint8Array(N);
    this.tileVar = new Uint8Array(N);
    this.decals = new Map();
    let floors = 0;
    for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
      const i = y * this.W + x;
      this.tileVar[i] = rnd(64);
      if (this.g[i]) {
        this.isTile[i] = 1; floors++;
        if (Math.random() < 0.08) this.decals.set(i, theme.decals[rnd(theme.decals.length)]);
      } else if (this.nearFloor(x, y)) this.isTile[i] = 2;
    }
    const braz = [];
    for (const r of this.rooms) {
      if (isTown || r === this.startRoom || Math.random() < 0.4) continue;
      const corners = [[r.x, r.y], [r.x + r.w - 1, r.y], [r.x, r.y + r.h - 1], [r.x + r.w - 1, r.y + r.h - 1]];
      const [bx, by] = corners[rnd(4)];
      if (this.g[by * this.W + bx]) { braz.push(by * this.W + bx); this.decals.delete(by * this.W + bx); }
    }
    this.braziers = braz;
    // barris e caixotes encostados nas paredes
    this.props = [];
    if (!isTown) for (const r of this.rooms) {
      if (r === this.startRoom || Math.random() < 0.45) continue;
      const n = 1 + rnd(3);
      for (let k = 0; k < n; k++) {
        const x = r.x + rnd(r.w), y = r.y;
        const i = y * this.W + x;
        if (!this.g[i] || this.braziers.includes(i) || this.props.some((p) => p.x === x && p.y === y)) continue;
        this.props.push({ kind: pickOf(PROP_KINDS[theme.style]), x, y });
        this.decals.delete(i);
      }
    }
    this.floorCount = floors;
    this.exploredCount = 0;
  }

  nearFloor(x, y) {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < this.W && ny < this.H && this.g[ny * this.W + nx]) return true;
    }
    return false;
  }

  isFloor(x, y) {
    return x >= 0 && y >= 0 && x < this.W && y < this.H && this.g[y * this.W + x] === 1;
  }
  isVisible(x, y) {
    x = Math.round(x); y = Math.round(y);
    return x >= 0 && y >= 0 && x < this.W && y < this.H && this.vis[y * this.W + x] > 0;
  }
  isSeen(x, y) {
    x = Math.round(x); y = Math.round(y);
    return x >= 0 && y >= 0 && x < this.W && y < this.H && this.seen[y * this.W + x] > 0;
  }
  lightAt(x, y) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.W || y >= this.H) return 0;
    return this.light[y * this.W + x];
  }

  los(x0, y0, x1, y1) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    let dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    while (true) {
      if (x0 === x1 && y0 === y1) return true;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
      if (x0 === x1 && y0 === y1) return true;
      if (!this.g[y0 * this.W + x0]) return false;
    }
  }

  // Atualiza o campo de visão (só quando o personagem muda de tile)
  updateFog(px, py, radius, force = false) {
    const tx = Math.round(px), ty = Math.round(py);
    const key = ty * this.W + tx;
    this.radius = radius;
    if (key === this.lastFogTile && !force) return false;
    this.lastFogTile = key;
    for (const i of this.visList) this.vis[i] = 0;
    this.visList = [];
    const R = Math.ceil(radius);
    for (let y = ty - R; y <= ty + R; y++) for (let x = tx - R; x <= tx + R; x++) {
      if (x < 0 || y < 0 || x >= this.W || y >= this.H) continue;
      const d = Math.hypot(x - px, y - py);
      if (d > radius) continue;
      const i = y * this.W + x;
      if (!this.isTile[i]) continue;
      if (!this.los(tx, ty, x, y)) continue;
      const t = this.fullBright ? 0.25 : d / radius;
      this.vis[i] = Math.max(0.3, 1 - 0.7 * t * t);
      if (!this.seen[i]) { this.seen[i] = 1; if (this.g[i]) this.exploredCount++; }
      this.visList.push(i);
    }
    if (force) for (const i of this.visList) this.light[i] = this.vis[i];
    return true;
  }

  exploredPct() { return this.floorCount ? this.exploredCount / this.floorCount : 0; }

  bfs(sx, sy, goal, maxNodes = 5000) {
    const W = this.W, H = this.H;
    sx = Math.round(sx); sy = Math.round(sy);
    const prev = new Int32Array(W * H).fill(-1);
    const start = sy * W + sx;
    prev[start] = start;
    const q = [start];
    let head = 0;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    while (head < q.length && head < maxNodes) {
      const cur = q[head++];
      const cx = cur % W, cy = (cur / W) | 0;
      if (cur !== start && goal(cx, cy)) {
        const path = [];
        let p = cur;
        while (p !== start) { path.push([p % W, (p / W) | 0]); p = prev[p]; }
        return path.reverse();
      }
      for (const [dx, dy] of dirs) {
        const nx = cx + dx, ny = cy + dy;
        if (!this.isFloor(nx, ny)) continue;
        if (dx && dy && (!this.isFloor(cx + dx, cy) || !this.isFloor(cx, cy + dy))) continue;
        const ni = ny * W + nx;
        if (prev[ni] !== -1) continue;
        prev[ni] = cur;
        q.push(ni);
      }
    }
    return null;
  }

  distanceField(sx, sy) {
    const W = this.W;
    const dist = new Int32Array(W * this.H).fill(-1);
    const q = [sy * W + sx];
    dist[q[0]] = 0;
    let h = 0;
    while (h < q.length) {
      const cur = q[h++];
      const cx = cur % W, cy = (cur / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (!this.isFloor(nx, ny)) continue;
        const ni = ny * W + nx;
        if (dist[ni] >= 0) continue;
        dist[ni] = dist[cur] + 1;
        q.push(ni);
      }
    }
    return dist;
  }

  follow(x, y, dt, snap = false) {
    if (snap) { this.camX = x; this.camY = y; return; }
    const k = Math.min(1, dt * 6);
    this.camX += (x - this.camX) * k;
    this.camY += (y - this.camY) * k;
  }

  // origem da tela (canto do tile 0,0), arredondada para manter os pixels nítidos
  origin() {
    const T = this.T;
    return { ox: Math.round(this.canvas.width / 2 - (this.camX + 0.5) * T), oy: Math.round(this.canvas.height / 2 - (this.camY + 0.5) * T) };
  }

  // posição de tela do centro do tile (x,y); h em "meios tiles" acima do chão
  toScreen(x, y, h = 0) {
    const T = this.T;
    const { ox, oy } = this.origin();
    return { x: ox + (x + 0.5) * T, y: oy + (y + 0.5) * T - h * 0.42 * T };
  }

  render(game, dt = 0.016) {
    this.time += dt;
    this.lastDt = dt;
    const ctx = this.ctx, T = this.T, Z = this.zoom;
    const cw = this.canvas.width, ch = this.canvas.height;
    this.shake = Math.max(0, (this.shake || 0) - dt * 3);
    let { ox, oy } = this.origin();
    if (this.shake > 0 && !this.calm) { ox += Math.round(Math.sin(this.time * 61) * this.shake * 5); oy += Math.round(Math.sin(this.time * 47) * this.shake * 4); }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = false;
    if (!this.g) return;
    const x0 = Math.max(0, Math.floor(-ox / T) - 1), x1 = Math.min(this.W - 1, Math.ceil((cw - ox) / T) + 1);
    const y0 = Math.max(0, Math.floor(-oy / T) - 1), y1 = Math.min(this.H - 1, Math.ceil((ch - oy) / T) + 2);
    const tiles = tilesFor(this.theme);
    const W = this.W;

    // luz suave: cada tile caminha até o alvo (visível, explorado ou escuro)
    const k = Math.min(1, dt * 7);
    const L = this.light;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x;
      const target = this.fullBright ? (this.isTile[i] ? 0.95 : 0) : this.vis[i] > 0 ? this.vis[i] : this.seen[i] ? 0.14 : 0;
      L[i] += (target - L[i]) * k;
    }

    // 1) chão + decalques
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x;
      if (this.g[i] !== 1 || !this.seen[i]) continue;
      const sx = ox + x * T, sy = oy + y * T;
      ctx.drawImage(tiles.floor, (x % PATCH) * ART, (y % PATCH) * ART, ART, ART, sx, sy, T, T);
      const dk = this.decals.get(i);
      if (dk) { const d = decalSprite(dk); ctx.drawImage(d.img, sx, sy, d.w * Z, d.h * Z); }
    }
    // sombra das paredes sobre o chão (parede ao norte)
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x;
      if (this.g[i] === 1 && this.seen[i] && y > 0 && !this.g[i - W]) { ctx.fillRect(ox + x * T, oy + y * T, T, 3 * Z); ctx.fillRect(ox + x * T, oy + y * T, T, 7 * Z); }
    }
    // 2) coisas no chão: sombras, poças, corpos, loot, portais
    drawFloorLayer(ctx, this, game, ox, oy, T, Z);

    // 3) escuridão suave sobre o chão (mapa de luz ampliado com suavização)
    const data = this.lightImg.data;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x;
      let l = L[i];
      if (this.g[i] !== 1) {
        // paredes pegam a luz do chão vizinho, para a borda ficar suave
        l = 0;
        if (y + 1 < this.H) l = Math.max(l, L[i + W] * 0.8);
        if (x > 0) l = Math.max(l, L[i - 1] * 0.6);
        if (x + 1 < W) l = Math.max(l, L[i + 1] * 0.6);
        if (y > 0) l = Math.max(l, L[i - W] * 0.6);
      }
      data[i * 4 + 3] = Math.round(255 * (1 - Math.min(1, l)));
    }
    this.lightCanvas.getContext('2d').putImageData(this.lightImg, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.lightCanvas, ox, oy, W * T, this.H * T);
    ctx.imageSmoothingEnabled = false;

    // 4) paredes e entidades, linha por linha (de cima para baixo)
    const Hp = WALL_H * Z;
    const ents = drawEntities(this, game, ox, oy, T, Z);
    let ei = 0;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const i = y * W + x;
        if (this.isTile[i] !== 2 || !this.seen[i]) continue;
        const sx = ox + x * T, sy = oy + y * T;
        const u = (x % PATCH) * ART;
        const lc = Math.max(L[i], 0.14);
        const fl = (j) => j >= 0 && j < this.g.length && this.g[j] === 1;
        ctx.drawImage(tiles.cap, u, (y % PATCH) * ART, ART, ART, sx, sy - Hp, T, T);
        // borda iluminada só onde a parede encontra o chão
        ctx.fillStyle = tiles.rimDark;
        if (fl(i - W)) ctx.fillRect(sx, sy - Hp, T, 2 * Z);
        if (fl(i - 1)) ctx.fillRect(sx, sy - Hp, 2 * Z, T);
        if (fl(i + 1)) ctx.fillRect(sx + T - 2 * Z, sy - Hp, 2 * Z, T);
        if (fl(i + W)) { ctx.fillStyle = tiles.rim; ctx.fillRect(sx, sy - Hp + T - 3 * Z, T, 3 * Z); }
        ctx.fillStyle = `rgba(0,0,0,${1 - lc})`;
        ctx.fillRect(sx, sy - Hp, T, T);
        if (y + 1 < this.H && this.g[i + W] === 1) {
          ctx.drawImage(tiles.face, u, 0, ART, WALL_H, sx, sy + T - Hp, T, Hp);
          const lf = Math.max(L[i + W] * 0.85, 0.12);
          ctx.fillStyle = `rgba(0,0,0,${1 - lf})`;
          ctx.fillRect(sx, sy + T - Hp, T, Hp);
        }
      }
      while (ei < ents.length && ents[ei].row <= y) ents[ei++].draw(ctx);
    }
    while (ei < ents.length) ents[ei++].draw(ctx);

    // 5) brilhos: chamas, magias, portais, raios de loot e a tocha do personagem
    drawGlowLayer(ctx, this, game, ox, oy, T, Z);
  }
}
