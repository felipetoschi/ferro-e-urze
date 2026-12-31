/* produtos do Tonho: i item ou g joia, c preço */
const SHOP = () => {
  const t = S.str >= 45 && S.agi >= 25 ? 1 : 0;
  return [
    ...['poh', 'pom'].flatMap((k) => POT.map((p, n) => ({ i: { s: k, t: n, q: 1, l: 0 }, c: p.c }))),
    { i: { s: 'tel', t: 0, q: 1, l: 0 }, c: TELC },
    { g: 't', c: 1500 },
    ...Object.keys(SLOT)
      .slice(0, 7)
      .map((k) => ({ i: { s: k, t, l: 0 }, c: [200, 1400][t] * (k == 'arma' ? 2 : 1) })),
  ];
};
