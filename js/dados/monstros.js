/* n nome, l nível, s tamanho, k modelo, c cor, v variação, ag ataca primeiro, rg alcance, sc cor do tiro, boss chefe, gd dragão dourado (1 filhote, 2 grande) */
const MOB = [
  { n: 'Aranha-Musgo', l: 1, s: 0.7, k: 'spider', c: 0x6d5a3a },
  { n: 'Aranha Rubra', l: 3, s: 0.95, k: 'spider', c: 0x4a1f1a, v: 1 },
  { n: 'Pedregulho Vivo', l: 5, s: 0.68, k: 'giant', c: 0xb98a62, v: 1 },
  { n: 'Caveira Rachada', l: 7, s: 0.95, k: 'skel', c: 0xb3a68c, v: 1, ag: 1 },
  { n: 'Aprendiz de Esporos', l: 9, s: 0.88, k: 'mage', c: 0x2c6a58, v: 1, rg: 6.5, ag: 1, sc: 0x7dffb0 },
  { n: 'Gigante de Pedra', l: 11, s: 1.55, k: 'giant', c: 0x8e938c },
  { n: 'Mago Cogumelo', l: 13, s: 1.1, k: 'mage', c: 0x5a3f8c, rg: 7.5, ag: 1, sc: 0xb07bff },
  { n: 'Caveira de Raiz', l: 15, s: 1.2, k: 'skel', c: 0xe6dcc0, ag: 1 },
  { n: 'Caveira Ancestral', l: 15, s: 2, k: 'skel', c: 0xd8c89a, boss: 1, ag: 1 },
  { n: 'Filhote Áureo', l: 8, s: 0.55, k: 'drake', c: 0xe8ab34, v: 1, gd: 1, ag: 1 },
  { n: 'Dragão Áureo', l: 16, s: 1.75, k: 'drake', c: 0xdc9a2a, gd: 2, ag: 1, rg: 6.5, sc: 0xffa030 },
];
const mhp = (t) => Math.floor((22 + t.l * 9 + t.l * t.l * 0.5) * (t.boss ? 22 : t.gd == 2 ? 16 : 1));
