/* humanos */
const skin = M(0xc98a62, { roughness: 0.6 }),
  dark = M(0x33241f, { roughness: 0.8 }),
  hair = M(0x2e1d15);
const armM = (c) => {
  const m = new T.MeshStandardMaterial({
    color: C(c),
    roughness: 0.5,
    metalness: 0.2,
    bumpMap: noiT,
    bumpScale: 0.008,
    envMapIntensity: 1.1,
  });
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = uT;
    s.fragmentShader =
      'uniform float uT;\n' +
      s.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        'float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.7);totalEmissiveRadiance*=.14+2.6*fr*(.75+.25*sin(uT*3.+vViewPosition.y*4.));',
      );
  };
  return m;
};
const capeG = new T.PlaneGeometry(1.05, 1.5, 8, 12);
{
  const p = capeG.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) - 0.75,
      t = -y / 1.5;
    p.setXYZ(
      i,
      p.getX(i) * (0.68 + t * 0.5),
      y,
      -0.05 - t * 0.16 + Math.abs(p.getX(i)) * 0.12 * (1 - t) + Math.sin(p.getX(i) * 14) * 0.03 * t,
    );
  }
  capeG.computeVertexNormals();
}
function human(cs) {
  const g = new T.Group(),
    mt = {};
  for (const k of ['elmo', 'peito', 'calca', 'luvas', 'botas', 'arma', 'escudo', 'manto'])
    mt[k] = armM(cs[k] || 0x6d5160);
  mt.manto.side = 2;
  {
    const m = mt.manto;
    m.onBeforeCompile = (s) => {
      s.uniforms.uT = uT;
      s.vertexShader =
        'uniform float uT;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nfloat ck=-position.y;transformed.z+=(sin(uT*3.4+position.y*4.+position.x*2.5)*.07-.03)*ck;transformed.x+=sin(uT*2.1+position.y*3.)*.03*ck;',
        );
    };
    m.customProgramCacheKey = () => 'capa';
  }
  const pd = [],
    b = grp(g, 0, 1.05, 0),
    P = mt.peito;
  lathe(
    b,
    P,
    [
      [0.0, -0.02],
      [0.27, 0],
      [0.29, 0.12],
      [0.27, 0.22],
      [0.36, 0.5],
      [0.4, 0.68],
      [0.33, 0.84],
      [0.16, 0.9],
      [0, 0.9],
    ],
    0,
    0,
    0,
    1,
    1,
    0.68,
    22,
  );
  add(b, 's', P, -0.16, 0.6, 0.13, 0.36, 0.34, 0.3);
  add(b, 's', P, 0.16, 0.6, 0.13, 0.36, 0.34, 0.3);
  for (let i = 0; i < 3; i++) add(b, 'b', P, 0, 0.33 - i * 0.11, 0.17, 0.4 - i * 0.03, 0.1, 0.12);
  lathe(
    b,
    dark,
    [
      [0.285, -0.06],
      [0.31, 0],
      [0.285, 0.07],
    ],
    0,
    0,
    0,
    1,
    1,
    0.72,
    22,
  );
  add(b, 'b', goldM, 0, 0, 0.225, 0.16, 0.15, 0.06);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + 0.45;
    add(
      b,
      'b',
      i % 2 ? mt.calca : dark,
      Math.sin(a) * 0.27,
      -0.18,
      Math.cos(a) * 0.2,
      0.2,
      0.32,
      0.06,
      -Math.cos(a) * 0.18,
      a,
      Math.sin(a) * 0.18,
    );
  }
  const hd = grp(b, 0, 1.08, 0);
  add(hd, 'c', skin, 0, -0.2, 0, 0.2, 0.2, 0.2);
  add(hd, 's', skin, 0, 0.02, 0.01, 0.4, 0.5, 0.44);
  add(hd, 'b', skin, 0, -0.12, 0.07, 0.27, 0.16, 0.26);
  add(hd, 'k', skin, 0, 0, 0.23, 0.07, 0.13, 0.09, 0.3);
  for (const s of [-1, 1]) {
    add(hd, 'o', eb(0x1a1210, 1), s * 0.085, 0.05, 0.205, 0.05, 0.05, 0.03);
    add(hd, 'b', hair, s * 0.085, 0.105, 0.2, 0.12, 0.03, 0.05, 0, 0, -s * 0.12);
    add(hd, 'o', skin, s * 0.2, 0.01, 0, 0.06, 0.12, 0.1);
  }
  const hr = grp(hd, 0, 0, 0);
  add(hr, 'h', hair, 0, 0.05, -0.02, 0.46, 0.5, 0.5);
  fur(hr, hair, 34, [0, 0.08, -0.03], [0.19, 0.2, 0.2], 0.16, 0.12, (x, y, z) => y > -0.4 && z < 0.45, 0.5);
  const hel = grp(hd, 0, 0, 0),
    ch = grp(hel, 0, 0, 0),
    E = mt.elmo;
  lathe(
    hel,
    E,
    [
      [0.265, -0.1],
      [0.275, 0.02],
      [0.26, 0.16],
      [0.19, 0.28],
      [0.08, 0.34],
      [0, 0.35],
    ],
    0,
    0.02,
    -0.01,
    1,
    1,
    1.08,
    22,
  );
  for (const s of [-1, 1]) {
    add(hel, 'b', E, s * 0.16, -0.12, 0.13, 0.16, 0.3, 0.24, 0, -s * 0.35, 0);
    tube(
      ch,
      goldM,
      [
        [s * 0.24, 0.12, 0],
        [s * 0.42, 0.2, -0.05],
        [s * 0.46, 0.44, -0.12],
      ],
      0.05,
      0.012,
      7,
      6,
    );
  }
  add(hel, 'b', E, 0, -0.02, 0.265, 0.07, 0.34, 0.07);
  add(hel, 'b', goldM, 0, 0.13, 0.26, 0.4, 0.05, 0.08);
  add(hel, 'x', eb(0x1b1418, 1), 0, 0.055, 0.235, 0.32, 0.08, 0.05);
  fur(hel, mt.manto, 30, [0, 0.33, -0.1], [0.03, 0.1, 0.24], 0.3, 0.09, (x, y) => y > 0.1, 1.1);
  const arm = (s) => {
      const a = grp(b, s * 0.5, 0.75, 0);
      add(a, 's', P, 0, -0.02, 0, 0.3, 0.34, 0.32);
      tube(
        a,
        s ? dark : dark,
        [
          [0, -0.05, 0],
          [s * 0.03, -0.25, 0],
          [s * 0.02, -0.42, 0.02],
        ],
        0.115,
        0.095,
        6,
        9,
      );
      const q = grp(a, 0, 0, 0);
      pd.push(q);
      for (let i = 0; i < 3; i++)
        add(
          q,
          'h',
          P,
          s * (0.05 + i * 0.02),
          0.06 - i * 0.1,
          0,
          0.5 - i * 0.05,
          0.34,
          0.48 - i * 0.05,
          0,
          0,
          -s * (0.35 + i * 0.12),
        );
      add(q, 'k', goldM, s * 0.17, 0.24, 0, 0.1, 0.26, 0.1, 0, 0, -s * 0.7);
      const L = mt.luvas,
        f = (a.userData.f = grp(a, 0, -0.4, 0));
      lathe(
        f,
        L,
        [
          [0.09, -0.32],
          [0.12, -0.2],
          [0.135, -0.04],
          [0.16, 0.02],
          [0.12, 0.04],
        ],
        s * 0.02,
        0,
        0.03,
        1,
        1,
        1,
        14,
      );
      add(f, 'b', L, s * 0.02, -0.36, 0.05, 0.17, 0.18, 0.19);
      add(f, 's', L, s * 0.05, 0, -0.02, 0.19, 0.17, 0.19);
      return a;
    },
    ar = arm(-1),
    al = arm(1);
  const leg = (s) => {
      const l = grp(g, s * 0.17, 1, 0),
        A = mt.calca,
        B = mt.botas;
      tube(
        l,
        A,
        [
          [0, 0, 0],
          [s * 0.02, -0.25, 0.02],
          [0, -0.47, 0.01],
        ],
        0.155,
        0.115,
        6,
        10,
      );
      add(l, 's', A, 0, -0.47, 0.06, 0.25, 0.24, 0.22);
      add(l, 'k', goldM, 0, -0.47, 0.18, 0.09, 0.09, 0.07, 1.57);
      const c = (l.userData.c = grp(l, 0, -0.47, 0));
      lathe(
        c,
        B,
        [
          [0.09, -0.45],
          [0.105, -0.33],
          [0.14, -0.15],
          [0.15, -0.07],
          [0.17, -0.03],
          [0.13, -0.03],
        ],
        0,
        0,
        0,
        1,
        1,
        1,
        14,
      );
      add(c, 'b', B, 0, -0.46, 0.08, 0.21, 0.15, 0.4);
      add(c, 'b', B, 0, -0.19, 0.11, 0.1, 0.3, 0.06);
      return l;
    },
    lr = leg(-1),
    ll = leg(1);
  const fr = ar.userData.f,
    fl = al.userData.f,
    kr = lr.userData.c,
    kl = ll.userData.c;
  for (const o of [ar, al, lr, ll]) o.userData = {};
  const sw = grp(fr, 0, -0.36, 0.07);
  {
    const s = new T.Shape();
    s.moveTo(-0.085, 0);
    s.lineTo(-0.1, 0.3);
    s.lineTo(-0.075, 1.45);
    s.lineTo(0, 1.78);
    s.lineTo(0.075, 1.45);
    s.lineTo(0.1, 0.3);
    s.lineTo(0.085, 0);
    const e = new T.ExtrudeGeometry(s, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.03,
      bevelSegments: 1,
    });
    /* um grupo por estilo de arma; dress1() mostra só o da arma equipada */
    const [es, ma, la, ad] = (sw.userData.w = [0, 1, 2, 3].map(() => grp(sw, 0, 0, 0)));
    add(es, e, mt.arma, 0.006, 0, 0.2, 1, 1, 1, 1.571, 1.571, 0);
    add(es, 'b', goldM, 0, 0, 0.17, 0.08, 0.46, 0.1);
    for (const k of [-1, 1]) add(es, 'k', goldM, 0, k * 0.27, 0.22, 0.09, 0.16, 0.09, k > 0 ? 0.5 : 2.6);
    add(es, 'c', dark, 0, 0, 0.02, 0.06, 0.3, 0.06, 1.571);
    add(es, 's', goldM, 0, 0, -0.15, 0.12);
    add(es, 'd', eb(0xff4a4a, 1.6), 0, 0, 0.17, 0.12, 0.1, 0.12);
    /* machado de dois gumes */
    const gume = new T.Shape();
    gume.moveTo(0.05, -0.15);
    gume.quadraticCurveTo(0.25, -0.17, 0.47, -0.4);
    gume.quadraticCurveTo(0.64, 0, 0.47, 0.4);
    gume.quadraticCurveTo(0.25, 0.17, 0.05, 0.15);
    const ge = new T.ExtrudeGeometry(gume, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 1,
      curveSegments: 8,
    });
    add(ma, 'c', woodM, 0, 0, 0.68, 0.075, 1.75, 0.075, 1.571);
    for (const k of [1, -1]) add(ma, ge, mt.arma, -0.01 * k, 0, 1.38, 1, 1, 1, 1.571 * k, 1.571, 0);
    add(ma, 'b', goldM, 0, 0, 1.38, 0.12, 0.15, 0.36);
    add(ma, 'd', mt.arma, 0, 0, 1.68, 0.1, 0.1, 0.3);
    add(ma, 's', goldM, 0, 0, -0.2, 0.12);
    for (const z of [0, 0.12]) add(ma, 'c', dark, 0, 0, z, 0.09, 0.08, 0.09, 1.571);
    /* lança */
    add(la, 'c', woodM, 0, 0, 0.62, 0.065, 2.7, 0.065, 1.571);
    add(la, e, mt.arma, 0.006, 0, 1.92, 1.15, 0.38, 1, 1.571, 1.571, 0);
    add(la, 's', goldM, 0, 0, 1.94, 0.14);
    add(la, 'k', M(0xa3173a), 0, 0, 1.76, 0.2, 0.3, 0.2, -1.571);
    add(la, 's', goldM, 0, 0, -0.74, 0.1);
    /* adaga: a da outra mão só aparece sem escudo */
    const adaga = (g) => {
      add(g, e, mt.arma, 0.006, 0, 0.14, 0.9, 0.5, 0.9, 1.571, 1.571, 0);
      add(g, 'b', goldM, 0, 0, 0.13, 0.07, 0.3, 0.07);
      add(g, 'c', dark, 0, 0, 0.01, 0.055, 0.24, 0.055, 1.571);
      add(g, 's', goldM, 0, 0, -0.12, 0.09);
    };
    adaga(ad);
    adaga((sw.userData.e = grp(fl, 0, -0.36, 0.07)));
    sw.userData.e.rotation.x = 0.35;
    sw.userData.e.visible = ma.visible = la.visible = ad.visible = false;
  }
  const sh = grp(fl, 0.2, 0, 0.08);
  {
    const s = new T.Shape();
    s.moveTo(-0.4, 0.42);
    s.quadraticCurveTo(0, 0.56, 0.4, 0.42);
    s.quadraticCurveTo(0.44, -0.1, 0, -0.62);
    s.quadraticCurveTo(-0.44, -0.1, -0.4, 0.42);
    const e = new T.ExtrudeGeometry(s, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 3,
      curveSegments: 14,
    });
    add(sh, e, mt.escudo, -0.02, 0, 0, 1, 1, 1, 0, 1.571, 0);
    const q = s.getPoints(8).map((p) => [0.09, p.y * 1.04, -p.x * 1.04]);
    tube(sh, goldM, [...q], 0.028, 0.028, 40, 6);
    add(sh, 'h', goldM, 0.08, 0.02, 0, 0.3, 0.3, 0.3, 0, 0, -1.571);
    for (const k of [-1, 1]) add(sh, 'b', goldM, 0.095, 0.02, k * 0.2, 0.03, 0.05, 0.24);
    add(sh, 'b', goldM, 0.095, -0.3, 0, 0.03, 0.34, 0.05);
    add(sh, 'b', goldM, 0.095, 0.3, 0, 0.03, 0.26, 0.05);
  }
  const cp = grp(b, 0, 0.86, -0.24);
  add(cp, capeG, mt.manto, 0, 0, 0).userData.nb = 1;
  for (const s of [-1, 1]) add(cp, 's', goldM, s * 0.31, 0.02, 0.14, 0.13);
  bake(g);
  sc.add(g);
  return { g, b, hd, hel, ch, hr, ar, al, lr, ll, fr, fl, kr, kl, sw, sh, cp, mt, pd };
}
/* na vila a espada e o escudo vão para as costas; fora dela voltam para as mãos */
function guarda(h, sim) {
  h.gd = sim;
  const dois = S.eq.arma?.w == 3 && !S.eq.escudo;
  h.sw.userData.e.visible = !sim && dois;
  (sim ? h.b : h.fr).add(h.sw);
  (sim ? h.b : h.fl).add(h.sh);
  if (sim) {
    h.sw.position.set(-0.42, 1.12, -0.36);
    h.sw.quaternion.setFromUnitVectors(V(0, 0, 1), V(0.5, -1, -0.04).normalize());
    h.sw.rotateZ(1.571);
    h.sh.position.set(0.02, 0.42, -0.46);
    h.sh.rotation.set(0, 1.571, 0);
  } else {
    h.sw.position.set(0, -0.36, 0.07);
    h.sw.rotation.set(0.35, 0, 0);
    h.sh.position.set(0.2, 0, 0.08);
    h.sh.rotation.set(0, 0, 0);
  }
}
const H = human({}),
  H2 = human({}),
  ps = new T.Scene();
