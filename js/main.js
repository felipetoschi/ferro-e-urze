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
/* roda uma parte do quadro; se ela falhar, anota o erro uma vez e o resto do jogo segue */
const ERROS = new Set();
function tenta(f, ...a) {
  try {
    return f(...a);
  } catch (e) {
    if (!ERROS.has(e.message)) console.error('Ferro e Urze:', e);
    ERROS.add(e.message);
  }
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
      ms: msSave(o),
      mf: Array.isArray(o.mf) ? o.mf : [],
      oh: ordemHab(o.oh),
      ...musSave(o),
    };
    /* até a v2.9 havia automático e controles de toque: o que eles guardavam sai do save */
    for (const k of ['au', 'fx', 'an', 'tq', 'gd']) delete S[k];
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
  if (nw) big('Ferro e Urze');
  let l = performance.now(),
    u = 0;
  const loop = (n) => {
    /* o próximo quadro é pedido primeiro: um erro no meio não para o jogo */
    requestAnimationFrame(loop);
    const dt = cl((n - l) / 1000, 0, 0.05);
    l = n;
    /* esquerdo preso em um bicho: acabou um, ataca o próximo. Direito preso: repete a habilidade */
    if (caca && !P.tgt) tenta(ataca);
    if (rh) tenta(usaHab, false);
    if (hold >= 0 && (hold += dt) > 0.22) {
      hold = 0.08;
      tenta(order, ...mouse, false);
    }
    /* impacto trava a imagem por um instante; a esquiva perfeita deixa o tempo lento */
    let v = 1;
    if (P.trava > 0) v = 0.05;
    else if (P.lenta > 0) v = 0.3;
    P.trava -= dt;
    P.lenta -= dt;
    P.treme = Math.max(0, P.treme - dt * 1.6);
    tenta(step, dt * v);
    tenta(draw, dt * v);
    tenta(pintaSeq);
    tenta(sonsMundo, dt);
    tenta(musica, dt);
    if ((u += dt) > 0.1) {
      u = 0;
      tenta(atualizaCursor);
      tenta(ui);
    }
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
