/* cursores: manopla de ferro como ponteiro, mão aberta para pegar item e falar com morador, flecha-lâmina para atacar */
const cursorSvg = (desenho, x, y, reserva) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36" stroke="#1c120e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${desenho}</svg>`)}") ${x} ${y}, ${reserva}`;
const CUR_MAO = cursorSvg(
  '<path d="M23 23l9 3-3 8-9-4z" fill="#2f7f7c"/><path d="M21.5 21.500l4 1.500-3.500 8.500-4-2z" fill="#e0b13a"/><path d="M8 20C5 17 3 13 3.500 10.500c.4-2 3-2 3.600 0L9 15c-.6-3-1-6.500-.5-8.500.5-1.900 3-1.800 3.400.2l1.300 7.300c0-2.800.2-6 .9-7.700.8-1.700 3-1.300 3.100.7l-.1 8c.6-2.300 1.500-4.700 2.500-5.900 1.200-1.300 3-.4 2.700 1.300-.6 3-1.500 6-1.600 8.600 1.300-1.500 3.300-2.700 5-2.900 1.900-.2 2.500 1.800 1 2.900-2.700 1.900-4.700 5-6.200 7.500-1.500 2.400-3.500 3.500-6 3C11.500 29 9.500 24 8 20z" fill="#f0bd92"/><path d="M11 21.500c2.500 2 6 2 8.500-.5" fill="none" stroke="#a86a45" stroke-width="1.300"/>',
  14,
  14,
  'grab',
);
const CUR_ATK = cursorSvg(
  '<path d="M16 16l13 13" stroke-width="6"/><path d="M17 17l11.500 11.500" stroke="#8a5a34" stroke-width="3"/><path d="M12 23L23 12" stroke-width="5.500"/><path d="M12.500 22.500l10-10" stroke="#e0b13a" stroke-width="2.600"/><circle cx="30" cy="30" r="2.800" fill="#e0b13a"/><path d="M2 2l5.500 18L13 15l2-2 5-5.500z" fill="#e8283a"/><path d="M2 2l11 13 2-2z" fill="#ffb0a0" stroke="none"/><path d="M2 2l5.500 18L13 15l2-2 5-5.500z" fill="none"/>',
  2,
  2,
  'crosshair',
);
const CUR_PTR = cursorSvg(
  '<g transform="translate(3 2) rotate(-32)"><path d="M-3.500 3Q0-3 3.500 3l.5 11.500q3-1 3.500 1 3-.6 3.400 1.600 2.800 0 2.800 2.600V25q-1 4-3.500 5.500H-3Q-5 27-8.500 21.500q-.5-3 2.500-2.500l2 2z" fill="#c3ccd6"/><path d="M-3.300 6.500h7M-3.700 11h7.500M4 14.500V20M7.500 15.500V21M10.900 17V22" fill="none" stroke-width="1.200"/><path d="M-1.500 3.500v15" stroke="#fff" stroke-width="1.300" fill="none"/><path d="M-4.500 29.500h15.500l1.500 5H-6z" fill="#e0b13a"/></g>',
  3,
  2,
  'default',
);
document.documentElement.style.setProperty('--cur', CUR_PTR);
document.documentElement.style.setProperty('--cur-mao', CUR_MAO);

/* item caído mais perto do ponto da tela */
const dropAt = (x, y) => {
  let melhor = null,
    menor = 24;
  for (const d of drops) {
    const p = scr(d.x, 0.3, d.z),
      dist = hy(p[0] - x, p[1] - y);
    if (p[2] && dist < menor) {
      melhor = d;
      menor = dist;
    }
  }
  return melhor;
};
function atualizaCursor() {
  if (ptr == 'touch') return;
  hov = pickAt(
    ...mouse,
    mobs.filter((m) => m.g.visible),
    36,
  );
  const c = hov ? CUR_ATK : dropAt(...mouse) || pickAt(...mouse, NPC, 46) ? CUR_MAO : CUR_PTR;
  if (atualizaCursor.c != c) cv.style.cursor = atualizaCursor.c = c;
}
