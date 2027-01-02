/* Territórios: cada parte do mundo é dominada por uma família de bichos.
   n nome, b quem vive lá, nv nível do mais fraco ao mais forte, ent onde o Mover deixa o jogador,
   chao e folha: cor que tinge o chão e as plantas (1 = sem mudança) */
const TERR = [
  { n: 'Teias', b: 'aranhas', nv: [1, 5], ent: [-1, 25], chao: [0.84, 0.9, 0.92], folha: [0.9, 0.95, 1] },
  {
    n: 'Brejo',
    b: 'sapos, cobras e jacarés',
    nv: [3, 19],
    ent: [-52, 47],
    chao: [0.4, 0.46, 0.3],
    folha: [0.5, 0.68, 0.5],
  },
  {
    n: 'Alcateia',
    b: 'lobos',
    nv: [7, 12],
    ent: [22, 48],
    chao: [0.5, 0.68, 0.8],
    folha: [0.6, 0.8, 1],
  },
  {
    n: 'Campo',
    b: 'javalis e búfalos',
    nv: [9, 17],
    ent: [49, 2],
    chao: [1.35, 1.16, 0.6],
    folha: [1.3, 1.12, 0.66],
  },
  {
    n: 'Savana',
    b: 'onças e leões',
    nv: [11, 15],
    ent: [48, -48],
    chao: [1.62, 1.15, 0.6],
    folha: [1.6, 1.08, 0.55],
  },
  {
    n: 'Mata dos Ursos',
    b: 'ursos',
    nv: [15, 19],
    ent: [-1, -54],
    chao: [0.52, 0.66, 0.44],
    folha: [0.62, 0.8, 0.66],
  },
  { n: 'Caverna', b: 'morcegos e insetos', nv: [20, 48] },
  { n: 'Serra Nevada', b: 'bichos da neve', nv: [20, 48] },
];
/* até onde vai o território das Teias, em volta da vila. Daqui para fora é que nasce quem ataca primeiro */
const ANEL = 50;
/* limites dos outros, em graus, no sentido do relógio a partir do norte */
const SETOR = [
  [30, 5],
  [75, 4],
  [125, 3],
  [190, 2],
  [285, 1],
  [361, 5],
];
/* campanha: cada território tem 3 missões, o chefe e o fragmento.
   i território, bi posições em MOB que contam na caça, caca quantos,
   ninho {n nome, v desenho, l nível, L lugares, sai o que nasce dele}, guarda {n nome, p nome de quem protege, m bicho, l nível, q quantos},
   pede nível que o jogo espera em cada etapa, chefe posição em MOB, toca lugar dele, frag nome e cor do fragmento, o moedas de cada missão */
const CAMP = [
  {
    i: 0,
    bi: [0, 25, 26],
    caca: 10,
    pede: [1, 3, 5, 7],
    ninho: {
      n: 'Ninho de Aranhas',
      v: 0,
      l: 4,
      sai: 0,
      L: [
        [43, -27],
        [-38, -32],
        [-36, 37],
        [33, 38],
      ],
    },
    guarda: { n: 'Guardiã das Teias', p: 'Protetora das Teias', m: 26, l: 6, q: 4 },
    chefe: 29,
    toca: [66, 40],
    frag: ['Fragmento das Teias', '#d9c8ff'],
    o: 400,
  },
  {
    i: 1,
    bi: [1, 2, 16, 27, 28],
    caca: 10,
    pede: [5, 9, 13, 16],
    ninho: {
      n: 'Ninho do Brejo',
      v: 1,
      l: 11,
      sai: 2,
      L: [
        [-64, 42],
        [-84, 74],
        [-52, 92],
        [-106, 52],
      ],
    },
    guarda: { n: 'Guarda do Brejo', p: 'Protetor do Brejo', m: 16, l: 14, q: 3 },
    chefe: 30,
    toca: [-106, 106],
    frag: ['Fragmento do Brejo', '#8ff07a'],
    o: 2500,
  },
];
/* quantos fragmentos abrem o último chefe */
const FRAGS = TERR.length;
/* crias: de quantos em quantos segundos o ninho atacado solta, quantas por vez e o máximo vivo */
const CRIA = { cada: 4, q: 2, max: 6 };
/* chefe da campanha: minutos para voltar depois de vencido */
const VOLTA = 5;
/* os golpes avisados do chefe valem tantas vezes mais: a mordida dele é fraca, e quem não esquiva é que cai */
const PESO = 3;
/* território de um lugar: posição em TERR */
function terr(x, z) {
  const l = lado(x);
  if (l) return 5 + l;
  /* a toca da Aranha-Mãe fica fora do anel, e é das Teias */
  if (hy(x - CAMP[0].toca[0], z - CAMP[0].toca[1]) < 19) return 0;
  const a = x + Math.sin(z * 0.09) * 3.5,
    b = z + Math.sin(x * 0.08 + 1) * 3.5;
  if (Math.max(Math.abs(a), Math.abs(b)) < ANEL - 3) return 0;
  const g = (Math.atan2(a, -b) * 57.2958 + 360) % 360;
  return SETOR.find((s) => g < s[0])[1];
}
