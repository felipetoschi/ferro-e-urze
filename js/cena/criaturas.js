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
    /* pelo claro pede sombra clara */
    d = M(dk(t.ser && t.c > 0xc00000 ? 0.82 : 0.55)),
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
    /* a rainha tem coroa de espinhos e o abdome maior */
    if (t.v) {
      add(g, 's', d, 0, 0.9, -0.85, 1.4, 1.2, 1.5);
      for (let i = 0; i < 7; i++)
        add(
          g,
          'k',
          M(0xe0b860, { roughness: 0.4 }),
          (i - 3) * 0.09,
          0.88 - Math.abs(i - 3) * 0.035,
          0.34,
          0.07,
          0.42 - Math.abs(i - 3) * 0.05,
          0.07,
          -0.25,
          0,
          (3 - i) * 0.16,
        );
    }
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
  if (t.k == 'ninho') {
    /* v 0: casulos de teia; v 1: ovos em um monte de lama. Não tem peça que se move */
    const o = new T.Group(),
      cl0 = t.v ? M(0x4a3a26) : M(0xd8d4dc, { roughness: 0.95 }),
      ov = t.v ? M(0xa8b070, { roughness: 0.3 }) : M(0xb8b0c4);
    g.add(o);
    add(o, 'h', cl0, 0, 0, 0, 2.7, t.v ? 1 : 1.3, 2.7);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        q = 0.35 + (i % 4) * 0.22,
        h = t.v ? 0.5 : 0.85;
      add(
        o,
        's',
        ov,
        Math.cos(a) * q,
        h - q * 0.25,
        Math.sin(a) * q,
        0.44,
        t.v ? 0.56 : 0.72,
        0.44,
        a * 0.1,
        a,
      );
      if (i % 3 == 0)
        add(
          o,
          'o',
          eb(t.v ? 0xb8f05a : 0xc8a0ff, 1.3),
          Math.cos(a) * q * 1.25,
          h,
          Math.sin(a) * q * 1.25,
          0.14,
        );
    }
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785;
      tube(
        o,
        t.v ? M(0x5c4a30) : cl0,
        [
          [Math.cos(a) * 1, 0.4, Math.sin(a) * 1],
          [Math.cos(a) * 1.6, 0.15, Math.sin(a) * 1.6],
          [Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2],
        ],
        t.v ? 0.12 : 0.06,
        0.03,
        5,
        5,
      );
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
  if (t.k == 'centipede') {
    /* gomos de casca com brasa nas juntas e um par de patas em cada um */
    const casca = M(t.c, { roughness: 0.35 }),
      esc = M(dk(0.5), { roughness: 0.4 }),
      br = eb(0xff7a1e, 2),
      pt = M(0xd08a3a, { roughness: 0.5 }),
      cb = part(g, 0, 0.42, 0.95, { cab: 0 });
    add(cb, 's', casca, 0, 0.06, 0.1, 0.62, 0.42, 0.66);
    add(cb, 's', esc, 0, 0.16, 0.02, 0.5, 0.3, 0.5);
    for (const s of S2) {
      add(cb, 'o', eb(0xffd23a, 2.2), s * 0.19, 0.16, 0.34, 0.11);
      tube(
        cb,
        esc,
        [
          [s * 0.2, 0, 0.3],
          [s * 0.34, -0.05, 0.58],
          [s * 0.08, -0.08, 0.76],
        ],
        0.08,
        0.015,
        7,
        6,
      );
      tube(
        cb,
        pt,
        [
          [s * 0.12, 0.18, 0.36],
          [s * 0.42, 0.55, 0.75],
          [s * 0.7, 0.42, 1.15],
        ],
        0.03,
        0.01,
        8,
        5,
      );
    }
    let q = g;
    const n = 9,
      c = 0.33;
    for (let i = 0; i < n; i++) {
      const l = part(q, 0, i ? 0 : 0.4, i ? -c : 0.72, { sn: i + 1 }),
        r = 0.3 * (1 - Math.pow(i / n, 2.4) * 0.6);
      add(l, 's', i % 2 ? casca : esc, 0, 0, -c / 2, r * 2.1, r * 1.35, c * 1.5);
      add(l, 's', casca, 0, r * 0.35, -c / 2, r * 1.7, r * 0.9, c * 1.05);
      add(l, 's', br, 0, 0, -c, r * 1.75, r * 1.15, 0.07);
      for (const s of S2) {
        const p = part(l, s * r * 0.9, -0.04, -c / 2, { y: 1 });
        tube(
          p,
          pt,
          [
            [0, 0, 0],
            [s * 0.26, 0.16, 0.02],
            [s * 0.46, -0.34, -0.05],
          ],
          0.05,
          0.014,
          7,
          5,
        );
      }
      q = l;
    }
    for (const s of S2)
      tube(
        q,
        esc,
        [
          [s * 0.06, 0, -c],
          [s * 0.2, 0.05, -c - 0.3],
          [s * 0.3, 0.16, -c - 0.6],
        ],
        0.05,
        0.012,
        6,
        5,
      );
  }
  if (t.k == 'bat') {
    /* fica no ar: o corpo já nasce alto e as asas são peças que batem */
    const y = 1.5,
      pele = M(dk(0.45), { roughness: 0.9 }),
      os = M(dk(0.8));
    add(g, 's', m, 0, y, 0, 0.5, 0.56, 0.7);
    fur(g, d, 46, [0, y, 0], [0.24, 0.26, 0.33], 0.16, 0.08, () => 1, 0.8);
    fur(g, lt, 20, [0, y + 0.02, 0.22], [0.2, 0.2, 0.14], 0.14, 0.08, (x, yy, z) => z > 0, 0);
    const hd = part(g, 0, y + 0.2, 0.42, { cab: 0 });
    add(hd, 's', m, 0, 0, 0, 0.42, 0.4, 0.4);
    add(hd, 's', lt, 0, -0.06, 0.2, 0.2, 0.15, 0.16);
    add(hd, 'o', d, 0, 0, 0.27, 0.1, 0.1, 0.05);
    for (const s of S2) {
      add(hd, 'k', m, s * 0.16, 0.34, -0.04, 0.24, 0.56, 0.1, -0.15, 0, -s * 0.28);
      add(hd, 'k', M(0xb0707a), s * 0.16, 0.31, 0.005, 0.15, 0.42, 0.07, -0.15, 0, -s * 0.28);
      add(hd, 'o', eb(0xff4a2a, 2.4), s * 0.12, 0.06, 0.17, 0.09);
      add(hd, 'k', M(0xf6ecd2), s * 0.05, -0.15, 0.25, 0.04, 0.13, 0.04, 3.14);
      tube(
        g,
        d,
        [
          [s * 0.1, y - 0.22, -0.12],
          [s * 0.12, y - 0.45, -0.16],
        ],
        0.05,
        0.03,
        3,
        5,
      );
      /* asa: braço, três dedos e a pele recortada entre eles */
      const a = part(g, s * 0.2, y + 0.1, 0.1, { as: s }),
        D3 = [
          [1.75, 0.1, 0.25],
          [1.6, -0.05, -0.55],
          [0.95, -0.05, -0.95],
          [0.05, -0.05, -0.55],
        ];
      tube(
        a,
        os,
        [
          [0, 0, 0],
          [s * 0.45, 0.22, 0.2],
          [s * 0.8, 0.2, 0.3],
        ],
        0.06,
        0.045,
        6,
        6,
      );
      for (const [x, yy, z] of D3.slice(0, 3))
        tube(
          a,
          os,
          [
            [s * 0.8, 0.2, 0.3],
            [s * (0.8 + x) * 0.52, 0.18, (0.3 + z) * 0.55],
            [s * x, yy, z],
          ],
          0.035,
          0.014,
          6,
          5,
        );
      add(a, 'k', M(0xf6ecd2), s * 0.84, 0.3, 0.36, 0.06, 0.16, 0.06);
      const P = [],
        o = [s * 0.8, 0.19, 0.3],
        L = [[0, 0, 0.1], o];
      for (let i = 0; i < 3; i++) {
        const [b, c] = [D3[i], D3[i + 1]],
          k = [(b[0] + c[0]) * 0.46, (b[1] + c[1]) / 2 + 0.03, ((b[2] + c[2]) / 2) * 0.82];
        for (const t3 of [
          [o, [s * b[0], b[1], b[2]], [s * k[0], k[1], k[2]]],
          [o, [s * k[0], k[1], k[2]], [s * c[0], c[1], c[2]]],
        ])
          P.push(t3);
      }
      P.push([L[0], L[1], [s * D3[3][0], D3[3][1], D3[3][2]]]);
      const v = P.flatMap((q) => (s > 0 ? q : [q[0], q[2], q[1]])).flat(),
        q = new T.BufferGeometry();
      /* duas faces, para aparecer por cima e por baixo */
      const w = [];
      for (let i = 0; i < v.length; i += 9)
        w.push(...v.slice(i, i + 3), ...v.slice(i + 6, i + 9), ...v.slice(i + 3, i + 6));
      q.setAttribute('position', new T.Float32BufferAttribute([...v, ...w], 3));
      q.computeVertexNormals();
      q.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(((v.length * 2) / 3) * 2), 2));
      add(a, q, pele, 0, 0, 0);
    }
  }
  if (t.k == 'scorpion') {
    const casca = M(t.c, { roughness: 0.35 }),
      esc = M(dk(0.5), { roughness: 0.35 }),
      fer = M(0x1c1210, { roughness: 0.25 });
    add(g, 's', casca, 0, 0.42, 0.42, 0.86, 0.42, 0.8);
    add(g, 's', esc, 0, 0.56, 0.44, 0.5, 0.2, 0.5);
    for (let i = 0; i < 6; i++) {
      const w = 0.92 - Math.abs(i - 1.5) * 0.09;
      add(g, 's', i % 2 ? casca : esc, 0, 0.43, 0.14 - i * 0.2, w, 0.4, 0.3);
    }
    for (const s of S2) {
      add(g, 'o', eb(0xffc832, 2), s * 0.1, 0.63, 0.66, 0.09);
      add(g, 'o', eb(0xffc832, 2), s * 0.26, 0.55, 0.72, 0.06);
      add(g, 'k', fer, s * 0.1, 0.36, 0.86, 0.12, 0.2, 0.12, 1.9);
      for (let i = 0; i < 4; i++) {
        const l = part(g, s * 0.34, 0.42, 0.42 - i * 0.24, { y: 1 }),
          z = (1.3 - i) * 0.34;
        tube(
          l,
          esc,
          [
            [0, 0, 0],
            [s * 0.36, 0.34, z * 0.5],
            [s * 0.6, 0.24, z * 0.85],
          ],
          0.07,
          0.05,
          6,
          6,
        );
        tube(
          l,
          casca,
          [
            [s * 0.58, 0.26, z * 0.83],
            [s * 0.82, -0.08, z * 1.1],
            [s * 0.92, -0.42, z * 1.2],
          ],
          0.055,
          0.014,
          6,
          6,
        );
      }
      /* pinça */
      const p = part(g, s * 0.34, 0.45, 0.68, { pz: s });
      tube(
        p,
        casca,
        [
          [0, 0, 0],
          [s * 0.34, 0.1, 0.16],
          [s * 0.42, 0.06, 0.46],
        ],
        0.09,
        0.08,
        7,
        7,
      );
      add(p, 's', casca, s * 0.38, 0.07, 0.68, 0.34, 0.26, 0.5, 0, -s * 0.15);
      tube(
        p,
        esc,
        [
          [s * 0.5, 0.07, 0.84],
          [s * 0.56, 0.07, 1.1],
          [s * 0.38, 0.07, 1.3],
        ],
        0.085,
        0.018,
        7,
        6,
      );
      tube(
        p,
        esc,
        [
          [s * 0.27, 0.07, 0.84],
          [s * 0.2, 0.07, 1.05],
          [s * 0.3, 0.07, 1.22],
        ],
        0.07,
        0.016,
        7,
        6,
      );
    }
    /* cauda em gomos: sobe e curva por cima do corpo */
    let q = g;
    for (let i = 0; i < 6; i++) {
      const l = part(q, 0, i ? 0 : 0.45, i ? -0.34 : -0.9, { cd: i + 1 });
      add(l, 's', i % 2 ? esc : casca, 0, 0, -0.17, 0.34 - i * 0.025, 0.32 - i * 0.02, 0.44);
      q = l;
    }
    add(q, 's', casca, 0, 0, -0.42, 0.3, 0.3, 0.34);
    tube(
      q,
      fer,
      [
        [0, 0, -0.52],
        [0, 0.1, -0.72],
        [0, 0.02, -0.92],
      ],
      0.09,
      0.012,
      7,
      7,
    );
    add(q, 'o', eb(0x9aff5a, 1.6), 0, 0.02, -0.92, 0.07);
  }
  if (t.k == 'worm') {
    /* coluna de gomos de pedra saindo do chão; a boca fica no alto */
    const pd = M(t.c, { roughness: 0.95 }),
      pe = M(dk(0.6), { roughness: 0.95 }),
      car = M(0x8a2a22, { roughness: 0.4 }),
      br = eb(0xff6a2a, 1.8);
    let q = g;
    const n = 7,
      c = 0.5;
    for (let i = 0; i < n; i++) {
      const l = part(q, 0, i ? c : -0.5, 0, { vm: i + 1 }),
        r = 0.72 - i * 0.035;
      add(l, 's', car, 0, c / 2, 0, r * 1.75, c * 1.5, r * 1.75);
      for (let k = 0; k < 9; k++) {
        const a = k * 0.698 + i * 0.35;
        add(
          l,
          k % 2 ? 'r' : 'r2',
          k % 3 ? pd : pe,
          Math.sin(a) * r * 0.86,
          c * 0.5,
          Math.cos(a) * r * 0.86,
          r * 0.78,
          c * 1.12,
          r * 0.62,
          0,
          a,
        );
      }
      for (const a of [0.5, 2.6, 4.7])
        add(l, 'd', br, Math.sin(a + i) * r * 1.02, c * 0.95, Math.cos(a + i) * r * 1.02, 0.13, 0.24, 0.13);
      if (i % 2)
        for (let k = 0; k < 5; k++)
          add(
            l,
            'k',
            pe,
            Math.sin(k * 1.257) * r * 1.1,
            c * 0.6,
            Math.cos(k * 1.257) * r * 1.1,
            0.2,
            0.5,
            0.2,
            Math.cos(k * 1.257) * 0.9,
            0,
            -Math.sin(k * 1.257) * 0.9,
          );
      q = l;
    }
    const hd = part(q, 0, c, 0, { cab: 0.5 });
    add(hd, 's', pd, 0, 0.1, 0, 1.3, 0.6, 1.3);
    for (let k = 0; k < 10; k++) {
      const a = k * 0.628;
      add(
        hd,
        k % 2 ? 'r' : 'r2',
        k % 2 ? pd : pe,
        Math.sin(a) * 0.56,
        0.3,
        Math.cos(a) * 0.56,
        0.5,
        0.75,
        0.4,
        0,
        a,
      );
      /* dentes em duas voltas, virados para dentro */
      add(
        hd,
        'k',
        M(0xe8dcc0),
        Math.sin(a) * 0.45,
        0.72,
        Math.cos(a) * 0.45,
        0.13,
        0.5,
        0.13,
        -Math.cos(a) * 0.5,
        0,
        Math.sin(a) * 0.5,
      );
      add(
        hd,
        'k',
        M(0xe8dcc0),
        Math.sin(a + 0.3) * 0.3,
        0.6,
        Math.cos(a + 0.3) * 0.3,
        0.09,
        0.34,
        0.09,
        -Math.cos(a + 0.3) * 0.6,
        0,
        Math.sin(a + 0.3) * 0.6,
      );
    }
    add(hd, 's', car, 0, 0.42, 0, 1, 0.5, 1);
    add(hd, 's', br, 0, 0.6, 0, 0.42, 0.24, 0.42);
  }
  if (QUAD[t.k]) quadrupede(g, t, { m, d, lt, part, S2 });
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
  buffalo: { h: 1.2, c: 1.8, w: 0.98, b: 1.08, p: 0.15, cy: 1.3, cz: 1.3, hr: 0.56, f: [0.34, 0.3, 0.34] },
  gator: { h: 0.5, c: 2, w: 0.86, b: 0.5, p: 0.12, cy: 0.52, cz: 1.25, hr: 0.46, f: [0.38, 0.17, 0.95] },
  mole: { h: 0.66, c: 1.3, w: 1, b: 0.96, p: 0.13, cy: 0.62, cz: 0.9, hr: 0.66, f: [0.22, 0.2, 0.4] },
  ram: { h: 0.98, c: 1.35, w: 0.74, b: 0.8, p: 0.1, cy: 1.42, cz: 0.98, hr: 0.4, f: [0.22, 0.22, 0.32] },
  elk: { h: 1.55, c: 1.75, w: 0.78, b: 0.92, p: 0.11, cy: 2.3, cz: 1.35, hr: 0.4, f: [0.24, 0.24, 0.52] },
  horse: { h: 1.45, c: 1.75, w: 0.62, b: 0.7, p: 0.1, cy: 2.3, cz: 1.35, hr: 0.38, f: [0.22, 0.23, 0.5] },
};
function quadrupede(g, t, { m, d, lt, part, S2 }) {
  const q = QUAD[t.k],
    { h, c, w, b, p, cy, cz, hr, f } = q,
    k = t.k,
    pt = M(0x1c1512, { roughness: 0.35 }),
    mf = M(0xf2e6c8, { roughness: 0.4 }),
    lion = k == 'cat' && !t.v,
    /* chifrudos: carneiro e alce */
    ch = k == 'ram' || k == 'elk',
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
  const hd = part(g, 0, cy, cz, { cab: k == 'horse' ? 0.6 : k == 'boar' || k == 'buffalo' || ch ? 0.25 : 0 });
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
      k == 'boar' || k == 'mole' ? M(k == 'mole' ? 0xe08a96 : 0xb07a6a) : pt,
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
    if (k != 'mole') add(hd, 'o', ol, s * hr * 0.33, hr * 0.13, hr * 0.37, hr * 0.15);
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
    else if (k == 'buffalo' || ch)
      add(hd, 's', m, s * hr * 0.62, hr * 0.16, -hr * 0.12, hr * 0.5, hr * 0.18, hr * 0.24, 0, 0, -s * 0.3);
    else if (k != 'mammoth' && k != 'gator' && k != 'mole') {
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
    else if (!ch && k != 'horse' && k != 'mammoth' && k != 'buffalo' && k != 'gator')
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
    if (k == 'mammoth' || cs || k == 'boar' || k == 'buffalo' || ch)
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
    } else if (k == 'gator') {
      tube(
        l,
        m,
        [
          [0, -0.05, 0.2],
          [0, -0.12, -0.6],
          [0, -0.26, -1.3],
          [0.1, -0.34, -1.9],
        ],
        0.3,
        0.05,
        12,
        9,
      );
      for (let i = 0; i < 11; i++)
        for (const s of i > 6 ? [0] : S2)
          add(l, 'k', d, s * (0.13 - i * 0.012), 0.16 - i * 0.045, 0.05 - i * 0.17, 0.09, 0.22, 0.15, -0.35);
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
  if (k == 'buffalo') {
    /* corcova, topete e chifres que descem e sobem */
    add(g, 's', m, 0, h + b * 0.38, c * 0.26, w * 0.82, b * 0.6, c * 0.44);
    pelo(d, 80, tr[0], 0.18, 0.1, (x, y) => y > -0.1);
    fur(g, d, 60, [0, (h + cy) / 2 + 0.1, c * 0.46], [0.3, 0.36, 0.22], 0.24, 0.1, () => 1, 0.9);
    fur(hd, d, 34, [0, hr * 0.42, 0.02], [0.2, 0.12, 0.2], 0.2, 0.09, (x, y) => y > 0, 0.8);
    const cb = M(0x2b2420, { roughness: 0.35 });
    add(hd, 's', cb, 0, hr * 0.46, 0.06, hr * 1.05, hr * 0.3, hr * 0.4);
    for (const s of S2)
      tube(
        hd,
        cb,
        [
          [s * 0.2, hr * 0.46, 0.06],
          [s * 0.56, hr * 0.28, 0.04],
          [s * 0.82, hr * 0.6, 0.1],
          [s * 0.7, hr * 1.25, 0.2],
        ],
        0.12,
        0.022,
        14,
        8,
      );
  }
  if (k == 'ram') {
    /* lã e chifres enrolados */
    for (const a of tr) pelo(lt, 90, a, 0.13, 0.13, (x, y) => y > -0.5);
    fur(g, lt, 50, [0, (h + cy) / 2, c * 0.46], [0.2, 0.26, 0.2], 0.14, 0.12, () => 1, 0.8);
    const cm = M(0x8a7350, { roughness: 0.5 });
    for (const s of S2)
      tube(
        hd,
        cm,
        [0, 1, 2, 3, 4, 5, 6].map((i) => {
          const a = 1.9 + i * 0.95,
            r = 0.34 - i * 0.022;
          return [s * (0.14 + i * 0.055), 0.1 + Math.sin(a) * r, -0.08 - Math.cos(a) * r * -1];
        }),
        0.115,
        0.03,
        18,
        8,
      );
  }
  if (k == 'elk') {
    /* corcova, barba e galhada; no chefe ela é de gelo */
    add(g, 's', m, 0, h + b * 0.3, c * 0.24, w * 0.8, b * 0.6, c * 0.42);
    pelo(d, 70, tr[0], 0.2, 0.09, (x, y) => y > 0);
    fur(g, d, 70, [0, (h + cy) / 2, c * 0.5], [0.2, 0.42, 0.24], 0.26, 0.1, () => 1, 1.1);
    for (let i = 0; i < 5; i++)
      add(hd, 'k', d, 0, -hr * 0.75 - (i % 2) * 0.05, 0.02 + i * 0.05, 0.1, 0.34, 0.1, 3.14);
    const gm = t.boss ? eb(0x8fdcff, 1.5) : M(0xcbb592, { roughness: 0.5 }),
      haste = (...p) => tube(hd, gm, p, 0.065, 0.02, 8, 6);
    for (const s of S2) {
      haste(
        [s * 0.12, hr * 0.5, -0.05],
        [s * 0.5, 0.45, -0.12],
        [s * 0.95, 0.62, -0.02],
        [s * 1.25, 1.1, 0.1],
      );
      for (const [x, y, z, a] of [
        [0.42, 0.4, -0.1, 0.35],
        [0.66, 0.52, -0.08, 0.5],
        [0.9, 0.62, -0.03, 0.55],
        [1.1, 0.82, 0.05, 0.4],
      ])
        haste([s * x, y, z], [s * (x + 0.05), y + a * 0.6, z + 0.1], [s * (x + 0.02), y + a, z + 0.22]);
      haste([s * 0.2, 0.3, -0.05], [s * 0.26, 0.38, 0.25], [s * 0.22, 0.55, 0.42]);
    }
  }
  if (k == 'gator') {
    /* placas nas costas, mandíbula e dentes */
    for (let i = 0; i < 9; i++)
      for (const s of [-1.5, -0.5, 0.5, 1.5])
        add(
          g,
          'k',
          i % 2 ? d : m,
          s * 0.17,
          h + b * 0.5 - Math.abs(s) * 0.05,
          c * 0.42 - i * 0.21,
          0.13,
          0.16,
          0.2,
          -0.3,
        );
    add(hd, 'b', lt, 0, -hr * 0.42, hr * 0.3 + f[2] * 0.46, f[0] * 0.88, 0.09, f[2] * 0.96, 0.07);
    for (const s of S2) {
      add(hd, 's', m, s * hr * 0.3, hr * 0.34, hr * 0.14, 0.2, 0.2, 0.24);
      add(hd, 'o', eb(0xffd23a, 2.2), s * hr * 0.42, hr * 0.38, hr * 0.26, 0.09, 0.12, 0.09);
      add(hd, 's', d, s * 0.09, 0.05, nz - 0.07, 0.13, 0.1, 0.15);
      for (let i = 0; i < 7; i++)
        add(hd, 'k', mf, s * f[0] * 0.47, -hr * 0.3, hr * 0.45 + i * 0.12, 0.05, 0.13, 0.05, 3.14);
    }
  }
  if (k == 'mole') {
    /* pelo curto, focinho em estrela e unhas de cavar */
    for (const a of tr) pelo(d, 70, a, 0.1, 0.06, (x, y) => y > -0.2);
    const es = M(0xe08a96);
    for (let i = 0; i < 11; i++) {
      const a = i * 0.571;
      add(
        hd,
        'k',
        es,
        Math.sin(a) * 0.15,
        -0.04 + Math.cos(a) * 0.15,
        nz + 0.03,
        0.06,
        0.22,
        0.06,
        Math.cos(a) * 1.3,
        0,
        -Math.sin(a) * 1.3,
      );
    }
    g.children
      .filter((l) => l.userData.pe > 1)
      .forEach((l) => {
        const j = l.children.find((o) => o.userData.jo !== undefined),
          y = (h - b * 0.12) * 0.52 - (h - b * 0.12);
        add(j, 's', es, 0, y + 0.1, 0.12, 0.42, 0.18, 0.4);
        for (let i = -2; i < 3; i++)
          add(j, 'k', mf, i * 0.085, y + 0.08, 0.42, 0.075, 0.4, 0.075, 1.75, 0, -i * 0.14);
      });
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
