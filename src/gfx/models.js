// Modelos originais das criaturas e objetos, montados com o Raster.
// Origem (0,0) = pés no chão; y negativo sobe. Olham para a direita (o desenho espelha para a esquerda).
// Pose P: { ph: fase da caminhada 0..1 ou null, at: ataque 0..1 ou null, br: respiração -1..1, back: de costas }
const PI = Math.PI;
const bone = '#cfc4a4', dark = '#141014';

function gait(P) {
  if (P.ph == null) return { sw: 0, l: 0, r: 0, bob: P.br * 0.5 };
  const a = P.ph * PI * 2;
  return { sw: Math.sin(a), l: Math.max(0, Math.cos(a)) * 2.4, r: Math.max(0, -Math.cos(a)) * 2.4, bob: -Math.abs(Math.sin(a)) * 1.2 };
}
// Ângulo do braço da arma: prepara para trás e golpeia
export function swing(P, idle = -1.15) {
  if (P.at == null) return idle;
  const t = P.at;
  return t < 0.35 ? idle - (t / 0.35) * 1.2 : t < 0.65 ? idle - 1.2 + ((t - 0.35) / 0.3) * 3.1 : idle + 1.9 - ((t - 0.65) / 0.35) * 1.9;
}
function legs(r, g, o) {
  const w = o.hip || 2.8, top = o.top || -12, rad = o.rad || 2.1;
  const leg = (sx, sw, up) => {
    const fx = sx + sw * 3.4, kx = sx + sw * 1.4 + 0.5;
    r.cap(sx, top + g.bob, kx, top / 2 - up * 0.6, rad, rad * 0.85, o.leg);
    r.cap(kx, top / 2 - up * 0.6, fx, -2.2 - up, rad * 0.85, rad * 0.75, o.shin || o.leg);
    r.ell(fx + 0.9, -1.3 - up, rad * 1.25, 1.5, o.boot || o.leg);
  };
  leg(-w, -g.sw, g.l);
  leg(w, g.sw, g.r);
}

// ---------- Armas ----------
export function weapon(r, kind, x, y, a, col = '#b8bcc8', P = {}) {
  const c = Math.cos(a), s = Math.sin(a);
  const at = (d, o = 0) => [x + c * d - s * o, y + s * d + c * o];
  const cap = (d0, o0, d1, o1, r0, r1, cl) => r.cap(...at(d0, o0), ...at(d1, o1), r0, r1, cl);
  if (kind === 'sword') { cap(-3, 0, 1, 0, 0.8, 0.8, '#5a3a20'); cap(3, 0, 17, 0, 1.7, 0.7, col); r.line(...at(4), ...at(14), '#f4f8ff'); cap(2, -3, 2, 3, 0.9, 0.9, '#c8983a'); }
  if (kind === 'axe') { cap(-6, 0, 16, 0, 0.9, 0.9, '#6a4526'); r.ell(...at(12, 3.6), 3.6, 5, col, a); r.ell(...at(12, -2.6), 2.2, 3.2, col, a); }
  if (kind === 'mace') { cap(-3, 0, 11, 0, 0.9, 0.9, '#5a3a20'); r.ell(...at(13), 3.8, 3.8, col); for (const [d, o] of [[17, 0], [13, 4], [13, -4], [15.6, 3], [15.6, -3]]) r.px(...at(d, o), '#e8ecf4'); }
  if (kind === 'staff') { cap(-12, 0, 13, 0, 0.9, 0.8, '#5a3c26'); cap(12, -2.4, 16, -3, 0.7, 0.6, col); cap(12, 2.4, 16, 3, 0.7, 0.6, col); cap(11, 0, 13, 0, 1.6, 1.8, col); r.ell(...at(15.6), 2.2, 2.2, '#ff8a3c'); r.px(...at(15.6), '#fff0c0'); }
  if (kind === 'wand') { cap(-2, 0, 8, 0, 1, 0.6, col); r.ell(...at(9.5), 1.7, 1.7, '#9cc4ff'); r.px(...at(9.5), '#ffffff'); }
  if (kind === 'bow') {
    let p = null;
    for (let i = -6; i <= 6; i++) { const t = i / 6, q = at(4.5 - t * t * 5.5, t * 11); if (p) r.cap(...p, ...q, 1, 1, col); p = q; }
    const pull = P.at != null && P.at < 0.5 ? -5 * P.at * 2 : -1;
    r.line(...at(-1, -11), ...at(pull, 0), '#e8e0c8'); r.line(...at(pull, 0), ...at(-1, 11), '#e8e0c8');
    if (P.at != null && P.at < 0.5) { r.line(...at(pull, 0), ...at(9, 0), '#d8b880'); r.px(...at(9, 0), '#f0f4ff'); }
  }
}

