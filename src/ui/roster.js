// Personagens e conta: lista para trocar, criar e apagar, e o formulário de entrada.
import { HEROES, HERO_IDS } from '../data/classes.js';
import * as store from '../game/storage.js';
import { account, enter, leave, remove, resolve } from '../game/account.js';
import { state, save } from '../game/state.js';
import { crop } from './skin.js';

let hooks = {};
export const initRoster = (h) => { hooks = h; };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return !t || m < 2 ? 'agora há pouco' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.floor(m / 60)} h` : `há ${Math.floor(m / 1440)} d`; };

function modal(cls, label, html) {
  const dlg = document.createElement('div');
  dlg.className = 'modal';
  dlg.innerHTML = `<div class="modal-box ${cls}" role="dialog" aria-label="${label}">${html}</div>`;
  document.body.appendChild(dlg);
  dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dlg.querySelector('[data-close]')) dlg.remove(); e.stopPropagation(); });
  dlg.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => dlg.remove()));
  return dlg;
}
const STATUS = { '': '', enviando: 'Enviando progresso...', salvo: 'Progresso guardado na conta.', erro: 'Sem contato com o servidor. O progresso está salvo neste navegador.' };

export function openRoster() {
  if (document.querySelector('.roster')) return;
  hooks.stow(); save();
  const ix = store.index(), list = [...ix.list].sort((a, b) => b.savedAt - a.savedAt);
  const dlg = modal('roster', 'Personagens', `<h2>Personagens</h2>
    <div class="ro-acc">${account.user ? `<span>Conta <b>${esc(account.user)}</b><small>${STATUS[account.state]}</small></span><button id="ro-out">Sair da conta</button>`
    : account.online ? '<span>Sem conta<small>Os personagens ficam só neste navegador.</small></span><button id="ro-in">Entrar ou criar conta</button>'
      : '<span>Sem conta<small>Este servidor está sem contas. Os personagens ficam só neste navegador.</small></span>'}</div>
    <ul class="ro-list">${list.map((c) => {
    const on = c.id === ix.active, h = HEROES[c.cls] || HEROES.quebraferro;
    return `<li class="${on ? 'on' : ''}" data-id="${c.id}"><span class="ro-emb"></span><span class="ro-who"><b style="color:${h.color}">${h.name}</b><small>Nível ${+c.level || 1}, ${on ? 'jogando agora' : ago(c.savedAt)}</small></span>
      ${on ? '' : '<button data-act="play">Jogar</button>'}<button data-act="del" class="danger" aria-label="Apagar ${h.name}">Apagar</button></li>`;
  }).join('')}</ul>
    <p class="pick-note">Cada personagem tem o próprio baú, ouro e orbes. Só o que está aberto progride.</p>
    <div class="modal-actions">${list.length < store.MAX_CHARS ? '<button class="primary" id="ro-new">Novo personagem</button>' : `<span class="pick-note">Limite de ${store.MAX_CHARS} personagens.</span>`}<button data-close>Voltar ao jogo</button></div>`);
  dlg.querySelectorAll('.ro-list li').forEach((li, i) => {
    const e = crop('classes_emblemas', Math.max(0, HERO_IDS.indexOf(list[i].cls)) * 48, 0, 48, 48);
    if (e) li.querySelector('.ro-emb').append(e);
    li.querySelector('[data-act=play]')?.addEventListener('click', () => store.open(list[i].id));
    li.querySelector('[data-act=del]').onclick = () => hooks.confirm(`Apagar ${(HEROES[list[i].cls] || HEROES.quebraferro).name}, nível ${+list[i].level || 1}, com todos os itens? Isso não pode ser desfeito.`, async () => {
      try { await remove(list[i].id); } catch (err) { hooks.toast(err.message); return; }
      if (list[i].id === ix.active) store.reload(); else { dlg.remove(); openRoster(); }
    });
  });
  const on = (id, fn) => { const b = dlg.querySelector(id); if (b) b.onclick = fn; };
  on('#ro-new', () => store.open(null));
  on('#ro-in', () => { dlg.remove(); openLogin(); });
  on('#ro-out', async (e) => { e.target.disabled = true; try { await leave(); } catch (err) { hooks.toast(err.message); e.target.disabled = false; } });
  dlg.querySelector('[data-close]').focus();
}

export function openLogin() {
  const guests = store.guestChars().length;
  const dlg = modal('login', 'Conta', `<h2>Sua conta</h2>
    <p>Com uma conta, seus personagens abrem em qualquer navegador que use este servidor.</p>
    <form>
      <label>Nome <input name="user" autocomplete="username" minlength="3" maxlength="20" required></label>
      <label>Senha <input name="pass" type="password" autocomplete="current-password" minlength="8" maxlength="200" required></label>
      ${guests ? `<label class="chk"><input type="checkbox" name="bring" checked> Levar para a conta ${guests === 1 ? 'o personagem' : `os ${guests} personagens`} deste navegador</label>` : ''}
      <p class="login-err" role="alert"></p>
      <p class="pick-note">Guarde a senha: ainda não há como recuperar.</p>
      <div class="modal-actions"><button class="primary" value="entrar">Entrar</button><button value="cadastro">Criar conta</button><button type="button" data-close>Cancelar</button></div>
    </form>`);
  const f = dlg.querySelector('form'), err = dlg.querySelector('.login-err');
  f.onsubmit = async (e) => {
    e.preventDefault();
    const btns = f.querySelectorAll('button');
    btns.forEach((b) => (b.disabled = true)); err.textContent = '';
    hooks.stow(); save();
    try { await enter(e.submitter?.value || 'entrar', f.user.value, f.pass.value, f.bring?.checked); } catch (x) { err.textContent = x.status ? x.message : 'Sem contato com o servidor.'; btns.forEach((b) => (b.disabled = false)); }
  };
  f.user.focus();
}

// O mesmo personagem avançou em dois aparelhos: o jogador escolhe qual fica
export function showConflict(c, { rev, level, savedAt }) {
  const dlg = modal('login', 'Progresso diferente', `<h2>Dois progressos</h2>
    <p>${rev ? `${(HEROES[c.cls] || HEROES.quebraferro).name} também foi jogado em outro aparelho ou aba.` : 'Este personagem foi apagado em outro aparelho.'} Qual versão vale?</p>
    <p>Neste navegador: <b>nível ${state.player.level}</b>, salvo ${ago(c.savedAt)}.${rev ? `<br>Na conta: <b>nível ${+level}</b>, salvo ${ago(savedAt)}.` : ''}</p><p class="login-err" role="alert"></p>
    <div class="modal-actions"><button class="primary" data-k="local">Manter a deste navegador</button><button data-k="remoto">${rev ? 'Usar a da conta' : 'Apagar aqui também'}</button></div>`);
  dlg.querySelectorAll('[data-k]').forEach((b) => (b.onclick = async () => {
    try { await resolve(c, rev, b.dataset.k); dlg.remove(); } catch { dlg.querySelector('.login-err').textContent = 'Sem contato com o servidor. Tente de novo.'; }
  }));
}
