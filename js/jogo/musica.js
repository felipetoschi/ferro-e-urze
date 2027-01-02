/* música de fundo: toca as partituras de MUSICAS com instrumentos feitos em código */
const VOLMUS = 0.5;
const midi = (n) => {
  const [, l, a, o] = /^([A-G])([#b]?)(\d)$/.exec(n);
  return 12 * (+o + 1) + 'C D EF G A B'.indexOf(l) + (a == '#' ? 1 : a == 'b' ? -1 : 0);
};
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
/* notas do acorde a partir da oitava grave: fundamental, terça e quinta */
const acorde = (n) => {
  const [, l, me] = /^([A-G][#b]?)(m?)$/.exec(n),
    f = midi(l + 2);
  return [f, f + (me ? 3 : 4), f + 7];
};
/* partitura → lista de notas [tempo em segundos, instrumento, nota, duração, força] */
function partitura(M) {
  const t1 = 60 / M.bpm,
    L = [];
  let t = 0;
  const p = (b, i, n, d, v) => L.push([t + b * t1, i, n, d * t1, v]);
  M.forma.forEach(([k, ins], ordem) => {
    const { ac, mel } = M.partes[k],
      A = ac.split(' ');
    A.forEach((nome, c) => {
      const [f, te, qu] = acorde(nome),
        b = c * M.c;
      if (M.base == 'valsa') {
        p(b, 'baixo', f, 2.6, 0.7);
        for (const q of [1, 2]) for (const n of [te, qu, f + 12]) p(b + q, 'alaude', n + 12, 1, 0.24);
      } else if (M.base == 'arpejo' || M.base == 'seis') {
        p(b, 'baixo', f, M.c * 0.9, 0.7);
        const S0 = M.base == 'seis' ? [0, 2, 3, 4, 3, 2] : [0, 2, 3, 4, 5, 4, 3, 2],
          N = [f, te, qu, f + 12, te + 12, qu + 12];
        S0.forEach((i, q) => p(b + (q * M.c) / S0.length, 'alaude', N[i] + 12, 1.6, q ? 0.26 : 0.36));
        if (ordem > 1) for (const n of [te, qu, f + 12]) p(b, 'corda', n + 12, M.c, 0.1);
      } else if (M.base == 'lento') {
        p(b, 'baixo', f, 3.8, 0.6);
        for (const n of [f, qu, te + 12]) p(b, 'corda', n + 12, M.c * 1.05, 0.15);
        [f + 12, qu + 12, te + 24].forEach((n, q) => p(b + 1 + q, 'alaude', n, 2, 0.26));
      } else {
        for (let q = 0; q < 8; q++) p(b + q / 2, 'baixo', q % 4 == 3 ? qu : f, 0.45, q % 2 ? 0.45 : 0.75);
        for (const q of [0, 1.5, 2]) p(b + q, 'tambor', 0, 0.3, q ? 0.6 : 0.9);
        for (const q of [1, 3]) p(b + q, 'aro', 0, 0.1, 0.5);
        if (c == A.length - 1) for (const q of [3, 3.25, 3.5, 3.75]) p(b + q, 'tambor', 5, 0.2, 0.6);
        for (const n of [f, qu, f + 12]) p(b, 'corda', n + 12, M.c, 0.1);
      }
    });
    if (ins) {
      let b = 0;
      for (const x of mel.split(' ')) {
        const [n, d] = x.split(':');
        if (n != '-') p(b, ins, midi(n), +d, b % M.c ? 0.5 : 0.6);
        b += +d;
      }
    }
    t += A.length * M.c * t1;
  });
  L.sort((a, b) => a[0] - b[0]);
  return { L, dur: t };
}
/* corda dedilhada: um ruído curto que ecoa nele mesmo e vai perdendo o brilho. Calculada uma vez por nota */
const CORDAS = {};
function dedilhada(A, n) {
  if (CORDAS[n]) return CORDAS[n];
  const sr = A.sampleRate,
    N = Math.round(sr / hz(n)),
    b = A.createBuffer(1, Math.round(sr * 1.9), sr),
    x = b.getChannelData(0);
  let a = 0;
  for (let i = 0; i < N; i++) x[i] = a = a * 0.45 + (R() * 2 - 1) * 0.55;
  const k = 0.9985 - Math.max(0, n - 50) * 0.00004;
  for (let i = N; i < x.length; i++) x[i] = (x[i - N] * 0.5 + x[i - N + 1] * 0.5) * k;
  for (let i = 0, f = sr * 0.2; i < f; i++) x[x.length - 1 - i] *= i / f;
  /* o período é um número inteiro de amostras: a velocidade v corrige a afinação */
  return (CORDAS[n] = { b, v: (hz(n) * (N - 0.5)) / sr });
}
let RUIDO = null;
function ruido(A) {
  if (RUIDO) return RUIDO;
  RUIDO = A.createBuffer(1, A.sampleRate, A.sampleRate);
  const x = RUIDO.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = R() * 2 - 1;
  return RUIDO;
}
/* toca uma nota no instante t */
function nota(A, fim, t, ins, n, d, v) {
  const g = A.createGain(),
    osc = (tipo, f, des = 0) => {
      const o = A.createOscillator();
      o.type = tipo;
      o.frequency.value = f;
      o.detune.value = des;
      o.start(t);
      return o;
    },
    filtro = (tipo, f, q = 0.7) => {
      const k = A.createBiquadFilter();
      k.type = tipo;
      k.frequency.value = f;
      k.Q.value = q;
      return k;
    },
    sobe = (a, s, sus) => {
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + a);
      g.gain.setTargetAtTime(v * sus, t + a, 0.15);
      g.gain.setTargetAtTime(0.0001, Math.max(t + a, t + d - s * 0.4), s * 0.35);
      return t + d + s * 1.6;
    };
  g.connect(fim);
  if (ins == 'alaude' || ins == 'baixo') {
    const o = A.createBufferSource();
    const c = dedilhada(A, n);
    o.buffer = c.b;
    o.playbackRate.value = c.v;
    g.gain.setValueAtTime(v * (ins == 'baixo' ? 1.1 : 1), t);
    g.gain.setTargetAtTime(0.0001, t + d, 0.25);
    o.connect(filtro('lowpass', ins == 'baixo' ? 700 : 3200)).connect(g);
    o.start(t);
    o.stop(t + Math.min(1.9, d + 1.2));
  } else if (ins == 'flauta') {
    const fimN = sobe(0.07, 0.16, 0.75),
      vib = osc('sine', 5.1),
      vg = A.createGain();
    vg.gain.setValueAtTime(0, t);
    vg.gain.linearRampToValueAtTime(9, t + Math.min(0.6, d));
    vib.connect(vg);
    const os = [osc('sine', hz(n)), osc('triangle', hz(n), 3)];
    for (const [i, o] of os.entries()) {
      vg.connect(o.detune);
      const k = A.createGain();
      k.gain.value = i ? 0.22 : 0.42;
      o.connect(k).connect(g);
      o.stop(fimN);
    }
    vib.stop(fimN);
    const s = A.createBufferSource(),
      sg = A.createGain();
    s.buffer = ruido(A);
    s.loop = true;
    sg.gain.value = 0.035;
    s.connect(filtro('bandpass', hz(n) * 2, 2))
      .connect(sg)
      .connect(g);
    s.start(t, R() * 0.5);
    s.stop(fimN);
  } else if (ins == 'corda' || ins == 'rabeca') {
    const r = ins == 'rabeca',
      fimN = r ? sobe(0.05, 0.1, 0.8) : sobe(0.5, 0.7, 0.9),
      k = filtro('lowpass', r ? 1900 : 900),
      kg = A.createGain();
    kg.gain.value = r ? 0.2 : 0.5;
    k.connect(kg).connect(g);
    for (const des of [-6, 6]) {
      const o = osc('sawtooth', hz(n), des);
      o.connect(k);
      o.stop(fimN);
    }
  } else if (ins == 'tambor') {
    const o = osc('sine', 120 + n * 8);
    o.frequency.setValueAtTime(130 + n * 10, t);
    o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
    g.gain.setValueAtTime(v * 0.9, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g);
    o.stop(t + 0.34);
  } else {
    const s = A.createBufferSource();
    s.buffer = ruido(A);
    g.gain.setValueAtTime(v * 0.35, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    s.connect(filtro('bandpass', 1900, 1)).connect(g);
    s.start(t, R() * 0.8);
    s.stop(t + 0.1);
  }
}
/* saída da música: direto e um pouco de eco de salão */
function salao(A, fim, vol) {
  const e = A.createGain(),
    s = A.createGain(),
    c = A.createConvolver(),
    b = A.createBuffer(2, Math.round(A.sampleRate * (LEVE ? 0.7 : 1.6)), A.sampleRate);
  for (const k of [0, 1]) {
    const x = b.getChannelData(k);
    for (let i = 0; i < x.length; i++) x[i] = (R() * 2 - 1) * (1 - i / x.length) ** 3;
  }
  c.buffer = b;
  s.gain.value = 0.22;
  e.gain.value = vol;
  e.connect(fim);
  e.connect(c).connect(s).connect(fim);
  return e;
}
const lugarMus = () => (naCav(S.x) ? 'caverna' : inTown(S.x, S.z) ? 'vila' : 'floresta');
/* MU: música tocando {nome, L, dur, i próxima nota, t0 início, g volume, onde} */
let MU = null,
  salaM = null,
  ultMus = '',
  pausaM = 1.5,
  trocaM = 0;
function paraMusica(s = 1.5) {
  if (!MU) return;
  const { g } = MU,
    t = AC.currentTime;
  g.gain.cancelScheduledValues(t);
  g.gain.setTargetAtTime(0.0001, t, s / 3);
  setTimeout(() => g.disconnect(), s * 1000 + 800);
  MU = null;
}
/* chamada a cada quadro. Agenda as notas meio segundo antes, para o ritmo não depender do jogo */
function musica(dt) {
  if (!AC || AC.state != 'running') return;
  if (S.mute || !S.mus) return paraMusica(0.5);
  const onde = lugarMus();
  if (MU) {
    /* só troca depois de 3 segundos no lugar novo: passar pelo portão não corta a música */
    trocaM = onde == MU.onde ? 0 : trocaM + dt;
    if (trocaM > (onde == 'caverna' || MU.onde == 'caverna' ? 0.3 : 3)) {
      paraMusica();
      pausaM = 1;
      return;
    }
    const t = AC.currentTime;
    for (; MU.i < MU.L.length && MU.t0 + MU.L[MU.i][0] < t + 0.5; MU.i++) {
      const [q, ...r] = MU.L[MU.i];
      /* nota atrasada demais, depois de uma travada, é pulada */
      if (MU.t0 + q > t - 0.05) nota(AC, MU.g, Math.max(t, MU.t0 + q), ...r);
    }
    if (t > MU.t0 + MU.dur + 2) {
      paraMusica(0.5);
      pausaM = onde == 'caverna' ? 2 : 6 + R() * 6;
    }
    return;
  }
  if ((pausaM -= dt) > 0) return;
  trocaM = 0;
  const op = TRILHA[onde],
    L = op.length > 1 ? op.filter((n) => n != ultMus) : op;
  ultMus = L[ri(0, L.length - 1)];
  salaM = salaM || salao(AC, saida, VOLMUS);
  const g = AC.createGain();
  g.connect(salaM);
  MU = { nome: ultMus, ...partitura(MUSICAS[ultMus]), i: 0, t0: AC.currentTime + 0.15, g, onde };
}
