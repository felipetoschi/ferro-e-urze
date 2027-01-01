/* monstros */
const TPL = {};
function beast(t) {
  const K = t.n;
  if (!TPL[K]) TPL[K] = model(t);
  const g = TPL[K].clone(),
    L = [];
  g.traverse((o) => {
    if (o.userData.L !== undefined) L[o.userData.L] = o;
  });
  g.userData.ms = [];
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = Qv == 2 && !o.material.isMeshBasicMaterial && !o.material.transparent;
      if (!o.material.isMeshBasicMaterial && !o.material.transparent) {
        o.userData.m0 = o.material;
        g.userData.ms.push(o);
      }
    }
  });
  g.scale.setScalar(t.s);
  sc.add(g);
  return { g, L };
}
const hitM = new T.MeshStandardMaterial({
  color: C(0xffffff),
  emissive: C(0xff8a5a),
  emissiveIntensity: 0.9,
});
function model(t) {
  const g = new T.Group(),
    dk = (k) => '#' + new T.Color(t.c).multiplyScalar(k).getHexString(),
    m = M(t.c),
    d = M(dk(0.55)),
    lt = M('#' + new T.Color(t.c).lerp(new T.Color(0xffffff), 0.3).getHexString());
  let nL = 0;
  const part = (p, x, y, z, ex = {}) => {
      const l = grp(p, x, y, z);
      l.userData = { L: nL++, ...ex };
      return l;
    },
    S2 = [-1, 1];
  if (t.k == 'spider') {
    add(g, 's', m, 0, 0.55, 0.3, 0.62, 0.46, 0.7);
    add(g, 's', d, 0, 0.72, -0.5, 1.15, 0.98, 1.35);
    add(g, 's', m, 0, 0.8, -0.55, 0.95, 0.95, 1.1);
    fur(g, d, 90, [0, 0.72, -0.5], [0.55, 0.47, 0.65], 0.2, 0.05);
    fur(
      g,
      M(t.v ? 0xb8321e : 0x5d9a34),
      46,
      [0, 0.78, -0.55],
      [0.46, 0.44, 0.55],
      0.26,
      0.2,
      (x, y) => y > 0.35,
      0.7,
    );
    fur(
      g,
      M(t.v ? 0xf0843a : 0x86bd48),
      20,
      [0, 0.82, -0.55],
      [0.42, 0.44, 0.5],
      0.22,
      0.16,
      (x, y) => y > 0.6,
      0.7,
    );
    for (let i = 0; i < 4; i++)
      add(
        g,
        'o',
        eb(t.v ? 0xff7a3a : 0xb8f05a, 1.2),
        0,
        1.24 - Math.abs(i - 1.2) * 0.05,
        -0.25 - i * 0.22,
        0.13 - i * 0.015,
        0.05,
        0.13 - i * 0.015,
      );
    fur(g, d, 30, [0, 0.55, 0.3], [0.3, 0.22, 0.34], 0.14, 0.04);
    for (const [x, y, s] of [
      [0.07, 0.68, 0.13],
      [0.19, 0.64, 0.1],
      [0.27, 0.58, 0.07],
    ])
      for (const k of S2) add(g, 'o', eb(0xffc832, 2), k * x, y, 0.6 - Math.abs(x) * 0.35, s);
    for (const s of S2) {
      tube(
        g,
        M(0x241a14, { roughness: 0.25 }),
        [
          [s * 0.1, 0.45, 0.62],
          [s * 0.13, 0.3, 0.74],
          [s * 0.05, 0.14, 0.68],
        ],
        0.07,
        0.012,
        6,
        6,
      );
      tube(
        g,
        m,
        [
          [s * 0.2, 0.5, 0.55],
          [s * 0.3, 0.55, 0.8],
          [s * 0.24, 0.3, 0.98],
        ],
        0.05,
        0.03,
        6,
        5,
      );
      for (let i = 0; i < 4; i++) {
        const l = part(g, s * 0.2, 0.52, 0.45 - i * 0.17, { y: 1 }),
          z = (1.5 - i) * 0.42;
        tube(
          l,
          d,
          [
            [0, 0, 0],
            [s * 0.38, 0.5, z * 0.5],
            [s * 0.62, 0.42, z * 0.85],
          ],
          0.065,
          0.05,
          7,
          6,
        );
        tube(
          l,
          m,
          [
            [s * 0.6, 0.44, z * 0.83],
            [s * 0.9, -0.1, z * 1.15],
            [s * 1.02, -0.52, z * 1.3],
          ],
          0.055,
          0.014,
          7,
          6,
        );
        add(l, 'o', lt, s * 0.61, 0.44, z * 0.84, 0.13);
        fur(l, d, 8, [s * 0.45, 0.46, z * 0.6], [0.2, 0.06, 0.1], 0.12, 0.03);
      }
    }
  }
  if (t.k == 'frog') {
    const be = M(0xd9d59a),
      ol = eb(0xffc832, 1.3);
    add(g, 's', m, 0, 0.5, -0.05, 1.05, 0.72, 1.2, -0.25);
    add(g, 's', be, 0, 0.4, 0.12, 0.92, 0.55, 1, -0.2);
    add(g, 's', m, 0, 0.74, 0.5, 0.95, 0.5, 0.72);
    add(g, 's', be, 0, 0.6, 0.53, 0.9, 0.34, 0.7);
    add(g, 'b', d, 0, 0.7, 0.66, 0.72, 0.03, 0.42);
    for (let i = 0; i < 16; i++) {
      const a = sr() * 6.3,
        r = sr() * 0.36;
      add(g, 'o', d, Math.cos(a) * r, 0.84 - r * 0.25, -0.12 + Math.sin(a) * r, 0.1 + sr() * 0.1, 0.07, 0.12);
    }
    for (const s of S2) {
      add(g, 's', m, s * 0.28, 1, 0.48, 0.32, 0.32, 0.32);
      add(g, 'o', ol, s * 0.32, 1.03, 0.56, 0.22, 0.22, 0.2);
      add(g, 'o', eb(0x0d0806, 1), s * 0.34, 1.04, 0.65, 0.14, 0.07, 0.06);
    }
    for (const s of S2) {
      const l = part(g, s * 0.42, 0.42, -0.35, { pe: s < 0 ? 0 : 1 });
      add(l, 's', m, s * 0.12, 0, 0.08, 0.42, 0.44, 0.8, 0.3);
      tube(
        l,
        m,
        [
          [s * 0.16, 0.05, 0.35],
          [s * 0.3, -0.22, 0],
          [s * 0.3, -0.34, 0.2],
        ],
        0.1,
        0.07,
        6,
        7,
      );
      for (const k of [-1, 0, 1])
        add(l, 'o', d, s * 0.3 + k * 0.1, -0.37, 0.36, 0.09, 0.06, 0.32, 0, k * 0.4);
    }
    for (const s of S2) {
      const l = part(g, s * 0.4, 0.45, 0.35, { pe: s < 0 ? 3 : 2 });
      tube(
        l,
        m,
        [
          [0, 0, 0],
          [s * 0.16, -0.2, 0.02],
          [s * 0.1, -0.4, 0.12],
        ],
        0.11,
        0.07,
        6,
        7,
      );
      for (const k of [-1, 0, 1])
        add(l, 'o', d, s * 0.1 + k * 0.08, -0.41, 0.22, 0.07, 0.06, 0.2, 0, k * 0.4);
    }
  }
  if (t.k == 'snake') {
    /* corrente de gomos: cada um gira um pouco e o corpo ondula */
    const be = M(0xd8cf8a),
      cb = part(g, 0, 0.2, 0.75, { cab: 0 });
    tube(
      cb,
      m,
      [
        [0, 0, -0.1],
        [0, 0.35, -0.12],
        [0, 0.72, 0.05],
        [0, 0.86, 0.22],
      ],
      0.17,
      0.13,
      10,
      10,
    );
    for (let i = 0; i < 5; i++)
      add(cb, 's', be, 0, 0.12 + i * 0.15, [0.03, 0, 0.03, 0.1, 0.17][i], 0.22, 0.15, 0.14);
    for (const s of S2) add(cb, 's', m, s * 0.13, 0.56, -0.02, 0.24, 0.5, 0.12);
    add(cb, 's', m, 0, 0.92, 0.36, 0.36, 0.24, 0.52);
    add(cb, 's', be, 0, 0.85, 0.38, 0.3, 0.14, 0.46);
    add(cb, 'x', eb(0xd02a3a, 1.2), 0, 0.86, 0.72, 0.03, 0.015, 0.26);
    for (const s of S2) {
      add(cb, 'o', eb(0xffc832, 2), s * 0.14, 0.97, 0.47, 0.08);
      add(cb, 'k', M(0xf6ecd2), s * 0.07, 0.77, 0.56, 0.035, 0.1, 0.035, 3.14);
      add(cb, 'x', eb(0xd02a3a, 1.2), s * 0.025, 0.86, 0.87, 0.02, 0.015, 0.09, 0, s * 0.5);
    }
    let q = g;
    const n = 9,
      c = 0.29;
    for (let i = 0; i < n; i++) {
      const l = part(q, 0, i ? 0 : 0.18, i ? -c : 0.68, { sn: i + 1 }),
        r = 0.2 * (1 - Math.pow(i / n, 2.2)) + 0.035;
      add(l, 's', m, 0, r - 0.2, -c / 2, r * 2, r * 1.8, c * 1.65);
      add(l, 'd', d, 0, r * 1.72 - 0.2, -c / 2, r * 1.3, r * 0.5, c * 0.9);
      q = l;
    }
  }
  if (['wolf', 'boar', 'cat', 'bear', 'mammoth', 'horse'].includes(t.k))
    quadrupede(g, t, { m, d, lt, part, S2 });
  return bake(g);
}

