# Ferro e Urze

RPG de ação 3D para um jogador, com câmera de cima, que roda no navegador. Jogo original: nome, criaturas, mapa e arte próprios.

## Como jogar

Abra o `index.html` no navegador. Precisa de internet, porque o Three.js e as fontes são carregados de fora.

| Tecla | Ação |
| --- | --- |
| WASD ou clique | Andar |
| Shift (segurar) ou clique no monstro | Atacar |
| 1 a 4, botão direito | Habilidades |
| Q, R, T | Poção de vida, poção de mana, Pergaminho de Retorno |
| Espaço | Pegar item |
| Z, P | Ligar o automático, salvar a posição dele |
| C, V, X | Ficha, mochila, ajustes |
| M, Tab | Mover para uma área, mapa com coordenadas |
| N | Som |

Na vila ficam a ferreira (refino), o mercador (compra e venda) e o baú, que guarda itens em 3 páginas.

O progresso fica salvo no navegador (`localStorage`).

## Código

Tudo está em `index.html`: dados, cena 3D (Three.js r128), regras e interface.
