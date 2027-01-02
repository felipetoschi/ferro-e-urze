/* portas da caverna: pisar nelas passa para o outro lado */
function portas() {
  if (P.dead) return;
  const c = naCav(S.x),
    de = c ? SAIDA : BOCA,
    para = c ? BOCA : SAIDA;
  if (hy(S.x - desl(S.x) - de.p[0], S.z - de.p[1]) > 1.6) {
    P.porta = false;
    return;
  }
  if (!c && S.lvl < CAVN) {
    if (!P.porta) log(`A caverna é perigosa demais. Volte no nível ${CAVN}.`, '#ff9a8d');
    P.porta = true;
    return;
  }
  S.x = para.s[0] + (c ? 0 : CAVX);
  S.z = para.s[1];
  P.act = null;
  clr();
  toca('portal') || snd(90, 0.7, 'sine', 0.12, 50);
  if (c) return;
  big('Caverna');
  log('Aqui tudo ataca primeiro. A saída fica onde você entrou.', '#ffb35a');
}

/* chefe: S.cb guarda a hora em que ele volta */
const verme = () => mobs.find((m) => m.t.boss && m.t.cav),
  esperaVerme = () => Math.min((S.cb - Date.now()) / 1000, VERME.min * 60);
function arrumaVerme() {
  const m = verme();
  if (!m) return;
  const t = esperaVerme();
  if (t > 0) {
    m.dead = t;
    m.dt = 99;
    m.g.visible = false;
  } else if (m.dead) revive(m);
}
const textoCaverna = () => {
  const i = trecho(S.z),
    m = verme(),
    t = Math.ceil(m.dead);
  return (
    'Caverna: ' +
    TRECHO[i][0] +
    (i > 1 && t > 0 ? `. O Verme volta em ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}` : '')
  );
};

/* tremor do chefe: o chão avisa onde vai bater e dá tempo de sair */
const ZON = [],
  zonG = new T.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
function zona(x, z, m) {
  const o = new T.Group(),
    mt = (op) => BM({ color: 0xff3018, transparent: true, opacity: op, depthWrite: false, fog: false });
  for (const op of [0.28, 0.5]) o.add(new T.Mesh(zonG, mt(op)));
  o.children[1].position.y = 0.02;
  o.position.set(x, 0.1, z);
  o.scale.setScalar(TREMOR.r);
  sc.add(o);
  ZON.push({ x, z, t: 0, m, o });
}
const tiraZona = (i) => {
  const [q] = ZON.splice(i, 1);
  sc.remove(q.o);
  q.o.children.forEach((c) => c.material.dispose());
};
function tremor(m, dt) {
  m.tr = (m.tr ?? 3) - dt;
  if (m.tr > 0) return;
  m.tr = TREMOR.cada;
  zona(S.x, S.z, m);
  /* ferido, bate em mais dois lugares em volta */
  if (m.hp < m.max / 2) {
    const a = R() * 6.28;
    for (const k of [0, 2.1]) zona(S.x + Math.cos(a + k) * 4.6, S.z + Math.sin(a + k) * 4.6, m);
  }
  toca('ronca') || snd(70, 0.9, 'sawtooth', 0.09, 140);
}
function zonas(dt) {
  for (let i = ZON.length; i--;) {
    const q = ZON[i];
    q.t += dt;
    if (q.m.dead || P.dead) {
      tiraZona(i);
      continue;
    }
    if (q.t < TREMOR.aviso) continue;
    tiraZona(i);
    q.m.sw = GOLPE;
    eff(ringG, q.x, q.z, TREMOR.r * 1.15, 0xff7a3a, 0, 0.5, 0.3);
    for (let k = 0; k < 3; k++) spark(q.x + (R() - 0.5) * 4, 0.3, q.z + (R() - 0.5) * 4, 0xa08a70, 6);
    toca('tremor', { x: q.x, z: q.z }) || snd(60, 0.45, 'sawtooth', 0.12, 25);
    /* poção não resolve: tira parte da vida máxima, sem esquiva nem defesa */
    if (hy(S.x - q.x, S.z - q.z) < TREMOR.r) fere(Math.floor(D.hp * TREMOR.dano));
  }
}
function desenhaZonas() {
  for (const q of ZON) q.o.children[1].scale.setScalar(Math.max(0.01, Math.min(1, q.t / TREMOR.aviso)));
}