/* medidas de cada bicho de quatro patas: h altura do corpo, c comprimento, w largura, b altura do tronco,
   p grossura da perna, cy e cz lugar da cabeça, hr tamanho da cabeça, f focinho [largura, altura, comprimento] */
const QUAD = {
  wolf: { h: 1.05, c: 1.5, w: 0.56, b: 0.62, p: 0.1, cy: 1.5, cz: 1.05, hr: 0.44, f: [0.2, 0.18, 0.42] },
  boar: { h: 0.9, c: 1.5, w: 0.76, b: 0.86, p: 0.11, cy: 0.9, cz: 1, hr: 0.58, f: [0.28, 0.27, 0.5] },
  cat: { h: 1.02, c: 1.65, w: 0.58, b: 0.62, p: 0.12, cy: 1.38, cz: 1.1, hr: 0.5, f: [0.27, 0.2, 0.22] },
  bear: { h: 1.1, c: 1.6, w: 1, b: 1.05, p: 0.2, cy: 1.35, cz: 1.15, hr: 0.64, f: [0.28, 0.24, 0.36] },
  mammoth: { h: 1.5, c: 1.75, w: 1.15, b: 1.25, p: 0.23, cy: 1.95, cz: 1.15, hr: 0.9, f: [0.4, 0.4, 0.2] },
  horse: { h: 1.45, c: 1.75, w: 0.62, b: 0.7, p: 0.1, cy: 2.3, cz: 1.35, hr: 0.38, f: [0.22, 0.23, 0.5] },
};
function quadrupede(g, t, { m, d, lt, part, S2 }) {
  const q = QUAD[t.k],
    { h, c, w, b, p, cy, cz, hr, f } = q,
    k = t.k,
    pt = M(0x1c1512, { roughness: 0.35 }),
    mf = M(0xf2e6c8, { roughness: 0.4 }),
    lion = k == 'cat' && !t.v,
    /* tronco: peito, barriga e anca */
    tr = [
      [0, h + b * 0.04, c * 0.27, w, b, c * 0.56],
      [0, h, 0, w * 0.93, b * 0.9, c * 0.75],
      [0, h + b * 0.02, -c * 0.29, w * 0.96, b * 0.94, c * 0.52],
    ];
  for (const a of tr) add(g, 's', m, ...a);
  /* pescoço */
  const ng = k == 'horse' ? 0.24 : b * 0.34;
  tube(
    g,
    m,
    [
      [0, h + b * 0.12, c * 0.34],
      [0, (h + cy) / 2 + 0.1, (c * 0.42 + cz) / 2 - 0.05],
      [0, cy, cz - hr * 0.1],
    ],
    ng,
    k == 'horse' ? 0.15 : hr * 0.36,
    8,
    10,
  );
  /* cabeça */
  const hd = part(g, 0, cy, cz, { cab: k == 'horse' ? 0.6 : k == 'boar' ? 0.25 : 0 });
  hd.rotation.x = hd.userData.cab;
  add(hd, 's', m, 0, 0, 0, hr, hr * 0.92, hr);
  add(
    hd,
    'b',
    k == 'cat' || k == 'bear' || k == 'wolf' ? lt : m,
    0,
    -hr * 0.14,
    hr * 0.32 + f[2] / 2,
    f[0],
    f[1],
    f[2],
  );
  const nz = hr * 0.32 + f[2];
  if (k != 'mammoth') {
    add(
      hd,
      'b',
      d,
      0,
      -hr * 0.14 - f[1] * 0.5,
      hr * 0.28 + f[2] * 0.42,
      f[0] * 0.8,
      f[1] * 0.3,
      f[2] * 0.8,
      0.1,
    );
    add(
      hd,
      's',
      k == 'boar' ? M(0xb07a6a) : pt,
      0,
      -hr * 0.1 + f[1] * (k == 'boar' ? -0.1 : 0.22),
      nz,
      f[0] * (k == 'boar' ? 1.05 : 0.6),
      f[1] * (k == 'boar' ? 1 : 0.45),
      0.08,
    );
  }
  for (const s of S2) {
    const ol = t.boss ? eb(0xff3a1a, 3) : t.ag ? eb(0xffd23a, 2) : eb(0x140d0a, 1);
    add(hd, 'o', ol, s * hr * 0.33, hr * 0.13, hr * 0.37, hr * 0.15);
    if (k == 'wolf' || k == 'boar' || k == 'horse')
      add(
        hd,
        'k',
        k == 'boar' ? d : m,
        s * hr * 0.3,
        hr * 0.55,
        -hr * 0.12,
        hr * 0.28,
        hr * 0.62,
        hr * 0.16,
        -0.1,
        0,
        -s * 0.2,
      );
    else if (k != 'mammoth') {
      add(hd, 's', m, s * hr * 0.37, hr * 0.42, -hr * 0.05, hr * 0.32, hr * 0.32, hr * 0.14);
      add(hd, 's', d, s * hr * 0.37, hr * 0.42, 0, hr * 0.2, hr * 0.2, hr * 0.12);
    }
    if (k == 'boar')
      tube(
        hd,
        mf,
        [
          [s * 0.13, -0.16, nz - 0.16],
          [s * 0.24, -0.12, nz - 0.04],
          [s * 0.25, 0.1, nz],
        ],
        0.045,
        0.01,
        7,
        6,
      );
    else if (k != 'horse' && k != 'mammoth')
      add(hd, 'k', mf, s * f[0] * 0.34, -hr * 0.14 - f[1] * 0.55, nz - 0.07, 0.045, 0.13, 0.045, 3.14);
  }
  /* pernas: 2 de trás e 2 da frente, para o golpe levantar as da frente */
  [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].forEach(([x, z], pe) => {
    const y = h - b * 0.12,
      l = part(g, x * w * 0.3, y, z * c * 0.36, { pe }),
      jy = y * 0.52,
      jz = z < 0 ? -0.07 : 0.02,
      j = part(l, 0, -jy, jz, { jo: pe }),
      cs = k == 'horse';
    add(l, 's', m, x * 0.02, -0.02, 0, p * 3.3, b * 0.78, p * 4);
    tube(
      l,
      m,
      [
        [0, -b * 0.15, 0],
        [0, (-b * 0.15 - jy) / 2, jz / 2],
        [0, -jy, jz],
      ],
      p * 1.25,
      p * 1.02,
      5,
      8,
    );
    add(j, 's', m, 0, 0, 0, p * 2.06);
    tube(
      j,
      m,
      [
        [0, 0, 0],
        [0, (jy - y) / 2, -jz / 2],
        [0, jy - y + 0.1, -jz],
      ],
      p * 1.02,
      p * 0.8,
      5,
      8,
    );
    if (k == 'mammoth' || cs || k == 'boar')
      add(j, 't', pt, 0, jy - y + 0.07, 0.01 - jz, p * 2.3, 0.15, p * 2.4);
    else {
      add(j, 's', m, 0, jy - y + 0.07, p * 0.6 - jz, p * 2.1, 0.17, p * 3);
      for (const i of [-1, 0, 1])
        add(j, 'k', pt, i * p * 0.55, jy - y + 0.05, p * 2.05 - jz, 0.04, 0.12, 0.04, 1.7);
    }
  });
  /* rabo */
  {
    const l = part(g, 0, h + b * 0.22, -c * 0.52, { tl: 1 });
    if (k == 'wolf') {
      tube(
        l,
        m,
        [
          [0, 0, 0.08],
          [0, -0.1, -0.3],
          [0, -0.35, -0.62],
        ],
        0.1,
        0.07,
        7,
        7,
      );
      fur(l, m, 46, [0, -0.2, -0.42], [0.09, 0.15, 0.3], 0.2, 0.09, () => 1, 1.2);
    } else if (k == 'cat') {
      tube(
        l,
        m,
        [
          [0, 0, 0.08],
          [0, -0.3, -0.3],
          [0, -0.45, -0.65],
          [0, -0.2, -0.95],
        ],
        0.07,
        0.045,
        12,
        7,
      );
      add(l, 's', lion ? M(0x4a2a18) : pt, 0, -0.17, -0.98, lion ? 0.2 : 0.11, lion ? 0.2 : 0.14, 0.24);
    } else if (k == 'horse')
      for (let i = 0; i < 7; i++)
        tube(
          l,
          M(0x2a1a12),
          [
            [0, 0, 0.06],
            [(i - 3) * 0.03, -0.1, -0.2],
            [(i - 3) * 0.045, -0.8 - (i % 3) * 0.1, -0.26],
          ],
          0.06,
          0.02,
          7,
          5,
        );
    else
      tube(
        l,
        m,
        [
          [0, 0, 0.08],
          [0, -0.14, -0.12],
          [0, -0.34, -0.14],
        ],
        k == 'bear' ? 0.13 : 0.05,
        0.03,
        5,
        6,
      );
  }
  const pelo = (mt, n, a, len, lg, ok) =>
    fur(g, mt, n, a.slice(0, 3), [a[3] * 0.48, a[4] * 0.48, a[5] * 0.48], len, lg, ok, 1.3);
  if (k == 'wolf') {
    pelo(d, 70, tr[0], 0.2, 0.08, (x, y) => y > 0.2);
    pelo(d, 50, tr[1], 0.16, 0.07, (x, y) => y > 0.5);
    fur(g, lt, 60, [0, (h + cy) / 2, c * 0.45], [0.22, 0.28, 0.24], 0.22, 0.09, () => 1, 1);
  }
  if (k == 'boar') {
    pelo(d, 80, tr[0], 0.15, 0.05, (x, y) => y > 0);
    for (let i = 0; i < 15; i++)
      add(g, 'k', pt, 0, h + b * 0.5 + 0.06, c * 0.42 - i * 0.08, 0.05, 0.28 - i * 0.008, 0.1, -0.5);
  }
  if (k == 'cat' && t.v)
    for (const [ax, ay, az, sx, sy, sz] of tr)
      for (let i = 0; i < 34; i++) {
        const y = -0.1 + sr() * 1.05,
          a = sr() * 6.283,
          r = Math.sqrt(Math.max(0, 1 - y * y));
        add(
          g,
          'o',
          pt,
          ax + (Math.cos(a) * r * sx) / 2,
          ay + (y * sy) / 2,
          az + (Math.sin(a) * r * sz) / 2,
          0.1,
          0.1,
          0.12,
        );
      }
  if (lion) {
    const ju = M(0x6a3a1c),
      j2 = M(0x8f5426);
    fur(g, ju, 150, [0, cy - 0.1, cz - 0.25], [0.3, 0.38, 0.22], 0.34, 0.14, (x, y, z) => z < 0.5, 0.7);
    fur(
      g,
      j2,
      70,
      [0, cy, cz - 0.08],
      [0.27, 0.3, 0.12],
      0.24,
      0.12,
      (x, y, z) => z < 0.35 && Math.hypot(x, y) > 0.7,
      0,
    );
  }
  if (k == 'bear') {
    add(g, 's', m, 0, h + b * 0.32, c * 0.24, w * 0.75, b * 0.6, c * 0.42);
    for (const a of tr) pelo(d, 60, a, 0.17, 0.1, (x, y) => y > -0.3);
  }
  if (k == 'mammoth') {
    const pl = M(0x4a3020);
    add(hd, 's', m, 0, hr * 0.42, -0.05, hr * 0.8, hr * 0.6, hr * 0.8);
    fur(hd, pl, 40, [0, hr * 0.5, -0.05], [0.3, 0.25, 0.3], 0.24, 0.1, (x, y) => y > 0.2, 0.8);
    add(g, 's', m, 0, h + b * 0.38, c * 0.2, w * 0.8, b * 0.62, c * 0.5);
    for (const a of tr) pelo(pl, 80, a, 0.24, 0.11, (x, y) => y > 0);
    /* franja de pelo comprido na barriga */
    for (let i = 0; i < 26; i++)
      for (const s of S2)
        add(
          g,
          'k',
          i % 2 ? pl : m,
          s * w * 0.44,
          h - b * 0.38,
          c * 0.45 - i * c * 0.037,
          0.13,
          0.62,
          0.13,
          3.14,
        );
    tube(
      hd,
      m,
      [
        [0, -0.05, 0.35],
        [0, -0.5, 0.62],
        [0, -1.05, 0.6],
        [0, -1.35, 0.85],
      ],
      0.2,
      0.08,
      14,
      9,
    );
    for (const s of S2) {
      tube(
        hd,
        mf,
        [
          [s * 0.25, -0.3, 0.3],
          [s * 0.45, -0.85, 0.75],
          [s * 0.42, -0.75, 1.35],
          [s * 0.15, -0.3, 1.6],
        ],
        0.1,
        0.025,
        16,
        8,
      );
      add(hd, 's', m, s * 0.5, -0.02, -0.12, 0.16, 0.6, 0.46, 0, s * 0.35);
    }
  }
  if (k == 'horse') {
    const cr = M(0x2a1a12),
      sl = M(0x6b2a22),
      co = M(0x3b2418);
    for (let i = 0; i < 12; i++) {
      const u = i / 11;
      add(g, 'b', cr, 0, 1.78 + u * 0.72, 0.5 + u * 0.72, 0.09, 0.3, 0.2, -0.7);
    }
    add(hd, 'k', cr, 0, hr * 0.42, 0.14, 0.12, 0.3, 0.1, 2.2);
    add(g, 's', sl, 0, h + b * 0.16, -0.05, w * 1.06, b * 0.86, 0.86);
    add(g, 'b', co, 0, h + b * 0.53, -0.05, 0.42, 0.12, 0.66);
    add(g, 'b', co, 0, h + b * 0.64, 0.25, 0.24, 0.2, 0.1);
    add(g, 'b', co, 0, h + b * 0.66, -0.36, 0.38, 0.22, 0.1);
    for (const s of S2) {
      add(g, 'b', co, s * w * 0.55, h - 0.1, 0.05, 0.04, 0.5, 0.07);
      add(g, 'q', goldM, s * w * 0.56, h - 0.4, 0.05, 0.2, 0.2, 0.3, 0, 1.571);
      tube(
        g,
        co,
        [
          [s * 0.13, cy - 0.15, cz + 0.28],
          [s * 0.3, 1.95, 0.75],
          [s * 0.1, h + b * 0.75, 0.22],
        ],
        0.018,
        0.018,
        8,
        5,
      );
    }
    add(hd, 'q', co, 0, -hr * 0.14, hr * 0.62, 0.27, 0.27, 0.35);
  }
}
