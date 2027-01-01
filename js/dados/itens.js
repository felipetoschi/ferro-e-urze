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
    arma: { n: 'Arma', w: 1, h: 3, v: [6, 14, 28, 48] },
    escudo: { n: 'Escudo', w: 2, h: 2, v: [3, 7, 13, 21] },
    elmo: { n: 'Elmo', w: 2, h: 2, v: [1, 3, 6, 11, 18] },
    peito: { n: 'Peitoral', w: 2, h: 2, v: [3, 5, 10, 17, 27] },
    calca: { n: 'Calça', w: 2, h: 2, v: [2, 4, 8, 14, 22] },
    luvas: { n: 'Luvas', w: 2, h: 2, v: [1, 2, 5, 9, 15] },
    botas: { n: 'Botas', w: 2, h: 2, v: [1, 2, 5, 9, 15] },
    manto: { n: 'Manto', w: 2, h: 2, v: [10, 10, 14, 14] },
    anel: { n: 'Anel', w: 1, h: 1, v: [3, 5, 7, 9] },
    colar: { n: 'Colar', w: 1, h: 1, v: [4, 7, 10, 13] },
    poh: { n: 'Poção de vida', w: 1, h: 1 },
    pom: { n: 'Poção de mana', w: 1, h: 1 },
    tel: { n: 'Pergaminho de Retorno', w: 1, h: 1 },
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
const ICON = {
  arma: '<path d="M9 2h6l-1 40h-4z"/><path d="M4 42h16v4H4zM10 46h4v12h-4z" fill="#3a2230"/>',
  escudo: '<path d="M5 6h30v16q-2 12-15 15Q7 34 5 22z"/><path d="M18 9h4v24h-4z" fill="#0004"/>',
  elmo: '<path d="M7 34V18Q8 5 20 5t13 13v16h-8V22H15v12z"/>',
  peito: '<path d="M5 8l9-3q6 5 12 0l9 3-2 10h-4v17H11V18H7z"/>',
  calca: '<path d="M9 5h22l2 30h-9l-4-18-4 18H7z"/>',
  luvas: '<path d="M9 35V20L6 10h6l3 6V6h5v8h4V6h5v14l-3 15z"/>',
  botas: '<path d="M6 6h9v20l5 8H6zM22 6h9v20l5 8H22z"/>',
  manto: '<path d="M13 5h14l8 30-8-4-7 5-7-5-8 4z"/>',
  anel: '<path fill-rule="evenodd" d="M20 12a12 12 0 1 0 .1 0zM20 17a7 7 0 1 1-.1 0z"/><path d="M14 9l6-6 6 6-6 6z" fill="#5fd3c0"/>',
  colar:
    '<path d="M7 5q0 20 13 22Q33 25 33 5h-3q0 16-10 18Q10 21 10 5z"/><path d="M20 24l6 6-6 8-6-8z" fill="#d8394a"/>',
};
const potI = (i) => {
  if (i.s == 'tel')
    return '<path d="M9 8h22v24H9z" fill="#f3e3b8"/><path d="M6 5h28v6H6zM6 29h28v6H6z" fill="#d8bd84"/><path d="M20 13l6 7h-4v6h-4v-6h-4z" fill="#8d5bd0"/>';
  if (i.s == 'poh' && !i.t)
    return '<path d="M20 13q-5-4-10-1-6 4-4 13 3 11 10 11 2 0 4-1 2 1 4 1 7 0 10-11 2-9-4-13-5-3-10 1z" fill="#d8303c"/><path d="M20 14q-1-6 2-10" stroke="#6b4428" stroke-width="2.500" fill="none"/><path d="M22 9q3-6 10-5-2 6-10 5z" fill="#6fb04a"/><path d="M11 17q-2 4 0 8" stroke="#fff8" stroke-width="2.500" fill="none"/>';
  const k = 0.72 + (i.t - (i.s == 'poh' ? 1 : 0)) * 0.14;
  return `<g transform="translate(20 38) scale(${k}) translate(-20 -38)"><path d="M16 4h8v9q10 5 10 14 0 11-14 11T6 27q0-9 10-14z" fill="#f7ead955"/><path d="M8 24h24q3 13-12 13T8 24z" fill="${i.s == 'poh' ? '#e8404f' : '#4a86ee'}"/><path d="M15 2h10v5H15z" fill="#a8713f"/></g>`;
};
const RELS = {
  dano: '+10% de dano',
  vida: '+8% de vida máxima',
  vamp: 'recupera 3% da vida por abate',
  vel: '+10% de velocidade de ataque',
  ouro: '+30% de moedas',
};
const GEM = {
  t: { n: 'Pedra de Têmpera', c: '#8fd8ff' },
  r: { n: 'Pedra Rubra', c: '#ff8a8a' },
  n: { n: 'Núcleo Instável', c: '#d9a2ff' },
  s: { n: 'Seiva Antiga', c: '#a6e36b' },
};
/* montaria: compra única, vel = quanto multiplica a velocidade */
const CAVALO = {
  n: 'Cavalo',
  c: 5000,
  vel: 1.6,
  i: '<path d="M10 37q0-12 5-17l-7 2-4-5 9-9 2-5 4 4q12 2 13 16v14z" fill="#a8683a"/><path d="M19 7q14 2 15 17v13h-6V25Q27 13 18 9z" fill="#3a2418"/><circle cx="14" cy="12" r="1.600" fill="#1c120e"/><path d="M9 19l8 3M12 9l6 13" stroke="#e0b13a" stroke-width="2" fill="none"/>',
};
