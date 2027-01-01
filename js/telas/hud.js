/* HUD */
const SI = [
    '',
    '<path d="M5 27Q30 27 33 6Q36 34 8 35z" fill="#8ff0de"/><path d="M8 12L22 26" stroke="#f3dfae" stroke-width="4"/>',
    '<path d="M20 5a15 15 0 1 1-14 9l5 2a10 10 0 1 0 9-6v5l-9-7 9-7z" fill="#ffb08a"/>',
    '<path d="M4 20h20v-9l13 9-13 9v-9" fill="#ffd76b"/><path d="M3 12h13M3 28h13" stroke="#ff9a5a" stroke-width="3"/>',
    '<path d="M12 15l12-9v28l-12-9H5V15z" fill="#ffd76b"/><path d="M28 13q5 7 0 14M33 8q8 12 0 24" stroke="#ff9a5a" stroke-width="3" fill="none"/>',
  ],
  sv = (x) => `<svg viewBox="0 0 40 40">${x}</svg>`;
$('sk').innerHTML =
  [1, 2, 3, 4].map((i) => `<button data-k="${i}">${sv(SI[i])}<b>${i}</b><u></u></button>`).join('') +
  '<button data-p="poh">' +
  sv(potI({ s: 'poh', t: 1 })) +
  '<b>Q</b><span></span></button><button data-p="pom">' +
  sv(potI({ s: 'pom', t: 1 })) +
  '<b>R</b><span></span></button><button data-p="tel">' +
  sv(potI({ s: 'tel', t: 0 })) +
  '<b>T</b><span></span></button>';
const SB = [...$('sk').children];
['Poção de vida (Q)', 'Poção de mana (R)', 'Pergaminho de Retorno (T)'].forEach((t, i) =>
  SB[4 + i].setAttribute('aria-label', t),
);
SB.forEach(
  (b) =>
    (b.onclick = () =>
      b.dataset.k ? ((S.sk = +b.dataset.k), cast(S.sk)) : b.dataset.p == 'tel' ? recall() : pot(b.dataset.p)),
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
  $('zone').textContent = inTown(S.x, S.z) ? 'Vila (área segura)' : '';
  SB.forEach((b, i) => {
    if (i < 4) {
      const k = SK[i + 1];
      b.disabled = S.lvl < k.lv;
      b.classList.toggle('pick', S.sk == i + 1);
      b.lastChild.style.height = (P.cd[i + 1] / k.cd) * 100 + '%';
      b.title = S.lvl < k.lv ? 'Libera no nível ' + k.lv : k.n + ': ' + k.mp + ' de mana';
    } else b.lastChild.textContent = count(b.dataset.p);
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
  $('bC').textContent = S.pts ? `Ficha +${S.pts}` : 'Ficha (C)';
  if ((pan == 'bau' || emLoja() || pan == 'forja') && !inTown(S.x, S.z)) open(pan);
  $('bA').classList.toggle('on', P.auto);
  uiToque();
  const m = P.tgt || hov;
  $('tg').hidden = !m || m.dead;
  if (m) {
    $('tn').textContent = m.t.n + ', nível ' + m.t.l;
    $('tb').style.width = Math.max(0, (m.hp / m.max) * 100) + '%';
  }
}
const mc = $('mm').getContext('2d');
function mini() {
  mc.clearRect(0, 0, 248, 248);
  mc.save();
  mc.translate(124, 124);
  mc.rotate(Math.PI / 4);
  const k = 1.95 * 0.7 * 1.25,
    o = (x, z, r, c) => {
      mc.fillStyle = c;
      mc.beginPath();
      mc.arc(x * k, z * k, r, 0, 7);
      mc.fill();
    };
  mc.strokeStyle = '#4fa3c0';
  mc.lineWidth = 4 * k;
  mc.strokeRect(-18 * k, -18 * k, 36 * k, 36 * k);
  mc.fillStyle = '#b99a66';
  mc.fillRect(-4, -160, 8, 320);
  mc.fillRect(-160, -4, 320, 8);
  mc.fillStyle = '#f0dcc0';
  mc.fillRect(-TOWN * k, -TOWN * k, TOWN * 2 * k, TOWN * 2 * k);
  for (const m of mobs)
    if (!m.dead)
      o(
        m.x,
        m.z,
        m.t.boss || m.t.gd == 2 ? 8 : m.t.gd ? 5 : 3.2,
        m.t.gd ? '#ffe14a' : m.t.boss ? '#ffb35a' : m.t.ag ? '#ff6a5a' : '#f3efc4',
      );
  for (const n of NPC) o(n.x, n.z, 4, '#2f7f7c');
  o(S.x, S.z, 7, '#10302c');
  o(S.x, S.z, 5, '#5fd3c0');
  mc.restore();
}
