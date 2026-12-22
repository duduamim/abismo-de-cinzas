// Mercado da Comunidade (SIMULADO): compra/venda entre "jogadores" em Ouro ou Gemas,
// loja de Gemas e tela de saque. Nenhum dinheiro real é processado aqui.
import { state, ORB_IDS, canFit, addToInventory, removeFromInventory, markDirty } from '../game/state.js';
import { rollEquipment, marketValue, itemDisplayName, getBase, newUid, makeItem, rand, pick } from '../game/itemgen.js';
import { RARITIES, BASE_BY_ID } from '../data/items.js';
import { itemIcon } from './icons.js';
import { showTooltip, hideTooltip } from './tooltip.js';
import { toggleInventory, setPickHandler, fmtNum } from './inventory.js';

export const MARKET_FEE = 0.15;
const GOLD_PER_GEM = 150; // referência usada pelos vendedores simulados
const SELLERS = ['Kael_br', 'SombraVil', 'Nyx', 'ReiDasCinzas', 'mortalha', 'LucasExile', 'Vhae', 'tiaguinho99', 'Corvo', 'Isadora', 'GrindLord', 'Bruxa_do_Lodo'];

let panel, hooks, tab = 'orbs', filter = 'all';

export function initMarket(h) {
  hooks = h;
  panel = document.createElement('div');
  panel.id = 'market';
  panel.className = 'panel hidden';
  document.getElementById('ui').appendChild(panel);
  ensureListings();
  render();
}

export function toggleMarket(force) {
  const show = force ?? panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !show);
  if (!show) { setPickHandler(null); hideTooltip(); }
  else render();
}

function ensureListings(force = false) {
  const m = state.market;
  if (!force && m.listings.length && Date.now() < m.nextGen) return;
  const lvl = Math.max(1, state.area.best);
  m.listings = [];
  for (let i = 0; i < 16; i++) {
    let item;
    item = rollEquipment(Math.max(1, lvl + Math.round(rand(-2, 1))), 150, Math.random() < 0.5 ? 'rare' : 'magic');
    const fair = marketValue(item);
    const useGems = (item.rarity === 'rare' || item.rarity === 'unique') && Math.random() < 0.45;
    const price = useGems ? Math.max(1, Math.round((fair * rand(0.9, 1.7)) / GOLD_PER_GEM)) : Math.round(fair * rand(0.8, 1.6));
    m.listings.push({ id: newUid(), item, seller: pick(SELLERS), price, cur: useGems ? 'gems' : 'gold' });
  }
  m.nextGen = Date.now() + 3 * 60 * 1000;
}

// Simula compradores para os anúncios do jogador. Chamado a cada poucos segundos.
export function marketTick() {
  ensureListings();
  const m = state.market;
  let sold = false;
  for (const l of [...m.mine]) {
    const fair = marketValue(l.item) / (l.cur === 'gems' ? GOLD_PER_GEM : 1);
    const ratio = Math.max(0.15, Math.min(3, fair / Math.max(1, l.price)));
    if (Math.random() < 0.025 * ratio * ratio) {
      const net = Math.floor(l.price * (1 - MARKET_FEE));
      if (l.cur === 'gems') state.player.gems += net; else state.player.gold += net;
      m.mine = m.mine.filter((x) => x !== l);
      m.history.unshift({ name: itemDisplayName(l.item), price: l.price, net, cur: l.cur, t: Date.now() });
      m.history = m.history.slice(0, 20);
      hooks.log(`Mercado: ${itemDisplayName(l.item)} vendido por ${l.price} ${curName(l.cur)} (você recebeu ${net}).`, '#80e080');
      sold = true;
    }
  }
  if (sold) { hooks.onChange(); if (!panel.classList.contains('hidden')) render(); }
}

const curName = (c) => (c === 'gems' ? 'gemas' : 'ouro');
const curIcon = (c) => `<span class="${c === 'gems' ? 'gem-ico' : 'gold-ico'}"></span>`;

