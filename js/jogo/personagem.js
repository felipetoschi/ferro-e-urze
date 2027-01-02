/* ===== estado ===== */
let S = {
  v: 3,
  lvl: 1,
  xp: 0,
  pts: 0,
  str: 28,
  agi: 20,
  vit: 25,
  ene: 10,
  hp: 999,
  mp: 999,
  gold: 0,
  res: 0,
  ag: 99,
  sk: 1,
  gem: { t: 0, r: 0, n: 0, s: 0 },
  au: {
    hp: 50,
    mp: 25,
    r: 15,
    s1: true,
    s2: true,
    s4: true,
    s5: true,
    k5: true,
    k6: true,
    pg: 1,
    stock: true,
    sell: false,
    back: true,
  },
  an: null,
  inv: [],
  eq: {},
  bau: [[], [], []],
  x: 0,
  z: 6,
  mute: false,
  mus: true,
  vm: VOLM,
  cav: false,
  kills: 0,
  ms: null,
  mf: [],
  atl: [null, null, null],
  cb: 0,
  ped: 0,
  ve: [],
  liv: [],
};
/* cópia do começo, para zerar o jogo */
const INICIAL = JSON.stringify(S);
let uid = 1;
const mk = (s, t, l = 0, o = {}) => ({ id: uid++, s, t, l, luck: false, rel: null, ...o });
const isP = (i) => i.q > 0,
  acc = (i) => i.s == 'anel' || i.s == 'colar';
const mat = (i) => mats(i.s)[i.t];
const nm = (i) =>
  i.u
    ? UNICO[i.u].n + (i.l ? ' +' + i.l : '')
    : i.s == 'tel'
      ? SLOT.tel.n
      : isP(i)
        ? i.s == 'poh' && !i.t
          ? POTV[0].n
          : SLOT[i.s].n + ' ' + pots(i.s)[i.t].n
        : acc(i)
          ? SLOT[i.s].n + ' de ' + ['Osso', 'Âmbar', 'Prata', 'Ametista'][i.t] + (i.l ? ' +' + i.l : '')
          : (i.s == 'arma'
              ? (i.w ? ESTILO[i.w].n : SW[i.t]) + ' de ' + mat(i).n
              : i.s == 'manto'
                ? 'Manto de Urze'
                : SLOT[i.s].n + ' de ' + mat(i).n) + (i.l ? ' +' + i.l : '');
const val = (i) => {
  if (acc(i)) return SLOT[i.s].v[i.t] + Math.floor(i.l * 0.8);
  const b = SLOT[i.s].v[i.t],
    k = i.l + Math.max(0, i.l - 6) * 0.8 + Math.max(0, i.l - 9) * 1.5;
  return Math.round(b + k * (1 + b * 0.075));
};
const price = (i) =>
  isP(i)
    ? Math.floor((i.s == 'tel' ? TELC : pots(i.s)[i.t].c) * i.q * 0.3)
    : Math.floor(30 * mat(i).pv * (1 + i.l * 0.6) * (i.u ? 8 : i.rel ? 4 : 1) * (i.luck ? 1.5 : 1));
const reqA = (i) => (i.s == 'arma' || i.s == 'manto' || acc(i) ? 0 : mat(i).ag),
  reqS = (i) => (i.s == 'manto' ? 60 : acc(i) ? 0 : mat(i).st);
const BOTA_CORRE = 5,
  /* sem essa bota, a velocidade é esta parte da normal */
  ANDA = 0.625;
let D = {};
function calc() {
  const e = Object.values(S.eq),
    rel = (k) => e.filter((i) => i.rel == k).length,
    man = S.eq.manto,
    ar = est(S.eq.arma),
    uni = (k) => e.some((i) => i.u == k);
  let hpp = 0,
    dmp = 0,
    def = S.agi / 3.5,
    w = S.eq.arma ? val(S.eq.arma) : 2;
  for (const i of e) {
    const o = (i.o || 0) * 4;
    if (i.s == 'arma') w += o;
    else if (i.s == 'anel') hpp += val(i) / 100;
    else if (i.s == 'colar') dmp += val(i) / 100;
    else def += val(i) + o;
  }
  w *= ar.dano;
  const set = PECAS.map((k) => S.eq[k]),
    full = set.every((i) => i && i.t == set[0].t);
  if (full) def *= 1.12;
  def *= livro('def');
  let m = (1 + dmp) * (1 + 0.1 * rel('dano')) * (man ? 1.12 + man.l * 0.02 : 1),
    b = P.buff > 0 ? 1.3 : 1;
  m *= livro('dano');
  D = {
    min: Math.floor((S.str / 5.5 + S.agi / 40 + w * 0.85) * m * b),
    max: Math.ceil((S.str / 3.7 + S.agi / 25 + w * 1.15) * m * b),
    def: Math.floor(def * b),
    full,
    hp: Math.floor((100 + S.lvl * 4.5 + (S.vit - 25) * 5) * (1 + hpp + 0.08 * rel('vida')) * livro('vida')),
    mp: Math.floor(30 + S.lvl + (S.ene - 10) * 2.5),
    acc: S.lvl * 4 + S.agi * 1.2 + S.str / 4,
    as: (1.2 + S.agi / 220) * ar.vel * (1 + 0.1 * rel('vel')),
    crit: 0.04 + ar.crit + 0.05 * rel('crit') + 0.05 * e.filter((i) => i.luck).length,
    dodge: cl(S.agi / 900, 0, 0.35) + 0.05 * rel('esq'),
    skm: 1 + S.ene / 350,
    ag: Math.floor(40 + S.lvl + (S.ene + S.vit + S.agi + S.str) / 12),
    ex: 0.05 * e.filter((i) => i.rel).length,
    /* corre só com bota +5 ou mais; sem ela só anda (ANDA) */
    run: !!S.eq.botas && S.eq.botas.l >= BOTA_CORRE,
    spd: 6.2 + (S.eq.botas ? S.eq.botas.l * 0.08 : 0) + (man ? 1.3 : 0),
    vamp: 0.03 * rel('vamp'),
    gold: (1 + 0.3 * rel('ouro')) * livro('ouro') * mundo('premio') * (uni('galhada') ? 1.2 : 1),
    exp: (1 + 0.08 * rel('exp')) * (uni('urso') ? 1.15 : 1) * livro('exp'),
    eco: cl(1 - 0.25 * rel('eco'), 0.25, 1),
    alc: ar.alc,
    presa: uni('presa'),
    casca: uni('couraca') ? 0.7 : 1,
  };
  S.hp = Math.min(S.hp, D.hp);
  S.mp = Math.min(S.mp, D.mp);
  S.ag = Math.min(S.ag, D.ag);
}
