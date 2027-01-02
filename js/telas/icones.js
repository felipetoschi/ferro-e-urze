/* desenhos dos itens, em 40 x 40. A cor do material vem de fora (fill do svg); aqui entram forma, contorno, luz e sombra */
document.body.insertAdjacentHTML(
  'afterbegin',
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="iP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="iM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".26" stop-color="#fff" stop-opacity=".75"/><stop offset=".4" stop-color="#fff" stop-opacity=".05"/><stop offset=".62" stop-color="#000" stop-opacity=".28"/><stop offset=".76" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
<linearGradient id="iF"><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#000" stop-opacity=".3"/></linearGradient>
<linearGradient id="iG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#dca436"/><stop offset="1" stop-color="#7c4d14"/></linearGradient>
<linearGradient id="iC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a06a40"/><stop offset="1" stop-color="#3c2214"/></linearGradient>
<radialGradient id="iB" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".35" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
</defs></svg>`,
);
const TRACO = ' stroke="#170d0a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"';
const icP = (d, luz = 'iP', cor = '') =>
    `<path d="${d}"${cor && ` fill="${cor}"`}${TRACO}/><path d="${d}" fill="url(#${luz})"/>`,
  icG = (d, g = 'iG') => `<path d="${d}" fill="url(#${g})"${TRACO}/>`,
  /* risco escuro com um fio de luz embaixo: costura, dobra ou junta de placa */
  icR = (d, w = 1.2) =>
    `<path d="${d}" fill="none" stroke="#fff5" stroke-width="${w}" transform="translate(.5 .8)"/><path d="${d}" fill="none" stroke="#000a" stroke-width="${w}" stroke-linecap="round"/>`,
  icJ = (x, y, r, c) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${TRACO}/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#iB)"/>`;
/* t: posição do material; m: se é metal */
const cabo = (a, b) =>
    `<path d="M20 ${a}V${b}" stroke="#170d0a" stroke-width="5" stroke-linecap="round"/><path d="M20 ${a}V${b}" stroke="#8a5a34" stroke-width="2.800" stroke-linecap="round"/><path d="M19.300 ${a}V${b}" stroke="#fff4" stroke-width=".8"/>`,
  ICARMA = [
    0,
    /* machado: um gume no de madeira, dois nos de metal */
    (t) =>
      `<g transform="rotate(38 20 20)">${cabo(2, 42)}${icP('M21 4Q28 5 34-1Q39 10 34 21Q28 15 21 16z', 'iM')}${t ? icP('M19 4Q12 5 6-1Q1 10 6 21Q12 15 19 16z', 'iM') : icP('M19 6h-5q-2 4 0 8h5z', 'iP')}${icG('M17 3.500h6v13h-6z', t ? 'iG' : 'iC')}${t > 1 ? icJ(20, 10, 2.4, t > 2 ? '#5fd3c0' : '#c23a3a') : ''}${icR('M18 30h4M18 34h4M18 38h4', 1)}</g>`,
    /* lança */
    (t) =>
      `<g transform="rotate(45 20 20)">${cabo(4, 46)}${icP(t > 1 ? 'M20-9Q27 1 25 8L30 6Q28 14 20 15Q12 14 10 6L15 8Q13 1 20-9z' : 'M20-8Q27 3 23 13h-6Q13 3 20-8z', 'iF')}${icG('M17 13.500h6v4h-6z', t ? 'iG' : 'iC')}${icP('M17.500 18Q15 25 16.500 28L20 23L23.500 28Q25 25 22.500 18z', 'iP', '#c2303a')}</g>`,
    /* duas adagas cruzadas */
    (t) =>
      [-38, 38]
        .map(
          (a) =>
            `<g transform="rotate(${a} 20 22)">${icP(t > 2 ? 'M17 24L15.500 12L17.500 10L16.500 5L20-3L23.500 5L22.500 10L24.500 12L23 24z' : 'M17 24V7L20-1L23 7V24z', 'iF')}${icG('M13.500 23.500h13q1.200 1.500 0 3h-13q-1.200-1.500 0-3z', t ? 'iG' : 'iC')}${icG('M18.200 26.500h3.600v8h-3.600z', 'iC')}${icJ(20, 36, 2.1, t > 2 ? '#5fd3c0' : '#dca436')}</g>`,
        )
        .join(''),
  ];
const ICON = {
  arma: (t, w) =>
    w
      ? ICARMA[w](t)
      : `<g transform="rotate(45 20 20)">${
          [
            /* espada, sabre, montante e lâmina */
            icP('M17 31V3L20-3L23 3V31z', 'iF') + icR('M20 5V29', 0.8),
            icP('M16.500 31Q13.500 12 25-4Q27.500 14 23 31z', 'iM') + icR('M19 29Q17.500 14 23 3', 0.8),
            icP('M15 31L14.500 3L20-5L25.500 3L25 31z', 'iF') + icP('M18.800 2h2.400v26h-2.400z', 'iP'),
            icP('M16 31L13 19L16.500 14L14.500 4L20-6L25.500 4L23.500 14L27 19L24 31z', 'iF') +
              '<path d="M20 0L21.200 15L20 29L18.800 15z" fill="#8ff0ff"/>',
          ][t]
        }${icG(t > 1 ? 'M8 29Q20 33 32 29L30.500 34Q20 36 9.500 34z' : 'M11 30.500h18q1.500 1.700 0 3.400H11q-1.500-1.700 0-3.400z', t ? 'iG' : 'iC')}${icG('M18 34h4v8.500h-4z', 'iC')}${icR('M18 37h4M18 40h4', 0.8)}${t ? icJ(20, 44, 2.6, t > 2 ? '#5fd3c0' : '#dca436') : icG('M17.500 42h5v3h-5z', 'iC')}</g>`,
  escudo: (t) =>
    t
      ? icP('M20 3Q27 7 35 6.500Q37 27 20 37.500Q3 27 5 6.500Q13 7 20 3z', 'iM') +
        `<path d="M20 7.500Q26 10.500 31.300 10.500Q32 25 20 33Q8 25 8.700 10.500Q14 10.500 20 7.500z" fill="#0003" stroke="url(#iG)" stroke-width="1.600"/>` +
        icG('M18.300 11h3.400v6.500h6v3.400h-6V30h-3.400v-9.100h-6v-3.400h6z') +
        (t > 1 ? icJ(20, 19.2, 3.6, t > 2 ? '#5fd3c0' : '#c23a3a') : '')
      : icP('M20 4a16 16 0 1 0 .1 0z') +
        icR('M12 6.500V33.500M20 4.500V35.500M28 6.500V33.500') +
        '<circle cx="20" cy="20" r="15" fill="none" stroke="#6d7278" stroke-width="2.600"/><circle cx="20" cy="20" r="15.800" fill="none" stroke="#fff5" stroke-width=".8"/>' +
        icJ(20, 20, 4.4, '#8b9198'),
  elmo: (t) =>
    t < 1
      ? icP('M20 4Q35 7 33.500 24Q33 32 29 36.500H11Q7 32 6.500 24Q5 7 20 4z') +
        '<path d="M20 13Q28.500 15 27.500 25Q27 32 20 34.500Q13 32 12.500 25Q11.500 15 20 13z" fill="#1c120e"/>' +
        icR('M20 5Q19 9 20 12M9 18Q10 12 15 9')
      : t < 2
        ? icP('M6.500 24Q6 6 20 5Q34 6 33.500 24L32 33Q28 34 27 30L26.500 24H13.500L13 30Q12 34 8 33z') +
          icG('M6 21Q20 16.500 34 21V25.500Q20 21 6 25.500z', 'iC') +
          icR('M20 6V18M12 9Q10.500 13 10.500 18M28 9Q29.500 13 29.500 18')
        : (t > 2 ? icP('M19 9Q17 1 27 1.500Q37 3 37 16Q32 8 21 9z', 'iP', '#c2303a') : '') +
          (t > 3 ? icG('M7 17Q0 12 2 3Q6 10 12 10z') + icG('M33 17Q40 12 38 3Q34 10 28 10z') : '') +
          '<path d="M10 18H30V33L20 36L10 33z" fill="#140c0a"/>' +
          icP(
            'M6.500 21Q6 6 20 6Q34 6 33.500 21L32.500 33L24.500 37.500L22.500 25L31 21.500L30 17.500L20 20L10 17.500L9 21.500L17.500 25L15.500 37.500L7.500 33z',
            'iM',
          ) +
          icG('M18.700 6h2.600l.7 13-2 2-2-2z') +
          icR('M26.500 29l3.500-1M26.500 32l3-1M13.500 29l-3.500-1M13.500 32l-3-1', 1),
  peito: (t) =>
    t < 2
      ? icP(
          'M13 5Q20 10 27 5L37 10.500L33.500 19L29.500 17.500L30.500 36Q20 38 9.500 36L10.500 17.500L6.500 19L3 10.500z',
        ) +
        (t
          ? icR('M15 8L18 20M25 8L22 20') +
            '<path d="M17.500 11l5 3.500M22.500 11l-5 3.500M17.500 16l5 3.500M22.500 16l-5 3.500" stroke="#e8cfa0" stroke-width="1.100"/>'
          : icR('M13 6Q20 15 27 6M15 30Q14 34 14.500 36M25 30Q26 33 25.500 36')) +
        icG('M10 25.500Q20 28 30 25.500V29Q20 31.500 10 29z', 'iC') +
        icG('M17.800 26h4.400v4.600h-4.400z')
      : icP('M10 8Q20 13 30 8L32 20Q28.500 26 29.500 34Q20 39 10.500 34Q11.500 26 8 20z', 'iM') +
        icR(
          'M20 12V36M10 20.500Q15 25 20 21.500Q25 25 30 20.500M12 27.500Q20 30.500 28 27.500M11.500 31.500Q20 34.500 28.500 31.500',
        ) +
        icP('M13.500 7Q5 4.500 2.500 15Q7 18.500 12.500 15.500z', 'iM') +
        icP('M26.500 7Q35 4.500 37.500 15Q33 18.500 27.500 15.500z', 'iM') +
        (t > 2 ? icG('M12.500 6.500Q20 12.500 27.500 6.500L28.500 9.500Q20 15.500 11.500 9.500z') : '') +
        (t > 3 ? icJ(20, 15.5, 2.8, '#5fd3c0') : ''),
  calca: (t) =>
    icP('M10 5H30L33 21L31 36.500H22.500L20 19L17.500 36.500H9L7 21z', t > 1 ? 'iM' : 'iP') +
    icG('M9.500 4.500H30.500L31 9Q20 11 9 9z', 'iC') +
    icG('M17.800 5.200h4.400v4.600h-4.400z') +
    (t > 1
      ? icR('M8.500 16Q13 18.500 18.500 16M31.500 16Q27 18.500 21.500 16') +
        icP('M8 22Q13 18 18 22Q17 29 13 30Q9 29 8 22z', 'iM') +
        icP('M22 22Q27 18 32 22Q31 29 27 30Q23 29 22 22z', 'iM') +
        (t > 2 ? icG('M13 21.500l2 3.200-2 3.200-2-3.200z') + icG('M27 21.500l2 3.200-2 3.200-2-3.200z') : '')
      : icR('M20 10V18M12 12Q11 22 12.500 34M28 12Q29 22 27.500 34') +
        (t ? icR('M8.500 25Q13 27.500 18.500 25M31.500 25Q27 27.500 21.500 25') : '')),
  luvas: (t) => {
    const l = t > 1 ? 'iM' : 'iP',
      dedo = (x, y, h) => icP(`M${x} ${y + 2}q2-3.500 4 0v${h}h-4z`, l);
    return (
      icP('M9 21Q3 17 5 12.500Q8 11 10 15L14 20L13 26z', l) +
      dedo(11.5, 8, 14) +
      dedo(15.9, 4.5, 17) +
      dedo(20.3, 5, 17) +
      dedo(24.7, 8.5, 14) +
      icP('M10.500 19Q20 16 29.500 19Q30 25 27.500 29H12.500Q10 25 10.500 19z', l) +
      (t > 1
        ? icR('M12 12h3M16.400 9.500h3M20.800 10h3M25.200 13h3M13 22.500Q20 20 27.500 22.500', 1)
        : icR('M15 21Q20 19.500 26 21')) +
      icP('M11.500 27Q20 24.500 28.500 27L32 36Q20 39.500 8 36z', l) +
      icG('M10.500 30Q20 27.500 29.500 30L30.500 32.500Q20 30 9.500 32.500z', t > 2 ? 'iG' : 'iC')
    );
  },
  botas: (t) => {
    const l = t > 1 ? 'iM' : 'iP',
      bota =
        icP('M12 6H24L23.500 22Q25 26 31 27.500Q36.500 29 36.500 34.500H11.500Q11 28 12.500 21z', l) +
        icG('M11 33.500H37V36.500Q36 37.500 34 37.500H22L21 36H18V37.500H12.500Q11 37.500 11 36z', 'iC') +
        (t > 1
          ? icR('M12.500 14H24M12.500 20H23.700M22 28Q24.500 25.500 27 26M26 30.500Q28 27.500 31 27.700') +
            icP('M10.500 4.500H25.500L24.500 10.500Q18 13.500 11.500 10.500z', l) +
            (t > 2 ? icG('M18 5.500l2 2.700-2 2.700-2-2.700z') : '')
          : icG('M11 4.500H25V9Q18 11 11 9z', 'iC') +
            (t
              ? '<path d="M17 14h6M17 18h6M17.500 22h6" stroke="#e8cfa0" stroke-width="1.300"/>'
              : icR('M12.500 17Q18 20 23.500 17M13 24Q17 27 23 25')));
    return `<g transform="translate(-7 -2.500)">${bota}<path d="M12 6H24L23.500 22Q25 26 31 27.500Q36.500 29 36.500 37H11.500Q11 28 12.500 21z" fill="#0006"/></g><g transform="translate(1.500 1)">${bota}</g>`;
  },
  manto: () =>
    icP(
      'M12 7Q20 11 28 7Q31 19 37 32.500Q32 32 29.500 36Q25 33 20 37.500Q15 33 10.500 36Q8 32 3 32.500Q9 19 12 7z',
    ) +
    '<path d="M15 12Q13 24 9 33L13.500 34Q17 24 18 13zM24 13Q26 25 29.500 33.500L33 32Q28 22 26.500 11z" fill="#0004"/>' +
    icP('M10.500 8Q11 3 20 3.500Q29 3 29.500 8Q28 12.500 20 12.500Q12 12.500 10.500 8z', 'iP', '#d9cbb0') +
    icR('M14 6l1 4M18 5.500l.5 5M22 5.500l-.5 5M26 6l-1 4', 0.9) +
    icJ(20, 12.5, 2.7, '#e0b13a'),
  anel: () =>
    `<path fill-rule="evenodd" d="M20 13a12 12 0 1 0 .1 0zM20 17.200a7.800 7.800 0 1 1-.1 0z"${TRACO}/><path fill-rule="evenodd" d="M20 13a12 12 0 1 0 .1 0zM20 17.200a7.800 7.800 0 1 1-.1 0z" fill="url(#iM)"/>` +
    icG('M13.500 12L16 16.500H24L26.500 12z') +
    icP('M15.500 3.500H24.500L28 8L20 15L12 8z', 'iP', '#4fd0c4') +
    '<path d="M15.500 3.500L17 8H12zM17 8H23L20 15z" fill="#fff6"/>',
  colar: (t) =>
    '<path d="M6 4Q7 23 20 25.500Q33 23 34 4" fill="none" stroke="#170d0a" stroke-width="4"/><path d="M6 4Q7 23 20 25.500Q33 23 34 4" fill="none" stroke="' +
    ACC[t] +
    '" stroke-width="2.800" stroke-dasharray="2.600 1.100"/>' +
    icG('M15.500 24Q20 20.500 24.500 24L26.500 30L20 38.500L13.500 30z') +
    icP('M20 25L24 30L20 36L16 30z', 'iP', '#d8394a') +
    '<path d="M20 25L16 30H20z" fill="#fff7"/>',
};
/* poções, maçã e pergaminho: cor própria */
const potI = (i) => {
  if (i.s == 'tel')
    return (
      icP('M10 8H30V32H10z', 'iP', '#f0dfb0') +
      icP(
        'M7 4.500H33Q35 7.500 33 10.500H7Q5 7.500 7 4.500zM7 29.500H33Q35 32.500 33 35.500H7Q5 32.500 7 29.500z',
        'iP',
        '#d3b57a',
      ) +
      '<path d="M20 12.500l6.500 7h-4V27h-5v-7.500h-4z" fill="#8d5bd0" stroke="#4b2a7c" stroke-width=".8"/>'
    );
  if (i.s == 'poh' && !i.t)
    return (
      icP(
        'M20 13q-5-4-10-1-6 4-4 13 3 11 10 11 2 0 4-1 2 1 4 1 7 0 10-11 2-9-4-13-5-3-10 1z',
        'iB',
        '#d8303c',
      ) +
      '<path d="M20 15q-1-6 2-11" stroke="#5a3820" stroke-width="2.600" stroke-linecap="round" fill="none"/>' +
      icP('M22 9q3-6 10-5-2 6-10 5z', 'iP', '#6fb04a')
    );
  const k = 0.78 + (i.t - (i.s == 'poh' ? 1 : 0)) * 0.12,
    c = i.s == 'poh' ? '#e02f42' : '#3a78ea';
  return `<g transform="translate(20 38) scale(${k}) translate(-20 -38)">${icP('M16 7h8v7q11 4 11 13 0 10.500-15 10.500T5 27q0-9 11-13z', 'iP', '#dfeef055')}<path d="M7 24q13-3 26 0 2 12-13 12T7 24z" fill="${c}"/><path d="M7 24q13-3 26 0-13 3.500-26 0z" fill="#fff5"/><circle cx="16" cy="30" r="1.300" fill="#fff8"/><circle cx="23" cy="28" r="1" fill="#fff8"/><path d="M10 25q1-7 7-9" stroke="#fffc" stroke-width="2.200" stroke-linecap="round" fill="none"/>${icG('M14.500 11.500h11v3h-11z')}${icG('M16 2.500h8l-.7 8h-6.600z', 'iC')}</g>`;
};
/* joias: contorno e facetas claras e escuras */
const GI = {
  t: ['M12 5H28L36 15L20 37L4 15z', 'M12 5L14 15H4zM20 5L14 15H26z', 'M26 15H36L20 37z'],
  r: [
    'M20 3L34 11V28L20 37L6 28V11z',
    'M20 3L6 11L13 15L20 11zM6 11V28L13 25V15z',
    'M34 11V28L27 25V15zM34 28L20 37V29L27 25z',
  ],
  n: [
    'M20 2L25 15L38 20L25 25L20 38L15 25L2 20L15 15z',
    'M20 2L20 20L15 15zM2 20L20 20L15 15zM20 20L25 15L38 20z',
    'M20 38L20 20L25 25zM2 20H20L15 25z',
  ],
  s: [
    'M20 2Q34 18 33 26Q31 37 20 37.500Q9 37 7 26Q6 18 20 2z',
    'M19 8Q10 19 10.500 26Q11 30 13.500 32Q12 20 19 8z',
    'M20 37.500Q31 37 33 26Q33 20 28 12.500Q30 30 20 37.500z',
  ],
};
const gsv = (k) =>
  `<svg viewBox="0 0 40 40" fill="${GEM[k].c}">${icP(GI[k][0], 'iP')}<path d="${GI[k][1]}" fill="#fff9"/><path d="${GI[k][2]}" fill="#0005"/></svg>`;
const corI = (i) => (i.s == 'manto' ? '#c02c52' : acc(i) ? ACC[i.t] : isP(i) ? '#fff' : mat(i).c),
  isv = (i) => `<svg viewBox="0 0 40 40" fill="${corI(i)}">${isP(i) ? potI(i) : ICON[i.s](i.t, i.w)}</svg>`;
