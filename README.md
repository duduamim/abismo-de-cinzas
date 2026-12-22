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

O save fica no navegador de cada computador (localStorage) e não acompanha o repositório.
