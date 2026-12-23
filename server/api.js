// Contas e personagens. Os saves ainda são calculados no navegador: o servidor guarda, mas NÃO confere o progresso.
// Por isso nada daqui pode valer dinheiro real antes de a simulação rodar no servidor.
import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { DatabaseSync } from 'node:sqlite';

const hashPass = promisify(scrypt);
const SCRYPT = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const sha = (t) => createHash('sha256').update(t).digest('hex');
const DAY = 86400000, SESSION = 30 * DAY, MAX_BODY = 2 * 1024 * 1024, MAX_CHARS = 6;
const CLASSES = ['quebraferro', 'rastreador', 'brasario'];

class Fail extends Error { constructor(status, msg, extra) { super(msg); this.status = status; this.extra = extra; } }

export function createApi(dir, { secure = false } = {}) {
  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(join(dir, 'abismo.db'));
  db.exec(`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS contas (id INTEGER PRIMARY KEY, nome TEXT NOT NULL UNIQUE COLLATE NOCASE, sal BLOB NOT NULL, senha BLOB NOT NULL, criada INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS sessoes (token TEXT PRIMARY KEY, conta INTEGER NOT NULL REFERENCES contas(id) ON DELETE CASCADE, expira INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS personagens (conta INTEGER NOT NULL REFERENCES contas(id) ON DELETE CASCADE, id TEXT NOT NULL, nome TEXT NOT NULL, classe TEXT NOT NULL,
      nivel INTEGER NOT NULL, rev INTEGER NOT NULL, salvo INTEGER NOT NULL, dados TEXT NOT NULL, PRIMARY KEY (conta, id));`);
  const q = Object.fromEntries(Object.entries({
    account: 'SELECT * FROM contas WHERE nome = ?',
    addAccount: 'INSERT INTO contas (nome, sal, senha, criada) VALUES (?, ?, ?, ?)',
    addSession: 'INSERT INTO sessoes VALUES (?, ?, ?)',
    session: 'SELECT c.id, c.nome FROM sessoes s JOIN contas c ON c.id = s.conta WHERE s.token = ? AND s.expira > ?',
    endSession: 'DELETE FROM sessoes WHERE token = ?', clean: 'DELETE FROM sessoes WHERE expira < ?',
    chars: 'SELECT id, nome, classe, nivel, rev, salvo FROM personagens WHERE conta = ? ORDER BY salvo DESC',
    char: 'SELECT rev, nivel, salvo, dados FROM personagens WHERE conta = ? AND id = ?',
    put: `INSERT INTO personagens VALUES (?, ?, ?, ?, ?, 1, ?, ?) ON CONFLICT (conta, id) DO UPDATE SET nome = excluded.nome, classe = excluded.classe, nivel = excluded.nivel, rev = rev + 1, salvo = excluded.salvo, dados = excluded.dados`,
    del: 'DELETE FROM personagens WHERE conta = ? AND id = ?',
  }).map(([k, s]) => [k, db.prepare(s)]));
  q.clean.run(Date.now());

  // freio contra adivinhação de senha: tentativas por chave a cada 15 min
  const tries = new Map();
  setInterval(() => { const n = Date.now(); for (const [k, t] of tries) if (t.until < n) tries.delete(k); }, 60000).unref();
  const limit = (key, max) => {
    const n = Date.now(), t = tries.get(key);
    if (!t || t.until < n) { tries.set(key, { n: 1, until: n + 15 * 60000 }); return; }
    if (++t.n > max) throw new Fail(429, 'Muitas tentativas. Espere 15 minutos.');
  };

  const cookie = (token, age) => `sessao=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${secure ? '; Secure' : ''}`;
  const tokenOf = (req) => /(?:^|;\s*)sessao=([\w-]+)/.exec(req.headers.cookie || '')?.[1];
  const userOf = (req) => { const t = tokenOf(req); return t ? q.session.get(sha(t), Date.now()) : undefined; };
  const login = (id) => { const t = randomBytes(32).toString('base64url'); q.addSession.run(sha(t), id, Date.now() + SESSION); return { 'Set-Cookie': cookie(t, SESSION / 1000) }; };
  const list = (id) => q.chars.all(id).map((c) => ({ id: c.id, name: c.nome, cls: c.classe, level: c.nivel, rev: c.rev, savedAt: c.salvo }));

  async function body(req) {
    // exigir JSON e a mesma origem impede que outro site envie pedidos em nome do jogador
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) throw new Fail(415, 'Envie JSON.');
    const parts = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > MAX_BODY) throw new Fail(413, 'Save grande demais.'); parts.push(c); }
    try { const b = JSON.parse(Buffer.concat(parts).toString('utf8')); if (b && typeof b === 'object') return b; } catch { /* cai no erro abaixo */ }
    throw new Fail(400, 'Pedido inválido.');
  }

  const routes = {
    'GET eu': (req) => { const u = userOf(req); return u ? { user: u.nome, chars: list(u.id) } : { user: null }; },
    'POST cadastro': async (req, b) => {
      const name = String(b.user ?? '').trim(), pass = String(b.pass ?? '');
      if (!/^[\p{L}\p{N}_-]{3,20}$/u.test(name)) throw new Fail(400, 'O nome precisa ter de 3 a 20 letras, números, _ ou -.');
      if (pass.length < 8 || pass.length > 200) throw new Fail(400, 'A senha precisa ter pelo menos 8 caracteres.');
      limit('cad ' + req.socket.remoteAddress, 20);
      if (q.account.get(name)) throw new Fail(409, 'Já existe uma conta com esse nome.');
      const salt = randomBytes(16), hash = await hashPass(pass, salt, 64, SCRYPT);
      let id;
      try { id = q.addAccount.run(name, salt, hash, Date.now()).lastInsertRowid; } catch { throw new Fail(409, 'Já existe uma conta com esse nome.'); }
      return [{ user: name, chars: [] }, login(id)];
    },
    'POST entrar': async (req, b) => {
      const name = String(b.user ?? '').trim(), pass = String(b.pass ?? '').slice(0, 200), nm = name.toLowerCase().slice(0, 40), key = `ent ${req.socket.remoteAddress} ${nm}`;
      limit(key, 10); limit('nome ' + nm, 200); limit('ip ' + req.socket.remoteAddress, 60);
      const u = q.account.get(name);
      // calcula o hash mesmo sem conta, para o tempo de resposta não revelar quais nomes existem
      const hash = await hashPass(pass, u ? u.sal : Buffer.alloc(16), 64, SCRYPT);
      if (!u || !timingSafeEqual(hash, Buffer.from(u.senha))) throw new Fail(401, 'Nome ou senha errados.');
      tries.delete(key);
      return [{ user: u.nome, chars: list(u.id) }, login(u.id)];
    },
    'POST sair': (req) => { const t = tokenOf(req); if (t) q.endSession.run(sha(t)); return [{ ok: true }, { 'Set-Cookie': cookie('', 0) }]; },
  };

  function character(req, id, b) {
    const u = userOf(req);
    if (!u) throw new Fail(401, 'Entre na sua conta.');
    if (!/^[a-z0-9]{8,32}$/.test(id)) throw new Fail(400, 'Personagem inválido.');
    const cur = q.char.get(u.id, id);
    if (req.method === 'GET') { if (!cur) throw new Fail(404, 'Personagem não encontrado.'); return { rev: cur.rev, data: JSON.parse(cur.dados) }; }
    if (req.method === 'DELETE') { q.del.run(u.id, id); return { ok: true }; }
    if (req.method !== 'PUT') throw new Fail(405, 'Método inválido.');
    const p = b.data?.player;
    if (!p || !CLASSES.includes(p.cls) || !Number.isInteger(p.level) || p.level < 1 || p.level > 200 || !Array.isArray(b.data.inventory) || !b.data.stash) throw new Fail(400, 'Save inválido.');
    // rev é a versão que o navegador conhecia: se outra máquina salvou depois, quem decide é o jogador
    if ((cur?.rev || 0) !== (b.rev || 0)) throw new Fail(409, 'Este personagem foi salvo em outro aparelho.', { rev: cur?.rev || 0, level: cur?.nivel, savedAt: cur?.salvo });
    if (!cur && q.chars.all(u.id).length >= MAX_CHARS) throw new Fail(400, `Limite de ${MAX_CHARS} personagens.`);
    q.put.run(u.id, id, String(p.name || '').slice(0, 24), p.cls, p.level, Date.now(), JSON.stringify(b.data));
    return { rev: (cur?.rev || 0) + 1 };
  }

  return async function api(req, res, path) {
    let status = 200, out, head = {};
    try {
      const origin = req.headers.origin;
      if (origin && URL.parse(origin)?.host !== req.headers.host) throw new Fail(403, 'Origem não permitida.');
      const b = req.method === 'POST' || req.method === 'PUT' ? await body(req) : null;
      const route = routes[`${req.method} ${path}`], id = /^personagens\/([^/]+)$/.exec(path)?.[1];
      if (!route && !id) throw new Fail(404, 'Não encontrado.');
      out = route ? await route(req, b) : character(req, id, b);
      if (Array.isArray(out)) [out, head] = out;
    } catch (e) {
      status = e.status || 500; out = { erro: e.status ? e.message : 'Erro no servidor.', ...e.extra };
      if (!e.status) console.error(e);
      if (status === 413) head = { Connection: 'close' };
    }
    if (res.destroyed) return;
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...head });
    res.end(JSON.stringify(out));
  };
}
