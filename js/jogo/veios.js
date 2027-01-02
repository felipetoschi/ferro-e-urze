/* veios de minério da caverna: basta ficar parado ao lado. S.ve guarda a hora em que cada um volta */
const veioPronto = (i) => !(S.ve[i] > Date.now());
function arrumaVeios() {
  VEIOS.forEach((v, i) => (v.p.visible = veioPronto(i)));
}
let tVeio = 0,
  avisoVeio = false;
function minera(dt) {
  if (!naCav(S.x)) return;
  if ((tVeio -= dt) < 0) {
    tVeio = 1;
    arrumaVeios();
  }
  const livre = !P.dead && !P.auto && !P.mv && !P.tgt && !P.pick && !(P.ton > 0) && (!P.act || P.act.mina),
    i = livre ? VEIOS.findIndex((v, i) => veioPronto(i) && hy(v.x - S.x, v.z - S.z) < 2.6) : -1;
  if (i < 0 || mobs.some((m) => m.ag && !m.dead && hy(m.x - S.x, m.z - S.z) < 6)) {
    P.mina = 0;
    return;
  }
  const v = VEIOS[i];
  if (!avisoVeio) log('Veio de minério: fique parado ao lado para quebrar.', '#ffd76b');
  avisoVeio = true;
  P.mina += dt;
  P.mont = false;
  P.rot = Math.atan2(v.x - S.x, v.z - S.z);
  if (!P.act) {
    P.act = { k: 0, t: 0, d: 0.55, done: 1, mina: 1 };
    P.gp = 0;
    spark(v.x, 0.9, v.z, 0xffc24a, 6);
    toca('mina', { x: v.x, z: v.z });
  }
  if (P.mina < MINA.seg) return;
  P.mina = 0;
  S.ve = VEIO.map((_, k) => (k == i ? Date.now() + MINA.min * 6e4 : S.ve[k] || 0));
  const n = Math.round(MINA.ped[v.sala] * (0.7 + R() * 0.6));
  S.ped += n;
  float(S.x, 3.2, S.z, `+${n} pedaços`, '#ffd76b');
  log(`O veio deu ${n} pedaços. Junte com a Zefa para fazer joias.`, '#ffd76b');
  if (R() < MINA.joia) drop(S.x, S.z, { gem: 'trsn'[ri(0, 3)] });
  toca('brilha');
  if (missao()?.tipo == 'veio' && !missaoPronta()) avancaMissao();
  arrumaVeios();
}
