// Carrega os PNGs de texturas/. Se um arquivo faltar, tex() devolve null e quem chamou usa o desenho por código.
import { BASES, UNIQUES } from '../data/items.js';

const ROOT = new URL('../../texturas/', import.meta.url).href;
const imgs = new Map();
const names = (dir, list) => list.split(' ').map((n) => `${dir}/${n}.png`);
const FILES = [
  ...names('jogador', 'base armadura_gibao armadura_placas armadura_tunica cabeca_capuz cabeca_elmo cabeca_tiara cabeca_capa mao_espada mao_machado mao_maca mao_arco mao_escudo mao_foco'),
  ...names('criaturas', 'skeleton ghoul brute cultist wraith spider sentinel chefe_skeleton chefe_spider chefe_cultist chefe_wraith chefe_brute mercadora_ilsa'),
  ...['stone', 'swamp', 'marble', 'ice', 'void', 'camp'].flatMap((s) => names('cenarios', `${s}_chao ${s}_parede ${s}_topo`)),
  ...names('objetos', 'chest crate barrel brazier tent tomb urn stalag'),
  ...names('detalhes', 'bones skull rubble grass puddle mushroom snow blood candle crystal'),
  ...names('efeitos', 'portal chama_braseiro flecha esfera_ignea orbe_inimigo golpe_esmagador redemoinho brado nova_geada corrente_raios aviso_golpe feixe_loot anel_elite estados particulas_ar'),
  ...names('interface', 'moldura botoes espacos barras menu moedas minimapa cursores passivas_nos passivas_setores abertura'),
  // arte das classes (docs/prompts-classes.md)
  ...names('jogador', 'base_quebraferro base_rastreador base_brasario mao_cajado mao_varinha costas_aljava'),
  ...names('efeitos', 'fenda_rubra chuva_flechas armadilha_disparo passo_sombra veu_cinzas projetil_magico'),
  ...names('objetos', 'armadilha'),
  ...names('interface', 'classe_quebraferro classe_rastreador classe_brasario classes_fundo classes_emblemas passivas_inicio'),
  ...BASES.map((b) => `itens/${b.id}.png`),
  ...UNIQUES.map((u) => `itens/unicos/${u.id}.png`),
];

export const tex = (path) => imgs.get(path + '.png') || null;
export const texUrl = (path) => ROOT + path + '.png';
export const itemTex = (item) => { const u = item.unique && `itens/unicos/${item.unique}`; return u && tex(u) ? u : tex(`itens/${item.base}`) ? `itens/${item.base}` : null; };

// Espera todos os arquivos (ou `ms`). O que chegar depois do prazo entra em uso por onLate.
export function loadTextures(onLate, ms = 6000) {
  let late = false;
  const missing = [];
  const all = FILES.map((f) => new Promise((ok) => {
    const im = new Image();
    im.onload = () => { imgs.set(f, im); ok(); if (late) onLate(); };
    im.onerror = () => { missing.push(f); ok(); };
    im.src = ROOT + f;
  }));
  const done = Promise.all(all).then(() => { if (missing.length) console.warn(`Texturas ausentes (${missing.length}), usando o desenho por código:`, missing.join(', ')); });
  return Promise.race([done, new Promise((ok) => setTimeout(ok, ms))]).then(() => { late = true; });
}

// Recorte de uma folha como canvas (null se a folha não carregou)
export function cell(path, x, y, w, h) {
  const im = tex(path);
  if (!im) return null;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  c.getContext('2d').drawImage(im, x, y, w, h, 0, 0, w, h);
  return c;
}
