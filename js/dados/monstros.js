/* n nome, l nível, s tamanho, k modelo, c cor, v variação, ag ataca primeiro, rg alcance, sc cor do tiro, boss chefe, gd animal dourado da invasão (1 pequeno, 2 grande),
   cav vive na caverna, ser na serra, mo e it vezes as moedas e a chance de item, jo vezes a chance de Soul e Life, es golpe especial (ESP em golpes.js; 'veneno' é no próprio tiro),
   ter chefe da campanha de um território, vi e da vezes a vida e o dano, fixo não anda nem ataca (ninho),
   mat chama a matilha, su parte da própria vida que recupera quando morde */
const MOB = [
  { n: 'Aranha Pequena', l: 1, s: 0.55, k: 'spider', c: 0x5a4632 },
  { n: 'Sapo do Brejo', l: 3, s: 0.8, k: 'frog', c: 0x5f9a3a, es: 'pulo' },
  { n: 'Cobra Verde', l: 5, s: 0.85, k: 'snake', c: 0x3f7a35, rg: 5.5, sc: 0xa6f05a, es: 'veneno' },
  { n: 'Lobo Cinzento', l: 7, s: 0.9, k: 'wolf', c: 0x7d8288, ag: 1, mat: 1 },
  { n: 'Javali', l: 9, s: 0.95, k: 'boar', c: 0x5f4230, es: 'avanco' },
  { n: 'Onça-Pintada', l: 11, s: 1.05, k: 'cat', c: 0xd99a45, v: 1, ag: 1, es: 'bote' },
  { n: 'Leão', l: 13, s: 1.2, k: 'cat', c: 0xc99a5a, ag: 1, es: 'rugido' },
  { n: 'Urso Pardo', l: 15, s: 1.35, k: 'bear', c: 0x6a4428, ag: 1, es: 'pisao' },
  {
    n: 'Mamute Ancestral',
    l: 15,
    s: 2,
    k: 'mammoth',
    c: 0x6b4a34,
    boss: 1,
    ag: 1,
    es: ['terremoto', 'investida'],
  },
  { n: 'Lobo Dourado', l: 8, s: 0.65, k: 'wolf', c: 0xe8ab34, gd: 1, ag: 1 },
  { n: 'Urso Dourado', l: 16, s: 1.7, k: 'bear', c: 0xe0a02c, gd: 2, ag: 1, es: 'pisao' },
  { n: 'Morcego Gigante', l: 22, s: 1, k: 'bat', c: 0x7a6084, ag: 1, cav: 1, su: 0.06 },
  { n: 'Escorpião', l: 28, s: 1.15, k: 'scorpion', c: 0xa85e34, ag: 1, cav: 1, jo: 2, es: 'ferrao' },
  {
    n: 'Aranha-Rainha',
    l: 35,
    s: 1.3,
    k: 'spider',
    c: 0x7a4c9a,
    v: 1,
    ag: 1,
    rg: 5.5,
    sc: 0xe8e4ff,
    cav: 1,
    jo: 3,
    es: 'teia',
  },
  { n: 'Verme de Pedra', l: 40, s: 1.8, k: 'worm', c: 0x857566, boss: 1, ag: 1, cav: 1 },
  { n: 'Búfalo do Banhado', l: 17, s: 1.2, k: 'buffalo', c: 0x4c3a30, es: 'estouro' },
  { n: 'Jacaré-Açu', l: 19, s: 1.2, k: 'gator', c: 0x4f5f35, ag: 1, es: 'rabada' },
  { n: 'Centopeia de Brasa', l: 43, s: 1.25, k: 'centipede', c: 0x7a2a1c, ag: 1, cav: 1, jo: 4, es: 'brasa' },
  { n: 'Toupeira Cega', l: 47, s: 1.35, k: 'mole', c: 0x5a4a52, ag: 1, cav: 1, jo: 4, es: 'toca' },
  { n: 'Carneiro da Serra', l: 22, s: 1, k: 'ram', c: 0xcfc4b4, ser: 1, mo: 1.8, it: 1.6, es: 'avanco' },
  { n: 'Lobo Branco', l: 28, s: 1.05, k: 'wolf', c: 0xdfe6ec, ag: 1, mat: 1, ser: 1, mo: 1.8, it: 1.6 },
  { n: 'Alce', l: 34, s: 1.1, k: 'elk', c: 0x6e5240, ser: 1, mo: 1.8, it: 1.6, es: 'estouro' },
  {
    n: 'Leopardo-das-Neves',
    l: 40,
    s: 1.15,
    k: 'cat',
    c: 0xc6ccd2,
    v: 1,
    ag: 1,
    ser: 1,
    mo: 1.8,
    it: 1.6,
    es: 'bote',
  },
  { n: 'Urso Branco', l: 47, s: 1.5, k: 'bear', c: 0xe6e8e4, ag: 1, ser: 1, mo: 1.8, it: 1.6, es: 'geada' },
  {
    n: 'Alce Ancestral',
    l: 48,
    s: 1.9,
    k: 'elk',
    c: 0x8fa3b4,
    boss: 1,
    ag: 1,
    ser: 1,
    es: ['nevasca', 'investida'],
  },
  /* Teias e Brejo: as variações da família de cada território */
  { n: 'Aranha-Tecelã', l: 3, s: 0.75, k: 'spider', c: 0x8a8a92, es: 'teia' },
  { n: 'Aranha-Saltadora', l: 5, s: 0.95, k: 'spider', c: 0x3a3038, es: 'pulo' },
  { n: 'Sapo-Boi', l: 9, s: 1.3, k: 'frog', c: 0x8a7a34, es: 'cuspe' },
  { n: 'Sucuri', l: 13, s: 1.5, k: 'snake', c: 0x5a5a2a, es: 'mergulho' },
  {
    n: 'Aranha-Mãe',
    l: 8,
    s: 2.3,
    k: 'spider',
    c: 0x4a3a5a,
    v: 1,
    boss: 1,
    ag: 1,
    ter: 1,
    da: 0.34,
    es: ['teia', 'bote', 'cuspe'],
  },
  {
    n: 'Jacaré Ancião',
    l: 20,
    s: 2.3,
    k: 'gator',
    c: 0x3a4a2c,
    boss: 1,
    ag: 1,
    ter: 1,
    da: 0.44,
    es: ['rabada', 'estouro', 'mergulho'],
  },
];
/* animal Alfa: qualquer bicho comum pode renascer assim, com chance p. vida, dano, tam, exp e ouro multiplicam os dele;
   rel é a chance de o item dele ser relíquia */
const ALFA = { p: 0.02, vida: 8, dano: 1.6, tam: 1.35, exp: 10, ouro: 8, rel: 0.35 };
/* na caverna e na serra os bichos comuns têm mais vida e batem mais forte: o dano começa menor na entrada e sobe a cada nível, até max */
const CAVF = { vida: 1.6, dano: 1, sobe: 0.07, max: 2.1 };
const mhp = (t) =>
  Math.floor(
    (t.vi || 1) *
      (22 + t.l * 9 + t.l * t.l * 0.5) *
      (t.boss ? 22 : t.gd == 2 ? 16 : t.cav || t.ser ? CAVF.vida : 1),
  );
/* quanto o dano do monstro é multiplicado (ouro pequeno é tratado à parte) */
const mdn = (t) =>
  (t.da || 1) *
  (t.boss || t.gd == 2 ? 2.2 : t.cav || t.ser ? Math.min(CAVF.max, CAVF.dano + (t.l - CAVN) * CAVF.sobe) : 1);