// ---------- Personagem: aparência vem do equipamento ----------
export function playerModel(L) {
  return (r, P) => {
    const g = gait(P), b = g.bob, ranged = L.weapon === 'bow';
    const a = ranged ? 0 : swing(P, L.weapon === 'staff' ? -1.45 : -1.15);
    const skin = L.skin || '#d8a078', hair = L.hair || '#4a3020', cape = L.cape || '#8a2420';
    const capeSway = g.sw * 1.6 + (P.ph != null ? -2 : 0);
    const drawCape = () => r.poly([[-4.5, -22 + b], [4, -22 + b], [5.5, -8 + b], [4 + capeSway * 0.4, -3], [-8 + capeSway, -2.5], [-6.5, -12 + b]], cape, 1.6);
    if (!P.back) drawCape();
    legs(r, g, { leg: L.kind === 'robe' ? L.body : '#4a3c34', shin: L.boots, boot: L.boots });
    const hand = ranged ? [8.5, -16 + b] : [5 + Math.cos(a + 0.5) * 7.4, -19.5 + b + Math.sin(a + 0.5) * 7.4 + 3];
    const armR = () => {
      if (L.weapon) weapon(r, L.weapon, hand[0], hand[1], a, L.weaponCol, P);
      r.cap(5, -20 + b, (5 + hand[0]) / 2 + 0.8, (-20 + b + hand[1]) / 2 + 1, 2.2, 1.8, L.body);
      r.cap((5 + hand[0]) / 2 + 0.8, (-20 + b + hand[1]) / 2 + 1, hand[0], hand[1], 1.7, 1.6, L.gloves || skin);
    };
    const armL = () => {
      const lx = ranged && P.at != null && P.at < 0.5 ? 1 - P.at * 8 : -6.8 - g.sw * 1.8, ly = ranged && P.at != null ? -17 + b : -12.5 + b;
      r.cap(-4.8, -20 + b, -6.6, -16 + b, 2.2, 1.8, L.body);
      r.cap(-6.6, -16 + b, lx, ly, 1.7, 1.6, L.gloves || skin);
      if (L.off === 'shield') { r.ell(lx - 0.5, ly - 0.5, 4.6, 6, L.offCol); r.ell(lx - 0.5, ly - 0.5, 1.6, 2, '#d0d4dc'); }
      if (L.off === 'focus') { r.ell(lx - 0.5, ly - 3, 2.6, 2.6, L.offCol); r.px(lx - 1, ly - 4, '#ffffff'); }
    };
    if (P.back) { armR(); armL(); }
    // tronco
    if (L.kind === 'robe') r.poly([[-4.8, -18 + b], [4.8, -18 + b], [6.2, -4], [-6.2, -4]], L.body, 1.5);
    r.ell(0, -17.5 + b, 5.3, 6.2, L.body);
    if (!P.back) {
      if (L.kind === 'plate') { r.ell(0.4, -19.5 + b, 3.8, 3, L.body); r.line(0.4, -20 + b, 0.4, -14 + b, '#2a2420'); }
      if (L.kind === 'vest') { r.line(-3.5, -22 + b, 3.5, -14 + b, '#2e2018'); }
      r.cap(-4.4, -12 + b, 4.4, -12 + b, 1.1, 1.1, '#4a2e1a'); r.px(0, -12.6 + b, '#e8c050', 2, 1);
    }
    if (!P.back) { armL(); }
    // cabeça
    const hx = 0.5, hy = -27 + b;
    r.cap(0, -22 + b, hx, -24 + b, 1.8, 1.8, skin);
    if (L.head === 'hood') {
      r.ell(hx - 0.6, hy - 0.4, 5, 5.2, L.helm);
      if (!P.back) { r.ell(hx + 1, hy + 0.6, 3.1, 3.4, '#2a1c18'); r.ell(hx + 1.2, hy + 1.4, 2.5, 2.4, skin); r.px(hx + 0.4, hy + 0.4, dark); r.px(hx + 2.8, hy + 0.4, dark); }
    } else if (L.head === 'helm') {
      r.ell(hx, hy, 4.6, 5, L.helm);
      if (!P.back) { r.cap(hx - 1.2, hy + 0.3, hx + 4, hy + 0.3, 0.8, 0.8, '#1a1412'); r.line(hx + 1.6, hy + 0.5, hx + 1.6, hy + 4, '#1a1412'); r.px(hx + 0.2, hy, '#ffd890'); r.px(hx + 2.8, hy, '#ffd890'); }
      r.cap(hx - 3.5, hy - 4, hx + 1, hy - 5.6, 0.9, 1.2, cape);
    } else {
      r.ell(hx, hy, 4.2, 4.5, skin);
      r.ell(hx - 0.8, hy - 1.8, 4.5, 3.4, hair);
      if (P.back) r.ell(hx - 0.2, hy, 4.3, 4.4, hair);
      else { r.ell(hx + 1.2, hy + 1, 2.9, 2.8, skin); r.px(hx + 0.4, hy + 0.2, dark); r.px(hx + 3, hy + 0.2, dark); r.line(hx + 0.4, hy + 3.4, hx + 2.6, hy + 3.4, '#6a4030'); }
      if (L.head === 'circlet') { r.cap(hx - 3.6, hy - 1.8, hx + 3.8, hy - 1.8, 0.8, 0.8, L.helm); if (!P.back) r.px(hx + 1.6, hy - 2.4, '#ff6a5a'); }
    }
    if (P.back) drawCape();
    // ombreiras e braço da arma por cima
    if (L.kind === 'plate') { r.ell(-5.2, -21.2 + b, 3, 2.5, L.body); }
    if (!P.back) { armR(); }
    if (L.kind === 'plate') r.ell(5.4, -21.2 + b, 3, 2.5, L.body);
  };
}

