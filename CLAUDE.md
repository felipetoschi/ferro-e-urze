# Ferro e Urze: contexto para continuar o projeto

Leia este arquivo antes de mexer no jogo. Os números completos (monstros, itens, fórmulas, drop, ranking) estão em `docs/JOGO.md`.

## O que é

RPG de ação 3D para um jogador, no navegador, com câmera de cima. Um cavaleiro caça em uma floresta em volta de uma vila murada, sobe de nível, refina itens com risco, guarda no baú e reseta no nível 50.

- Jogo online: https://felipetoschi.github.io/ferro-e-urze/ (GitHub Pages, branch `main`, raiz)
- Também existe como artefato "Ferro e Urze" no Claude do dono, com os mesmos arquivos.
- Tecnologia: HTML, CSS e JavaScript puro com Three.js r128. Sem build e sem imagens: texturas, modelos e ícones são feitos em código. Os efeitos sonoros e as músicas são gravações CC0, em `sons/`.

## Regras do projeto

1. **Jogo original.** O gênero é o dos MMORPGs clássicos de farm e refino, mas nome, criaturas, mapas, itens, arte e números são próprios. Não copiar listas de monstros, nomes, mapas ou visual de outro jogo.
2. **Textos em português do Brasil.** Respostas francas e diretas. Fazer o que foi pedido, sem inventar monstros ou sistemas que ninguém pediu.
3. **Nunca quebrar saves.** Campo novo em `S` precisa de valor padrão e de entrada em `limpaSave()`.
4. **Sem barra de rolagem** nos painéis: tudo cabe na tela. **E painel parado:** ele não muda de tamanho, nem os botões de lugar, enquanto está aberto. Item escolhido aparece em `inf()` (aviso, botões, ficha), de altura fixa no CSS; o teste confere.
5. **Atualizar tudo junto:** código, `docs/JOGO.md`, este arquivo, GitHub e, se usado, o artefato.
6. **Publicar sempre, sem perguntar.** Ordem permanente do dono: terminada a mudança e com os testes em "ok", enviar para a `main` (que atualiza o jogo online) e conferir se a publicação deu certo. Nunca forçar o push. Não pedir permissão para nada do projeto: decidir e fazer.
7. **Pedido permanente do dono vira regra aqui**, porque uma sessão nova não vê as conversas anteriores.

## Rotina de cada mudança

```
node tools/gerar-doc.js                                      # refaz docs/JOGO.md
npm i --no-save playwright three@0.128.0                     # só na primeira vez
npx playwright install chromium                              # só na primeira vez
node tools/testar.js                                         # tudo precisa dar "ok"
```

Formatação: Prettier com `--print-width 110 --single-quote`. Commits com versão, como `v1.2: o que mudou`.

## Arquivos, na ordem em que o index.html carrega

Não são módulos: todos dividem as mesmas variáveis globais, então a ordem importa e não pode haver dois `const` com o mesmo nome. Arquivo novo entra na lista do `index.html`.

