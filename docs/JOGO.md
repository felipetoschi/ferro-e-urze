# Ferro e Urze: tudo sobre o jogo

> Gerado por `node tools/gerar-doc.js` com os números de `js/dados` e `js/jogo/personagem.js`. Mudou um número lá? Rode o comando de novo. As fórmulas e as chances de drop estão escritas no próprio gerador: se mudar no jogo, mude lá também.

1. [Resumo](#1-resumo)
2. [Controles](#2-controles)
3. [Personagem e fórmulas](#3-personagem-e-fórmulas)
4. [Habilidades](#4-habilidades)
5. [Monstros](#5-monstros)
6. [Drop](#6-drop)
7. [Itens](#7-itens)
8. [Ranking de itens](#8-ranking-de-itens)
9. [Joias e refino](#9-joias-e-refino)
10. [Loja](#10-loja)
11. [Mapa](#11-mapa)
12. [Territórios e campanha](#12-territórios-e-campanha)
13. [Como expandir](#13-como-expandir)
14. [Missões](#14-missões)

## 1. Resumo

RPG de ação 3D para um jogador, com câmera de cima, no navegador. Um cavaleiro sai de uma vila cercada por um rio, caça na floresta, sobe de nível, refina equipamento e reseta para ficar mais forte.

- Nível máximo: **50**. Nele, o reset é liberado.
- Mochila de 8 × 8 espaços e baú com 3 páginas de 8 × 8 (até 5: as outras custam 30.000 e 100.000 moedas). Todo item ocupa 1 espaço.
- O personagem começa com a Espada de Madeira equipada, 20 maçãs e nenhuma moeda.
- O progresso fica no navegador (`localStorage`, chave `ferro-e-urze`). Em Ajustes dá para exportar e importar o personagem.

## 2. Controles

| Tecla | Ação |
| --- | --- |
| WASD | Andar |
| Botão esquerdo | Andar, selecionar monstro (sem atacar), pegar item e falar com morador |
| Botão direito | Golpe comum no monstro sob o mouse; sem ele, no selecionado; sem nenhum, no mais perto. Segurando, passa para o próximo |
| Shift (segurar) | Atacar o mais perto |
| 1 a 6 | Usar habilidade, na direção do monstro selecionado ou do mouse |
| Q / R / T | Atalhos da barra: cura / mana / Pergaminho de Retorno, conforme entram na mochila |
| Espaço | Pegar tudo o que está em volta; sem nada perto, o item mais próximo, até 16 de distância |
| G | Vestir o item melhor que acabou de ser pego |
| E | Esquivar: rolamento de 4,8 de distância na direção das teclas. Gasta 12 de vigor, recarrega em 1,6 s, e nada acerta durante ele |
| H | Montar e desmontar do cavalo |
| C / V / X / L / O | Ficha / mochila / ajustes / Livro de caça / objetivos |
| M / N / B / F | Mover para uma área / efeitos sonoros / música / tela cheia |
| Roda do mouse | Zoom, sempre perto: 3 voltas do mais perto ao limite |

O ponteiro é uma manopla de ferro. Ele vira uma mão sobre um item caído e uma flecha-lâmina sobre um monstro. Passar o mouse em item, joia, produto da loja, poção da barra ou item caído mostra as informações, com o preço ou o valor de venda.

Na vila, o cavaleiro guarda a espada e o escudo nas costas. Quando cai uma joia, toca um "plim". As músicas mudam entre vila, floresta e caverna. Efeitos (N) e Música (B) ligam e desligam separados, e o volume da música fica em Ajustes. Quem passa atrás de uma árvore fica escondido por ela.

## 3. Personagem e fórmulas

Começa com força 28, agilidade 20, vitalidade 25 e energia 10. Cada nível dá **5 pontos**, e **6** do nível 31 em diante.

| Valor | Fórmula |
| --- | --- |
| Dano mínimo | (força ÷ 5,5 + agilidade ÷ 40 + arma × estilo × 0,85) × bônus |
| Dano máximo | (força ÷ 3,7 + agilidade ÷ 25 + arma × estilo × 1,15) × bônus |
| Defesa | agilidade ÷ 3,5 + soma das peças, +12% com as 5 peças do mesmo material e +30% com o Brado |
| Vida | (100 + nível × 4,5 + (vitalidade − 25) × 5) × (1 + anéis + relíquias) |
| Mana | 30 + nível + (energia − 10) × 2,5 |
| Vigor | 40 + nível + (soma dos 4 atributos) ÷ 12 |
| Precisão | nível × 4 + agilidade × 1,2 + força ÷ 4 |
| Ataques por segundo | (1,2 + agilidade ÷ 220) × estilo da arma × relíquias |
| Esquiva | agilidade ÷ 900, até 35%, mais as relíquias |
| Crítico | 4% + 5% por item com sorte equipado |
| Golpe perfeito | 5% por relíquia equipada |
| Força das habilidades | 1 + energia ÷ 350 |
| Velocidade ao andar | 6,2 + 0,08 por nível de refino da bota + 1,3 com manto. Sem bota +5 ou mais, 62,5% disso; a cavalo, × 1,6 com qualquer bota |

Bônus de dano: colar, relíquia de dano, manto (12% + 2% por refino) e Brado (30%), multiplicados entre si.

**Combate**

- Chance de acertar: 45% + 50% × precisão ÷ (nível do monstro × 7 + 12), entre 40% e 98%.
- Dano no monstro: dano × multiplicador da habilidade × 100 ÷ (100 + nível do monstro × 1,1).
- Crítico: dano máximo × 1,35 (número amarelo). Golpe perfeito: dano máximo × 1,6 (número verde).
- Dano recebido: dano do monstro × 100 ÷ (100 + defesa × 1,5).
- Ao cair, você perde 1/3 da experiência que tinha juntado no nível, sem nunca perder nível, e volta à vila em 3 segundos.

**Reagir vale a pena**

- **Esquiva perfeita:** rolar no último instante, antes do aviso encher ou da mordida acertar. O tempo fica lento, o vigor volta, a poção recarrega 2 segundos e o próximo golpe vale 2,2 vezes, sempre crítico. Três desses contra-ataques deixam um chefe tonto por 3 segundos, levando 50% a mais de dano.
- **Sequência:** cada abate até 7 segundos depois do outro soma 5% de experiência, até 50%. A cada 10 seguidos, recupera 25% da vida e libera a poção.
- **Calma:** 3 segundos sem bicho bravo por perto, e a vida e a mana voltam depressa.
- **Cair:** volta na entrada do território, ou na porta da caverna ou da serra, com 4 segundos de proteção.

**O jogo ensina mostrando:** a seta dourada leva ao objetivo, e a tecla certa aparece em cima do lugar na hora em que serve, só até ser usada uma vez. No primeiro aviso vermelho, o tempo quase para até você rolar.

**Experiência**

- Para subir: (6 + nível × 0,7) × (10 + nível² × 1,2).
- Por monstro comum: (10 + nível² × 1,2) × 1,3. A chance de joia também é × 1,3.

| Nível | Exp para o próximo |
| --- | --- |
| 1 | 75 |
| 5 | 380 |
| 10 | 1.690 |
| 15 | 4.620 |
| 20 | 9.800 |
| 30 | 29.430 |
| 40 | 65.620 |
| 49 | 116.515 |

**Reset:** volta ao nível 1 com os atributos iniciais e recebe 100 pontos × número de resets. Fica com itens, joias, moedas, baú e Livro de caça. Cada reset, até o 10º, deixa os monstros com +30% de vida e +30% de dano, e aumenta em 20% as moedas e as chances de item, relíquia e joia. A experiência fica igual.

**Livro de caça:** abates dão até 3 estrelas por bicho: 50, 200, 600 abates nos comuns e 3, 10, 30 nos chefes e dourados. Cada estrela dá um bônus permanente, conforme o bicho: +1% de vida, +1% de defesa, +1% de dano, +2% de moedas, +1% de experiência. Abre com L ou pelo botão na Ficha.

## 4. Habilidades

| Habilidade | Nível | Mana | Vigor | Recarga | Efeito |
| --- | --- | --- | --- | --- | --- |
| Corte | 1 | 0 | 0 | velocidade de ataque | Ataque comum |
| Meia-lua | 2 | 6 | 4 | 0,9 s | Corte em arco na frente, dano × 1,5 |
| Rodopio | 5 | 11 | 8 | 1,3 s | Giro em volta, dano × 1,4 |
| Investida | 8 | 14 | 14 | 4 s | Avanço que atravessa inimigos, dano × 2,3 |
| Brado | 18 | 30 | 20 | 30 s | +30% de dano e defesa por 25 s |
| Salto | 12 | 16 | 15 | 6 s | Pula até 8,5 de distância e bate em volta na queda, dano × 2,4; atordoa por 1,2 s, menos chefe |
| Onda de Corte | 25 | 20 | 14 | 5 s | Corte que voa 12 de distância e atravessa todos, dano × 2,8 |

A recarga da Meia-lua e do Rodopio diminui com a velocidade de ataque.

## 5. Monstros

O dano é o valor antes da sua defesa. Na caverna, vida, dano, exp e moedas são os do meio da sala (níveis 22, 28, 35, 43 e 47). Moedas são a média de cada vez que caem.

| Monstro | Nível | Vida | Dano | Exp | Moedas | Atitude | Alcance | Lugares |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aranha Pequena | 1 | 31 | 7 a 11 | 11 | 10 | Passivo | Perto | Teias, 16 lugares |
| Sapo do Brejo | 3 | 53 | 12 a 19 | 20 | 20 | Passivo | Perto | Brejo, 10 lugares |
| Cobra Verde | 5 | 79 | 18 a 27 | 40 | 30 | Passivo | À distância (5,5) | Brejo, 12 lugares |
| Lobo Cinzento | 7 a 12 | 109 | 23 a 34 | 68 | 40 | Ataca primeiro | Perto | Alcateia, 39 lugares |
| Javali | 9 a 12 | 143 | 28 a 42 | 107 | 50 | Passivo | Perto | Campo, 14 lugares |
| Onça-Pintada | 11 a 13 | 181 | 33 a 50 | 155 | 60 | Ataca primeiro | Perto | Savana, 17 lugares |
| Leão | 13 a 15 | 223 | 39 a 58 | 212 | 70 | Ataca primeiro | Perto | Savana, 15 lugares |
| Urso Pardo | 15 a 19 | 269 | 44 a 66 | 280 | 80 | Ataca primeiro | Perto | Mata dos Ursos, 40 lugares |
| Mamute Ancestral | 15 | 5.929 | 97 a 146 | 7.000 | 1.600 | Ataca primeiro | Perto | X 128, Y 22 |
| Lobo Dourado | 8 | 504 | 33 a 50 | 434 | 270 | Ataca primeiro | Perto | Invasão |
| Urso Dourado | 16 | 4.704 | 103 a 155 | 7.930 | 1.700 | Ataca primeiro | Perto | Invasão |
| Morcego Gigante | 20 a 25 | 739 | 71 a 107 | 590 | 115 | Ataca primeiro | Perto | Caverna, sala 1 |
| Escorpião | 26 a 31 | 1.065 | 122 a 184 | 950 | 145 | Ataca primeiro | Perto | Caverna, sala 2 |
| Aranha-Rainha | 32 a 38 | 1.519 | 199 a 298 | 1.480 | 180 | Ataca primeiro | À distância (5,5) | Caverna, sala 3 |
| Verme de Pedra | 40 | 26.004 | 242 a 364 | 48.250 | 4.100 | Ataca primeiro | Perto | Caverna, covil do verme |
| Búfalo do Banhado | 15 a 17 | 319 | 49 a 74 | 356 | 90 | Passivo | Perto | Campo, 18 lugares |
| Jacaré-Açu | 19 | 373 | 54 a 82 | 443 | 100 | Ataca primeiro | Perto | Brejo, 14 lugares |
| Centopeia de Brasa | 41 a 45 | 2.133 | 248 a 372 | 2.228 | 220 | Ataca primeiro | Perto | Caverna, sala 4 |
| Toupeira Cega | 45 a 48 | 2.479 | 270 a 405 | 2.660 | 240 | Ataca primeiro | Perto | Caverna, sala 4 |
| Carneiro da Serra | 20 a 25 | 739 | 71 a 107 | 590 | 207 | Passivo | Perto | Serra, sopé |
| Lobo Branco | 26 a 31 | 1.065 | 122 a 184 | 950 | 261 | Ataca primeiro | Perto | Serra, sopé |
| Alce | 32 a 36 | 1.449 | 187 a 280 | 1.397 | 315 | Passivo | Perto | Serra, campo gelado |
| Leopardo-das-Neves | 38 a 43 | 1.891 | 231 a 347 | 1.930 | 369 | Ataca primeiro | Perto | Serra, garganta |
| Urso Branco | 45 a 48 | 2.479 | 270 a 405 | 2.660 | 432 | Ataca primeiro | Perto | Serra, topo |
| Alce Ancestral | 48 | 35.332 | 289 a 434 | 69.370 | 4.900 | Ataca primeiro | Perto | Serra, topo |
| Aranha-Tecelã | 3 | 53 | 12 a 19 | 20 | 20 | Passivo | À distância (5,5) | Teias, 18 lugares |
| Aranha-Saltadora | 5 | 79 | 18 a 27 | 40 | 30 | Passivo | Perto | Teias, 18 lugares |
| Sapo-Boi | 9 | 143 | 28 a 42 | 107 | 50 | Passivo | Perto | Brejo, 14 lugares |
| Sucuri | 13 | 223 | 39 a 58 | 212 | 70 | Passivo | Perto | Brejo, 12 lugares |
| Aranha-Mãe | 8 | 2.772 | 19 a 29 | 1.041 | 900 | Ataca primeiro | Perto | Toca, X 194, Y 168 |
| Jacaré Ancião | 18 | 7.612 | 35 a 53 | 4.785 | 1.900 | Ataca primeiro | Perto | Toca, X 22, Y 234 |

- **Lugares:** são 257 monstros na floresta, cada um no território da sua família. Renascem perto do seu ponto em 5 a 14 segundos. Quanto mais longe da vila, mais fortes. O Mamute Ancestral volta em 90.
- **Área segura em volta da vila:** quem ataca primeiro, e a invasão dourada, só nasce do meio do mapa para a borda, a 50 ou mais do centro. Perto da vila só há animais passivos.
- **Hostis:** lobos, onças, leões, ursos e o Mamute veem você a 6,5 de distância; os animais dourados, a 11. Os outros só reagem quando apanham.
- **Invasão dourada:** a primeira vem 4 minutos depois de abrir o jogo, e as outras a cada 5 minutos. São 6 Lobos Dourados e 1 Urso Dourado, que somem em cerca de 3 minutos se não estiverem lutando.

### Jeitos de lutar

| Jeito | O que faz | Quem |
| --- | --- | --- |
| foge | Ferido, corre e traz a família | Aranha Pequena, Sapo do Brejo |
| longe | Atira e recua quando você chega perto | Cobra Verde, Aranha-Rainha, Aranha-Tecelã |
| recua | Morde e sai de perto | Onça-Pintada, Morcego Gigante, Leopardo-das-Neves |
| cerca | Dois atacam e os outros rodeiam | Lobo Cinzento, Lobo Branco |
| fúria | Na metade da vida, fica rápido | Leão, Urso Pardo, Urso Branco |
| escudo | De frente, leva só 35% do dano; pelas costas, 70% a mais. Vira devagar | Escorpião, Búfalo do Banhado, Jacaré-Açu, Carneiro da Serra, Sapo-Boi |

### Golpes especiais

Cada bicho luta do seu jeito. O golpe especial sempre avisa antes: o chão fica vermelho (ou da cor do efeito) e acerta quando a marca enche. Saia da área ou esquive (E) na hora.

| Monstro | Golpe | O que faz | Aviso | Dano |
| --- | --- | --- | --- | --- |
| Sapo do Brejo | pulo | salta em cima de você | 0,9 s | × 1,4 |
| Javali | avanço | corre em linha reta | 0,85 s | × 1,7 |
| Onça-Pintada | bote | salta de longe | 0,75 s | × 1,6 |
| Leão | rugido | enfraquece: −25% de dano por 5 s | 0,9 s | nenhum |
| Urso Pardo | pisão | derruba por 0,7 s | 1 s | × 1,5 |
| Mamute Ancestral | terremoto | derruba quem está em volta | 1,3 s | × 1,5 |
| Mamute Ancestral | investida | corre em linha reta e derruba | 1,1 s | × 1,5 |
| Urso Dourado | pisão | derruba por 0,7 s | 1 s | × 1,5 |
| Escorpião | ferrão | envenena por 4 s | 0,85 s | × 1,2 |
| Aranha-Rainha | teia | deixa lento por 3 s | 0,9 s | × 0,5 |
| Búfalo do Banhado | estouro | corre de longe em linha reta e derruba | 0,9 s | × 1,7 |
| Jacaré-Açu | rabada | gira o rabo e derruba quem está em volta | 0,85 s | × 1,5 |
| Centopeia de Brasa | rastro de brasa | corre em linha reta e queima por 4 s, como veneno | 0,8 s | × 1,4 |
| Toupeira Cega | toca | entra na terra e sai embaixo de você | 1,1 s | × 1,7 |
| Carneiro da Serra | avanço | corre em linha reta | 0,85 s | × 1,7 |
| Alce | estouro | corre de longe em linha reta e derruba | 0,9 s | × 1,7 |
| Leopardo-das-Neves | bote | salta de longe | 0,75 s | × 1,6 |
| Urso Branco | pisão gelado | gela o chão em volta e deixa lento por 3 s | 1 s | × 1,5 |
| Alce Ancestral | nevasca | gela o lugar onde você está e deixa lento por 3 s | 1,2 s | × 1,5 |
| Alce Ancestral | investida | corre em linha reta e derruba | 1,1 s | × 1,5 |
| Aranha-Tecelã | teia | deixa lento por 3 s | 0,9 s | × 0,5 |
| Aranha-Saltadora | pulo | salta em cima de você | 0,9 s | × 1,4 |
| Sapo-Boi | cuspe | cospe onde você está e envenena por 4 s | 1 s | × 1,1 |
| Sucuri | mergulho | some na lama e sai embaixo de você, deixando lento por 2 s | 1,1 s | × 1,6 |
| Aranha-Mãe | teia | deixa lento por 3 s | 0,9 s | × 0,5 |
| Aranha-Mãe | bote | salta de longe | 0,75 s | × 1,6 |
| Aranha-Mãe | cuspe | cospe onde você está e envenena por 4 s | 1 s | × 1,1 |
| Jacaré Ancião | rabada | gira o rabo e derruba quem está em volta | 0,85 s | × 1,5 |
| Jacaré Ancião | estouro | corre de longe em linha reta e derruba | 0,9 s | × 1,7 |
| Jacaré Ancião | mergulho | some na lama e sai embaixo de você, deixando lento por 2 s | 1,1 s | × 1,6 |

- **Cobra Verde:** o cuspe envenena por 3 segundos. **Morcego Gigante:** recupera 6% da vida quando morde. **Lobo Cinzento e Lobo Branco:** quando um entra em luta, uiva e chama os outros a até 24 de distância.
- **Veneno:** tira 2,5% da vida máxima por segundo, mas nunca mata. **Teia:** metade da velocidade; esquivar solta. **Enfraquecido:** −25% de dano. **Derrubado:** não anda nem ataca. O efeito ativo aparece no canto de cima.

**Animal Alfa:** cada vez que um bicho comum renasce, há 2% de chance de vir Alfa: maior, com anel dourado no chão, 8 vezes a vida e 1,6 vez o dano. O lugar dele aparece nas mensagens. Dá 10 vezes a experiência, 8 vezes as moedas, 1 item com refino de missão (35% de chance de relíquia) e 1 joia.

## 6. Drop

| Drop | Comum | Lobo Dourado | Mamute Ancestral e Urso Dourado | Verme de Pedra |
| --- | --- | --- | --- | --- |
| Moedas | 55% | 55% | 100% | 100% |
| Equipamento | 12% | 70% | 12% + 2 garantidos, 1 deles relíquia | 12% + 2 garantidos de Titânio, 1 deles relíquia |
| Chance de o equipamento ser relíquia | 2,5% | 20% | 1 garantida | 1 garantida |
| Poção (1 a 3) | 7% | 7% | 7% | 7% |
| Bless | 1,7% | 20% | 1,7% + 1 garantida | 1,7% + 1 garantida |
| Soul (monstro nível 5+) | 1,1% (Escorpião 2,2%, Aranha-Rainha 3,3%, sala 4 4,4%) | 15% | 1,1% + 1 garantida | 1,1% + 1 garantida |
| Life (monstro nível 7+) | 0,6% (Escorpião 1,2%, Aranha-Rainha 1,8%, sala 4 2,4%) | 10% | 0,6% + 1 garantida | 0,6% + 1 garantida |
| Chaos (monstro nível 10+) | 0,6% | não cai | 0,6% + 1 garantida | 0,6% + 3 garantidas |

- O equipamento vem do melhor material liberado para o nível do monstro, com 45% de chance de vir um abaixo.
- 12% dos equipamentos são anel ou colar. A chance de sorte é 20%.
- O item pode vir refinado, de +0 a +6: +0 60%, +1 18%, +2 10%, +3 6%, +4 3,5%, +5 1,7%, +6 0,8%. Vale para todos os monstros. Nas [missões](#14-missões) as chances são melhores. 18% das armas e armaduras vêm com adicional.
- A cura que cai é maçã até o monstro de nível 4, e poção de vida do 5 em diante.
- O 3º abate do personagem sempre derruba um item.
- **Titânio** só cai nas salas 3 e 4 da caverna e no Verme de Pedra (exige monstro de nível 32 ou mais). **Aço e Ferro** caem em toda a caverna, no Mamute Ancestral e no Urso Dourado.

## 7. Itens

**Materiais**

Armadura (elmo, peitoral, calça, luvas e botas):

| Material | Força | Agilidade | Cai de monstro nível |
| --- | --- | --- | --- |
| Tecido | - | - | 1+ |
| Couro | 20 | - | 3+ |
| Bronze | 45 | 25 | 6+ |
| Aço | 80 | 35 | 18+ |
| Titânio | 125 | 50 | 32+ |

Arma e escudo (a agilidade só vale para o escudo):

| Material | Arma | Força | Agilidade | Cai de monstro nível |
| --- | --- | --- | --- | --- |
| Madeira | Espada | 20 | - | 1+ |
| Bronze | Sabre | 45 | 25 | 6+ |
| Ferro | Montante | 80 | 35 | 18+ |
| Titânio | Lâmina | 125 | 50 | 32+ |

**Estilos de arma:** toda arma que cai é espada (40%), machado, lança ou adagas (20% cada). Todos pedem a mesma força, e a Nina vende os quatro em Madeira.

| Estilo | Dano da arma | Ataques por segundo | Alcance | Diferença |
| --- | --- | --- | --- | --- |
| Espada | × 1 | × 1 | normal | Equilibrada |
| Machado | × 1,4 | × 0,75 | +0,2 | Lento e pesado: o golpe também pega quem está colado ao alvo |
| Lança | × 0,95 | × 0,95 | +1,6 | Longo alcance: o golpe atravessa e pega quem está atrás |
| Adagas | × 0,72 | × 1,3 | normal | Rápidas: +8% de crítico |

O machado tira metade do dano de quem está colado ao alvo; a lança, 60% de quem está atrás dele. Sem escudo, as adagas aparecem nas duas mãos.

**Itens únicos:** só caem de um monstro, já com um bônus de relíquia. Aparecem em laranja.

| Item | Tipo | Cai de | Chance | Efeito próprio |
| --- | --- | --- | --- | --- |
| Presa do Ancestral | Lança de Ferro | Mamute Ancestral | 10% | 10% de chance de atordoar o monstro por 1,5 s (menos chefes) |
| Couraça do Verme | Peitoral | Verme de Pedra | 15% | Golpes com aviso no chão tiram 30% menos |
| Anel do Urso Dourado | Anel | Urso Dourado | 12% | +15% de experiência |
| Elmo da Galhada | Elmo | Alce Ancestral | 15% | +20% de moedas |

**Valores sem refino**

| Defesa | Tecido | Couro | Bronze | Aço | Titânio |
| --- | --- | --- | --- | --- | --- |
| Elmo | 1 | 3 | 6 | 11 | 18 |
| Peitoral | 3 | 5 | 10 | 17 | 27 |
| Calça | 2 | 4 | 8 | 14 | 22 |
| Luvas | 1 | 2 | 5 | 9 | 15 |
| Botas | 1 | 2 | 5 | 9 | 15 |

| Item | Madeira | Bronze | Ferro | Titânio |
| --- | --- | --- | --- | --- |
| Arma (dano) | 6 | 14 | 28 | 48 |
| Escudo (defesa) | 3 | 7 | 13 | 21 |

**Valor com refino:** base + pontos × (1 + base × 0,075). Os pontos são o nível do refino, mais 0,8 por nível acima do +6 e mais 1,5 por nível acima do +9.

**Acessórios e manto**

| Item | Efeito | Requisito |
| --- | --- | --- |
| Anel de Osso | +3% de vida máxima | nenhum |
| Anel de Âmbar | +5% de vida máxima | nenhum |
| Anel de Prata | +7% de vida máxima | nenhum |
| Anel de Ametista | +9% de vida máxima | nenhum |
| Colar de Osso | +4% de dano | nenhum |
| Colar de Âmbar | +7% de dano | nenhum |
| Colar de Prata | +10% de dano | nenhum |
| Colar de Ametista | +13% de dano | nenhum |
| Manto de Urze | defesa 14, +12% de dano (+2% por refino) e velocidade | força 60 |

Dá para usar 2 anéis. Anel e colar sobem 0,8% por nível de refino, arredondado para baixo.

**Bônus especiais**

| Bônus | Efeito |
| --- | --- |
| Sorte | +5% de crítico e refino mais seguro |
| Adicional | +4 por nível, até +16: dano na arma, defesa na armadura |
| Relíquia | +10% de dano |
| Relíquia | +8% de vida máxima |
| Relíquia | recupera 3% da vida por abate |
| Relíquia | +10% de velocidade de ataque |
| Relíquia | +30% de moedas |
| Relíquia | +5% de crítico |
| Relíquia | +5% de esquiva |
| Relíquia | habilidades gastam 25% menos mana |
| Relíquia | +8% de experiência |

**Poções**

| Item | Vida | Mana | Preço da vida ou da mana |
| --- | --- | --- | --- |
| Maçã | 25 + 30% | - | 5 |
| Poção pequena | 45 + 38% | 22,5 + 48% | 12 |
| Poção média | 100 + 46% | 50 + 56% | 40 |
| Poção grande | 180 + 55% | 90 + 65% | 110 |

Até 100 por espaço. Espera de 8 segundos entre uma cura e outra, e de 5 entre uma de mana e outra. Uma não prende a outra.

**Atalhos Q, R e T:** o primeiro de cada tipo que entra na mochila vai sozinho para o seu atalho (cura no Q, mana no R, pergaminho no T). Para trocar, arraste o item da mochila até a barra, ou clique nele e escolha Q, R ou T. Para tirar, botão direito no atalho, ou clique de novo na letra. Atalho esvaziado por você não volta a encher sozinho. Se o item do atalho acabar, ele usa outro do mesmo tipo até você repor.

## 8. Ranking de itens

Do mais fraco ao mais forte, sem contar sorte, adicional e relíquia.

**Armas, com refino**

| Posição | Arma | Dano | Pede força |
| --- | --- | --- | --- |
| 1 | Espada de Madeira | 6 | 20 |
| 2 | Sabre de Bronze | 14 | 45 |
| 3 | Espada de Madeira +6 | 15 | 20 |
| 4 | Espada de Madeira +9 | 23 | 20 |
| 5 | Sabre de Bronze +6 | 26 | 45 |
| 6 | Montante de Ferro | 28 | 80 |
| 7 | Espada de Madeira +11 | 32 | 20 |
| 8 | Sabre de Bronze +9 | 37 | 45 |
| 9 | Montante de Ferro +6 | 47 | 80 |
| 10 | Lâmina de Titânio | 48 | 125 |
| 11 | Sabre de Bronze +11 | 51 | 45 |
| 12 | Montante de Ferro +9 | 63 | 80 |
| 13 | Lâmina de Titânio +6 | 76 | 125 |
| 14 | Montante de Ferro +11 | 84 | 80 |
| 15 | Lâmina de Titânio +9 | 100 | 125 |
| 16 | Lâmina de Titânio +11 | 131 | 125 |

**Conjuntos completos (5 peças, sem escudo, já com o bônus de 12%)**

| Posição | Conjunto | Defesa |
| --- | --- | --- |
| 1 | Tecido | 8 |
| 2 | Couro | 17 |
| 3 | Bronze | 38 |
| 4 | Tecido +6 | 44 |
| 5 | Couro +6 | 59 |
| 6 | Aço | 67 |
| 7 | Tecido +9 | 79 |
| 8 | Bronze +6 | 89 |
| 9 | Couro +9 | 97 |
| 10 | Titânio | 108 |
| 11 | Tecido +11 | 120 |
| 12 | Aço +6 | 131 |
| 13 | Bronze +9 | 135 |
| 14 | Couro +11 | 143 |
| 15 | Aço +9 | 188 |
| 16 | Bronze +11 | 191 |
| 17 | Titânio +6 | 191 |
| 18 | Aço +11 | 258 |
| 19 | Titânio +9 | 264 |
| 20 | Titânio +11 | 355 |

**Escudos, armaduras e manto, sem refino**

| Posição | Item | Defesa | Pede força | Pede agilidade |
| --- | --- | --- | --- | --- |
| 1 | Elmo de Tecido | 1 | - | - |
| 2 | Luvas de Tecido | 1 | - | - |
| 3 | Botas de Tecido | 1 | - | - |
| 4 | Calça de Tecido | 2 | - | - |
| 5 | Luvas de Couro | 2 | 20 | - |
| 6 | Botas de Couro | 2 | 20 | - |
| 7 | Escudo de Madeira | 3 | 20 | - |
| 8 | Elmo de Couro | 3 | 20 | - |
| 9 | Peitoral de Tecido | 3 | - | - |
| 10 | Calça de Couro | 4 | 20 | - |
| 11 | Peitoral de Couro | 5 | 20 | - |
| 12 | Luvas de Bronze | 5 | 45 | 25 |
| 13 | Botas de Bronze | 5 | 45 | 25 |
| 14 | Elmo de Bronze | 6 | 45 | 25 |
| 15 | Escudo de Bronze | 7 | 45 | 25 |
| 16 | Calça de Bronze | 8 | 45 | 25 |
| 17 | Luvas de Aço | 9 | 80 | 35 |
| 18 | Botas de Aço | 9 | 80 | 35 |
| 19 | Peitoral de Bronze | 10 | 45 | 25 |
| 20 | Elmo de Aço | 11 | 80 | 35 |
| 21 | Escudo de Ferro | 13 | 80 | 35 |
| 22 | Calça de Aço | 14 | 80 | 35 |
| 23 | Manto de Urze | 14 | 60 | - |
| 24 | Luvas de Titânio | 15 | 125 | 50 |
| 25 | Botas de Titânio | 15 | 125 | 50 |
| 26 | Peitoral de Aço | 17 | 80 | 35 |
| 27 | Elmo de Titânio | 18 | 125 | 50 |
| 28 | Escudo de Titânio | 21 | 125 | 50 |
| 29 | Calça de Titânio | 22 | 125 | 50 |
| 30 | Peitoral de Titânio | 27 | 125 | 50 |

**Anéis e colares**

| Posição | Anel | Vida | Colar | Dano |
| --- | --- | --- | --- | --- |
| 1 | Anel de Osso | +3% | Colar de Osso | +4% |
| 2 | Anel de Âmbar | +5% | Colar de Âmbar | +7% |
| 3 | Anel de Prata | +7% | Colar de Prata | +10% |
| 4 | Anel de Ametista | +9% | Colar de Ametista | +13% |

## 9. Joias e refino

Na Ficha, o botão de teste "Refino 100%" faz tudo dar certo até recarregar a página.

| Joia | Uso |
| --- | --- |
| Bless | Refino do +1 ao +6 |
| Soul | Refino do +7 ao +9 |
| Chaos | Refino +10 e +11 e Manto de Urze, na forja |
| Life | Adicional de +4 até +16 |

| Refino | Chance | Com sorte | Custo | Se falhar |
| --- | --- | --- | --- | --- |
| +1 | 100% | 100% | 1 Bless | não falha |
| +2 | 100% | 100% | 1 Bless | não falha |
| +3 | 100% | 100% | 1 Bless | não falha |
| +4 | 100% | 100% | 1 Bless | não falha |
| +5 | 100% | 100% | 1 Bless | não falha |
| +6 | 100% | 100% | 1 Bless | não falha |
| +7 | 65% | 85% | 1 Soul | cai para +5 |
| +8 | 65% | 85% | 1 Soul | cai para +5 |
| +9 | 65% | 85% | 1 Soul | cai para +6 |
| +10 | 60% | 75% | 1 Chaos, 1 Bless, 1 Soul, 2.000 moedas | o item quebra e sobram os pedaços do desmanche |
| +11 | 50% | 65% | 1 Chaos, 2 Bless, 2 Soul, 4.000 moedas | o item quebra e sobram os pedaços do desmanche |

- **Adicional:** 50% de chance de subir +4. Se falhar, zera.
- **Manto de Urze:** sacrifica um item +4 ou mais e 1 Chaos. A chance é 30% no +4, mais 9% por nível, mais 5% com sorte e 20% com relíquia, até 95%. Se falhar, perde os dois. Anel, colar e manto não servem.

**Desmanchar (Zefa):** transforma item em pedaços, e pedaços em joia. Cada item dá de 1 (Tecido, Couro, Madeira) a 5 (Titânio) pedaços, mais 1 por nível de refino; × 1,5 com sorte, × 3 se for relíquia e × 6 se for único. "Desmanchar comuns" poupa relíquias, sorte, adicional e +4 ou mais.

| Joia | Pedaços |
| --- | --- |
| Bless | 12 |
| Soul | 20 |
| Life | 30 |
| Chaos | 40 |

**Trocar bônus (Zefa):** sorteia outro bônus para a relíquia. Custa 1 Soul e 3.000 moedas × posição do material (Tecido 1, Couro ou Bronze 2...).

## 10. Loja


**Tonho, o mercador**

| Produto | Preço |
| --- | --- |
| Maçã | 5 |
| Poção de vida pequena | 12 |
| Poção de vida média | 40 |
| Poção de vida grande | 110 |
| Poção de mana pequena | 12 |
| Poção de mana média | 40 |
| Poção de mana grande | 110 |
| Pergaminho de Retorno | 80 |
| Espada de Madeira | 400 |
| Machado de Madeira | 400 |
| Lança de Madeira | 400 |
| Adagas de Madeira | 400 |
| Escudo de Madeira | 200 |
| Elmo de Tecido | 80 |
| Peitoral de Tecido | 80 |
| Calça de Tecido | 80 |
| Luvas de Tecido | 80 |
| Botas de Tecido | 80 |
| Elmo de Couro | 200 |
| Peitoral de Couro | 200 |
| Calça de Couro | 200 |
| Luvas de Couro | 200 |
| Botas de Couro | 200 |

**Cavalo:** não se vende e não cai de monstro. É o prêmio de uma missão do Bento, no nível 15 (veja Missões). H monta e desmonta. Anda 60% mais rápido; atacar, usar habilidade ou cair desmonta.

**Nina, a colecionadora** (vila, perto da saída sul): vende armas, armaduras e acessórios. As duas lojas só vendem até a armadura de Couro e a arma do mesmo nível, a de Madeira. Joias só vêm de monstros e missões.

| Produto | Preço |
| --- | --- |
| Espada de Madeira | 400 |
| Machado de Madeira | 400 |
| Lança de Madeira | 400 |
| Adagas de Madeira | 400 |
| Escudo de Madeira | 200 |
| Elmo de Tecido | 80 |
| Peitoral de Tecido | 80 |
| Calça de Tecido | 80 |
| Luvas de Tecido | 80 |
| Botas de Tecido | 80 |
| Elmo de Couro | 200 |
| Peitoral de Couro | 200 |
| Calça de Couro | 200 |
| Luvas de Couro | 200 |
| Botas de Couro | 200 |
| Anel de Osso | 1.500 |
| Colar de Osso | 2.000 |

**Venda:** 30 × peso do material (0,5 no Tecido; 1 no Couro e na Madeira; 4 no Bronze; 7 no Aço e no Ferro; 10 no Titânio) × (1 + refino × 0,6), × 4 se for relíquia, × 8 se for único e × 1,5 se tiver sorte. Poções e pergaminhos valem 30% do preço.

**Zefa, a ferreira:** refina até o +11, faz mantos e também compra itens.

## 11. Mapa

- As coordenadas X e Y vão de 0 a 256, e a vila fica no centro (128, 128). Não há mapa na tela: só as coordenadas, no canto de cima.
- A vila é área segura e recupera vida e mana. O rio só se atravessa pelas 4 pontes.
- **Mover (M):** ir para a vila é grátis. Ir à entrada de um território custa 15 moedas × o nível mais baixo de lá, e pede até 2 níveis abaixo dele.
- Nada é pego sozinho, nem moeda: clique no item, ou aperte Espaço.

## 12. Territórios e campanha

O mundo é dividido em 8 territórios, cada um de uma família de bichos.

| Território | Família | Nível | Entrada | Campanha |
| --- | --- | --- | --- | --- |
| Teias | aranhas | 1 a 5 | X 127, Y 153 | Aranha-Mãe |
| Brejo | sapos, cobras e jacarés | 3 a 19 | X 76, Y 175 | Jacaré Ancião |
| Alcateia | lobos | 7 a 12 | X 150, Y 176 | em uma próxima versão |
| Campo | javalis e búfalos | 9 a 17 | X 177, Y 130 | em uma próxima versão |
| Savana | onças e leões | 11 a 15 | X 176, Y 80 | em uma próxima versão |
| Mata dos Ursos | ursos | 15 a 19 | X 127, Y 74 | em uma próxima versão |
| Caverna | morcegos e insetos | 20 a 48 | X 146, Y 6 | em uma próxima versão |
| Serra Nevada | bichos da neve | 20 a 48 | X 5, Y 129 | em uma próxima versão |

**Objetivo do jogo:** juntar os 8 fragmentos, um de cada território, para abrir o portão do último chefe. O portão ainda não existe nesta versão.

Em cada território, na ordem e sem precisar aceitar com ninguém:

1. **Caçar** os bichos da família.
2. **Destruir os ninhos.** Atacado, o ninho solta 2 crias a cada 4 segundos, até 6 vivas. Cria dá experiência, mas não larga nada. Quem se afasta encontra o ninho inteiro de novo; o que já caiu fica caído.
3. **Vencer a guarda** na toca do chefe. Uma delas, com o cristal dourado, protege as outras: enquanto ela vive, as outras levam só 12% do dano. Cair ou fugir faz a guarda voltar inteira.
4. **Derrotar o chefe**, que só aparece depois disso, e pegar o fragmento. O fragmento não some do chão e fica salvo.

| Território | Caça | Ninhos | Guarda | Chefe | Toca |
| --- | --- | --- | --- | --- | --- |
| Teias | 20 | X 171, Y 101<br>X 90, Y 96<br>X 92, Y 165<br>X 161, Y 166 | 4× Guardiã das Teias, nível 6 | Aranha-Mãe, nível 8 | X 194, Y 168 |
| Brejo | 30 | X 64, Y 170<br>X 44, Y 202<br>X 76, Y 220<br>X 22, Y 180 | 3× Guarda do Brejo, nível 14 | Jacaré Ancião, nível 18 | X 22, Y 234 |

- **Prêmio das três primeiras missões:** 400, 800 e 1.200 moedas em Teias; 2.500, 5.000 e 7.500 moedas em Brejo, mais 1 Bless cada.
- **Chefes:** a mordida é fraca, mas os golpes com aviso no chão valem 3 vezes mais. Com metade da vida, e de novo com um quarto, entram em fúria: chamam crias e atacam mais vezes. Dão 1 relíquia garantida e joias, e voltam 5 minutos depois.
- O próximo passo aparece no canto de cima, e o painel **Objetivos (O)** mostra todos os territórios.

## 13. Como expandir

| Quero mudar | Arquivo |
| --- | --- |
| Itens, poções e joias | `js/dados/itens.js` |
| Monstros | `js/dados/monstros.js` |
| Desenho dos itens | `js/telas/icones.js` (menus) e `js/cena/itens.js` (no chão) |
| Cavalo | `js/dados/itens.js` e `js/cena/montaria.js` |
| Lugar de cada monstro | `js/dados/mapa1.js` |
| Habilidades e experiência | `js/dados/habilidades.js` |
| Chances de refino | `js/dados/refino.js` |
| Preços | `js/dados/loja.js` |
| Fórmulas do personagem | `js/jogo/personagem.js` |
| Combate | `js/jogo/combate.js` |
| Golpes especiais e esquiva | `js/dados/golpes.js` e `js/jogo/golpes.js` |
| Chances de joia e de refino do drop | `js/dados/drop.js` |
| Sons e músicas | `js/dados/sons.js`, `js/dados/musicas.js` e `sons/` |
| Territórios, missões deles e chefes | `js/dados/territorios.js`, `js/jogo/campanha.js` e `js/cena/territorios.js` |
| Caverna: salas, monstros, portas e chefe | `js/dados/caverna.js`, `js/jogo/caverna.js` e `js/cena/caverna.js` |
| Missões | `js/dados/missoes.js` e `js/jogo/missoes.js` |
| Cenário | `js/cena/mapa1.js` |
| Modelos dos monstros | `js/cena/criaturas.js` |
| Cavaleiro e moradores | `js/cena/personagens.js` |
| Menus e cursores | `js/telas/` |

Os arquivos são carregados em ordem pelo `index.html` e compartilham as mesmas variáveis: um arquivo novo precisa entrar na lista de lá. Monstro novo vai no fim de `MOB`, porque o mapa e a invasão usam a posição na lista.

## 14. Missões

O **Bento, o caçador**, fica na vila, a oeste do braseiro, ao lado do quadro de avisos (X 122, Y 131). Uma missão por vez; dá para desistir e para repetir quantas vezes quiser, menos a do cavalo. O andamento aparece no canto de cima.

| Abater | Quantidade | Pede nível | Moedas | Prêmio |
| --- | --- | --- | --- | --- |
| Aranha Pequena | 10 | 1 | 200 | 1× Bless |
| Sapo do Brejo | 12 | 1 | 480 | 2× Bless |
| Cobra Verde | 12 | 2 | 720 | 2× Bless |
| Lobo Cinzento | 15 | 4 | 1.200 | 2× Bless, 1× Soul |
| Javali | 15 | 6 | 1.500 | 3× Bless, 1× Soul |
| Onça-Pintada | 15 | 8 | 1.800 | 3× Bless, 2× Soul |
| Leão | 18 | 10 | 2.500 | 3× Soul, 1× Life |
| Urso Pardo | 20 | 12 | 3.200 | 3× Soul, 1× Life, 1× Chaos |
| Mamute Ancestral | 1 | 12 | 4.000 | 3× Bless, 3× Soul, 2× Life, 2× Chaos |
| Morcego Gigante | 20 | 20 | 6.000 | 3× Bless, 3× Soul, 1× Life, 1× Chaos |
| Escorpião | 20 | 25 | 8.000 | 4× Soul, 2× Life, 1× Chaos |
| Aranha-Rainha | 20 | 32 | 11.000 | 5× Soul, 3× Life, 2× Chaos |
| Verme de Pedra | 1 | 37 | 20.000 | 5× Soul, 4× Life, 4× Chaos |
| Urso Pardo | 25 | 15 | - | 1 cavalo (uma vez só) |
| Búfalo do Banhado | 20 | 14 | 3.800 | 3× Bless, 3× Soul, 1× Life |
| Jacaré-Açu | 20 | 16 | 4.800 | 4× Soul, 2× Life, 1× Chaos |
| Centopeia de Brasa | 20 | 40 | 15.000 | 5× Soul, 4× Life, 2× Chaos |
| Toupeira Cega | 20 | 44 | 20.000 | 6× Soul, 4× Life, 3× Chaos |
| Carneiro da Serra | 20 | 20 | 9.000 | 3× Bless, 3× Soul, 1× Life |
| Lobo Branco | 20 | 25 | 12.000 | 3× Bless, 4× Soul, 1× Life, 1× Chaos |
| Alce | 20 | 31 | 16.000 | 4× Soul, 2× Life, 2× Chaos |
| Leopardo-das-Neves | 20 | 37 | 22.000 | 5× Soul, 3× Life, 2× Chaos |
| Urso Branco | 20 | 44 | 30.000 | 6× Soul, 3× Life, 3× Chaos |
| Alce Ancestral | 1 | 45 | 30.000 | 5× Soul, 4× Life, 4× Chaos |

**Especiais:**

| Missão | Como fazer | Pede nível | Moedas | Prêmio |
| --- | --- | --- | --- | --- |
| Achar 3 caixas perdidas | A missão em andamento mostra o lugar da mais perto. | 3 | 900 | 2× Bless, 1× Soul |
| Abater 1 animal Alfa | Qualquer um, em qualquer lugar. As mensagens avisam quando aparece. | 5 | 2.500 | 2× Bless, 2× Soul, 1× Life |
| Vencer a horda | Vá ao ponto na estrada do norte e vença 3 ondas sem cair nem fugir. | 10 | 5.000 | 3× Bless, 2× Soul, 2× Life, 1× Chaos |
| Quebrar 5 veios de minério | Na caverna: fique parado ao lado do veio. | 20 | 6.000 | 4× Bless, 2× Soul, 2× Life |

A horda começa em X 128, Y 88, com ondas de 4, 5, 6 bichos perto do seu nível; o último grupo traz um Alfa. Cair ou se afastar mais de 26 perde a tentativa, não a missão. Nas especiais, o item do prêmio segue o nível do jogador. Os lugares das caixas são sorteados a cada vez.

As joias da tabela são da primeira vez. Quem repete ganha 1× Bless (nos chefes, 1× Bless, 1× Soul, 1× Chaos), além das moedas e do item.

Toda missão, menos a do cavalo, dá também um item, sempre do melhor material que o monstro libera (a do Mamute, do nível 20; a do Verme, Titânio), com esta chance de refino:

| +0 | +1 | +2 | +3 | +4 | +5 | +6 |
| --- | --- | --- | --- | --- | --- | --- |
| 25% | 20% | 17% | 14% | 11% | 8% | 5% |

O painel do Bento tem cinco abas: Floresta, 11+ (floresta do nível 11 em diante), Caverna, Serra e Especiais.

## 15. Caverna

A entrada fica na borda norte, em X 146, Y 6, e pede nível 20. Pise na boca para entrar e na luz do dia para sair. O **Mover (M)** leva até a porta. O pergaminho funciona lá dentro.

| Trecho | Monstro | Nível | Quantos | O que cai |
| --- | --- | --- | --- | --- |
| Sala 1 | Morcego Gigante | 20 a 25 | 9 | Aço e Ferro |
| Sala 2 | Escorpião | 26 a 31 | 10 | Aço e Ferro, com 2 vezes a chance de Soul e Life |
| Sala 3 | Aranha-Rainha | 32 a 38 | 10 | Titânio, com 3 vezes a chance de Soul e Life |
| Sala 4 | Centopeia de Brasa | 41 a 45 | 7 | Titânio, com 4 vezes a chance de Soul e Life |
| Sala 4 | Toupeira Cega | 45 a 48 | 6 | Titânio, com 4 vezes a chance de Soul e Life |
| Covil do Verme | Verme de Pedra | 40 | 1 | Titânio e relíquia garantidos, 3 Chaos |

- **Risco:** tudo ataca primeiro. Os monstros comuns têm 1,6 vez a vida a de um monstro normal do mesmo nível. O dano é igual ao normal no nível 20 e sobe 7% por nível, até 2,1 vezes. Não há área segura.
- **Verme de Pedra:** anda por baixo da terra e sai para morder. A cada 6 segundos marca um círculo vermelho onde você está; 1,5 segundo depois o chão treme e tira 80% da sua vida máxima, sem contar defesa nem esquiva. Saia do círculo. Com menos da metade da vida, ele marca 3 círculos de uma vez.
- **Volta do chefe:** 10 minutos no relógio, mesmo com o jogo fechado. O tempo aparece no canto, na sala 3 e no covil.
- **Sala 4:** fica a leste da sala 3, sem passar pelo chefe.
- **Veios de minério:** são 10, rente às paredes, com pepitas douradas. Fique parado ao lado por 2,4 segundos, sem monstro bravo por perto, para quebrar. Cada um dá cerca de 3, 5, 7 ou 11 pedaços (salas 1, 2, 3 e 4), com 12% de chance de uma joia, e volta em 5 minutos.
- Morrer na caverna leva de volta à vila.

## 16. Serra Nevada

Outro caminho do nível 20 ao 50, ao ar livre. A entrada fica no fim da estrada do oeste, em X 5, Y 129, e pede nível 20. O **Mover (M)** leva até a porta.

| Trecho | Monstro | Nível | Quantos | Ataca primeiro |
| --- | --- | --- | --- | --- |
| Sopé | Carneiro da Serra | 20 a 25 | 12 | Não |
| Sopé | Lobo Branco | 26 a 31 | 9 | Sim |
| Campo Gelado | Alce | 32 a 36 | 7 | Não |
| Garganta | Leopardo-das-Neves | 38 a 43 | 11 | Sim |
| Topo | Urso Branco | 45 a 48 | 7 | Sim |
| Topo | Alce Ancestral | 48 | 1 | Sim |

- **Caverna ou serra:** vida e dano seguem a mesma conta da caverna. A serra dá 1,8 vez as moedas e 1,6 vez a chance de item; a caverna dá até 4 vezes a chance de Soul e Life e tem os veios.
- **Lagos gelados:** dá para andar por cima.
- **Alce Ancestral:** marca o chão onde você está e gela, deixando lento por 3 segundos; de longe, corre em linha reta. Solta Titânio e relíquia garantidos, 3 Chaos e, às vezes, o Elmo da Galhada. Volta 5 minutos depois.