// ---------- Criaturas ----------
const crown = (r, x, y, c = '#e8b840') => { r.cap(x - 3.6, y, x + 3.6, y, 1, 1, c); for (const k of [-3.4, 0, 3.4]) { r.cap(x + k, y, x + k, y - 3.6, 0.9, 0.5, c); } r.px(x, y - 0.5, '#ff5040'); };

export const MODELS = {
  skeleton(r, P, o) {
    const g = gait(P), b = g.bob, a = swing(P), c = o.boss ? '#d8c890' : bone;
    if (o.boss) r.poly([[-6, -22 + b], [5, -22 + b], [8, -3], [-10 + g.sw * 2, -2]], '#4a1a5a', 2);
    legs(r, g, { leg: c, rad: 1.15, hip: 2.4, boot: c });
    r.ell(0, -11.6 + b, 3.4, 1.9, c);
    r.cap(0, -12 + b, 0, -22 + b, 1, 1, c);
    r.ell(0, -18.6 + b, 4.4, 4.2, '#3a3028');
    for (let i = 0; i < 3; i++) r.cap(-4 + i * 0.4, -21 + i * 2.3 + b, 4 - i * 0.4, -21 + i * 2.3 + b, 0.75, 0.75, c);
    if (!P.back) r.cap(0, -21.5 + b, 0, -15.5 + b, 0.7, 0.7, c);
    r.cap(-4.6, -21.5 + b, -6.4, -16.6 + b, 1.1, 1, c); r.cap(-6.4, -16.6 + b, -6.6 - g.sw * 2, -11.8 + b, 1, 0.9, c);
    if (o.boss) { r.ell(-7, -14 + b, 4.6, 6.2, '#6a5a8a'); r.ell(-7, -14 + b, 1.6, 2, '#e8c050'); }
    r.ell(0.6, -27.4 + b, 4.4, 4.3, c); r.ell(1, -24 + b, 2.7, 1.9, c);
    if (!P.back) { r.ell(-0.6, -27 + b, 1.4, 1.5, dark); r.ell(3, -27 + b, 1.3, 1.5, dark); r.px(-0.8, -27.4 + b, o.boss ? '#c070ff' : '#ff4830'); r.px(2.8, -27.4 + b, o.boss ? '#c070ff' : '#ff4830'); r.px(1.2, -25 + b, dark); for (const k of [-0.6, 1, 2.6]) r.px(k, -23.6 + b, dark); }
    if (o.boss) crown(r, 0.6, -31.5 + b);
    const h = [4.8 + Math.cos(a + 0.5) * 7, -17 + b + Math.sin(a + 0.5) * 7];
    weapon(r, 'sword', h[0], h[1], a, o.boss ? '#b89ae0' : '#9a8468', P);
    r.cap(4.6, -21.5 + b, (4.6 + h[0]) / 2 + 1, (-21.5 + b + h[1]) / 2 + 1, 1.1, 1, c); r.cap((4.6 + h[0]) / 2 + 1, (-21.5 + b + h[1]) / 2 + 1, h[0], h[1], 1, 1, c);
  },
  ghoul(r, P) {
    const g = gait(P), b = g.bob, s = '#74895a', d = '#5a6c48', at = P.at == null ? 0 : Math.sin(P.at * PI);
    legs(r, g, { leg: d, top: -10, rad: 2, hip: 3, boot: d });
    r.cap(-6, -17 + b, -8.5 - g.sw * 2, -9 + b, 1.9, 1.4, d); r.cap(-8.5 - g.sw * 2, -9 + b, -6 + at * 9 - g.sw * 2, -3.5 + b - at * 8, 1.4, 1.2, d);
    r.ell(-0.5, -14 + b, 5.6, 5.6, s, 0.35); r.ell(-2.4, -17.4 + b, 5, 3.6, s, 0.4);
    for (let i = 0; i < 3; i++) r.px(-5 + i * 2.4, -20.5 + b + i * 0.4, '#d8d0a8');
    r.poly([[-5, -9.5 + b], [5, -10 + b], [3.6, -5], [0.6, -7], [-3, -4.4]], '#5a4030', 1);
    const hx = 4 + at * 2, hy = -19.5 + b;
    r.ell(hx, hy, 4.2, 3.9, s);
    if (!P.back) { r.ell(hx + 1.6, hy + 2, 2.8, 1.7 + at, '#4a1418'); for (const k of [0, 1.6, 3.2]) r.px(hx + k, hy + 1, '#f0e8c8'); r.px(hx + 0.2, hy - 1.2, '#ffd84a'); r.px(hx + 2.8, hy - 1.2, '#ffd84a'); }
    r.cap(hx - 3, hy - 1.6, hx - 5.4, hy - 4.6, 1.2, 0.5, s);
    const hr = [9 + g.sw * 2 + at * 4, -5 + b - at * 9];
    r.cap(4, -16.5 + b, 8 + at * 2, -11 + b - at * 3, 2, 1.5, s); r.cap(8 + at * 2, -11 + b - at * 3, hr[0], hr[1], 1.5, 1.3, s);
    for (const k of [-1.4, 0, 1.4]) r.cap(hr[0] + k * 0.4, hr[1] + 0.8, hr[0] + k + 0.8, hr[1] + 3.4, 0.6, 0.5, '#e8dcb8');
  },
  brute(r, P, o) {
    const g = gait(P), b = g.bob, at = P.at == null ? 0 : P.at < 0.45 ? -P.at / 0.45 : 1 - (P.at - 0.45) / 0.55;
    const f = o.boss ? '#4a3a6a' : '#9a5e48', d = o.boss ? '#362a52' : '#7a4838', glow = o.boss ? '#d080ff' : '#ff4a30';
    legs(r, g, { leg: d, rad: 3.2, hip: 4.2, top: -11, boot: '#3a2a24' });
    const arm = (sx, dir, up) => {
      const ex = sx + dir * 5, ey = -16 + b - Math.max(0, -up) * 9, hx = sx + dir * (5.5 - up * 1.5), hy = -8 + b - Math.max(0, -up) * 18 + Math.max(0, up) * 2;
      r.cap(sx, -22 + b, ex, ey, 3.8, 3.1, f); r.cap(ex, ey, hx, hy, 3.1, 3.4, f); r.ell(hx, hy + 1, 3.6, 3.3, f);
      r.cap(ex + dir * 0.4, ey + 2, ex + dir * 0.4, ey + 4, 3.4, 3.4, '#4a4048');
    };
    if (P.back) { arm(-8, -1, at); arm(8, 1, at); }
    r.ell(0, -14 + b, 7, 6, d); r.ell(0, -20.5 + b, 9.6, 7.6, f);
    r.poly([[-6.5, -11 + b], [6.5, -11 + b], [5, -4], [1, -6.5], [-2, -4], [-5.5, -6]], '#4a3420', 1.5);
    r.cap(-6.6, -11.4 + b, 6.6, -11.4 + b, 1.2, 1.2, '#2e2018');
    if (!P.back) { r.ell(1.6, -11.4 + b, 1.8, 1.8, bone); r.px(1, -11.8 + b, dark); r.px(2.2, -11.8 + b, dark); r.line(-4, -23 + b, -1, -18 + b, '#5a2a24'); r.line(-2.4, -23.6 + b, 0.4, -19 + b, '#5a2a24'); if (o.boss) { r.line(0, -25 + b, 2, -21 + b, glow); r.line(2, -21 + b, -1, -17 + b, glow); r.line(2, -21 + b, 5, -18 + b, glow); } }
    const hx = 2, hy = -28.5 + b;
    r.ell(hx, hy, 4.4, 4.2, f);
    for (const k of [-1, 1]) { r.cap(hx + k * 3.6, hy - 2, hx + k * 7.4, hy - 4, 1.6, 1.2, bone); r.cap(hx + k * 7.4, hy - 4, hx + k * 7.8, hy - 8.4, 1.2, 0.5, bone); }
    if (!P.back) { r.cap(hx - 2.4, hy - 1.4, hx + 3.6, hy - 1.4, 0.9, 0.9, d); r.px(hx - 0.8, hy - 0.4, glow); r.px(hx + 2.4, hy - 0.4, glow); r.cap(hx - 1, hy + 2.4, hx + 3, hy + 2.4, 0.8, 0.8, '#2a1410'); r.px(hx - 0.8, hy + 1.4, bone); r.px(hx + 2.8, hy + 1.4, bone); arm(-8, -1, at); arm(8.4, 1, at); }
  },
  cultist(r, P, o) {
    const g = gait(P), b = g.bob, c = o.boss ? '#e0d0b8' : '#8a2a26', d = o.boss ? '#8a2030' : '#5a1a1c', at = P.at == null ? 0 : Math.sin(P.at * PI);
    const sw = g.sw * 1.2;
    r.ell(-2 - g.sw * 2, -1.2, 2, 1.3, '#2a1a16'); r.ell(2.6 + g.sw * 2, -1.2, 2, 1.3, '#2a1a16');
    r.poly([[-4.2, -21 + b], [4.4, -21 + b], [7.4 + sw, -1.6], [2, -2.4], [-1, -1.4], [-7.4 + sw, -2]], c, 2.2);
    r.ell(0, -18.5 + b, 5, 5, c);
    if (!P.back) { r.poly([[-1.2, -21 + b], [2.6, -21 + b], [2.8, -3], [-1, -3]], d, 0); r.px(0.6, -17 + b, '#ffb040'); r.px(0.6, -14 + b, '#ffb040'); r.px(0.6, -11 + b, '#ffb040'); }
    r.cap(-4.6, -20 + b, -5.4 - at * 2, -13 + b - at * 7, 2.2, 2.4, c); r.ell(-5.4 - at * 2, -12 + b - at * 8, 1.4, 1.4, '#c89878');
    r.ell(0.4, -26.5 + b, 5, 5.2, c); r.cap(-1, -30.5 + b, -2.6, -32.4 + b, 1.8, 0.6, c);
    if (!P.back) { r.ell(1.6, -25.8 + b, 3.3, 3.6, '#120a0c'); r.px(0.2, -26.4 + b, '#ffb040'); r.px(3, -26.4 + b, '#ffb040'); }
    if (o.boss) { r.poly([[-4, -30 + b], [5, -30 + b], [3.4, -36 + b], [0.5, -40 + b], [-2.4, -36 + b]], c, 0.6); r.cap(0.5, -37 + b, 0.5, -31 + b, 0.7, 0.7, '#e8b840'); r.cap(-1.6, -34.6 + b, 2.6, -34.6 + b, 0.7, 0.7, '#e8b840'); }
    const hx = 7 + at * 2, hy = -15 + b - at * 3;
    weapon(r, 'staff', hx, hy, -PI / 2 + at * 0.5, '#ff8030', P);
    r.cap(4.6, -20 + b, hx, hy, 2.2, 2.4, c); r.ell(hx + 0.4, hy + 0.6, 1.4, 1.4, '#c89878');
  },
  wraith(r, P, o) {
    const t = (P.ph ?? 0) * PI * 2, b = P.br * 1.2 - 2, c = o.boss ? '#a8d0f0' : '#6a9cc4', at = P.at == null ? 0 : Math.sin(P.at * PI);
    const w = (k) => Math.sin(t + k + P.br * 2) * 1.6;
    r.poly([[-5, -20 + b], [5, -20 + b], [6.5, -10 + b], [5 + w(0), -3 + b], [3, -7 + b], [1 + w(1), -1 + b], [-1.6, -6 + b], [-4 + w(2), -1.5 + b], [-5, -7 + b], [-8 + w(3), -4 + b], [-6.5, -12 + b]], c, 2.4);
    r.ell(0, -19 + b, 5.2, 5, c);
    r.cap(-4.6, -20 + b, -8.6, -15 + b - at * 4, 2.2, 1.6, c); for (const k of [-1, 0.4, 1.8]) r.cap(-8.6, -15 + b - at * 4, -10 + k, -11 + b - at * 5, 0.7, 0.5, '#d8f0ff');
    r.ell(0.6, -26.5 + b, 4.9, 5.2, c); r.cap(-2, -29.5 + b, -5, -31 + b, 2, 0.6, c);
    if (!P.back) { r.ell(1.6, -26 + b, 3.2, 3.8, '#0c1a2a'); r.px(0, -27 + b, '#e8ffff', 1, 2); r.px(3, -27 + b, '#e8ffff', 1, 2); r.ell(1.8, -23.4 + b, 1, 1.2 + at, '#04080e'); }
    if (o.boss) for (const k of [-3.6, -1.2, 1.2, 3.6]) r.cap(0.6 + k, -31 + b, 0.6 + k * 1.5, -37 + b + Math.abs(k), 1, 0.5, '#e0f6ff');
    r.cap(4.6, -20 + b, 9 + at * 2, -16 + b - at * 5, 2.2, 1.6, c); for (const k of [-1, 0.6, 2.2]) r.cap(9 + at * 2, -16 + b - at * 5, 10 + k + at * 2, -12 + b - at * 5, 0.7, 0.5, '#d8f0ff');
  },
  spider(r, P, o) {
    const t = (P.ph ?? 0) * PI * 2, b = (P.ph == null ? P.br * 0.5 : 0) - 8, at = P.at == null ? 0 : Math.sin(P.at * PI), c = o.boss ? '#5a7a3a' : '#5a3a78', d = o.boss ? '#3e5628' : '#402a58', e = o.boss ? '#ffe04a' : '#ff5ad0';
    const leg = (i, side) => {
      const k = (i - 1.5) * 4.4, l = Math.sin(t + i * PI + (side > 0 ? PI / 2 : 0)) * 1.8 * (P.ph == null ? 0 : 1), y = side > 0 ? 1.4 : -1.4;
      r.cap(k * 0.4, b + y, k * 1.5 + Math.sign(k) * 3, b - 6.5 + y, 1.2, 1, d); r.cap(k * 1.5 + Math.sign(k) * 3, b - 6.5 + y, k * 2 + Math.sign(k) * 4 + l, -1 + y - Math.max(0, l) * 0.8, 1, 0.55, d);
    };
    for (let i = 0; i < 4; i++) leg(i, -1);
    r.ell(-6, b - 3, 7, 6, c); r.ell(-6, b - 5, 3, 1.6, o.boss ? '#a8c050' : '#a060d0'); r.px(-9, b - 1, e); r.px(-5, b, e);
    r.ell(3 + at * 2, b, 4.6, 3.9, c);
    if (!P.back) { for (const [x, y] of [[3.4, -1.6], [5.6, -1.4], [4.4, -3], [6.4, 0.2]]) r.px(x + at * 2, b + y, e); r.cap(5.4 + at * 2, b + 2, 7 + at * 3, b + 5, 0.9, 0.5, '#e8dcc0'); r.cap(3.4 + at * 2, b + 2.4, 4.6 + at * 3, b + 5.4, 0.9, 0.5, '#e8dcc0'); }
    for (let i = 0; i < 4; i++) leg(i, 1);
    if (o.boss) crown(r, 3, b - 4.4);
  },
  sentinel(r, P, o) {
    const b = P.br * 1.2 - 3 + (P.ph != null ? Math.sin(P.ph * PI * 2) : 0), at = P.at == null ? 0 : Math.sin(P.at * PI), m = '#7a8094', y = '#ffe868';
    for (const [x, h] of [[-3, 0], [3, 1.4]]) { r.cap(x, -9 + b + h, x * 0.7, -3 + b + h, 2.4, 0.9, m); r.px(x, -8 + b + h, y); }
    r.ell(0, -11.5 + b, 2.2, 2.2, y);
    r.ell(0, -18.5 + b, 6.4, 6, m); r.ell(0.8, -19 + b, 2.6, 2.6, '#fff4b0'); r.ell(0.8, -19 + b, 1.4, 1.4, '#ffffff');
    r.line(-4, -16 + b, -1.6, -18 + b, y); r.line(3, -20.6 + b, 5, -22 + b, y);
    const p = (x, k) => { r.ell(x, -23 + b, 3.8, 3, m); r.cap(x + k * 2.4, -17 + b - at * 5, x + k * 3.4 + at * 2, -11 + b - at * 8, 2, 2.4, m); r.px(x + k * 3 + at * 2, -9 + b - at * 8, y); };
    p(-7, -1);
    r.ell(0.6, -28.5 + b, 4, 4.6, m); r.cap(0.6, -32 + b, -1.6, -36.5 + b, 1.4, 0.5, y);
    if (!P.back) { r.cap(-1, -28.4 + b, 4, -28.4 + b, 1, 1, '#14141c'); r.px(0.2, -28.8 + b, y); r.px(3, -28.8 + b, y); }
    p(7.4, 1);
  },
  vendor(r, P) {
    const b = P.br * 0.5, s = '#c98f6a', h = '#6a3020';
    r.poly([[-5, -14 + b], [5, -14 + b], [7.4, -1], [-7.4, -1]], '#3a5a86', 2.4);
    r.ell(0, -17.5 + b, 5, 5.6, '#c8b490');
    r.poly([[-3, -16 + b], [4, -16 + b], [4.6, -4], [-3.4, -4]], '#8a5a34', 1);
    r.cap(-4.6, -20 + b, -6, -13 + b, 2, 1.7, '#c8b490'); r.cap(-6, -13 + b, -1.4, -11.6 + b, 1.6, 1.4, s);
    r.cap(4.8, -20 + b, 6.4, -13 + b, 2, 1.7, '#c8b490'); r.cap(6.4, -13 + b, 2.6, -11.6 + b, 1.6, 1.4, s);
    r.ell(0.8, -11.4 + b, 2.6, 2.4, '#a8844a'); r.px(0.6, -13.4 + b, '#ffd860');
    r.ell(-0.6, -26 + b, 5, 5.2, h); r.cap(-4, -25 + b, -5.4, -16 + b, 2, 1.2, h);
    r.ell(1, -25.6 + b, 3.6, 3.8, s); r.cap(-2.4, -28.6 + b, 4, -29 + b, 1.3, 1, h);
    r.px(0.4, -26 + b, dark); r.px(3, -26 + b, dark); r.line(1, -23.2 + b, 2.6, -23.2 + b, '#8a4030');
  },
};

