/* TIER materiais de armadura e TARMA de arma e escudo, do mais fraco ao mais forte:
   lv nível (cai de monstro a partir de lv - 4), st força, ag agilidade, pc preço da peça, pv peso na venda, me metal.
   SLOT tipos de item (v = valor base por material), POT poções, RELS bônus de relíquia, GEM joias */
const TIER = [
  { n: 'Tecido', c: '#9a8860', lv: 1, st: 0, ag: 0, pc: 80, pv: 0.5 },
  { n: 'Couro', c: '#8f5a30', lv: 7, st: 20, ag: 0, pc: 200, pv: 1 },
  { n: 'Bronze', c: '#c98a3c', lv: 10, st: 45, ag: 25, pc: 1400, pv: 4, me: 1 },
  { n: 'Aço', c: '#b9cbd6', lv: 22, st: 80, ag: 35, pc: 9000, pv: 7, me: 1 },
  { n: 'Titânio', c: '#7f8fb8', lv: 36, st: 125, ag: 50, pc: 40000, pv: 10, me: 1 },
];
const TARMA = [
  { n: 'Madeira', c: '#a8713f', lv: 1, st: 20, ag: 0, pc: 200, pv: 1 },
  { n: 'Bronze', c: '#c98a3c', lv: 10, st: 45, ag: 25, pc: 1400, pv: 4, me: 1 },
  { n: 'Ferro', c: '#98a0a6', lv: 22, st: 80, ag: 35, pc: 9000, pv: 7, me: 1 },
  { n: 'Titânio', c: '#7f8fb8', lv: 36, st: 125, ag: 50, pc: 40000, pv: 10, me: 1 },
];
const SW = ['Espada', 'Sabre', 'Montante', 'Lâmina'];
/* estilos de arma (campo w do item; sem ele é espada): dano multiplica só a arma, vel os ataques por segundo,
   alc alcance a mais, crit crítico, r começo e fim do rastro na lâmina */
const ESTILO = [
  { n: 'Espada', dano: 1, vel: 1, alc: 0, crit: 0, r: [0.6, 2.05] },
  {
    n: 'Machado',
    dano: 1.4,
    vel: 0.75,
    alc: 0.2,
    crit: 0,
    r: [1, 1.9],
    d: 'Lento e pesado: o golpe também pega quem está colado ao alvo',
  },
  {
    n: 'Lança',
    dano: 0.95,
    vel: 0.95,
    alc: 1.6,
    crit: 0,
    r: [1.5, 2.5],
    d: 'Longo alcance: o golpe atravessa e pega quem está atrás',
  },
  { n: 'Adagas', dano: 0.72, vel: 1.3, alc: 0, crit: 0.08, r: [0.3, 1.15], d: 'Rápidas: +8% de crítico' },
];
const est = (i) => ESTILO[i?.w || 0];
/* itens únicos (campo u do item): só caem do bicho m (posição em MOB), com chance p */
const UNICO = {
  presa: {
    n: 'Presa do Ancestral',
    s: 'arma',
    t: 2,
    w: 2,
    m: 8,
    p: 0.1,
    d: '10% de chance de atordoar o monstro por 1,5 s (menos chefes)',
  },
  couraca: {
    n: 'Couraça do Verme',
    s: 'peito',
    t: 4,
    m: 14,
    p: 0.15,
    d: 'Golpes com aviso no chão tiram 30% menos',
  },
  urso: { n: 'Anel do Urso Dourado', s: 'anel', t: 3, m: 10, p: 0.12, d: '+15% de experiência' },
  galhada: { n: 'Elmo da Galhada', s: 'elmo', t: 4, m: 24, p: 0.15, d: '+20% de moedas' },
};
const UNIC = '#ffb35a';
const PECAS = ['elmo', 'peito', 'calca', 'luvas', 'botas'];
/* lista de materiais de cada tipo de item */
const mats = (s) => (PECAS.includes(s) ? TIER : TARMA);
const SLOT = {
    arma: { n: 'Arma', v: [6, 14, 28, 48] },
    escudo: { n: 'Escudo', v: [3, 7, 13, 21] },
    elmo: { n: 'Elmo', v: [1, 3, 6, 11, 18] },
    peito: { n: 'Peitoral', v: [3, 5, 10, 17, 27] },
    calca: { n: 'Calça', v: [2, 4, 8, 14, 22] },
    luvas: { n: 'Luvas', v: [1, 2, 5, 9, 15] },
    botas: { n: 'Botas', v: [1, 2, 5, 9, 15] },
    manto: { n: 'Manto', v: [10, 10, 14, 14] },
    anel: { n: 'Anel', v: [3, 5, 7, 9] },
    colar: { n: 'Colar', v: [4, 7, 10, 13] },
    poh: { n: 'Poção de vida' },
    pom: { n: 'Poção de mana' },
    tel: { n: 'Pergaminho de Retorno' },
  },
  TELC = 80;
/* segundos de espera entre uma poção e outra: ela salva, mas não segura a luta sozinha */
const ESPERA = { poh: 8, pom: 5 };
const POT = [
    { n: 'pequena', f: 45, p: 0.38, c: 12 },
    { n: 'média', f: 100, p: 0.46, c: 40 },
    { n: 'grande', f: 180, p: 0.55, c: 110 },
  ],
  /* a vida tem um item a mais, a maçã, antes da poção pequena */
  POTV = [{ n: 'Maçã', f: 25, p: 0.3, c: 5 }, ...POT],
  pots = (s) => (s == 'poh' ? POTV : POT),
  ACC = ['#c9865a', '#e6a04a', '#d5e4ee', '#b48cff'];
const RELS = {
  dano: '+10% de dano',
  vida: '+8% de vida máxima',
  vamp: 'recupera 3% da vida por abate',
  vel: '+10% de velocidade de ataque',
  ouro: '+30% de moedas',
  crit: '+5% de crítico',
  esq: '+5% de esquiva',
  eco: 'habilidades gastam 25% menos mana',
  exp: '+8% de experiência',
};
const GEM = {
  t: { n: 'Bless', c: '#8fd8ff' },
  r: { n: 'Soul', c: '#ff8a8a' },
  n: { n: 'Chaos', c: '#d9a2ff' },
  s: { n: 'Life', c: '#a6e36b' },
};
/* desmanchar na Zefa: pedaços que cada item dá e quantos cada joia pede */
const pedacos = (i) =>
    Math.round((Math.ceil(mats(i.s)[i.t].pv / 2) + i.l) * (i.u ? 6 : i.rel ? 3 : 1) * (i.luck ? 1.5 : 1)),
  JUNTA = { t: 12, r: 20, s: 30, n: 40 };
/* páginas a mais do baú, em moedas; e troca do bônus de relíquia */
const BAUMAIS = [30000, 100000],
  trocaC = (i) => ({ r: 1, g: preco(3000 * (i.t + 1)) });
/* montaria: só por missão, vel = quanto multiplica a velocidade */
const CAVALO = {
  n: 'Cavalo',
  vel: 1.6,
};