sc.remove(H2.g);
ps.add(H2.g, new T.HemisphereLight(C(0xdfe8ff), C(0x5a3a30), 0.8));
{
  const l = new T.DirectionalLight(C(0xffe2b8), 2.6);
  l.position.set(-3, 5, 5);
  const r = new T.DirectionalLight(C(0x7fb0ff), 2.2);
  r.position.set(4, 3, -5);
  ps.add(l, r);
}
const pcv = document.createElement('canvas'),
  pcam = new T.PerspectiveCamera(31, 0.7, 0.1, 30);
let pren = null,
  prot = 0.35,
  pdr = false;
pcam.position.set(0, 1.6, 5.7);
pcam.lookAt(0, 1.2, 0);
pcv.onpointerdown = (e) => {
  pdr = true;
  pcv.setPointerCapture(e.pointerId);
};
pcv.onpointermove = (e) => {
  if (pdr) prot += e.movementX * 0.015;
};
pcv.onpointerup = pcv.onpointercancel = () => (pdr = false);
function prev() {
  if (!pcv.isConnected || !pcv.clientWidth) return;
  if (!pren) {
    pren = new T.WebGLRenderer({ canvas: pcv, alpha: true, antialias: true });
    pren.setPixelRatio(Math.min(devicePixelRatio, 2));
    pren.outputEncoding = T.sRGBEncoding;
    pren.toneMapping = T.ACESFilmicToneMapping;
    pren.toneMappingExposure = 1.1;
    ps.environment = envOf(pren);
  }
  const w = pcv.clientWidth,
    h = pcv.clientHeight;
  if (pcv._w != w || pcv._h != h) {
    pcv._w = w;
    pcv._h = h;
    pren.setSize(w, h, false);
    pcam.aspect = w / h;
    pcam.updateProjectionMatrix();
  }
  H2.g.rotation.y = prot;
  H2.ar.rotation.set(-0.25, 0, -0.18);
  H2.al.rotation.set(-0.3, 0, 0.16);
  H2.fr.rotation.x = -0.35;
  H2.fl.rotation.x = -0.45;
  H2.sw.rotation.x = 0.9;
  H2.cp.rotation.x = 0.1;
  H2.b.position.y = 1.05 + Math.sin(tm * 2) * 0.015;
  pren.render(ps, pcam);
}
const GLOW = (l) =>
  l < 3
    ? [0, 0]
    : l < 5
      ? [0xb03050, 0.5]
      : l < 7
        ? [0x22b8a4, 0.8]
        : l < 9
          ? [0xff9420, 1.2]
          : l < 11
            ? [0x9a5cff, 2]
            : [0xfff0c0, 2.4];