| Arquivo | O que tem |
| --- | --- |
| `js/dados/config.js` | utilidades (`$`, `R`, `ri`, `cl`, `hy`, `fmt`), `RESET`, `HALF` metade do mapa, `TOWN`, modo de teste |
| `js/dados/itens.js` | `TIER` materiais de armadura, `TARMA` de arma e escudo, `mats(tipo)`, `CAVALO`, `SLOT` tipos, `POT` poções de mana, `POTV` de vida (a maçã vem primeiro), `pots(tipo)`, `ESTILO` de arma, `UNICO` itens únicos, `RELS` relíquias, `pedacos()` e `JUNTA` do desmanche, `BAUMAIS`, `GEM` joias, ícones |
| `js/dados/monstros.js` | `MOB`, `ALFA` animal raro, `mhp()`, `mdn()` dano e `CAVF` dureza da caverna |
| `js/dados/mapa1.js` | `SPOT` um ponto por monstro, do mais fraco (perto) ao mais forte (longe), `MAMUTE` lugar do chefe |
| `js/dados/caverna.js` | `CAVX` deslocamento, `CAVN` nível, portas `BOCA` e `SAIDA`, salas, `SPOTC` monstros com nível, `VERME` chefe, `TREMOR`, `VEIO` e `MINA` minério, `naCav(x)`, `trecho(z, x)` |
| `js/dados/serra.js` | `SERX` deslocamento, portas `PASSO` e `DESCE`, `VALE`, `CRISTA`, `GELO`, `SPOTS` monstros com nível, `ALCE` chefe, `naSer(x)`, `lado(x)` (0 floresta, 1 caverna, 2 serra), `PORTAS` |
| `js/dados/missoes.js` | `MISSOES`, `REFMIS` chance do refino do prêmio, `nivelMissao()`; `cav: 1` é a que dá o cavalo; `tipo` é especial (`ESPECIAL`), sem `m`; `HORDA` |
| `js/dados/drop.js` | `REFMOB` refino do item que cai, `DROPJ` chance das joias, `PERDE` experiência perdida ao morrer |
| `js/dados/golpes.js` | `ESP` golpes especiais (campo `es` em `MOB`), veneno, lentidão, fraqueza, `MATILHA`, `ROLA` esquiva |
| `js/dados/livro.js` | `LIVROQ`, `BONUS`, `estrelas(i)`, `livro(k)` bônus do Livro de caça; `MUNDO`, `mundo(k)` força e prêmio por reset |
| `js/dados/sons.js` | `SOM` cada som: gravações, volume e velocidade; `b` + modelo é a voz do bicho |
| `js/dados/musicas.js` | `TRILHA` o que toca em cada lugar, `PAUSAM` silêncio entre músicas, `VOLM` volume inicial |
| `js/dados/habilidades.js` | `SK`, `need()` exp para subir, `mxp()` exp por monstro |
| `js/dados/refino.js` | `chance()`, `cost()`, `mch()` chance do manto |
| `js/dados/loja.js` | `SHOP()` do Tonho, `LOJA2(aba)` da Nina e `VENDE` até que material vendem |
| `js/jogo/personagem.js` | `S`, `D`, `calc()`, `mk()`, `nm()`, `val()`, `price()`, requisitos |
| `js/jogo/som.js` | `ligaSom()`, `toca(nome, {x, z})` gravação, `snd()` e `chord()` som em código de reserva, `plim()`, `sonsMundo(dt)` passos, bichos e ambiente |
| `js/jogo/musica.js` | `musica(dt)`, `baixaMusica()` uma por vez, `paraMusica()` |
| `js/cena/motor.js` | renderizador, luz, texturas, materiais, geometria, `bake()` |
| `js/cena/mapa1.js` | chão, rio, floresta, lagos, vila, pontes |
| `js/cena/caverna.js` | `cavD()` distância até a parede, relevo com luz pintada, boca na floresta, `trocaMundo()`, `luzCaverna()` |
| `js/cena/serra.js` | `serD()` distância até a pedra, `serY()` altura, relevo, pinheiros, gelo, `neve` caindo, `OBS` obstáculos, passagem na floresta |
| `js/cena/personagens.js` | `human()`, cavaleiro `H`, prévia da mochila, `dress()`, `guarda()` armas nas costas, `NPC`, baú |
| `js/cena/criaturas.js` | `model()` de cada tipo, `QUAD` medidas e `quadrupede()`, `beast()` |
| `js/cena/itens.js` | `modeloChao()` modelo do item caído no chão |
| `js/cena/render.js` | pós-processamento, `setQ()`, rastro da espada, `spawn()`, `revive()` |
| `js/cena/montaria.js` | `CAV` modelo do cavalo, `montaria()` pose de quem monta |
| `js/jogo/caminho.js` | grade de colisão, `blk()`, `los()`, `path()`, `inTown()` |
| `js/jogo/efeitos.js` | `P`, efeitos, números na tela, `log()`, `big()` |
| `js/jogo/itens.js` | mochila, `store()`, `equip()`, `drop()`, `take()`, `rndItem()`, `fazUnico()` |
| `js/jogo/combate.js` | `kill()` e drop, `gain()`, `hurt()`, `cast()`, `pot()`, `golpeia()` golpe comum por estilo, `hitP()`, `montar()`, `veloc()`, WASD, Shift |
| `js/jogo/atalhos.js` | atalhos Q, R, T: `atalho(n)`, `arrumaAtalhos()` (em `upd()`), `poeAtalho()`, `tiraAtalho()`, `usaAtalho()` |
| `js/jogo/missoes.js` | `aceitaMissao()`, `contaMissao()` (chamada por `kill()`), `recebeMissao()` |
| `js/jogo/passo.js` | `step(dt)`, inteligência dos monstros, `invade()` |
| `js/jogo/automatico.js` | `autoStep()`, compra de poção, `travel()`, `recall()`, `grab()` |
| `js/jogo/caverna.js` | `portas()` da caverna e da serra, volta do chefe (`verme()`, `esperaVerme()`, `arrumaVerme()`), nome do trecho |
| `js/jogo/golpes.js` | `zona({x, z, r, av, m, f})` aviso no chão, `tremor()`, `especial()` golpe do bicho, `aplica()` efeitos ruins, `rolar()` esquiva, `autoEsquiva()` |
| `js/jogo/saltos.js` | Salto (`passoSalto()`) e Onda de Corte (`P.cortes`, `voaCortes()`) |
| `js/jogo/veios.js` | `minera(dt)` quebra o veio de quem fica parado ao lado, `arrumaVeios()` |
| `js/jogo/livro.js` | `contaLivro()`, chamada por `kill()` |
| `js/jogo/eventos.js` | missões especiais: `caixas()`, `horda()` (`P.onda`, `m.onda`), `eventos()` a cada passo |
| `js/cena/animacao.js` | poses-chave `GOLPES` e `HABIL`, `animaJogador()`, `animaMonstro()` (passo e bote de cada bicho), `animaMorador()` |
| `js/cena/desenho.js` | `draw(dt)`: câmera, efeitos, etiquetas |
| `js/telas/icones.js` | desenhos dos itens e joias em 40 × 40: `ICON[tipo](material)`, `potI()`, `gsv()`, `isv()` |
| `js/telas/hud.js` | barra de baixo, `ui()`, coordenadas e missão em andamento |
| `js/telas/paineis.js` | `VP` (ficha, mochila, loja, forja, baú, missão, ajustes, mover), cliques, refino |
| `js/telas/arrastar.js` | arrastar itens e joias, `rapido()` do botão direito e dos dois toques, `dica()` ao passar o mouse, `detSK()` ficha da habilidade |
| `js/telas/toque.js` | analógico `JOY`, botões de ação, girar a tela |
| `js/telas/save.js` | exportar e importar, `limpaSave()`, `migraSave()`, `zeraJogo()` |
| `js/telas/cursor.js` | cursores e `dropAt()` |
| `js/jogo/controles.js` | mouse, toque, teclado, tela cheia |
| `js/main.js` | salvar, `start()`, laço principal, segundo plano, `window.__g` para testes |

