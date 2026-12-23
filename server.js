// Servidor sem dependências: node server.js  →  http://localhost:5173
// Entrega o jogo e guarda contas e personagens em dados/abismo.db (precisa do Node 22.13 ou mais novo;
// em versões antigas o jogo abre normalmente, só sem contas).
// HOST=0.0.0.0 aceita outros aparelhos da rede. SEGURO=1 quando houver HTTPS na frente. DADOS muda a pasta do banco.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT) || 5173, host = process.env.HOST || '127.0.0.1';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' };
// só o que o jogo usa sai pela rede: nada de .git, banco de dados ou código do servidor
const PUBLIC = ['src', 'texturas', 'tools'];

let api = null;
try {
  const { createApi } = await import('./server/api.js');
  api = createApi(process.env.DADOS || join(root, 'dados'), { secure: process.env.SEGURO === '1' });
} catch (e) { console.warn('Contas desligadas:', e.message); }

http.createServer(async (req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end('400'); return; }
  if (path.startsWith('/api/')) {
    if (api) await api(req, res, path.slice(5)); else res.writeHead(503, { 'Content-Type': types['.json'] }).end('{"erro":"Contas desligadas neste servidor."}');
    return;
  }
  if (path === '/') path = '/index.html';
  const file = normalize(join(root, path)), top = file.slice(root.length).split(sep)[0];
  if (!file.startsWith(root) || !(file === join(root, 'index.html') || PUBLIC.includes(top)) || path.includes('\0')) { res.writeHead(404).end('404'); return; }
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN' });
    res.end(data);
  } catch {
    res.writeHead(404).end('404');
  }
}).listen(port, host, () => console.log(`Abismo de Cinzas rodando em http://localhost:${port}${api ? '' : ' (sem contas)'}`));
