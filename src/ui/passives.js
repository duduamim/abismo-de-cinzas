// Painel da árvore de passivas.
import { NODES, LINKS, NODE_BY_ID, canAllocate, canRefund, passiveText, RESPEC_GOLD, MAX_KEYSTONES, keystones } from '../data/passives.js';
import { state, passivePoints, allocate, refund } from '../game/state.js';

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

function render() {
  const own = new Set(state.passives), pts = passivePoints(), P = (id) => (id === 'start' ? { x: 0, y: 0 } : NODE_BY_ID[id]), has = (id) => id === 'start' || own.has(id);
  const shape = (n) => (n.kind === 'keystone' ? `<rect x="${n.x - 17}" y="${n.y - 17}" width="34" height="34" transform="rotate(45 ${n.x} ${n.y})"/>` : `<circle cx="${n.x}" cy="${n.y}" r="${R[n.kind]}"/>`);
  panel.innerHTML = `
    <div class="panel-title"><span>Árvore de Passivas</span><button class="close" aria-label="Fechar">✕</button></div>
    <div class="ps-top"><b class="${pts > 0 ? 'pos' : ''}">${pts} ${pts === 1 ? 'ponto livre' : 'pontos livres'}</b><span>Pedras angulares ${keystones(state.passives)}/${MAX_KEYSTONES}</span><span>Clique num nó aceso para devolver (${RESPEC_GOLD(state.player.level)} de ouro)</span></div>
    <svg viewBox="-420 -420 840 840">
      ${LINKS.map(([a, b]) => { const p = P(a), q = P(b), on = has(a) && has(b); return `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" class="pl ${on ? 'on' : ''}"/>`; }).join('')}
      <circle r="26" class="ps-start"/>
      ${NODES.map((n) => `<g class="pn ${n.kind} ${own.has(n.id) ? 'own' : pts > 0 && canAllocate(state.passives, n.id) ? 'can' : ''}" data-n="${n.id}" style="--c:${n.color}" tabindex="0" role="button" aria-label="${n.name}">${shape(n)}</g>`).join('')}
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
