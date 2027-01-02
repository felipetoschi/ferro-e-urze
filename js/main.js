/* salvar */
const KEY = 'ferro-e-urze';
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (_) {}
};
setInterval(save, 5000);
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', save);
const rs = sizeR;
addEventListener('resize', rs);
/* o que um personagem novo recebe */
function kitInicial() {
  addPot('poh', 0, 20);
  S.eq.arma = mk('arma', 0);
  /* tl: já recebeu os pergaminhos dados a saves muito antigos */
  S.tl = 1;
}
function start(d) {
  let o = d && d.v ? d : null;
  if (!o)
    try {
      o = JSON.parse(localStorage.getItem(KEY));
    } catch (_) {}
  migraSave(o);
  const nw = !(o && o.v);
  if (!nw) {
    const b = S;
    S = {
      ...b,
      ...o,
      gem: { ...b.gem, ...o.gem },
      cp: cpSave(o.cp),
      ...musSave(o),
    };
    /* até a v2.9 havia automático e controles de toque: o que eles guardavam sai do save */
    for (const k of ['au', 'fx', 'an', 'tq']) delete S[k];
    if (S.pot) {
      const q = S.pot;
      delete S.pot;
      for (const i of S.inv) uid = Math.max(uid, i.id + 1);
      addPot('poh', 1, q.h);
      addPot('pom', 0, q.m);
    }
  } else {
    kitInicial();
  }
  if (!Array.isArray(S.bau) || S.bau.length < 3) S.bau = [[], [], []];
  for (const i of all()) uid = Math.max(uid, i.id + 1);
  if (!S.tl) {
    S.tl = 1;
    addPot('tel', 0, 3);
  }
  if (blk(S.x, S.z)) {
    S.x = 0;
    S.z = 6;
  }
  setQ(S.q ?? 2);
  for (const [t, x, z, l] of SPOT) spawn(t, x, z, l);
  spawn(8, ...MAMUTE);
  for (const [t, x, z, l] of SPOTC) spawn(t, x + CAVX, z, l);
  for (const [t, x, z, l] of SPOTS) spawn(t, x + SERX, z, l);
  spawn(ALCE.m, ALCE.x + SERX, ALCE.z);
  spawn(VERME.m, VERME.x + CAVX, VERME.z);
  arrumaVerme();
  arrumaVeios();
  relevo();
  calc();
  S.hp = Math.max(1, S.hp);
  upd();
  $('load').remove();
  if (nw) {
    log(
      'Botão esquerdo: andar, selecionar e pegar. Botão direito: atacar. Também dá para andar com WASD e usar as habilidades com 1 a 6.',
    );
    log(
      'O mapa é dividido em territórios. O primeiro são as Teias, em volta da vila. Veja o que fazer em Objetivos (O).',
    );
    log('Junte as primeiras moedas caçando e compre o resto na vila.');
  }
  let l = performance.now(),
    u = 0;
  const loop = (n) => {
    const dt = cl((n - l) / 1000, 0, 0.05);
    l = n;
    /* botão direito preso: acabou um, ataca o próximo */
    if (rh && !P.tgt) ataca();
    if (hold >= 0 && (hold += dt) > 0.22) {
      hold = 0.08;
      order(...mouse, false);
    }
    step(dt);
    draw(dt);
    sonsMundo(dt);
    musica(dt);
    if ((u += dt) > 0.1) {
      u = 0;
      atualizaCursor();
      ui();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
window.__g = {
  invade,
  KD,
  cx,
  setQ,
  get comp() {
    return comp;
  },
  ren,
  drop,
  grab,
  recall,
  P,
  mobs,
  step,
  get S() {
    return S;
  },
  get D() {
    return D;
  },
  upd,
  equip,
  canEq,
  val,
  set fast(v) {
    fast = v;
  },
  cast,
  MOB,
  open,
  addPot,
  count,
  travel,
  order,
  scr,
  drops,
  get tm() {
    return tm;
  },
  set tm(v) {
    tm = v;
  },
  mk,
  store,
  path,
  refine,
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(start) : start(hot?.data);
