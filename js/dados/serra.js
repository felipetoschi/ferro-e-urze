/* Serra Nevada: terceiro lugar do mundo, deslocada SERX no eixo X, com grade própria. Alternativa à caverna, do nível 20 ao 50.
   Paga mais moedas e itens; a caverna paga mais joias. Tudo aqui usa a coordenada local da serra (sem o SERX) */
const SERX = -300,
  /* portas: p onde pisa para passar, s onde aparece do outro lado */
  PASSO = { p: [-123.5, 0.6], s: [-118.5, 0.6] },
  DESCE = { p: [0, 67], s: [0, 61.5] };
const naSer = (x) => x < SERX / 2,
  /* 0 floresta, 1 caverna, 2 serra */
  lado = (x) => (naCav(x) ? 1 : naSer(x) ? 2 : 0);
/* vale em elipse [raio x, raio z] e cristas de pedra que o dividem [x1, z1, x2, z2, raio] */
const VALE = [60, 72],
  CRISTA = [
    [-66, 25, -16, 19, 3],
    [10, 20, 66, 25, 3],
    [-66, -12, 16, -15, 3],
    [38, -14, 66, -11, 3],
    [-66, -44, -36, -42, 3],
    [-14, -42, 66, -45, 3],
  ],
  /* lagos gelados [x, z, raio]: dá para andar em cima */
  GELO = [
    [-27, 41, 8],
    [27, 3, 9],
    [-28, -28, 7],
  ];
/* trechos, de baixo para cima, e até que Z cada um vem */
const ALTURA = [
  ['Topo', -43],
  ['Garganta', -13],
  ['Campo Gelado', 21],
  ['Sopé', 99],
];
const trechoSer = (z) => ALTURA.findIndex((t) => z < t[1]);
/* lugar de cada monstro: [posição em MOB, x, z, nível]. O nível sobe do sopé ao topo */
const SPOTS = [
  [19, -12, 53, 20],
  [19, 13, 54, 20],
  [19, -21, 56, 21],
  [19, 24, 50, 21],
  [19, -38, 48, 22],
  [19, 37, 45, 22],
  [19, 7, 43, 23],
  [19, -10, 39, 23],
  [19, 20, 38, 24],
  [19, -42, 35, 24],
  [19, 46, 34, 25],
  [19, 30, 31, 25],
  [20, -12, 28, 26],
  [20, -24, 29, 26],
  [20, 12, 29, 27],
  [20, -6, 11, 28],
  [20, 8, 9, 28],
  [20, -20, 9, 29],
  [20, -34, 14, 30],
  [20, -48, 11, 30],
  [20, 44, 14, 31],
  [21, 27, 14, 32],
  [21, 13, -3, 33],
  [21, -10, -3, 33],
  [21, -27, 0, 34],
  [21, -43, -1, 34],
  [21, 50, 3, 35],
  [21, 42, -5, 36],
  [22, 27, -22, 38],
  [22, 41, -25, 38],
  [22, 53, -23, 39],
  [22, 33, -34, 40],
  [22, 15, -25, 40],
  [22, 18, -34, 41],
  [22, 1, -24, 41],
  [22, 0, -34, 42],
  [22, -14, -26, 42],
  [22, -42, -24, 43],
  [22, -43, -34, 43],
  [23, -26, -50, 45],
  [23, -37, -52, 45],
  [23, -14, -51, 46],
  [23, -20, -60, 47],
  [23, 0, -52, 47],
  [23, 33, -53, 48],
  [23, -5, -63, 48],
];
/* chefe: posição em MOB, lugar e minutos para voltar */
const ALCE = { m: 24, x: 17, z: -57, min: 5 };
/* as duas portas da floresta, na ordem de lado() */
const PORTAS = [
  null,
  {
    x: CAVX,
    ca: BOCA,
    la: SAIDA,
    n: 'A caverna',
    t: 'Caverna',
    d: 'Aqui tudo ataca primeiro. A saída fica onde você entrou.',
  },
  {
    x: SERX,
    ca: PASSO,
    la: DESCE,
    n: 'A serra',
    t: 'Serra Nevada',
    d: 'Quanto mais alto, mais fortes os animais. A saída fica onde você entrou.',
  },
];
