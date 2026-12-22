// Mini rasterizador de pixel art: cada sprite é montado com volumes simples (elipses, cápsulas,
// polígonos) iluminados de cima/esquerda e reduzidos a 5 tons por cor. O contorno sai sozinho.
const LX = -0.5, LY = -0.68, LZ = 0.54;

const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const cl = (v) => Math.max(0, Math.min(255, Math.round(v)));
const rampCache = new Map();
// 5 tons: sombras puxam para o azul, luzes para o amarelo
export function ramp(c) {
  let r = rampCache.get(c);
  if (!r) {
    const b = hex(c);
    const t = (f, to, k) => b.map((v, i) => cl(v * f * (1 - k) + to[i] * k));
    r = [t(0.4, [22, 16, 40], 0.3), t(0.64, [26, 20, 46], 0.16), t(0.9, [0, 0, 0], 0), t(1.16, [255, 236, 190], 0.05), t(1.4, [255, 244, 214], 0.2)];
    rampCache.set(c, r);
  }
  return r;
}
const tone = (l) => (l < -0.3 ? 0 : l < 0.12 ? 1 : l < 0.55 ? 2 : l < 0.86 ? 3 : 4);

export class Raster {
  // (ox, oy): origem do modelo em pixels; s: escala da geometria
  constructor(w, h, ox, oy, s = 1) {
    this.w = w; this.h = h; this.ox = ox; this.oy = oy; this.s = s;
    this.rgb = new Uint8ClampedArray(w * h * 3);
    this.id = new Int16Array(w * h);
    this.part = 0;
  }
  X(x) { return this.ox + x * this.s; }
  Y(y) { return this.oy + y * this.s; }
  begin() { this.part++; this.bx0 = this.by0 = 1e9; this.bx1 = this.by1 = -1; }
  set(x, y, c) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = y * this.w + x;
    this.rgb[i * 3] = c[0]; this.rgb[i * 3 + 1] = c[1]; this.rgb[i * 3 + 2] = c[2];
    this.id[i] = this.part;
    if (x < this.bx0) this.bx0 = x; if (x > this.bx1) this.bx1 = x; if (y < this.by0) this.by0 = y; if (y > this.by1) this.by1 = y;
  }
  // sombra de contato: escurece o que está logo abaixo/à direita da peça nova
  end() {
    const { w, h, id, rgb, part } = this;
    for (let y = this.by0; y <= Math.min(h - 1, this.by1 + 1); y++) for (let x = this.bx0; x <= Math.min(w - 1, this.bx1 + 1); x++) {
      const i = y * w + x;
      if (!id[i] || id[i] === part || id[i] < 0) continue;
      if ((x > 0 && id[i - 1] === part) || (y > 0 && id[i - w] === part)) for (let k = 0; k < 3; k++) rgb[i * 3 + k] *= 0.6;
    }
    return this;
  }
  // elipse com volume
  ell(cx, cy, rx, ry, col, rot = 0) {
    this.begin();
    const R = ramp(col), s = this.s;
    cx = this.X(cx); cy = this.Y(cy); rx *= s; ry *= s;
    const m = Math.ceil(Math.max(rx, ry)) + 1, c = Math.cos(rot), n = Math.sin(rot);
    for (let y = Math.floor(cy - m); y <= cy + m; y++) for (let x = Math.floor(cx - m); x <= cx + m; x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
      const u = (dx * c + dy * n) / rx, v = (-dx * n + dy * c) / ry, d = u * u + v * v;
      if (d > 1) continue;
      const nx = u * c - v * n, ny = u * n + v * c;
      this.set(x, y, R[tone(nx * LX + ny * LY + Math.sqrt(1 - d) * LZ)]);
    }
    return this.end();
  }
  // cápsula de (x0,y0) a (x1,y1) com raio variando de r0 a r1
  cap(x0, y0, x1, y1, r0, r1, col) {
    this.begin();
    const R = ramp(col), s = this.s;
    x0 = this.X(x0); y0 = this.Y(y0); x1 = this.X(x1); y1 = this.Y(y1); r0 = Math.max(0.55, r0 * s); r1 = Math.max(0.55, r1 * s);
    const m = Math.max(r0, r1) + 1, vx = x1 - x0, vy = y1 - y0, L = vx * vx + vy * vy || 1e-6;
    for (let y = Math.floor(Math.min(y0, y1) - m); y <= Math.max(y0, y1) + m; y++) for (let x = Math.floor(Math.min(x0, x1) - m); x <= Math.max(x0, x1) + m; x++) {
      const px = x + 0.5, py = y + 0.5;
      const t = Math.max(0, Math.min(1, ((px - x0) * vx + (py - y0) * vy) / L));
      const r = r0 + (r1 - r0) * t;
      const nx = (px - x0 - vx * t) / r, ny = (py - y0 - vy * t) / r, d = nx * nx + ny * ny;
      if (d > 1) continue;
      this.set(x, y, R[tone(nx * LX + ny * LY + Math.sqrt(1 - d) * LZ)]);
    }
    return this.end();
  }
  // polígono; claro à esquerda e escuro à direita (tecido), com dobras opcionais
  poly(pts, col, folds = 0) {
    this.begin();
    const R = ramp(col), P = pts.map(([x, y]) => [this.X(x), this.Y(y)]);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys)), minX = Math.min(...xs), maxX = Math.max(...xs);
    for (let y = y0; y < y1; y++) {
      const cr = [];
      for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length], yy = y + 0.5;
        if ((a[1] <= yy) !== (b[1] <= yy)) cr.push(a[0] + ((yy - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
      }
      cr.sort((a, b) => a - b);
      for (let k = 0; k + 1 < cr.length; k += 2) for (let x = Math.round(cr[k]); x < Math.round(cr[k + 1]); x++) {
        const u = (x + 0.5 - cr[k]) / Math.max(1, cr[k + 1] - cr[k]);
        let l = 0.8 - u * 1.05;
        if (folds) l += Math.sin(((x - minX) / Math.max(1, maxX - minX)) * Math.PI * 2 * folds + 0.6) * 0.32;
        this.set(x, y, R[tone(l)]);
      }
    }
    return this.end();
  }
  // ponto de cor pura (olhos, brilhos, detalhes)
  px(x, y, col, w = 1, h = 1) {
    this.begin();
    const c = hex(col), s = Math.max(1, Math.round(this.s));
    const X = Math.floor(this.X(x)), Y = Math.floor(this.Y(y));
    for (let j = 0; j < h * s; j++) for (let i = 0; i < w * s; i++) this.set(X + i, Y + j, c);
    return this;
  }
  // linha fina
  line(x0, y0, x1, y1, col) {
    this.begin();
    const c = hex(col);
    x0 = this.X(x0); y0 = this.Y(y0); x1 = this.X(x1); y1 = this.Y(y1);
    const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1;
    for (let i = 0; i <= n; i++) this.set(Math.floor(x0 + ((x1 - x0) * i) / n), Math.floor(y0 + ((y1 - y0) * i) / n), c);
    return this;
  }
  // grava no canvas em (dx, dy), com contorno
  blit(ctx, dx, dy, { outline = '#0b0809', alpha = 255 } = {}) {
    const { w, h, id, rgb } = this;
    const img = new ImageData(w, h), D = img.data, o = outline && hex(outline);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (id[i]) { D[i * 4] = rgb[i * 3]; D[i * 4 + 1] = rgb[i * 3 + 1]; D[i * 4 + 2] = rgb[i * 3 + 2]; D[i * 4 + 3] = alpha; } else if (o && ((x && id[i - 1]) || (x + 1 < w && id[i + 1]) || (y && id[i - w]) || (y + 1 < h && id[i + w]))) {
        D[i * 4] = o[0]; D[i * 4 + 1] = o[1]; D[i * 4 + 2] = o[2]; D[i * 4 + 3] = Math.min(255, alpha + 30);
      }
    }
    ctx.putImageData(img, dx, dy);
  }
}
