/* animações: o cavaleiro tem poses-chave misturadas aos poucos; cada bicho tem seu passo e seu bote */

/* juntas do cavaleiro. a = braço, f = antebraço, l = perna, k = joelho; r direita, l esquerda.
   Braço: x negativo levanta para a frente; com o braço na horizontal, z varre de lado (negativo = direita).
   Cotovelo dobra com x negativo e joelho com x positivo. sw = punho: 1,4 alinha a espada com o braço. */
const JUNTAS = (
  'arx ary arz frx fry alx aly alz flx fly lrx lrz krx llx llz klx ' + 'bx by bz hx hy sw cp y av cai'
).split(' ');
const POSE = Object.fromEntries(JUNTAS.map((j) => [j, 0]));
const suave = (t) => t * t * (3 - 2 * t),
  /* quanto misturar neste quadro, igual em qualquer taxa de quadros */
  mola = (v, dt) => 1 - Math.exp(-v * dt);

/* pose de guarda: joelhos dobrados, escudo à frente e espada pronta */
const LUTA = {
  arx: -0.45,
  arz: -0.15,
  frx: -0.75,
  sw: 0.45,
  alx: -0.55,
  flx: -0.85,
  fly: -0.9,
  alz: 0.1,
  lrx: 0.32,
  krx: 0.3,
  llx: -0.38,
  klx: 0.42,
  by: -0.25,
  bx: 0.1,
  hy: 0.22,
  y: -0.07,
  cp: 0.15,
};
const DEFESA = { alx: -0.5, flx: -1, fly: -0.8, alz: 0.15 },
  PASSO_E = { llx: -0.75, klx: 0.6, lrx: 0.55, krx: 0.2 },
  PASSO_D = { lrx: -0.75, krx: 0.6, llx: 0.55, klx: 0.2 };
