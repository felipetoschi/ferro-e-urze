/* n nome, l nível, s tamanho, k modelo, c cor, v variação, ag ataca primeiro, rg alcance, sc cor do tiro, boss chefe, gd animal dourado da invasão (1 pequeno, 2 grande) */
const MOB = [
  { n: 'Aranha Pequena', l: 1, s: 0.55, k: 'spider', c: 0x5a4632 },
  { n: 'Sapo do Brejo', l: 3, s: 0.8, k: 'frog', c: 0x5f9a3a },
  { n: 'Cobra Verde', l: 5, s: 0.85, k: 'snake', c: 0x3f7a35, rg: 5.5, sc: 0xa6f05a },
  { n: 'Lobo Cinzento', l: 7, s: 0.9, k: 'wolf', c: 0x7d8288, ag: 1 },
  { n: 'Javali', l: 9, s: 0.95, k: 'boar', c: 0x5f4230 },
  { n: 'Onça-Pintada', l: 11, s: 1.05, k: 'cat', c: 0xd99a45, v: 1, ag: 1 },
  { n: 'Leão', l: 13, s: 1.2, k: 'cat', c: 0xc99a5a, ag: 1 },
  { n: 'Urso Pardo', l: 15, s: 1.35, k: 'bear', c: 0x6a4428, ag: 1 },
  { n: 'Mamute Ancestral', l: 15, s: 2, k: 'mammoth', c: 0x6b4a34, boss: 1, ag: 1 },
  { n: 'Lobo Dourado', l: 8, s: 0.65, k: 'wolf', c: 0xe8ab34, gd: 1, ag: 1 },
  { n: 'Urso Dourado', l: 16, s: 1.7, k: 'bear', c: 0xe0a02c, gd: 2, ag: 1 },
];
const mhp = (t) => Math.floor((22 + t.l * 9 + t.l * t.l * 0.5) * (t.boss ? 22 : t.gd == 2 ? 16 : 1));
