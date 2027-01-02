/* automático, compra de poções, viagem e coleta.
   S.au.pg: 0 não pega nada, 1 só o que vale, 2 tudo */
const want = (d) =>
  S.au.pg > 0 &&
  !(d.full > 0) &&
  (S.au.pg > 1 ||
    d.gold ||
    d.gem ||
    isP(d.it) ||
    d.it.u ||
    d.it.rel ||
    d.it.luck ||
    d.it.o ||
    acc(d.it) ||
    !S.eq[d.it.s] ||
    val(d.it) > val(S.eq[d.it.s]));
const comum = (i) => !(isP(i) || i.rel || i.u || i.luck || i.o || i.l > 3 || i.s == 'manto');
const sellJunk = () => {
  let g = 0,
    n = 0;
  S.inv = S.inv.filter((i) => {
    if (!comum(i)) return true;
    g += price(i);
    n++;
    return false;
  });
  S.gold += g;
  log(n ? `Vendeu ${n} por ${fmt(g)} moedas` : 'Nada comum para vender', '#ffd76b');
};
function restock() {
  if (S.au.sell) sellJunk();
  for (const [k, q, f] of [
    ['poh', 80, 0.6],
    ['pom', 40, 0.4],
  ]) {
    let n = q - count(k);
    if (n <= 0) continue;
    const L = pots(k);
    let t = L.length - 1;
    while (t && preco(L[t].c) * n > S.gold * f) t--;
    n = Math.min(n, Math.floor((S.gold * f) / preco(L[t].c)));
    if (n > 0) {
      const l = addPot(k, t, n);
      S.gold -= (n - l) * preco(L[t].c);
    }
  }
  log('Automático comprou poções.', '#5fd3c0');
  upd();
}
function autoStep() {
  const A = S.au,
    far = (x, z) => hy(S.x - x, S.z - z);
  if (A.s5 && ZON.length && autoEsquiva()) return;
  if (S.hp < (D.hp * A.hp) / 100 && P.hl.poh <= 0 && count('poh')) pot('poh');
  else if (S.mp < (D.mp * A.mp) / 100 && P.hl.pom <= 0 && count('pom')) pot('pom');
  if (P.man) {
    if (
      P.path.length ||
      P.tgt ||
      P.pick ||
      P.npc ||
      P.act ||
      hold >= 0 ||
      wk() ||
      emLoja() ||
      pan == 'forja' ||
      pan == 'bau' ||
      pan == 'missao'
    )
      return;
    P.man = false;
    if (anchor()) {
      if (far(P.ax, P.az) > 3) P.trip = 'back';
    } else if (!inTown(S.x, S.z)) {
      P.ax = S.x;
      P.az = S.z;
      P.an = true;
    }
  }
  if (P.trip == 'go') {
    if (far(4, -2) < 2) {
      restock();
      P.trip = count('poh') ? 'back' : null;
      P.path = [];
      if (!P.trip) log('Sem moedas para poção. Automático em espera.', '#ff9a8d');
    } else if (!P.path.length) P.path = path(S.x, S.z, 4, -2);
    return;
  }
  if (P.trip == 'back') {
    if (desl(P.ax) && !desl(S.x) && S.lvl < CAVN) {
      P.trip = null;
      P.an = false;
      return;
    }
    if (far(P.ax, P.az) < 3) {
      P.trip = null;
      P.path = [];
    } else {
      if (!P.path.length) P.path = path(S.x, S.z, P.ax, P.az);
      return;
    }
  }
  if (inTown(S.x, S.z)) return;
  if (!count('poh') && A.stock && S.gold >= 150) {
    clr();
    P.trip = 'go';
    log('Acabou a poção: indo à vila.', '#ffd76b');
    return;
  }
  if (P.pick && drops.includes(P.pick)) {
    if ((P.pk = (P.pk || 0) + 0.05) < 160) return;
    P.pick.full = 20;
    P.pick = null;
  }
  P.pk = 0;
  const dr = drops
    .filter((d) => want(d) && far(d.x, d.z) < Math.min(12, A.r))
    .sort((a, b) => far(a.x, a.z) - far(b.x, b.z))[0];
  if (dr && !near(S.x, S.z, 3).some((m) => m.ag)) {
    P.tgt = null;
    P.pick = dr;
    return;
  }
  if (!P.tgt && !anchor()) {
    P.ax = S.x;
    P.az = S.z;
  }
  if (!P.tgt)
    P.tgt =
      mobs
        .filter(
          (m) =>
            !m.dead &&
            /* chefe: revida qualquer um, mas só procura o Mamute, do nível 12 em diante; do tremor da caverna ele não sabe desviar */
            (m.ag || !m.t.boss || (!m.t.cav && S.lvl >= m.t.l - 3)) &&
            (m.ag || m.t.l <= S.lvl + (m.alfa ? -1 : 4)) &&
            !(m.nt > tm) &&
            hy(m.x - P.ax, m.z - P.az) < A.r,
        )
        .sort((a, b) => far(a.x, a.z) - (a.ag ? 6 : 0) - far(b.x, b.z) + (b.ag ? 6 : 0))[0] || null;
  if (!P.tgt && far(P.ax, P.az) > 3 && !P.path.length) P.path = path(S.x, S.z, P.ax, P.az);
  const n = near(S.x, S.z, 3.3).length,
    ok = (i) => A[(i > 4 ? 'k' : 's') + i] && S.lvl >= SK[i].lv && S.mp >= SK[i].mp && S.ag >= SK[i].ag;
  /* só com mana sobrando, para não faltar nas de sempre: o Salto cai no meio de um grupo, a Onda pega uma fila ou um chefe */
  if (P.tgt && !P.act && S.mp > D.mp * 0.5) {
    const d = far(P.tgt.x, P.tgt.z),
      a = Math.atan2(P.tgt.x - S.x, P.tgt.z - S.z),
      fila = mobs.filter((m) => {
        const e = far(m.x, m.z);
        return !m.dead && e < SK[6].rg && Math.cos(Math.atan2(m.x - S.x, m.z - S.z) - a) > 0.96;
      }).length;
    if (
      d > 2.5 &&
      d < SK[5].rg &&
      near(P.tgt.x, P.tgt.z, SK[5].r).length > 1 &&
      ok(5) &&
      cast(5, P.tgt.x, P.tgt.z)
    )
      return;
    if (d < SK[6].rg - 1 && ok(6) && (fila > 1 || P.tgt.t.boss) && cast(6, P.tgt.x, P.tgt.z)) return;
  }
  /* se uma habilidade ainda está recarregando, tenta a próxima */
  if (n)
    (P.buff <= 0 && ok(4) && cast(4)) ||
      (n > 1 && ok(2) && cast(2)) ||
      (ok(1) && P.tgt && far(P.tgt.x, P.tgt.z) < 3.5 && cast(1, P.tgt.x, P.tgt.z));
}
const setAuto = () => {
  P.auto = !P.auto;
  P.man = false;
  P.trip = null;
  clr();
  if (P.auto) {
    const f = anchor(),
      t = inTown(S.x, S.z);
    if (f) {
      if (hy(S.x - P.ax, S.z - P.az) > 3) P.trip = 'back';
      log('Automático fixo em ' + onde(P.ax, P.az) + '.', '#5fd3c0');
    } else if (t) log('Automático livre ligado. Ande até os monstros e ele começa sozinho.', '#5fd3c0');
    else {
      P.ax = S.x;
      P.az = S.z;
      P.an = true;
      log('Automático livre ligado: caça onde você estiver.', '#5fd3c0');
    }
  } else
    log(
      `Automático desligado. Na mão, você ganha ${Math.round((MAO - 1) * 100)}% a mais de experiência e de chance de joia.`,
    );
  ui();
};
function recall() {
  if (P.dead) return;
  if (inTown(S.x, S.z)) return log('Você já está na vila.');
  const i = S.inv.find((i) => i.s == 'tel');
  if (!i) return log('Sem Pergaminho de Retorno. O Tonho vende.', '#ff9a8d');
  if (!--i.q) S.inv.splice(S.inv.indexOf(i), 1);
  travel(-1);
}
function grab() {
  if (P.dead) return;
  const d = drops
    .filter((d) => !(d.full > 0) && hy(d.x - S.x, d.z - S.z) < 16)
    .sort((a, b) => hy(a.x - S.x, a.z - S.z) - hy(b.x - S.x, b.z - S.z))[0];
  if (d) {
    eff(ringG, d.x, d.z, 0.8, 0xfff0a0, 0, 0.3, 0.2);
    take(d);
  }
}
/* t: posição em MOB, -1 vila, -2 porta da caverna, -3 da serra */
function travel(t) {
  const sp = SPOT.find((s) => s[0] == t),
    l = t < -1 ? CAVN : t < 0 ? 0 : MOB[t].l,
    c = l && preco(l * 15);
  if (P.dead || S.gold < c || S.lvl < (t < -1 ? l : l - 3)) return;
  S.gold -= c;
  clr();
  P.trip = null;
  P.man = false;
  P.act = null;
  if (t < -1) {
    [S.x, S.z] = (t == -2 ? BOCA : PASSO).s;
    P.man = P.auto;
  } else if (t < 0) {
    S.x = 0;
    S.z = 6;
  } else {
    const d = hy(sp[1], sp[2]),
      k = rvD(sp[1] * (1 - 6 / d), sp[2] * (1 - 6 / d)) < 8 ? 1 + 6 / d : 1 - 6 / d;
    S.x = sp[1] * k;
    S.z = sp[2] * k;
    for (let i = 0; i < 60 && blk(S.x, S.z); i++) {
      S.x = sp[1] * k + (R() - 0.5) * i * 0.2;
      S.z = sp[2] * k + (R() - 0.5) * i * 0.2;
    }
    P.ax = sp[1];
    P.az = sp[2];
    P.an = true;
    anchor();
  }
  eff(ringG, S.x, S.z, 3, 0x8ff0de, 0, 0.7, 0.2);
  toca('portal') || chord([400, 700, 1000]);
  pan = null;
  upd();
}
