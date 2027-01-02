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
const POT = [
    { n: 'pequena', f: 35, p: 0.14, c: 12 },
    { n: 'média', f: 80, p: 0.24, c: 40 },
    { n: 'grande', f: 150, p: 0.38, c: 110 },
  ],
  /* a vida tem um item a mais, a maçã, antes da poção pequena */
  POTV = [{ n: 'Maçã', f: 20, p: 0.08, c: 5 }, ...POT],
  pots = (s) => (s == 'poh' ? POTV : POT),
  ACC = ['#c9865a', '#e6a04a', '#d5e4ee', '#b48cff'];
const RELS = {
  dano: '+10% de dano',
  vida: '+8% de vida máxima',
  vamp: 'recupera 3% da vida por abate',
  vel: '+10% de velocidade de ataque',
  ouro: '+30% de moedas',
};
const GEM = {
  t: { n: 'Bless', c: '#8fd8ff' },
  r: { n: 'Soul', c: '#ff8a8a' },
  n: { n: 'Chaos', c: '#d9a2ff' },
  s: { n: 'Life', c: '#a6e36b' },
};
/* montaria: compra única, vel = quanto multiplica a velocidade */
const CAVALO = {
  n: 'Cavalo',
  c: 5000,
  vel: 1.6,
  i: '<path d="M10 37q0-12 5-17l-7 2-4-5 9-9 2-5 4 4q12 2 13 16v14z" fill="#a8683a"/><path d="M19 7q14 2 15 17v13h-6V25Q27 13 18 9z" fill="#3a2418"/><circle cx="14" cy="12" r="1.600" fill="#1c120e"/><path d="M9 19l8 3M12 9l6 13" stroke="#e0b13a" stroke-width="2" fill="none"/>',
};