// ---------- Objetos (origem = meio da base) ----------
export const PROPS = {
  chest(r) { r.poly([[-10, -9], [10, -9], [10, 0], [-10, 0]], '#7a5028'); r.cap(-8, -11, 8, -11, 4.4, 4.4, '#8f6032'); for (const x of [-7.5, 7.5]) r.cap(x, -14, x, -1, 1, 1, '#c8983a'); r.cap(-10, -8.6, 10, -8.6, 1, 1, '#c8983a'); r.ell(0, -7.6, 2.4, 2.8, '#e8c050'); r.px(0, -7.6, dark, 1, 2); },
  crate(r) { r.poly([[-8, -14], [8, -14], [8, 0], [-8, 0]], '#8a6234'); for (const y of [-13.4, -0.8]) r.cap(-7.4, y, 7.4, y, 1.2, 1.2, '#a87a44'); for (const x of [-7.2, 7.2]) r.cap(x, -13, x, -1, 1.2, 1.2, '#a87a44'); r.cap(-6, -12, 6, -2, 1, 1, '#a87a44'); },
  barrel(r) { r.ell(0, -7.5, 7, 7.8, '#8a5a2c'); r.poly([[-6.4, -13], [6.4, -13], [6.4, -1.6], [-6.4, -1.6]], '#8a5a2c', 2.5); r.cap(-6.4, -11, 6.4, -11, 1, 1, '#8a909c'); r.cap(-6.4, -4, 6.4, -4, 1, 1, '#8a909c'); r.ell(0, -13.4, 6, 2.2, '#6a4422'); },
  brazier(r) { r.cap(-4, -1, 0, -8, 1, 1, '#4a444a'); r.cap(4, -1, 0, -8, 1, 1, '#4a444a'); r.ell(0, -10.5, 7, 3.6, '#5e5660'); r.ell(0, -12, 6, 2, '#d05818'); for (const [x, y] of [[-3, -12.6], [1, -13], [3, -12]]) r.px(x, y, '#ffc860', 2, 1); },
  tent(r) { r.poly([[-19, 0], [-2, -30], [3, -30], [19, 0]], '#a08050', 3.2); r.poly([[-6, 0], [0, -20], [7, 0]], '#1c130c'); r.poly([[-6, 0], [0, -20], [-1, 0]], '#7c6038', 1); r.cap(0, -34, 0.6, -28, 1, 1, '#5a3a20'); r.poly([[1, -34], [9, -32], [1, -29]], '#a03028'); },
  tomb(r) { r.poly([[-6, -12], [6, -12], [6.6, 0], [-6.6, 0]], '#7a7880'); r.ell(0, -12, 6, 4.6, '#7a7880'); r.cap(0, -13.5, 0, -6, 0.8, 0.8, '#4a4850'); r.cap(-2.4, -11, 2.4, -11, 0.8, 0.8, '#4a4850'); r.ell(-5, -0.8, 3, 1.6, '#4e6236'); },
  urn(r) { r.ell(0, -5, 4.8, 5.2, '#a8683a'); r.cap(-2, -10, 2, -10, 1.6, 1.6, '#c07a44'); r.cap(-4, -6, 4, -6, 0.7, 0.7, '#e0b060'); },
  stalag(r) { r.cap(-3, -1, -4, -10, 3, 0.6, '#5a4a86'); r.cap(3, -1, 4.4, -13, 3, 0.6, '#6a56a0'); r.cap(0, -1, 0, -18, 4, 0.7, '#7a64b8'); r.px(-0.6, -13, '#e8d8ff', 1, 4); },
};

