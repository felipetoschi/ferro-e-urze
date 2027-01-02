# Ferro e Urze: contexto para continuar o projeto

Leia este arquivo antes de mexer no jogo. Os números completos (monstros, itens, fórmulas, drop, ranking) estão em `docs/JOGO.md`.

## O que é

RPG de ação 3D para um jogador, no navegador, com câmera de cima. Um cavaleiro caça em uma floresta em volta de uma vila murada, sobe de nível, refina itens com risco, guarda no baú e vence os chefes dos territórios para juntar 8 fragmentos.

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
8. **Sem jogo automático.** O dono mandou tirar por completo na v3.0: nada de bot, de coleta sozinha ou de jogo em segundo plano.
9. **Só computador.** O dono cancelou a versão de celular na v3.0: sem controles de toque, sem tela adaptada, sem modelos leves.
10. **O jogo precisa de desafio e de objetivo claro.** O próximo passo fica sempre na tela. Dificuldade é bicho que se comporta diferente, não só mais vida e dano.
11. **Divertido e intuitivo, sem setas nem ajudas.** Ordem do dono (v3.2): nada de seta, tecla flutuante, aviso de ajuda ou sugestão na tela, porque tira a graça. O jogo se explica pelo próprio mundo: cor, pose, som e aviso vermelho no chão. Ficam só as linhas das missões, com a coordenada. **100% raiz (v3.5):** nenhum texto explica como jogar, nem em painel, dica, aviso ou erro; não há comparação de item nem distribuição de pontos. Dado do item, custo e chance podem aparecer.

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
| `js/dados/territorios.js` | `TERR` os 8 territórios (família, nível, entrada, cor), `ANEL` e `SETOR` divisas, `terr(x, z)`, `CAMP` campanha de cada um, `CRIA`, `VOLTA`, `PESO` |
| `js/dados/mapa1.js` | `POND` lagos, `SPOT` um ponto por monstro `[bicho, x, z, nível]`, cada família no seu território, `MAMUTE` lugar do chefe |
| `js/dados/caverna.js` | `CAVX` deslocamento, `CAVN` nível, portas `BOCA` e `SAIDA`, salas, `SPOTC` monstros com nível, `VERME` chefe, `TREMOR`, `VEIO` e `MINA` minério, `naCav(x)`, `trecho(z, x)` |
| `js/dados/serra.js` | `SERX` deslocamento, portas `PASSO` e `DESCE`, `VALE`, `CRISTA`, `GELO`, `SPOTS` monstros com nível, `ALCE` chefe, `naSer(x)`, `lado(x)` (0 floresta, 1 caverna, 2 serra), `PORTAS` |
| `js/dados/missoes.js` | `MISSOES`, `REFMIS` chance do refino do prêmio, `nivelMissao()`; `pr` principal; `cav: 1` é a que dá o cavalo; `tipo` é especial (`ESPECIAL`), sem `m`; `HORDA` |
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
| `js/cena/territorios.js` | teias, tocas dos chefes e ossos, em lugar fixo |
| `js/cena/personagens.js` | `human()`, cavaleiro `H`, prévia da mochila, `dress()`, `guarda()` armas nas costas, `NPC`, baú |
| `js/cena/criaturas.js` | `model()` de cada tipo, `QUAD` medidas e `quadrupede()`, `beast()` |
| `js/cena/itens.js` | `modeloChao()` modelo do item caído no chão |
| `js/cena/render.js` | pós-processamento, `setQ()`, rastro da espada, `spawn()`, `revive()` |
| `js/cena/montaria.js` | `CAV` modelo do cavalo, `montaria()` pose de quem monta |
| `js/jogo/caminho.js` | grade de colisão, `blk()`, `los()`, `path()`, `inTown()` |
| `js/jogo/efeitos.js` | `P`, efeitos, números na tela, `log()`, `big()` |
| `js/jogo/itens.js` | mochila, `store()`, `equip()`, `drop()`, `take()`, `rndItem()`, `fazUnico()` |
| `js/jogo/combate.js` | `kill()` e drop, `gain()`, `hurt()`, `cast()`, `pot()`, `golpeia()` golpe comum por estilo, `hitP()`, `montar()`, `veloc()`, WASD, Shift |
| `js/jogo/atalhos.js` | itens da barra (Q, R, T): `atalho(n)`, `arrumaAtalhos()` (em `upd()`), `poeAtalho()`, `tiraAtalho()`, `usaAtalho()` |
| `js/jogo/habilidades.js` | habilidade do botão direito: `TECHAB` teclas, `habs()`, `habAtual()`, `escolheHab()`, `trocaHab()`, `usaHab()`, `soltaHab()` |
| `js/jogo/missoes.js` | `missoes()` a cada passo paga a pronta e põe outra, `proximaMissao()`, `chefeVez()`, `contaMissao()` (chamada por `kill()`), `pagaMissao()`, `alfas()`, `msSave()` |
| `js/jogo/passo.js` | `step(dt)`, inteligência dos monstros, `invade()` |
| `js/jogo/viagem.js` | `comum()`, `sellJunk()`, `recall()`, `grab()`, `travel()` do Mover |
| `js/jogo/caverna.js` | `portas()` da caverna e da serra, volta do chefe (`verme()`, `esperaVerme()`, `arrumaVerme()`), nome do trecho |
| `js/jogo/golpes.js` | `zona({x, z, r, av, m, f})` aviso no chão, `tremor()`, `especial()` golpe do bicho, `aplica()` efeitos ruins, `rolar()` esquiva |
| `js/jogo/jeitos.js` | `jeito()` como cada bicho se move (`j` em `MOB`), `peso()` escudo, costas e protetora, `esquivaPerfeita()`, `contraAtaque()`, sequência, `ritmo(dt)` |
| `js/jogo/saltos.js` | Salto (`passoSalto()`) e Onda de Corte (`P.cortes`, `voaCortes()`) |
| `js/jogo/veios.js` | `minera(dt)` quebra o veio de quem fica parado ao lado, `arrumaVeios()` |
| `js/jogo/livro.js` | `contaLivro()`, chamada por `kill()` |
| `js/jogo/eventos.js` | missões especiais: `caixas()`, `horda()` (`P.onda`, `m.onda`), `eventos()` a cada passo |
| `js/jogo/campanha.js` | `campanha(dt)` põe no mapa o que a etapa pede, `contaCampanha()` (chamada por `kill()`), `campAtual()`, `principal()` missão principal, `passoCamp()` ninho e fúria do chefe, `textoObjetivo()`, `limpaCamp()` |
| `js/cena/animacao.js` | poses-chave `GOLPES` e `HABIL`, `animaJogador()`, `animaMonstro()` (passo e bote de cada bicho), `animaMorador()` |
| `js/cena/desenho.js` | `draw(dt)`: câmera, efeitos, etiquetas |
| `js/telas/icones.js` | desenhos dos itens e joias em 40 × 40: `ICON[tipo](material)`, `potI()`, `gsv()`, `isv()` |
| `js/telas/hud.js` | barra de baixo, `ui()`, coordenadas e missão em andamento |
| `js/telas/paineis.js` | `VP` (ficha, mochila, loja, forja, baú, missão, ajustes, mover), cliques, refino |
| `js/telas/arrastar.js` | arrastar itens e joias, `rapido()` do botão direito, `dica()` ao passar o mouse, `detSK()` ficha da habilidade |
| `js/telas/save.js` | exportar e importar, `limpaSave()`, `migraSave()`, `zeraJogo()` |
| `js/telas/cursor.js` | cursores e `dropAt()` |
| `js/jogo/controles.js` | mouse, teclado, tela cheia |
| `js/main.js` | salvar, `start()`, laço principal, segundo plano, `window.__g` para testes |

