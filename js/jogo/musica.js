/* música de fundo: gravações baixadas uma por vez, só quando vão tocar */
const lugarMus = () =>
  naCav(S.x) ? 'caverna' : naSer(S.x) ? 'serra' : inTown(S.x, S.z) ? 'vila' : 'floresta';
/* MU: música atual {nome, onde, g volume, o gravação tocando, fim já acabou}. Enquanto baixa, o é null */
let MU = null,
  volM = null,
  ultMus = '',
  pausaM = 1.5,
  trocaM = 0;
function paraMusica(s = 1.5) {
  if (!MU) return;
  const { g, o } = MU,
    t = AC.currentTime;
  MU = null;
  if (!o) return;
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(g.gain.value, t);
  g.gain.linearRampToValueAtTime(0, t + s);
  o.stop(t + s + 0.05);
}
/* o arquivo chama MUSB(nome, texto). A música é guardada a 32 kHz para gastar menos memória */
let chegou = {};
function MUSB(nome, texto) {
  const b = Uint8Array.from(atob(texto), (c) => c.charCodeAt(0)).buffer,
    A = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 1, 32000),
    f = chegou[nome];
  delete chegou[nome];
  A.decodeAudioData(b, f, () => f?.(null));
}
function baixaMusica(nome, pronto) {
  const e = document.createElement('script'),
    falhou = chegou[nome];
  /* já está baixando: só troca quem espera por ela */
  chegou[nome] = pronto;
  if (falhou) return;
  e.src = `sons/musica-${nome}.js`;
  e.onload = () => e.remove();
  e.onerror = () => {
    const f = chegou[nome];
    delete chegou[nome];
    e.remove();
    f?.(null);
  };
  document.head.append(e);
}
/* sem música: espera e tenta outra */
function semMusica(s) {
  MU = null;
  pausaM = s;
}
const volMusica = () => S.vm / 100;
/* chamada a cada quadro */
function musica(dt) {
  if (!AC || AC.state != 'running') return;
  if (!S.mus || !S.vm) return paraMusica(0.4);
  if (!volM) {
    volM = AC.createGain();
    volM.gain.value = volMusica();
    volM.connect(saida);
  }
  if (volM.vm !== S.vm) volM.gain.setTargetAtTime(volMusica(), AC.currentTime, 0.05);
  volM.vm = S.vm;
  const onde = lugarMus();
  if (MU) {
    /* só troca depois de 3 segundos no lugar novo: passar pelo portão não corta a música */
    trocaM = onde == MU.onde ? 0 : trocaM + dt;
    if (trocaM > (onde == 'caverna' || MU.onde == 'caverna' ? 0.3 : 3)) {
      paraMusica();
      pausaM = 1;
    }
    return;
  }
  if ((pausaM -= dt) > 0) return;
  trocaM = 0;
  const op = TRILHA[onde],
    L = op.length > 1 ? op.filter((n) => n != ultMus) : op,
    nome = (ultMus = L[ri(0, L.length - 1)]),
    eu = (MU = { nome, onde, g: null, o: null });
  baixaMusica(nome, (b) => {
    /* o jogador já saiu do lugar ou desligou enquanto baixava */
    if (MU != eu) return;
    if (!b) return semMusica(20);
    const g = AC.createGain(),
      o = AC.createBufferSource(),
      t = AC.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 1.5);
    o.buffer = b;
    o.connect(g).connect(volM);
    o.onended = () => {
      g.disconnect();
      if (MU == eu) semMusica(PAUSAM[onde] * (1 + R()));
    };
    o.start();
    eu.g = g;
    eu.o = o;
  });
}