function render() {
  const m = state.market;
  panel.innerHTML = `
    <div class="panel-title"><span>Mercado da Comunidade</span><button class="close" title="Fechar (M)">✕</button></div>
    <div class="demo-banner">PROTÓTIPO · Gemas e vendas são simuladas, sem dinheiro real.</div>
    <div class="mk-bal">${curIcon('gold')}<b>${fmtNum(state.player.gold)}</b> ${curIcon('gems')}<b>${fmtNum(state.player.gems)}</b></div>
    <div class="tabs">
      ${[['orbs', 'Orbes'], ['buy', 'Itens'], ['sell', 'Meus anúncios'], ['shop', 'Loja de Gemas'], ['withdraw', 'Saque']].map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('')}
    </div>
    <div class="mk-body">${tab === 'orbs' ? orbsHTML() : tab === 'buy' ? buyHTML() : tab === 'sell' ? sellHTML() : tab === 'shop' ? shopHTML() : withdrawHTML()}</div>`;
  panel.querySelector('.close').onclick = () => toggleMarket(false);
  panel.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; setPickHandler(null); render(); }));
  panel.querySelectorAll('[data-filter]').forEach((b) => (b.onclick = () => { filter = b.dataset.filter; render(); }));
  // tooltips nos cards
  panel.querySelectorAll('[data-lid]').forEach((card) => {
    const lid = card.dataset.lid;
    const l = m.listings.find((x) => x.id === lid) || m.mine.find((x) => x.id === lid);
    if (!l) return;
    card.querySelector('.mk-ico').addEventListener('mousemove', (e) => showTooltip(l.item, e.clientX, e.clientY, { price: `${l.price} ${curName(l.cur)}`, noVendor: true }));
    card.querySelector('.mk-ico').addEventListener('mouseleave', hideTooltip);
  });
  panel.querySelectorAll('[data-ox]').forEach((b) => (b.onclick = () => tradeOrb(b.dataset.ox, b.dataset.side)));
  panel.querySelectorAll('[data-buy]').forEach((b) => (b.onclick = () => buy(b.dataset.buy)));
  panel.querySelectorAll('[data-cancel]').forEach((b) => (b.onclick = () => cancelListing(b.dataset.cancel)));
  panel.querySelector('#mk-refresh')?.addEventListener('click', () => {
    if (state.player.gold < 50) return hooks.toast('Você precisa de 50 de ouro.');
    state.player.gold -= 50; ensureListings(true); hooks.onChange(); render();
  });
  panel.querySelector('#mk-list')?.addEventListener('click', startListing);
  panel.querySelectorAll('[data-pack]').forEach((b) => (b.onclick = () => buyPack(+b.dataset.pack, b.dataset.price)));
  panel.querySelectorAll('[data-boost]').forEach((b) => (b.onclick = () => buyBoost(b.dataset.boost)));
}

function card(l, actions) {
  const b = getBase(l.item);
  return `<div class="mk-card r-${l.item.rarity}" data-lid="${l.id}">
    <div class="mk-ico" style="aspect-ratio:${b.w}/${b.h}">${itemIcon(l.item)}${b.stack ? `<span class="stack">${l.item.stack}</span>` : ''}</div>
    <div class="mk-info">
      <div class="mk-name" style="color:${RARITIES[l.item.rarity].color}">${itemDisplayName(l.item)}</div>
      <div class="mk-sub">${b.name} · nv. ${l.item.ilvl}${l.seller ? ` · ${l.seller}` : ''}</div>
      <div class="mk-price">${curIcon(l.cur)} ${fmtNum(l.price)}</div>
    </div>
    <div class="mk-act">${actions}</div>
  </div>`;
}

// ---------- Câmbio de orbes (preços simulados, em gemas) ----------
const LOT = { c_frag: 40, c_aug: 30, c_regal: 5, c_chaos: 1, c_balance: 1, c_exalt: 1 };
// preço de referência com uma oscilação lenta, igual para todos na mesma hora
export function orbPrice(id, t = Date.now()) {
  const k = ORB_IDS.indexOf(id) + 1, h = t / 36e5;
  return (BASE_BY_ID[id].value / GOLD_PER_GEM) * (1 + 0.09 * Math.sin(h * 0.9 + k * 2.1) + 0.05 * Math.sin(h * 3.7 + k));
}
const lotBuy = (id) => Math.max(1, Math.ceil(orbPrice(id) * LOT[id] * 1.05));
const lotSell = (id) => Math.max(1, Math.floor(orbPrice(id) * LOT[id] * (1 - MARKET_FEE)));
const pilesOf = (id) => [state.inventory, ...state.stash.tabs.map((t) => t.items)].flatMap((l) => l.filter((it) => it.base === id).map((it) => ({ it, l })));
const owned = (id) => pilesOf(id).reduce((a, p) => a + p.it.stack, 0);
export function openExchange() { tab = 'orbs'; toggleMarket(true); }

