/* TIER materiais, SLOT tipos de item (v = valor base por material), POT poções, RELS bônus de relíquia, GEM joias */
const TIER = [
  { n: 'Couro Curtido', c: '#a8713f', lv: 1, st: 20 },
  { n: 'Cobre Batido', c: '#d9774a', lv: 10, st: 45 },
  { n: 'Aço Salgado', c: '#b9cbd6', lv: 22, st: 80 },
  { n: 'Vidro Negro', c: '#5a4a8c', lv: 36, st: 125 },
];
const SW = ['Facão', 'Sabre', 'Montante', 'Lâmina'];
const SLOT = {
    arma: { n: 'Arma', w: 1, h: 3, v: [6, 14, 28, 48] },
    escudo: { n: 'Escudo', w: 2, h: 2, v: [3, 7, 13, 21] },
    elmo: { n: 'Elmo', w: 2, h: 2, v: [3, 6, 11, 18] },
    peito: { n: 'Peitoral', w: 2, h: 2, v: [5, 10, 17, 27] },
    calca: { n: 'Calça', w: 2, h: 2, v: [4, 8, 14, 22] },
    luvas: { n: 'Luvas', w: 2, h: 2, v: [2, 5, 9, 15] },
    botas: { n: 'Botas', w: 2, h: 2, v: [2, 5, 9, 15] },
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
  const k = 0.72 + i.t * 0.14;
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