## Nomes curtos

**`S`: o que é salvo**

`lvl` `xp` `pts` nível, exp e pontos livres; `str` `agi` `vit` `ene` atributos; `hp` `mp` `ag` vida, mana e vigor; `gold` moedas; `res` resets; `kills` abates; `gem` joias `{t, r, n, s}` = Bless, Soul, Chaos, Life (nomes escolhidos pelo dono; as letras ficaram para não quebrar saves); `inv` mochila; `eq` equipados por espaço; `bau` 3 a 5 páginas; `ped` pedaços do desmanche; `ve` hora em que cada veio de minério volta; `liv` abates por posição em `MOB` (Livro de caça); `cp` campanha, um `{e, n}` por entrada de `CAMP` (etapas no topo de `campanha.js`); `sk` sem uso desde a v2.9; `x` `z` posição; `q` gráficos (0 a 2); `mute` efeitos desligados; `mus` música ligada; `vm` volume da música (0 a 100); `cav` tem cavalo; `ms` missão secundária `{i, n}` ou null (`p` lugares das caixas); `hab` habilidade escolhida; `oh` ordem delas na barra; `atl` itens de Q, R, T (`'poh0'`, null = livre, false = o jogador esvaziou); `cb` hora em que o chefe da caverna volta; `mf` missões já feitas; `v` versão do save (3).