/* quadros-chave [momento de 0 a 1, pose]; o dano do golpe comum sai em 0,45 */
const GOLPES = [
  /* corte de cima para baixo */
  [
    [0, LUTA],
    [
      0.27,
      {
        ...DEFESA,
        arx: -2.75,
        arz: -0.35,
        frx: -1.15,
        sw: 0.1,
        by: -0.55,
        bx: -0.14,
        llx: -0.3,
        klx: 0.5,
        lrx: 0.3,
        krx: 0.35,
        hy: 0.45,
        y: -0.02,
        cp: 0.1,
      },
    ],
    [
      0.45,
      {
        ...DEFESA,
        ...PASSO_E,
        arx: -1.15,
        arz: 0.3,
        frx: -0.15,
        sw: 1.15,
        by: 0.35,
        bx: 0.3,
        hy: -0.2,
        y: -0.14,
        av: 0.3,
        cp: 0.5,
      },
    ],
    [
      0.62,
      {
        ...DEFESA,
        ...PASSO_E,
        arx: -0.35,
        arz: 0.55,
        frx: -0.1,
        sw: 1.05,
        by: 0.65,
        bx: 0.4,
        hy: -0.4,
        y: -0.16,
        av: 0.32,
        cp: 0.65,
      },
    ],
    [1, LUTA],
  ],
  /* revés na horizontal, da esquerda para a direita */
  [
    [0, LUTA],
    [
      0.27,
      {
        ...DEFESA,
        arx: -1.35,
        arz: 1.15,
        frx: -0.95,
        fry: 1.2,
        sw: 0.9,
        by: 0.75,
        bx: 0.12,
        llx: -0.45,
        klx: 0.5,
        lrx: 0.4,
        krx: 0.3,
        hy: -0.5,
        y: -0.08,
        cp: 0.2,
      },
    ],
    [
      0.45,
      {
        ...DEFESA,
        ...PASSO_D,
        arx: -1.45,
        arz: -0.05,
        frx: -0.1,
        fry: 1.4,
        sw: 1.3,
        by: 0,
        bx: 0.18,
        y: -0.14,
        av: 0.28,
        cp: 0.4,
      },
    ],
    [
      0.64,
      {
        ...DEFESA,
        ...PASSO_D,
        arx: -1.35,
        arz: -1.2,
        frx: -0.15,
        fry: 1.3,
        sw: 1.35,
        by: -0.7,
        bx: 0.12,
        hy: 0.45,
        y: -0.12,
        av: 0.3,
        cp: 0.5,
      },
    ],
    [1, LUTA],
  ],
  /* estocada */
  [
    [0, LUTA],
    [
      0.29,
      {
        ...DEFESA,
        arx: 0.65,
        arz: -0.2,
        frx: -1.75,
        sw: 1.15,
        by: -0.75,
        bx: 0.05,
        llx: -0.35,
        klx: 0.6,
        lrx: 0.3,
        krx: 0.55,
        hy: 0.6,
        y: -0.12,
        av: -0.12,
        cp: 0.1,
      },
    ],
    [
      0.44,
      {
        ...PASSO_E,
        alx: 0.5,
        flx: -0.5,
        alz: 0.4,
        arx: -1.5,
        arz: 0.2,
        frx: -0.02,
        sw: 1.5,
        by: 0.6,
        bx: 0.32,
        hy: -0.5,
        llx: -1,
        klx: 0.85,
        lrx: 0.8,
        krx: 0.1,
        y: -0.24,
        av: 0.5,
        cp: 0.8,
      },
    ],
    [
      0.64,
      {
        ...PASSO_E,
        alx: 0.45,
        flx: -0.5,
        alz: 0.35,
        arx: -1.45,
        arz: 0.2,
        frx: -0.05,
        sw: 1.5,
        by: 0.55,
        bx: 0.3,
        hy: -0.45,
        llx: -0.95,
        klx: 0.85,
        lrx: 0.75,
        krx: 0.1,
        y: -0.23,
        av: 0.46,
        cp: 0.6,
      },
    ],
    [1, LUTA],
  ],
];
const HABIL = {
  /* Meia-lua: varrida larga da direita para a esquerda */
  1: [
    [
      0,
      {
        ...DEFESA,
        arx: -1.45,
        arz: -1.5,
        frx: -0.5,
        fry: -1.2,
        sw: 1,
        by: -0.9,
        bx: 0.1,
        hy: 0.6,
        llx: -0.3,
        klx: 0.5,
        lrx: 0.3,
        krx: 0.4,
        y: -0.1,
      },
    ],
    [
      0.22,
      {
        ...DEFESA,
        arx: -1.45,
        arz: -1.6,
        frx: -0.6,
        fry: -1.2,
        sw: 0.9,
        by: -1,
        bx: 0.1,
        hy: 0.7,
        llx: -0.3,
        klx: 0.5,
        lrx: 0.3,
        krx: 0.4,
        y: -0.12,
      },
    ],
    [
      0.7,
      {
        ...PASSO_E,
        alx: 0.3,
        alz: 0.7,
        flx: -0.4,
        arx: -1.4,
        arz: 1,
        frx: -0.1,
        fry: -1.4,
        sw: 1.4,
        by: 0.85,
        bx: 0.28,
        hy: -0.6,
        y: -0.2,
        av: 0.35,
        cp: 0.8,
      },
    ],
    [
      1,
      {
        ...PASSO_E,
        alx: 0.2,
        alz: 0.5,
        flx: -0.5,
        arx: -1.1,
        arz: 1.1,
        frx: -0.3,
        fry: -1.2,
        sw: 1.3,
        by: 0.9,
        bx: 0.25,
        hy: -0.6,
        y: -0.16,
        av: 0.3,
        cp: 0.5,
      },
    ],
  ],
  /* Rodopio: agachado, espada esticada */
  2: [
    [
      0,
      {
        arx: -0.2,
        arz: -1.1,
        frx: -0.4,
        sw: 1.2,
        alz: 0.6,
        flx: -0.8,
        bx: 0.1,
        by: -0.5,
        lrx: 0.2,
        krx: 0.5,
        llx: -0.3,
        klx: 0.5,
        y: -0.12,
      },
    ],
    [
      0.25,
      {
        arx: -0.15,
        arz: -1.5,
        frx: 0,
        sw: 1.45,
        alz: 1.25,
        flx: -0.3,
        bx: 0.15,
        lrx: 0.25,
        lrz: -0.3,
        krx: 0.55,
        llx: -0.45,
        llz: 0.25,
        klx: 0.6,
        y: -0.24,
        cp: 1.1,
      },
    ],
    [
      0.85,
      {
        arx: -0.15,
        arz: -1.5,
        frx: 0,
        sw: 1.45,
        alz: 1.25,
        flx: -0.3,
        bx: 0.15,
        lrx: 0.25,
        lrz: -0.3,
        krx: 0.55,
        llx: -0.45,
        llz: 0.25,
        klx: 0.6,
        y: -0.24,
        cp: 1.1,
      },
    ],
    [1, LUTA],
  ],
  /* Investida: espada à frente, corpo deitado no avanço */
  3: [
    [
      0,
      {
        arx: 0.5,
        frx: -1.5,
        sw: 1.2,
        by: -0.6,
        alx: -0.7,
        flx: -1,
        fly: -0.9,
        bx: 0.3,
        llx: -0.9,
        klx: 1.1,
        lrx: 0.5,
        krx: 0.4,
        y: -0.1,
      },
    ],
    [
      0.25,
      {
        arx: -1.75,
        arz: 0.15,
        frx: 0,
        sw: 1.5,
        by: 0.4,
        alx: 0.7,
        alz: 0.4,
        flx: -0.4,
        bx: 0.6,
        hx: -0.4,
        llx: -1.1,
        klx: 0.7,
        lrx: 1,
        krx: 0.5,
        y: -0.12,
        cp: 1.3,
      },
    ],
    [
      1,
      {
        arx: -1.65,
        arz: 0.15,
        frx: 0,
        sw: 1.5,
        by: 0.4,
        alx: 0.8,
        alz: 0.4,
        flx: -0.4,
        bx: 0.5,
        hx: -0.3,
        llx: -1,
        klx: 0.8,
        lrx: 0.9,
        krx: 0.3,
        y: -0.2,
        cp: 1.2,
      },
    ],
  ],
  /* Brado: encolhe e ergue a espada */
  4: [
    [0, { ...LUTA }],
    [
      0.25,
      {
        arx: -0.7,
        frx: -1.5,
        sw: 0.5,
        alx: -0.6,
        flx: -1.4,
        bx: 0.45,
        hx: 0.3,
        lrx: -0.5,
        krx: 1,
        llx: -0.5,
        klx: 1,
        y: -0.16,
      },
    ],
    [
      0.5,
      {
        arx: -3,
        arz: -0.15,
        frx: 0,
        sw: 1.5,
        alx: -0.5,
        alz: 1.1,
        flx: -0.5,
        bx: -0.22,
        hx: -0.4,
        lrz: -0.2,
        llz: 0.2,
        cp: 0.9,
      },
    ],
    [
      0.85,
      {
        arx: -3,
        arz: -0.15,
        frx: 0,
        sw: 1.5,
        alx: -0.5,
        alz: 1.1,
        flx: -0.5,
        bx: -0.2,
        hx: -0.4,
        lrz: -0.2,
        llz: 0.2,
        cp: 0.8,
      },
    ],
    [1, LUTA],
  ],
  /* Esquiva: encolhido, a volta inteira sai em animaJogador */
  5: [
    [
      0,
      {
        bx: 0.5,
        hx: 0.5,
        llx: -1,
        klx: 1.2,
        lrx: -0.8,
        krx: 1.2,
        arx: -0.9,
        frx: -1.4,
        alx: -0.9,
        flx: -1.4,
        sw: 1.4,
      },
    ],
    [
      0.2,
      {
        bx: 1,
        hx: 0.8,
        llx: -1.9,
        klx: 2.1,
        lrx: -1.9,
        krx: 2.1,
        arx: -1.1,
        frx: -1.7,
        alx: -1.1,
        flx: -1.7,
        sw: 1.5,
      },
    ],
    [
      0.8,
      {
        bx: 1,
        hx: 0.8,
        llx: -1.9,
        klx: 2.1,
        lrx: -1.9,
        krx: 2.1,
        arx: -1.1,
        frx: -1.7,
        alx: -1.1,
        flx: -1.7,
        sw: 1.5,
      },
    ],
    [1, LUTA],
  ],
};
/* Salto: agacha, sobe com a arma no alto e crava na queda. Onda de Corte: a varrida da Meia-lua */
HABIL[6] = [
  [
    0,
    {
      bx: 0.5,
      hx: -0.2,
      llx: -0.9,
      klx: 1.5,
      lrx: -0.7,
      krx: 1.5,
      arx: 0.5,
      frx: -0.6,
      alx: 0.5,
      flx: -0.6,
      sw: 1,
      y: -0.35,
      cp: 0.2,
    },
  ],
  [
    0.2,
    {
      bx: -0.3,
      hx: -0.1,
      llx: -0.9,
      klx: 1.5,
      lrx: 0.3,
      krx: 1.1,
      arx: -2.9,
      arz: 0.15,
      frx: -0.7,
      alx: -2.6,
      alz: -0.2,
      flx: -0.7,
      sw: 1.1,
      cp: 1,
    },
  ],
  [
    0.52,
    {
      bx: -0.3,
      hx: 0.2,
      llx: -1.1,
      klx: 1.6,
      lrx: -0.2,
      krx: 1.3,
      arx: -3,
      arz: 0.15,
      frx: -0.9,
      alx: -2.7,
      alz: -0.2,
      flx: -0.9,
      sw: 0.9,
      cp: 1.3,
    },
  ],
  [
    0.72,
    {
      bx: 0.85,
      hx: -0.4,
      llx: -1.2,
      klx: 1.5,
      lrx: 0.5,
      krx: 1.3,
      arx: -0.9,
      arz: 0.2,
      frx: -0.15,
      alx: -0.9,
      alz: -0.2,
      flx: -0.3,
      sw: 1.5,
      y: -0.45,
      cp: 0.6,
    },
  ],
  [
    0.88,
    {
      bx: 0.8,
      hx: -0.4,
      llx: -1.2,
      klx: 1.5,
      lrx: 0.5,
      krx: 1.3,
      arx: -0.9,
      arz: 0.2,
      frx: -0.15,
      alx: -0.9,
      alz: -0.2,
      flx: -0.3,
      sw: 1.5,
      y: -0.42,
      cp: 0.3,
    },
  ],
  [1, LUTA],
];
HABIL[7] = HABIL[1];
/* sequência de golpes de cada estilo: o machado só corta, a lança só estoca */
const GOLPE_ARMA = [
  [0, 1, 2],
  [0, 1, 0],
  [2, 2, 2],
  [2, 1, 2],
];
/* mistura dois quadros-chave vizinhos */
function noTempo(q, p) {
  let i = 0;
  while (i < q.length - 2 && p > q[i + 1][0]) i++;
  const [t0, a] = q[i],
    [t1, b] = q[i + 1],
    k = suave(cl((p - t0) / (t1 - t0), 0, 1)),
    r = {};
  for (const j of JUNTAS) r[j] = (a[j] || 0) * (1 - k) + (b[j] || 0) * k;
  return r;
}
const CORPO = { ...POSE };
let giro = 0;
function animaJogador(dt) {
  const run = P.mv ? 1 : 0,
    gd = inTown(S.x, S.z),
    a = P.act;
  /* sem bota +5 ele anda: passo mais curto e mais calmo */
  const am = D.run || P.mont ? 1 : 0.6;
  P.ph += ((dt * veloc() * 1.75) / (am < 1 ? 0.75 : 1)) * run;
  P.dor = Math.max(0, (P.dor || 0) - dt);
  P.luta = a || P.tgt ? 2.5 : Math.max(0, (P.luta || 0) - dt);
  if (gd != !!H.gd) guarda(H, gd);
  let alvo,
    vel = 13,
    roda = 0,
    cambalhota = 0;
  if (P.dead) {
    const t = 3 - P.dead;
    vel = 16;
    alvo =
      t < 0.35
        ? {
            bx: 0.5,
            hx: 0.5,
            lrx: -0.7,
            krx: 1.5,
            llx: -0.6,
            klx: 1.4,
            arx: -0.3,
            frx: -0.6,
            alx: -0.3,
            flx: -0.6,
            y: -0.3,
            cai: 0.1,
          }
        : {
            cai: t < 0.75 ? 1.57 : 1.5,
            arx: -0.2,
            arz: -1.1,
            frx: -0.3,
            alx: -0.1,
            alz: 1,
            flx: -0.4,
            lrx: -0.25,
            krx: 0.5,
            lrz: -0.15,
            llz: 0.2,
            hy: 0.5,
            hx: -0.15,
            sw: 1.3,
            y: 0.12,
          };
  } else if (a) {
    const p = cl(a.t / a.d, 0, 1);
    alvo = noTempo(a.k ? HABIL[a.k] : GOLPES[GOLPE_ARMA[S.eq.arma?.w || 0][P.gp || 0]], p);
    vel = 48;
    if (a.h) alvo.y = (alvo.y || 0) + a.h;
    if (a.k == 2) roda = suave(p) * 12.566;
    if (a.k == 5) cambalhota = p * 6.283;
  } else if (P.ton > 0) {
    /* derrubado: de joelhos */
    alvo = {
      bx: 0.55,
      hx: 0.5,
      lrx: 0.2,
      krx: 1.7,
      llx: -0.9,
      klx: 1.5,
      arx: -0.5,
      frx: -0.5,
      alx: -0.4,
      flx: -0.6,
      sw: 1.2,
      y: -0.45,
      cp: 0.1,
    };
  } else if (run) {
    const s = Math.sin(P.ph) * am,
      c = Math.cos(P.ph) * am;
    alvo = {
      lrx: s * 0.78 - 0.12,
      llx: -s * 0.78 - 0.12,
      krx: 0.15 + Math.max(0, -c) * 1.15,
      klx: 0.15 + Math.max(0, c) * 1.15,
      arx: -s * 0.6 - 0.05,
      alx: s * 0.6 - 0.1,
      arz: -0.1,
      alz: 0.1,
      frx: -0.75 * am - Math.max(0, s) * 0.35,
      flx: -0.75 * am - Math.max(0, -s) * 0.35,
      sw: 0.5,
      bx: am < 1 ? 0.04 : 0.17,
      by: s * 0.2,
      bz: c * 0.03,
      hy: -s * 0.16,
      hx: -0.08,
      y: Math.abs(c) * 0.1 - 0.05,
      cp: 0.65 + Math.sin(tm * 9) * 0.1,
    };
    vel = 26;
  } else {
    const r = Math.sin(tm * 2.2);
    if (P.luta > 0 && !gd)
      alvo = {
        ...LUTA,
        y: LUTA.y + r * 0.02,
        frx: LUTA.frx + r * 0.05,
        flx: LUTA.flx - r * 0.05,
        by: LUTA.by + Math.sin(tm * 1.3) * 0.05,
      };
    else
      alvo = {
        arx: -0.08 + r * 0.02,
        arz: -0.12 - r * 0.015,
        frx: -0.28,
        sw: 0.75,
        alx: -0.12 - r * 0.02,
        alz: 0.12 + r * 0.015,
        flx: -0.35,
        lrz: -0.07,
        llz: 0.07,
        llx: -0.08,
        klx: 0.12,
        bx: r * 0.015,
        bz: Math.sin(tm * 0.6) * 0.025,
        /* olha em volta de vez em quando */
        hy: Math.sin(tm * 0.45) * Math.max(0, Math.sin(tm * 0.17)) * 0.7,
        y: r * 0.012,
        cp: 0.12 + Math.sin(tm * 3) * 0.04,
      };
  }
  const k = mola(vel, dt);
  for (const j of JUNTAS) CORPO[j] += ((alvo[j] || 0) - CORPO[j]) * k;
  const c = CORPO,
    d = P.dor > 0 && !P.dead ? Math.sin((P.dor / 0.25) * 3.14) : 0;
  giro = turn(giro, P.rot, mola(24, dt));
  H.g.position.set(
    S.x + Math.sin(giro) * (c.av - d * 0.1),
    brY(S.x, S.z) + c.y,
    S.z + Math.cos(giro) * (c.av - d * 0.1),
  );
  H.g.rotation.set(0, giro + roda, 0);
  if (c.cai > 0.001) H.g.rotateX(-c.cai);
  if (cambalhota) {
    /* gira em torno do meio do corpo, perto do chão */
    const h = 1.05;
    H.g.rotateX(cambalhota);
    H.g.position.y += h * 0.62 - h * Math.cos(cambalhota);
    H.g.position.x -= Math.sin(giro) * h * Math.sin(cambalhota);
    H.g.position.z -= Math.cos(giro) * h * Math.sin(cambalhota);
  }
  H.b.position.y = 1.05;
  H.b.rotation.set(c.bx - d * 0.28, c.by + d * 0.15, c.bz);
  H.hd.rotation.set(c.hx - d * 0.25, c.hy, 0);
  H.ar.rotation.set(c.arx, c.ary, c.arz);
  H.al.rotation.set(c.alx, c.aly, c.alz);
  H.fr.rotation.set(c.frx, c.fry, 0);
  H.fl.rotation.set(c.flx, c.fly, 0);
  H.lr.rotation.set(c.lrx, 0, c.lrz);
  H.ll.rotation.set(c.llx, 0, c.llz);
  H.kr.rotation.x = c.krx;
  H.kl.rotation.x = c.klx;
  H.cp.rotation.x = c.cp;
  if (!gd) H.sw.rotation.x = c.sw;
  montaria(run);
}

