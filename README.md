# Abismo de Cinzas

ARPG idle de navegador, em pixel art, inspirado no gênero de Path of Exile 2. Nomes e arte são originais.

## Rodar
Precisa só do Node.js. Não há dependências para instalar.

```
node server.js
```
Depois abra http://localhost:5173

## Simular o balanceamento
```
node tools/sim.mjs 12
```
Joga 12 horas sem navegador e mostra nível, mortes e orbes. A folha de sprites fica em `/tools/sprites.html`.

Use `CLASSE=rastreador` (ou `brasario`, `quebraferro`) e `SEED=n` para escolher a classe e repetir uma partida.

## Personagens e contas
São até 6 personagens, em Opções > Personagens e conta. Sem conta, o save fica só no navegador. Com conta, os personagens também ficam no servidor e abrem em qualquer navegador que use o mesmo servidor.

As contas precisam do Node.js 22.13 ou mais novo. O banco é o arquivo `dados/abismo.db`, que não vai para o Git: faça cópia dele. Ainda não há recuperação de senha.

| Variável | Para que serve |
|---|---|
| `PORT` | Porta (padrão 5173) |
| `HOST=0.0.0.0` | Aceita outros aparelhos da rede. O padrão é só este computador |
| `DADOS` | Pasta do banco |
| `SEGURO=1` | Obrigatório com HTTPS: o cookie só trafega em conexão segura |

Não abra para a internet sem HTTPS. O servidor guarda o save, mas **não confere se o progresso é verdadeiro**, então isso ainda não serve para dinheiro real.

Para testar as contas: `node tools/test-api.mjs`.
