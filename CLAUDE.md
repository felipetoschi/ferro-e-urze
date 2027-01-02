# Ferro e Urze: contexto para continuar o projeto

Leia este arquivo antes de mexer no jogo. Os números completos (monstros, itens, fórmulas, drop, ranking) estão em `docs/JOGO.md`.

## O que é

RPG de ação 3D para um jogador, no navegador, com câmera de cima. Um cavaleiro caça em uma floresta em volta de uma vila murada, sobe de nível, refina itens com risco, guarda no baú e reseta no nível 50.

- Jogo online: https://felipetoschi.github.io/ferro-e-urze/ (GitHub Pages, branch `main`, raiz)
- Também existe como artefato "Ferro e Urze" no Claude do dono, com os mesmos arquivos.
- Tecnologia: HTML, CSS e JavaScript puro com Three.js r128. Sem build e sem imagens: texturas, modelos, ícones e sons são feitos em código.

## Regras do projeto

1. **Jogo original.** O gênero é o dos MMORPGs clássicos de farm e refino, mas nome, criaturas, mapas, itens, arte e números são próprios. Não copiar listas de monstros, nomes, mapas ou visual de outro jogo.
2. **Textos em português do Brasil.** Respostas francas e diretas. Fazer o que foi pedido, sem inventar monstros ou sistemas que ninguém pediu.
3. **Nunca quebrar saves.** Campo novo em `S` precisa de valor padrão e de entrada em `limpaSave()`.
4. **Sem barra de rolagem** nos painéis: tudo cabe na tela. **E painel parado:** ele não muda de tamanho, nem os botões de lugar, enquanto está aberto. Item escolhido aparece em `inf()` (aviso, botões, ficha), de altura fixa no CSS; o teste confere.
5. **Atualizar tudo junto:** código, `docs/JOGO.md`, este arquivo, GitHub e, se usado, o artefato.
6. **Publicar sempre, sem perguntar.** Ordem permanente do dono: terminada a mudança e com os testes em "ok", enviar para a `main` (que atualiza o jogo online) e conferir se a publicação deu certo. Nunca forçar o push.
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
| `js/dados/itens.js` | `TIER` materiais de armadura, `TARMA` de arma e escudo, `mats(tipo)`, `CAVALO`, `SLOT` tipos, `POT` poções de mana, `POTV` de vida (a maçã vem primeiro), `pots(tipo)`, `RELS` relíquias, `GEM` joias, ícones |
| `js/dados/monstros.js` | `MOB`, `mhp()`, `mdn()` dano e `CAVF` dureza da caverna |
| `js/dados/mapa1.js` | `SPOT` um ponto por monstro, do mais fraco (perto) ao mais forte (longe), `MAMUTE` lugar do chefe |
| `js/dados/caverna.js` | `CAVX` deslocamento, `CAVN` nível, portas `BOCA` e `SAIDA`, salas, `SPOTC` monstros com nível, `VERME` chefe, `TREMOR`, `naCav(x)`, `trecho(z)` |
| `js/dados/missoes.js` | `MISSOES`, `REFMIS` chance do refino do prêmio, `nivelMissao()`; `cav: 1` é a que dá o cavalo |
| `js/dados/habilidades.js` | `SK`, `need()` exp para subir, `mxp()` exp por monstro |
| `js/dados/refino.js` | `chance()`, `cost()`, `mch()` chance do manto |
| `js/dados/loja.js` | `SHOP()` do Tonho, `LOJA2(aba)` da Nina e `VENDE` até que material vendem |
| `js/jogo/personagem.js` | `S`, `D`, `calc()`, `mk()`, `nm()`, `val()`, `price()`, requisitos |
| `js/jogo/som.js` | `snd()`, `chord()`, `plim()` joia caindo |
| `js/cena/motor.js` | renderizador, luz, texturas, materiais, geometria, `bake()` |
| `js/cena/mapa1.js` | chão, rio, floresta, lagos, vila, pontes |
| `js/cena/caverna.js` | `cavD()` distância até a parede, relevo com luz pintada, boca na floresta, `trocaMundo()`, `luzCaverna()` |
| `js/cena/personagens.js` | `human()`, cavaleiro `H`, prévia da mochila, `dress()`, `guarda()` armas nas costas, `NPC`, baú |
| `js/cena/criaturas.js` | `model()` de cada tipo, `QUAD` medidas e `quadrupede()`, `beast()` |
| `js/cena/itens.js` | `modeloChao()` modelo do item caído no chão |
| `js/cena/render.js` | pós-processamento, `setQ()`, rastro da espada, `spawn()`, `revive()` |
| `js/cena/montaria.js` | `CAV` modelo do cavalo, `montaria()` pose de quem monta |
| `js/jogo/caminho.js` | grade de colisão, `blk()`, `los()`, `path()`, `inTown()` |
| `js/jogo/efeitos.js` | `P`, efeitos, números na tela, `log()`, `big()` |
| `js/jogo/itens.js` | mochila, `store()`, `equip()`, `drop()`, `take()`, `rndItem()` |
| `js/jogo/combate.js` | `kill()` e drop, `gain()`, `hurt()`, `cast()`, `pot()`, `hitP()`, `montar()`, `veloc()`, WASD, Shift |
| `js/jogo/atalhos.js` | atalhos Q, R, T: `atalho(n)`, `arrumaAtalhos()` (em `upd()`), `poeAtalho()`, `tiraAtalho()`, `usaAtalho()` |
| `js/jogo/missoes.js` | `aceitaMissao()`, `contaMissao()` (chamada por `kill()`), `recebeMissao()` |
| `js/jogo/passo.js` | `step(dt)`, inteligência dos monstros, `invade()` |
| `js/jogo/automatico.js` | `autoStep()`, compra de poção, `travel()`, `recall()`, `grab()` |
| `js/jogo/caverna.js` | `portas()`, volta do chefe (`verme()`, `esperaVerme()`, `arrumaVerme()`), `tremor()`, `zonas()` |
| `js/cena/animacao.js` | poses-chave `GOLPES` e `HABIL`, `animaJogador()`, `animaMonstro()` (passo e bote de cada bicho), `animaMorador()` |
| `js/cena/desenho.js` | `draw(dt)`: câmera, efeitos, etiquetas |
| `js/telas/icones.js` | desenhos dos itens e joias em 40 × 40: `ICON[tipo](material)`, `potI()`, `gsv()`, `isv()` |
| `js/telas/hud.js` | barra de baixo, `ui()`, coordenadas e missão em andamento |
| `js/telas/paineis.js` | `VP` (ficha, mochila, loja, forja, baú, missão, ajustes, mover), cliques, refino |
| `js/telas/arrastar.js` | arrastar itens e joias, `rapido()` do botão direito e dos dois toques, `dica()` ao passar o mouse |
| `js/telas/toque.js` | analógico `JOY`, botões de ação, girar a tela |
| `js/telas/save.js` | exportar e importar, `limpaSave()`, `migraSave()`, `zeraJogo()` |
| `js/telas/cursor.js` | cursores e `dropAt()` |
| `js/jogo/controles.js` | mouse, toque, teclado, tela cheia |
| `js/main.js` | salvar, `start()`, laço principal, segundo plano, `window.__g` para testes |

