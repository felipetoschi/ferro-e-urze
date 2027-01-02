/* HUD */
/* habilidades que têm botão; a ordem na tela é S.oh */
const ORDSK = [1, 2, 3, 4, 5, 6];
const SI = [
    '',
    '<path d="M5 27Q30 27 33 6Q36 34 8 35z" fill="#8ff0de"/><path d="M8 12L22 26" stroke="#f3dfae" stroke-width="4"/>',
    '<path d="M20 5a15 15 0 1 1-14 9l5 2a10 10 0 1 0 9-6v5l-9-7 9-7z" fill="#ffb08a"/>',
    '<path d="M4 20h20v-9l13 9-13 9v-9" fill="#ffd76b"/><path d="M3 12h13M3 28h13" stroke="#ff9a5a" stroke-width="3"/>',
    '<path d="M12 15l12-9v28l-12-9H5V15z" fill="#ffd76b"/><path d="M28 13q5 7 0 14M33 8q8 12 0 24" stroke="#ff9a5a" stroke-width="3" fill="none"/>',
    '<path d="M5 27Q12 2 27 20" stroke="#8ff0de" stroke-width="3.5" stroke-dasharray="5 3" fill="none"/><path d="M19 17l13 12 1-15z" fill="#ffd76b"/><path d="M8 35h27M14 31l-5-4M35 32l3-4" stroke="#ff9a5a" stroke-width="3" fill="none"/>',
    '<path d="M20 4q19 16 0 32 9-16 0-32z" fill="#8ff0de"/><path d="M11 9q11 11 0 22M4 13q6 7 0 14" stroke="#5fb8ff" stroke-width="3" fill="none"/>',
  ],
  /* rolamento */
  SROL =
    '<circle cx="21" cy="21" r="9" fill="#8ff0de"/><path d="M6 30a17 17 0 0 1 24-22M30 8l1 8-8-3" stroke="#f3dfae" stroke-width="3.5" fill="none"/>',
  sv = (x) => `<svg viewBox="0 0 40 40">${x}</svg>`;
$('sk').innerHTML =
  TECLAS.map(
    (k, n) => `<button data-sl="${n}"><svg viewBox="0 0 40 40"></svg><b>${k}</b><span></span></button>`,
  ).join('') +
  ORDSK.map((i) => `<button data-k="${i}" aria-label="${SK[i].n}">${sv(SI[i])}<b></b><u></u></button>`).join(
    '',
  ) +
  `<button data-rl="1" aria-label="Esquivar (E)">${sv(SROL)}<b>E</b><u></u></button>`;
