// Escolha de classe: três figuras lado a lado e os detalhes da que estiver marcada.
import { HEROES, HERO_IDS } from '../data/classes.js';
import { SKILLS } from '../data/skills.js';
import { BASE_BY_ID, BASES } from '../data/items.js';
import { playerSheet } from '../gfx/sprites.js';
import { tex, texUrl } from '../gfx/textures.js';
import { crop } from './skin.js';
import { itemIcon } from './icons.js';

// Quadro de 192 x 256 com os pés a 12 px da base: a ilustração ou, sem ela, o boneco do jogo ampliado
function figure(id) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), art = tex('interface/classe_' + id);
  c.width = 192; c.height = 256;
  g.imageSmoothingEnabled = false;
  if (art) { g.drawImage(art, 0, 0); return c; }
  const eq = Object.fromEntries(Object.entries(HEROES[id].equip).map(([s, b]) => [s, { base: b, rarity: 'normal' }]));
  const sh = playerSheet(eq, id), k = 5;
  g.drawImage(sh.img, 0, 0, sh.fw, sh.fh, 82 - sh.ox * k, 244 - sh.oy * k, sh.fw * k, sh.fh * k);
  return c;
}

export function chooseClass(onPick, onCancel) {
  const dlg = document.createElement('div');
  dlg.className = 'modal';
  dlg.innerHTML = `<div class="modal-box pick" role="dialog" aria-label="Escolha a classe">
    <h2>Escolha sua classe</h2>
    <div class="pick-stage" role="radiogroup" aria-label="Classe">${HERO_IDS.map((id) => `<button role="radio" data-id="${id}" style="--c:${HEROES[id].color}"><b>${HEROES[id].name}</b></button>`).join('')}</div>
    <div class="pick-info" aria-live="polite"></div>
    <div class="modal-actions"><button class="primary" id="pick-go"></button>${onCancel ? '<button id="pick-no">Voltar</button>' : ''}</div></div>`;
  const stage = dlg.querySelector('.pick-stage'), info = dlg.querySelector('.pick-info'), go = dlg.querySelector('#pick-go');
  if (tex('interface/classes_fundo')) stage.style.backgroundImage = `url(${texUrl('interface/classes_fundo')})`;
  const opts = [...stage.children];
  for (const b of opts) b.prepend(figure(b.dataset.id));
  let cur;
  const select = (id, focus) => {
    cur = id;
    const h = HEROES[id];
    for (const b of opts) { const on = b.dataset.id === id; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); }
    const emblem = crop('classes_emblemas', HERO_IDS.indexOf(id) * 48, 0, 48, 48);
    const gems = BASES.filter((b) => b.cls === 'gem' && SKILLS[b.skill].attr === h.attr);
    info.innerHTML = `
      <p class="pick-who">${h.who} ${h.how}</p>
      <dl><dt>Atributo</dt><dd style="color:${h.color}">${h.attrName}</dd>
        <dt>Bônus</dt><dd>${h.bonus()}</dd>
        <dt>Começa com</dt><dd>${Object.values(h.equip).map((b) => BASE_BY_ID[b].name).join(', ')}</dd>
        <dt>Habilidades</dt><dd class="pick-gems">${gems.map((b) => `<span>${itemIcon({ base: b.id })}${b.name}</span>`).join('')}</dd></dl>
      <p class="pick-note">Qualquer classe usa qualquer item e qualquer gema. A classe não muda depois, mas você pode ter outros personagens.</p>`;
    if (emblem) { emblem.className = 'pick-emblem'; info.prepend(emblem); }
    go.textContent = `Jogar de ${h.name}`;
  };
  opts.forEach((b, i) => {
    b.onclick = () => select(b.dataset.id);
    b.onkeydown = (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); select(opts[(i + d + opts.length) % opts.length].dataset.id, true); }
    };
  });
  go.onclick = () => { dlg.remove(); onPick(cur); };
  if (onCancel) dlg.querySelector('#pick-no').onclick = onCancel;
  document.body.appendChild(dlg);
  select(HERO_IDS[0], true);
}