## Nomes curtos

**`S`: o que é salvo**

`lvl` `xp` `pts` nível, exp e pontos livres; `str` `agi` `vit` `ene` atributos; `hp` `mp` `ag` vida, mana e vigor; `gold` moedas; `res` resets; `kills` abates; `gem` joias `{t, r, n, s}` = Bless, Soul, Chaos, Life (nomes escolhidos pelo dono; as letras ficaram para não quebrar saves); `inv` mochila; `eq` equipados por espaço; `bau` 3 páginas; `au` opções do automático; `fx` posição salva do bot; `sk` habilidade escolhida; `x` `z` posição; `q` gráficos (0 a 2); `tq` botões de toque (sem valor = automático); `mute` som; `cav` tem cavalo; `ms` missão `{i, n}` ou null; `atl` atalhos Q, R, T (`'poh0'`, null = livre, false = o jogador esvaziou); `cb` hora em que o chefe da caverna volta; `v` versão do save (3).

**Item:** `{id, s, t, l, luck, rel, o, gx, gy}`: `s` tipo em `SLOT`, `t` material (armadura 0 a 4 em `TIER`; o resto 0 a 3 em `TARMA`), `l` refino (0 a 11), `luck` sorte, `rel` relíquia, `o` adicional (cada ponto vale 4), `gx` `gy` lugar na grade de 8 × 8; todo item ocupa 1 espaço. Pilhas usam `q` (até 100): `poh` vida, `pom` mana, `tel` pergaminho.

