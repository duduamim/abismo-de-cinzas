# Abismo de Cinzas | As três classes em pixel art

**28 prompts · 5 etapas · 38 PNGs finais**

Este documento continua o pacote de texturas que já está no jogo (P001 a P125). Ele reúne o que foi decidido sobre as classes e traz um prompt para cada arte que ainda não existe. Nada do pacote anterior precisa ser refeito.

## O que enviar à outra IA

Anexe `texturas/referencia/estilo.png` e os arquivos indicados no bloco. Copie **um bloco por vez**. Não envie o documento inteiro como um único pedido de imagem.

> Aplique apenas o bloco que eu indicar. Use as imagens anexadas como referências visuais, não como elementos para colar na arte. Entregue o PNG no tamanho pedido, sem legenda. Se precisar de uma referência que ainda não recebeu, peça o arquivo pelo nome antes de mudar o desenho.

Se a outra IA conseguir ler arquivos e montar o pacote inteiro, como aconteceu com o anterior, anexe também a pasta `texturas/` e use este pedido:

> Leia o documento inteiro e a pasta de texturas anexada. Produza os 38 PNGs na ordem das etapas, com os nomes, tamanhos e recortes indicados, e entregue em um ZIP com a pasta `texturas/`. Use as imagens existentes só como referência e não as altere. No fim, liste os arquivos que conferiu e os que não ficaram como pedido.

## As três classes

Os nomes e números são provisórios. As três usam qualquer item do jogo: a classe muda o começo, o bônus próprio e o ponto de partida na árvore de passivas. Assim todo item encontrado continua tendo valor no mercado.

| | Quebra-Ferro | Rastreadora | Brasário |
|---|---|---|---|
| **Atributo** | Força | Destreza | Inteligência |
| **Cor** | Vermelho `#C84A3A` | Verde `#3AA84A` | Azul `#3A6AD8` |
| **Quem é** | Ferreiro que sobreviveu ao incêndio da própria forja | Caçadora que segue rastros nas cinzas | Quem guarda no corpo a última brasa de um templo |
| **Como luta** | Entra no meio dos inimigos e aguenta | Atira de longe e recua | Magias em área, frágil de perto |
| **Bônus próprio** | Recebe menos dano com inimigos por perto | Mantém distância enquanto atira | Parte da mana vira escudo de energia |
| **Equipamento inicial** | Clava Cravejada, Broquel de Madeira, gibão | Arco Curvo, Capuz Puído, gibão | Cajado de Freixo Queimado, Túnica de Acólito |
| **Primeira habilidade** | Golpe Esmagador | Flecha Fendida | Esfera Ígnea |
| **Setor na árvore** | Força | Destreza | Inteligência |

### Habilidades

São quatro espaços de habilidade, então cada classe fica com quatro gemas do seu atributo. As marcadas como **nova** precisam de arte.

| Classe | Habilidade | Situação | O que faz |
|---|---|---|---|
| Quebra-Ferro | Golpe Esmagador | pronta | Golpe forte em um inimigo |
| Quebra-Ferro | Redemoinho de Aço | pronta | Gira e atinge todos em volta |
| Quebra-Ferro | Brado de Guerra | pronta | Aumenta o dano por alguns segundos |
| Quebra-Ferro | Fenda Rubra | **nova** | Abre uma rachadura em linha reta e atinge quem estiver sobre ela |
| Rastreadora | Flecha Fendida | pronta | Várias flechas em inimigos diferentes |
| Rastreadora | Chuva de Flechas | **nova** | Flechas caem sobre uma área |
| Rastreadora | Armadilha de Espinhos | **nova** | Fica no chão e dispara quando um inimigo pisa |
| Rastreadora | Passo de Sombra | **nova** | Recuo rápido quando um inimigo encosta |
| Brasário | Esfera Ígnea | pronta | Bola de fogo que explode |
| Brasário | Nova de Geada | pronta | Onda de gelo em volta |
| Brasário | Corrente de Raios | pronta | Raio que salta entre inimigos |
| Brasário | Véu de Cinzas | **nova** | Redoma que absorve dano por alguns segundos |

### Armas novas

O Brasário não tinha arma própria: batia de perto entre as magias. Agora são duas opções, ambas de ataque à distância:

- **Cajado:** duas mãos, mais dano mágico. Ocupa 2 × 4 espaços no inventário.
- **Varinha:** uma mão, mais rápida, e deixa a outra livre para foco ou escudo. Ocupa 1 × 2 espaços.

## Regras que não podem mudar

- Os caminhos começam dentro de `texturas/`. Medidas em pixels, largura × altura. As folhas `folhas/P...` são intermediárias: recorte os ícones e salve com os nomes da tabela.
- **Corpos:** use as mesmas 36 poses de `jogador/base.png`. Se um ombro ou punho sair do lugar, as armaduras já prontas ficam desalinhadas.
- **Caminhada:** as colunas 5 a 12 estão na ordem inversa e o jogo já compensa isso. Copie a ordem da folha existente. Uma folha "corrigida" faria só essa classe andar para trás.
- **Cores fixas:** o jogo procura cores exatas para pintar luvas, botas e peças tingíveis. Confira se a exportação não criou tons intermediários.
- **Transparência:** PNG com alfa real. Magenta `#FF00FF` só como fundo temporário. Efeitos de luz ficam sobre preto puro.
- **Escala:** se a IA só gerar imagens grandes, peça um múltiplo inteiro do tamanho e reduza por vizinho mais próximo.

## Índice de produção

