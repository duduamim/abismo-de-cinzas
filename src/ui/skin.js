// Aplica texturas/interface ao HUD. Cada peça recorta o PNG, amplia 2x sem suavizar e vira variável de CSS.
// A classe tx-<peça> no <html> liga as regras no fim de style.css; sem o PNG, vale o visual em CSS puro.
import { tex } from '../gfx/textures.js';

const root = document.documentElement;
export function crop(name, x, y, w, h, k = 1, hollow) {
  const im = tex('interface/' + name);
  if (!im) return null;
  const c = document.createElement('canvas');
  c.width = w * k; c.height = h * k;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(im, x, y, w, h, 0, 0, w * k, h * k);
  if (hollow) { g.fillStyle = '#0f0c0b'; g.fillRect(...hollow.map((v) => v * k)); }
  return c;
}
const PIECES = {
  moldura: { frame: [0, 0, 24, 24, 2] },
  botoes: { 'bt-n': [0, 0, 48, 24, 2], 'bt-h': [48, 0, 48, 24, 2], 'bt-p': [96, 0, 48, 24, 2], 'bt-a': [144, 0, 48, 24, 2] },
  espacos: Object.fromEntries(['normal', 'magic', 'rare', 'unique', 'gem', 'blocked'].map((n, i) => ['sl-' + n, [i * 36, 0, 36, 36, 2]])),
  barras: {
    'br-frame': [0, 0, 128, 16, 2, [3, 3, 122, 10]], 'br-life': [8, 3, 112, 10, 2], 'br-mana': [8, 19, 112, 10, 2], 'br-es': [8, 35, 112, 10, 2],
    'xp-rope': [16, 53, 64, 7, 2], 'xp-fire': [109, 50, 15, 11, 2],
  },
  moedas: { gold: [0, 0, 16, 16], gem: [16, 0, 16, 16], gem2: [16, 0, 16, 16, 2] },
  cursores: { 'cur-point': [0, 0, 24, 24], 'cur-grab': [24, 0, 24, 24], 'cur-orb': [48, 0, 24, 24] },
};
const HOT = { 'cur-point': '2 2, default', 'cur-grab': '10 4, pointer', 'cur-orb': '11 6, pointer' };

export function applySkin() {
  for (const [name, vars] of Object.entries(PIECES)) {
    if (!tex('interface/' + name)) continue;
    for (const [v, args] of Object.entries(vars)) root.style.setProperty('--' + v, `url(${crop(name, ...args).toDataURL()}) ${HOT[v] || ''}`);
    root.classList.add('tx-' + name);
  }
}

// Ícone do menu (16 x 16) a partir da folha, na ordem do HUD
export function menuIcon(i) {
  const c = crop('menu', i * 16, 0, 16, 16);
  if (c) c.className = 'pix';
  return c;
}