**`D`: calculado por `calc()`.** Chame `upd()` depois de mudar atributo ou equipamento: ele recalcula, veste e redesenha.

**`P`: estado momentâneo do jogador**

`path` caminho; `tgt` alvo; `npc` `pick` destino; `act` ação em curso (`k` 0 a 4); `cd` recargas; `buff` Brado; `dead` tempo caído; `auto` automático ligado; `man` comando manual em curso; `trip` `'go'` ou `'back'`; `ax` `az` ponto de caça; `useSk` habilidade do botão direito; `hl` cura pendente; `mont` montado.

**Monstro:** `t` dados em `MOB`, `g` modelo, `hp` `max`, `hx` `hz` casa, `ag` bravo, `dead` tempo para renascer, `el` dourado pequeno, `tmp` tempo da invasão, `gone` remover; `sw` tempo do bote, `gp` dano ainda por sair, `rc` tranco ao apanhar.

**Peças que se movem nos modelos** (`userData` de `part()`): `pe` pata 0 a 3 (2 e 3 na frente), `jo` joelho da pata, `cab` cabeça com a inclinação de repouso, `tl` rabo, `sn` gomo de cobra, `y` pata de aranha e escorpião, `as` asa, `pz` pinça, `cd` gomo da cauda, `vm` gomo do verme.

**`MOB`:** `n` nome, `l` nível, `s` tamanho, `k` modelo, `c` cor, `v` variação, `ag` ataca primeiro, `rg` alcance, `sc` cor do tiro, `boss`, `gd` dourado da invasão (1 pequeno, 2 grande), `cav` da caverna, `jo` vezes a chance de Soul e Life.

## Como o jogo roda

- A cada quadro: `step(dt)` (regras) → `draw(dt)` (imagem) → `ui()` a cada 0,1 s.
- Aba em segundo plano com o automático ligado: um Worker continua chamando `step()`.
- Salva em `localStorage` (`ferro-e-urze`) a cada 5 s e ao sair. O personagem anterior a uma importação fica em `ferro-e-urze-antes`.
- Posição interna: x e z de -`HALF` a `HALF` (80), com a vila em 0,0. Na tela, soma `HALF`: `cx(v)`. Não há mapa nem minimapa, só coordenadas, a pedido do dono.
- Quem ataca primeiro, e a invasão dourada, só nasce a 50 ou mais do centro. Perto da vila só ficam passivos; o teste confere.
- `ZOOM` limita a câmera: sempre perto, 3 voltas da roda.
- `D.run`: sem bota +5 (`BOTA_CORRE`), `veloc()` dá 62,5% (`ANDA`). O cavalo não depende da bota.
- **Caverna:** mesmo mundo, deslocada 300 no X, com grade própria (`GRC`). `desl(x)` diz o deslocamento; use `onde(x, z)` para escrever um lugar. `path()` para o outro lado leva até a porta. `trocaMundo()` muda luz e neblina e tira da cena os bichos do outro lado.
- Monstro derruba só item +0. `rndItem(l, rel, true)` é o prêmio de missão, de +0 a +6.
- `rvD(x, z)` é a distância até a muralha; o rio vai de 2,2 a 6. Só as pontes liberam a passagem (`brL`, `brY`).
- `bake()` junta as peças de um modelo em poucas malhas. Peça que se move precisa ser grupo próprio, criado com `part()`.
- Cores passam por `C()`, que converte para a luz linear.

