# Abismo de Cinzas: prompts para criar todas as texturas

Cada bloco cinza é um prompt completo. Copie um por vez e cole na outra IA. O estilo já vai repetido em todos, então a ordem não importa, mas começar pela seção 1 ajuda a manter tudo parecido.

## Conteúdo

- [Como usar](#como-usar)
- [1. Referência de estilo](#1-referência-de-estilo)
- [2. Personagem do jogador](#2-personagem-do-jogador)
- [3. Criaturas comuns](#3-criaturas-comuns)
- [4. Chefes](#4-chefes)
- [5. Personagem do acampamento](#5-personagem-do-acampamento)
- [6. Cenários](#6-cenários)
- [7. Objetos do cenário](#7-objetos-do-cenário)
- [8. Detalhes de chão](#8-detalhes-de-chão)
- [9. Ícones de itens](#9-ícones-de-itens)
- [10. Itens únicos](#10-itens-únicos)
- [11. Efeitos e magias](#11-efeitos-e-magias)
- [12. Interface](#12-interface)
- [13. Conferência final](#13-conferência-final)

## Como usar

1. **Abra uma conversa só para isso** e cole primeiro o prompt 1.1. A imagem que sair vira a sua referência de estilo.
2. **Anexe essa referência** em todos os pedidos seguintes e acrescente: "siga o estilo da imagem anexada".
3. **Um bloco por mensagem.** Pedir tudo de uma vez faz a IA misturar estilos e pular itens.
4. **Animações:** gere primeiro a pose de referência da criatura. Depois anexe essa pose e cole o prompt da folha de animação.
5. **Se vier errado,** responda só com a correção, por exemplo: "mesma imagem, mas com fundo #FF00FF chapado e sem sombra no chão".

### Depois de gerar

IAs de imagem quase nunca entregam o tamanho exato em pixels. O caminho é gerar grande e reduzir:

- Recorte cada desenho e reduza para o **tamanho final** indicado, sempre com o modo **vizinho mais próximo** (nearest neighbor).
- Troque o magenta `#FF00FF` por transparência e salve em PNG.
- Retoque no Aseprite, Piskel ou LibreSprite. Em sprites tão pequenos, olhos e contorno quase sempre precisam de ajuste manual.
- Em folhas de animação, confira se os **pés ficam na mesma linha** em todos os quadros.

### Medidas do jogo

| O quê | Medida |
|---|---|
| Tile do chão | 24 x 24 px |
| Padrão do chão | 144 x 144 px (6 x 6 tiles), repetindo sem emenda |
| Face da parede | 144 x 18 px, repetindo na horizontal |
| Quadro de criatura normal | 62 x 56 px, pés no ponto (28, 51) |
| Célula do inventário | 32 x 32 px de arte (proposta; hoje os ícones são vetoriais) |
| Ampliação na tela | 1x, 2x ou 3x (padrão 2x) |

As criaturas olham sempre para a **direita**. O jogo espelha o desenho para a esquerda.

> Hoje o jogo desenha tudo por código e ainda não carrega imagens. Os nomes de arquivo abaixo são uma proposta de organização para quando as texturas forem ligadas ao jogo.

## 1. Referência de estilo

### 1.1 Quadro de referência

**Arquivo:** `referencia/estilo.png` · **Tamanho final:** livre, serve só de guia

```text
Crie uma prancha de referência de estilo para um RPG de ação sombrio em pixel art chamado "Abismo de Cinzas" (não escreva o nome na imagem). O mundo é de criptas, cinza, ferro velho e brasas quase apagadas.

Mostre, bem separados e na mesma escala de pixel:
1. Um exilado de cabelo castanho, gibão de couro, capa marrom-avermelhada e espada.
2. Um esqueleto com espada enferrujada.
3. Um bruto com chifres, bem maior que os outros dois.
4. Um baú de madeira com ferragens douradas e um braseiro aceso.
5. Um trecho de piso de pedra marrom-acinzentada (#5C5248) com parede de tijolos ao fundo.
6. Uma espada, uma poção vermelha e um orbe laranja como ícones de inventário.

PALETA BASE: fuligem #171311, ferro #3B332D, pedra #5C5248, osso #CFC4A4, couro #6B4E36, aço #A0A0A8, ouro velho #C8983A, brasa #FF8A3C, sangue #8A2420.
O exilado tem cerca de 32 pixels de altura; todo o resto segue essa proporção.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: cinza-escuro liso (#4A443E).
```

## 2. Personagem do jogador

A aparência muda conforme o equipamento, por isso o personagem é feito em **camadas** que se encaixam. É a parte mais difícil para uma IA. Se o encaixe não funcionar, use os quatro visuais prontos (2.6).

### 2.1 Corpo base

**Arquivo:** `jogador/base_ref.png` · **Tamanho final:** 62 x 56 px

```text
Crie um único sprite de personagem de jogo: um exilado humano adulto, magro e resistente, pele bronzeada (#D8A078), cabelo castanho curto (#4A3020), calça escura (#4A3C34), com camisa simples de linho (#7A6450) e botas gastas (#3A2C24). Sem capa, sem elmo e com as mãos vazias.

POSE: em guarda, em 3/4, virado para a direita, mão da frente fechada como se segurasse um cabo.
ESCALA: cerca de 32 pixels de altura dentro de um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 2.2 Animação do corpo base (anexe o 2.1)

**Arquivo:** `jogador/base.png` · **Tamanho final:** 1116 x 112 px (18 x 2 quadros de 62 x 56)

```text
Usando exatamente o personagem da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 62:56, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; passos firmes, braços alternados com as pernas.
COLUNAS 13 a 18, atacando: a mão da frente vai para trás da cabeça e desce num golpe, como se segurasse uma arma invisível. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 2.3 Armaduras do corpo

Anexe a folha de animação do corpo base em cada pedido. As peças saem em cinza neutro para o jogo tingir com a cor de cada item.

**Arquivo:** `jogador/armadura_gibao.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: gibão de couro acolchoado, com uma alça diagonal no peito e cinto de fivela dourada.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/armadura_placas.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: armadura de placas com peitoral marcado ao meio e duas ombreiras redondas.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/armadura_tunica.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: túnica longa até os tornozelos, com cinto de tecido.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 2.4 Cabeça e capa

Anexe a folha de animação do corpo base em cada pedido. As peças saem em cinza neutro para o jogo tingir com a cor de cada item.

**Arquivo:** `jogador/cabeca_capuz.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: capuz de tecido com o rosto na sombra.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/cabeca_elmo.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: elmo fechado com visor em T, dois pontos de luz âmbar e um penacho curto.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/cabeca_tiara.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: tiara fina com uma pedra vermelha na testa.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/cabeca_capa.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: capa curta e gasta presa nos ombros, que balança com o passo.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 2.5 Armas e mão secundária

Anexe a folha de animação do corpo base em cada pedido. As peças saem em cinza neutro para o jogo tingir com a cor de cada item.

**Arquivo:** `jogador/mao_espada.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: espada reta de uma mão, guarda dourada e cabo de couro.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/mao_machado.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: machado grande de duas lâminas e cabo longo.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/mao_maca.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: maça de cabeça redonda com espinhos.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/mao_arco.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: arco recurvo; no ataque, a corda é puxada com uma flecha e depois solta.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/mao_escudo.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: escudo oval com centro de metal, no braço de trás.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/mao_foco.png` · **Tamanho final:** 1116 x 112 px

```text
Usando a folha de animação anexada como guia de posição, desenhe SOMENTE esta peça: cristal flutuando sobre a palma da mão de trás.

Mantenha a mesma grade de 18 colunas x 2 linhas e coloque a peça exatamente onde ela ficaria no corpo em cada quadro, na mesma escala. Não desenhe o corpo, a pele nem outras roupas: onde estaria o personagem fica só o fundo.
COR: tons de cinza neutro com 5 níveis, para ser tingida depois. Detalhes de metal dourado, pedra e madeira podem ter cor própria.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 2.6 Visuais prontos (alternativa às camadas)

**Arquivo:** `jogador/visual_iniciante_ref.png` · **Tamanho final:** 62 x 56 px. Para animar, anexe o resultado e use o prompt 2.2.

```text
Crie um único sprite de personagem de jogo: um exilado humano adulto, magro e resistente, pele bronzeada (#D8A078), cabelo castanho curto (#4A3020), calça escura (#4A3C34), vestindo gibão de couro remendado (#6B4E36), capa marrom-avermelhada (#5A3430), cabeça descoberta e espada lascada.

POSE: em guarda, em 3/4, corpo inteiro, virado para a direita.
ESCALA: cerca de 32 pixels de altura dentro de um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/visual_cavaleiro_ref.png` · **Tamanho final:** 62 x 56 px. Para animar, anexe o resultado e use o prompt 2.2.

```text
Crie um único sprite de personagem de jogo: um exilado humano adulto, magro e resistente, pele bronzeada (#D8A078), cabelo castanho curto (#4A3020), calça escura (#4A3C34), vestindo couraça dourada envelhecida (#C49A4A), elmo e manoplas de aço claro (#AEB4C0), capa vermelho-escura e machado de duas mãos.

POSE: em guarda, em 3/4, corpo inteiro, virado para a direita.
ESCALA: cerca de 32 pixels de altura dentro de um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/visual_cacador_ref.png` · **Tamanho final:** 62 x 56 px. Para animar, anexe o resultado e use o prompt 2.2.

```text
Crie um único sprite de personagem de jogo: um exilado humano adulto, magro e resistente, pele bronzeada (#D8A078), cabelo castanho curto (#4A3020), calça escura (#4A3C34), vestindo gibão verde de escamas (#4A6A4A), capuz azul-noite (#2A3048), capa marrom e arco verde de escamas.

POSE: em guarda, em 3/4, corpo inteiro, virado para a direita.
ESCALA: cerca de 32 pixels de altura dentro de um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Arquivo:** `jogador/visual_mistico_ref.png` · **Tamanho final:** 62 x 56 px. Para animar, anexe o resultado e use o prompt 2.2.

```text
Crie um único sprite de personagem de jogo: um exilado humano adulto, magro e resistente, pele bronzeada (#D8A078), cabelo castanho curto (#4A3020), calça escura (#4A3C34), vestindo túnica roxa (#5A2A7A), diadema azul-claro (#A8D0F0), maça de guerra na mão da frente e escudo dourado no braço de trás.

POSE: em guarda, em 3/4, corpo inteiro, virado para a direita.
ESCALA: cerca de 32 pixels de altura dentro de um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 3. Criaturas comuns

Inimigos raros usam o mesmo desenho 20% maior, com um anel dourado no chão. Não precisam de arte própria.

### 3.1 Esqueleto Errante

**Pose de referência**

**Arquivo:** `criaturas/skeleton_ref.png` · **Tamanho final:** 62 x 56 px

```text
Crie um único sprite de criatura para jogo: esqueleto humano magro e de postura curvada, ossos cor de marfim sujo (#CFC4A4), costelas aparentes com interior escuro, crânio grande de mandíbula aberta, dois pontos vermelhos acesos (#FF4830) nas órbitas. Segura uma espada curta e enferrujada (#9A8468) na mão da frente.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/skeleton.png` · **Tamanho final:** 1116 x 112 px (18 x 2 quadros de 62 x 56)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 62:56, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; anda arrastando os pés, com os ossos balançando soltos.
COLUNAS 13 a 18, atacando: levanta a espada atrás da cabeça e desce num corte diagonal. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 3.2 Carniçal Faminto

**Pose de referência**

**Arquivo:** `criaturas/ghoul_ref.png` · **Tamanho final:** 59 x 54 px

```text
Crie um único sprite de criatura para jogo: carniçal corcunda e magro, pele verde-acinzentada (#74895A) com sombras (#5A6C48), espinhas de osso saindo das costas, trapo marrom na cintura, braços longos demais que quase tocam o chão, garras cor de osso, orelhas pontudas, boca vermelho-escura cheia de dentes e olhos amarelos (#FFD84A).

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 59 x 54 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/ghoul.png` · **Tamanho final:** 1062 x 108 px (18 x 2 quadros de 59 x 54)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 59:54, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; corre abaixado, quase de quatro, com os braços balançando.
COLUNAS 13 a 18, atacando: salta o tronco à frente e rasga com as duas garras. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 3.3 Bruto Corrompido

**Pose de referência**

**Arquivo:** `criaturas/brute_ref.png` · **Tamanho final:** 69 x 62 px

```text
Crie um único sprite de criatura para jogo: bruto enorme e largo, com o dobro da largura de um homem, pele marrom-avermelhada (#9A5E48), cabeça pequena afundada entre ombros gigantes, dois chifres curvos cor de osso, presas inferiores, olhos vermelhos (#FF4A30), cicatrizes no peito, tanga de couro, cinto com fivela em forma de caveira e braçadeiras de ferro (#4A4048). Luta de mãos vazias.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 69 x 62 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/brute.png` · **Tamanho final:** 1242 x 124 px (18 x 2 quadros de 69 x 62)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 69:62, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; passo pesado e lento, com o corpo oscilando de um lado para o outro.
COLUNAS 13 a 18, atacando: ergue os dois punhos acima da cabeça e esmaga o chão. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 3.4 Cultista da Brasa

**Pose de referência**

**Arquivo:** `criaturas/cultist_ref.png` · **Tamanho final:** 62 x 56 px

```text
Crie um único sprite de criatura para jogo: cultista encapuzado com túnica vermelho-escura (#8A2A26) até o chão, faixa central mais escura (#5A1A1C) com três botões em brasa, rosto totalmente preto dentro do capuz com dois olhos laranja (#FFB040). Segura um cajado de madeira com uma brasa acesa (#FF8030) na ponta.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/cultist.png` · **Tamanho final:** 1116 x 112 px (18 x 2 quadros de 62 x 56)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 62:56, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; desliza com passos curtos, a barra da túnica balançando.
COLUNAS 13 a 18, atacando: ergue o cajado, a brasa brilha mais forte e ele a aponta para a frente. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 3.5 Espectro Gélido

**Pose de referência**

**Arquivo:** `criaturas/wraith_ref.png` · **Tamanho final:** 62 x 56 px

```text
Crie um único sprite de criatura para jogo: espectro flutuante sem pernas, manto azul-gelo esfarrapado (#6A9CC4) que termina em tiras rasgadas, capuz com interior azul quase preto (#0C1A2A), olhos verticais branco-ciano (#E8FFFF), dedos longos e finos de gelo (#D8F0FF). Leve aspecto translúcido, sugerido só por cor.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/wraith.png` · **Tamanho final:** 1116 x 112 px (18 x 2 quadros de 62 x 56)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 62:56, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; flutua, com as tiras do manto ondulando como água.
COLUNAS 13 a 18, atacando: abre a boca e estica as duas mãos geladas para a frente. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 3.6 Viúva do Vazio

**Pose de referência**

**Arquivo:** `criaturas/spider_ref.png` · **Tamanho final:** 62 x 56 px

```text
Crie um único sprite de criatura para jogo: aranha de oito pernas longas e finas, vista de lado, corpo roxo (#5A3A78), abdômen grande com uma mancha roxa clara (#A060D0), pernas roxo-escuras (#402A58), quatro olhos rosa-choque (#FF5AD0) e presas cor de osso.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/spider.png` · **Tamanho final:** 1116 x 112 px (18 x 2 quadros de 62 x 56)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 62:56, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; as pernas se alternam em pares, com o corpo baixo e estável.
COLUNAS 13 a 18, atacando: recua um pouco e dá um bote com as presas. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 3.7 Sentinela da Tormenta

**Pose de referência**

**Arquivo:** `criaturas/sentinel_ref.png` · **Tamanho final:** 66 x 59 px

```text
Crie um único sprite de criatura para jogo: armadura mágica flutuante e vazia, placas de aço cinza-azulado (#7A8094) separadas umas das outras, núcleo redondo de luz amarelo-clara (#FFF4B0) no peito, fendas e fissuras brilhando em amarelo (#FFE868), elmo fechado com visor preto, dois pontos de luz e uma crista em forma de raio. Sem pernas: duas pontas de metal pairam embaixo.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 66 x 59 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/sentinel.png` · **Tamanho final:** 1188 x 118 px (18 x 2 quadros de 66 x 59)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 66:59, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; paira subindo e descendo, com as placas balançando fora de sincronia.
COLUNAS 13 a 18, atacando: junta os braços, o núcleo clareia e um dos punhos dispara para a frente. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 4. Chefes

Cada área termina com um chefe, desenhado 60% maior que a criatura comum.

### 4.1 Guardião das Criptas

**Pose de referência**

**Arquivo:** `criaturas/chefe_skeleton_ref.png` · **Tamanho final:** 100 x 90 px

```text
Crie um único sprite de criatura para jogo: rei esqueleto alto e largo, ossos dourado-pálidos (#D8C890), coroa de ouro (#E8B840) com pedra vermelha, olhos roxos (#C070FF), capa roxo-escura rasgada (#4A1A5A), escudo oval roxo-acinzentado (#6A5A8A) com centro dourado e espada longa de lâmina lilás (#B89AE0).

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 100 x 90 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/chefe_skeleton.png` · **Tamanho final:** 1800 x 180 px (18 x 2 quadros de 100 x 90)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 100:90, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; marcha lenta e solene, capa arrastando.
COLUNAS 13 a 18, atacando: golpe amplo de espada, de trás da cabeça até o chão. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 4.2 Matriarca do Lodo

**Pose de referência**

**Arquivo:** `criaturas/chefe_spider_ref.png` · **Tamanho final:** 100 x 90 px

```text
Crie um único sprite de criatura para jogo: aranha gigante verde-musgo (#5A7A3A), pernas verde-escuras (#3E5628), mancha verde-limão (#A8C050) no abdômen inchado, lodo escorrendo, quatro olhos amarelos (#FFE04A), presas grandes e uma pequena coroa de ouro velho sobre a cabeça.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 100 x 90 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/chefe_spider.png` · **Tamanho final:** 1800 x 180 px (18 x 2 quadros de 100 x 90)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 100:90, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; pernas pesadas avançando em pares, abdômen balançando.
COLUNAS 13 a 18, atacando: ergue as patas da frente e crava as presas. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 4.3 Bispo Profanado

**Pose de referência**

**Arquivo:** `criaturas/chefe_cultist_ref.png` · **Tamanho final:** 100 x 90 px

```text
Crie um único sprite de criatura para jogo: bispo encapuzado com vestes cor de marfim sujo (#E0D0B8), estola vermelho-escura (#8A2030), mitra alta com símbolo inventado em dourado (uma chama partida, não uma cruz), rosto preto com dois olhos laranja (#FFB040) e cajado com brasa grande.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 100 x 90 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/chefe_cultist.png` · **Tamanho final:** 1800 x 180 px (18 x 2 quadros de 100 x 90)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 100:90, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; avança devagar, vestes arrastando, cajado batendo no chão.
COLUNAS 13 a 18, atacando: ergue o cajado com as duas mãos e o fogo se espalha na ponta. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 4.4 Rainha do Gelo Eterno

**Pose de referência**

**Arquivo:** `criaturas/chefe_wraith_ref.png` · **Tamanho final:** 100 x 90 px

```text
Crie um único sprite de criatura para jogo: rainha espectral alta, manto azul-claro (#A8D0F0) em tiras longas, coroa de quatro lanças de gelo (#E0F6FF), rosto oculto com olhos brancos verticais, dedos de gelo muito longos.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 100 x 90 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/chefe_wraith.png` · **Tamanho final:** 1800 x 180 px (18 x 2 quadros de 100 x 90)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 100:90, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; flutua imponente, com o manto abrindo como uma cauda.
COLUNAS 13 a 18, atacando: abre os braços e lança as garras de gelo para a frente. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 4.5 Aquele que Devora

**Pose de referência**

**Arquivo:** `criaturas/chefe_brute_ref.png` · **Tamanho final:** 110 x 99 px

```text
Crie um único sprite de criatura para jogo: monstro colossal de pele roxo-escura (#4A3A6A), rachaduras de energia lilás (#D080FF) no peito e nos braços, chifres longos cor de osso, olhos lilás, presas grandes, tanga de couro, fivela de caveira e braçadeiras de ferro.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 110 x 99 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Folha de animação** (anexe a pose de referência)

**Arquivo:** `criaturas/chefe_brute.png` · **Tamanho final:** 1980 x 198 px (18 x 2 quadros de 110 x 99)

```text
Usando exatamente a criatura da imagem anexada (mesmo desenho, mesmas cores, mesma altura), crie uma folha de animação em pixel art.

GRADE: 18 colunas x 2 linhas, células iguais na proporção 110:99, sem linhas desenhadas entre elas.
LINHA 1: visto de frente em 3/4, virado para a direita. LINHA 2: as mesmas poses vistas de costas.
COLUNAS 1 a 4, parado: respiração leve, em ciclo.
COLUNAS 5 a 12, andando: ciclo completo de 8 quadros; passo que parece tremer o chão, rachaduras pulsando.
COLUNAS 13 a 18, atacando: ergue os punhos com as rachaduras muito acesas e esmaga o chão. Quadros 13 e 14 preparam, 15 e 16 acertam, 17 e 18 voltam à pose parada.
REGRAS: a base do corpo fica na mesma altura em todas as células, o tamanho não muda e nada sai da célula. Não desenhe rastro, faísca nem efeito de golpe.
Se a folha inteira não couber, entregue em partes nesta ordem: parado de frente, andando de frente, atacando de frente, e depois as três de costas.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 5. Personagem do acampamento

### 5.1 Mercadora Ilsa

**Pose de referência**

**Arquivo:** `criaturas/mercadora_ilsa_ref.png` · **Tamanho final:** 62 x 56 px

```text
Crie um único sprite de criatura para jogo: mercadora humana adulta do acampamento, pele morena clara (#C98F6A), cabelo castanho-avermelhado comprido (#6A3020), blusa de linho cru (#C8B490), saia azul-acinzentada (#3A5A86), avental de couro (#8A5A34). Segura com as duas mãos uma bolsa de moedas. Expressão calma, sem arma.

POSE: parado em guarda, corpo inteiro visível, em 3/4 e virado para a direita. Centralizado, com silhueta fácil de reconhecer em tamanho pequeno.
ESCALA: desenho pensado para um quadro de 62 x 56 pixels.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

**Animação parada**

**Arquivo:** `criaturas/mercadora_ilsa.png` · **Tamanho final:** 248 x 56 px (4 quadros)

```text
Usando exatamente a mercadora da imagem anexada, crie uma animação parada em 4 quadros iguais, lado a lado em uma linha: respiração leve, um piscar de olhos no terceiro quadro e a bolsa de moedas subindo 1 pixel. Os pés não se mexem.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 6. Cenários

Cada área tem três texturas: chão, face da parede e topo da parede. As texturas ficam **sem iluminação**, porque o jogo aplica a luz da tocha e a névoa por cima.

### 6.1 Criptas Esquecidas

Luz da área: `rgb(255,150,70)`

**Arquivo:** `cenarios/stone_chao.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura de chão vista exatamente de cima, para o cenário "Criptas Esquecidas": blocos de pedra retangulares em fiadas, larguras variadas, marrom-acinzentados. Cor média #5c5248. Detalhes: rejunte escuro, rachaduras finas e pequenas lascas.

FORMATO: quadrada, preenchendo a imagem inteira. Pensada para 144 x 144 pixels, formando 6 x 6 tiles de 24 pixels.
REGRAS: repete sem emenda nos quatro lados. Contraste baixo, para as criaturas se destacarem. Iluminação uniforme, sem sombras projetadas, sem objetos e sem um detalhe chamativo que denuncie a repetição.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

**Arquivo:** `cenarios/stone_parede.png` · **Tamanho final:** 144 x 18 px

```text
Crie uma faixa horizontal de parede vista de frente, para o cenário "Criptas Esquecidas": tijolos de pedra gastos. Cor média #5a4e44.

FORMATO: faixa de proporção 8:1, pensada para 144 x 18 pixels, com 3 fiadas de 6 pixels de altura.
REGRAS: repete sem emenda na horizontal. Mais clara no topo e escurecendo até a base, onde encontra o chão. Sem portas, janelas, tochas ou enfeites.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a faixa.
```

**Arquivo:** `cenarios/stone_topo.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura para o topo das paredes do cenário "Criptas Esquecidas", vista de cima: superfície rústica e quase lisa do mesmo material (tijolos de pedra gastos), bem mais escura que o chão, cerca de 30% do brilho de #5a4e44.

FORMATO: quadrada, pensada para 144 x 144 pixels.
REGRAS: repete sem emenda nos quatro lados, com contraste mínimo e só um ruído leve de pedra. Deve parecer uma massa escura e sólida.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

### 6.2 Pântano Pútrido

Luz da área: `rgb(200,235,130)`

**Arquivo:** `cenarios/swamp_chao.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura de chão vista exatamente de cima, para o cenário "Pântano Pútrido": terra encharcada verde-escura com manchas irregulares de musgo (#465C30). Cor média #3c4630. Detalhes: pedrinhas, raízes finas e lama; nenhuma laje.

FORMATO: quadrada, preenchendo a imagem inteira. Pensada para 144 x 144 pixels, formando 6 x 6 tiles de 24 pixels.
REGRAS: repete sem emenda nos quatro lados. Contraste baixo, para as criaturas se destacarem. Iluminação uniforme, sem sombras projetadas, sem objetos e sem um detalhe chamativo que denuncie a repetição.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

**Arquivo:** `cenarios/swamp_parede.png` · **Tamanho final:** 144 x 18 px

```text
Crie uma faixa horizontal de parede vista de frente, para o cenário "Pântano Pútrido": tijolos verde-acinzentados com musgo (#3E562A) escorrendo na metade de baixo. Cor média #46503a.

FORMATO: faixa de proporção 8:1, pensada para 144 x 18 pixels, com 3 fiadas de 6 pixels de altura.
REGRAS: repete sem emenda na horizontal. Mais clara no topo e escurecendo até a base, onde encontra o chão. Sem portas, janelas, tochas ou enfeites.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a faixa.
```

**Arquivo:** `cenarios/swamp_topo.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura para o topo das paredes do cenário "Pântano Pútrido", vista de cima: superfície rústica e quase lisa do mesmo material (tijolos verde-acinzentados com musgo (#3E562A) escorrendo na metade de baixo), bem mais escura que o chão, cerca de 30% do brilho de #46503a.

FORMATO: quadrada, pensada para 144 x 144 pixels.
REGRAS: repete sem emenda nos quatro lados, com contraste mínimo e só um ruído leve de pedra. Deve parecer uma massa escura e sólida.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

### 6.3 Catedral Profanada

Luz da área: `rgb(255,110,90)`

**Arquivo:** `cenarios/marble_chao.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura de chão vista exatamente de cima, para o cenário "Catedral Profanada": lajes quadradas de mármore em xadrez, vinho-acinzentado claro e escuro, cada laje com 24 pixels. Cor média #64525a. Detalhes: veios discretos, cantos lascados e rejunte escuro.

FORMATO: quadrada, preenchendo a imagem inteira. Pensada para 144 x 144 pixels, formando 6 x 6 tiles de 24 pixels.
REGRAS: repete sem emenda nos quatro lados. Contraste baixo, para as criaturas se destacarem. Iluminação uniforme, sem sombras projetadas, sem objetos e sem um detalhe chamativo que denuncie a repetição.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

**Arquivo:** `cenarios/marble_parede.png` · **Tamanho final:** 144 x 18 px

```text
Crie uma faixa horizontal de parede vista de frente, para o cenário "Catedral Profanada": blocos de mármore sujo cor de vinho-acinzentado. Cor média #5a444e.

FORMATO: faixa de proporção 8:1, pensada para 144 x 18 pixels, com 3 fiadas de 6 pixels de altura.
REGRAS: repete sem emenda na horizontal. Mais clara no topo e escurecendo até a base, onde encontra o chão. Sem portas, janelas, tochas ou enfeites.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a faixa.
```

**Arquivo:** `cenarios/marble_topo.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura para o topo das paredes do cenário "Catedral Profanada", vista de cima: superfície rústica e quase lisa do mesmo material (blocos de mármore sujo cor de vinho-acinzentado), bem mais escura que o chão, cerca de 30% do brilho de #5a444e.

FORMATO: quadrada, pensada para 144 x 144 pixels.
REGRAS: repete sem emenda nos quatro lados, com contraste mínimo e só um ruído leve de pedra. Deve parecer uma massa escura e sólida.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

### 6.4 Ruínas Congeladas

Luz da área: `rgb(160,205,255)`

**Arquivo:** `cenarios/ice_chao.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura de chão vista exatamente de cima, para o cenário "Ruínas Congeladas": blocos de pedra azul-acinzentada em fiadas, com placas irregulares de geada clara. Cor média #566474. Detalhes: trincas finas e cristais de gelo nas emendas.

FORMATO: quadrada, preenchendo a imagem inteira. Pensada para 144 x 144 pixels, formando 6 x 6 tiles de 24 pixels.
REGRAS: repete sem emenda nos quatro lados. Contraste baixo, para as criaturas se destacarem. Iluminação uniforme, sem sombras projetadas, sem objetos e sem um detalhe chamativo que denuncie a repetição.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

**Arquivo:** `cenarios/ice_parede.png` · **Tamanho final:** 144 x 18 px

```text
Crie uma faixa horizontal de parede vista de frente, para o cenário "Ruínas Congeladas": tijolos azulados com neve e pingentes de gelo (#B2CCE4) na borda de cima. Cor média #4c5c70.

FORMATO: faixa de proporção 8:1, pensada para 144 x 18 pixels, com 3 fiadas de 6 pixels de altura.
REGRAS: repete sem emenda na horizontal. Mais clara no topo e escurecendo até a base, onde encontra o chão. Sem portas, janelas, tochas ou enfeites.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a faixa.
```

**Arquivo:** `cenarios/ice_topo.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura para o topo das paredes do cenário "Ruínas Congeladas", vista de cima: superfície rústica e quase lisa do mesmo material (tijolos azulados com neve e pingentes de gelo (#B2CCE4) na borda de cima), bem mais escura que o chão, cerca de 30% do brilho de #4c5c70.

FORMATO: quadrada, pensada para 144 x 144 pixels.
REGRAS: repete sem emenda nos quatro lados, com contraste mínimo e só um ruído leve de pedra. Deve parecer uma massa escura e sólida.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

### 6.5 Fosso do Vazio

Luz da área: `rgb(190,120,255)`

**Arquivo:** `cenarios/void_chao.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura de chão vista exatamente de cima, para o cenário "Fosso do Vazio": lajes irregulares e largas de pedra roxo-escura. Cor média #3c3450. Detalhes: algumas emendas brilham em roxo (#7846BE); rachaduras finas.

FORMATO: quadrada, preenchendo a imagem inteira. Pensada para 144 x 144 pixels, formando 6 x 6 tiles de 24 pixels.
REGRAS: repete sem emenda nos quatro lados. Contraste baixo, para as criaturas se destacarem. Iluminação uniforme, sem sombras projetadas, sem objetos e sem um detalhe chamativo que denuncie a repetição.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

**Arquivo:** `cenarios/void_parede.png` · **Tamanho final:** 144 x 18 px

```text
Crie uma faixa horizontal de parede vista de frente, para o cenário "Fosso do Vazio": tijolos roxo-escuros, alguns com riscos verticais de luz roxa (#965AE6). Cor média #463a5e.

FORMATO: faixa de proporção 8:1, pensada para 144 x 18 pixels, com 3 fiadas de 6 pixels de altura.
REGRAS: repete sem emenda na horizontal. Mais clara no topo e escurecendo até a base, onde encontra o chão. Sem portas, janelas, tochas ou enfeites.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a faixa.
```

**Arquivo:** `cenarios/void_topo.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura para o topo das paredes do cenário "Fosso do Vazio", vista de cima: superfície rústica e quase lisa do mesmo material (tijolos roxo-escuros, alguns com riscos verticais de luz roxa (#965AE6)), bem mais escura que o chão, cerca de 30% do brilho de #463a5e.

FORMATO: quadrada, pensada para 144 x 144 pixels.
REGRAS: repete sem emenda nos quatro lados, com contraste mínimo e só um ruído leve de pedra. Deve parecer uma massa escura e sólida.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

### 6.6 Acampamento dos Exilados

Luz da área: `rgb(255,190,120)`

**Arquivo:** `cenarios/camp_chao.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura de chão vista exatamente de cima, para o cenário "Acampamento dos Exilados": terra batida marrom com tufos e manchas de grama seca (#56703A). Cor média #6a5a40. Detalhes: pedrinhas, folhas e marcas de pisada; nenhuma laje.

FORMATO: quadrada, preenchendo a imagem inteira. Pensada para 144 x 144 pixels, formando 6 x 6 tiles de 24 pixels.
REGRAS: repete sem emenda nos quatro lados. Contraste baixo, para as criaturas se destacarem. Iluminação uniforme, sem sombras projetadas, sem objetos e sem um detalhe chamativo que denuncie a repetição.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

**Arquivo:** `cenarios/camp_parede.png` · **Tamanho final:** 144 x 18 px

```text
Crie uma faixa horizontal de parede vista de frente, para o cenário "Acampamento dos Exilados": estacas e pedras rústicas empilhadas, marrom-claras. Cor média #5e4a34.

FORMATO: faixa de proporção 8:1, pensada para 144 x 18 pixels, com 3 fiadas de 6 pixels de altura.
REGRAS: repete sem emenda na horizontal. Mais clara no topo e escurecendo até a base, onde encontra o chão. Sem portas, janelas, tochas ou enfeites.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a faixa.
```

**Arquivo:** `cenarios/camp_topo.png` · **Tamanho final:** 144 x 144 px

```text
Crie uma textura para o topo das paredes do cenário "Acampamento dos Exilados", vista de cima: superfície rústica e quase lisa do mesmo material (estacas e pedras rústicas empilhadas, marrom-claras), bem mais escura que o chão, cerca de 30% do brilho de #5e4a34.

FORMATO: quadrada, pensada para 144 x 144 pixels.
REGRAS: repete sem emenda nos quatro lados, com contraste mínimo e só um ruído leve de pedra. Deve parecer uma massa escura e sólida.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: não há; a textura cobre toda a imagem.
```

## 7. Objetos do cenário

### 7.1 Baú

**Arquivo:** `objetos/chest.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único objeto de cenário para jogo: baú de madeira (#7A5028) com tampa arredondada, cantoneiras e faixas douradas (#C8983A) e fechadura grande.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 32 x 32 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 7.2 Caixote

**Arquivo:** `objetos/crate.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único objeto de cenário para jogo: caixote quadrado de madeira clara (#8A6234), com moldura reforçada e uma tábua na diagonal.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 32 x 32 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 7.3 Barril

**Arquivo:** `objetos/barrel.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único objeto de cenário para jogo: barril de madeira (#8A5A2C) com dois aros de ferro (#8A909C) e a tampa visível por cima.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 32 x 32 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 7.4 Braseiro

**Arquivo:** `objetos/brazier.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único objeto de cenário para jogo: braseiro de ferro escuro (#5E5660) sobre tripé, com brasas laranja (#D05818) na bacia e SEM chamas altas.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 32 x 32 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 7.5 Tenda

**Arquivo:** `objetos/tent.png` · **Tamanho final:** 46 x 42 px

```text
Crie um único objeto de cenário para jogo: tenda cônica de lona bege (#A08050), entrada escura aberta com uma aba dobrada, mastro e bandeirinha vermelha (#A03028) no topo.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 46 x 42 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 7.6 Lápide

**Arquivo:** `objetos/tomb.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único objeto de cenário para jogo: lápide de pedra cinza (#7A7880) de topo arredondado, com uma marca gasta e ilegível e musgo na base.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 32 x 32 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 7.7 Urna

**Arquivo:** `objetos/urn.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único objeto de cenário para jogo: urna de barro (#A8683A) com boca estreita e uma faixa pintada em ocre.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 32 x 32 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 7.8 Estalagmite do Vazio

**Arquivo:** `objetos/stalag.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único objeto de cenário para jogo: três pontas de cristal roxo (#7A64B8) de alturas diferentes saindo do chão, com um reflexo claro na maior.

VISTA: 3/4 de cima, de frente, com a base reta e apoiada no limite inferior do desenho.
ESCALA: pensado para 32 x 32 pixels, ao lado de um personagem de 32 pixels de altura.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 8. Detalhes de chão

Pequenos enfeites espalhados pelo piso. São simples, então saem todos em uma imagem.

**Arquivo:** `detalhes/*.png` · **Tamanho final:** 24 x 24 px cada

| Posição | Arquivo |
|---|---|
| 1 | `detalhes/bones.png` |
| 2 | `detalhes/skull.png` |
| 3 | `detalhes/rubble.png` |
| 4 | `detalhes/grass.png` |
| 5 | `detalhes/puddle.png` |
| 6 | `detalhes/mushroom.png` |
| 7 | `detalhes/snow.png` |
| 8 | `detalhes/blood.png` |
| 9 | `detalhes/candle.png` |
| 10 | `detalhes/crystal.png` |

```text
Crie uma folha com 10 pequenos detalhes de chão, em grade de 5 colunas x 2 linhas, células quadradas iguais, um desenho por célula, centralizado e bem separado dos outros. Todos vistos de cima em 3/4 e na mesma escala, pensados para 24 x 24 pixels.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Ossos: dois ossos longos cruzados e um fragmento, cor de marfim (#CFC4A4).
2. Crânio: um crânio humano pequeno, de frente, com órbitas escuras.
3. Entulho: três pedras cinza (#7E7670) de tamanhos diferentes.
4. Capim: dois tufos de capim verde-oliva (#6A8A42).
5. Poça: poça oval de água parada verde-escura (#2C4640) com um reflexo, sem contorno.
6. Cogumelos: dois cogumelos de chapéu vermelho-terroso (#B04A3A) com pintas claras.
7. Neve: montinho baixo e irregular de neve azulada (#C4D6EA), sem contorno.
8. Sangue: mancha de sangue seco vermelho-escuro (#5A1010) com dois respingos, sem contorno.
9. Velas: três velas de alturas diferentes (#E0D4B4), com chamas pequenas (#FFD060).
10. Cristais: dois cristais roxos (#A070F0) inclinados, com brilho claro.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 9. Ícones de itens

Cada classe tem um prompt que gera todos os ícones dela de uma vez, com estilo igual. Se a IA errar algum, peça só aquele: copie a linha do item e diga "refaça apenas este". A tabela mostra qual desenho corresponde a cada arquivo.

### 9.1 Elmo (9)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Capuz Puído | 1 | `itens/h_hood.png` | 64 x 64 px |
| 2 | Elmo de Ferro Batido | 1 | `itens/h_iron.png` | 64 x 64 px |
| 3 | Tiara de Osso | 1 | `itens/h_tiara.png` | 64 x 64 px |
| 4 | Elmo de Placas Fundidas | 14 | `itens/h_plate.png` | 64 x 64 px |
| 5 | Capuz do Caçador | 14 | `itens/h_hunter.png` | 64 x 64 px |
| 6 | Coroa Ritualística | 14 | `itens/h_crown.png` | 64 x 64 px |
| 7 | Elmo do Juramento | 28 | `itens/h_plate3.png` | 64 x 64 px |
| 8 | Capuz da Meia-noite | 28 | `itens/h_hood3.png` | 64 x 64 px |
| 9 | Diadema Estelar | 28 | `itens/h_crown3.png` | 64 x 64 px |

```text
Crie uma folha de ícones de inventário para jogo, com 9 itens da classe "Elmo", em grade de 5 colunas x 2 linhas. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 64 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Capuz Puído: capuz de tecido puído e remendado, borda desfiada. Cor principal #6b5a48.
2. Elmo de Ferro Batido: elmo de ferro martelado, visor em T, marcas de martelo. Cor principal #7d7d84.
3. Tiara de Osso: tiara feita de ossos finos amarrados, pedra vermelha opaca. Cor principal #d8cfb8.
4. Elmo de Placas Fundidas: elmo de placas fundidas cor de bronze escuro, emendas grossas de solda. Cor principal #9a8a70.
5. Capuz do Caçador: capuz verde-musgo de couro, com costura grossa e uma pena. Cor principal #3f4a35.
6. Coroa Ritualística: coroa ritual de ouro velho, pontas irregulares e marcas gravadas. Cor principal #c8a850.
7. Elmo do Juramento: elmo nobre de aço claro, filetes dourados e faixa de juramento amarrada. Cor principal #aeb4c0.
8. Capuz da Meia-noite: capuz azul-noite de tecido fino, com bordado prateado discreto. Cor principal #2a3048.
9. Diadema Estelar: diadema de prata azulada, com pequenas pedras em forma de estrela. Cor principal #a8d0f0.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.2 Armadura Corporal (10)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Gibão Remendado | 1 | `itens/b_doublet.png` | 64 x 96 px |
| 2 | Cota Enferrujada | 1 | `itens/b_mail.png` | 64 x 96 px |
| 3 | Túnica de Acólito | 1 | `itens/b_robe.png` | 64 x 96 px |
| 4 | Couraça de Guerra | 16 | `itens/b_war.png` | 64 x 96 px |
| 5 | Manto Sombrio | 16 | `itens/b_shadow.png` | 64 x 96 px |
| 6 | Vestes do Vidente | 16 | `itens/b_seer.png` | 64 x 96 px |
| 7 | Couraça do Mártir | 30 | `itens/b_plate3.png` | 64 x 96 px |
| 8 | Gibão de Serpe | 30 | `itens/b_vest3.png` | 64 x 96 px |
| 9 | Vestes do Vazio | 30 | `itens/b_robe3.png` | 64 x 96 px |
| 10 | Armadura do Abismo | 46 | `itens/b_plate4.png` | 64 x 96 px |

```text
Crie uma folha de ícones de inventário para jogo, com 10 itens da classe "Armadura Corporal", em grade de 5 colunas x 2 linhas. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 96 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Gibão Remendado: gibão de couro com remendos de cores diferentes e botões de latão. Cor principal #6b4e36.
2. Cota Enferrujada: cota de metal enferrujada, com anéis faltando. Cor principal #7d6a5a.
3. Túnica de Acólito: túnica roxo-acinzentada simples, gola aberta e cordão. Cor principal #4a3a5a.
4. Couraça de Guerra: couraça de aço polido e gasto, com três faixas na barriga e rebites. Cor principal #a09a92.
5. Manto Sombrio: casaco quase preto arroxeado, gola alta e tiras cruzadas. Cor principal #3a3340.
6. Vestes do Vidente: veste azul-escura com olhos bordados em dourado na barra. Cor principal #2a3a6a.
7. Couraça do Mártir: couraça dourada envelhecida, marcada por cortes e queimaduras. Cor principal #c49a4a.
8. Gibão de Serpe: gibão de escamas verdes sobrepostas, com fechos de presa. Cor principal #4a6a4a.
9. Vestes do Vazio: veste roxa profunda, com bordas que se desfazem em fumaça escura. Cor principal #5a2a7a.
10. Armadura do Abismo: armadura azul-arroxeada escura, com placas pontudas e fendas de luz lilás. Cor principal #5a5a78.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.3 Luvas (8)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Luvas de Couro | 1 | `itens/g_leather.png` | 64 x 64 px |
| 2 | Manoplas de Ferro | 1 | `itens/g_iron.png` | 64 x 64 px |
| 3 | Luvas de Seda | 1 | `itens/g_silk.png` | 64 x 64 px |
| 4 | Manoplas de Guerra | 18 | `itens/g_war.png` | 64 x 64 px |
| 5 | Luvas do Espreitador | 18 | `itens/g_stalker.png` | 64 x 64 px |
| 6 | Luvas do Vidente | 22 | `itens/g_silk3.png` | 64 x 64 px |
| 7 | Manoplas do Juramento | 30 | `itens/g_plate3.png` | 64 x 64 px |
| 8 | Garras de Serpe | 30 | `itens/g_stalk3.png` | 64 x 64 px |

```text
Crie uma folha de ícones de inventário para jogo, com 8 itens da classe "Luvas", em grade de 5 colunas x 2 linhas. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 64 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Luvas de Couro: par de luvas de couro marrom, punho dobrado. Cor principal #6b4e36.
2. Manoplas de Ferro: par de manoplas de ferro com placas nos dedos. Cor principal #7d7d84.
3. Luvas de Seda: par de luvas finas de seda roxa. Cor principal #5a4a7a.
4. Manoplas de Guerra: par de manoplas pesadas de aço, nós dos dedos reforçados. Cor principal #a09a92.
5. Luvas do Espreitador: par de luvas escuras sem ponta nos dedos, tiras no punho. Cor principal #3a3340.
6. Luvas do Vidente: par de luvas azul-escuras com um olho dourado bordado no dorso. Cor principal #2a3a6a.
7. Manoplas do Juramento: par de manoplas de aço claro com filetes dourados. Cor principal #aeb4c0.
8. Garras de Serpe: par de luvas de escama verde com garras curvas. Cor principal #4a6a4a.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.4 Botas (8)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Botas Gastas | 1 | `itens/f_worn.png` | 64 x 64 px |
| 2 | Grevas de Ferro | 1 | `itens/f_greaves.png` | 64 x 64 px |
| 3 | Sandálias de Linho | 1 | `itens/f_sandals.png` | 64 x 64 px |
| 4 | Grevas de Guerra | 18 | `itens/f_war.png` | 64 x 64 px |
| 5 | Botas do Espreitador | 18 | `itens/f_stalker.png` | 64 x 64 px |
| 6 | Sandálias do Vidente | 22 | `itens/f_silk3.png` | 64 x 64 px |
| 7 | Grevas do Juramento | 30 | `itens/f_plate3.png` | 64 x 64 px |
| 8 | Botas de Serpe | 30 | `itens/f_stalk3.png` | 64 x 64 px |

```text
Crie uma folha de ícones de inventário para jogo, com 8 itens da classe "Botas", em grade de 5 colunas x 2 linhas. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 64 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Botas Gastas: par de botas de couro gastas, sola descolando. Cor principal #6b4e36.
2. Grevas de Ferro: par de grevas de ferro com três placas. Cor principal #7d7d84.
3. Sandálias de Linho: par de sandálias de linho com tiras até a canela. Cor principal #a89a7a.
4. Grevas de Guerra: par de grevas de aço pesadas, joelheira pontuda. Cor principal #a09a92.
5. Botas do Espreitador: par de botas escuras e macias, de cano alto. Cor principal #3a3340.
6. Sandálias do Vidente: par de sandálias azul-escuras com tornozeleira dourada. Cor principal #2a3a6a.
7. Grevas do Juramento: par de grevas de aço claro com filetes dourados. Cor principal #aeb4c0.
8. Botas de Serpe: par de botas de escama verde, bico em forma de garra. Cor principal #4a6a4a.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.5 Escudo (3)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Broquel de Madeira | 1 | `itens/s_buckler.png` | 64 x 64 px |
| 2 | Escudo de Torre | 12 | `itens/s_tower.png` | 64 x 96 px |
| 3 | Égide do Mártir | 28 | `itens/s_tower3.png` | 64 x 96 px |

```text
Crie uma folha de ícones de inventário para jogo, com 3 itens da classe "Escudo", em grade de 3 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 64 ou 64 x 96 pixels, conforme a proporção do item.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Broquel de Madeira: escudo redondo de tábuas, com centro de ferro. Cor principal #7a5a3a.
2. Escudo de Torre: escudo alto de topo reto e base pontuda, com faixas vermelho-escuras em cruz larga. Cor principal #8a8070.
3. Égide do Mártir: escudo alto dourado, amassado, com um sol rachado em relevo. Cor principal #c49a4a.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.6 Foco (2)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Foco de Cristal | 1 | `itens/o_focus.png` | 64 x 64 px |
| 2 | Olho do Abismo | 24 | `itens/o_focus3.png` | 64 x 64 px |

```text
Crie uma folha de ícones de inventário para jogo, com 2 itens da classe "Foco", em grade de 2 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 64 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Foco de Cristal: cristal azul-claro lapidado, com brilho interno. Cor principal #7ab0d0.
2. Olho do Abismo: esfera de cristal roxo com uma pupila vertical, presa por garras de metal. Cor principal #a060e0.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.7 Cinto (2)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Cinto de Corda | 1 | `itens/belt_rope.png` | 64 x 32 px |
| 2 | Cinturão Pesado | 8 | `itens/belt_heavy.png` | 64 x 32 px |

```text
Crie uma folha de ícones de inventário para jogo, com 2 itens da classe "Cinto", em grade de 2 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 32 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Cinto de Corda: cinto de corda trançada com fecho simples. Cor principal #8a7a5a.
2. Cinturão Pesado: cinturão largo de couro escuro, fivela grande de latão e rebites. Cor principal #5a4030.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.8 Amuleto (3)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Amuleto de Âmbar | 1 | `itens/a_amber.png` | 32 x 32 px |
| 2 | Amuleto de Jade | 1 | `itens/a_jade.png` | 32 x 32 px |
| 3 | Amuleto de Lápis-lazúli | 1 | `itens/a_lapis.png` | 32 x 32 px |

```text
Crie uma folha de ícones de inventário para jogo, com 3 itens da classe "Amuleto", em grade de 3 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 32 x 32 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Amuleto de Âmbar: colar com gota de âmbar laranja em moldura de latão. Cor principal #e0a030.
2. Amuleto de Jade: colar com pedra de jade verde em losango. Cor principal #50c080.
3. Amuleto de Lápis-lazúli: colar com pedra azul-escura salpicada de dourado. Cor principal #4a6ae0.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.9 Anel (5)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Anel de Ferro | 1 | `itens/r_iron.png` | 32 x 32 px |
| 2 | Anel de Rubi | 1 | `itens/r_ruby.png` | 32 x 32 px |
| 3 | Anel de Safira | 1 | `itens/r_sapphire.png` | 32 x 32 px |
| 4 | Anel de Topázio | 1 | `itens/r_topaz.png` | 32 x 32 px |
| 5 | Anel de Ônix | 20 | `itens/r_onyx.png` | 32 x 32 px |

```text
Crie uma folha de ícones de inventário para jogo, com 5 itens da classe "Anel", em grade de 5 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 32 x 32 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Anel de Ferro: anel liso de ferro com marcas de lima. Cor principal #9a9a9a.
2. Anel de Rubi: anel de latão com rubi lapidado. Cor principal #e04040.
3. Anel de Safira: anel de latão com safira lapidada. Cor principal #4070e0.
4. Anel de Topázio: anel de latão com topázio amarelo. Cor principal #e0d040.
5. Anel de Ônix: anel de latão com ônix preto-arroxeado. Cor principal #6a4a8a.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.10 Espada de Uma Mão (4)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Espada Lascada | 1 | `itens/w_sword.png` | 32 x 96 px |
| 2 | Gládio de Bronze | 12 | `itens/w_gladius.png` | 32 x 96 px |
| 3 | Lâmina do Juramento | 24 | `itens/w_sword3.png` | 32 x 96 px |
| 4 | Presa do Abismo | 38 | `itens/w_sword4.png` | 32 x 96 px |

```text
Crie uma folha de ícones de inventário para jogo, com 4 itens da classe "Espada de Uma Mão", em grade de 4 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, em pé na vertical, com a ponta ou cabeça para cima, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 32 x 96 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Espada Lascada: espada curta de lâmina lascada e guarda simples. Cor principal #a0a0a8.
2. Gládio de Bronze: gládio de bronze, lâmina larga em forma de folha. Cor principal #c09050.
3. Lâmina do Juramento: espada longa de aço claro, inscrição gasta e guarda dourada. Cor principal #c0c8d8.
4. Presa do Abismo: espada curva como uma presa, lâmina roxa e fio lilás brilhante. Cor principal #8a6ac0.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.11 Maça de Uma Mão (3)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Clava Cravejada | 1 | `itens/w_mace.png` | 64 x 96 px |
| 2 | Maça de Guerra | 14 | `itens/w_mace2.png` | 64 x 96 px |
| 3 | Martelo do Mártir | 32 | `itens/w_mace3.png` | 64 x 96 px |

```text
Crie uma folha de ícones de inventário para jogo, com 3 itens da classe "Maça de Uma Mão", em grade de 3 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, em pé na vertical, com a ponta ou cabeça para cima, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 96 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Clava Cravejada: clava de madeira com pregos de ferro. Cor principal #7a6050.
2. Maça de Guerra: maça de aço com cabeça de lâminas verticais. Cor principal #8a8a94.
3. Martelo do Mártir: martelo dourado de cabeça quadrada, rachado e com brasas dentro. Cor principal #c49a4a.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.12 Machado de Duas Mãos (3)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Machado do Lenhador | 4 | `itens/w_axe.png` | 64 x 128 px |
| 2 | Machado do Verdugo | 18 | `itens/w_axe2.png` | 64 x 128 px |
| 3 | Ceifadora Abissal | 34 | `itens/w_axe3.png` | 64 x 128 px |

```text
Crie uma folha de ícones de inventário para jogo, com 3 itens da classe "Machado de Duas Mãos", em grade de 3 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, em pé na vertical, com a ponta ou cabeça para cima, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 128 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Machado do Lenhador: machado de lenhador de cabo longo e lâmina simples. Cor principal #8a8a90.
2. Machado do Verdugo: machado de carrasco com lâmina larga em meia-lua e entalhes. Cor principal #a0a0a8.
3. Ceifadora Abissal: machado curvo como foice, lâmina roxa com fio lilás. Cor principal #8a6ac0.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.13 Arco (4)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Arco Curvo | 1 | `itens/w_bow.png` | 64 x 128 px |
| 2 | Arco Longo de Teixo | 15 | `itens/w_longbow.png` | 64 x 128 px |
| 3 | Arco de Serpe | 28 | `itens/w_bow3.png` | 64 x 128 px |
| 4 | Arco do Vazio | 42 | `itens/w_bow4.png` | 64 x 128 px |

```text
Crie uma folha de ícones de inventário para jogo, com 4 itens da classe "Arco", em grade de 4 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, em pé na vertical, com a ponta ou cabeça para cima, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 64 x 128 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Arco Curvo: arco recurvo simples de madeira clara. Cor principal #8a6a40.
2. Arco Longo de Teixo: arco longo e liso de madeira escura. Cor principal #5a3a20.
3. Arco de Serpe: arco coberto de escamas verdes, pontas em forma de presa. Cor principal #4a7a4a.
4. Arco do Vazio: arco roxo de cristal, corda feita de luz lilás. Cor principal #8a5ac0.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.14 Frasco de Vida (4)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Frasco de Vida Pequeno | 1 | `itens/fl_small.png` | 32 x 64 px |
| 2 | Frasco de Vida Médio | 10 | `itens/fl_medium.png` | 32 x 64 px |
| 3 | Frasco de Vida Grande | 22 | `itens/fl_large.png` | 32 x 64 px |
| 4 | Frasco de Vida Sagrado | 34 | `itens/fl_giant.png` | 32 x 64 px |

```text
Crie uma folha de ícones de inventário para jogo, com 4 itens da classe "Frasco de Vida", em grade de 4 colunas x 1 linha. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 32 x 64 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Frasco de Vida Pequeno: frasco pequeno de vidro, líquido vermelho pela metade, rolha de cortiça. Cor principal #c02020.
2. Frasco de Vida Médio: frasco médio e arredondado, líquido vermelho, cordão no gargalo. Cor principal #d02a2a.
3. Frasco de Vida Grande: frasco grande com cinta de metal, cheio de líquido vermelho. Cor principal #e03030.
4. Frasco de Vida Sagrado: frasco ornamentado com suporte dourado e líquido vermelho brilhante. Cor principal #ff4a4a.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.15 Orbe (6)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Orbe Turvo | 1 | `itens/c_frag.png` | 32 x 32 px |
| 2 | Orbe de Acréscimo | 1 | `itens/c_aug.png` | 32 x 32 px |
| 3 | Orbe Régio | 4 | `itens/c_regal.png` | 32 x 32 px |
| 4 | Orbe Caótico | 8 | `itens/c_chaos.png` | 32 x 32 px |
| 5 | Orbe do Equilíbrio | 12 | `itens/c_balance.png` | 32 x 32 px |
| 6 | Orbe Exaltado | 16 | `itens/c_exalt.png` | 32 x 32 px |

```text
Crie uma folha de ícones de inventário para jogo, com 6 itens da classe "Orbe", em grade de 5 colunas x 2 linhas. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 32 x 32 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Orbe Turvo: orbe opaco cor de areia, com uma névoa parada por dentro e trincas. Cor principal #b89a6a.
2. Orbe de Acréscimo: orbe azul com uma gota menor grudada, como se crescesse. Cor principal #5a8ae0.
3. Orbe Régio: orbe amarelo-ouro com um aro fino de metal em forma de coroa. Cor principal #e8c040.
4. Orbe Caótico: orbe magenta com redemoinho torto por dentro. Cor principal #c040d0.
5. Orbe do Equilíbrio: orbe branco-azulado dividido em metade clara e metade escura. Cor principal #e8f0ff.
6. Orbe Exaltado: orbe laranja em chamas internas, o mais brilhante de todos. Cor principal #ff8a30.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 9.16 Gema de Habilidade (7)

| Nº | Item | Nível | Arquivo | Tamanho final |
|---|---|---|---|---|
| 1 | Golpe Esmagador | 1 | `itens/gem_heavy.png` | 32 x 32 px |
| 2 | Flecha Fendida | 1 | `itens/gem_split.png` | 32 x 32 px |
| 3 | Esfera Ígnea | 1 | `itens/gem_fire.png` | 32 x 32 px |
| 4 | Brado de Guerra | 2 | `itens/gem_cry.png` | 32 x 32 px |
| 5 | Redemoinho de Aço | 3 | `itens/gem_whirl.png` | 32 x 32 px |
| 6 | Nova de Geada | 4 | `itens/gem_nova.png` | 32 x 32 px |
| 7 | Corrente de Raios | 6 | `itens/gem_chain.png` | 32 x 32 px |

```text
Crie uma folha de ícones de inventário para jogo, com 7 itens da classe "Gema de Habilidade", em grade de 5 colunas x 2 linhas. Um item por célula, centralizado, ocupando cerca de 85% da célula, sem encostar nos vizinhos e sem linhas de grade.

VISTA: objeto de frente, sem mãos e sem personagem.
TAMANHO: cada ícone é pensado para 32 x 32 pixels.
PROGRESSÃO: os itens vão do mais simples ao mais poderoso; cada um precisa de silhueta própria, não só outra cor.

ORDEM, da esquerda para a direita e de cima para baixo:
1. Golpe Esmagador: gema vermelha de corte grosso, com um punho estilizado por dentro. Cor principal #c84a3a.
2. Flecha Fendida: gema verde com três flechas abertas em leque por dentro. Cor principal #3aa84a.
3. Esfera Ígnea: gema azul com uma chama por dentro. Cor principal #3a6ad8.
4. Brado de Guerra: gema vermelha com ondas de som por dentro. Cor principal #c84a3a.
5. Redemoinho de Aço: gema vermelha com uma espiral de lâminas por dentro. Cor principal #c84a3a.
6. Nova de Geada: gema azul com um floco de gelo por dentro. Cor principal #3a6ad8.
7. Corrente de Raios: gema azul com um raio quebrado por dentro. Cor principal #3a6ad8.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 10. Itens únicos

Hoje os únicos usam o ícone do item comum. Estes prompts dão a cada um arte própria.

### 10.1 Vigília do Último Sol

Base: Capuz Puído. *O sol morreu há séculos. Alguém esqueceu de avisar a vela.*

**Arquivo:** `itens/unicos/u_sun.png` · **Tamanho final:** 64 x 64 px

```text
Crie um único ícone de item lendário para inventário de jogo: capuz puído cor de cinza com um sol apagado bordado na testa e uma única vela acesa presa ao lado, pingando cera.

CLIMA: O sol morreu há séculos. Alguém esqueceu de avisar a vela. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 2:2, pensado para 64 x 64 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.2 Mordida da Fome

Base: Espada Lascada. *Ela nunca está satisfeita. Você também não.*

**Arquivo:** `itens/unicos/u_hunger.png` · **Tamanho final:** 32 x 96 px

```text
Crie um único ícone de item lendário para inventário de jogo: espada com o fio serrilhado como dentes e uma boca entreaberta na guarda, lâmina manchada de vermelho.

CLIMA: Ela nunca está satisfeita. Você também não. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 1:3, pensado para 32 x 96 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.3 Elo de Cinzas

Base: Anel de Ferro. *Tudo o que queima vira a mesma cinza.*

**Arquivo:** `itens/unicos/u_ash.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único ícone de item lendário para inventário de jogo: anel de ferro queimado, rachado, com brasas acesas dentro das rachaduras e cinza se soltando.

CLIMA: Tudo o que queima vira a mesma cinza. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 1:1, pensado para 32 x 32 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.4 Marcha dos Esquecidos

Base: Botas Gastas. *Os mortos não descansam. Eles caminham.*

**Arquivo:** `itens/unicos/u_march.png` · **Tamanho final:** 64 x 64 px

```text
Crie um único ícone de item lendário para inventário de jogo: par de botas muito gastas, cobertas de pó de túmulo, com ossos pequenos amarrados nos cadarços.

CLIMA: Os mortos não descansam. Eles caminham. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 2:2, pensado para 64 x 64 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.5 Lamento da Corda Partida

Base: Arco Curvo. *Cada flecha leva um nome. Nenhuma volta.*

**Arquivo:** `itens/unicos/u_wail.png` · **Tamanho final:** 64 x 128 px

```text
Crie um único ícone de item lendário para inventário de jogo: arco pálido e congelado com a corda arrebentada; as duas pontas da corda flutuam ligadas por um fio de luz azul.

CLIMA: Cada flecha leva um nome. Nenhuma volta. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 2:4, pensado para 64 x 128 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.6 Pele do Mártir

Base: Couraça de Guerra. *Ele pediu para sentir tudo. Foi atendido.*

**Arquivo:** `itens/unicos/u_martyr.png` · **Tamanho final:** 64 x 96 px

```text
Crie um único ícone de item lendário para inventário de jogo: couraça de aço cravada de pregos e lâminas quebradas, com brilho vermelho saindo dos furos.

CLIMA: Ele pediu para sentir tudo. Foi atendido. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 2:3, pensado para 64 x 96 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.7 Língua do Trovão

Base: Gládio de Bronze. *Primeiro o clarão. Depois, ninguém para ouvir.*

**Arquivo:** `itens/unicos/u_storm.png` · **Tamanho final:** 32 x 96 px

```text
Crie um único ícone de item lendário para inventário de jogo: gládio de bronze partido no meio em zigue-zague, com as duas partes unidas por um raio amarelo.

CLIMA: Primeiro o clarão. Depois, ninguém para ouvir. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 1:3, pensado para 32 x 96 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.8 Olho que Não Pisca

Base: Amuleto de Lápis-lazúli. *Olhe o bastante para o abismo e ele aprende o seu nome.*

**Arquivo:** `itens/unicos/u_void.png` · **Tamanho final:** 32 x 32 px

```text
Crie um único ícone de item lendário para inventário de jogo: amuleto com um olho azul-escuro aberto no lugar da pedra, pupila vertical e pálpebras de metal.

CLIMA: Olhe o bastante para o abismo e ele aprende o seu nome. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 1:1, pensado para 32 x 32 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.9 Açougue de Vorhul

Base: Machado do Verdugo. *Corte primeiro. Pergunte ao que sobrar.*

**Arquivo:** `itens/unicos/u_butcher.png` · **Tamanho final:** 64 x 128 px

```text
Crie um único ícone de item lendário para inventário de jogo: machado de carrasco enorme, lâmina de cutelo com furo no canto, ganchos no cabo e manchas de sangue seco.

CLIMA: Corte primeiro. Pergunte ao que sobrar. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 2:4, pensado para 64 x 128 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 10.10 Cinto do Avarento

Base: Cinturão Pesado. *Sempre cabe mais uma moeda.*

**Arquivo:** `itens/unicos/u_greed.png` · **Tamanho final:** 64 x 32 px

```text
Crie um único ícone de item lendário para inventário de jogo: cinturão largo abarrotado de moedas de ouro presas por baixo do couro, com fivela em forma de mão fechada.

CLIMA: Sempre cabe mais uma moeda. (não escreva esta frase na imagem).
VISTA: objeto de frente, centralizado, ocupando cerca de 85% da imagem, sem mãos e sem personagem.
PROPORÇÃO: 2:1, pensado para 64 x 32 pixels. Mais detalhe e contraste que um item comum, com um pequeno destaque em laranja-cobre (#AF6025).

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

## 11. Efeitos e magias

O jogo soma esses efeitos à luz da cena. Por isso o fundo é **preto puro**, e não magenta: o preto some sozinho no modo aditivo. A exceção é o portal, que é um objeto sólido.

### 11.1 Portal da área

**Arquivo:** `efeitos/portal.png` · **Tamanho final:** 2 quadros de 32 x 48 px + 6 quadros de 32 x 48 px

```text
Crie um efeito visual para jogo: portal oval em pé, com moldura de pedra cinza (#6A6460) de borda escura. PRIMEIRA LINHA, 2 quadros: portal fechado, interior preto e sem brilho, e portal despertando com faíscas. SEGUNDA LINHA, 6 quadros em ciclo: portal aberto, interior girando do branco-azulado (#D8F0FF) no centro ao azul (#4A90FF) e ao azul-noite na borda, com pontos de luz orbitando.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 11.2 Chama do braseiro

**Arquivo:** `efeitos/chama_braseiro.png` · **Tamanho final:** 6 quadros de 24 x 24 px

```text
Crie um efeito visual para jogo: chama baixa e larga em ciclo contínuo de 6 quadros, base amarelo-clara e pontas laranja (#FF9646).

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.3 Flecha

**Arquivo:** `efeitos/flecha.png` · **Tamanho final:** 24 x 8 px

```text
Crie um efeito visual para jogo: uma flecha simples voando para a direita, haste clara (#F0E1B4), ponta de metal e penas curtas; um único quadro.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.4 Esfera Ígnea

**Arquivo:** `efeitos/esfera_ignea.png` · **Tamanho final:** 4 quadros de 24 x 24 px + 6 quadros de 64 x 64 px

```text
Crie um efeito visual para jogo: PRIMEIRA LINHA, 4 quadros: bola de fogo voando para a direita, núcleo branco-amarelado, corpo laranja (#FF7828) e cauda de brasas. SEGUNDA LINHA, 6 quadros: explosão que abre em anel e se desfaz em fumaça e fagulhas.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.5 Projéteis inimigos

**Arquivo:** `efeitos/orbe_inimigo.png` · **Tamanho final:** 3 linhas de 4 quadros de 16 x 16 px

```text
Crie um efeito visual para jogo: esfera de energia pequena voando para a direita, 4 quadros em ciclo por linha. LINHA 1, brasa do cultista (#FF7832). LINHA 2, gelo do espectro (#96D2FF). LINHA 3, raio da sentinela (#FFF078).

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.6 Golpe Esmagador

**Arquivo:** `efeitos/golpe_esmagador.png` · **Tamanho final:** 6 quadros de 48 x 48 px

```text
Crie um efeito visual para jogo: impacto de golpe pesado no chão em 6 quadros: clarão, anel curto laranja-claro (#FFB45A), lascas de pedra e poeira sumindo.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.7 Redemoinho de Aço

**Arquivo:** `efeitos/redemoinho.png` · **Tamanho final:** 6 quadros de 128 x 104 px

```text
Crie um efeito visual para jogo: rastro circular de lâmina girando, visto de cima em 3/4, 6 quadros, arco branco-azulado (#E6E6FF) que dá uma volta completa e some.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.8 Brado de Guerra

**Arquivo:** `efeitos/brado.png` · **Tamanho final:** 6 quadros de 96 x 80 px

```text
Crie um efeito visual para jogo: onda de choque de um grito em 6 quadros, dois anéis ovais vermelhos (#FF5032) que se abrem a partir do centro e somem.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.9 Nova de Geada

**Arquivo:** `efeitos/nova_geada.png` · **Tamanho final:** 6 quadros de 144 x 116 px

```text
Crie um efeito visual para jogo: anel de gelo se abrindo em 6 quadros, azul-claro (#8CD2FF), com pontas de gelo nascendo no chão e quebrando no fim.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.10 Corrente de Raios

**Arquivo:** `efeitos/corrente_raios.png` · **Tamanho final:** 4 quadros de 96 x 24 px

```text
Crie um efeito visual para jogo: raio horizontal em zigue-zague que liga a borda esquerda à direita, 4 variações, núcleo branco-amarelado e brilho amarelo (#FFDC50).

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.11 Aviso de golpe carregado

**Arquivo:** `efeitos/aviso_golpe.png` · **Tamanho final:** 5 variações de 96 x 78 px

```text
Crie um efeito visual para jogo: círculo de aviso no chão visto em 3/4: borda forte, interior quase transparente e marcas simples, em 5 cores lado a lado: físico #FF5A32, fogo #FF7828, gelo #78C8FF, raio #FFEB6E e caos #C85AE6.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.12 Feixe de item valioso

**Arquivo:** `efeitos/feixe_loot.png` · **Tamanho final:** 4 variações de 8 x 72 px

```text
Crie um efeito visual para jogo: coluna vertical fina de luz que nasce no chão e some no alto, em 4 cores lado a lado: raro #FFFF77, único #AF6025, orbe #D8C890 e gema #3AB8A8.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.13 Anel de inimigo raro e chefe

**Arquivo:** `efeitos/anel_elite.png` · **Tamanho final:** 2 variações de 48 x 20 px

```text
Crie um efeito visual para jogo: anel oval fino no chão visto em 3/4, com pequenas marcas em volta, em 2 cores: raro dourado #FFD73C e chefe laranja #FF6E28.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.14 Estados elementais

**Arquivo:** `efeitos/estados.png` · **Tamanho final:** 3 linhas de 4 quadros de 24 x 32 px

```text
Crie um efeito visual para jogo: partículas subindo em volta de um corpo invisível, 4 quadros em ciclo por linha. LINHA 1, queimando (#FF8A30). LINHA 2, resfriado (#8AD0FF), flocos. LINHA 3, eletrizado (#FFE860), faíscas.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

### 11.15 Partículas do ar

**Arquivo:** `efeitos/particulas_ar.png` · **Tamanho final:** 4 variações de 8 x 8 px

```text
Crie um efeito visual para jogo: partículas minúsculas bem separadas: brasa laranja, vaga-lume verde-amarelado, floco de neve e centelha roxa.

FORMATO: quadros de tamanho igual, em ordem da esquerda para a direita, sem linhas de grade e com o centro do efeito sempre no mesmo ponto.
REGRA: formas feitas de pixels nítidos em 3 ou 4 tons por cor, sem brilho esfumaçado.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: preto puro (#000000), sem cenário. Aqui o contorno escuro não é necessário, porque o efeito é feito de luz.
```

## 12. Interface

Combina com o HUD novo: ferro escuro, fuligem e brasa só no que está ativo.

### 12.1 Moldura de janela

**Arquivo:** `interface/moldura.png` · **Tamanho final:** 24 x 24 px, com cantos de 8 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: moldura quadrada de ferro escuro (#3B332D) para janelas, com filete claro em cima (#5D5147), sombra embaixo (#28211D), um rebite de latão gasto (#8D7A60) em cada canto e interior liso cor de fuligem (#171311). Os lados são retos e uniformes, para esticar sem deformar.

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.2 Botões

**Arquivo:** `interface/botoes.png` · **Tamanho final:** 4 estados de 48 x 24 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: quatro versões do mesmo botão retangular de ferro, lado a lado e sem texto: normal, com o mouse em cima (mais claro), pressionado (relevo invertido) e ativo (cor de brasa escura #7D3413).

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.3 Espaços de equipamento

**Arquivo:** `interface/espacos.png` · **Tamanho final:** 6 estados de 36 x 36 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: seis versões do mesmo espaço quadrado vazio e fundo: comum, mágico (fundo azul-escuro), raro (fundo ocre-escuro), único (fundo cobre-escuro), gema (fundo verde-azulado) e bloqueado (riscado).

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.4 Barras

**Arquivo:** `interface/barras.png` · **Tamanho final:** 4 barras de 128 x 16 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: quatro barras horizontais cheias, uma embaixo da outra: vida vermelha (#BD3423), mana azul (#365FB8), escudo de energia ciano (#5FA3B5) e experiência em forma de pavio em brasa (#A3451A) com a ponta acesa.

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.5 Ícones do menu

**Arquivo:** `interface/menu.png` · **Tamanho final:** 7 ícones de 16 x 16 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: sete ícones em uma linha, nesta ordem: mochila de couro, baú fechado, elmo de frente, árvore de nós ligados, funil, balança de dois pratos e engrenagem. Desenhos muito simples, legíveis em 16 x 16 pixels, com contorno preto.

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.6 Moedas e contadores

**Arquivo:** `interface/moedas.png` · **Tamanho final:** 4 ícones de 16 x 16 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: quatro ícones em uma linha: moeda de ouro lisa, gema roxa em losango, caveira pequena e estrela de experiência em brasa.

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.7 Marcadores do minimapa

**Arquivo:** `interface/minimapa.png` · **Tamanho final:** 6 ícones de 8 x 8 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: seis marcadores minúsculos em uma linha: jogador (seta verde), inimigo (ponto vermelho), raro (ponto amarelo), chefe (caveira laranja), portal aberto (oval azul) e portal fechado (oval cinza).

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.8 Cursores

**Arquivo:** `interface/cursores.png` · **Tamanho final:** 3 cursores de 24 x 24 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: três cursores lado a lado: manopla de ferro apontando para cima e à esquerda, a mesma mão aberta para pegar item e a mesma mão segurando um orbe.

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.9 Nós da árvore de passivas

**Arquivo:** `interface/passivas_nos.png` · **Tamanho final:** 9 desenhos de 48 x 48 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: grade de 3 x 3 com molduras de metal vazias. COLUNAS: nó pequeno redondo, nó notável redondo e mais ornamentado, pedra angular em losango. LINHAS: apagado (ferro escuro), disponível (borda clara) e ativo (brasa acesa).

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.10 Símbolos dos setores

**Arquivo:** `interface/passivas_setores.png` · **Tamanho final:** 6 ícones de 32 x 32 px

```text
Crie elementos de interface para um jogo sombrio em pixel art: seis símbolos em uma linha, um por setor: Força, punho (#E0604A); Combate, duas lâminas cruzadas (#D8A040); Destreza, pena (#5AC46A); Astúcia, olho semicerrado (#3AC0B0); Inteligência, livro aberto (#5A86F0); Fé, chama entre duas mãos (#B070E0).

VISTA: totalmente de frente, plano, sem perspectiva. Cantos retos em degraus de pixel, nunca curvas suaves. Elementos bem separados, com o mesmo tamanho.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: magenta puro e chapado (#FF00FF), sem sombra no chão, sem cenário e sem magenta no desenho.
```

### 12.11 Arte de abertura

**Arquivo:** `interface/abertura.png` · **Tamanho final:** 640 x 360 px

```text
Crie uma ilustração de abertura em pixel art, formato 16:9, pensada para 640 x 360 pixels: um exilado de capa marrom-avermelhada e espada na mão, visto de costas e pequeno, parado na beira de uma escadaria de pedra que desce para um abismo. Lá embaixo, brasas laranja iluminam a névoa de cinza que sobe. Ruínas de criptas dos dois lados. Deixe o terço superior escuro e vazio, para receber o título depois.

ESTILO OBRIGATÓRIO: pixel art de RPG de ação sombrio. Pixels quadrados e nítidos, todos do mesmo tamanho, sem antisserrilhado, sem desfoque, sem degradê suave e sem textura fotográfica. Cada material usa 5 tons: 2 de sombra puxando para o roxo-azulado, 1 base e 2 de luz puxando para o amarelo. Luz vinda de cima e da esquerda. Personagens, criaturas, objetos e itens têm contorno externo de 1 pixel quase preto (#100C0C). Cores terrosas e pouco saturadas; cor viva só em olhos, fogo, magia e joias. Desenho original, sem copiar personagem, item, símbolo ou interface de jogo existente. Sem texto, letras, números, assinatura, borda decorativa em volta da imagem ou marca-d'água.
FUNDO: a cena cobre toda a imagem.
```

## 13. Conferência final

Antes de aceitar cada imagem, confira:

- [ ] O fundo é uma cor só, sem sombra nem degradê.
- [ ] Todos os pixels têm o mesmo tamanho.
- [ ] A luz vem de cima e da esquerda.
- [ ] A criatura olha para a direita e está inteira no quadro.
- [ ] Nenhuma letra, número ou assinatura apareceu.
- [ ] Reduzida ao tamanho final, ainda dá para reconhecer.
- [ ] Os chãos e as paredes repetem sem emenda visível.
- [ ] Não lembra item ou personagem de um jogo conhecido.

