# Abismo de Cinzas: guia para o Claude

Responda em português do Brasil. ARPG idle de navegador, com RMT de orbes como objetivo final (referência de HUD e mercado: pokeidle.io; de itens: Path of Exile 2). Nomes e arte sempre originais.

## Estrutura
- Módulos ES puros, sem bundler nem dependências. `node server.js` serve na porta 5173.
- `src/game/balance.js`: todos os números de balanceamento. `game.js`: IA, combate, loot, acampamento. `state.js`: save, inventário, baú, filtro, atributos, passivas. `world.js`: mapa, névoa, desenho.
- `src/gfx/`: `raster.js` (volumes com luz viram pixel art), `models.js` (criaturas e objetos), `sprites.js` (folhas e tiles), `draw.js`.
- `texturas/`: 237 PNGs (prompts em `docs/prompts-texturas.md` e, para as classes, `docs/prompts-classes.md`). `gfx/textures.js` carrega tudo antes do jogo; se faltar um arquivo, `tex()` dá null e vale o desenho por código. `sprites.js` monta o exilado em camadas e troca os cinzas neutros pela cor do item; `hands.js` tem a posição das mãos por quadro. `ui/skin.js` recorta `interface/` em variáveis CSS (classes `tx-*`). Folhas de efeito em fundo preto usam composição `lighter`. O ciclo de caminhada das folhas é lido ao contrário (`FRAME.walk`).
- `src/data/classes.js`: Quebra-Ferro, Rastreadora (id `rastreador`) e Brasário; bônus em `BAL.hero`. A classe muda começo, bônus e entrada na árvore; qualquer uma usa qualquer item. `ui/classes.js` é a tela de escolha. `s.style` (`melee`, `bow`, `magic`) vem da arma e decide quais gemas funcionam (`skillFits`).
- `src/data/`: itens, habilidades, passivas. `src/ui/`: HUD, inventário, mercado, passivas, cards. `pixicons.js`: ícones do menu em pixel art. Visual do HUD: ferro e fuligem em pixels de 2px, Jacquard 24 nos títulos e Jersey 10 (múltiplos de 10px) no resto; laranja só para o que está ativo.
- No navegador, `window.__abismo` expõe `{ state, game, world, getStats }`.

## Regras do projeto
- Sem opção de acelerar o jogo. Drops de orbes devem ser difíceis.
- Progresso offline (página fechada) dá só XP e ouro, nunca orbes. Com a aba escondida o jogo continua normalmente.
- Mercado, gemas e saque são SIMULADOS. Dinheiro real só com servidor autoritativo, contas, provedor de pagamento e revisão jurídica.
- Depois de mexer em números, rode `CLASSE=<id> STALL=1 node tools/sim.mjs 36` para as três classes (`SEED=n` repete a partida). Metas: nível ~10 em 2 h, ~20 em 12 h, ~19 orbes/h, Exaltado 1 a 2 vezes em 36 h.

## Pendências
- Quebra-Ferro morre bem mais que as outras depois de 24 h (113 a 166 mortes em 36 h, contra 1 a 52).
- Servidor e contas (próximo passo sugerido), som, dificuldade do início (quase sem mortes antes de 24 h).