/* ===== bichos ===== */
/* passo de uma peça de bicho de quatro patas: fase, amplitude e se galopa (pares da frente e de trás) */
function passoBicho(l, fase, amp, galope) {
  const u = l.userData,
    n = u.pe ?? u.jo;
  if (n !== undefined) {
    const f = fase + (galope ? (n > 1 ? 3.14 : 0) + (n % 3 ? 0.55 : 0) : (n % 2) * 3.14);
    if (u.pe !== undefined) l.rotation.x = Math.sin(f) * amp;
    else l.rotation.x = Math.max(0, -Math.cos(f)) * amp * 1.35;
  } else if (u.tl) l.rotation.set(-amp * 0.35, Math.sin(tm * 2.2 + fase * 0.3) * 0.3, 0);
  else if (u.cab !== undefined) l.rotation.set(u.cab + Math.sin(fase) * amp * 0.16, 0, 0);
}
const PESADO = { bear: 1, mammoth: 1 },
  /* não galopam */
  CAVE = { bat: 1, scorpion: 1, worm: 1, gator: 1, mole: 1, centipede: 1 },
  /* corpo em gomos, que ondula */
  GOMOS = { snake: 1, centipede: 1 },
  /* ataca de cabeça baixa, sem pular */
  MARRA = { boar: 1, buffalo: 1, gator: 1, mole: 1 };