| Etapa | Intervalo | Prompts | PNGs finais |
|---|---|---:|---:|
| [1. Corpos das três classes](#classes-1) | P126 a P131 | 6 | 6 |
| [2. Armas e acessórios no corpo](#classes-2) | P132 a P134 | 3 | 3 |
| [3. Ícones de inventário](#classes-3) | P135 a P140 | 6 | 16 |
| [4. Efeitos das habilidades](#classes-4) | P141 a P147 | 7 | 7 |
| [5. Tela de escolha e árvore de passivas](#classes-5) | P148 a P153 | 6 | 6 |
| **Total** | P126 a P153 | **28** | **38** |

[Conferência final](#classes-fim)

**Por onde começar:** faça P126, P127 e P128 e veja os três lado a lado. Se as silhuetas e as cores funcionarem, siga na ordem.

<a id="classes-1"></a>

## 1. Corpos das três classes

Hoje existe um só corpo. Estes três usam as mesmas poses, então todas as armaduras, elmos e armas prontos continuam servindo. Faça primeiro as três poses paradas e aprove o visual; só depois gere as animações.

### P126 · 1.1 · Quebra-Ferro | corpo parado

**PNG:** `jogador/base_quebraferro_ref.png` · 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base_ref.png`

```text
Crie um único sprite de jogo em um quadro de 62 × 56 px: homem adulto de ombros firmes, cabeça raspada, barba ruiva curta e uma cicatriz de queimadura na têmpora. Camisa de linho sem mangas (#7A6450) com uma faixa de couro (#6B4E36) cruzada no peito e calça escura (#4A3C34). Botas gastas, sem capa, sem elmo e com as mãos vazias.
Em guarda, corpo inteiro em 3/4 voltado à direita. Mão da frente fechada como se segurasse um cabo. Corpo com cerca de 32 px de altura.
A silhueta precisa coincidir com a do corpo anexado, porque armaduras, elmos e armas prontos serão colocados por cima. O cabelo pode passar no máximo 2 px do contorno original da cabeça. Nada de tranças soltas, chifres ou enfeites para fora.
Cores que o jogo reconhece, use exatamente: pele, da sombra à luz, #4A2028, #9A4E3A, #DB9A74, #F2BE94. Botas, da sombra à luz, #201924, #30232A, #3A2C24, #674432, #966349. Cor do cabelo: #8A3A20.
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Não marque o pivô na imagem.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base_ref.png): use exatamente o mesmo tamanho, postura e posição das mãos e dos pés; troque só rosto, cabelo, pele e roupa.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P127 · 1.2 · Rastreadora | corpo parado

**PNG:** `jogador/base_rastreador_ref.png` · 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base_ref.png`

```text
Crie um único sprite de jogo em um quadro de 62 × 56 px: mulher adulta, ágil, pele negra, cabelo preto trançado rente à cabeça e uma marca de tinta verde sob os olhos. Camisa verde-musgo (#4A5638) de mangas curtas, pulseira de corda e calça escura (#4A3C34). Botas gastas, sem capa, sem elmo e com as mãos vazias.
Em guarda, corpo inteiro em 3/4 voltado à direita. Mão da frente fechada como se segurasse um cabo. Corpo com cerca de 32 px de altura.
A silhueta precisa coincidir com a do corpo anexado, porque armaduras, elmos e armas prontos serão colocados por cima. O cabelo pode passar no máximo 2 px do contorno original da cabeça. Nada de tranças soltas, chifres ou enfeites para fora.
Cores que o jogo reconhece, use exatamente: pele, da sombra à luz, #2A1622, #5A3226, #8A5638, #B87C50. Botas, da sombra à luz, #201924, #30232A, #3A2C24, #674432, #966349. Cor do cabelo: #1E1A22.
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Não marque o pivô na imagem.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base_ref.png): use exatamente o mesmo tamanho, postura e posição das mãos e dos pés; troque só rosto, cabelo, pele e roupa.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P128 · 1.3 · Brasário | corpo parado

**PNG:** `jogador/base_brasario_ref.png` · 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base_ref.png`

```text
Crie um único sprite de jogo em um quadro de 62 × 56 px: pessoa adulta de rosto fino, pele pálida e acinzentada, cabelo branco-cinza curto e queimado nas pontas, olhos com um ponto de brasa (#FF8A3C). Camisa simples roxo-escura (#4A3A5A), dedos sujos de fuligem e calça escura (#4A3C34). Botas gastas, sem capa, sem elmo e com as mãos vazias.
Em guarda, corpo inteiro em 3/4 voltado à direita. Mão da frente fechada como se segurasse um cabo. Corpo com cerca de 32 px de altura.
A silhueta precisa coincidir com a do corpo anexado, porque armaduras, elmos e armas prontos serão colocados por cima. O cabelo pode passar no máximo 2 px do contorno original da cabeça. Nada de tranças soltas, chifres ou enfeites para fora.
Cores que o jogo reconhece, use exatamente: pele, da sombra à luz, #3A2A3C, #7E6468, #C0A69C, #E2D0C0. Botas, da sombra à luz, #201924, #30232A, #3A2C24, #674432, #966349. Cor do cabelo: #B8B4B0.
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Não marque o pivô na imagem.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base_ref.png): use exatamente o mesmo tamanho, postura e posição das mãos e dos pés; troque só rosto, cabelo, pele e roupa.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P129 · 1.4 · Quebra-Ferro | animação

**PNG:** `jogador/base_quebraferro.png` · 1116 × 112 px · **Célula:** 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base.png` + `jogador/base_quebraferro_ref.png`

```text
Redesenhe a folha de animação da segunda referência com o personagem da terceira referência (Quebra-Ferro). Entregue 1116 × 112 px, 18 colunas × 2 linhas, 36 células de 62 × 56 px, sem divisórias.
Linha 1: frente em 3/4 para a direita. Linha 2: as mesmas ações vistas de costas, ainda para a direita. Não espelhe a primeira linha.
Colunas 1 a 4: respiração. Colunas 5 a 12: caminhada. Colunas 13 a 18: a mão da frente vai para trás da cabeça e desce num golpe; 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam.
Regra principal: cada quadro repete a pose do quadro correspondente da folha anexada, com ombros, punhos, cabeça e pés nos mesmos pixels. Não corrija nem reordene a caminhada, mesmo que ela pareça andar para trás: o jogo lê essas colunas na ordem inversa.
Mantenha as cores exatas de pele (#4A2028, #9A4E3A, #DB9A74, #F2BE94) e de bota (#201924, #30232A, #3A2C24, #674432, #966349).
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Sem zoom, rastros ou invasão da célula vizinha. Se não couber em uma saída, faça tiras de 4, 8 e 6 quadros por vista e una sem espaços.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base.png): copie a pose de cada quadro, na mesma posição da grade. Imagem 3 (jogador/base_quebraferro_ref.png): conserve a identidade, as proporções e as cores.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P130 · 1.5 · Rastreadora | animação

**PNG:** `jogador/base_rastreador.png` · 1116 × 112 px · **Célula:** 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base.png` + `jogador/base_rastreador_ref.png`

```text
Redesenhe a folha de animação da segunda referência com o personagem da terceira referência (Rastreadora). Entregue 1116 × 112 px, 18 colunas × 2 linhas, 36 células de 62 × 56 px, sem divisórias.
Linha 1: frente em 3/4 para a direita. Linha 2: as mesmas ações vistas de costas, ainda para a direita. Não espelhe a primeira linha.
Colunas 1 a 4: respiração. Colunas 5 a 12: caminhada. Colunas 13 a 18: a mão da frente vai para trás da cabeça e desce num golpe; 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam.
Regra principal: cada quadro repete a pose do quadro correspondente da folha anexada, com ombros, punhos, cabeça e pés nos mesmos pixels. Não corrija nem reordene a caminhada, mesmo que ela pareça andar para trás: o jogo lê essas colunas na ordem inversa.
Mantenha as cores exatas de pele (#2A1622, #5A3226, #8A5638, #B87C50) e de bota (#201924, #30232A, #3A2C24, #674432, #966349).
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Sem zoom, rastros ou invasão da célula vizinha. Se não couber em uma saída, faça tiras de 4, 8 e 6 quadros por vista e una sem espaços.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base.png): copie a pose de cada quadro, na mesma posição da grade. Imagem 3 (jogador/base_rastreador_ref.png): conserve a identidade, as proporções e as cores.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P131 · 1.6 · Brasário | animação

**PNG:** `jogador/base_brasario.png` · 1116 × 112 px · **Célula:** 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base.png` + `jogador/base_brasario_ref.png`

```text
Redesenhe a folha de animação da segunda referência com o personagem da terceira referência (Brasário). Entregue 1116 × 112 px, 18 colunas × 2 linhas, 36 células de 62 × 56 px, sem divisórias.
Linha 1: frente em 3/4 para a direita. Linha 2: as mesmas ações vistas de costas, ainda para a direita. Não espelhe a primeira linha.
Colunas 1 a 4: respiração. Colunas 5 a 12: caminhada. Colunas 13 a 18: a mão da frente vai para trás da cabeça e desce num golpe; 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam.
Regra principal: cada quadro repete a pose do quadro correspondente da folha anexada, com ombros, punhos, cabeça e pés nos mesmos pixels. Não corrija nem reordene a caminhada, mesmo que ela pareça andar para trás: o jogo lê essas colunas na ordem inversa.
Mantenha as cores exatas de pele (#3A2A3C, #7E6468, #C0A69C, #E2D0C0) e de bota (#201924, #30232A, #3A2C24, #674432, #966349).
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Sem zoom, rastros ou invasão da célula vizinha. Se não couber em uma saída, faça tiras de 4, 8 e 6 quadros por vista e una sem espaços.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base.png): copie a pose de cada quadro, na mesma posição da grade. Imagem 3 (jogador/base_brasario_ref.png): conserve a identidade, as proporções e as cores.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

<a id="classes-2"></a>

## 2. Armas e acessórios no corpo

Camadas transparentes que o jogo desenha por cima de qualquer um dos corpos. As partes em cinza recebem a cor do item equipado.

### P132 · 2.1 · Cajado

**PNG:** `jogador/mao_cajado.png` · 1116 × 112 px · **Célula:** 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base.png`

```text
Desenhe somente a camada de equipamento a seguir: cajado de duas mãos, haste de madeira nodosa quase da altura do personagem e, na ponta, uma garra de metal que segura uma pedra.
Entregue uma folha de 1116 × 112 px, sem divisórias, com 18 colunas × 2 linhas e células de 62 × 56 px. Use o alinhamento exato do corpo anexado. Frente em 3/4 na primeira linha e costas na segunda, sempre para a direita. Colunas 1 a 4: repouso. 5 a 12: caminhada, na mesma ordem da folha anexada, sem reordenar. 13 a 18: preparação, impacto e retorno, dois quadros para cada fase.
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Não desenhe corpo, pele, outras roupas nem marcações. O espaço onde não existe peça fica vazio. A haste passa pelo punho da frente em todos os quadros e não muda de comprimento. No repouso e na caminhada fica quase na vertical, com a pedra para cima. Nas colunas 13 e 14 ele recua; em 15 e 16 a ponta aponta para a direita; em 17 e 18 volta. A garra é tingível. A pedra é laranja-brasa (#FF8A3C) fixa. Não desenhe projétil nem brilho solto.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base.png): use o corpo animado só para posicionar a peça, não como parte da saída.

Pixel art original, nítida e sem suavização. Na superfície tingível use só estes cinco cinzas neutros: #303030, #595959, #888888, #B8B8B8 e #E8E8E8. O jogo troca esses cinzas pela cor de cada item. Sugira volume com a luz no alto à esquerda. Detalhes fixos de ouro, madeira, couro, gemas e luzes podem manter cor, mas nunca em cinza neutro. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P133 · 2.2 · Varinha

**PNG:** `jogador/mao_varinha.png` · 1116 × 112 px · **Célula:** 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base.png`

```text
Desenhe somente a camada de equipamento a seguir: varinha curta de uma mão, com cerca de 12 px, cabo enrolado em couro e uma lasca de cristal na ponta.
Entregue uma folha de 1116 × 112 px, sem divisórias, com 18 colunas × 2 linhas e células de 62 × 56 px. Use o alinhamento exato do corpo anexado. Frente em 3/4 na primeira linha e costas na segunda, sempre para a direita. Colunas 1 a 4: repouso. 5 a 12: caminhada, na mesma ordem da folha anexada, sem reordenar. 13 a 18: preparação, impacto e retorno, dois quadros para cada fase.
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Não desenhe corpo, pele, outras roupas nem marcações. O espaço onde não existe peça fica vazio. Presa ao punho da frente. Deixe a mão de trás livre, porque ela pode segurar um escudo ou um foco. No ataque ela sobe em 13 e 14 e aponta para a direita em 15 e 16. O corpo da varinha é tingível; o cristal é azul-claro (#9CC4FF) fixo.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base.png): use o corpo animado só para posicionar a peça, não como parte da saída.

Pixel art original, nítida e sem suavização. Na superfície tingível use só estes cinco cinzas neutros: #303030, #595959, #888888, #B8B8B8 e #E8E8E8. O jogo troca esses cinzas pela cor de cada item. Sugira volume com a luz no alto à esquerda. Detalhes fixos de ouro, madeira, couro, gemas e luzes podem manter cor, mas nunca em cinza neutro. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P134 · 2.3 · Aljava

**PNG:** `jogador/costas_aljava.png` · 1116 × 112 px · **Célula:** 62 × 56 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base.png`

```text
Desenhe somente a camada de equipamento a seguir: aljava de couro presa às costas por uma correia diagonal, com quatro ou cinco penas de flecha aparecendo no alto.
Entregue uma folha de 1116 × 112 px, sem divisórias, com 18 colunas × 2 linhas e células de 62 × 56 px. Use o alinhamento exato do corpo anexado. Frente em 3/4 na primeira linha e costas na segunda, sempre para a direita. Colunas 1 a 4: repouso. 5 a 12: caminhada, na mesma ordem da folha anexada, sem reordenar. 13 a 18: preparação, impacto e retorno, dois quadros para cada fase.
Pivô local (28, 51) em pixels, com origem zero no canto superior esquerdo. Não desenhe corpo, pele, outras roupas nem marcações. O espaço onde não existe peça fica vazio. De frente, mostre só o que sobra atrás do ombro e a correia no peito. De costas, mostre a aljava inteira, inclinada. Ela acompanha o tronco e não balança solta. O couro é tingível; as penas são osso (#CFC4A4) e verde-musgo (#4A5638).

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base.png): use o corpo animado só para posicionar a peça, não como parte da saída.

Pixel art original, nítida e sem suavização. Na superfície tingível use só estes cinco cinzas neutros: #303030, #595959, #888888, #B8B8B8 e #E8E8E8. O jogo troca esses cinzas pela cor de cada item. Sugira volume com a luz no alto à esquerda. Detalhes fixos de ouro, madeira, couro, gemas e luzes podem manter cor, mas nunca em cinza neutro. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

<a id="classes-3"></a>

## 3. Ícones de inventário

Armas mágicas que faltavam, as gemas das habilidades novas e um item único para cada classe. Gere os cajados e as varinhas antes dos únicos, que usam os ícones comuns como referência.

### P135 · 3.1 · Cajado de Duas Mãos

**Folha:** `folhas/P135-cajado.png` · 256 × 128 px · **Célula:** 64 × 128 px

**Anexe na ordem:** `referencia/estilo.png`

| Posição | Item | Nível | Arquivo | Recorte (x, y, largura, altura) |
|---:|---|---:|---|---|
| 1 | Cajado de Freixo Queimado | 1 | `itens/w_staff.png` | `0, 0, 64, 128` |
| 2 | Bordão do Penitente | 15 | `itens/w_staff2.png` | `64, 0, 64, 128` |
| 3 | Cajado do Coro Mudo | 28 | `itens/w_staff3.png` | `128, 0, 64, 128` |
| 4 | Haste do Vazio | 42 | `itens/w_staff4.png` | `192, 0, 64, 128` |

```text
Crie uma folha de 4 ícones de inventário da classe Cajado de Duas Mãos. Tamanho total 256 × 128 px, grade de 4 × 1, células de 64 × 128 px. Um desenho centralizado por célula. Sem divisórias nem espaçamento entre os recortes.
Vista: objeto de frente, em pé na vertical, com a ponta mágica para cima, sem mãos e sem personagem. Cada silhueta deve ocupar cerca de 85% do seu recorte, com margem transparente. Diferencie material, forma e acabamento por nível. Não faça apenas recolorações.
Ordem da esquerda para a direita, linha por linha. Os nomes são instruções, não legendas:
1. Cajado de Freixo Queimado: galho de freixo chamuscado, com uma brasa presa na forquilha. Cor principal #7a5a40.
2. Bordão do Penitente: haste reta de ferro e madeira, com um turíbulo pequeno pendurado no alto. Cor principal #8a8a94.
3. Cajado do Coro Mudo: haste clara de osso, com três rostos sem boca em volta de uma pedra azul. Cor principal #cfc4a4.
4. Haste do Vazio: haste preta e torta, com uma esfera roxa que flutua entre quatro garras. Cor principal #8a5ac0.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P136 · 3.2 · Varinha

**Folha:** `folhas/P136-varinha.png` · 128 × 64 px · **Célula:** 32 × 64 px

**Anexe na ordem:** `referencia/estilo.png`

| Posição | Item | Nível | Arquivo | Recorte (x, y, largura, altura) |
|---:|---|---:|---|---|
| 1 | Varinha de Osso | 1 | `itens/w_wand.png` | `0, 0, 32, 64` |
| 2 | Varinha de Cobre | 14 | `itens/w_wand2.png` | `32, 0, 32, 64` |
| 3 | Tição Ritual | 26 | `itens/w_wand3.png` | `64, 0, 32, 64` |
| 4 | Ponteiro do Abismo | 38 | `itens/w_wand4.png` | `96, 0, 32, 64` |

```text
Crie uma folha de 4 ícones de inventário da classe Varinha. Tamanho total 128 × 64 px, grade de 4 × 1, células de 32 × 64 px. Um desenho centralizado por célula. Sem divisórias nem espaçamento entre os recortes.
Vista: objeto de frente, em pé na vertical, com a ponta mágica para cima, sem mãos e sem personagem. Cada silhueta deve ocupar cerca de 85% do seu recorte, com margem transparente. Diferencie material, forma e acabamento por nível. Não faça apenas recolorações.
Ordem da esquerda para a direita, linha por linha. Os nomes são instruções, não legendas:
1. Varinha de Osso: osso fino entalhado, com barbante no cabo. Cor principal #d8cfb8.
2. Varinha de Cobre: cobre torcido em espiral, com uma gota de vidro azul na ponta. Cor principal #b87848.
3. Tição Ritual: carvão com veias acesas e cabo de couro vermelho. Cor principal #5a4038.
4. Ponteiro do Abismo: lasca de cristal roxo com anéis de metal escuro. Cor principal #8a6ac0.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P137 · 3.3 · Gema de Habilidade

**Folha:** `folhas/P137-gemas-classes.png` · 160 × 32 px · **Célula:** 32 × 32 px

**Anexe na ordem:** `referencia/estilo.png` + `itens/gem_split.png`

| Posição | Item | Nível | Arquivo | Recorte (x, y, largura, altura) |
|---:|---|---:|---|---|
| 1 | Fenda Rubra | 5 | `itens/gem_rift.png` | `0, 0, 32, 32` |
| 2 | Chuva de Flechas | 3 | `itens/gem_rain.png` | `32, 0, 32, 32` |
| 3 | Armadilha de Espinhos | 2 | `itens/gem_trap.png` | `64, 0, 32, 32` |
| 4 | Passo de Sombra | 5 | `itens/gem_step.png` | `96, 0, 32, 32` |
| 5 | Véu de Cinzas | 2 | `itens/gem_veil.png` | `128, 0, 32, 32` |

```text
Crie uma folha de 5 ícones de inventário da classe Gema de Habilidade. Tamanho total 160 × 32 px, grade de 5 × 1, células de 32 × 32 px. Um desenho centralizado por célula. Sem divisórias nem espaçamento entre os recortes.
Vista: objeto de frente, sem mãos e sem personagem. Mesmo corte, tamanho e acabamento das gemas da segunda referência. Cada silhueta deve ocupar cerca de 85% do seu recorte, com margem transparente. Diferencie material, forma e acabamento por nível. Não faça apenas recolorações.
Ordem da esquerda para a direita, linha por linha. Os nomes são instruções, não legendas:
1. Fenda Rubra: gema vermelha de corte grosso, com uma rachadura acesa em ziguezague por dentro. Cor principal #c84a3a.
2. Chuva de Flechas: gema verde com quatro flechas apontando para baixo por dentro. Cor principal #3aa84a.
3. Armadilha de Espinhos: gema verde com uma mandíbula dentada fechando por dentro. Cor principal #3aa84a.
4. Passo de Sombra: gema verde com uma pegada que se desfaz em fumaça por dentro. Cor principal #3aa84a.
5. Véu de Cinzas: gema azul com uma redoma feita de pequenas cinzas por dentro. Cor principal #3a6ad8.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (itens/gem_split.png): repita o formato, a montagem e o tamanho desta gema; troque a cor e o símbolo interno.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P138 · 3.4 · Sino dos Enterrados

**PNG:** `itens/unicos/u_bell.png` · 64 × 96 px

**Anexe na ordem:** `referencia/estilo.png` + `itens/w_mace2.png`

**Item base:** Maça de Guerra

```text
Crie um ícone lendário para o inventário: Sino dos Enterrados. Referência comum: Maça de Guerra. Motivo: maça cuja cabeça é um sino de bronze rachado, com terra seca nas bordas e um pedaço de corda no badalo.
Clima: Toca sozinho quando alguém lá embaixo acorda. Não escreva essa frase na arte.
Frontal, sem mãos nem personagem. Formato final 64 × 96 px, centralizado, com cerca de 85% de ocupação na maior dimensão. Mais detalhe e contraste que o item comum. Inclua um pequeno destaque laranja-cobre #AF6025 e preserve o espaço livre do recorte.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (itens/w_mace2.png): use o item comum como base de proporção, sem copiar a decoração.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P139 · 3.5 · Olho da Matilha

**PNG:** `itens/unicos/u_pack.png` · 64 × 128 px

**Anexe na ordem:** `referencia/estilo.png` + `itens/w_bow.png`

**Item base:** Arco Curvo

```text
Crie um ícone lendário para o inventário: Olho da Matilha. Referência comum: Arco Curvo. Motivo: arco de chifre escuro, com dentes de lobo ao longo das pontas e um olho amarelo aberto no centro.
Clima: Ele não mira. Ele escolhe. Não escreva essa frase na arte.
Frontal, sem mãos nem personagem. Formato final 64 × 128 px, centralizado, com cerca de 85% de ocupação na maior dimensão. Mais detalhe e contraste que o item comum. Inclua um pequeno destaque laranja-cobre #AF6025 e preserve o espaço livre do recorte.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (itens/w_bow.png): use o item comum como base de proporção, sem copiar a decoração.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P140 · 3.6 · Pavio do Fim

**PNG:** `itens/unicos/u_wick.png` · 64 × 128 px

**Anexe na ordem:** `referencia/estilo.png` + `itens/w_staff.png`

**Item base:** Cajado de Freixo Queimado

```text
Crie um ícone lendário para o inventário: Pavio do Fim. Referência comum: Cajado de Freixo Queimado. Motivo: cajado em forma de vela enorme e torta, com cera escorrida pela haste e uma chama pequena e teimosa no topo.
Clima: Quando apagar, acaba para todos. Não escreva essa frase na arte.
Frontal, sem mãos nem personagem. Formato final 64 × 128 px, centralizado, com cerca de 85% de ocupação na maior dimensão. Mais detalhe e contraste que o item comum. Inclua um pequeno destaque laranja-cobre #AF6025 e preserve o espaço livre do recorte.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (itens/w_staff.png): use o item comum como base de proporção, sem copiar a decoração.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

<a id="classes-4"></a>

## 4. Efeitos das habilidades

Todos sobre preto puro, para somar luz à cena, menos a armadilha (P147), que é um objeto com transparência.

### P141 · 4.1 · Fenda Rubra

**PNG:** `efeitos/fenda_rubra.png` · 864 × 48 px · **Mistura:** aditiva sobre preto

**Anexe na ordem:** `referencia/estilo.png`

```text
Crie um efeito visual para jogo: rachadura que se abre no chão da esquerda para a direita, vista de cima em 3/4, com lava vermelho-laranja (#FF5A32) por dentro e pequenas pedras acesas saltando, 6 quadros. A fenda cresce em 1 e 2, chega ao tamanho total em 3, brilha em 4 e apaga em 5 e 6.
PNG total: 864 × 48 px. Recorte a partir do canto superior esquerdo, em pixels com origem zero. Dentro de cada trecho, siga da esquerda para a direita. Não desenhe guias ou legendas.
Recortes: fenda: início (0, 0), 6 × [144 × 48 px].
A origem fica fixa na borda esquerda, no meio da altura de cada célula. O jogo gira a tira na direção do golpe. Não transborde a célula.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Luz em pixel art original. Use agrupamentos nítidos de 3 ou 4 níveis de intensidade por cor, reservando branco pontual para os núcleos mais intensos. Nada de halo aerografado ou contorno de objeto. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

PNG RGB. Use #000000 puro inclusive nas sobras da grade, sem transparência. Esse preto desaparece na composição aditiva; não pinte cenário ou silhueta de personagem.
```

### P142 · 4.2 · Chuva de Flechas

**PNG:** `efeitos/chuva_flechas.png` · 864 × 116 px · **Mistura:** aditiva sobre preto

**Anexe na ordem:** `referencia/estilo.png`

```text
Crie um efeito visual para jogo: flechas de luz verde-clara (#B8F0A0) caindo quase na vertical dentro de uma área oval vista em 3/4, 6 quadros. Em 1 e 2 surgem riscos no alto; em 3 e 4 as flechas batem espalhadas pela área toda; em 5 e 6 sobram faíscas.
PNG total: 864 × 116 px. Recorte a partir do canto superior esquerdo, em pixels com origem zero. Dentro de cada trecho, siga da esquerda para a direita. Não desenhe guias ou legendas.
Recortes: chuva: início (0, 0), 6 × [144 × 116 px].
A área de impacto é uma oval de cerca de 140 × 100 px centralizada na célula e fica fixa em toda a sequência. Não transborde a célula.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Luz em pixel art original. Use agrupamentos nítidos de 3 ou 4 níveis de intensidade por cor, reservando branco pontual para os núcleos mais intensos. Nada de halo aerografado ou contorno de objeto. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

PNG RGB. Use #000000 puro inclusive nas sobras da grade, sem transparência. Esse preto desaparece na composição aditiva; não pinte cenário ou silhueta de personagem.
```

### P143 · 4.3 · Disparo da armadilha

**PNG:** `efeitos/armadilha_disparo.png` · 384 × 64 px · **Mistura:** aditiva sobre preto

**Anexe na ordem:** `referencia/estilo.png`

```text
Crie um efeito visual para jogo: explosão curta de estilhaços verde-claros e brancos (#B8F0A0) saindo de um ponto no chão, com um arco dentado que se fecha no primeiro quadro, 6 quadros.
PNG total: 384 × 64 px. Recorte a partir do canto superior esquerdo, em pixels com origem zero. Dentro de cada trecho, siga da esquerda para a direita. Não desenhe guias ou legendas.
Recortes: disparo: início (0, 0), 6 × [64 × 64 px].
O centro da explosão fica fixo em (32, 40) dentro de cada célula. Não transborde a célula.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Luz em pixel art original. Use agrupamentos nítidos de 3 ou 4 níveis de intensidade por cor, reservando branco pontual para os núcleos mais intensos. Nada de halo aerografado ou contorno de objeto. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

PNG RGB. Use #000000 puro inclusive nas sobras da grade, sem transparência. Esse preto desaparece na composição aditiva; não pinte cenário ou silhueta de personagem.
```

### P144 · 4.4 · Passo de Sombra

**PNG:** `efeitos/passo_sombra.png` · 288 × 56 px · **Mistura:** aditiva sobre preto

**Anexe na ordem:** `referencia/estilo.png`

```text
Crie um efeito visual para jogo: nuvem de fumaça verde-acinzentada (#7A9A78) em blocos, no formato aproximado de uma pessoa em pé que se desfaz para cima, 6 quadros.
PNG total: 288 × 56 px. Recorte a partir do canto superior esquerdo, em pixels com origem zero. Dentro de cada trecho, siga da esquerda para a direita. Não desenhe guias ou legendas.
Recortes: fumaça: início (0, 0), 6 × [48 × 56 px].
A base da fumaça fica fixa em (24, 51) dentro de cada célula. O jogo usa o mesmo efeito na saída e na chegada. Não transborde a célula.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Luz em pixel art original. Use agrupamentos nítidos de 3 ou 4 níveis de intensidade por cor, reservando branco pontual para os núcleos mais intensos. Nada de halo aerografado ou contorno de objeto. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

PNG RGB. Use #000000 puro inclusive nas sobras da grade, sem transparência. Esse preto desaparece na composição aditiva; não pinte cenário ou silhueta de personagem.
```

### P145 · 4.5 · Véu de Cinzas

**PNG:** `efeitos/veu_cinzas.png` · 384 × 128 px · **Mistura:** aditiva sobre preto

**Anexe na ordem:** `referencia/estilo.png`

```text
Crie um efeito visual para jogo: redoma fina de cinzas e brasas azuladas (#9CC4FF) girando em volta de um espaço vazio, com poucas centelhas laranja (#FF8A3C). O centro fica vazio para o personagem aparecer.
PNG total: 384 × 128 px. Recorte a partir do canto superior esquerdo, em pixels com origem zero. Dentro de cada trecho, siga da esquerda para a direita. Não desenhe guias ou legendas.
Recortes: ciclo: início (0, 0), 6 × [64 × 64 px], repetição contínua; quebra: início (0, 64), 6 × [64 × 64 px], a redoma racha e se espalha.
O centro da redoma fica fixo em (32, 32). O último quadro do ciclo precisa emendar no primeiro. Não transborde a célula.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Luz em pixel art original. Use agrupamentos nítidos de 3 ou 4 níveis de intensidade por cor, reservando branco pontual para os núcleos mais intensos. Nada de halo aerografado ou contorno de objeto. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

PNG RGB. Use #000000 puro inclusive nas sobras da grade, sem transparência. Esse preto desaparece na composição aditiva; não pinte cenário ou silhueta de personagem.
```

### P146 · 4.6 · Projétil de cajado e varinha

**PNG:** `efeitos/projetil_magico.png` · 64 × 64 px · **Mistura:** aditiva sobre preto

**Anexe na ordem:** `referencia/estilo.png`

```text
Crie um efeito visual para jogo: pequeno projétil mágico voando para a direita, com núcleo claro e cauda curta à esquerda, em quatro cores, 4 quadros por cor em ciclo.
PNG total: 64 × 64 px. Recorte a partir do canto superior esquerdo, em pixels com origem zero. Dentro de cada trecho, siga da esquerda para a direita. Não desenhe guias ou legendas.
Recortes: brasa (#FF8A3C): início (0, 0), 4 × [16 × 16 px]; gelo (#96D2FF): início (0, 16), 4 × [16 × 16 px]; raio (#FFF078): início (0, 32), 4 × [16 × 16 px]; vazio (#B070E0): início (0, 48), 4 × [16 × 16 px].
O núcleo fica fixo no centro de cada célula. Não transborde a célula.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Luz em pixel art original. Use agrupamentos nítidos de 3 ou 4 níveis de intensidade por cor, reservando branco pontual para os núcleos mais intensos. Nada de halo aerografado ou contorno de objeto. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

PNG RGB. Use #000000 puro inclusive nas sobras da grade, sem transparência. Esse preto desaparece na composição aditiva; não pinte cenário ou silhueta de personagem.
```

### P147 · 4.7 · Armadilha de Espinhos

**PNG:** `objetos/armadilha.png` · 64 × 32 px · **Célula:** 32 × 32 px

**Anexe na ordem:** `referencia/estilo.png`

```text
Crie um objeto de jogo em dois estados, lado a lado: armadilha de caça de ferro escuro (#3B332D) com dentes de aço gasto (#A0A0A8), corrente curta e um prato central com uma gota de verniz verde (#3AA84A).
Tamanho total 64 × 32 px, duas células de 32 × 32 px sem divisória. Célula 1: armada, aberta e baixa. Célula 2: disparada, com a mandíbula fechada na vertical.
Vista de cima em 3/4, a mesma dos baús e barris do jogo. Largura de cerca de 24 px. O ponto de apoio é (16, 31) dentro de cada célula e fica igual nos dois estados.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

<a id="classes-5"></a>

## 5. Tela de escolha e árvore de passivas

A tela mostra as três classes lado a lado sobre um fundo único. O texto vem do jogo, nunca da imagem.

### P148 · 5.1 · Quebra-Ferro | ilustração

**PNG:** `interface/classe_quebraferro.png` · 192 × 256 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base_quebraferro_ref.png`

```text
Crie a ilustração de escolha de personagem de um RPG, em pixel art, para um quadro de 192 × 256 px: um guerreiro de cabeça raspada e barba ruiva curta, com cicatriz de queimadura na têmpora, gibão de couro reforçado com placas de ferro amassadas, capa curta vermelho-escura (#8A2420), clava cravejada apoiada no ombro e broquel de madeira no outro braço.
Corpo inteiro, de frente em 3/4 voltado à direita, em postura firme. A figura ocupa cerca de 220 px de altura, com os pés a 12 px da borda de baixo e centralizada na largura. Arma inteira dentro do quadro.
As três classes aparecem lado a lado: mantenha a mesma escala, a mesma linha dos pés e a mesma direção da luz.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base_quebraferro_ref.png): preserve rosto, cabelo, tom de pele e porte, agora em desenho maior e mais detalhado.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P149 · 5.2 · Rastreadora | ilustração

**PNG:** `interface/classe_rastreador.png` · 192 × 256 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base_rastreador_ref.png`

```text
Crie a ilustração de escolha de personagem de um RPG, em pixel art, para um quadro de 192 × 256 px: uma caçadora de pele negra e cabelo preto trançado rente à cabeça, com capuz puído caído nos ombros, gibão verde-musgo (#4A5638), aljava nas costas, armadilha de ferro presa ao cinto e um arco curvo na mão, com uma flecha pronta e apontada para baixo.
Corpo inteiro, de frente em 3/4 voltado à direita, em postura firme. A figura ocupa cerca de 220 px de altura, com os pés a 12 px da borda de baixo e centralizada na largura. Arma inteira dentro do quadro.
As três classes aparecem lado a lado: mantenha a mesma escala, a mesma linha dos pés e a mesma direção da luz.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base_rastreador_ref.png): preserve rosto, cabelo, tom de pele e porte, agora em desenho maior e mais detalhado.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P150 · 5.3 · Brasário | ilustração

**PNG:** `interface/classe_brasario.png` · 192 × 256 px

**Anexe na ordem:** `referencia/estilo.png` + `jogador/base_brasario_ref.png`

```text
Crie a ilustração de escolha de personagem de um RPG, em pixel art, para um quadro de 192 × 256 px: uma pessoa magra de pele pálida e cabelo branco-cinza queimado nas pontas, com túnica roxo-escura (#4A3A5A) de barra chamuscada, dedos sujos de fuligem e um cajado de galho queimado com uma brasa acesa (#FF8A3C) que ilumina o rosto por baixo.
Corpo inteiro, de frente em 3/4 voltado à direita, em postura firme. A figura ocupa cerca de 220 px de altura, com os pés a 12 px da borda de baixo e centralizada na largura. Arma inteira dentro do quadro.
As três classes aparecem lado a lado: mantenha a mesma escala, a mesma linha dos pés e a mesma direção da luz.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (jogador/base_brasario_ref.png): preserve rosto, cabelo, tom de pele e porte, agora em desenho maior e mais detalhado.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P151 · 5.4 · Fundo da escolha

**PNG:** `interface/classes_fundo.png` · 640 × 360 px

**Anexe na ordem:** `referencia/estilo.png` + `interface/abertura.png`

```text
Crie um cenário de fundo em pixel art, formato 16:9, 640 × 360 px: interior de uma cripta larga em ruínas, com três nichos de pedra iguais lado a lado, cada um com uma base baixa vazia. Uma linha de brasas corre pelo chão diante deles. Névoa de cinza no alto.
Os três nichos ficam centrados em x = 128, 320 e 512, com o topo das bases em y = 300. Cada nicho deixa livre um espaço de cerca de 170 px de largura e 240 px de altura, escuro e sem detalhes fortes, porque um personagem aparece ali.
Sem personagens, armas, texto ou interface. Preserve os 50 px do alto escuros para o título.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (interface/abertura.png): mantenha o mesmo mundo, a mesma hora do dia e a mesma paleta, em outro lugar.

Pixel art original de RPG de ação sombrio, em um mundo de cinza, pedra e ferro gasto. Use pixels quadrados, uniformes e nítidos; agrupe as cores em massas legíveis a 1×. Use cinco tons por material: duas sombras azul-arroxeadas, um tom base e duas luzes amareladas vindas do alto à esquerda. Cores terrosas e pouco saturadas. Reserve cor intensa para olhos, fogo, magia, joias e sinais funcionais. Contorno externo de 1 px em #100C0C. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

PNG opaco, borda a borda, sem transparência nem margem.
```

### P152 · 5.5 · Emblemas das classes

**PNG:** `interface/classes_emblemas.png` · 144 × 48 px · **Célula:** 48 × 48 px

**Anexe na ordem:** `referencia/estilo.png` + `interface/passivas_setores.png`

```text
Desenhe para a interface de um RPG em pixel art: três emblemas de metal gasto em uma linha, um por classe. Tamanho total 144 × 48 px, três células de 48 × 48 px, sem divisórias.
Da esquerda para a direita: Quebra-Ferro, uma bigorna rachada ao meio em vermelho (#C84A3A); Rastreadora, uma pegada de lobo atravessada por uma flecha em verde (#3AA84A); Brasário, uma mão aberta com uma brasa flutuando sobre a palma em azul (#3A6AD8), com a brasa em laranja (#FF8A3C).
Cada emblema ocupa cerca de 40 px, com contorno externo de 1 px em #100C0C. Silhuetas diferentes entre si, legíveis em 1×.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (interface/passivas_setores.png): combine com o acabamento destes símbolos, sem repeti-los.

Interface original em pixel art nítida, vista de frente, sem perspectiva. Ferro escuro #3B332D, fuligem #171311 e brasa nas partes ativas. Luz discreta no alto à esquerda. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

### P153 · 5.6 · Nós iniciais da árvore

**PNG:** `interface/passivas_inicio.png` · 192 × 128 px · **Célula:** 64 × 64 px

**Anexe na ordem:** `referencia/estilo.png` + `interface/passivas_nos.png` + `interface/classes_emblemas.png`

```text
Desenhe para a interface de um RPG em pixel art: os pontos de partida da árvore de passivas. Tamanho total 192 × 128 px, grade de 3 × 2, células de 64 × 64 px, sem divisórias.
Colunas: Quebra-Ferro, Rastreadora, Brasário. Linha 1: apagado, em ferro escuro. Linha 2: ativo, com a moldura em brasa acesa e o emblema em cor viva.
Moldura redonda e ornamentada, maior que um nó comum, com cerca de 58 px. O emblema da classe fica no centro, com cerca de 28 px. Mesma posição e mesmo contorno nas duas linhas.

Imagem 1 (referencia/estilo.png): siga a linguagem visual, a escala dos pixels e a paleta, sem reproduzir a composição. Imagem 2 (interface/passivas_nos.png): use o mesmo metal, a mesma espessura e os mesmos estados desta folha. Imagem 3 (interface/classes_emblemas.png): reproduza o emblema de cada classe em versão reduzida no centro.

Interface original em pixel art nítida, vista de frente, sem perspectiva. Ferro escuro #3B332D, fuligem #171311 e brasa nas partes ativas. Luz discreta no alto à esquerda. Sem antisserrilhado, desfoque, degradê contínuo, textura fotográfica, letras, números, títulos, logotipos, assinatura, moldura externa ou marca-d’água. Não copie personagens, itens, símbolos nem interfaces de jogos existentes.

Fundo transparente real (PNG RGBA), sem sombra projetada. Se o gerador não aceitar transparência, use #FF00FF uniforme apenas no fundo e converta para alfa no recorte final. Proibido #FF00FF dentro da arte.
```

<a id="classes-fim"></a>

## Conferência final

- [ ] Nome, pasta e tamanho de cada PNG iguais aos do bloco ou da tabela.
- [ ] Coloque `jogador/base.png` e cada corpo novo em camadas, um sobre o outro. Mãos, ombros, cabeça e pés coincidem nos 36 quadros.
- [ ] Vista os três corpos com placas, túnica, elmo, capuz, escudo e arco. Nenhum pedaço de cabelo ou camisa aparece fora da peça.
- [ ] O cajado e a varinha seguem o punho da frente em todos os quadros, inclusive de costas.
- [ ] As partes tingíveis usam só os cinco cinzas. Teste com uma cor forte, como vermelho.
- [ ] As cinco gemas novas parecem da mesma família das sete antigas.
- [ ] O Véu de Cinzas emenda o último quadro no primeiro e deixa o personagem visível.
- [ ] As três ilustrações, lado a lado sobre o fundo, têm a mesma escala e a mesma linha dos pés.
- [ ] Nenhuma imagem tem texto, assinatura, halo rosa ou fundo xadrez desenhado.

**Como pedir uma correção:** cite o código, o arquivo e a célula. Por exemplo: “P129, linha 1, coluna 15. Refaça só esse quadro. O punho da frente precisa ficar no mesmo lugar da folha de referência. Não mude tamanho, paleta nem os outros 35 quadros.”

Quando as imagens estiverem prontas, me envie a pasta. Enquanto faltar alguma, o jogo continua funcionando com o desenho feito por código.
