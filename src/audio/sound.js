// Som gerado na hora com Web Audio, sem arquivos. Os efeitos chegam pelo evento 'sfx' do jogo.
// Cada receita junta tons (tone) e ruído filtrado (noise). O volume fica guardado por navegador, não no personagem.
const KEY = 'abismo-som';
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
export const volume = { fx: saved.fx ?? 60, amb: saved.amb ?? 35 };

let ac = null, fxBus, ambBus, noiseBuf, amb = null, style = 'stone';
const level = (v) => (v / 100) ** 2; // o ouvido percebe volume em escala não linear

export function setVolume(k, v) {
  volume[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(volume)); } catch { /* sem armazenamento: vale só agora */ }
  if (ac) (k === 'fx' ? fxBus : ambBus).gain.setTargetAtTime(level(v), ac.currentTime, 0.05);
}

// Navegadores só liberam som depois de um clique ou tecla
export function unlock() {
  if (ac) { if (ac.state === 'suspended' && !document.hidden) ac.resume(); return; }
  const AC = window.AudioContext;
  if (!AC) return;
  ac = new AC();
  const limiter = ac.createDynamicsCompressor();
  limiter.threshold.value = -14; limiter.ratio.value = 8;
  limiter.connect(ac.destination);
  fxBus = ac.createGain(); fxBus.gain.value = level(volume.fx); fxBus.connect(limiter);
  ambBus = ac.createGain(); ambBus.gain.value = level(volume.amb); ambBus.connect(limiter);
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  startAmbience();
}

function env(g, t, a, peak, dur) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur);
}
function tone(f0, f1, dur, vol, { type = 'square', at = 0, a = 0.004, cut = 3000 } = {}) {
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(), k = 0.97 + Math.random() * 0.06;
  o.type = type; o.frequency.setValueAtTime(f0 * k, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1 * k), t + a + dur);
  lp.type = 'lowpass'; lp.frequency.value = cut;
  env(g, t, a, vol, dur);
  o.connect(lp).connect(g).connect(fxBus);
  o.start(t); o.stop(t + a + dur + 0.02);
}
function noise(f0, f1, dur, vol, { type = 'bandpass', q = 1, at = 0, a = 0.003 } = {}) {
  const t = ac.currentTime + at, n = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter();
  n.buffer = noiseBuf; f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + a + dur);
  env(g, t, a, vol, dur);
  n.connect(f).connect(g).connect(fxBus);
  n.start(t, Math.random()); n.stop(t + a + dur + 0.02);
}
const bells = (notes, gap, vol, dur = 0.5) => notes.forEach((n, i) => { tone(n, n, dur, vol, { type: 'triangle', at: i * gap, cut: 6000 }); tone(n * 2.76, n * 2.76, dur * 0.4, vol * 0.25, { type: 'sine', at: i * gap, cut: 9000 }); });

