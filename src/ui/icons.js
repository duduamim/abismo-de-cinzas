// Ícones de itens: PNG de texturas/itens, com desenho em SVG como reserva.
import { getBase } from '../game/itemgen.js';
import { itemTex, texUrl } from '../gfx/textures.js';

let gid = 0;

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = (s) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * f)));
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}

// Cada desenho recebe ids de gradiente e cores; retorna [viewBox, conteúdo]
const DRAW = {
  sword: (g, t) => ['0 0 40 120', `
    <path d="M20 3 L26 78 L14 78 Z" fill="url(#${g}m)" stroke="#222" stroke-width="1"/>
    <path d="M20 6 L20 76" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>
    <rect x="5" y="77" width="30" height="6" rx="2" fill="#6a5030" stroke="#222"/>
    <rect x="17" y="83" width="6" height="24" fill="#3a2a1a" stroke="#222"/>
    <circle cx="20" cy="111" r="5" fill="#8a6a30" stroke="#222"/>`],
  mace: (g, t) => ['0 0 80 120', `
    <rect x="36" y="48" width="8" height="66" rx="2" fill="#3a2a1a" stroke="#222"/>
    <g fill="#555" stroke="#222">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path transform="rotate(${a} 40 30)" d="M37 6 L40 -2 L43 6 Z"/>`).join('')}</g>
    <circle cx="40" cy="30" r="22" fill="url(#${g}m)" stroke="#222"/>
    <circle cx="33" cy="23" r="6" fill="#fff" fill-opacity=".18"/>`],
  axe: (g, t) => ['0 0 80 160', `
    <rect x="36" y="14" width="7" height="140" rx="3" fill="#4a3220" stroke="#222"/>
    <path d="M42 18 C70 12 78 40 74 66 C66 58 54 56 42 60 Z" fill="url(#${g}m)" stroke="#222"/>
    <path d="M37 22 C20 26 14 40 16 52 C24 46 30 46 37 48 Z" fill="url(#${g}m)" stroke="#222"/>`],
  bow: (g, t) => ['0 0 80 160', `
    <path d="M24 6 C78 30 78 130 24 154" fill="none" stroke="url(#${g}m)" stroke-width="8" stroke-linecap="round"/>
    <path d="M24 6 C78 30 78 130 24 154" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>
    <line x1="24" y1="8" x2="24" y2="152" stroke="#d8d0b0" stroke-width="1.5"/>
    <rect x="52" y="70" width="10" height="20" rx="2" fill="#3a2a1a"/>`],
  staff: (g, t) => ['0 0 80 160', `
    <path d="M37 40 L43 40 L45 90 L42 156 L36 156 L38 90 Z" fill="#5a3c26" stroke="#222"/>
    <path d="M40 52 C18 46 14 24 24 8 C24 24 30 34 40 36 C50 34 56 24 56 8 C66 24 62 46 40 52 Z" fill="url(#${g}m)" stroke="#222" stroke-width="1.5"/>
    <circle cx="40" cy="20" r="10" fill="#ff8a3c" stroke="#222"/><circle cx="37" cy="17" r="3" fill="#fff0c0"/>
    <path d="M35 96 L46 90 M35 106 L46 100" stroke="#c8983a" stroke-width="3"/>`],
  wand: (g, t) => ['0 0 40 80', `
    <path d="M17 26 L23 26 L24 74 L16 74 Z" fill="url(#${g}m)" stroke="#222"/>
    <path d="M15 52 L25 48 M15 60 L25 56 M15 68 L25 64" stroke="#3a2a1a" stroke-width="3"/>
    <path d="M20 3 L28 16 L20 29 L12 16 Z" fill="#9cc4ff" stroke="#222"/><path d="M20 6 L24 16 L20 18 Z" fill="#fff" fill-opacity=".6"/>`],
  hood: (g, t) => ['0 0 100 100', `
    <path d="M50 6 C20 8 12 40 14 62 C16 80 22 92 30 96 L70 96 C78 92 84 80 86 62 C88 40 80 8 50 6 Z" fill="url(#${g}m)" stroke="#1a1410" stroke-width="2"/>
    <path d="M50 30 C34 30 28 48 30 66 C32 80 40 86 50 86 C60 86 68 80 70 66 C72 48 66 30 50 30 Z" fill="#0a0806"/>
    <path d="M30 20 C40 12 60 12 70 20" stroke="#fff" stroke-opacity=".15" stroke-width="3" fill="none"/>`],
  helm: (g, t) => ['0 0 100 100', `
    <path d="M18 58 C16 22 34 8 50 8 C66 8 84 22 82 58 L82 88 L18 88 Z" fill="url(#${g}m)" stroke="#1a1a1a" stroke-width="2"/>
    <rect x="47" y="10" width="6" height="40" fill="#000" fill-opacity=".25"/>
    <path d="M26 50 L74 50 L74 58 L54 58 L54 82 L46 82 L46 58 L26 58 Z" fill="#0a0a0a"/>
    <path d="M28 26 C36 16 46 14 50 14" stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none"/>`],
  circlet: (g, t) => ['0 0 100 100', `
    <ellipse cx="50" cy="58" rx="38" ry="16" fill="none" stroke="url(#${g}m)" stroke-width="9"/>
    <path d="M30 46 L36 24 L44 44 L50 16 L56 44 L64 24 L70 46" fill="url(#${g}m)" stroke="#1a1a1a" stroke-width="1.5"/>
    <circle cx="50" cy="66" r="6" fill="#7a2030" stroke="#1a1a1a"/>`],
  vest: (g, t) => ['0 0 100 150', `
    <path d="M30 8 L42 4 L50 16 L58 4 L70 8 L94 30 L84 58 L76 52 L78 142 L22 142 L24 52 L16 58 L6 30 Z" fill="url(#${g}m)" stroke="#1a1410" stroke-width="2"/>
    <path d="M50 16 L50 140" stroke="#000" stroke-opacity=".4" stroke-width="2"/>
    ${[40, 60, 80, 100, 120].map((y) => `<circle cx="56" cy="${y}" r="2.5" fill="#c0a060"/>`).join('')}
    <path d="M24 70 L76 70 M24 104 L76 104" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`],
  plate: (g, t) => ['0 0 100 150', `
    <path d="M28 6 L72 6 L96 28 L86 62 L78 56 L80 140 L20 140 L22 56 L14 62 L4 28 Z" fill="url(#${g}m)" stroke="#111" stroke-width="2"/>
    <path d="M30 30 Q50 44 70 30 L70 64 Q50 78 30 64 Z" fill="#fff" fill-opacity=".12" stroke="#000" stroke-opacity=".4"/>
    <path d="M22 86 L78 86 M22 104 L78 104 M22 122 L78 122" stroke="#000" stroke-opacity=".45" stroke-width="3"/>
    <circle cx="12" cy="30" r="3" fill="#ccc"/><circle cx="88" cy="30" r="3" fill="#ccc"/>`],
  robe: (g, t) => ['0 0 100 150', `
    <path d="M34 6 L66 6 L90 30 L80 56 L74 50 L92 144 L8 144 L26 50 L20 56 L10 30 Z" fill="url(#${g}m)" stroke="#111" stroke-width="2"/>
    <path d="M44 6 L50 60 L56 6" fill="#c0a050" fill-opacity=".7"/>
    <path d="M50 60 L50 142" stroke="#c0a050" stroke-opacity=".6" stroke-width="3"/>
    <path d="M20 120 Q50 132 80 120" stroke="#c0a050" stroke-opacity=".5" stroke-width="3" fill="none"/>`],
  gloves: (g, t) => ['0 0 100 100', `
    <path d="M30 94 L30 60 L18 44 C14 38 20 32 26 38 L32 46 L32 14 C32 8 40 8 40 14 L40 38 L42 8 C42 2 50 2 50 8 L50 38 L54 12 C54 6 62 6 62 12 L60 40 L66 20 C68 14 76 16 74 22 L68 60 L68 94 Z" fill="url(#${g}m)" stroke="#1a1410" stroke-width="2"/>
    <rect x="28" y="78" width="42" height="8" fill="#000" fill-opacity=".35"/>`],
  gauntlets: (g, t) => ['0 0 100 100', `
    <path d="M28 96 L26 58 L14 44 C10 36 18 30 24 36 L32 44 L32 12 L42 10 L44 36 L46 6 L56 6 L56 36 L60 10 L70 12 L66 40 L72 22 L80 26 L72 60 L72 96 Z" fill="url(#${g}m)" stroke="#111" stroke-width="2"/>
    <path d="M30 52 L70 52 M28 66 L72 66 M28 80 L72 80" stroke="#000" stroke-opacity=".4" stroke-width="3"/>
    <path d="M36 16 L36 40" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>`],
  boots: (g, t) => ['0 0 100 100', `
    <path d="M30 6 L60 6 L62 58 L90 70 C96 74 96 90 88 92 L22 92 C18 92 16 88 18 84 L28 60 Z" fill="url(#${g}m)" stroke="#1a1410" stroke-width="2"/>
    <rect x="16" y="86" width="78" height="8" rx="3" fill="#1a120c"/>
    <path d="M30 22 L60 22 M30 38 L61 38" stroke="#000" stroke-opacity=".35" stroke-width="3"/>`],
  greaves: (g, t) => ['0 0 100 100', `
    <path d="M28 4 L62 4 L64 56 L90 68 C96 72 96 88 88 90 L20 90 C16 90 14 86 16 82 L26 58 Z" fill="url(#${g}m)" stroke="#111" stroke-width="2"/>
    <path d="M28 20 L62 20 M27 36 L63 36 M26 52 L64 52" stroke="#000" stroke-opacity=".45" stroke-width="3"/>
    <path d="M36 8 L36 50" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
    <rect x="14" y="86" width="80" height="8" rx="3" fill="#222"/>`],
  buckler: (g, t) => ['0 0 100 100', `
    <circle cx="50" cy="50" r="44" fill="url(#${g}m)" stroke="#1a1410" stroke-width="3"/>
    <circle cx="50" cy="50" r="36" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2"/>
    <circle cx="50" cy="50" r="12" fill="#8a8a8a" stroke="#222" stroke-width="2"/>
    <path d="M50 8 L50 92 M8 50 L92 50" stroke="#000" stroke-opacity=".2" stroke-width="3"/>`],
  tower: (g, t) => ['0 0 100 150', `
    <path d="M10 8 L90 8 L90 100 C90 124 70 138 50 146 C30 138 10 124 10 100 Z" fill="url(#${g}m)" stroke="#111" stroke-width="3"/>
    <path d="M50 14 L50 138 M16 60 L84 60" stroke="#6a1a1a" stroke-width="10"/>
    <path d="M18 14 L18 100" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>`],
  focus: (g, t) => ['0 0 100 100', `
    <path d="M50 4 L74 34 L62 92 L38 92 L26 34 Z" fill="url(#${g}m)" stroke="#123" stroke-width="2"/>
    <path d="M50 4 L50 92 M26 34 L74 34 M50 4 L38 92 M50 4 L62 92" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>
    <circle cx="50" cy="40" r="8" fill="#fff" fill-opacity=".5"/>`],
  belt: (g, t) => ['0 0 100 50', `
    <rect x="2" y="14" width="96" height="22" rx="4" fill="url(#${g}m)" stroke="#1a1410" stroke-width="2"/>
    <rect x="38" y="8" width="24" height="34" rx="3" fill="none" stroke="#c0a050" stroke-width="5"/>
    <line x1="50" y1="12" x2="50" y2="38" stroke="#c0a050" stroke-width="3"/>
    ${[12, 22, 72, 82].map((x) => `<circle cx="${x}" cy="25" r="2.5" fill="#000" fill-opacity=".5"/>`).join('')}`],
  amulet: (g, t) => ['0 0 100 100', `
    <path d="M20 6 C20 50 40 56 50 58 C60 56 80 50 80 6" fill="none" stroke="#b09050" stroke-width="3" stroke-dasharray="4 2"/>
    <path d="M50 52 L66 70 L50 96 L34 70 Z" fill="url(#${g}m)" stroke="#2a2010" stroke-width="2"/>
    <path d="M50 56 L58 70 L50 74 Z" fill="#fff" fill-opacity=".45"/>
    <circle cx="50" cy="54" r="5" fill="#b09050" stroke="#2a2010"/>`],
  ring: (g, t, gem) => ['0 0 100 100', `
    <ellipse cx="50" cy="58" rx="32" ry="30" fill="none" stroke="${gem ? '#b09050' : `url(#${g}m)`}" stroke-width="12"/>
    <ellipse cx="50" cy="58" rx="32" ry="30" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1"/>
    ${gem ? `<path d="M50 14 L64 28 L50 44 L36 28 Z" fill="url(#${g}m)" stroke="#2a2010" stroke-width="2"/><path d="M50 18 L56 28 L50 30 Z" fill="#fff" fill-opacity=".5"/>` : `<path d="M30 36 C38 30 46 28 54 28" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"/>`}`],
  flask: (g, t) => ['0 0 50 100', `
    <rect x="18" y="4" width="14" height="10" rx="2" fill="#6a4a2a" stroke="#222"/>
    <path d="M19 14 L31 14 L31 30 C44 36 46 50 46 66 C46 86 36 96 25 96 C14 96 4 86 4 66 C4 50 6 36 19 30 Z" fill="#c8d8e0" fill-opacity=".25" stroke="#c8d8e0" stroke-opacity=".7" stroke-width="2"/>
    <path d="M6 58 C6 50 44 50 44 58 L44 68 C44 86 36 94 25 94 C14 94 6 86 6 68 Z" fill="url(#${g}m)"/>
    <path d="M12 44 C10 54 10 64 12 74" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/>`],
  shard: (g, t) => ['0 0 100 100', `
    <path d="M50 6 L72 36 L62 92 L34 80 L24 32 Z" fill="url(#${g}m)" stroke="#2a2010" stroke-width="2"/>
    <path d="M50 6 L46 54 L62 92 M46 54 L24 32 M46 54 L72 36 M46 54 L34 80" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/>`],
  orb: (g, t) => ['0 0 100 100', `
    <circle cx="50" cy="52" r="34" fill="${t}" fill-opacity=".25"/>
    <circle cx="50" cy="52" r="28" fill="url(#${g}m)" stroke="#0a0a0a" stroke-width="2"/>
    <path d="M30 56 C36 40 56 34 70 44" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="40" r="7" fill="#fff" fill-opacity=".7"/>
    <circle cx="62" cy="66" r="4" fill="#fff" fill-opacity=".25"/>`],
  gem: (g, t) => ['0 0 100 100', `
    <path d="M50 8 L82 32 L72 82 L28 82 L18 32 Z" fill="url(#${g}m)" stroke="#0a0a0a" stroke-width="2"/>
    <path d="M50 8 L50 50 L82 32 M50 50 L72 82 M50 50 L28 82 M50 50 L18 32" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" fill="none"/>
    <path d="M50 12 L34 30 L50 46 Z" fill="#fff" fill-opacity=".35"/>
    <circle cx="50" cy="50" r="30" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="10"/>`],
  rune: (g, t) => ['0 0 100 100', `
    <circle cx="50" cy="50" r="40" fill="url(#${g}m)" stroke="#1a1410" stroke-width="3"/>
    <circle cx="50" cy="50" r="32" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/>
    <path d="M50 22 L50 78 M36 34 L64 66 M64 34 L36 66" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>
    <circle cx="38" cy="36" r="10" fill="#fff" fill-opacity=".15"/>`],
};

export function iconSVG(item, extraClass = '') {
  const base = getBase(item);
  const draw = DRAW[base.icon] || DRAW.shard;
  const g = 'ig' + gid++;
  const [vb, body] = draw(g, base.tint, base.gem);
  const t = base.tint;
  return `<svg class="icon ${extraClass}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="${g}m" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${shade(t, 1.45)}"/><stop offset=".55" stop-color="${t}"/><stop offset="1" stop-color="${shade(t, 0.45)}"/>
    </linearGradient></defs>${body}</svg>`;
}

// Ícone para a interface: o PNG do item ou, na falta dele, o desenho em SVG
export function itemIcon(item, extraClass = '') {
  const t = itemTex(item);
  return t ? `<img class="icon ${extraClass}" src="${texUrl(t)}" alt="" draggable="false">` : iconSVG(item, extraClass);
}
