/* Caverna: fica no mesmo mundo da floresta, deslocada CAVX no eixo X, e tem a própria grade de colisão.
   Tudo aqui usa a coordenada local da caverna (sem o CAVX) */
const CAVX = 300,
  /* nível para entrar */
  CAVN = 20,
  /* portas: p onde pisa para passar, s onde aparece do outro lado */
  BOCA = { p: [18, -74], s: [18, -69.5] },
  SAIDA = { p: [0, -71], s: [0, -65.5] };
/* salas em elipse [x, z, raio x, raio z] e corredores [x1, z1, x2, z2, raio] */
const SALA = [
    [0, -68, 4.5, 5],
    [0, -46, 20, 13],
    [4, -8, 22, 14],
    [-2, 32, 24, 15],
    [4, 61, 15, 12],
  ],
  CORR = [
    [0, -70, 0, -54, 3],
    [9, -37, 10, -17, 3],
    [-9, 1, -10, 21, 3],
    [4, 44, 4, 53, 3.4],
  ],
  /* colunas de pedra [x, z, raio] */
  COLUNA = [
    [-7, -48, 1.9],
    [9, -46, 1.7],
    [-7, -7, 1.9],
    [12, -9, 2],
    [-13, 32, 2],
    [8, 28, 1.8],
    [-1, 38, 1.7],
  ];
/* nome de cada trecho e até que Z ele vai */
const TRECHO = [
  ['Sala 1', -27],
  ['Sala 2', 12],
  ['Sala 3', 48],
  ['Covil do Verme', 99],
];
/* lugar de cada monstro: [posição em MOB, x, z, nível]. O nível sobe conforme entra */
const SPOTC = [
  [11, -12, -51, 20],
  [11, 5, -54, 20],
  [11, 14, -50, 21],
  [11, -15, -44, 22],
  [11, -2, -43, 22],
  [11, 5, -39, 23],
  [11, -8, -38, 23],
  [11, 14, -41, 24],
  [11, 10, -29, 25],
  [12, 8, -16, 26],
  [12, 18, -14, 27],
  [12, -3, -16, 27],
  [12, -12, -11, 28],
  [12, 3, -8, 28],
  [12, 20, -4, 29],
  [12, 12, -2, 29],
  [12, -11, -2, 30],
  [12, -2, 1, 30],
  [12, -10, 11, 31],
  [13, -10, 22, 32],
  [13, 2, 22, 33],
  [13, -19, 28, 33],
  [13, 13, 24, 34],
  [13, -6, 31, 34],
  [13, 18, 32, 35],
  [13, -17, 38, 36],
  [13, 6, 34, 36],
  [13, -7, 41, 37],
  [13, 12, 40, 38],
];
/* chefe: posição em MOB, lugar e minutos para voltar */
const VERME = { m: 14, x: 4, z: 62, min: 10 };
/* golpe do chefe: aviso em segundos, raio, intervalo e parte da vida máxima que tira. Com menos da metade da vida, são 3 de uma vez */
const TREMOR = { aviso: 1.5, r: 3.4, cada: 6, dano: 0.8 };
const naCav = (x) => x > CAVX / 2,
  trecho = (z) => TRECHO.findIndex((t) => z < t[1]);