**Item:** `{id, s, t, l, luck, rel, o, gx, gy}`: `s` tipo em `SLOT`, `t` material (armadura 0 a 4 em `TIER`; o resto 0 a 3 em `TARMA`), `l` refino (0 a 11), `luck` sorte, `rel` relíquia, `w` estilo da arma (sem valor = espada, 1 machado, 2 lança, 3 adagas), `u` item único, `o` adicional (cada ponto vale 4), `gx` `gy` lugar na grade de 8 × 8; todo item ocupa 1 espaço. Pilhas usam `q` (até 100): `poh` vida, `pom` mana, `tel` pergaminho.

**`D`: calculado por `calc()`.** Chame `upd()` depois de mudar atributo ou equipamento: ele recalcula, veste e redesenha.

**`P`: estado momentâneo do jogador**

`path` caminho; `tgt` alvo; `hab` habilidade pedida `{i, m, x, z}`, à espera de chegar perto; `npc` `pick` destino; `act` ação em curso (`k` 0 a 4 igual a `SK`, 5 esquiva, 6 Salto, 7 Onda de Corte); `cd` recargas; `buff` Brado; `dead` tempo caído; `hl` cura pendente; `mont` montado; `ven` `len` `fra` `ton` segundos de veneno, lentidão, fraqueza e derrubado; `rol` recarga da esquiva (`act.k` 5); `perf` contra-ataque pronto; `inv` proteção ao voltar; `calma` segundos sem luta; `seq` `seqT` sequência; `trava` `lenta` `treme` só da tela, no laço do `main.js`.

**Monstro:** `t` dados em `MOB`, `g` modelo, `hp` `max`, `hx` `hz` casa, `ag` bravo, `dead` tempo para renascer, `el` dourado pequeno, `tmp` tempo da invasão, `gone` remover; `sw` tempo do bote, `gp` dano ainda por sair, `rc` tranco ao apanhar; `alfa` animal raro (`poeAlfa()`, `nomeMob()`, `tamanho()`); `camp` `[posição em CAMP, 'ninho' | 'guarda' | 'chefe' | 'cria', número do ninho]`, `fase` fúria do chefe.

**Peças que se movem nos modelos** (`userData` de `part()`): `pe` pata 0 a 3 (2 e 3 na frente), `jo` joelho da pata, `cab` cabeça com a inclinação de repouso, `tl` rabo, `sn` gomo de cobra, `y` pata de aranha e escorpião, `as` asa, `pz` pinça, `cd` gomo da cauda, `vm` gomo do verme.

**`MOB`:** `n` nome, `l` nível, `s` tamanho, `k` modelo, `c` cor, `v` variação, `ag` ataca primeiro, `rg` alcance, `sc` cor do tiro, `boss`, `gd` dourado da invasão (1 pequeno, 2 grande), `cav` da caverna, `ser` da serra, `mo` e `it` vezes as moedas e a chance de item, `jo` vezes a chance de Soul e Life, `es` golpe especial (ou lista), `mat` chama a matilha, `su` cura ao morder, `ter` chefe de território, `vi` e `da` vezes a vida e o dano, `fixo` não anda.

## Como o jogo roda

