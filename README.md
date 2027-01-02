# Ferro e Urze

RPG de ação 3D para um jogador, com câmera de cima, que roda no navegador. Jogo original: nome, criaturas, mapa e arte próprios.

## Como jogar

Abra o `index.html` no navegador. Precisa de internet, porque o Three.js e as fontes são carregados de fora.

| Tecla | Ação |
| --- | --- |
| WASD ou botão esquerdo | Andar; o esquerdo também seleciona monstro, pega item e fala com morador |
| Botão direito ou Shift (segurar) | Atacar com o golpe comum |
| 1 a 6 | Habilidades |
| Q, R, T | Atalhos da barra (cura, mana e pergaminho, ou o que você puser) |
| Espaço | Pegar tudo em volta |
| G | Vestir o item melhor que acabou de pegar |
| E | Esquivar (rolamento) |
| H | Montar e desmontar do cavalo |
| C, V, X, L, O | Ficha, mochila, ajustes, Livro de caça, objetivos |
| M | Mover para uma área |
| N, B, F | Efeitos sonoros, música, tela cheia |

Na vila ficam a ferreira (refino e desmanche), o mercador (compra e venda), o Bento (missões) e o baú, que guarda itens em 3 páginas.

A floresta é dividida em seis territórios, cada um de uma família de bichos. Em cada território há uma campanha: caçar, destruir os ninhos, vencer a guarda e derrotar o chefe, que solta um fragmento. Os oito fragmentos vão abrir o último chefe. Nesta versão, a campanha vale nas Teias e no Brejo.

Do nível 20 em diante dá para entrar na caverna, na borda norte do mapa: quatro salas, cada uma mais difícil, com veios de minério, e o Verme de Pedra no fundo. O outro caminho é a Serra Nevada, no fim da estrada do oeste: ao ar livre, com mais moedas e itens, e o Alce Ancestral no topo.

Jogue em https://felipetoschi.github.io/ferro-e-urze/

Feito para computador, com mouse e teclado.

O progresso fica salvo no navegador (`localStorage`). Para levar a outro computador ou guardar uma cópia: Ajustes (X) > Exportar / importar save.

## Documentação

[docs/JOGO.md](docs/JOGO.md) explica tudo: monstros, fórmulas, itens, ranking, joias, drop e loja. Para atualizar depois de mudar os números: `node tools/gerar-doc.js`.

## Código

```
index.html        página e ordem dos arquivos
css/estilo.css    visual dos menus
js/dados/         números: itens, monstros, mapa, missões, habilidades, refino, loja
js/cena/          3D: cenário, cavaleiro, criaturas, luz
js/jogo/          regras: fórmulas, combate, campanha, controles
js/telas/         barra, mochila, loja, forja, baú, cursores
js/main.js        salvar e iniciar
sons/             gravações de uso livre (CC0)
docs/JOGO.md      tudo sobre o jogo
CLAUDE.md         lógica e contexto para continuar o projeto
tools/            gerador da documentação e testes
```

Usa Three.js r128, sem etapa de build: é só abrir o `index.html`.