const fxM = add(sc, 'q', eb(0x5fd3c0, 1.6), 0, 0.08, 0, 1.6, 1.6, 0.5, 1.571);
fxM.castShadow = false;
const HS = [H, H2];
function dress() {
  for (const H of HS) dress1(H);
}
function dress1(H) {
  for (const k in H.mt) {
    const i = S.eq[k],
      m = H.mt[k],
      t = i && k != 'manto' && mat(i).me;
    m.color.copy(
      C(
        i
          ? k == 'manto'
            ? '#a3173a'
            : mat(i).c
          : k == 'arma'
            ? '#8a7a80'
            : k == 'elmo'
              ? '#a3173a'
              : { peito: '#8a6a4c', calca: '#4c3b30', luvas: '#6b4a33', botas: '#3f2a1e' }[k] || '#6d5160',
      ),
    );
    m.metalness = t ? (k == 'arma' ? 0.9 : 0.82) : 0.05;
    m.roughness = t ? (k == 'arma' ? 0.24 : 0.34) : 0.72;
    m.userData.g = i ? GLOW(i.l) : [0, 0];
    m.emissive.copy(C(m.userData.g[0]));
    m.emissiveIntensity = m.userData.g[1];
  }
  if (!S.eq.manto) H.mt.manto.color.copy(C('#a3173a'));
  H.hel.visible = !!S.eq.elmo;
  H.ch.visible = !!S.eq.elmo && !!mat(S.eq.elmo).me;
  H.hr.visible = !S.eq.elmo;
  H.pd.forEach((p) => (p.visible = !!S.eq.peito && S.eq.peito.t > 0));
  H.sw.visible = !!S.eq.arma;
  H.sw.userData.w.forEach((g, k) => (g.visible = k == (S.eq.arma?.w || 0)));
  H.sw.userData.e.visible = !H.gd && S.eq.arma?.w == 3 && !S.eq.escudo;
  H.sh.visible = !!S.eq.escudo;
  H.cp.visible = !!S.eq.manto;
}
/* NPCs: todos olham para o braseiro, no centro da praça */
const praca = (n) => Math.atan2(-n.x, -n.z);
/* lugar ao lado do morador, já girado com ele */
const junto = (n, x, z) => {
  const a = praca(n);
  return [n.x + x * Math.cos(a) + z * Math.sin(a), n.z - x * Math.sin(a) + z * Math.cos(a)];
};
const NPC = [
  { n: 'Zefa, a ferreira', k: 'forja', x: -5.5, z: -4 },
  { n: 'Tonho, o mercador', k: 'loja', x: 5.5, z: -4 },
];
NPC.forEach((n, i) => {
  const h = human({
    peito: i ? 0x2d7a70 : 0x9a4a30,
    calca: 0x4b3a2b,
    luvas: i ? 0xc98a62 : 0x5a3b26,
    botas: 0x3b2a20,
    elmo: 0xffffff,
    manto: 0,
  });
  h.hel.visible = h.sw.visible = h.sh.visible = h.cp.visible = false;
  h.pd.forEach((p) => (p.visible = false));
  if (i) {
    const o = grp(h.hd, 0, 0, 0);
    add(o, 'c', M(0x7a5232), 0, 0.2, 0, 0.95, 0.05, 0.95);
    add(o, 't', M(0x8a5f3a), 0, 0.33, 0, 0.46, 0.28, 0.46);
    add(o, 'q', M(0xb23a3a), 0, 0.23, 0, 0.47, 0.47, 0.6, 1.571);
    add(o, 's', hair, 0, -0.17, 0.12, 0.32, 0.3, 0.24);
    bake(o);
  } else {
    const o = grp(h.hd, 0, 0, 0);
    add(o, 'q', M(0xb23a3a), 0, 0.13, 0, 0.43, 0.45, 0.9, 1.571);
    add(o, 's', hair, 0, 0.12, -0.32, 0.26);
    tube(
      o,
      hair,
      [
        [0, 0.1, -0.35],
        [0.03, -0.2, -0.42],
        [0, -0.5, -0.36],
      ],
      0.1,
      0.03,
      7,
      7,
    );
    bake(o);
    const a = grp(h.b, 0, 0, 0);
    add(a, 'b', M(0x6b4428), 0, 0.1, 0.24, 0.5, 0.95, 0.06);
    bake(a);
    const m = grp(h.fr, 0, -0.38, 0.1);
    add(m, 'c', M(0x7a5232), 0, 0, 0.2, 0.06, 0.7, 0.06, 1.571);
    add(m, 'b', ironM, 0, 0, 0.52, 0.2, 0.36, 0.2);
    bake(m);
  }
  h.g.position.set(n.x, 0, n.z);
  h.g.rotation.y = praca(n);
  n.h = h;
  OB.push([n.x, n.z, 0.6]);
  /* a bigorna fica na frente da Zefa; a banca, ao lado do Tonho */
  const [fx0, fz0] = i ? [n.x + 2, n.z] : junto(n, 0.15, 1.15),
    f = grp(vg, fx0, 0, fz0);
  if (!i) f.rotation.y = praca(n);
  if (i) {
    add(f, 'x', woodM, 0, 0.45, 0, 2.8, 0.86, 1);
    add(f, 'b', darkW, 0, 0.9, 0, 3, 0.1, 1.15);
    add(f, 'x', woodM, 0, 1.15, -0.4, 2.8, 0.5, 0.3);
    add(f, 'b', darkW, 0, 1.42, -0.4, 2.9, 0.07, 0.42);
    for (const x of [-1.4, 1.4])
      for (const z of [-0.5, 0.62]) add(f, 'c', darkW, x, 1.45, z, 0.11, 2.9, 0.11);
    for (let k = 0; k < 10; k++) {
      const m = M(k % 2 ? 0xf0e2c4 : 0xa32638, { roughness: 0.95 });
      add(f, 'x', m, -1.4 + k * 0.311, 2.92, 0.05, 0.312, 0.04, 1.7, 0.26);
      add(f, 'o', m, -1.4 + k * 0.311, 2.68, 0.88, 0.31, 0.24, 0.05);
    }
    const gl = (c, x, y, z) => {
      const m = M(c, { emissive: c, emissiveIntensity: 0.5, roughness: 0.12, metalness: 0 });
      add(f, 's', m, x, y + 0.15, z, 0.26, 0.28, 0.26);
      add(f, 'c', M(0xcfe0e0, { roughness: 0.15 }), x, y + 0.33, z, 0.1, 0.14, 0.1);
      add(f, 'q', goldM, x, y + 0.3, z, 0.13, 0.13, 0.2, 1.571);
      add(f, 'c', M(0x9a6a3c), x, y + 0.42, z, 0.11, 0.08, 0.11);
    };
    for (let k = 0; k < 5; k++) {
      gl(0xe02a3c, -1.25 + k * 0.3, 0.95, 0.05 + (k % 2) * 0.22);
      gl(0x2a66e0, -1.25 + k * 0.3, 1.45, -0.4);
    }
    for (let k = 0; k < 4; k++) {
      add(f, 'c', M(0xeedcae), 0.45 + k * 0.24, 1.03, 0.1 + (k % 2) * 0.12, 0.15, 0.55, 0.15, 1.57);
      add(f, 'c', M(0x7a42c0), 0.45 + k * 0.24, 1.03, 0.1 + (k % 2) * 0.12, 0.17, 0.1, 0.17, 1.57);
    }
    for (let k = 0; k < 4; k++)
      add(
        f,
        'd',
        M(0x6fc8ff, { emissive: 0x2a90d0, emissiveIntensity: 1.4, roughness: 0.1 }),
        0.45 + k * 0.26,
        1.6,
        -0.4,
        0.18,
        0.3,
        0.18,
        0,
        k,
        0,
      );
  } else {
    add(f, 't', darkW, 0, 0.32, 0, 0.85, 0.65, 0.85);
    add(f, 'b', ironM, 0, 0.72, 0, 0.5, 0.2, 0.4);
    add(f, 'b', ironM, 0, 0.92, 0, 1, 0.24, 0.46);
    add(f, 'k', ironM, -0.68, 0.94, 0, 0.24, 0.5, 0.36, 0, 0, 1.571);
    const F = grp(vg, n.x - 3.1, 0, n.z + 0.4);
    add(F, 'x', wallM, 0, 0.5, 0, 1.5, 1, 1.3);
    add(F, 'x', wallM, -0.1, 1.7, -0.45, 1, 1.6, 0.5);
    lathe(
      F,
      wallM,
      [
        [0.6, 2.3],
        [0.36, 3],
        [0.34, 4.4],
        [0.42, 4.5],
      ],
      -0.1,
      0,
      -0.35,
    );
    add(F, 'x', eb(0xff6a20, 1.8), 0, 1.02, 0.1, 1.1, 0.04, 0.8);
    for (let k = 0; k < 20; k++)
      add(
        F,
        'r',
        sr() < 0.5 ? eb(0xff8a30, 2) : M(0x241c1a),
        (sr() - 0.5) * 1.05,
        1.05,
        0.1 + (sr() - 0.5) * 0.75,
        0.2,
        0.14,
        0.2,
      );
    fireAt(sc, n.x - 3.1, 1.3, n.z + 0.5, 1);
    OB.push([n.x - 3.1, n.z + 0.4, 0.9]);
  }
  OB.push([fx0, fz0, i ? 0.8 : 0.6]);
});
/* Nina, a colecionadora: banca com todos os itens */
const NINA = { n: 'Nina, a colecionadora', k: 'tudo', x: 4.2, z: 9.4 };
{
  const h = human({ peito: 0x6a3f8c, calca: 0x2f2a3c, luvas: 0xc98a62, botas: 0x3b2a20 });
  h.hel.visible = h.sw.visible = h.sh.visible = h.cp.visible = false;
  h.pd.forEach((p) => (p.visible = false));
  const c = grp(h.hd, 0, 0, 0),
    lenco = M(0xe0b13a);
  add(c, 'h', lenco, 0, 0.06, -0.02, 0.52, 0.52, 0.54);
  tube(
    c,
    hair,
    [
      [0.16, 0.05, -0.18],
      [0.24, -0.25, -0.16],
      [0.2, -0.55, -0.02],
    ],
    0.08,
    0.03,
    7,
    7,
  );
  bake(c);
  h.g.position.set(NINA.x, 0, NINA.z);
  h.g.rotation.y = praca(NINA);
  NINA.h = h;
  NPC.push(NINA);
  OB.push([NINA.x, NINA.z, 0.6]);
  const f = grp(vg, NINA.x - 1.5, 0, NINA.z + 0.2);
  add(f, 'x', wallM, 0, 0.1, 0, 1.3, 0.2, 1.2);
  for (const x of [-0.55, 0.55]) add(f, 'b', darkW, x, 1.1, -0.4, 0.12, 2, 0.12);
  for (const y of [0.7, 1.9]) add(f, 'b', darkW, 0, y, -0.4, 1.3, 0.12, 0.14);
  for (const [n, x] of [-0.36, 0, 0.36].entries()) {
    const a = M([0xd9774a, 0xb9cbd6, 0x7a62c0][n], { metalness: 0.8, roughness: 0.3 });
    add(f, 'b', a, x, 1.15, -0.26, 0.12, 1.1, 0.04);
    add(f, 'b', goldM, x, 1.72, -0.26, 0.3, 0.07, 0.08);
    add(f, 'c', dark, x, 1.86, -0.26, 0.07, 0.24, 0.07);
  }
  add(f, 'x', woodM, 0, 0.42, 0.2, 1.1, 0.5, 0.6);
  for (let n = 0; n < 4; n++) {
    const c = [0x8fd8ff, 0xff5a5a, 0xb070ff, 0xa6e36b][n];
    add(
      f,
      'd',
      M(c, { emissive: c, emissiveIntensity: 0.9, roughness: 0.15 }),
      -0.39 + n * 0.26,
      0.82,
      0.2,
      0.2,
      0.3,
      0.2,
      0,
      n,
      0,
    );
  }
  OB.push([NINA.x - 1.5, NINA.z + 0.2, 0.8]);
}
/* Bento, o caçador: dá as missões, ao lado do quadro de avisos */
const BENTO = { n: 'Bento, o caçador', k: 'missao', x: -6.4, z: 3.2 };
{
  const h = human({ peito: 0x4f6b35, calca: 0x4b3a2b, luvas: 0x5a3b26, botas: 0x3b2a20 });
  h.hel.visible = h.sw.visible = h.sh.visible = h.cp.visible = false;
  h.pd.forEach((p) => (p.visible = false));
  const c = grp(h.hd, 0, 0, 0),
    feltro = M(0x3f5a2c);
  add(c, 'c', feltro, 0, 0.18, 0, 0.72, 0.05, 0.8);
  add(c, 't', feltro, 0, 0.31, 0, 0.44, 0.26, 0.46);
  add(c, 'b', M(0xc23a2a), 0.24, 0.42, -0.05, 0.03, 0.34, 0.1, -0.4);
  add(c, 's', hair, 0, -0.17, 0.12, 0.3, 0.26, 0.24);
  bake(c);
  h.g.position.set(BENTO.x, 0, BENTO.z);
  h.g.rotation.y = praca(BENTO);
  BENTO.h = h;
  /* exclamação: aparece quando há missão para pegar ou recompensa para receber */
  const a = (BENTO.av = grp(h.g, 0, 2.75, 0)),
    luz = eb(0xffc83a, 1.6);
  add(a, 'b', luz, 0, 0.3, 0, 0.14, 0.42, 0.14);
  add(a, 'b', luz, 0, -0.04, 0, 0.14, 0.14, 0.14);
  NPC.push(BENTO);
  OB.push([BENTO.x, BENTO.z, 0.6]);
  const f = grp(vg, BENTO.x - 2, 0, BENTO.z);
  for (const x of [-0.75, 0.75]) add(f, 'b', darkW, x, 1, 0, 0.14, 2, 0.14);
  add(f, 'x', woodM, 0, 1.3, 0, 1.5, 1, 0.1);
  add(f, 'b', darkW, 0, 1.9, 0.05, 1.9, 0.1, 0.4);
  const papel = M(0xf0e2c4, { roughness: 0.95 });
  for (const [x, y, w, t] of [
    [-0.45, 1.45, 0.4, 0.06],
    [0.05, 1.3, 0.44, -0.05],
    [0.5, 1.5, 0.36, 0.08],
    [-0.4, 1, 0.34, -0.08],
    [0.48, 1.02, 0.4, 0.04],
  ]) {
    add(f, 'b', papel, x, y, 0.07, w, 0.4, 0.02, 0, 0, t);
    add(f, 'b', M(0xa32638), x, y + 0.16, 0.09, 0.05, 0.05, 0.03);
  }
  OB.push([BENTO.x - 2, BENTO.z, 0.8]);
}
const BAU = { n: 'Baú', k: 'bau', x: -4.4, z: 8.6 },
  lid = grp(sc, BAU.x, 0.78, BAU.z - 0.42);
