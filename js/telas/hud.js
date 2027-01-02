/* HUD */
const SI = [
    '',
    '<path d="M5 27Q30 27 33 6Q36 34 8 35z" fill="#8ff0de"/><path d="M8 12L22 26" stroke="#f3dfae" stroke-width="4"/>',
    '<path d="M20 5a15 15 0 1 1-14 9l5 2a10 10 0 1 0 9-6v5l-9-7 9-7z" fill="#ffb08a"/>',
    '<path d="M4 20h20v-9l13 9-13 9v-9" fill="#ffd76b"/><path d="M3 12h13M3 28h13" stroke="#ff9a5a" stroke-width="3"/>',
    '<path d="M12 15l12-9v28l-12-9H5V15z" fill="#ffd76b"/><path d="M28 13q5 7 0 14M33 8q8 12 0 24" stroke="#ff9a5a" stroke-width="3" fill="none"/>',
  ],
  /* rolamento */
  SROL =
    '<circle cx="21" cy="21" r="9" fill="#8ff0de"/><path d="M6 30a17 17 0 0 1 24-22M30 8l1 8-8-3" stroke="#f3dfae" stroke-width="3.5" fill="none"/>',
  sv = (x) => `<svg viewBox="0 0 40 40">${x}</svg>`;
$('sk').innerHTML =
  [1, 2, 3, 4].map((i) => `<button data-k="${i}">${sv(SI[i])}<b>${i}</b><u></u></button>`).join('') +
  TECLAS.map(
    (k, n) => `<button data-sl="${n}"><svg viewBox="0 0 40 40"></svg><b>${k}</b><span></span></button>`,
  ).join('') +
  `<button data-rl="1" title="Esquivar: ${ROLA.ag} de vigor, nada acerta durante o rolamento">${sv(SROL)}<b>E</b><u></u></button>`;
const SB = [...$('sk').children];
/* ícone e quantidade do atalho; serve para a barra e para os botões de toque */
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
  if (b && e.pointerType != 'touch') tiraAtalho(+b.dataset.sl);
};
SB.forEach(
  (b) =>
    (b.onclick = () =>
      b.dataset.rl ? rolar() : b.dataset.k ? ((S.sk = +b.dataset.k), cast(S.sk)) : usaAtalho(+b.dataset.sl)),
);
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
  $('zone').textContent = inTown(S.x, S.z) ? 'Vila (área segura)' : naCav(S.x) ? textoCaverna() : '';
  $('est').textContent = textoEfeitos();
  const q = missao();
  $('qst').textContent = !q
    ? ''
    : missaoPronta()
      ? 'Missão cumprida: fale com o Bento'
      : `Missão: ${MOB[q.m].n} ${S.ms.n}/${q.q} (${ondeMob(q.m)})`;
  SB.forEach((b, i) => {
    if (i < 4) {
      const k = SK[i + 1];
      b.disabled = S.lvl < k.lv;
      b.classList.toggle('pick', S.sk == i + 1);
      b.lastChild.style.height = (P.cd[i + 1] / k.cd) * 100 + '%';
      b.title = S.lvl < k.lv ? 'Libera no nível ' + k.lv : k.n + ': ' + k.mp + ' de mana';
    } else if (i < 7) pintaAtalho(b, i - 4);
    else b.lastChild.style.height = (P.rol / ROLA.cd) * 100 + '%';
  });
  $('ag').firstChild.style.width = (S.ag / D.ag) * 100 + '%';
  $('agt').textContent = 'Vigor ' + fmt(S.ag) + ' / ' + fmt(D.ag);
  $('xy').textContent = 'X ' + cx(S.x) + '  Y ' + cx(S.z);
  $('bZ').classList.toggle('on', P.auto);
  $('bZ').textContent = P.auto
    ? P.man
      ? 'Auto: pausa'
      : P.trip
        ? 'Auto: indo'
        : inTown(S.x, S.z)
          ? 'Auto: espera'
          : 'Auto: caça'
    : 'Auto (Z)';
  $('bH').hidden = !S.cav;
  $('bH').classList.toggle('on', P.mont);
  $('bM').classList.toggle('on', !S.mute);
  $('bMu').classList.toggle('on', S.mus);
  $('bC2').textContent = S.pts ? `Ficha +${S.pts}` : 'Ficha';
  $('bC').textContent = S.pts ? `Ficha +${S.pts}` : 'Ficha (C)';
  if ((pan == 'bau' || emLoja() || pan == 'forja' || pan == 'missao') && !inTown(S.x, S.z)) open(pan);
  $('bA').classList.toggle('on', P.auto);
  uiToque();
  const m = P.tgt || hov;
  $('tg').hidden = !m || m.dead;
  if (m) {
    $('tn').textContent = nomeMob(m) + ', nível ' + m.t.l;
    $('tb').style.width = Math.max(0, (m.hp / m.max) * 100) + '%';
  }
}
