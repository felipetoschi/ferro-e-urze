/* ===== som ===== */
let AC = null,
  saida = null;
/* sons avulsos e música passam por um volume geral e um limitador, para nada estourar */
function ligaSom() {
  if (!AC) {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    const lim = AC.createDynamicsCompressor();
    saida = AC.createGain();
    saida.gain.value = 0.9;
    saida.connect(lim).connect(AC.destination);
    carregaSons();
  }
  if (!document.hidden && AC.state != 'running') AC.resume?.();
}
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, ligaSom);
document.addEventListener('visibilitychange', () => AC && (document.hidden ? AC.suspend() : AC.resume()));
/* gravações: o arquivo grande só é baixado depois do primeiro toque; até lá, e se ele falhar, toca o som feito em código */
const BUF = {};
function carregaSons() {
  const e = document.createElement('script');
  e.src = 'sons/pacote.js';
  e.onload = () => {
    for (const k in PACOTE) {
      const b = Uint8Array.from(atob(PACOTE[k]), (c) => c.charCodeAt(0)).buffer;
      delete PACOTE[k];
      /* a forma com funções existe em todo navegador */
      AC.decodeAudioData(
        b,
        (x) => (BUF[k] = x),
        () => {},
      );
    }
  };
  document.head.append(e);
}
const snd = (f, d = 0.1, t = 'square', g = 0.05, f2 = f * 0.5) => {
  if (S.mute || !AC || fast || document.hidden) return;
  const o = AC.createOscillator(),
    a = AC.createGain(),
    n = AC.currentTime;
  o.type = t;
  o.frequency.setValueAtTime(f, n);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), n + d);
  a.gain.setValueAtTime(g, n);
  a.gain.exponentialRampToValueAtTime(0.0001, n + d);
  o.connect(a).connect(saida);
  o.start();
  o.stop(n + d);
};
const chord = (fs, t = 'triangle') => fs.forEach((f, i) => setTimeout(() => snd(f, 0.3, t, 0.07, f), i * 90));
let vozes = 0;
const ULT = {},
  MAXVOZ = 16;
/* toca um som de SOM. o: x e z do lugar (longe fica baixo e vai para um lado), v volume, r velocidade.
   Devolve false se a gravação não está pronta: quem chama toca o som feito em código */
function toca(n, { x, z, v = 1, r = 1 } = {}) {
  if (S.mute || !AC || fast || document.hidden) return true;
  const L = [].concat(SOM[n] || []);
  if (!L.length || !L.every((s) => s.f.some((f) => BUF[f]))) return false;
  const t = AC.currentTime;
  if (t - (ULT[n]?.t ?? -1) < 0.05) return true;
  let lado = 0;
  if (x !== undefined) {
    const a = x - S.x,
      b = z - S.z;
    v *= Math.max(0, 1 - hy(a, b) / 24);
    lado = cl((a - b) / 26, -0.8, 0.8);
  }
  if (v < 0.03) return true;
  const u = (ULT[n] = { t, i: ULT[n]?.i || [] });
  L.forEach((s, k) => {
    if (vozes >= MAXVOZ) return;
    const P0 = s.f.filter((f) => BUF[f]),
      P1 = P0.length > 1 ? P0.filter((f) => f != u.i[k]) : P0,
      f = (u.i[k] = P1[ri(0, P1.length - 1)]),
      o = AC.createBufferSource(),
      g = AC.createGain();
    o.buffer = BUF[f];
    o.playbackRate.value = (s.r || 1) * r * (0.94 + R() * 0.12);
    g.gain.value = s.v * v * (0.85 + R() * 0.3);
    let fim = o.connect(g);
    if (lado && AC.createStereoPanner) {
      const p = AC.createStereoPanner();
      p.pan.value = lado;
      fim = fim.connect(p);
    }
    fim.connect(saida);
    vozes++;
    o.onended = () => {
      vozes--;
      fim.disconnect();
    };
    o.start(t + (s.d || 0));
  });
  return true;
}
/* joia caindo: sininho agudo, duas notas que ficam soando */
const plim = () => {
  toca('joia');
  snd(2093, 0.5, 'sine', 0.1, 2093);
  setTimeout(() => {
    snd(3136, 0.9, 'sine', 0.09, 3136);
    snd(6272, 0.35, 'sine', 0.03, 6272);
  }, 70);
};
/* som de vestir ou guardar, conforme o item */
const somItem = (i) =>
  toca(
    i.s == 'arma'
      ? 'lamina'
      : isP(i) || acc(i) || i.s == 'manto'
        ? 'pano'
        : i.s == 'escudo' || mat(i).me
          ? 'metal'
          : mat(i).n == 'Couro'
            ? 'couro'
            : 'pano',
  );
const voz = (m, o = {}) => toca('b' + m.t.k, { x: m.x, z: m.z, r: m.t.gd == 2 || m.t.boss ? 0.9 : 1, ...o });
/* sons que nascem do movimento: passos, bichos e ambiente. Chamada a cada quadro */
let passo = 0,
  tAmb = 4,
  tUivo = 30,
  tFogo = 0;
function sonsMundo(dt) {
  if (!AC || S.mute) return;
  const cav = naCav(S.x),
    vila = !cav && inTown(S.x, S.z);
  if (P.mv && !P.dead) {
    passo += veloc() * dt;
    if (passo > (P.mont ? 2.3 : D.run ? 2.2 : 1.7)) {
      passo = 0;
      toca(P.mont ? 'casco' : !cav && brY(S.x, S.z) > 0.05 ? 'madeira' : vila || cav ? 'pedra' : 'grama');
    }
  } else passo = 1;
  for (const m of mobs) {
    const perto = !m.dead && hy(m.x - S.x, m.z - S.z) < 20;
    if (perto) {
      if (m.ag && !m.sag) voz(m);
      else if (m.sw > (m.ssw || 0) && R() < 0.4) voz(m, { v: 0.7 });
      else if (!m.ag && R() < dt * 0.012) voz(m, { v: 0.4 });
    }
    m.sag = m.ag;
    m.ssw = m.sw;
  }
  if ((tAmb -= dt) < 0) {
    tAmb = cav ? 4 + R() * 6 : 7 + R() * 10;
    const a = R() * 6.28;
    if (!naSer(S.x)) toca(cav ? 'gota' : 'passaro', { x: S.x + Math.cos(a) * 8, z: S.z + Math.sin(a) * 8 });
  }
  if (!cav && !vila && (tUivo -= dt) < 0) {
    tUivo = 50 + R() * 70;
    toca('uivo');
  }
  if (vila && (tFogo -= dt) < 0) {
    tFogo = 3.1;
    toca('fogo', { x: 0, z: 0 });
  }
}
