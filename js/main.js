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
      au: { ...b.au, ...o.au, pg: pegaSave(o.au) },
      ...musSave(o),
    };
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
  setQ(S.q === undefined ? (matchMedia('(pointer:coarse)').matches ? 1 : 2) : S.q);
  for (const [t, x, z] of SPOT) spawn(t, x, z);
  spawn(8, ...MAMUTE);
  for (const [t, x, z, l] of SPOTC) spawn(t, x + CAVX, z, l);
  for (const [t, x, z, l] of SPOTS) spawn(t, x + SERX, z, l);
  spawn(ALCE.m, ALCE.x + SERX, ALCE.z);
  spawn(VERME.m, VERME.x + CAVX, VERME.z);
  arrumaVerme();
  arrumaVeios();
  relevo();
  aplicaToque();
  calc();
  S.hp = Math.max(1, S.hp);
  upd();
  $('load').remove();
  if (nw) {
    log(
      'Botão esquerdo: andar, selecionar e pegar. Botão direito: atacar. Também dá para andar com WASD e usar as habilidades com 1 a 6.',
    );
    log(
      'As aranhas ficam em volta da vila. Quanto mais longe, mais fortes os animais. Lobos, onças, leões e ursos atacam primeiro.',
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
  let hl = 0;
  const bg = () => {
    if (!document.hidden) {
      hl = 0;
      fast = false;
      return;
    }
    const n = performance.now();
    if (!hl) {
      hl = n;
      return;
    }
    let t = Math.min(120, (n - hl) / 1000);
    hl = n;
    if (!P.auto) return;
    fast = true;
    for (; t > 0; t -= 0.05) {
      tm += 0.05;
      step(0.05);
      for (let i = fx.length; i--;) {
        const f = fx[i];
        f.t += 0.05;
        if (f.t >= f.life) {
          if (f.sh) hitP(f.sh);
          sc.remove(f.m);
          f.sh || f.m.material.dispose();
          fx.splice(i, 1);
        }
      }
    }
    fast = false;
    ui();
  };
  try {
    const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),500)'])));
    w.onmessage = bg;
    w.onerror = () => setInterval(bg, 1000);
  } catch (_) {
    setInterval(bg, 1000);
  }
}
window.__g = {
  invade,
  savePos,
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
  setAuto,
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
