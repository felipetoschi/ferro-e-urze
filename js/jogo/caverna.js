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
