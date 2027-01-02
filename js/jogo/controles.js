/* entrada */
let hov = null,
  mouse = [0, 0];
const ray = new T.Raycaster(),
  pl = new T.Plane(up, 0),
  gp = new T.Vector3();
const ground = (x, y) => {
  ray.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, cam);
  return ray.ray.intersectPlane(pl, gp) ? [gp.x, gp.z] : [S.x, S.z];
};
const pickAt = (x, y, ls, r) => {
  let b = null,
    bd = 1e9;
  for (const o of ls) {
    if (o.dead) continue;
    const s = o.t ? o.t.s : 1,
      p = scr(o.x, s * 1.1, o.z),
      d = hy(p[0] - x, p[1] - y);
    if (p[2] && d < r * Math.max(1, s * 0.8) && d < bd) {
      b = o;
      bd = d;
    }
  }
  return b;
};
const cv = $('c');
const bichoEm = (x, y) =>
  pickAt(
    x,
    y,
    mobs.filter((m) => m.g.visible),
    36,
  );
/* botão direito, golpe comum: no bicho sob o mouse, senão no selecionado, senão no mais perto */
function ataca() {
  if (P.dead) return;
  const d = (m) => hy(m.x - S.x, m.z - S.z),
    m =
      bichoEm(...mouse) ||
      P.sel ||
      near(S.x, S.z, 9)
        .filter((m) => !(m.nt > tm))
        .sort((a, b) => d(a) - d(b))[0];
  if (!m) return;
  clr();
  P.tgt = P.sel = m;
}
/* mouse: esquerdo anda, seleciona e pega; direito ataca. Um funciona com o outro apertado */
let bot = 0;
function botoes(e) {
  const novo = e.buttons & ~bot,
    solto = bot & ~e.buttons;
  bot = e.buttons;
  if (solto & 1) hold = -1;
  if (solto & 2) rh = false;
  if (novo & 2) {
    rh = true;
    ataca();
  }
  if (novo & 1) {
    hold = 0;
    order(...mouse, true);
  }
}
/* clique esquerdo; first: acabou de apertar */
function order(x, y, first) {
  if (P.dead) return;
  if (first) {
    clr();
    const m = bichoEm(x, y);
    if (m) {
      P.sel = m;
      hold = -1;
      return;
    }
    if ((P.pick = dropAt(x, y))) return;
    if ((P.npc = pickAt(x, y, NPC, 46))) return;
  }
  if (P.tgt || P.npc || P.pick) return;
  const [a, b] = ground(x, y);
  P.path = path(S.x, S.z, a, b);
  if (first) eff(ringG, a, b, 0.7, 0x8ff0de, 0, 0.35, 0.1);
}
cv.oncontextmenu = (e) => e.preventDefault();
cv.onpointerdown = (e) => {
  try {
    cv.setPointerCapture(e.pointerId);
  } catch (_) {}
  mouse = [e.clientX, e.clientY];
  botoes(e);
};
cv.onpointermove = (e) => {
  mouse = [e.clientX, e.clientY];
  botoes(e);
  atualizaCursor();
};
cv.onpointerup = cv.onpointercancel = () => {
  hold = -1;
  rh = false;
  bot = 0;
};
cv.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    zoom = cl(zoom * (1 + e.deltaY * 0.001), ...ZOOM);
  },
  { passive: false },
);
addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) {
    if (e.key == 'Escape') e.target.blur();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = /^Digit[1-6]$/.test(e.code) ? e.code[5] : e.key.toLowerCase();
  if (k == 'shift') {
    KD.shift = true;
    return;
  }
  if ('wasd'.includes(k) && k.length == 1) {
    KD[k] = true;
    return;
  }
  if (k == ' ') {
    e.preventDefault();
    return grab();
  }
  if (k == 'q' || k == 'r') return usaAtalho(k == 'q' ? 0 : 1);
  if (e.repeat) return;
  if (k >= '1' && k <= '6') {
    const m = P.tgt || P.sel;
    cast(+k, ...(m && hy(m.x - S.x, m.z - S.z) < 12 ? [m.x, m.z] : ground(...mouse)));
  } else if (k == 't') usaAtalho(2);
  else if (k == 'e') rolar();
  else if (k == 'g') usaSugestao();
  else if (k == 'h') montar();
  else if (k == 'm') open('viajar');
  else if (k == 'x') open('ajustes');
  else if (k == 'c') open('ficha');
  else if (k == 'l') open('livro');
  else if (k == 'o') open('objetivos');
  else if (k == 'v' || k == 'i') open('mochila');
  else if (k == 'n') $('bM').click();
  else if (k == 'b') $('bMu').click();
  else if (k == 'f') telaCheia();
  else if (k == 'escape') {
    if (!$('sv').hidden) $('sv').hidden = true;
    else if (pan) open(pan);
    else P.sel = null;
  }
});
addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  KD[k] = false;
  if (k == 'shift' && P.sh) {
    P.sh = false;
    P.tgt = null;
    P.path = [];
  }
});
addEventListener('blur', () => {
  for (const k in KD) KD[k] = false;
  rh = false;
  bot = 0;
  hold = -1;
});
$('bC').onclick = () => open('ficha');
$('bV').onclick = () => open('mochila');
$('bO').onclick = () => open('objetivos');
$('bG').onclick = grab;
$('bH').onclick = montar;
$('bX').onclick = () => open('ajustes');
$('bT').onclick = () => open('viajar');
$('bM').onclick = () => {
  S.mute = !S.mute;
  ui();
  if (pan == 'ajustes') show();
};
$('bMu').onclick = () => {
  S.mus = !S.mus;
  ui();
  if (pan == 'ajustes') show();
};
document.addEventListener('click', (e) => {
  if (e.target.closest('button')) document.activeElement.blur();
});

/* tela cheia */
const emTelaCheia = () => document.fullscreenElement || document.webkitFullscreenElement;
async function telaCheia() {
  const e = document.documentElement;
  try {
    if (emTelaCheia()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else await (e.requestFullscreen || e.webkitRequestFullscreen).call(e, { navigationUI: 'hide' });
  } catch (_) {
    log('O navegador não liberou a tela cheia aqui. No computador, tente F11.', '#ff9a8d');
  }
}
$('bF').onclick = telaCheia;
for (const ev of ['fullscreenchange', 'webkitfullscreenchange'])
  document.addEventListener(ev, () => $('bF').classList.toggle('on', !!emTelaCheia()));