export const DECALS = {
  bones(r) { r.cap(-5, 2, 3, -2, 0.9, 0.9, bone); r.cap(-4, -3, 1, 4, 0.8, 0.8, bone); r.ell(3.6, -2.6, 1.3, 1.1, bone); r.ell(-5.4, 2, 1.2, 1.2, bone); },
  skull(r) { r.ell(0, 0, 3.8, 3.4, bone); r.ell(0.4, 3, 2.2, 1.4, bone); r.px(-1.6, 0, dark, 1, 2); r.px(1.4, 0, dark, 1, 2); },
  rubble(r) { r.ell(-4, 2, 2.6, 1.9, '#746c66'); r.ell(3, -1, 3.2, 2.3, '#7e7670'); r.ell(1, 4, 1.6, 1.2, '#645c58'); },
  grass(r) { for (const [x, h] of [[-6, 4], [-4.6, 6], [-3, 4], [2, 5], [3.6, 7], [5.4, 4]]) r.cap(x, 3, x + (h - 5) * 0.5, 3 - h, 0.7, 0.4, '#6a8a42'); },
  puddle(r) { r.ell(-1, 1, 8, 3.8, '#2c4640'); r.ell(-3, 0, 3, 1, '#5a8074'); },
  mushroom(r) { r.cap(-3, 4, -3, 0, 0.9, 0.9, '#d8ccb0'); r.ell(-3, -0.6, 3.2, 2.1, '#b04a3a'); r.px(-4, -1.6, '#f0e0d0'); r.cap(3, 5, 3, 2.4, 0.7, 0.7, '#d8ccb0'); r.ell(3, 2, 2.2, 1.5, '#b04a3a'); },
  snow(r) { r.ell(-1, 1, 7, 3, '#c4d6ea'); r.ell(4, 2, 4, 2, '#c4d6ea'); },
  blood(r) { r.ell(0, 0, 6, 3.2, '#5a1010'); r.ell(5, 3, 2, 1.2, '#5a1010'); r.ell(-6, -2.4, 1.6, 1, '#5a1010'); },
  candle(r) { for (const [x, h] of [[-4, 6], [0, 4], [4, 7]]) { r.cap(x, 4, x, 4 - h, 1, 1, '#e0d4b4'); r.px(x, 1.6 - h, '#ffd060', 1, 2); } },
  crystal(r) { r.cap(-2, 4, -4, -3, 1.6, 0.5, '#8a5ad8'); r.cap(1, 4, 2.6, -6, 1.8, 0.5, '#a070f0'); r.px(1.6, -2, '#f0e0ff', 1, 2); },
};
export const FLAT = new Set(['puddle', 'snow', 'blood']);
