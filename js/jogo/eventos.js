/* missões especiais do Bento: caixas perdidas, horda na estrada e o que elas põem no mapa */

/* ===== caixas perdidas: S.ms.p lugares que faltam ===== */
const CAIXAS = Array.from({ length: 3 }, () => {
  const g = new T.Group();
  add(g, 'b', woodM, 0, 0.42, 0, 1, 0.8, 0.8);
  for (const x of [-0.38, 0.38]) add(g, 'b', ironM, x, 0.43, 0, 0.09, 0.84, 0.86);
  add(g, 'b', goldM, 0, 0.5, 0.42, 0.18, 0.2, 0.06);
  bake(g);
  const a = new T.Mesh(
    haloG,
    new T.MeshBasicMaterial({
      map: glowT,
      color: C(0xffd76b),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  a.scale.setScalar(4);
  a.position.y = 0.08;
  g.add(a);
  g.visible = false;
  sc.add(g);
  return g;
});
/* lugares perto de bichos que o jogador já enfrenta, todos com caminho até a vila */
function sorteiaCaixas(n) {
  const L = SPOT.filter((s) => MOB[s[0]].l <= Math.max(5, S.lvl + 2)),
    r = [];
  for (let i = 0; i < 400 && r.length < n; i++) {
    const s = L[ri(0, L.length - 1)],
      x = Math.round(s[1] + (R() - 0.5) * 12),
      z = Math.round(s[2] + (R() - 0.5) * 12);
    /* nada entre ela e a câmera, para a árvore não esconder */
    if ([1, 2, 3, 4, 5, 6].some((k) => [-2, -1, 0, 1, 2].some((l) => blk(x + k + l, z + k - l)))) continue;
    if (blk(x, z) || inTown(x, z) || rvD(x, z) < 7 || r.some((c) => hy(c[0] - x, c[1] - z) < 20)) continue;
    if (path(0, 6, x, z).length) r.push([x, z]);
  }
  return r;
}
const caixaPerto = () =>
  [...(S.ms.p || [])].sort((a, b) => hy(a[0] - S.x, a[1] - S.z) - hy(b[0] - S.x, b[1] - S.z))[0];
function caixas(q) {
  const falta = q?.tipo == 'caixa' && !missaoPronta() ? q.q - S.ms.n : 0;
  if (falta && (S.ms.p || []).length != falta) S.ms.p = sorteiaCaixas(falta);
  CAIXAS.forEach((g, i) => {
    const c = falta ? S.ms.p[i] : null;
    g.visible = !!c && !desl(S.x);
    if (c) g.position.set(c[0], brY(c[0], c[1]), c[1]);
  });
  if (!falta || P.dead) return;
  const i = S.ms.p.findIndex((c) => hy(c[0] - S.x, c[1] - S.z) < 1.9);
  if (i < 0) return;
  const [[x, z]] = S.ms.p.splice(i, 1);
  drop(x, z, { gold: Math.floor((20 + S.lvl * 12) * D.gold) });
  spark(x, 0.8, z, 0xffd76b, 12);
  toca('bau') || snd(500, 0.15, 'triangle', 0.08, 900);
  avancaMissao();
  if (S.ms.p.length) log(`Achou uma caixa. A próxima está em ${onde(...caixaPerto())}.`, '#ffd76b');
}

/* ===== horda: P.onda = { w onda atual, L bichos } ===== */
function soltaOnda() {
  const o = P.onda,
    n = HORDA.ondas[o.w],
    nv = cl(S.lvl - 1, 5, 45),
    tipos = MOB.map((m, i) => [m, i])

      .filter(([m]) => !m.boss && !m.gd && !m.cav && !m.ser && m.l <= Math.max(5, S.lvl))
      .sort((a, b) => a[0].l - b[0].l)
      .slice(-4);
  o.L = [];
  for (let k = 0; k < n; k++) {
    const m = spawn(tipos[ri(0, tipos.length - 1)][1], ...HORDA.p, nv),
      a = (k / n) * 6.28 + R();
    /* o último grupo tem um Alfa */
    revive(m, o.w == HORDA.ondas.length - 1 && !k);
    for (let r = 11; r > 2; r--) {
      const x = HORDA.p[0] + Math.sin(a) * r,
        z = HORDA.p[1] + Math.cos(a) * r;
      if (blk(x, z)) continue;
      [m.x, m.z] = [x, z];
      break;
    }
    m.t = { ...m.t, ag: 1 };
    m.onda = m.ag = m.ch = m.agA = true;
    o.L.push(m);
  }
  big(`Horda: onda ${o.w + 1} de ${HORDA.ondas.length}`);
  toca('invasao') || chord([300, 300, 450, 600]);
}
function fimOnda() {
  for (const m of P.onda.L) m.gone = 1;
  P.onda = null;
}
function horda(q) {
  const ativa = q?.tipo == 'onda' && !missaoPronta(),
    d = hy(S.x - HORDA.p[0], S.z - HORDA.p[1]);
  if (!P.onda) {
    if (!ativa || P.dead || d > 4) P.ondaF = false;
    /* depois de falhar, precisa sair e voltar ao ponto */
    if (ativa && !P.dead && d < 4 && !P.ondaF) {
      P.onda = { w: 0, L: [] };
      soltaOnda();
    }
    return;
  }
  if (!ativa || P.dead || d > HORDA.sai) {
    fimOnda();
    P.ondaF = true;
    if (ativa) log(`A horda venceu desta vez. Volte a ${onde(...HORDA.p)} para tentar de novo.`, '#ff9a8d');
    return;
  }
  if (P.onda.L.some((m) => !m.dead)) return;
  if (++P.onda.w < HORDA.ondas.length) return soltaOnda();
  P.onda = null;
  avancaMissao();
}
function eventos() {
  const q = missao();
  caixas(q);
  horda(q);
}
