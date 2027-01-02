/* itens */
function fit(it, L = S.inv) {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (free(it, x, y, L)) return [x, y];
  return null;
}
const count = (k) => S.inv.reduce((n, i) => n + (i.s == k ? i.q : 0), 0);
function addPot(k, t, n) {
  while (n > 0) {
    let o = S.inv.find((i) => i.s == k && i.t == t && i.q < 100);
    if (!o) {
      o = mk(k, t, 0, { q: 0 });
      const p = fit(o);
      if (!p) return n;
      [o.gx, o.gy] = p;
      S.inv.push(o);
    }
    const a = Math.min(n, 100 - o.q);
    o.q += a;
    n -= a;
  }
  return 0;
}
const where = (i) => Object.keys(S.eq).find((k) => S.eq[k] === i),
  slotOf = (i) =>
    i.s != 'anel'
      ? i.s
      : !S.eq.anel1
        ? 'anel1'
        : !S.eq.anel2
          ? 'anel2'
          : val(S.eq.anel1) <= val(S.eq.anel2)
            ? 'anel1'
            : 'anel2';
const store = (i) => {
  const p = fit(i);
  if (!p) return false;
  [i.gx, i.gy] = p;
  S.inv.push(i);
  return true;
};
const canEq = (i) => S.str >= reqS(i) && S.agi >= reqA(i);
function equip(i, to) {
  if (!canEq(i)) {
    log('Falta força ou agilidade para ' + nm(i), '#ff9a8d');
    return;
  }
  const sl = to || slotOf(i),
    o = S.eq[sl],
    k = S.inv.indexOf(i);
  S.inv.splice(k, 1);
  if (o && !store(o)) {
    S.inv.push(i);
    return log('Sem espaço para trocar.', '#ff9a8d');
  }
  S.eq[sl] = i;
  somItem(i) || snd(500, 0.12, 'triangle', 0.08, 900);
  upd();
}
function drop(x, z, d) {
  const a = R() * 6.28,
    r = 0.4 + R() * 1.1;
  d.x = x + Math.cos(a) * r;
  d.z = z + Math.sin(a) * r;
  if (blk(d.x, d.z)) {
    d.x = x;
    d.z = z;
  }
  d.t = 0;
  const c =
    d.frag !== undefined
      ? CAMP[d.frag].frag[1]
      : d.gold
        ? '#ffd76b'
        : d.gem
          ? GEM[d.gem].c
          : d.it.u
            ? UNIC
            : d.it.rel
              ? '#7dffb0'
              : d.it.luck || d.it.l
                ? '#9fd6ff'
                : '#f7ead9';
  d.m = modeloChao(d, c);
  d.m.position.set(d.x, 0, d.z);
  sc.add(d.m);
  d.e = document.createElement('button');
  d.e.className = 'dr';
  d.e.style.color = c;
  d.e.textContent =
    d.frag !== undefined
      ? CAMP[d.frag].frag[0]
      : d.gold
        ? fmt(d.gold) + ' moedas'
        : d.gem
          ? GEM[d.gem].n
          : nm(d.it) + (d.it.q > 1 ? ' ×' + d.it.q : '') + (d.it.luck ? ' + sorte' : '');
  d.e.onpointerdown = (e) => {
    e.stopPropagation();
    clr();
    P.pick = d;
    ui();
  };
  d.e.d = d;
  $('lb').append(d.e);
  drops.push(d);
  if (d.gem || d.frag !== undefined) plim();
  else if (d.it && d.it.rel) toca('raro') || chord([900, 1300]);
}
const rmDrop = (d) => {
  sc.remove(d.m);
  d.e.remove();
  drops.splice(drops.indexOf(d), 1);
  if (P.pick == d) P.pick = null;
};
function take(d) {
  if (d.frag !== undefined) {
    rmDrop(d);
    return pegaFragmento(d.frag);
  }
  if (d.gold) S.gold += d.gold;
  else if (d.gem) {
    S.gem[d.gem]++;
    log('Pegou ' + GEM[d.gem].n, GEM[d.gem].c);
  } else if (isP(d.it) ? !(d.it.q = addPot(d.it.s, d.it.t, d.it.q)) : store(d.it))
    log('Pegou ' + nm(d.it), d.it.rel ? '#7dffb0' : 0);
  else {
    log('Mochila cheia.', '#ff9a8d');
    P.pick = null;
    d.full = 6;
    return;
  }
  toca(d.gold ? 'moeda' : d.gem ? 'brilha' : 'pega') || snd(700, 0.08, 'triangle', 0.06, 1100);
  rmDrop(d);
  if (d.it && !isP(d.it)) sugere(d.it);
  guiaFeito('pega');
  upd();
}
/* top: sempre o melhor material (chefe da caverna). q: recompensa de missão, sempre do melhor material. O refino vai de +0 a +6: no monstro pela tabela REFMOB, na missão pela REFMIS, mais generosa */
function rndItem(l, rel, q, top) {
  let ref = 0;
  for (let r = R(), L = q ? REFMIS : REFMOB; ref < 6 && (r -= L[ref]) >= 0;) ref++;
  const grau = (L) => {
    let t = 0;
    L.forEach((m, i) => l >= m.lv - 4 && (t = i));
    return !q && !top && t && R() < 0.45 ? t - 1 : t;
  };
  if (!top && R() < 0.12)
    return mk(R() < 0.6 ? 'anel' : 'colar', grau(TARMA), ref, {
      luck: R() < 0.2,
      rel: rel ? sorteiaRel() : null,
    });
  const s = ['arma', 'escudo', ...PECAS][ri(0, 6)];
  return mk(s, grau(mats(s)), ref, {
    luck: R() < 0.2,
    o: R() < 0.18 ? ri(1, 2) : 0,
    rel: rel ? sorteiaRel() : null,
    ...(s == 'arma' && { w: sorteiaEstilo() }),
  });
}
const sorteiaRel = (menos) => {
  const L = Object.keys(RELS).filter((k) => k != menos);
  return L[ri(0, L.length - 1)];
};
/* item único do bicho de posição m em MOB, ou null */
const fazUnico = (k) => {
  const { s, t, w } = UNICO[k];
  return mk(s, t, ri(0, 3), { u: k, rel: sorteiaRel(), luck: R() < 0.2, ...(w && { w }) });
};