## Como adicionar

- **Monstro:** entrada no fim de `MOB` (a posição na lista é usada por `SPOT`, pelas missões, pela invasão e pelo menu Mover) e pontos em `SPOT`. Modelo novo: medidas em `QUAD` se tiver quatro patas, ou um bloco `if (t.k == '...')` em `model()`.
- **Item ou material:** `itens.js`. Material novo entra no fim de `TIER` ou `TARMA` e precisa de valor nos `v` de `SLOT` (e em `SW`, se for arma). No meio da lista, muda os saves: suba `v` e trate em `migraSave()`.
- **Missão:** entrada no fim de `MISSOES` (a posição fica salva em `S.ms.i`).
- **Habilidade:** `SK`, efeito em `cast()`, poses em `HABIL`, ícone em `hud.js`.
- **Painel:** função em `VP` que devolve `[título, html]`. `<!--|-->` separa as duas colunas. Os botões usam `data-*`, tratados no `onclick` de `#pn`.
- **Mapa 2:** siga o modelo da caverna: outro deslocamento em X, grade própria em `desl()` e `blk()`, portas e `trocaMundo()`.

## Cuidados

- O texto dos painéis entra por `innerHTML`. Dado que vem de fora, como save importado, só passa por `limpaSave()`.
- No artefato do Claude, baixar arquivo é bloqueado; por isso o botão some quando existe `window.claude`.
- `tools/gerar-doc.js` lê os números do jogo, mas as fórmulas em texto e as chances de drop estão escritas nele. Mudou no jogo, mude lá.
- `__g.fast = true` desliga textos e números na tela para simular rápido.

## Desempenho

- `LEVE` (tela de toque) cria modelos com menos polígonos. Não pode mudar posição de obstáculo: o mapa precisa ser igual em todo aparelho.
- `inst()` divide árvores, capim e pedras em blocos, e `cull()` esconde os que a câmera não vê.
- `bakeFixo()` junta o cenário parado em uma malha por material. Use em tudo que não se move.
- Bonito (2): brilho, relevo, luzes e sombra em tudo. Médio (1) e Leve (0): desenho direto, sombra atualizada a cada 2 ou 3 quadros e manchas no lugar da sombra dos monstros.
- `escala` baixa a resolução sozinha se passar de 23 ms por quadro. Em celular, o padrão é Médio.
- Medida em celular, Médio, com monstros na tela: cerca de 540 chamadas e 750 mil triângulos no quadro com sombra. Evite passar disso.

## Situação atual (v1.9)

Pronto: 1 classe, 1 mapa (níveis 1 a 15), 8 animais espalhados, chefe Mamute, invasão dourada, cavalo, refino até +11, manto, relíquias, baú, automático livre ou fixo, coordenadas na tela, missões de caça, caverna com 3 salas (níveis 20 a 38) e o chefe Verme de Pedra (40), zerar o jogo, atalhos Q/R/T configuráveis, gráficos em 3 níveis, tela cheia, exportar e importar, controles de toque, loja da Nina, lojas só até o Couro, cavalo por missão, dois toques no celular.

Pontos em aberto:

- **Botões de subir nível:** `BOTOES_NIVEL` em `js/dados/config.js` mostra na Ficha os botões de teste (`sobeTeste()`). Voltar para `false` antes de abrir ao público.
- Preços em moedas estão normais. `TUDO_A_1 = true`, no mesmo arquivo, volta tudo para 1 moeda. Preço novo passa por `preco()`.
- **Melhora em 100%:** `MELHORA_100`, no mesmo arquivo, faz refino, adicional e manto nunca falharem. Voltar para `false` antes de abrir ao público.
- Na floresta, com poção, o automático quase não morre. Na caverna ele gasta de 3 a 11 poções por minuto.
- Do nível 40 ao 50 só há o chefe da caverna e a sala 3.
- No nível 1, o automático abate cerca de 50 em 5 minutos no teste (eram 115 na v1.3): rever a experiência.
- No celular, os painéis ainda ficam pequenos.

