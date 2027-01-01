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
12. [Automático](#12-automático)
13. [Como expandir](#13-como-expandir)

## 1. Resumo

RPG de ação 3D para um jogador, com câmera de cima, no navegador. Um cavaleiro sai de uma vila cercada por um rio, caça na floresta, sobe de nível, refina equipamento e reseta para ficar mais forte.

- Nível máximo: **50**. Nele, o reset é liberado.
- Mochila de 8 × 8 espaços e baú com 3 páginas de 8 × 8.
- O progresso fica no navegador (`localStorage`, chave `ferro-e-urze`). Em Ajustes dá para exportar e importar o personagem.

## 2. Controles

| Tecla | Ação |
| --- | --- |
| WASD ou clique | Andar |
| Shift (segurar) ou clique no monstro | Atacar |
| 1 a 4 | Escolher e usar habilidade |
| Botão direito | Usar a habilidade escolhida |
| Q / R / T | Poção de vida / poção de mana / Pergaminho de Retorno |
| Espaço | Pegar o item mais próximo, até 16 de distância |
| Z / P | Ligar o automático / salvar a posição dele |
| C / V / X | Ficha / mochila / ajustes |
| M / Tab / N / F | Mover para uma área / mapa / som / tela cheia |
| Roda do mouse | Zoom |

**No celular:** analógico à esquerda e botões à direita (atacar, 4 habilidades, poções, pegar e voltar à vila). O menu fica no botão Menu. Liga sozinho em tela de toque e pode ser trocado em Ajustes. Girar e Tela cheia ficam no topo.

O cursor vira uma mão sobre um item caído e uma flecha-lâmina sobre um monstro.

## 3. Personagem e fórmulas

Começa com força 28, agilidade 20, vitalidade 25 e energia 10. Cada nível dá **5 pontos**, e **6** do nível 31 em diante.

| Valor | Fórmula |
| --- | --- |
| Dano mínimo | (força ÷ 5,5 + agilidade ÷ 40 + arma × 0,85) × bônus |
| Dano máximo | (força ÷ 3,7 + agilidade ÷ 25 + arma × 1,15) × bônus |
| Defesa | agilidade ÷ 3,5 + soma das peças, +12% com as 5 peças do mesmo material e +30% com o Brado |
| Vida | (100 + nível × 4,5 + (vitalidade − 25) × 5) × (1 + anéis + relíquias) |
| Mana | 30 + nível + (energia − 10) × 2,5 |
| Vigor | 40 + nível + (soma dos 4 atributos) ÷ 12 |
| Precisão | nível × 4 + agilidade × 1,2 + força ÷ 4 |
| Ataques por segundo | (1,2 + agilidade ÷ 220) × relíquias |
| Esquiva | agilidade ÷ 900, até 35% |
| Crítico | 4% + 5% por item com sorte equipado |
| Golpe perfeito | 5% por relíquia equipada |
| Força das habilidades | 1 + energia ÷ 350 |
| Velocidade ao andar | 6,2 + 0,08 por nível de refino da bota + 1,3 com manto |

Bônus de dano: colar, relíquia de dano, manto (12% + 2% por refino) e Brado (30%), multiplicados entre si.

**Combate**

- Chance de acertar: 45% + 50% × precisão ÷ (nível do monstro × 7 + 12), entre 40% e 98%.
- Dano no monstro: dano × multiplicador da habilidade × 100 ÷ (100 + nível do monstro × 1,1).
- Crítico: dano máximo × 1,35 (número amarelo). Golpe perfeito: dano máximo × 1,6 (número verde).
- Dano recebido: dano do monstro × 100 ÷ (100 + defesa × 1,5).
- Ao cair, você perde 5% da experiência que tinha juntado no nível e volta à vila em 3 segundos.

**Experiência**

- Para subir: (6 + nível × 0,7) × (10 + nível² × 1,2).
- Por monstro comum: 10 + nível² × 1,2.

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

**Reset:** volta ao nível 1 com os atributos iniciais e recebe 100 pontos × número de resets. Fica com itens, joias, moedas e baú.

## 4. Habilidades

| Habilidade | Nível | Mana | Vigor | Recarga | Efeito |
| --- | --- | --- | --- | --- | --- |
| Corte | 1 | 0 | 0 | velocidade de ataque | Ataque comum |
| Meia-lua | 3 | 6 | 4 | 0,9 s | Corte em arco na frente, dano × 1,5 |
| Rodopio | 10 | 11 | 8 | 1,3 s | Giro em volta, dano × 1,4 |
| Investida | 20 | 14 | 14 | 4 s | Avanço que atravessa inimigos, dano × 2,3 |
| Brado | 30 | 30 | 20 | 30 s | +30% de dano e defesa por 25 s |

A recarga da Meia-lua e do Rodopio diminui com a velocidade de ataque.

## 5. Monstros

O dano é o valor antes da sua defesa. Moedas são a média de cada vez que caem.

| Monstro | Nível | Vida | Dano | Exp | Moedas | Atitude | Alcance | Grupos |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Aranha-Musgo | 1 | 31 | 7 a 11 | 11 | 10 | Passivo | Perto | X 64, Y 89<br>X 77, Y 91<br>X 51, Y 90 |
| Aranha Rubra | 3 | 53 | 12 a 19 | 20 | 20 | Passivo | Perto | X 91, Y 72<br>X 93, Y 57 |
| Pedregulho Vivo | 5 | 79 | 18 a 27 | 40 | 30 | Passivo | Perto | X 36, Y 71<br>X 36, Y 56 |
| Caveira Rachada | 7 | 109 | 23 a 34 | 68 | 40 | Ataca primeiro | Perto | X 91, Y 88<br>X 34, Y 88 |
| Aprendiz de Esporos | 9 | 143 | 28 a 42 | 107 | 50 | Ataca primeiro | À distância (6,5) | X 64, Y 36<br>X 81, Y 36<br>X 47, Y 35 |
| Gigante de Pedra | 11 | 181 | 33 a 50 | 155 | 60 | Passivo | Perto | X 111, Y 65<br>X 109, Y 43<br>X 112, Y 90 |
| Mago Cogumelo | 13 | 223 | 39 a 58 | 212 | 70 | Ataca primeiro | À distância (7,5) | X 15, Y 64<br>X 17, Y 40<br>X 16, Y 92 |
| Caveira de Raiz | 15 | 269 | 44 a 66 | 280 | 80 | Ataca primeiro | Perto | X 64, Y 114<br>X 86, Y 114<br>X 42, Y 114 |
| Caveira Ancestral | 15 | 5.929 | 97 a 146 | 7.000 | 1.600 | Ataca primeiro | Perto | X 64, Y 12 |
| Filhote Áureo | 8 | 504 | 33 a 50 | 434 | 270 | Ataca primeiro | Perto | Invasão |
| Dragão Áureo | 16 | 4.704 | 103 a 155 | 7.930 | 1.700 | Ataca primeiro | À distância (6,5) | Invasão |

- **Grupos:** cada ponto tem 5 monstros, que renascem ali em 9 a 14 segundos. A Caveira Ancestral volta em 90.
- **Solitários:** 24 monstros nascem sozinhos em lugares sorteados e mudam de lugar a cada morte. Os fracos ficam perto da vila, e os fortes, longe.
- **Hostis:** magos e caveiras veem você a 6,5 de distância; dragões, a 11. Os outros só reagem quando apanham.
- **Invasão dourada:** a primeira vem 4 minutos depois de abrir o jogo, e as outras a cada 5 minutos. São 6 filhotes e 1 dragão, que somem em cerca de 3 minutos se não estiverem lutando.

## 6. Drop

| Drop | Comum | Filhote Áureo | Chefe e Dragão Áureo |
| --- | --- | --- | --- |
| Moedas | 55% | 55% | 100% |
| Equipamento | 12% | 70% | 12% + 2 garantidos, 1 deles relíquia |
| Chance de o equipamento ser relíquia | 2,5% | 20% | 1 garantida |
| Poção (1 a 3) | 7% | 7% | 7% |
| Pedra de Têmpera | 3,5% | 40% | 3,5% + 1 garantida |
| Pedra Rubra (monstro nível 5+) | 2,2% | 30% | 2,2% + 1 garantida |
| Seiva Antiga (monstro nível 7+) | 1,2% | 20% | 1,2% + 1 garantida |
| Núcleo Instável (monstro nível 10+) | 1,3% | não cai | 1,3% + 1 garantido |

- O equipamento vem do melhor material liberado para o nível do monstro, com 45% de chance de vir um abaixo.
- 12% dos equipamentos são anel ou colar. A chance de sorte é 20%.
- Nas armas e armaduras, metade vem sem refino e metade de +1 a +3, e 18% vêm com adicional.
- O 3º abate do personagem sempre derruba um item.
- **Vidro Negro ainda não cai**, só é vendido pela Nina. Para cair, exige monstro de nível 32 ou mais, reservado para os próximos mapas. Aço Salgado hoje só vem da Caveira Ancestral e do Dragão Áureo.

## 7. Itens

**Materiais**

| Material | Arma | Força | Agilidade (escudo e armadura) | Cai de monstro nível |
| --- | --- | --- | --- | --- |
| Couro Curtido | Facão | 20 | sem requisito | 1+ |
| Cobre Batido | Sabre | 45 | 25 | 6+ |
| Aço Salgado | Montante | 80 | 35 | 18+ |
| Vidro Negro | Lâmina | 125 | 50 | 32+ |

**Valores sem refino**

| Item | Couro Curtido | Cobre Batido | Aço Salgado | Vidro Negro |
| --- | --- | --- | --- | --- |
| Arma (dano) | 6 | 14 | 28 | 48 |
| Escudo (defesa) | 3 | 7 | 13 | 21 |
| Elmo (defesa) | 3 | 6 | 11 | 18 |
| Peitoral (defesa) | 5 | 10 | 17 | 27 |
| Calça (defesa) | 4 | 8 | 14 | 22 |
| Luvas (defesa) | 2 | 5 | 9 | 15 |
| Botas (defesa) | 2 | 5 | 9 | 15 |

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

**Poções**

| Poção | Vida | Mana | Preço da vida ou da mana |
| --- | --- | --- | --- |
| pequena | 35 + 14% | 17,5 + 24% | 12 |
| média | 80 + 24% | 40 + 34% | 40 |
| grande | 150 + 38% | 75 + 48% | 110 |

Até 100 por espaço. O Q e o R usam sempre a maior que você tiver, com intervalo de meio segundo.

## 8. Ranking de itens

Do mais fraco ao mais forte, sem contar sorte, adicional e relíquia.

**Armas, com refino**

| Posição | Arma | Dano | Pede força |
| --- | --- | --- | --- |
| 1 | Facão de Couro Curtido | 6 | 20 |
| 2 | Sabre de Cobre Batido | 14 | 45 |
| 3 | Facão de Couro Curtido +6 | 15 | 20 |
| 4 | Facão de Couro Curtido +9 | 23 | 20 |
| 5 | Sabre de Cobre Batido +6 | 26 | 45 |
| 6 | Montante de Aço Salgado | 28 | 80 |
| 7 | Facão de Couro Curtido +11 | 32 | 20 |
| 8 | Sabre de Cobre Batido +9 | 37 | 45 |
| 9 | Montante de Aço Salgado +6 | 47 | 80 |
| 10 | Lâmina de Vidro Negro | 48 | 125 |
| 11 | Sabre de Cobre Batido +11 | 51 | 45 |
| 12 | Montante de Aço Salgado +9 | 63 | 80 |
| 13 | Lâmina de Vidro Negro +6 | 76 | 125 |
| 14 | Montante de Aço Salgado +11 | 84 | 80 |
| 15 | Lâmina de Vidro Negro +9 | 100 | 125 |
| 16 | Lâmina de Vidro Negro +11 | 131 | 125 |

**Conjuntos completos (5 peças + escudo, já com o bônus de 12%)**

| Posição | Conjunto | Defesa | Dano da arma do mesmo material e refino |
| --- | --- | --- | --- |
| 1 | Couro Curtido | 21 | 6 |
| 2 | Cobre Batido | 45 | 14 |
| 3 | Couro Curtido +6 | 70 | 15 |
| 4 | Aço Salgado | 81 | 28 |
| 5 | Cobre Batido +6 | 107 | 26 |
| 6 | Couro Curtido +9 | 116 | 23 |
| 7 | Vidro Negro | 132 | 48 |
| 8 | Aço Salgado +6 | 159 | 47 |
| 9 | Cobre Batido +9 | 162 | 37 |
| 10 | Couro Curtido +11 | 171 | 32 |
| 11 | Aço Salgado +9 | 228 | 63 |
| 12 | Cobre Batido +11 | 229 | 51 |
| 13 | Vidro Negro +6 | 231 | 76 |
| 14 | Aço Salgado +11 | 313 | 84 |
| 15 | Vidro Negro +9 | 320 | 100 |
| 16 | Vidro Negro +11 | 430 | 131 |

**Escudos, armaduras e manto, sem refino**

| Posição | Item | Defesa | Pede força | Pede agilidade |
| --- | --- | --- | --- | --- |
| 1 | Luvas de Couro Curtido | 2 | 20 | - |
| 2 | Botas de Couro Curtido | 2 | 20 | - |
| 3 | Escudo de Couro Curtido | 3 | 20 | - |
| 4 | Elmo de Couro Curtido | 3 | 20 | - |
| 5 | Calça de Couro Curtido | 4 | 20 | - |
| 6 | Peitoral de Couro Curtido | 5 | 20 | - |
| 7 | Luvas de Cobre Batido | 5 | 45 | 25 |
| 8 | Botas de Cobre Batido | 5 | 45 | 25 |
| 9 | Elmo de Cobre Batido | 6 | 45 | 25 |
| 10 | Escudo de Cobre Batido | 7 | 45 | 25 |
| 11 | Calça de Cobre Batido | 8 | 45 | 25 |
| 12 | Luvas de Aço Salgado | 9 | 80 | 35 |
| 13 | Botas de Aço Salgado | 9 | 80 | 35 |
| 14 | Peitoral de Cobre Batido | 10 | 45 | 25 |
| 15 | Elmo de Aço Salgado | 11 | 80 | 35 |
| 16 | Escudo de Aço Salgado | 13 | 80 | 35 |
| 17 | Calça de Aço Salgado | 14 | 80 | 35 |
| 18 | Manto de Urze | 14 | 60 | - |
| 19 | Luvas de Vidro Negro | 15 | 125 | 50 |
| 20 | Botas de Vidro Negro | 15 | 125 | 50 |
| 21 | Peitoral de Aço Salgado | 17 | 80 | 35 |
| 22 | Elmo de Vidro Negro | 18 | 125 | 50 |
| 23 | Escudo de Vidro Negro | 21 | 125 | 50 |
| 24 | Calça de Vidro Negro | 22 | 125 | 50 |
| 25 | Peitoral de Vidro Negro | 27 | 125 | 50 |

**Anéis e colares**

| Posição | Anel | Vida | Colar | Dano |
| --- | --- | --- | --- | --- |
| 1 | Anel de Osso | +3% | Colar de Osso | +4% |
| 2 | Anel de Âmbar | +5% | Colar de Âmbar | +7% |
| 3 | Anel de Prata | +7% | Colar de Prata | +10% |
| 4 | Anel de Ametista | +9% | Colar de Ametista | +13% |

## 9. Joias e refino

| Joia | Uso |
| --- | --- |
| Pedra de Têmpera | Refino do +1 ao +6 |
| Pedra Rubra | Refino do +7 ao +9 |
| Núcleo Instável | Refino +10 e +11 e Manto de Urze, na forja |
| Seiva Antiga | Adicional de +4 até +16 |

| Refino | Chance | Com sorte | Custo | Se falhar |
| --- | --- | --- | --- | --- |
| +1 | 100% | 100% | 1 Pedra de Têmpera | não falha |
| +2 | 100% | 100% | 1 Pedra de Têmpera | não falha |
| +3 | 100% | 100% | 1 Pedra de Têmpera | não falha |
| +4 | 100% | 100% | 1 Pedra de Têmpera | não falha |
| +5 | 100% | 100% | 1 Pedra de Têmpera | não falha |
| +6 | 100% | 100% | 1 Pedra de Têmpera | não falha |
| +7 | 55% | 75% | 1 Pedra Rubra | cai para +5 |
| +8 | 55% | 75% | 1 Pedra Rubra | volta para +0 |
| +9 | 55% | 75% | 1 Pedra Rubra | volta para +0 |
| +10 | 60% | 75% | 1 Núcleo Instável, 1 Pedra de Têmpera, 1 Pedra Rubra, 2.000 moedas | o item quebra |
| +11 | 50% | 65% | 1 Núcleo Instável, 2 Pedra de Têmpera, 2 Pedra Rubra, 4.000 moedas | o item quebra |

- **Adicional:** 50% de chance de subir +4. Se falhar, zera.
- **Manto de Urze:** sacrifica um item +4 ou mais e 1 Núcleo Instável. A chance é 30% no +4, mais 9% por nível, mais 5% com sorte e 20% com relíquia, até 95%. Se falhar, perde os dois. Anel, colar e manto não servem.

## 10. Loja

**Tonho, o mercador**

| Produto | Preço |
| --- | --- |
| Poção de vida pequena | 12 |
| Poção de vida média | 40 |
| Poção de vida grande | 110 |
| Poção de mana pequena | 12 |
| Poção de mana média | 40 |
| Poção de mana grande | 110 |
| Pergaminho de Retorno | 80 |
| Pedra de Têmpera | 1.500 |
| Facão de Couro Curtido | 400 |
| Escudo de Couro Curtido | 200 |
| Elmo de Couro Curtido | 200 |
| Peitoral de Couro Curtido | 200 |
| Calça de Couro Curtido | 200 |
| Luvas de Couro Curtido | 200 |
| Botas de Couro Curtido | 200 |

Com força 45 e agilidade 25, os equipamentos passam a ser de Cobre Batido: a arma por 2.800 e cada peça por 1.400.

**Nina, a colecionadora** (vila, perto da saída sul): vende todos os itens, inclusive os que ainda não caem

| Produto | Preço |
| --- | --- |
| Facão de Couro Curtido | 400 |
| Escudo de Couro Curtido | 200 |
| Elmo de Couro Curtido | 200 |
| Peitoral de Couro Curtido | 200 |
| Calça de Couro Curtido | 200 |
| Luvas de Couro Curtido | 200 |
| Botas de Couro Curtido | 200 |
| Sabre de Cobre Batido | 2.800 |
| Escudo de Cobre Batido | 1.400 |
| Elmo de Cobre Batido | 1.400 |
| Peitoral de Cobre Batido | 1.400 |
| Calça de Cobre Batido | 1.400 |
| Luvas de Cobre Batido | 1.400 |
| Botas de Cobre Batido | 1.400 |
| Montante de Aço Salgado | 18.000 |
| Escudo de Aço Salgado | 9.000 |
| Elmo de Aço Salgado | 9.000 |
| Peitoral de Aço Salgado | 9.000 |
| Calça de Aço Salgado | 9.000 |
| Luvas de Aço Salgado | 9.000 |
| Botas de Aço Salgado | 9.000 |
| Lâmina de Vidro Negro | 80.000 |
| Escudo de Vidro Negro | 40.000 |
| Elmo de Vidro Negro | 40.000 |
| Peitoral de Vidro Negro | 40.000 |
| Calça de Vidro Negro | 40.000 |
| Luvas de Vidro Negro | 40.000 |
| Botas de Vidro Negro | 40.000 |
| Anel de Osso | 1.500 |
| Anel de Âmbar | 6.000 |
| Anel de Prata | 20.000 |
| Anel de Ametista | 60.000 |
| Colar de Osso | 2.000 |
| Colar de Âmbar | 8.000 |
| Colar de Prata | 25.000 |
| Colar de Ametista | 75.000 |
| Manto de Urze | 30.000 |
| Pedra de Têmpera | 1.500 |
| Pedra Rubra | 5.000 |
| Seiva Antiga | 8.000 |
| Núcleo Instável | 12.000 |

**Venda:** 30 × (1, 4, 7 ou 10, conforme o material) × (1 + refino × 0,6), × 4 se for relíquia e × 1,5 se tiver sorte. Poções e pergaminhos valem 30% do preço.

**Zefa, a ferreira:** refina até o +11, faz mantos e também compra itens.

## 11. Mapa

- As coordenadas X e Y vão de 0 a 128, e a vila fica no centro (64, 64).
- A vila é área segura e recupera vida e mana. O rio só se atravessa pelas 4 pontes.
- **Mover (M):** ir para a vila é grátis. Ir a uma área custa nível do monstro × 15 moedas e pede até 3 níveis abaixo dele.

## 12. Automático

- **Livre:** caça onde você parar. **Fixa:** volta para a posição salva.
- Andar ou atacar não desliga: ele espera e retoma.
- Usa Meia-lua, Rodopio e Brado, e nunca procura a Caveira Ancestral.
- Pega moedas, joias, poções, anéis, colares, itens com bônus e os melhores que os equipados.
- Sem poção de vida, vai à vila, compra e volta, se a opção estiver ligada e houver moedas.

## 13. Como expandir

| Quero mudar | Arquivo |
| --- | --- |
| Itens, poções e joias | `js/dados/itens.js` |
| Monstros | `js/dados/monstros.js` |
| Pontos de grupos e número de solitários | `js/dados/mapa1.js` |
| Habilidades e experiência | `js/dados/habilidades.js` |
| Chances de refino | `js/dados/refino.js` |
| Preços | `js/dados/loja.js` |
| Fórmulas do personagem | `js/jogo/personagem.js` |
| Combate e chances de drop | `js/jogo/combate.js` |
| Automático | `js/jogo/automatico.js` |
| Cenário | `js/cena/mapa1.js` |
| Modelos dos monstros | `js/cena/criaturas.js` |
| Cavaleiro e moradores | `js/cena/personagens.js` |
| Menus e cursores | `js/telas/` |

Os arquivos são carregados em ordem pelo `index.html` e compartilham as mesmas variáveis: um arquivo novo precisa entrar na lista de lá. Monstro novo vai no fim de `MOB`, porque o mapa e a invasão usam a posição na lista.