function spark(id) {
  const pts = Array.from({ length: 25 }, (_, i) => orbPrice(id, Date.now() - (24 - i) * 36e5));
  const lo = Math.min(...pts), hi = Math.max(...pts), up = pts[24] >= pts[0];
  return `<svg class="spark" viewBox="0 0 80 22" role="img" aria-label="Preço nas últimas 24 horas"><polyline fill="none" stroke="${up ? '#7ac87a' : '#d87a6a'}" stroke-width="1.5" points="${pts.map((v, i) => `${(i / 24) * 80},${(20 - ((v - lo) / (hi - lo || 1)) * 18).toFixed(1)}`).join(' ')}"/></svg>
    <span class="${up ? 'pos' : 'neg'}">${up ? '+' : ''}${((pts[24] / pts[0] - 1) * 100).toFixed(1)}%</span>`;
}
function orbsHTML() {
  return `<div class="mk-note">Orbes do inventário e do baú contam juntos. Taxa de ${MARKET_FEE * 100}% já descontada na venda.</div>
    <table class="ox"><thead><tr><th>Orbe</th><th>Você tem</th><th>24 h</th><th>Lote</th><th>Vender</th><th>Comprar</th></tr></thead><tbody>
    ${ORB_IDS.map((id) => `<tr><td><span class="lf-orb">${itemIcon(makeItem(id, 'currency', 1))}${BASE_BY_ID[id].name}</span></td><td>${owned(id)}</td><td class="ox-s">${spark(id)}</td><td>${LOT[id]}x</td>
      <td><button data-ox="${id}" data-side="sell" ${owned(id) < LOT[id] ? 'disabled' : ''}>${curIcon('gems')} ${lotSell(id)}</button></td>
      <td><button data-ox="${id}" data-side="buy" ${state.player.gems < lotBuy(id) ? 'disabled' : ''}>${curIcon('gems')} ${lotBuy(id)}</button></td></tr>`).join('')}</tbody></table>`;
}
function tradeOrb(id, side) {
  const n = LOT[id], name = `${n}x ${BASE_BY_ID[id].name}`;
  if (side === 'sell') {
    if (owned(id) < n) return hooks.toast('Orbes insuficientes.');
    let need = n;
    for (const { it, l } of pilesOf(id).sort((a, b) => a.it.stack - b.it.stack)) {
      const k = Math.min(need, it.stack);
      it.stack -= k; need -= k;
      if (!it.stack) l.splice(l.indexOf(it), 1);
      if (!need) break;
    }
    state.player.gems += lotSell(id);
    hooks.log(`Vendeu ${name} por ${lotSell(id)} gemas (simulado).`, '#c080ff');
  } else {
    const cost = lotBuy(id);
    if (state.player.gems < cost) return hooks.toast('Gemas insuficientes.');
    const it = makeItem(id, 'currency', 1); it.stack = n;
    if (!canFit(it)) return hooks.toast('Sem espaço no inventário.');
    state.player.gems -= cost;
    addToInventory(it);
    hooks.log(`Comprou ${name} por ${cost} gemas.`, '#c080ff');
  }
  hooks.onChange();
  render();
}

function buyHTML() {
  const m = state.market;
  const list = m.listings.filter((l) => filter === 'all' || (filter === 'gems' ? l.cur === 'gems' : filter === 'gold' ? l.cur === 'gold' : l.item.rarity === filter));
  const mins = Math.max(0, Math.ceil((m.nextGen - Date.now()) / 60000));
  return `
    <div class="mk-filters">
      ${[['all', 'Todos'], ['rare', 'Raros'], ['unique', 'Únicos'], ['gold', 'Em ouro'], ['gems', 'Em gemas']].map(([k, n]) => `<button data-filter="${k}" class="${filter === k ? 'on' : ''}">${n}</button>`).join('')}
      <span class="mk-note">Nova vitrine em ${mins} min</span>
      <button id="mk-refresh" title="Atualiza a vitrine agora">Atualizar (50 ouro)</button>
    </div>
    <div class="mk-list">${list.map((l) => card(l, `<button data-buy="${l.id}">Comprar</button>`)).join('') || '<div class="mk-empty">Nada nesse filtro.</div>'}</div>`;
}

