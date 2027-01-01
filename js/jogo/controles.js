/* entrada */
let hov = null,
  ptr = null,
  mouse = [0, 0];
const pts = new Map();
let pin = 0;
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
addEventListener('pointerdown', () => {
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  AC.resume && AC.resume();
});
function order(x, y, first) {
  if (P.dead) return;
  man();
  if (first) {
    clr();
    const r = ptr == 'touch' ? 46 : 36;
    if (
      (P.tgt = pickAt(
        x,
        y,
        mobs.filter((m) => m.g.visible),
        r,
      ))
    )
      return;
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
  ptr = e.pointerType;
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  try {
    cv.setPointerCapture(e.pointerId);
  } catch (_) {}
  mouse = [e.clientX, e.clientY];
  if (pts.size == 2) {
    pin = 0;
    return;
  }
  if (e.button == 2) {
    rh = true;
    const m = pickAt(
      ...mouse,
      mobs.filter((m) => m.g.visible),
      36,
    );
    if (m) {
      man();
      clr();
      P.tgt = m;
      P.useSk = S.sk;
    } else cast(S.sk, ...ground(...mouse));
    return;
  }
  hold = 0;
  order(...mouse, true);
};
cv.onpointermove = (e) => {
  mouse = [e.clientX, e.clientY];
  if (pts.has(e.pointerId)) pts.set(e.pointerId, mouse);
  if (pts.size == 2) {
    const [a, b] = [...pts.values()],
      d = hy(a[0] - b[0], a[1] - b[1]);
    if (pin) zoom = cl((zoom * pin) / d, 0.55, 1.4);
    pin = d;
    hold = -1;
  } else atualizaCursor();
};
cv.onpointerup = cv.onpointercancel = (e) => {
  pts.delete(e.pointerId);
  hold = -1;
  rh = false;
};
cv.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    zoom = cl(zoom * (1 + e.deltaY * 0.001), 0.55, 1.4);
  },
  { passive: false },
);
addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) {
    if (e.key == 'Escape') e.target.blur();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = /^Digit[1-4]$/.test(e.code) ? e.code[5] : e.key.toLowerCase();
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
  if (k == 'q') return pot('poh');
  if (k == 'r') return pot('pom');
  if (k == 'tab') e.preventDefault();
  if (e.repeat) return;
  if (k >= '1' && k <= '4') {
    S.sk = +k;
    ui();
    cast(+k, ...(P.tgt ? [P.tgt.x, P.tgt.z] : ground(...mouse)));
  } else if (k == 't') recall();
  else if (k == 'h') montar();
  else if (k == 'm') open('viajar');
  else if (k == 'tab') mapT();
  else if (k == 'p') savePos();
  else if (k == 'x') open('auto');
  else if (k == 'c') open('ficha');
  else if (k == 'v' || k == 'i') open('mochila');
  else if (k == 'z') setAuto();
  else if (k == 'n') $('bM').click();
  else if (k == 'f') telaCheia();
  else if (k == 'escape') {
    if (!$('sv').hidden) $('sv').hidden = true;
    else if (!$('bm').hidden) mapT();
    else if (pan) open(pan);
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
});
$('bC').onclick = () => open('ficha');
$('bV').onclick = () => open('mochila');
$('bZ').onclick = setAuto;
$('bG').onclick = grab;
$('bH').onclick = montar;
$('bX').onclick = () => open('auto');
$('bT').onclick = () => open('viajar');
$('bN').onclick = mapT;
$('mm').onclick = mapT;
$('bmx').onclick = mapT;
$('bM').onclick = () => {
  S.mute = !S.mute;
  ui();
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
