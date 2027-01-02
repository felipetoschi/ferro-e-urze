/* missões que não são da campanha: m índice em MOB, q quantos abater (nunca mais de 10, a pedido do dono), o moedas,
   g joias, pr principal (vem depois da campanha). As outras são secundárias. Cada uma só acontece uma vez.
   Todas dão também um item do melhor material do monstro, de +0 a +6 */
const MISSOES = [
  { m: 0, q: 10, o: 200, g: { t: 1 } },
  { m: 1, q: 10, o: 480, g: { t: 2 } },
  { m: 2, q: 10, o: 720, g: { t: 2 } },
  { m: 3, q: 10, o: 1200, g: { t: 2, r: 1 } },
  { m: 4, q: 10, o: 1500, g: { t: 3, r: 1 } },
  { m: 5, q: 10, o: 1800, g: { t: 3, r: 2 } },
  { m: 6, q: 10, o: 2500, g: { r: 3, s: 1 } },
  { m: 7, q: 10, o: 3200, g: { r: 3, s: 1, n: 1 } },
  { m: 8, pr: 1, q: 1, o: 4000, g: { t: 3, r: 3, s: 2, n: 2 } },
  { m: 11, q: 10, o: 6000, g: { t: 3, r: 3, s: 1, n: 1 } },
  { m: 12, q: 10, o: 8000, g: { r: 4, s: 2, n: 1 } },
  { m: 13, q: 10, o: 11000, g: { r: 5, s: 3, n: 2 } },
  { m: 14, pr: 1, q: 1, o: 20000, g: { r: 5, s: 4, n: 4 } },
  /* cav: o prêmio é o cavalo, uma vez só */
  { m: 7, q: 10, o: 0, g: {}, cav: 1, l: 15 },
  { m: 15, q: 10, o: 3800, g: { t: 3, r: 3, s: 1 } },
  { m: 16, q: 10, o: 4800, g: { r: 4, s: 2, n: 1 } },
  { m: 17, q: 10, o: 15000, g: { r: 5, s: 4, n: 2 } },
  { m: 18, q: 10, o: 20000, g: { r: 6, s: 4, n: 3 } },
  /* serra */
  { m: 19, q: 10, o: 9000, g: { t: 3, r: 3, s: 1 } },
  { m: 20, q: 10, o: 12000, g: { t: 3, r: 4, s: 1, n: 1 } },
  { m: 21, q: 10, o: 16000, g: { r: 4, s: 2, n: 2 } },
  { m: 22, q: 10, o: 22000, g: { r: 5, s: 3, n: 2 } },
  { m: 23, q: 10, o: 30000, g: { r: 6, s: 3, n: 3 } },
  { m: 24, pr: 1, q: 1, o: 30000, g: { r: 5, s: 4, n: 4 } },
  /* especiais: tipo diz o que fazer, sem bicho certo; o item do prêmio segue o nível do jogador */
  { tipo: 'caixa', q: 3, o: 900, g: { t: 2, r: 1 }, l: 3 },
  { tipo: 'alfa', q: 1, o: 2500, g: { t: 2, r: 2, s: 1 }, l: 5 },
  { tipo: 'onda', q: 1, o: 5000, g: { t: 3, r: 2, s: 2, n: 1 }, l: 10 },
  { tipo: 'veio', q: 5, o: 6000, g: { t: 4, r: 2, s: 2 }, l: 20 },
];
/* horda: p lugar, na estrada do norte; quantos bichos em cada onda; sai distância em que desiste */
const HORDA = { p: [0, -40], ondas: [2, 3, 5], sai: 26 };
/* título das especiais */
const ESPECIAL = {
  caixa: 'Achar 3 caixas perdidas',
  alfa: 'Abater 1 animal Alfa',
  onda: 'Vencer a horda',
  veio: 'Quebrar 5 veios de minério',
};
const tituloMissao = (q) =>
  q.tipo ? ESPECIAL[q.tipo] : q.q > 1 ? `Abater ${q.q} ${MOB[q.m].n}` : `Derrotar ${MOB[q.m].n}`;
/* chance de cada refino do item da missão, do +0 ao +6 (soma 1) */
const REFMIS = [0.25, 0.2, 0.17, 0.14, 0.11, 0.08, 0.05];
const nivelMissao = (q) => q.l || Math.max(MOB[q.m].cav || MOB[q.m].ser ? CAVN : 1, MOB[q.m].l - 3);
