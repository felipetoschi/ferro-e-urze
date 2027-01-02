/* controles de toque: analógico à esquerda e botões de ação à direita */
const BT_TOQUE = [
  {
    c: 'atk',
    s: '<path d="M31 4l5 0 0 5-19 19-6-6z" fill="#dfe8ee"/><path d="M8 19l13 13-3 3L5 22z" fill="#e0b13a"/><path d="M10 27l4 4-7 6-4-4z" fill="#8a5a34"/>',
    n: 'Atacar',
  },
  ...ORDSK.map((i) => ({ c: 'h' + i, k: i, s: SI[i], n: SK[i].n })),
  { c: 'rol', s: SROL, n: 'Esquivar' },
  { c: 'vid', sl: 0, s: '', n: 'Atalho Q' },
  { c: 'man', sl: 1, s: '', n: 'Atalho R' },
  {
    c: 'peg',
    s: '<path d="M10 34V20L5 13q2-3 5 0l3 4V6q3-3 5 0v9-11q3-3 5 0v11-9q3-3 5 0v11l3-4q3-2 4 1l-5 12v8z" fill="#f0bd92"/>',
    n: 'Pegar item',
  },
  { c: 'vol', sl: 2, s: '', n: 'Atalho T' },
];
$('ta').innerHTML = BT_TOQUE.map(
  (b) =>
    `<button class="${b.c}" ${b.sl >= 0 ? `data-sl="${b.sl}"` : ''} aria-label="${b.n}">${sv(b.s)}${b.k || b.c == 'rol' ? '<u></u>' : b.sl >= 0 ? '<span></span>' : ''}</button>`,
).join('');
const TB = [...$('ta').children];
const soltaAtk = () => {
  KD.shift = false;
  if (P.sh) {
    P.sh = false;
    P.tgt = null;
    P.path = [];
  }
};
TB.forEach((el, n) => {
  const b = BT_TOQUE[n];
  let rep = 0,
    seg = 0;
  const faz = () => {
    if (b.c == 'atk') KD.shift = true;
    else if (b.c == 'rol') rolar();
    else if (b.k) cast(b.k);
    else if (b.c == 'peg') grab();
    else usaAtalho(b.sl);
  };
  const solta = () => {
    clearInterval(rep);
    clearTimeout(seg);
    rep = 0;
    tip.style.display = 'none';
    el.classList.remove('ap');
    if (b.c == 'atk') soltaAtk();
  };
  el.onpointerdown = (e) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.classList.add('ap');
    faz();
    clearInterval(rep);
    /* dedo parado no botão: mostra a ficha da habilidade, no alto, longe do dedo */
    if (b.k || b.c == 'rol')
      seg = setTimeout(() => {
        tip.innerHTML = (b.k ? detSK(b.k) : detRL()) + '</div>';
        tip.style.display = 'block';
        tip.style.left = (innerWidth - tip.offsetWidth) / 2 + 'px';
        tip.style.top = '8px';
      }, 500);
    if (b.c != 'atk' && !(b.sl >= 0 && atalho(b.sl)?.s != 'poh' && atalho(b.sl)?.s != 'pom'))
      rep = setInterval(faz, 180);
  };
  el.onpointerup = el.onpointercancel = el.onlostpointercapture = solta;
  el.oncontextmenu = (e) => e.preventDefault();
});
function uiToque() {
  if (!document.body.classList.contains('tq')) return;
  TB.forEach((el, n) => {
    const b = BT_TOQUE[n];
    if (b.k) {
      el.classList.toggle('trav', S.lvl < SK[b.k].lv);
      el.lastChild.style.height = (P.cd[b.k] / SK[b.k].cd) * 100 + '%';
    } else if (b.c == 'rol') el.lastChild.style.height = (P.rol / ROLA.cd) * 100 + '%';
    else if (b.sl >= 0) pintaAtalho(el, b.sl);
  });
}

/* analógico: a base nasce onde o dedo toca */
const jy = $('jy'),
  jb = $('jb'),
  jp = $('jp');
let jid = null,
  jx = 0,
  jz = 0;
const RAIO = 46;
function soltaJoy() {
  jid = null;
  JOY.x = JOY.y = 0;
  jb.style.left = jb.style.top = '';
  jb.classList.remove('ap');
  jp.style.transform = '';
}
jy.onpointerdown = (e) => {
  if (jid !== null) return;
  e.preventDefault();
  jid = e.pointerId;
  jy.setPointerCapture(jid);
  const r = jy.getBoundingClientRect();
  jx = cl(e.clientX, r.left + RAIO, r.right - RAIO);
  jz = cl(e.clientY, r.top + RAIO, r.bottom - RAIO);
  jb.style.left = jx - r.left + 'px';
  jb.style.top = jz - r.top + 'px';
  jb.classList.add('ap');
  jy.onpointermove(e);
};
jy.onpointermove = (e) => {
  if (e.pointerId !== jid) return;
  let x = (e.clientX - jx) / RAIO,
    y = (e.clientY - jz) / RAIO;
  const m = hy(x, y);
  if (m > 1) {
    x /= m;
    y /= m;
  }
  jp.style.transform = `translate(${x * RAIO}px,${y * RAIO}px)`;
  JOY.x = m < 0.18 ? 0 : x;
  JOY.y = m < 0.18 ? 0 : y;
};
jy.onpointerup = jy.onpointercancel = (e) => {
  if (e.pointerId === jid) soltaJoy();
};
addEventListener('blur', soltaJoy);

/* liga sozinho em tela de toque; a escolha do jogador em Ajustes vale mais */
const toqueLigado = () => (S.tq === undefined ? matchMedia('(pointer:coarse)').matches : S.tq);
function aplicaToque() {
  const t = toqueLigado();
  document.body.classList.toggle('tq', t);
  document.body.classList.remove('mn');
  if (!t) {
    soltaJoy();
    soltaAtk();
  }
  fitP();
}
$('bE').onclick = (e) => {
  e.stopPropagation();
  document.body.classList.toggle('mn');
};
$('bA').onclick = setAuto;
$('menu').addEventListener('click', () => document.body.classList.remove('mn'));
$('c').addEventListener('pointerdown', () => document.body.classList.remove('mn'));

/* girar: o navegador só permite travar a posição em tela cheia */
async function giraTela() {
  const alvo = innerWidth > innerHeight ? 'portrait' : 'landscape';
  try {
    if (!emTelaCheia()) await telaCheia();
    await screen.orientation.lock(alvo);
  } catch (_) {
    log('Este navegador não deixa girar pelo botão. Ligue a rotação automática e vire o celular.', '#ff9a8d');
  }
}
$('bR').onclick = $('bR2').onclick = giraTela;
$('bV2').onclick = () => open('mochila');
$('bC2').onclick = () => open('ficha');
$('bF2').onclick = () => telaCheia();
