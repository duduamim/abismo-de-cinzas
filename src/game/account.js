// Conta: entra, sai e mantém os personagens iguais no navegador e no servidor.
// O navegador salva primeiro; o servidor recebe depois. Sem servidor ou sem conta, o jogo funciona do mesmo jeito.
import * as store from './storage.js';

export const account = { user: null, online: false, state: '' }; // state: '', 'enviando', 'salvo', 'erro'
let onConflict = () => {}, busy = null, paused = false;

async function call(method, path, data, opts = {}) {
  const r = await fetch('/api/' + path, { method, headers: data ? { 'Content-Type': 'application/json' } : {}, body: data && JSON.stringify(data), ...opts });
  const out = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(out.erro || 'O servidor não respondeu.'), { status: r.status, rev: out.rev, level: out.level, savedAt: out.savedAt });
  return out;
}

// Traz do servidor o que estiver mais novo lá
async function pull(chars) {
  const ix = store.index(), remote = new Map(chars.map((c) => [c.id, c]));
  // apagado em outro aparelho e sem progresso local por enviar
  for (const c of ix.list) if (c.rev && !c.dirty && !remote.has(c.id)) store.dropChar(c.id);
  for (const c of chars) {
    const mine = ix.list.find((x) => x.id === c.id);
    if (mine && (mine.rev === c.rev || mine.dirty)) continue; // se os dois mudaram, o envio acusa o conflito
    const { data, rev } = await call('GET', 'personagens/' + c.id);
    store.storeChar(c.id, data, { rev, dirty: false });
  }
  const now = store.index();
  if (!now.active && now.list.length) { now.active = [...now.list].sort((a, b) => b.savedAt - a.savedAt)[0].id; store.saveIndex(now); }
}

export async function boot(conflict) {
  onConflict = conflict;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
  try {
    const me = await call('GET', 'eu', null, { signal: ctl.signal });
    account.online = true;
    account.user = me.user;
    if (me.user) { localStorage.setItem('abismo-conta', me.user); store.setScope(me.user); await pull(me.chars); account.state = 'salvo'; } else localStorage.removeItem('abismo-conta');
  } catch {
    // servidor fora do ar: quem já tinha entrado continua com a cópia deste navegador
    const user = localStorage.getItem('abismo-conta');
    if (user) { account.user = user; account.state = 'erro'; store.setScope(user); }
  }
  clearTimeout(t);
}

async function pushAll() {
  for (const c of store.index().list.filter((x) => x.dirty)) {
    const data = store.readChar(c.id);
    if (!data) continue;
    const at = c.savedAt;
    try {
      const { rev } = await call('PUT', 'personagens/' + c.id, { data, rev: c.rev || 0 });
      const ix = store.index(), now = ix.list.find((x) => x.id === c.id);
      if (now) { now.rev = rev; now.dirty = now.savedAt !== at; store.saveIndex(ix); }
    } catch (e) {
      if (e.status === 409) { paused = true; onConflict(c, e); }
      throw e;
    }
  }
}
export function push() {
  if (!account.user || paused) return Promise.resolve();
  if (busy) return busy;
  account.state = 'enviando';
  busy = pushAll().then(() => { account.online = true; account.state = 'salvo'; }, () => { account.state = 'erro'; }).finally(() => { busy = null; });
  return busy;
}
// Conflito: 'local' mantém este navegador, 'remoto' baixa a versão da conta
export async function resolve(c, rev, keep) {
  if (keep === 'local') {
    const ix = store.index(), mine = ix.list.find((x) => x.id === c.id);
    if (mine) { mine.rev = rev; store.saveIndex(ix); }
    paused = false;
    return push();
  }
  if (!rev) store.dropChar(c.id);
  else { const got = await call('GET', 'personagens/' + c.id); store.storeChar(c.id, got.data, { rev: got.rev, dirty: false }); }
  store.reload();
}

export async function enter(kind, user, pass, bring) {
  const me = await call('POST', kind, { user, pass });
  localStorage.setItem('abismo-conta', me.user);
  store.setScope(me.user);
  account.user = me.user;
  await pull(me.chars);
  if (bring) {
    for (const g of store.guestChars()) {
      const ix = store.index();
      if (ix.list.length >= store.MAX_CHARS) break;
      const data = store.readGuest(g.id);
      if (!data) continue;
      const { rev } = await call('PUT', 'personagens/' + g.id, { data, rev: 0 });
      store.storeChar(g.id, data, { rev, dirty: false });
      const now = store.index(); now.active = g.id; now.played = Date.now(); store.saveIndex(now);
      store.dropGuest(g.id); // só sai do visitante depois que o servidor confirmou
    }
  }
  store.reload();
}
export async function leave() {
  await push();
  if (account.state === 'erro') throw new Error('Não deu para enviar o progresso. Tente de novo quando o servidor voltar.');
  await call('POST', 'sair', {});
  localStorage.removeItem('abismo-conta');
  store.reload();
}
export async function remove(id) {
  if (account.user) await call('DELETE', 'personagens/' + id);
  store.dropChar(id);
}