// receita e intervalo mínimo (s) entre repetições
const SFX = {
  hit: [0.05, () => { noise(1400, 500, 0.06, 0.22); tone(170, 80, 0.06, 0.16, { cut: 900 }); }],
  crit: [0.07, () => { noise(3200, 700, 0.1, 0.3); tone(320, 90, 0.11, 0.2, { cut: 1800 }); }],
  hurt: [0.18, () => { tone(130, 60, 0.13, 0.3, { type: 'sawtooth', cut: 600 }); noise(500, 200, 0.09, 0.2); }],
  kill: [0.08, () => { noise(900, 120, 0.2, 0.22); tone(110, 45, 0.18, 0.18, { cut: 500 }); }],
  killBig: [0.3, () => { noise(700, 60, 0.7, 0.4, { type: 'lowpass' }); tone(90, 28, 0.8, 0.4, { type: 'sawtooth', cut: 400 }); }],
  arrow: [0.07, () => { noise(1800, 4200, 0.09, 0.16, { q: 3 }); tone(420, 190, 0.05, 0.07, { type: 'triangle' }); }],
  magic: [0.07, () => { tone(520, 900, 0.12, 0.09, { type: 'triangle' }); noise(2600, 1200, 0.12, 0.08, { q: 4 }); }],
  fireball: [0.1, () => noise(300, 1400, 0.3, 0.26, { a: 0.03 })],
  chain: [0.1, () => { for (let i = 0; i < 3; i++) noise(5200 - i * 900, 1500, 0.05, 0.22, { at: i * 0.045, q: 2 }); tone(1300, 200, 0.14, 0.09, { type: 'sawtooth' }); }],
  impact: [0.1, () => { noise(420, 90, 0.2, 0.36, { type: 'lowpass' }); tone(120, 42, 0.2, 0.34, { cut: 500 }); }],
  slam: [0.2, () => { noise(300, 50, 0.5, 0.5, { type: 'lowpass' }); tone(80, 28, 0.5, 0.45, { type: 'sine' }); }],
  whirl: [0.15, () => noise(500, 2400, 0.28, 0.24, { a: 0.08, q: 2 })],
  nova: [0.2, () => { noise(6000, 1800, 0.4, 0.18, { q: 2 }); bells([1320, 1760], 0.04, 0.05, 0.3); }],
  blast: [0.12, () => { noise(900, 70, 0.4, 0.42, { type: 'lowpass' }); tone(100, 35, 0.3, 0.26, { type: 'sine' }); }],
  rift: [0.2, () => { noise(200, 900, 0.45, 0.4, { q: 1.5, a: 0.02 }); tone(60, 38, 0.45, 0.32, { type: 'sawtooth', cut: 300 }); }],
  rain: [0.3, () => { for (let i = 0; i < 7; i++) noise(2600 + Math.random() * 1500, 900, 0.07, 0.12, { at: 0.1 + i * 0.12, q: 3 }); }],
  trapset: [0.2, () => { tone(900, 700, 0.03, 0.08); tone(600, 500, 0.04, 0.08, { at: 0.07 }); }],
  trap: [0.15, () => { tone(1500, 500, 0.06, 0.2); noise(3500, 900, 0.16, 0.26, { at: 0.02 }); }],
  step: [0.2, () => noise(1200, 250, 0.26, 0.2, { a: 0.02 })],
  roll: [0.2, () => noise(500, 260, 0.18, 0.18, { a: 0.03 })],
  cry: [0.4, () => { tone(150, 210, 0.4, 0.24, { type: 'sawtooth', a: 0.05, cut: 900 }); tone(152, 206, 0.4, 0.2, { type: 'sawtooth', a: 0.05, cut: 700 }); }],
  veil: [0.4, () => { noise(700, 3000, 0.5, 0.14, { a: 0.12, q: 3 }); tone(330, 440, 0.5, 0.07, { type: 'triangle', a: 0.1 }); }],
  veilbreak: [0.3, () => { noise(5000, 1200, 0.3, 0.2); bells([990, 740], 0.05, 0.05, 0.2); }],
  warn: [0.5, () => { tone(98, 104, 0.35, 0.26, { type: 'sawtooth', cut: 500, a: 0.05 }); tone(98, 104, 0.45, 0.28, { type: 'sawtooth', cut: 700, at: 0.42, a: 0.05 }); }],
  flask: [0.3, () => { for (let i = 0; i < 3; i++) tone(260 + i * 70, 420 + i * 70, 0.06, 0.14, { type: 'sine', at: i * 0.08 }); }],
  orb: [0.1, () => bells([880, 1175], 0.07, 0.12)],
  exalt: [0.5, () => bells([659, 880, 1109, 1319, 1760], 0.09, 0.17, 1)],
  gem: [0.1, () => bells([1047, 1397], 0.06, 0.1, 0.35)],
  rare: [0.1, () => bells([587], 0, 0.1, 0.35)],
  unique: [0.5, () => bells([440, 554, 659, 880], 0.1, 0.17, 0.9)],
  levelup: [0.5, () => { bells([392, 494, 587, 784], 0.09, 0.16, 0.7); noise(400, 3000, 0.6, 0.08, { a: 0.2 }); }],
  death: [1, () => { tone(220, 50, 1.3, 0.34, { type: 'sawtooth', cut: 700 }); tone(165, 40, 1.5, 0.26, { type: 'triangle', at: 0.15 }); noise(300, 60, 1, 0.24, { type: 'lowpass' }); }],
  portal: [0.5, () => { tone(110, 330, 0.9, 0.16, { type: 'triangle', a: 0.3 }); noise(400, 2200, 0.9, 0.12, { a: 0.3, q: 4 }); }],
  click: [0.04, () => tone(420, 300, 0.025, 0.07)],
};
const lastAt = {};
export function play(name) {
  const r = SFX[name];
  if (!r || !ac || ac.state !== 'running' || !volume.fx || document.hidden) return;
  const t = ac.currentTime;
  if (t - (lastAt[name] ?? -9) < r[0]) return;
  lastAt[name] = t;
  r[1]();
}

