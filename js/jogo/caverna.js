/* portas da caverna e da serra: pisar nelas passa para o outro lado. ca lado da floresta, la o outro lado */
function portas() {
  if (P.dead) return;
  const l = lado(S.x),
    o = desl(S.x),
    perto = ([x, z]) => hy(S.x - o - x, S.z - z) <= 1.6,
    i = l ? (perto(PORTAS[l].la.p) ? l : 0) : [1, 2].find((i) => perto(PORTAS[i].ca.p));
  if (!i) {
    P.porta = false;
    return;
  }
  const d = PORTAS[i];
  if (!l && S.lvl < CAVN) {
    if (!P.porta) log(`${d.n} é perigosa demais. Volte no nível ${CAVN}.`, '#ff9a8d');
    P.porta = true;
    return;
  }
  const para = l ? d.ca : d.la;
  S.x = para.s[0] + (l ? 0 : d.x);
  S.z = para.s[1];
  P.act = null;
  clr();
  toca('portal') || snd(90, 0.7, 'sine', 0.12, 50);
  if (l) return;
  big(d.t);
  log(d.d, '#ffb35a');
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
  const i = trecho(S.z, S.x),
    m = verme(),
    t = Math.ceil(m.dead);
  return (
    'Caverna: ' +
    TRECHO[i][0] +
    ((i == 2 || i == 3) && t > 0
      ? `. O Verme volta em ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
      : '')
  );
};
const textoSerra = () => 'Serra: ' + ALTURA[trechoSer(S.z)][0];