function sellHTML() {
  const m = state.market;
  return `
    <div class="mk-filters">
      <button id="mk-list" class="primary">+ Anunciar item do inventário</button>
      <span class="mk-note">Taxa do mercado: ${Math.round(MARKET_FEE * 100)}% sobre a venda</span>
    </div>
    <div class="mk-list">${m.mine.map((l) => card(l, `<button data-cancel="${l.id}">Cancelar</button>`)).join('') || '<div class="mk-empty">Você não tem anúncios ativos.</div>'}</div>
    <div class="mk-hist"><div class="mk-h">Vendas recentes</div>
      ${m.history.map((h) => `<div>${h.name}: ${h.price} ${curName(h.cur)} → <b>+${h.net}</b></div>`).join('') || '<div class="mk-note">Nenhuma venda ainda.</div>'}
    </div>`;
}

function shopHTML() {
  const packs = [[100, 'R$ 4,90'], [550, 'R$ 24,90'], [1200, 'R$ 49,90'], [2600, 'R$ 99,90']];
  const vip = Date.now() < state.boosts.vipUntil;
  const left = (t) => (Date.now() < t ? `ativo, ${Math.ceil((t - Date.now()) / 60000)} min` : '');
  return `
    <div class="mk-h">Pacotes de Gemas</div>
    <div class="mk-packs">${packs.map(([g, p]) => `<button class="pack" data-pack="${g}" data-price="${p}"><span class="gem-ico big"></span><b>${g}</b><span>${p}</span></button>`).join('')}</div>
    <div class="mk-note">Na versão real, a compra passaria por um provedor de pagamento no servidor. Aqui o botão só adiciona gemas de teste.</div>
    <div class="mk-h">Gastar Gemas</div>
    <div class="mk-boosts">
      <button data-boost="vip"><b>VIP 30 dias</b><span>+25% XP e ouro</span><span>${curIcon('gems')} 300</span><i>${vip ? 'ativo' : ''}</i></button>
      <button data-boost="rarity"><b>Lanterna da Sorte (1h)</b><span>+50% raridade de itens</span><span>${curIcon('gems')} 40</span><i>${left(state.boosts.rarityUntil)}</i></button>
      <button data-boost="xp"><b>Tomo do Saber (1h)</b><span>+50% XP</span><span>${curIcon('gems')} 40</span><i>${left(state.boosts.xpUntil)}</i></button>
      <button data-boost="gold"><b>Trocar 10 gemas</b><span>por ${10 * GOLD_PER_GEM} de ouro</span><span>${curIcon('gems')} 10</span><i></i></button>
    </div>`;
}

function withdrawHTML() {
  return `
    <div class="mk-h">Saque de Gemas</div>
    <div class="withdraw">
      <p>No pokeidle.io as Gemas só existem quando alguém compra, e podem ser sacadas a partir de 1.000.</p>
      <p><b>Este protótipo não faz saque.</b> Para isso o jogo precisa antes de:</p>
      <ul>
        <li>Servidor com autoridade: drops, combate, inventário e mercado calculados no servidor. Hoje tudo roda no navegador e pode ser editado.</li>
        <li>Contas com login, antifraude e registro de cada transação.</li>
        <li>Provedor de pagamento para a entrada e um processo de saque com verificação de identidade.</li>
        <li>Revisão jurídica: dinheiro real dentro de jogo tem regras fiscais e de consumidor.</li>
      </ul>
      <button disabled>Sacar (indisponível no protótipo)</button>
    </div>`;
}