NPC.push(BAU);
OB.push([BAU.x, BAU.z, 0.9]);
{
  const g = grp(vg, BAU.x, 0, BAU.z);
  add(g, 'b', wallM, 0, 0.06, 0, 2, 0.14, 1.3);
  add(g, 'x', woodM, 0, 0.44, 0, 1.56, 0.68, 0.84);
  for (const x of [-0.7, 0, 0.7]) add(g, 'b', ironM, x, 0.45, 0, 0.14, 0.72, 0.92);
  for (const y of [0.16, 0.74]) add(g, 'b', ironM, 0, y, 0, 1.66, 0.09, 0.92);
  for (const x of [-1, 1]) add(g, 'q', goldM, x * 0.83, 0.46, 0, 0.26, 0.26, 0.5, 0, 1.571, 0);
  for (let i = 0; i < 34; i++)
    add(
      g,
      'c',
      goldM,
      (sr() - 0.5) * 1.3,
      0.74 + sr() * 0.05,
      (sr() - 0.5) * 0.6,
      0.13,
      0.03,
      0.13,
      sr() * 0.6,
      0,
      sr() * 0.6,
    );
  const c = new T.CylinderGeometry(0.44, 0.44, 1.56, 18, 1, false, 0, Math.PI);
  c.rotateZ(Math.PI / 2);
  add(lid, c, woodM, 0, 0, 0.42).userData.uv = [2, 1];
  for (const x of [-0.7, 0, 0.7]) {
    const k = new T.CylinderGeometry(0.47, 0.47, 0.14, 18, 1, false, 0, Math.PI);
    k.rotateZ(Math.PI / 2);
    add(lid, k, ironM, x, 0, 0.42);
  }
  add(lid, 'b', goldM, 0, -0.02, 0.9, 0.24, 0.3, 0.1);
  add(lid, 'd', eb(0x5fd3c0, 1.6), 0, 0, 0.96, 0.1, 0.14, 0.06);
  bake(lid);
}
bakeFixo(vg);
vg.userData.fixo = true;
sc.add(vg);