// ---------- Ambiente: um acorde grave que respira e vento, com cor própria em cada área ----------
const MOOD = { // notas do acorde (Hz) e tom do vento
  stone: [[55, 82.4, 130.8], 260], swamp: [[49, 73.4, 103.8], 420], marble: [[58.3, 87.3, 138.6], 330],
  ice: [[65.4, 98, 155.6], 900], void: [[46.2, 69.3, 98], 180], camp: [[65.4, 98, 164.8], 500],
};
function startAmbience() {
  const [notes, wind] = MOOD[style] || MOOD.stone, out = ac.createGain(), nodes = [], t = ac.currentTime;
  out.gain.setValueAtTime(0.0001, t); out.gain.linearRampToValueAtTime(1, t + 3);
  out.connect(ambBus);
  const lfo = (rate, depth, target) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = rate; g.gain.value = depth; o.connect(g).connect(target); o.start(); nodes.push(o); };
  notes.forEach((n, i) => {
    for (const det of [-4, 5]) {
      const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
      o.type = 'triangle'; o.frequency.value = n; o.detune.value = det;
      f.type = 'lowpass'; f.frequency.value = 340;
      g.gain.value = 0.13 / (i + 1);
      lfo(0.04 + i * 0.023, 0.06 / (i + 1), g.gain);
      o.connect(f).connect(g).connect(out); o.start(); nodes.push(o);
    }
  });
  const w = ac.createBufferSource(), wf = ac.createBiquadFilter(), wg = ac.createGain();
  w.buffer = noiseBuf; w.loop = true; wf.type = 'bandpass'; wf.frequency.value = wind; wf.Q.value = 2; wg.gain.value = 0.07;
  lfo(0.07, wind * 0.4, wf.frequency); lfo(0.05, 0.045, wg.gain);
  w.connect(wf).connect(wg).connect(out); w.start(); nodes.push(w);
  amb = { out, nodes };
}
export function setMood(s) {
  if (s === style) return;
  style = s;
  if (!ac) return;
  const old = amb, t = ac.currentTime;
  old.out.gain.cancelScheduledValues(t); old.out.gain.setTargetAtTime(0.0001, t, 0.8);
  old.nodes.forEach((n) => n.stop(t + 5));
  setTimeout(() => old.out.disconnect(), 5500);
  startAmbience();
}

export function initSound(bus, moodOf) {
  for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, unlock, true);
  document.addEventListener('visibilitychange', () => { if (ac) { if (document.hidden) ac.suspend(); else ac.resume(); } });
  document.addEventListener('click', (e) => { if (e.target.closest?.('button')) play('click'); });
  bus.on('sfx', play);
  bus.on('levelup', () => play('levelup'));
  bus.on('death', () => play('death'));
  bus.on('flask', () => play('flask'));
  bus.on('drop', (it) => play(it.rarity === 'currency' ? (it.base === 'c_exalt' ? 'exalt' : 'orb') : it.rarity));
  bus.on('map', () => setMood(moodOf()));
}