- A cada quadro: `step(dt)` (regras) → `draw(dt)` (imagem) → `ui()` a cada 0,1 s.
- Aba em segundo plano: o jogo para.
- Salva em `localStorage` (`ferro-e-urze`) a cada 5 s e ao sair. O personagem anterior a uma importação fica em `ferro-e-urze-antes`.
- Posição interna: x e z de -`HALF` a `HALF` (128), com a vila em 0,0. Na tela, soma `HALF`: `cx(v)`. Não há mapa nem minimapa, só coordenadas, a pedido do dono. A do jogador fica à esquerda, embaixo da região e do nível e em cima do objetivo, também a pedido dele.
- **Territórios:** as Teias são o anel em volta da vila (até `ANEL`), e os outros cinco são fatias medidas em graus a partir do norte (`SETOR`). `terr()` ondula as divisas. O chão e as folhas são tingidos pelas cores de `TERR`.
- **Campanha:** os bichos dela nascem por `poeCamp()`, só quando a etapa pede, e não estão em `SPOT`.
- **Agressivos** (v3.5, ordem do dono): do nível 5 (`AGRIDE`) em diante, todo bicho ataca primeiro, até perto da vila. A invasão dourada só nasce a 50 ou mais do centro.
- **Missões** (v3.5, ordem do dono): sempre duas, uma principal (campanha, um território por vez, e depois os chefes `pr`) e uma secundária (`S.ms`). Aparecem e pagam sozinhas, sem morador. **Nunca mais de 10 bichos**, e missão feita (`S.mf`) não volta.
- **Mouse**, a pedido do dono: (v3.3) esquerdo anda, pega e ataca com o golpe comum (`ataca()`); nada é selecionado (v3.5): o mouse em cima do bicho mostra só nome e nível (`nomeHov()`), e barra de vida é só do chefe em luta; direito usa a habilidade escolhida (`usaHab()`); 1 a 6 escolhem qual. Os itens da barra ficam em Q, R e T.
- `ZOOM` limita a câmera: sempre perto, 3 voltas da roda.
- `D.run`: sem bota +5 (`BOTA_CORRE`), `veloc()` dá 62,5% (`ANDA`). O cavalo não depende da bota.
- **Caverna:** mesmo mundo, deslocada 300 no X, com grade própria (`GRC`). **Serra:** igual, deslocada −300 (`GRS`), ao ar livre. `desl(x)` diz o deslocamento; use `onde(x, z)` para escrever um lugar. `path()` para o outro lado leva até a porta. `trocaMundo()` muda luz e neblina e tira da cena os bichos do outro lado.
- Item de monstro vem de +0 a +6 (`REFMOB`). `rndItem(l, rel, true)` é o prêmio de missão, com chances melhores (`REFMIS`).
- Árvore esconde o jogador, a pedido do dono. Só as paredes da caverna abrem um buraco em volta dele (`fade` em `patch()`).
- Nada é pego sozinho, nem moeda.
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
- **Habilidade:** fim de `SK` (com `d`, o texto da dica), efeito em `cast()`, poses em `HABIL`, ícone em `SI` e lugar em `ORDSK` (`hud.js`).
- **Campanha de mais um território:** entrada no fim de `CAMP` (a posição fica salva em `S.cp`), chefe no fim de `MOB` com `boss` e `ter`, toca a 50 ou mais do centro, enfeite em `js/cena/territorios.js`. Os testes já conferem tudo sozinhos.
- **Painel:** função em `VP` que devolve `[título, html]`. `<!--|-->` separa as duas colunas. Os botões usam `data-*`, tratados no `onclick` de `#pn`.
- **Outro mapa:** siga o modelo da serra: deslocamento em X, valor novo em `lado()`, grade em `grade()`, entrada em `PORTAS` e luz em `trocaMundo()`. Textura nova em `js/cena` gasta sorteio de `sr()`: guarde e devolva `sd`, senão a floresta muda de lugar.

## Cuidados

- O texto dos painéis entra por `innerHTML`. Dado que vem de fora, como save importado, só passa por `limpaSave()`.
- No artefato do Claude, baixar arquivo é bloqueado; por isso o botão some quando existe `window.claude`.
- `tools/gerar-doc.js` lê os números do jogo, mas as fórmulas em texto e as chances de moeda, item e poção estão escritas nele. Mudou no jogo, mude lá.
- `__g.fast = true` desliga textos, números e **sons** para simular rápido. Erro nessas partes não aparece assim: foi como a trava dos ninhos passou. Quem pega é `resiste()`.
- Modelo novo de bicho precisa de voz `b` + modelo em `SOM`; o teste confere.