## Próximas alterações (v2.0, anotadas e planejadas a pedido do dono: não fazer até ele mandar)

O que está como "proposta" é sugestão do plano, não pedido do dono.

1. **Começo só com o básico.** Espada de Madeira equipada, 20 maçãs e 0 moedas. Nada mais.
   - `kitInicial()` em `js/main.js`: ficam só a espada e as maçãs. Saem mana, escudo e pergaminhos. Manter `S.tl = 1`, senão `start()` dá 3 pergaminhos.
   - Em `S` (`js/jogo/personagem.js`): `gold` de 300 para 0 e `gem.t` de 2 para 0. Vale também para Zerar o jogo, que usa `INICIAL`. Quem já joga não muda.
   - Trocar a dica de arrastar o escudo, no fim de `start()`. Ajustar os testes que esperam 300 moedas e itens do começo, e a documentação.
2. **Música de fundo.** Mais de uma, para não repetir; na caverna, uma mais rápida.
   - Proposta: música própria feita em código, sem arquivo, em `js/jogo/musica.js`: 1 tema calmo para a vila, 3 para a floresta (sorteados, sem repetir o anterior) e 1 rápido para a caverna. Troca com passagem suave, conforme `inTown()` e `naCav()`.
   - Agendar as notas pelo relógio do `AudioContext`. Parar com a aba escondida. Só começa depois do primeiro toque ou clique (o navegador exige), onde `AC` nasce, em `js/jogo/controles.js`.
   - Proposta: botão "Música" separado do som, em Ajustes. Campo novo `S.mus` (padrão ligado, entrada em `limpaSave()`). `S.mute` cala tudo.
3. **Sem bot, não pegar nada sozinho, nem moeda.**
   - Causa: `js/jogo/passo.js`, no laço de `drops`, pega moeda a menos de 1,6 de distância, sempre. Passa a exigir `P.auto` e a opção do item 6.
   - Continua pegando por ordem do jogador: clicar no item, Espaço e o botão da mão.
4. **Morrer perde 1/3 da experiência da barra.** Hoje são 5%.
   - `fere()` em `js/jogo/combate.js`: `S.xp * 0.05` vira `S.xp / 3`. Só a barra atual: nunca perde nível. Mudar a documentação e criar teste.
5. **Bot atacar o Mamute.**
   - Causa: `autoStep()` em `js/jogo/automatico.js` descarta todo `m.t.boss`, mesmo quando o chefe já está atacando.
   - Liberar o Mamute como alvo dentro da distância de caça, com a regra de nível dos outros (até 4 acima do jogador). Se um chefe já estiver atacando, o bot revida.
   - Proposta: o Verme de Pedra continua fora da busca, porque o bot não desvia do tremor. Testar se o bot vence o Mamute no nível 11 e no 15.
6. **Opções do bot que não funcionam.** Testar uma por uma, ligada e desligada. Já encontrado lendo o código:
   - "Pegar todos os itens: Não" nunca quis dizer "nada": `want()` segue pegando moeda, joia, poção, anel, colar e item melhor. E a moeda do item 3 ignora qualquer opção. Trocar por três escolhas: **Nada**, **Só o que vale** e **Tudo**. Campo novo `S.au.pg` (0, 1, 2); save antigo: `all` ligado vira 2, desligado vira 1.
   - "Comprar poção na vila: Não" é ignorada com a vida abaixo de 25%: ele vai à vila e compra mesmo assim. Com "Não", não pode ir nem comprar.
   - Conferir também: poção de vida e mana por porcentagem, distância, Meia-lua, Rodopio, Brado, vender comuns, voltar depois de morrer, Livre e Fixa. Um teste para cada.
