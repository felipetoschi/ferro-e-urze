/* produtos do Tonho: i item, g joia ou m montaria, c preço */
const peca = (s, t) => ({ i: { s, t, l: 0 }, c: preco(mats(s)[t].pc * (s == 'arma' ? 2 : 1)) });
const SHOP = () => {
  const t = S.str >= 45 && S.agi >= 25 ? 1 : 0;
  return [
    ...['poh', 'pom'].flatMap((k) =>
      pots(k).map((p, n) => ({ i: { s: k, t: n, q: 1, l: 0 }, c: preco(p.c) })),
    ),
    { i: { s: 'tel', t: 0, q: 1, l: 0 }, c: preco(TELC) },
    { g: 't', c: preco(1500) },
    { m: 1, c: preco(CAVALO.c) },
    ...['arma', 'escudo'].map((s) => peca(s, t)),
    ...(t ? [2] : [0, 1]).flatMap((n) => PECAS.map((s) => peca(s, n))),
  ];
};
/* banca da Nina: todos os itens do jogo, por aba */
const ABAS = ['Armas', ...TIER.map((t) => t.n), 'Acessórios', 'Joias'];
const PRECO = {
  anel: [1500, 6000, 20000, 60000],
  colar: [2000, 8000, 25000, 75000],
  manto: 30000,
};
const LOJA2 = (aba) =>
  aba == 0
    ? ['arma', 'escudo'].flatMap((s) => TARMA.map((_, t) => peca(s, t)))
    : aba <= TIER.length
      ? PECAS.map((s) => peca(s, aba - 1))
      : aba == TIER.length + 1
        ? [
            ...['anel', 'colar'].flatMap((s) => PRECO[s].map((c, t) => ({ i: { s, t, l: 0 }, c: preco(c) }))),
            { i: { s: 'manto', t: 2, l: 0 }, c: preco(PRECO.manto) },
            { m: 1, c: preco(CAVALO.c) },
          ]
        : [
            { g: 't', c: preco(1500) },
            { g: 'r', c: preco(5000) },
            { g: 's', c: preco(8000) },
            { g: 'n', c: preco(12000) },
          ];