function animaMonstro(m, dt) {
  const g = m.g,
    K = m.t.k,
    v = hy(m.x - S.x, m.z - S.z) < (Qv == 2 ? 42 : 34),
    es = tamanho(m);
  if (m.dead) {
    /* tomba, quica de leve e afunda */
    const t = m.dt;
    g.visible = v && t < 1.45;
    if (!g.visible) return;
    const q = Math.min(1, t / 0.38),
      tomba = q * q + (t > 0.38 ? Math.sin(Math.min(1, (t - 0.38) / 0.22) * 3.14) * -0.1 : 0),
      vira = K == 'spider' ? 3.05 : K == 'worm' ? 1.1 : 1.5;
    g.rotation.x *= 1 - mola(12, dt);
    g.rotation.z = tomba * vira;
    g.position.y =
      brY(m.x, m.z) +
      Math.sin(q * 3.14) * 0.35 * es +
      (K == 'spider' ? q * 1.1 : K == 'bat' ? -q * 1.1 : PESADO[K] ? q * 0.5 : q * 0.25) * es -
      Math.max(0, t - 0.8) * 3.2 * es;
    for (const l of m.L) {
      const u = l.userData;
      if (u.pe !== undefined) l.rotation.x += ((u.pe > 1 ? -0.5 : 0.5) - l.rotation.x) * mola(7, dt);
      else if (u.jo !== undefined) l.rotation.x += (0.8 - l.rotation.x) * mola(7, dt);
      else if (u.y) l.rotation.z += ((l.position.x < 0 ? -0.9 : 0.9) - l.rotation.z) * mola(7, dt);
    }
    return;
  }
  g.visible = v;
  if (!v) return;
  const h = m.hit > 0;
  if (h != !!m.hf) {
    m.hf = h;
    for (const o of g.userData.ms) o.material = h ? hitM : o.userData.m0;
  }
  m.ph += m.mv ? (dt * (m.ag ? 13 : 7)) / Math.max(0.8, Math.sqrt(es)) : 0;
  m.rc = Math.max(0, m.rc - dt);
  m.an = (m.an || 0) + ((m.mv ? 1 : 0) - (m.an || 0)) * mola(10, dt);
  /* bote: prepara (pre de 0 a 1), ataca (bo sobe rápido) e volta */
  const q = m.sw > 0 ? 1 - m.sw / GOLPE : 0,
    pre = q > 0 && q < 0.52 ? (q < 0.36 ? suave(q / 0.36) : 1 - suave((q - 0.36) / 0.16)) : 0,
    bo = q > 0.36 ? (q < 0.52 ? suave((q - 0.36) / 0.16) : 1 - suave((q - 0.52) / 0.48)) : 0,
    /* tranco para trás ao apanhar */
    tr = m.rc > 0 ? Math.sin((m.rc / 0.28) * 3.14) : 0,
    an = m.an,
    galope = m.ag && !PESADO[K] && !CAVE[K] && K != 'frog',
    pes = PESADO[K],
    fr = m.fr || 0;
  let frente = bo * 0.85 - pre * 0.3,
    alto = 0,
    inc = 0,
    esY = 1 + Math.sin(tm * 2.4 + m.hx) * 0.012;
  if (pes) {
    /* ergue a frente e desaba */
    inc = -pre * 0.5 + bo * 0.14;
    alto = pre * 0.3 * es;
    frente = bo * 0.5 - pre * 0.1;
  } else if (MARRA[K]) {
    inc = pre * 0.12 - bo * 0.1;
    frente = bo * 1.05 - pre * 0.4;
  } else if (GOMOS[K]) {
    frente = bo * 0.15;
  } else if (K == 'bat') {
    /* paira, sobe um pouco e mergulha */
    alto = Math.sin(tm * 3 + m.hx) * 0.14 + pre * 0.5 - bo * 0.5;
    inc = an * 0.25 - pre * 0.5 + bo * 0.5;
  } else if (K == 'scorpion') {
    frente = bo * 0.35 - pre * 0.2;
  } else if (K == 'worm') {
    /* anda por baixo da terra e sai quando para */
    alto = -an * 4.4 * es;
    frente = 0;
    if (an > 0.3 && R() < dt * 14) spark(m.x + (R() - 0.5) * 2, 0.2, m.z + (R() - 0.5) * 2, 0x9a8468, 2);
  } else if (K == 'spider') {
    inc = -pre * 0.4 + bo * 0.18;
    alto = bo * (1 - bo) * 0.8;
  } else {
    /* lobo, onça, leão e sapo agacham e saltam */
    inc = pre * 0.1 - bo * (1 - bo) * 0.9;
    alto = -pre * 0.14 * es + bo * (1 - bo) * 1.6;
    esY -= pre * (K == 'frog' ? 0.3 : 0.08);
  }
  if (K == 'frog' && an > 0.05) {
    const s = Math.sin(m.ph * 0.6);
    alto += s * s * 0.55 * an;
    inc -= Math.sin(m.ph * 1.2) * 0.25 * an;
  } else if (galope) {
    alto += Math.max(0, Math.sin(m.ph + 0.8)) * 0.16 * an * es;
    inc += Math.sin(m.ph) * 0.09 * an;
  } else if (!GOMOS[K]) alto += Math.abs(Math.sin(m.ph)) * 0.04 * an * es;
  const rec = tr * (pes ? 0.1 : 0.28);
  /* preparando o golpe especial: treme no lugar; no pulo, sobe */
  alto += m.pu || 0;
  if (m.pr) inc += m.pr.e.k == 'avanco' ? 0.16 + Math.sin(tm * 40) * 0.03 : Math.sin(tm * 30) * 0.03;
  g.position.set(
    m.x + Math.sin(fr) * frente - Math.sin(Math.atan2(S.x - m.x, S.z - m.z)) * rec,
    brY(m.x, m.z) + alto,
    m.z + Math.cos(fr) * frente - Math.cos(Math.atan2(S.x - m.x, S.z - m.z)) * rec,
  );
  g.rotation.set(
    inc - tr * (pes ? 0.06 : 0.16),
    turn(g.rotation.y, fr, mola(9, dt)),
    (GOMOS[K] || K == 'spider' ? 0 : Math.sin(m.ph) * 0.035 * an) + tr * 0.06,
  );
  g.scale.set(es * (2 - esY), es * esY, es * (2 - esY));
  const parado = 1 - an;
  if (m.halo) m.halo.scale.setScalar(1.7 + Math.sin(tm * 3) * 0.12);
  m.L.forEach((l, i) => {
    const u = l.userData;
    if (u.sn) {
      l.rotation.y = Math.sin(m.ph * 0.7 + tm + u.sn * 0.95) * (0.42 - pre * 0.15);
      return;
    }
    if (u.y) {
      /* patas de aranha: levantam ao avançar; as da frente se erguem no bote */
      const f = m.ph * 1.4 + i * 2,
        lado = l.position.x < 0 ? -1 : 1,
        d = i % 4 == 0 ? 1 : 0;
      l.rotation.set(
        -d * (pre * 1.1 - bo * 0.5),
        Math.sin(f) * 0.4 * an,
        lado * (Math.max(0, Math.cos(f)) * 0.3 * an + d * pre * 0.4),
      );
      return;
    }
    if (u.as) {
      const f = tm * (an > 0.5 ? 15 : 11) + m.hx;
      l.rotation.set(0, 0, u.as * (Math.sin(f) * (0.65 - pre * 0.35) + 0.12 + pre * 0.5));
      return;
    }
    if (u.pz) {
      l.rotation.set(
        -pre * 0.5 + bo * 0.1,
        u.pz * (0.12 * Math.sin(tm * 1.7 + m.hx) + pre * 0.55 - bo * 0.5),
        0,
      );
      return;
    }
    if (u.cd) {
      /* cauda: curvada por cima; recua e espeta */
      l.rotation.set(
        (u.cd == 1 ? 0.75 : 0.5) +
          Math.sin(tm * 1.6 + u.cd * 0.5) * 0.04 -
          pre * 0.12 +
          bo * (u.cd < 4 ? 0.2 : -0.12),
        Math.sin(tm * 1.3 + m.hx) * 0.05,
        0,
      );
      return;
    }
    if (u.vm) {
      const k = u.vm / 7;
      l.rotation.set(
        Math.sin(tm * 1.3 + u.vm * 0.6) * 0.04 + k * 0.05 - pre * 0.12 + bo * 0.2,
        0,
        Math.sin(tm * 0.9 + u.vm * 0.5) * 0.07 * (1 - pre - bo),
      );
      return;
    }
    passoBicho(l, m.ph, (galope ? 0.85 : 0.6) * an, galope);
    if (u.cab !== undefined) {
      if (GOMOS[K])
        l.rotation.set(-pre * 0.6 + bo * 0.95, Math.sin(tm * 1.1 + m.hx) * 0.2 * parado * (1 - pre - bo), 0);
      else {
        l.rotation.x += MARRA[K] || K == 'mammoth' ? pre * 0.45 - bo * 0.65 : -pre * 0.4 + bo * 0.45;
        l.rotation.y = m.ag ? 0 : Math.sin(tm * 0.7 + m.hx) * 0.45 * parado;
        l.rotation.z = (K == 'wolf' || K == 'cat') && m.ag ? bo * 0.3 : 0;
      }
    } else if (u.pe > 1) {
      /* da frente: esticam no bote */
      l.rotation.x -= pes ? pre * 1.15 + bo * 0.15 : MARRA[K] ? pre * 0.5 : bo * 1.1;
    } else if (u.pe !== undefined && !pes) l.rotation.x += K == 'frog' ? bo * 1.2 : bo * 0.7;
    else if (u.jo > 1 && pes) l.rotation.x += pre * 0.7;
    if (u.jo !== undefined && !pes) l.rotation.x += pre * 0.35;
  });
}

/* moradores: a ferreira martela; os outros respiram e mexem as mãos */
function animaMorador(n) {
  const h = n.h,
    r = Math.sin(tm * 2 + n.x);
  h.hd.rotation.y = Math.sin(tm * 0.5 + n.x) * 0.3;
  h.fl.rotation.x = -0.45;
  if (n.k == 'forja') {
    const t = (tm * 1.1) % 1,
      s = t < 0.55 ? suave(t / 0.55) : 1 - suave(Math.min(1, (t - 0.55) / 0.14));
    h.ar.rotation.x = -0.5 - s * 1.7;
    h.fr.rotation.x = -0.35 - s * 0.9;
    h.b.rotation.set(0.14 - s * 0.16, 0.1 - s * 0.25, 0);
    return;
  }
  h.b.rotation.set(r * 0.015, Math.sin(tm + n.x) * 0.12, 0);
  const fala = Math.max(0, Math.sin(tm * 0.6 + n.x));
  h.ar.rotation.set(-0.15 - fala * 0.35, 0, -0.12);
  h.fr.rotation.x = -0.4 - fala * (0.7 + Math.sin(tm * 3.4) * 0.25);
  h.al.rotation.set(-0.1, 0, 0.14);
}