## Nomes curtos

**`S`: o que é salvo**

`lvl` `xp` `pts` nível, exp e pontos livres; `str` `agi` `vit` `ene` atributos; `hp` `mp` `ag` vida, mana e vigor; `gold` moedas; `res` resets; `kills` abates; `gem` joias `{t, r, n, s}` = Bless, Soul, Chaos, Life (nomes escolhidos pelo dono; as letras ficaram para não quebrar saves); `inv` mochila; `eq` equipados por espaço; `bau` 3 a 5 páginas; `ped` pedaços do desmanche; `ve` hora em que cada veio de minério volta; `liv` abates por posição em `MOB` (Livro de caça); `au` opções do automático (`pg` pegar: 0 nada, 1 só o que vale, 2 tudo); `fx` posição salva do bot; `sk` sem uso desde a v2.9; `x` `z` posição; `q` gráficos (0 a 2); `tq` botões de toque (sem valor = automático); `mute` efeitos desligados; `mus` música ligada; `vm` volume da música (0 a 100); `cav` tem cavalo; `ms` missão `{i, n}` ou null (`p` lugares das caixas); `atl` atalhos Q, R, T (`'poh0'`, null = livre, false = o jogador esvaziou); `cb` hora em que o chefe da caverna volta; `mf` missões que já pagaram as joias da primeira vez; `v` versão do save (3).

