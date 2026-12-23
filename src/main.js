import { World, clearTiles, themeFor } from './game/world.js';
import { initSound } from './audio/sound.js';
import { loadTextures } from './gfx/textures.js';
import { clearArt } from './gfx/sprites.js';
import { applySkin } from './ui/skin.js';
import { Game, bus } from './game/game.js';
import { state, load, save, newCharacter, getStats } from './game/state.js';
import { initInventory, toggleInventory, toggleStash, render as renderInventory, fmtNum, stowHeld } from './ui/inventory.js';
import { initMarket, toggleMarket, marketTick } from './ui/market.js';
import { initHud, refresh, frame, drawMinimap, addLog, toast, confirmDialog, infoDialog, introArt, toggleChar, toggleFilter, toggleOptions, addDrop } from './ui/hud.js';
import { chooseClass } from './ui/classes.js';
import { initPassives, togglePassives } from './ui/passives.js';
import { initRoster, openRoster, showConflict } from './ui/roster.js';
import { boot, push } from './game/account.js';
import * as store from './game/storage.js';

await Promise.all([loadTextures(() => { clearArt(); clearTiles(); applySkin(); }), boot(showConflict)]);
applySkin();

const world = new World(document.getElementById('scene'));
const game = new Game(world);

const hadSave = load();
if (!hadSave) newCharacter();

const hooks = {
  log: addLog,
  toast,
  confirm: confirmDialog,
  onChange: () => { refresh(); renderInventory(); },
  onStashOpen: () => toggleMarket(false),
};
initInventory(hooks);
initMarket(hooks);
initPassives(hooks);
initHud(game, { openRoster });
initRoster({ confirm: confirmDialog, toast, stow: stowHeld });

bus.on('log', ({ text, color }) => addLog(text, color));
bus.on('inventory', () => { renderInventory(); refresh(); });
bus.on('drop', addDrop);
bus.on('levelup', () => refresh());
bus.on('map', () => refresh());
initSound(bus, () => (game.inTown ? 'camp' : themeFor(state.area.level).style));

// O jogo fica parado enquanto a classe não for escolhida
let choosing = false;
function newGame(first) {
  choosing = true;
  store.startNew();
  const others = [...store.index().list].sort((a, b) => b.savedAt - a.savedAt)[0];
  chooseClass((cls) => {
    newCharacter(cls);
    game.startMap();
    choosing = false;
    save();
    refresh(); renderInventory();
    push();
    if (first === true) welcome();
  }, others ? () => store.open(others.id) : null);
}
game.startMap();
if (!hadSave) newGame(!store.index().list.length);
function welcome() {
  infoDialog(`${introArt()}
    <p>Seu exilado explora sozinho: anda pela névoa, enfrenta o que aparece e recolhe o loot.</p>
    <p>Você cuida do equipamento, do inventário e do mercado.</p>
    <ul><li><b>I</b> inventário · <b>B</b> baú · <b>L</b> filtro · <b>C</b> atributos · <b>P</b> passivas · <b>M</b> mercado</li>
    <li>Cada nível dá um ponto na árvore de passivas</li>
    <li>Coloque gemas nos espaços de Habilidades do inventário: o exilado usa sozinho</li>
    <li>Com o inventário cheio, ele abre um portal, guarda tudo no baú e volta</li>
    <li>Passe o mouse nos itens e nos rótulos do chão para ver o card</li>
    <li>Botão direito num orbe e depois clique num item para usá-lo</li>
    <li>Roda do mouse aproxima e afasta a câmera</li></ul>`, 'intro');
}

// ---------- Progresso offline ----------
function grantOffline(ms) {
  const secs = Math.min(ms / 1000, 8 * 3600);
  if (secs < 60 || (!state.rates.xp && !state.rates.gold)) return;
  const eff = 0.5;
  const xp = Math.round(state.rates.xp * secs * eff);
  const gold = Math.round(state.rates.gold * secs * eff);
  game.gainXp(xp);
  state.player.gold += gold;
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60);
  infoDialog(`<h2>Enquanto você estava fora</h2>
    <p>Seu exilado continuou caçando por ${h ? h + 'h ' : ''}${m}min (50% de eficiência).</p>
    <p><b style="color:#ffe08a">+${fmtNum(xp)} XP</b> · <b style="color:#e0c060">+${fmtNum(gold)} ouro</b></p>`);
  refresh();
}
if (hadSave) grantOffline(Date.now() - state.lastSeen);

window.addEventListener('beforeunload', () => { stowHeld(); save(); });

// ---------- Teclado ----------
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || document.querySelector('.modal')) return;
  const k = e.key.toLowerCase();
  if (k === 'i') toggleInventory();
  else if (k === 'm') toggleMarket();
  else if (k === 'c') toggleChar();
  else if (k === 'b') toggleStash();
  else if (k === 'l') toggleFilter();
  else if (k === 'p') togglePassives();
  else if (k === 'o') toggleOptions();
});

// ---------- Loop ----------
// O jogo anda pelo relógio: em segundo plano, um timer continua a simulação (com drops de verdade).
// Só uma pausa longa (PC suspenso) vira progresso offline.
const STEP = 0.05, MAX_CATCHUP = 180;
let last = performance.now();
let slow = 0, mini = 0, autosave = 0, mk = 0, rate = 0;
function advance(now) {
  let dt = Math.max(0, (now - last) / 1000);
  last = now;
  if (choosing) return 0;
  if (dt > MAX_CATCHUP) { grantOffline((dt - MAX_CATCHUP) * 1000); dt = MAX_CATCHUP; }
  const total = dt;
  if (dt <= 0.1) game.update(dt); else while (dt > 0) { game.update(Math.min(STEP, dt)); dt -= STEP; }
  slow += total; mini += total; autosave += total; mk += total; rate += total;
  if (mk > 4) { mk = 0; marketTick(); }
  if (rate > 30) { rate = 0; game.sampleRates(); }
  if (autosave > 30) { autosave = 0; save(); push(); }
  return total;
}
function loop(now) {
  requestAnimationFrame(loop);
  const dt = advance(now);
  world.render(game, Math.min(0.1, dt));
  frame();
  if (slow > 0.5) { slow = 0; refresh(); }
  if (mini > 0.25) { mini = 0; drawMinimap(); }
}
requestAnimationFrame(loop);
setInterval(() => { if (document.hidden) advance(performance.now()); }, 1000);
document.addEventListener('visibilitychange', () => { if (document.hidden && !choosing) { save(); push(); } });

// para depuração no console
window.__abismo = { state, game, world, getStats };
