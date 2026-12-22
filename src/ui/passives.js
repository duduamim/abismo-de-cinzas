// Painel da árvore de passivas.
import { NODES, LINKS, NODE_BY_ID, canRefund, passiveText, RESPEC_GOLD, MAX_KEYSTONES, keystones } from '../data/passives.js';
import { crop } from './skin.js';
import { tex } from '../gfx/textures.js';
import { HEROES, HERO_IDS } from '../data/classes.js';
import { state, passivePoints, allocate, refund, canTake } from '../game/state.js';

let panel, tip, hooks;
const R = { small: 11, notable: 17, keystone: 23 };

export function initPassives(h) {
  hooks = h;
  panel = document.createElement('div');
  panel.id = 'passives'; panel.className = 'panel hidden';
  document.getElementById('ui').appendChild(panel);
  tip = document.createElement('div');
  tip.id = 'ptip';
  document.body.appendChild(tip);
}

export function togglePassives(force) {
  const show = force ?? panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !show);
  tip.style.display = 'none';
  if (show) render();
}

// Molduras e símbolos em PNG, recortados uma vez
const KINDS = ['small', 'notable', 'keystone'], SECTOR_IDS = ['str', 'sd', 'dex', 'di', 'int', 'is'];
const urls = new Map();
const url = (name, x, y, s) => { const k = name + x + ',' + y; if (!urls.has(k)) urls.set(k, crop(name, x, y, s, s).toDataURL()); return urls.get(k); };
const sectorIcon = (i) => { const a = (i * 60 - 90) * Math.PI / 180; return `<image class="ps-sector" href="${url('passivas_setores', i * 32, 0, 32)}" x="${Math.cos(a) * 262 - 16}" y="${Math.sin(a) * 262 - 16}" width="32" height="32"/>`; };

function render() {
  const hero = HEROES[state.player.cls] || HEROES.quebraferro;
  const own = new Set(state.passives), pts = passivePoints(), P = (id) => (id === 'start' ? { x: 0, y: 0 } : NODE_BY_ID[id]), has = (id) => id === 'start' || own.has(id);
  const shape = (n) => (n.kind === 'keystone' ? `<rect x="${n.x - 17}" y="${n.y - 17}" width="34" height="34" transform="rotate(45 ${n.x} ${n.y})"/>` : `<circle cx="${n.x}" cy="${n.y}" r="${R[n.kind]}"/>`);
  const art = tex('interface/passivas_nos');
  const node = (n, st) => {
    if (!art) return shape(n);
    const inner = n.kind === 'keystone' ? `<rect class="gemfill" x="${n.x - 13}" y="${n.y - 13}" width="26" height="26" transform="rotate(45 ${n.x} ${n.y})"/>` : `<circle class="gemfill" cx="${n.x}" cy="${n.y}" r="${n.kind === 'small' ? 9 : 16}"/>`;
    return `${inner}<image href="${url('passivas_nos', KINDS.indexOf(n.kind) * 48, st === 'own' ? 96 : st === 'can' ? 48 : 0, 48)}" x="${n.x - 24}" y="${n.y - 24}" width="48" height="48"/>`;
  };
  const stOf = (n) => (own.has(n.id) ? 'own' : pts > 0 && canTake(n.id) ? 'can' : '');
  panel.innerHTML = `
    <div class="panel-title"><span>Árvore de Passivas</span><button class="close" aria-label="Fechar">✕</button></div>
    <div class="ps-top"><b class="${pts > 0 ? 'pos' : ''}">${pts} ${pts === 1 ? 'ponto livre' : 'pontos livres'}</b><span>Pedras angulares ${keystones(state.passives)}/${MAX_KEYSTONES}</span><span>${hero.name} começa em ${NODE_BY_ID[hero.sector + '_a0'].name}</span><span>Clique num nó aceso para devolver (${RESPEC_GOLD(state.player.level)} de ouro)</span></div>
    <svg viewBox="-420 -420 840 840">
      ${LINKS.filter(([a, b]) => a !== 'start' || own.has(b) || NODE_BY_ID[b].sector === hero.sector).map(([a, b]) => { const p = P(a), q = P(b), on = has(a) && has(b); return `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" class="pl ${on ? 'on' : ''}"/>`; }).join('')}
      ${tex('interface/passivas_setores') ? SECTOR_IDS.map((_, i) => sectorIcon(i)).join('') : ''}
      ${tex('interface/passivas_inicio') ? `<image href="${url('passivas_inicio', HERO_IDS.indexOf(state.player.cls) * 64, 64, 64)}" x="-32" y="-32" width="64" height="64"/>` : `<circle r="26" class="ps-start" style="stroke:${hero.color}"/>`}
      ${NODES.map((n) => `<g class="pn ${n.kind} ${stOf(n)}" data-n="${n.id}" style="--c:${n.color}" tabindex="0" role="button" aria-label="${n.name}">${node(n, stOf(n))}</g>`).join('')}
    </svg>`;
  panel.querySelector('.close').onclick = () => togglePassives(false);
  panel.querySelectorAll('[data-n]').forEach((g) => {
    const n = NODE_BY_ID[g.dataset.n];
    g.addEventListener('mousemove', (e) => showTip(n, e.clientX, e.clientY));
    g.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
    g.addEventListener('focus', () => { if (!g.matches(':focus-visible')) return; const b = g.getBoundingClientRect(); showTip(n, b.right, b.top); });
    g.addEventListener('blur', () => { tip.style.display = 'none'; });
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(n); panel.querySelector(`[data-n="${n.id}"]`)?.focus(); } });
    g.addEventListener('click', () => act(n));
  });
}

function act(n) {
  if (state.passives.includes(n.id)) {
    if (!canRefund(state.passives, n.id)) return hooks.toast('Outros nós dependem deste.');
    if (!refund(n.id)) return hooks.toast('Ouro insuficiente para devolver o ponto.');
  } else {
    if (passivePoints() <= 0) return hooks.toast('Sem pontos livres. Suba de nível.');
    if (n.kind === 'keystone' && keystones(state.passives) >= MAX_KEYSTONES) return hooks.toast(`Limite de ${MAX_KEYSTONES} pedras angulares.`);
    if (!allocate(n.id)) return hooks.toast('Esse nó ainda não está ligado ao seu caminho.');
  }
  tip.style.display = 'none';
  hooks.onChange();
  render();
}

function showTip(n, x, y) {
  tip.innerHTML = `<b style="color:${n.color}">${n.name}</b>${n.kind === 'keystone' ? '<small>Pedra angular</small>' : n.kind === 'notable' ? '<small>Notável</small>' : ''}
    ${Object.entries(n.stats).map(([k, v]) => `<div class="${v < 0 && k !== 'mana_cost' || (k === 'mana_cost' && v > 0) ? 'neg' : ''}">${passiveText(k, v)}</div>`).join('')}`;
  tip.style.display = 'block';
  const r = tip.getBoundingClientRect();
  tip.style.left = Math.min(innerWidth - r.width - 8, x + 16) + 'px';
  tip.style.top = Math.min(innerHeight - r.height - 8, y + 12) + 'px';
}
