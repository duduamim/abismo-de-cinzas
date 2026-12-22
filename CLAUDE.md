# Abismo de Cinzas: guia para o Claude

Responda em português do Brasil. ARPG idle de navegador, com RMT de orbes como objetivo final (referência de HUD e mercado: pokeidle.io; de itens: Path of Exile 2). Nomes e arte sempre originais.

## Estrutura
- Módulos ES puros, sem bundler nem dependências. `node server.js` serve na porta 5173.
- `src/game/balance.js`: todos os números de balanceamento. `game.js`: IA, combate, loot, acampamento. `state.js`: save, inventário, baú, filtro, atributos, passivas. `world.js`: mapa, névoa, desenho.
- `src/gfx/`: `raster.js` (volumes com luz viram pixel art), `models.js` (criaturas e objetos), `sprites.js` (folhas e tiles), `draw.js`.
- `src/data/`: itens, habilidades, passivas. `src/ui/`: HUD, inventário, mercado, passivas, cards.
- No navegador, `window.__abismo` expõe `{ state, game, world, getStats }`.

## Regras do projeto
- Sem opção de acelerar o jogo. Drops de orbes devem ser difíceis.
- Progresso offline (página fechada) dá só XP e ouro, nunca orbes. Com a aba escondida o jogo continua normalmente.
- Mercado, gemas e saque são SIMULADOS. Dinheiro real só com servidor autoritativo, contas, provedor de pagamento e revisão jurídica.
- Depois de mexer em números, rode `STALL=1 node tools/sim.mjs 36`. Metas: nível ~10 em 2 h, ~20 em 12 h, ~19 orbes/h, Exaltado 1 a 2 vezes em 36 h.

## Pendências
- Servidor e contas (próximo passo sugerido), som, dificuldade do início (quase sem mortes antes de 24 h).