7. **Sons melhores e mais variados.** Hoje são só apitos de oscilador (`snd()`), quase sempre o mesmo.
   - Usar gravações reais de licença CC0 (uso livre, sem crédito). Fonte já conferida: pacote npm `game-sound-effects` 0.2.6, com 997 sons em MP3, média de 17 KB (Kenney, OpenGameArt, Freesound). O npm é acessível daqui.
   - Mapa proposto: espada `whoosh`, `knifeSlice`, `drawKnife`; acerto `impactMetal`, `chop`; passos `footstep_grass`, `footstep_concrete` (vila e caverna), `footstep_wood` (ponte); bichos `wolf_howl`, `roar`, `hiss`, `frog`, `pig`, `wing_flap`, `sting`; chefe `ground_slam`; moedas `handleCoins`; joia `chime`; beber `drink`; maçã `eat`; equipar `cloth`, `metalLatch`, `dropLeather`; forja `hammer`, `clang`; cavalo `horse`; portal `portal`; ambiente `bird`, `forest`, `campfire`, `drip`.
   - De 2 a 4 variações por ação, sem repetir a última, com leve mudança de tom e volume pela distância. Limite de sons ao mesmo tempo. Cerca de 60 arquivos em `sons/`, perto de 1 MB, carregados depois do jogo abrir. Se um arquivo falhar, toca o som atual.
   - Muda a regra "sons feitos em código" do começo deste arquivo. Enviar `sons/` também ao artefato e conferir se ele toca lá. Ouvir é com o dono: o teste só confere que carrega e dispara.
8. **Monstro volta a derrubar item de +0 a +6.** Inclusive os do começo.
   - `rndItem()` em `js/jogo/itens.js`: monstro passa a sortear o refino, com tabela própria `REFMOB` em `js/dados/refino.js`, mais dura que a das missões (`REFMIS`).
   - Proposta: +0 60%, +1 18%, +2 10%, +3 6%, +4 3,5%, +5 1,7%, +6 0,8%. Igual para todos os monstros.
   - Mudar o teste "monstro derruba só +0", a linha de `rndItem` em "Como o jogo roda" e a documentação.
9. **Menos joias dos monstros.**
   - Em `kill()`, `js/jogo/combate.js`. Proposta, cerca de metade: Bless 3,5% → 1,7%; Soul 2,2% → 1,1%; Chaos 1,3% → 0,6%; Life 1,2% → 0,6%. Lobo Dourado: 40, 30 e 20% → 20, 15 e 10%.
   - Proposta: as garantidas dos chefes e as das missões não mudam. Passar os números para uma tabela em `js/dados`, para a documentação ler de lá.

10. **Moradores virados para o lado certo.** Hoje há morador de frente para a parede.
   - Causa: nenhum dos quatro tem rotação (`h.g.rotation.y` = 0 em `js/cena/personagens.js`), então todos olham para o sul. A pior é a Nina: fica de frente para a muralha e de costas para a praça.
   - Virar cada um para o centro da praça, onde fica o braseiro: `Math.atan2(-x, -z)`. Nina gira junto com o mostruário dela. Zefa bate o martelo ao lado da bigorna, no ar: pôr a bigorna na frente dela.
   - Se mudar o lugar de bigorna ou mostruário, mudar junto o obstáculo em `OB` e conferir que dá para chegar em todos (o teste já confere). Conferir em imagem, no computador e no celular.
11. **Mão de pegar item ao passar o mouse em morador.** Mostra que dá para clicar.
   - `atualizaCursor()` em `js/telas/cursor.js`: usar `CUR_MAO` também quando `pickAt(...mouse, NPC, 46)` achar alguém, a mesma área do clique em `order()`. Ordem igual à do clique: monstro, item, morador.
   - O baú está em `NPC`, então ganha a mão também. Criar teste do cursor. Não vale para toque, que não tem ponteiro.

**Ordem de execução:** itens 1, 3, 4, 8 e 9 (números e regras), depois 10 e 11 (moradores), depois 5 e 6 (bot, com simulação), depois 7 e 2 (som e música). Tudo na mesma versão, com os testes em "ok" antes de publicar.

Ordem sugerida: equilíbrio, mapa 2, cooperativo para 2 e segunda classe.
