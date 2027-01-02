/* produtos: i item, c preço. As lojas só vendem até a armadura de Couro e a arma do mesmo nível (Madeira).
   Joia só cai de monstro e vem de missão; cavalo só de missão */
const peca = (s, t) => ({ i: { s, t, l: 0 }, c: preco(mats(s)[t].pc * (s == 'arma' ? 2 : 1)) });
const VENDE = { armadura: 2, arma: 1 };
const SHOP = () => [
  ...['poh', 'pom'].flatMap((k) => pots(k).map((p, n) => ({ i: { s: k, t: n, q: 1, l: 0 }, c: preco(p.c) }))),
  { i: { s: 'tel', t: 0, q: 1, l: 0 }, c: preco(TELC) },
  ...LOJA2(0),
  ...TIER.slice(0, VENDE.armadura).flatMap((_, n) => LOJA2(n + 1)),
];
/* banca da Nina, por aba */
const ABAS = ['Armas', ...TIER.slice(0, VENDE.armadura).map((t) => t.n), 'Acessórios'];
const PRECO = { anel: [1500], colar: [2000] };
const LOJA2 = (aba) =>
  aba == 0
    ? TARMA.slice(0, VENDE.arma).flatMap((_, t) => [
        ...ESTILO.map((_, w) => ({ ...peca('arma', t), i: { s: 'arma', t, l: 0, w } })),
        peca('escudo', t),
      ])
    : aba <= VENDE.armadura
      ? PECAS.map((s) => peca(s, aba - 1))
      : ['anel', 'colar'].flatMap((s) => PRECO[s].map((c, t) => ({ i: { s, t, l: 0 }, c: preco(c) })));