**Item:** `{id, s, t, l, luck, rel, o, gx, gy}`: `s` tipo em `SLOT`, `t` material (armadura 0 a 4 em `TIER`; o resto 0 a 3 em `TARMA`), `l` refino (0 a 11), `luck` sorte, `rel` relíquia, `w` estilo da arma (sem valor = espada, 1 machado, 2 lança, 3 adagas), `u` item único, `o` adicional (cada ponto vale 4), `gx` `gy` lugar na grade de 8 × 8; todo item ocupa 1 espaço. Pilhas usam `q` (até 100): `poh` vida, `pom` mana, `tel` pergaminho.

**`D`: calculado por `calc()`.** Chame `upd()` depois de mudar atributo ou equipamento: ele recalcula, veste e redesenha.

**`P`: estado momentâneo do jogador**

`path` caminho; `tgt` alvo; `npc` `pick` destino; `act` ação em curso (`k` 0 a 4 igual a `SK`, 5 esquiva, 6 Salto, 7 Onda de Corte); `cd` recargas; `buff` Brado; `dead` tempo caído; `auto` automático ligado; `man` comando manual em curso; `trip` `'go'` ou `'back'`; `ax` `az` ponto de caça; `sel` bicho selecionado; `hl` cura pendente; `mont` montado; `ven` `len` `fra` `ton` segundos de veneno, lentidão, fraqueza e derrubado; `rol` recarga da esquiva (`act.k` 5).

**Monstro:** `t` dados em `MOB`, `g` modelo, `hp` `max`, `hx` `hz` casa, `ag` bravo, `dead` tempo para renascer, `el` dourado pequeno, `tmp` tempo da invasão, `gone` remover; `sw` tempo do bote, `gp` dano ainda por sair, `rc` tranco ao apanhar; `alfa` animal raro (`poeAlfa()`, `nomeMob()`, `tamanho()`).

**Peças que se movem nos modelos** (`userData` de `part()`): `pe` pata 0 a 3 (2 e 3 na frente), `jo` joelho da pata, `cab` cabeça com a inclinação de repouso, `tl` rabo, `sn` gomo de cobra, `y` pata de aranha e escorpião, `as` asa, `pz` pinça, `cd` gomo da cauda, `vm` gomo do verme.

**`MOB`:** `n` nome, `l` nível, `s` tamanho, `k` modelo, `c` cor, `v` variação, `ag` ataca primeiro, `rg` alcance, `sc` cor do tiro, `boss`, `gd` dourado da invasão (1 pequeno, 2 grande), `cav` da caverna, `ser` da serra, `mo` e `it` vezes as moedas e a chance de item, `jo` vezes a chance de Soul e Life, `es` golpe especial (ou lista), `mat` chama a matilha, `su` cura ao morder.

## Como o jogo roda