function buy(id) {
  const m = state.market;
  const l = m.listings.find((x) => x.id === id);
  if (!l) return;
  const bal = l.cur === 'gems' ? state.player.gems : state.player.gold;
  if (bal < l.price) return hooks.toast(`${curName(l.cur)} insuficiente.`);
  if (!canFit(l.item)) return hooks.toast('Sem espaço no inventário.');
  if (l.cur === 'gems') state.player.gems -= l.price; else state.player.gold -= l.price;
  addToInventory(l.item);
  m.listings = m.listings.filter((x) => x !== l);
  hooks.log(`Comprou ${itemDisplayName(l.item)} de ${l.seller}.`, '#80e080');
  hideTooltip();
  hooks.onChange();
  render();
}

function cancelListing(id) {
  const m = state.market;
  const l = m.mine.find((x) => x.id === id);
  if (!l) return;
  if (!addToInventory(l.item)) return hooks.toast('Sem espaço no inventário.');
  m.mine = m.mine.filter((x) => x !== l);
  hideTooltip();
  hooks.onChange();
  render();
}

function startListing() {
  toggleInventory(true);
  hooks.toast('Clique em um item do inventário para anunciar.');
  setPickHandler((item) => {
    setPickHandler(null);
    openListDialog(item);
  });
}

function openListDialog(item) {
  const fair = marketValue(item);
  const dlg = document.createElement('div');
  dlg.className = 'modal';
  dlg.innerHTML = `<div class="modal-box">
    <div class="panel-title"><span>Anunciar item</span></div>
    <div class="ld-row"><div class="mk-ico" style="width:60px">${itemIcon(item)}</div>
      <div><div style="color:${RARITIES[item.rarity].color}">${itemDisplayName(item)}</div>
      <div class="mk-note">Valor estimado: ${fair} ouro (~${Math.max(1, Math.round(fair / GOLD_PER_GEM))} gemas)</div></div></div>
    <label>Preço <input type="number" min="1" id="ld-price" value="${fair}"></label>
    <label>Moeda <select id="ld-cur"><option value="gold">Ouro</option><option value="gems">Gemas</option></select></label>
    <div class="mk-note">Preços acima do valor estimado demoram mais para vender. Taxa de ${Math.round(MARKET_FEE * 100)}% na venda.</div>
    <div class="modal-actions"><button id="ld-ok" class="primary">Anunciar</button><button id="ld-no">Cancelar</button></div>
  </div>`;
  document.body.appendChild(dlg);
  const cur = dlg.querySelector('#ld-cur'), price = dlg.querySelector('#ld-price');
  cur.onchange = () => { price.value = cur.value === 'gems' ? Math.max(1, Math.round(fair / GOLD_PER_GEM)) : fair; };
  dlg.querySelector('#ld-no').onclick = () => dlg.remove();
  dlg.querySelector('#ld-ok').onclick = () => {
    const p = Math.max(1, Math.floor(+price.value || 0));
    if (!state.inventory.includes(item)) { dlg.remove(); return; }
    removeFromInventory(item.uid);
    state.market.mine.push({ id: newUid(), item, price: p, cur: cur.value, listedAt: Date.now() });
    hooks.log(`Anunciou ${itemDisplayName(item)} por ${p} ${curName(cur.value)}.`, '#c0c0c0');
    dlg.remove();
    tab = 'sell';
    hooks.onChange();
    render();
  };
}

function buyPack(gems, price) {
  hooks.confirm(`Modo demonstração: nenhum pagamento real será feito.\nAdicionar ${gems} gemas de teste (pacote de ${price})?`, () => {
    state.player.gems += gems;
    hooks.log(`+${gems} gemas de teste adicionadas.`, '#c080ff');
    hooks.onChange();
    render();
  });
}

function buyBoost(kind) {
  const cost = { vip: 300, rarity: 40, xp: 40, gold: 10 }[kind];
  if (state.player.gems < cost) return hooks.toast('Gemas insuficientes.');
  state.player.gems -= cost;
  const now = Date.now();
  const ext = (t, ms) => Math.max(now, t) + ms;
  if (kind === 'vip') state.boosts.vipUntil = ext(state.boosts.vipUntil, 30 * 864e5);
  if (kind === 'rarity') state.boosts.rarityUntil = ext(state.boosts.rarityUntil, 36e5);
  if (kind === 'xp') state.boosts.xpUntil = ext(state.boosts.xpUntil, 36e5);
  if (kind === 'gold') state.player.gold += 10 * GOLD_PER_GEM;
  markDirty();
  hooks.onChange();
  render();
}
