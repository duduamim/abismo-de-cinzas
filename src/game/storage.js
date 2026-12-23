// Personagens guardados neste navegador. Cada conta tem a sua lista; sem conta, vale a lista do visitante.
// index = { active, played, list: [{ id, name, cls, level, savedAt, rev, dirty }] }
//   rev: versão que o servidor conhece · dirty: tem progresso que ainda não subiu
const OLD_KEY = 'abismo-idle-save-v1'; // save único, de antes dos vários personagens (fica guardado como cópia)
export const MAX_CHARS = 6;
let scope = '', closed = false;

const indexKey = () => 'abismo-personagens' + scope, charKey = (id, sc = scope) => `abismo-save:${id}${sc}`;
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
const describe = (s) => ({ name: s.player.name, cls: s.player.cls || 'quebraferro', level: s.player.level, savedAt: s.lastSeen || 0 });

export const setScope = (user) => { scope = user ? '@' + user.toLowerCase() : ''; };
export function index() {
  let ix = read(indexKey());
  if (!ix) {
    ix = { active: null, played: 0, list: [] };
    const old = !scope && read(OLD_KEY);
    if (old?.player) {
      const id = newId();
      write(charKey(id), old);
      ix = { active: id, played: 0, list: [{ id, ...describe(old), rev: 0, dirty: true }] };
      write(indexKey(), ix);
    }
  }
  return ix;
}
export const saveIndex = (ix) => write(indexKey(), ix);
export const lastPlayed = () => index().played || 0;
export const readChar = (id) => read(charKey(id));
export const activeId = () => index().active;

let current = null; // personagem aberto nesta página
export function readActive() {
  const ix = index(), c = ix.list.find((x) => x.id === ix.active);
  current = c ? c.id : null;
  return c ? read(charKey(c.id)) : null;
}
export function startNew() { current = null; }
export function writeActive(state) {
  if (closed) return;
  const ix = index();
  let c = ix.list.find((x) => x.id === current);
  if (!c) {
    if (current) return; // foi apagado em outra aba
    current = newId();
    c = { id: current, rev: 0 };
    ix.list.push(c);
    ix.active = current;
  }
  write(charKey(current), state);
  Object.assign(c, describe(state), { dirty: true });
  ix.played = Date.now();
  saveIndex(ix);
}
// Troca de personagem recarregando a página: nada do anterior sobra na memória
export function open(id) {
  const ix = index();
  ix.active = id;
  saveIndex(ix);
  closed = true;
  location.reload();
}
export const reload = () => { closed = true; location.reload(); };
export function storeChar(id, data, meta) {
  const ix = index(), c = ix.list.find((x) => x.id === id) || ix.list[ix.list.push({ id }) - 1];
  write(charKey(id), data);
  Object.assign(c, describe(data), meta);
  saveIndex(ix);
}
export function dropChar(id) {
  const ix = index();
  ix.list = ix.list.filter((x) => x.id !== id);
  if (ix.active === id) ix.active = [...ix.list].sort((a, b) => b.savedAt - a.savedAt)[0]?.id || null;
  localStorage.removeItem(charKey(id));
  saveIndex(ix);
}
// Lista do visitante, para levar a uma conta
export const guestChars = () => (read('abismo-personagens')?.list || []);
export const readGuest = (id) => read(charKey(id, ''));
export function dropGuest(id) { const s = scope; scope = ''; dropChar(id); scope = s; }