- A cada quadro: `step(dt)` (regras) → `draw(dt)` (imagem) → `ui()` a cada 0,1 s.
- Aba em segundo plano com o automático ligado: um Worker continua chamando `step()`.
- Salva em `localStorage` (`ferro-e-urze`) a cada 5 s e ao sair. O personagem anterior a uma importação fica em `ferro-e-urze-antes`.
- Posição interna: x e z de -`HALF` a `HALF` (80), com a vila em 0,0. Na tela, soma `HALF`: `cx(v)`. Não há mapa nem minimapa, só coordenadas, a pedido do dono.
- Quem ataca primeiro, e a invasão dourada, só nasce a 50 ou mais do centro. Perto da vila só ficam passivos; o teste confere.
- **Mouse**, a pedido do dono: esquerdo anda, seleciona e pega, nunca ataca; direito dá o golpe comum (`ataca()`), nunca habilidade. No toque, tocar no bicho ataca.
- `ZOOM` limita a câmera: sempre perto, 3 voltas da roda.
- `D.run`: sem bota +5 (`BOTA_CORRE`), `veloc()` dá 62,5% (`ANDA`). O cavalo não depende da bota.
- **Caverna:** mesmo mundo, deslocada 300 no X, com grade própria (`GRC`). **Serra:** igual, deslocada −300 (`GRS`), ao ar livre. `desl(x)` diz o deslocamento; use `onde(x, z)` para escrever um lugar. `path()` para o outro lado leva até a porta. `trocaMundo()` muda luz e neblina e tira da cena os bichos do outro lado.
- Item de monstro vem de +0 a +6 (`REFMOB`). `rndItem(l, rel, true)` é o prêmio de missão, com chances melhores (`REFMIS`).
- Árvore esconde o jogador, a pedido do dono. Só as paredes da caverna abrem um buraco em volta dele (`fade` em `patch()`).
- Sem o automático, nada é pego sozinho, nem moeda.
- `sons/pacote.js` é baixado depois do primeiro toque. `toca()` devolve false se a gravação não está pronta: use `toca('x') || snd(...)`. Ele é gerado por `tools/gerar-sons.js`.
- `rvD(x, z)` é a distância até a muralha; o rio vai de 2,2 a 6. Só as pontes liberam a passagem (`brL`, `brY`).
- `bake()` junta as peças de um modelo em poucas malhas. Peça que se move precisa ser grupo próprio, criado com `part()`.
- Cores passam por `C()`, que converte para a luz linear.

## Como adicionar

- **Monstro:** entrada no fim de `MOB` (a posição na lista é usada por `SPOT`, pelas missões, pela invasão e pelo menu Mover) e pontos em `SPOT`. Modelo novo: medidas em `QUAD` se tiver quatro patas, ou um bloco `if (t.k == '...')` em `model()`.
- **Item ou material:** `itens.js`. Material novo entra no fim de `TIER` ou `TARMA` e precisa de valor nos `v` de `SLOT` (e em `SW`, se for arma). No meio da lista, muda os saves: suba `v` e trate em `migraSave()`.
- **Golpe especial:** entrada em `ESP` e o nome dela em `es` do bicho. Sempre com aviso no chão; o teste confere cada um.
- **Missão:** entrada no fim de `MISSOES` (a posição fica salva em `S.ms.i`).
- **Som:** gravação na lista de `tools/gerar-sons.js` (só CC0), nome em `SOM` e `toca()`. **Música:** arquivo CC0 na lista de `tools/gerar-musicas.js`, nome em `TRILHA` e crédito em `sons/LEIA-ME.md`.
- **Habilidade:** fim de `SK` (com `d`, o texto da dica), efeito em `cast()`, poses em `HABIL`, ícone em `SI` e lugar em `ORDSK` (`hud.js`), botão `#ta .hN` no CSS, chave em `S.au` para o automático.
- **Painel no celular:** no toque ele cobre a tela toda, e `fitP()` procura a maior letra em que tudo cabe. Deitado (`.bx`), vira três colunas e `inf()` ganha a do meio. Grade de itens tem largura fixa, senão cresce junto.
- **Painel:** função em `VP` que devolve `[título, html]`. `<!--|-->` separa as duas colunas. Os botões usam `data-*`, tratados no `onclick` de `#pn`.
- **Outro mapa:** siga o modelo da serra: deslocamento em X, valor novo em `lado()`, grade em `grade()`, entrada em `PORTAS` e luz em `trocaMundo()`. Textura nova em `js/cena` gasta sorteio de `sr()`: guarde e devolva `sd`, senão a floresta muda de lugar.

## Cuidados