const SB = [...$('sk').children];
/* ícone e quantidade do atalho; fica na barra */
function pintaAtalho(b, n) {
  const a = atalho(n),
    k = a ? chaveP(a) : '-';
  if (b.dataset.ic != k) {
    b.dataset.ic = k;
    b.querySelector('svg').innerHTML = a ? potI(a) : '';
    b.setAttribute('aria-label', (a ? nm(a) : 'Atalho vazio') + ' (' + TECLAS[n] + ')');
  }
  const q = a ? qtdP(a.s, a.t) : '';
  b.lastChild.textContent = q;
  b.classList.toggle('sem', !q);
}
/* botão direito no atalho tira o item dele */
$('sk').oncontextmenu = (e) => {
  e.preventDefault();
  const b = e.target.closest('[data-sl]');
  if (b) tiraAtalho(+b.dataset.sl);
};
SB.forEach(
  (b) =>
    (b.onclick = () =>
      b.dataset.rl ? rolar() : b.dataset.k ? escolheHab(+b.dataset.k) : usaAtalho(+b.dataset.sl)),
);
/* arrastar uma habilidade em cima de outra troca as duas de lugar */
$('sk').addEventListener('pointerdown', (e) => {
  const b = e.target.closest('[data-k]');
  if (!b || e.button) return;
  let g = null;
  const anda = (v) => {
      if (!g && hy(v.clientX - e.clientX, v.clientY - e.clientY) < 7) return;
      if (!g) {
        g = document.createElement('div');
        g.id = 'gh';
        g.append(b.querySelector('svg').cloneNode(true));
        document.body.append(g);
      }
      g.style.left = v.clientX + 'px';
      g.style.top = v.clientY + 'px';
    },
    fim = (v) => {
      removeEventListener('pointermove', anda);
      removeEventListener('pointerup', fim);
      removeEventListener('pointercancel', fim);
      if (!g) return;
      g.remove();
      const c = document.elementFromPoint(v.clientX, v.clientY)?.closest('#sk [data-k]');
      if (c && v.type == 'pointerup') trocaHab(+b.dataset.k, +c.dataset.k);
    };
  addEventListener('pointermove', anda);
  addEventListener('pointerup', fim);
  addEventListener('pointercancel', fim);
});
function ui() {
  $('hp').firstChild.style.height = (S.hp / D.hp) * 100 + '%';
  $('hp').lastChild.textContent = fmt(Math.ceil(S.hp));
  $('mp').firstChild.style.height = (S.mp / D.mp) * 100 + '%';
  $('mp').lastChild.textContent = fmt(S.mp);
  const n = need(S.lvl);
  $('xp').firstChild.style.width = (S.xp / n) * 100 + '%';
  $('xt').textContent = S.lvl >= RESET ? 'Nível máximo: pode resetar' : `Exp ${fmt(S.xp)} / ${fmt(n)}`;
  $('who').textContent = `Cavaleiro, nível ${S.lvl}${S.res ? `, ${S.res} reset${S.res > 1 ? 's' : ''}` : ''}`;
  $('gold').textContent = fmt(S.gold) + ' moedas';
  $('zone').textContent = inTown(S.x, S.z)
    ? 'Vila (área segura)'
    : naCav(S.x)
      ? textoCaverna()
      : naSer(S.x)
        ? textoSerra()
        : ((t) => `${t.n}, nível ${t.nv[0]} a ${t.nv[1]}`)(TERR[terr(S.x, S.z)]);
  $('obj').textContent = textoObjetivo();
  $('est').textContent = textoEfeitos();
  const q = missao();
  $('qst').textContent = !q
    ? ''
    : missaoPronta()
      ? 'Missão cumprida: fale com o Bento'
      : 'Missão: ' + textoMissao();
  const hs = habs(),
    hab = habAtual();
  SB.forEach((b) => {
    if (b.dataset.k) {
      const n = +b.dataset.k,
        k = SK[n];
      /* sem disabled: botão desligado não recebe o mouse, e a dica não abriria */
      const p = hs.indexOf(n);
      b.hidden = p < 0;
      b.style.order = p;
      b.children[1].textContent = TECHAB[p] || '';
      b.classList.toggle('usa', n == hab);
      b.setAttribute('aria-pressed', n == hab);
      b.lastChild.style.height = (P.cd[n] / k.cd) * 100 + '%';
    } else if (b.dataset.sl) {
      pintaAtalho(b, +b.dataset.sl);
    } else b.lastChild.style.height = (P.rol / ROLA.cd) * 100 + '%';
  });
  $('ag').firstChild.style.width = (S.ag / D.ag) * 100 + '%';
  $('agt').textContent = 'Vigor ' + fmt(S.ag) + ' / ' + fmt(D.ag);
  $('xy').textContent = 'X ' + cx(S.x) + '  Y ' + cx(S.z);
  $('bH').hidden = !S.cav;
  $('bH').classList.toggle('on', P.mont);
  $('bM').classList.toggle('on', !S.mute);
  $('bMu').classList.toggle('on', S.mus);
  $('bC').textContent = S.pts ? `Ficha +${S.pts}` : 'Ficha (C)';
  if ((pan == 'bau' || emLoja() || pan == 'forja' || pan == 'missao') && !inTown(S.x, S.z)) open(pan);
  /* chefe em luta aparece sempre, com a barra grande */
  const ch = mobs.find((m) => m.t.boss && m.ag && !m.dead && hy(m.x - S.x, m.z - S.z) < 26),
    m = ch || P.tgt || P.sel || hov;
  $('tg').classList.toggle('chefe', !!ch);
  $('bC').classList.toggle('brilha', S.pts > 0);
  $('tg').hidden = !m || m.dead;
  if (m) {
    $('tn').textContent = nomeMob(m) + ', nível ' + m.t.l;
    $('tb').style.width = Math.max(0, (m.hp / m.max) * 100) + '%';
  }
}
/* sequência de abates, no canto direito. A cada quadro */
let seqN = 0;
function pintaSeq() {
  const q = $('seq');
  q.hidden = P.seq < 2;
  if (P.seq > 1) {
    if (seqN != P.seq) {
      q.firstChild.textContent = '×' + P.seq;
      q.classList.remove('pu');
      void q.offsetWidth;
      q.classList.add('pu');
    }
    q.lastChild.firstChild.style.width = (P.seqT / SEQ.t) * 100 + '%';
  }
  seqN = P.seq;
}
