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
/* banca da Nina: todos os itens do jogo, por aba */
const ABAS = ['Couro', 'Cobre', 'Aço', 'Vidro', 'Acessórios', 'Joias'];
const PRECO = {
  peca: [200, 1400, 9000, 40000],
  anel: [1500, 6000, 20000, 60000],
  colar: [2000, 8000, 25000, 75000],
  manto: 30000,
};
const LOJA2 = (aba) =>
  aba < 4
    ? Object.keys(SLOT)
        .slice(0, 7)
        .map((s) => ({ i: { s, t: aba, l: 0 }, c: PRECO.peca[aba] * (s == 'arma' ? 2 : 1) }))
    : aba == 4
      ? [
          ...['anel', 'colar'].flatMap((s) => TIER.map((_, t) => ({ i: { s, t, l: 0 }, c: PRECO[s][t] }))),
          { i: { s: 'manto', t: 2, l: 0 }, c: PRECO.manto },
        ]
      : [
          { g: 't', c: 1500 },
          { g: 'r', c: 5000 },
          { g: 's', c: 8000 },
          { g: 'n', c: 12000 },
        ];