## Desempenho

- O mapa é sorteado com semente fixa (`sr()`): obstáculo precisa cair sempre no mesmo lugar.
- `inst()` divide árvores, capim e pedras em blocos, e `cull()` esconde os que a câmera não vê.
- `bakeFixo()` junta o cenário parado em uma malha por material. Use em tudo que não se move.
- Bonito (2): brilho, relevo, luzes e sombra em tudo. Médio (1) e Leve (0): desenho direto, sombra atualizada a cada 2 ou 3 quadros e manchas no lugar da sombra dos monstros.
- `escala` baixa a resolução sozinha se passar de 23 ms por quadro.

## Situação atual (v3.5)

Pronto: 1 classe; floresta de 256 × 256 com 6 territórios (níveis 1 a 19), caverna e Serra Nevada (20 a 48); campanha completa das Teias (Aranha-Mãe) e do Brejo (Jacaré Ancião), com ninhos, guarda, chefe e fragmento; painel e linha de objetivo; chefes Mamute, Verme de Pedra e Alce Ancestral, ainda fora da campanha; invasão dourada, animais Alfa, cavalo, refino até +11, manto, relíquias, itens únicos, desmanche, baú, missões principais e secundárias, Livro de caça, 4 estilos de arma, 6 habilidades, esquiva, veios de minério, reset, sons e músicas gravados, gráficos em 3 níveis, exportar e importar.

Na v3.1 entraram: esquiva perfeita, sequência, jeitos de lutar, guarda com protetora, habilidades mais cedo (níveis 2, 5, 8, 12, 18 e 25).

Na v3.2: corrigida a trava perto dos ninhos (faltava o som deles), um erro em uma parte do quadro não para mais o jogo (`tenta()` em `main.js`), saíram seta e ajudas, e entrou o teste de resistência (`resiste()`), que joga ao acaso com som e textos ligados.

Na v3.3: **poção sem tempo de espera**, ordem do dono ("não faz sentido"). Não pôr de volta; se um chefe ficar fácil demais, mexer no chefe. Mudaram também os controles (veja **Mouse**).

**Plano combinado com o dono**, uma etapa por vez, para ele jogar e opinar antes da próxima:

1. Feito na v3.0: mapa grande, Teias e Brejo.
2. Campanha dos outros seis: Alcateia (lobo líder), Campo (javali de guerra), Savana (leão rei), Mata dos Ursos (Mamute), Caverna (Verme de Pedra) e Serra (Alce Ancestral). Os três chefes que já existem passam a dar fragmento.
3. Último chefe, nível 50, aberto pelos 8 fragmentos.
4. Dificuldades Difícil (50 a 75) e Pesadelo (75 a 100), com o mesmo personagem, fragmentos novos, golpes novos e recompensa própria. **Nessa etapa sai o reset**; quem já resetou fica com os pontos.

Pontos em aberto:

- **Botões de subir nível:** `BOTOES_NIVEL` em `js/dados/config.js` mostra na Ficha os botões de teste (`sobeTeste()`). Voltar para `false` antes de abrir ao público.
- Preços em moedas estão normais. `TUDO_A_1 = true`, no mesmo arquivo, volta tudo para 1 moeda. Preço novo passa por `preco()`.
- **Refino:** valem as chances reais. `MELHORA_100` começa desligado; o botão "Refino 100%", ao lado dos de subir nível, liga até recarregar a página.
- Chefes medidos na v3.1 com um jogador simulado: no nível indicado em `pede`, quem esquiva quase sempre vence (Aranha-Mãe em 40 s, Jacaré em 60 s) e quem só bebe poção costuma cair. Falta a opinião do dono jogando.
- Dano de monstro sai em `step()`, nunca em `draw()`.
- Os sons e as músicas não foram ouvidos por quem programou: volume e escolha dependem do dono. As músicas da v2.0, feitas em código, ele achou chatas.
- Para baixar do OpenGameArt, a sessão precisa usar o ambiente "ferro-e-urze", que libera o site.

- Caverna ou serra: o ritmo de nível é parecido. A caverna paga mais joias, a serra mais moedas e itens.
- A serra usa as músicas da floresta; falta uma própria.

Depois do plano acima: cooperativo para 2 e segunda classe.