- O texto dos painéis entra por `innerHTML`. Dado que vem de fora, como save importado, só passa por `limpaSave()`.
- No artefato do Claude, baixar arquivo é bloqueado; por isso o botão some quando existe `window.claude`.
- `tools/gerar-doc.js` lê os números do jogo, mas as fórmulas em texto e as chances de moeda, item e poção estão escritas nele. Mudou no jogo, mude lá.
- `__g.fast = true` desliga textos e números na tela para simular rápido.

## Desempenho

- `LEVE` (tela de toque) cria modelos com menos polígonos. Não pode mudar posição de obstáculo: o mapa precisa ser igual em todo aparelho.
- `inst()` divide árvores, capim e pedras em blocos, e `cull()` esconde os que a câmera não vê.
- `bakeFixo()` junta o cenário parado em uma malha por material. Use em tudo que não se move.
- Bonito (2): brilho, relevo, luzes e sombra em tudo. Médio (1) e Leve (0): desenho direto, sombra atualizada a cada 2 ou 3 quadros e manchas no lugar da sombra dos monstros.
- `escala` baixa a resolução sozinha se passar de 23 ms por quadro. Em celular, o padrão é Médio.
- Medida em celular, Médio, com monstros na tela: cerca de 540 chamadas e 750 mil triângulos no quadro com sombra. Evite passar disso.

## Situação atual (v2.9)

Pronto: 1 classe, 1 mapa (níveis 1 a 19), 10 animais espalhados, chefe Mamute, invasão dourada, cavalo, refino até +11, manto, relíquias, baú, automático livre ou fixo, coordenadas na tela, missões de caça, caverna com 4 salas (níveis 20 a 48) e o chefe Verme de Pedra (40), zerar o jogo, atalhos Q/R/T configuráveis, gráficos em 3 níveis, tela cheia, exportar e importar, controles de toque, loja da Nina, lojas só até o Couro, cavalo por missão, dois toques no celular, sons gravados, 7 músicas gravadas, efeitos e música com controle separado, automático que caça o Mamute e com três opções de pegar itens, golpes especiais com aviso no chão, esquiva (E), 4 estilos de arma, itens únicos, desmanche em joia, troca de bônus de relíquia, baú maior, animais Alfa, veios de minério, Livro de caça, missões especiais, mundo mais forte a cada reset, 6 habilidades, painéis grandes no celular, Serra Nevada (níveis 20 a 48) com o chefe Alce Ancestral.

Pontos em aberto:

- **Botões de subir nível:** `BOTOES_NIVEL` em `js/dados/config.js` mostra na Ficha os botões de teste (`sobeTeste()`). Voltar para `false` antes de abrir ao público.
- Preços em moedas estão normais. `TUDO_A_1 = true`, no mesmo arquivo, volta tudo para 1 moeda. Preço novo passa por `preco()`.
- **Refino:** valem as chances reais. `MELHORA_100` começa desligado; o botão "Refino 100%", ao lado dos de subir nível, liga até recarregar a página.
- Equilíbrio medido na v2.6, no automático: 30 s por nível no começo, 1,5 min no 15, 5 min no 48, 4 a 6 poções por minuto, sem mortes. Do 1º ao 10º reset o ritmo é quase o mesmo (`MUNDO`), e a experiência não cresce com o reset de propósito.
- Dano de monstro sai em `step()`, nunca em `draw()`: em segundo plano nada é desenhado.
- O automático vence o Mamute no nível 15 com Couro +4 e cerca de 50 poções; no 12 quase consegue.
- Os sons e as músicas não foram ouvidos por quem programou: volume e escolha dependem do dono. As músicas da v2.0, feitas em código, ele achou chatas.
- Para baixar do OpenGameArt, a sessão precisa usar o ambiente "ferro-e-urze", que libera o site.

- Caverna ou serra: o ritmo de nível é parecido (2 a 6 min por nível no automático). A caverna paga mais joias, a serra mais moedas e itens.
- A serra usa as músicas da floresta; falta uma própria.

Ordem sugerida: teste do dono, cooperativo para 2 e segunda classe.
