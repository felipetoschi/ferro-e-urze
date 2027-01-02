/* chão */
const pathD = (x, z) => Math.min(Math.abs(x + Math.sin(z * 0.12) * 2), Math.abs(z + Math.sin(x * 0.12) * 2));
/* rio em volta da vila: distância até a muralha, contorno e pontes */
const rvD = (x, z) => {
  const a = Math.abs(x) - TOWN,
    b = Math.abs(z) - TOWN;
  return hy(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0);
};
const brL = (x, z) =>
  Math.abs(z) > Math.abs(x)
    ? [Math.abs(z) - TOWN, Math.abs(x - (z > 0 ? -1 : 1))]
    : [Math.abs(x) - TOWN, Math.abs(z - (x > 0 ? -1 : 1))];
const brY = (x, z) => {
  const [a, l] = brL(x, z),
    t = (a - 4.1) / 3.1;
  return l < 2.8 && Math.abs(t) < 1 ? 0.55 * (1 - t * t) : 0;
};
const RIV = [];
for (let c = 0; c < 4; c++) {
  const a = c * 1.5708,
    ca = Math.round(Math.cos(a)),
    sa = Math.round(Math.sin(a)),
    o = (x, z, nx, nz) => RIV.push([x * ca - z * sa, x * sa + z * ca, nx * ca - nz * sa, nx * sa + nz * ca]);
  for (let i = 0; i < 28; i++) o(TOWN, -TOWN + i, 1, 0);
  for (let i = 0; i < 8; i++) o(TOWN, TOWN, Math.cos(i * 0.19635), Math.sin(i * 0.19635));
}
/* cor de cada território, pintada em uma textura pequena: o filtro dela já mistura as divisas */
const TINTA = (() => {
  const n = 128,
    d = new Uint8Array(n * n * 4);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const c = TERR[terr(((i + 0.5) / n - 0.5) * HALF * 3, ((j + 0.5) / n - 0.5) * HALF * 3)].chao || [
        1, 1, 1,
      ];
      d.set([...c.map((v) => v * 127), 255], (j * n + i) * 4);
    }
  const t = new T.DataTexture(d, n, n, T.RGBAFormat);
  t.magFilter = t.minFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
})();
{
  const g = new T.PlaneGeometry(HALF * 3, HALF * 3, 1, 1);
  g.rotateX(-1.5708);
  const m = new T.MeshStandardMaterial({ map: grassT, roughness: 0.95, envMapIntensity: 0.25 });
  m.onBeforeCompile = (s) => {
    s.uniforms.tD = { value: dirtT };
    s.uniforms.tC = { value: cobT };
    s.uniforms.tN = { value: noiT };
    s.uniforms.tT = { value: TINTA };
    s.uniforms.uP = { value: POND.map((p) => V(...p)) };
    s.vertexShader =
      'varying vec2 vW;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position.xz;');
    s.fragmentShader =
      'varying vec2 vW;uniform sampler2D tD,tC,tN,tT;uniform vec3 uP[' +
      POND.length +
      '];\n' +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `
float n1=texture2D(tN,vW*.021).r,n2=texture2D(tN,vW*.13+.3).r,n3=texture2D(tN,vW*.55).r;
vec3 g=mapTexelToLinear(texture2D(map,vW*.19)).rgb;g=mix(g,mapTexelToLinear(texture2D(map,vW.yx*.071+.37)).rgb,.42);
g*=mix(vec3(.42,.55,.40),vec3(.86,.78,.55),smoothstep(.68,.9,n1+(n2-.8)*.4));
vec3 ti=texture2D(tT,(vW+(n1-.8)*14.)/${(HALF * 3).toFixed(1)}+.5).rgb*2.;g*=ti;vec3 d=mapTexelToLinear(texture2D(tD,vW*.17)).rgb*.9*mix(vec3(1.),ti,.5),c=mapTexelToLinear(texture2D(tC,vW*.145)).rgb*.86;
float e=(n2-.8)*2.6+(n3-.8)*1.6,pd=min(abs(vW.x+sin(vW.y*.12)*2.),abs(vW.y+sin(vW.x*.12)*2.));
float wd=1.-smoothstep(1.5,2.5,pd+e);vec2 rq=abs(vW)-14.;float rd=length(max(rq,0.))+min(max(rq.x,rq.y),0.);wd=max(wd,1.-smoothstep(1.9,2.8,abs(rd-4.1)+e*.8));for(int i=0;i<${POND.length};i++)wd=max(wd,1.-smoothstep(uP[i].z+.2,uP[i].z+1.3,length(vW-uP[i].xy)+e));
float b=max(abs(vW.x),abs(vW.y)),wc=1.-smoothstep(12.6,14.6,b+e*.9);
vec3 col=mix(g,d,wd);col=mix(col*mix(1.,.72,wc*(1.-wc)*4.),c,wc);col=mix(col,g*.9,wc*smoothstep(.86,.93,n1*.5+n2*.5)*.75);
diffuseColor.rgb*=col;`,
      );
  };
  const o = new T.Mesh(g, m);
  o.receiveShadow = true;
  sc.add(o);
}
const OB = [],
  mt = new T.Matrix4(),
  q = new T.Quaternion(),
  up = new T.Vector3(0, 1, 0),
  GR = [];
/* repetidos em blocos de 28 x 28: cull() esconde os que a câmera não vê */
const BLOCOS = [];
const TFOLHA = TERR.map((t) => new T.Color(...(t.folha || [1, 1, 1])));
const inst = (g, m, a, sh = true, cs) => {
  const cel = new Map(),
    k = new T.Color(),
    r = [];
  a.forEach((e, i) => {
    const c = Math.floor(e[0] / 28) + '|' + Math.floor(e[2] / 28);
    if (!cel.has(c)) cel.set(c, []);
    cel.get(c).push([e, i]);
  });
  for (const l of cel.values()) {
    const o = new T.InstancedMesh(G[g] || g, m, l.length),
      b = new T.Box3();
    l.forEach(([e, i], n) => {
      q.setFromAxisAngle(up, e[6] || 0);
      mt.compose(V(e[0], e[1], e[2]), q, V(e[3], e[4], e[5]));
      o.setMatrixAt(n, mt);
      b.expandByPoint(V(e[0], 0, e[2]));
      if (cs) {
        k.copy(C(cs[i % cs.length])).multiplyScalar(0.85 + sr() * 0.35);
        k.multiply(TFOLHA[terr(e[0], e[2])]);
        o.setColorAt(n, k);
      }
    });
    o.castShadow = sh;
    o.receiveShadow = true;
    o.frustumCulled = false;
    o.userData.n = l.length;
    o.userData.sombra = sh;
    const c = b.getCenter(V(0, 0, 0));
    c.y = 2.5;
    BLOCOS.push({ o, e: new T.Sphere(c, b.max.distanceTo(b.min) / 2 + (sh ? 7 : 1.5)) });
    sc.add(o);
    r.push(o);
  }
  return r;
};
/* enfeite parado em volta de um ponto: some quando a câmera não vê */
const bloco = (g, x, z, r) => {
  bakeFixo(g);
  sc.add(g);
  BLOCOS.push({ o: g, e: new T.Sphere(V(x, 1.5, z), r + 2) });
};
const fru = new T.Frustum(),
  fm4 = new T.Matrix4();
function cull() {
  fru.setFromProjectionMatrix(fm4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  for (const b of BLOCOS) b.o.visible = fru.intersectsSphere(b.e);
}
/* folhagem */
const leafy = (f) => {
  const P = [],
    N = [],
    U = [],
    K = [];
  const quad = (c, r, u, n, k) => {
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      P.push(c.x + r.x * a + u.x * b, c.y + r.y * a + u.y * b, c.z + r.z * a + u.z * b);
      N.push(n.x, n.y, n.z);
      U.push((a + 1) / 2, (b + 1) / 2);
      K.push(k, k, k);
    }
  };
  f(quad);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
  g.setAttribute('color', new T.Float32BufferAttribute(K, 3));
  return g;
};
const crown = (bl, n, s) =>
  leafy((Q) => {
    for (const [x, y, z, r] of bl)
      for (let i = 0; i < n; i++) {
        const v = 1 - (2 * (i + 0.5)) / n,
          a = i * 2.4 + x * 9,
          k = Math.sqrt(1 - v * v),
          d = V(Math.cos(a) * k, v, Math.sin(a) * k),
          f = 0.72 + sr() * 0.36,
          c = V(x + d.x * r * f, y + d.y * r * f * 0.85, z + d.z * r * f),
          l = d
            .clone()
            .add(V(sr() - 0.5, sr() - 0.5, sr() - 0.5))
            .normalize(),
          rt = V(l.z, 0, -l.x + 0.01).normalize(),
          ut = rt.clone().cross(l).normalize(),
          t = sr() * 6.3,
          z1 = s * (0.75 + sr() * 0.5),
          R1 = rt
            .clone()
            .multiplyScalar(Math.cos(t) * z1)
            .addScaledVector(ut, Math.sin(t) * z1),
          U1 = ut.multiplyScalar(Math.cos(t) * z1).addScaledVector(rt, -Math.sin(t) * z1);
        Q(
          c,
          R1,
          U1,
          d
            .clone()
            .add(V(0, 0.35, 0))
            .normalize(),
          cl(0.42 + (v + 1) * 0.3 + (f - 0.8) * 0.7, 0.25, 1.15),
        );
      }
  });
const pine = (h, r, y0, L) =>
  leafy((Q) => {
    for (let j = 0; j < L; j++) {
      const t = j / (L - 1),
        y = y0 + t * (h - y0),
        w = r * (1 - t * 0.9) * (0.9 + sr() * 0.2),
        n = Math.max(5, Math.round(14 - t * 7));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + j * 1.3 + sr() * 0.3,
          o = V(Math.cos(a), 0, Math.sin(a)),
          dr = -0.38 - sr() * 0.18 + t * 0.35,
          u = o
            .clone()
            .multiplyScalar(w / 2)
            .add(V(0, (w * dr) / 2, 0)),
          rt = V(-o.z, 0, o.x).multiplyScalar(w * 0.27 + 0.08);
        rt.y = (sr() - 0.5) * 0.1;
        Q(
          o
            .clone()
            .multiplyScalar(w * 0.5)
            .add(V(0, y + (w * dr) / 2, 0)),
          rt,
          u,
          o
            .clone()
            .multiplyScalar(0.75)
            .add(V(0, 0.8, 0))
            .normalize(),
          0.5 + t * 0.45 + sr() * 0.2,
        );
      }
    }
  });
const fm = (t, w, al = 0.35) => {
  const m = patch(
    new T.MeshStandardMaterial({
      map: t,
      alphaTest: al,
      side: 2,
      roughness: 0.85,
      vertexColors: true,
      envMapIntensity: 0.35,
    }),
    w,
    0,
    1,
  );
  m.userData.dep = new T.MeshDepthMaterial({
    depthPacking: T.RGBADepthPacking,
    map: t,
    alphaTest: al,
    side: 2,
  });
  return m;
};
const leafM = fm(leafT, 0.012),
  needM = fm(needT, 0.008),
  fernM = fm(needT, 0.05);
const li = (g, m, a, cs, sh = true) => {
  const o = inst(g, m, a, sh, cs);
  for (const b of o) {
    b.customDepthMaterial = m.userData.dep;
    b.userData.folha = true;
  }
  return o;
};
const trunkG = (h, r, bend, br = 1) => {
  const g = new T.Group(),
    m = TM(barkT, 0.6);
  tube(
    g,
    m,
    [
      [0, -0.2, 0],
      [bend * 0.4, h * 0.4, 0],
      [bend, h * 0.75, 0.05],
      [bend * 0.8, h, 0],
    ],
    r,
    r * 0.35,
    8,
    10,
  );
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + 0.3;
    tube(
      g,
      m,
      [
        [Math.cos(a) * r * 0.4, r * 1.6, Math.sin(a) * r * 0.4],
        [Math.cos(a) * r * 1.1, r * 0.6, Math.sin(a) * r * 1.1],
        [Math.cos(a) * r * 2.2, -0.08, Math.sin(a) * r * 2.2],
      ],
      r * 0.5,
      r * 0.16,
      5,
      6,
    );
  }
  if (br)
    for (const [a, y] of [
      [0.6, 0.62],
      [3.4, 0.7],
      [5, 0.8],
    ])
      tube(
        g,
        m,
        [
          [bend * 0.8, h * y, 0],
          [bend + Math.cos(a) * 0.6, h * (y + 0.13), Math.sin(a) * 0.6],
          [bend + Math.cos(a) * 1.1, h * (y + 0.24), Math.sin(a) * 1.1],
        ],
        r * 0.32,
        r * 0.1,
        5,
        6,
      );
  bake(g);
  return g.children[0].geometry;
};
const barkM = patch(
  new T.MeshStandardMaterial({
    map: barkT,
    bumpMap: barkT,
    bumpScale: 0.06,
    roughness: 0.95,
    envMapIntensity: 0.25,
  }),
  0,
  0,
  0,
);
/* cor: o que cobre o lado de cima da pedra, musgo ou neve */
const mossM = (cor = 'vec3(.10,.19,.035)*(.6+diffuseColor.g*1.6)') => {
  const m = new T.MeshStandardMaterial({
    map: rockT,
    bumpMap: rockT,
    bumpScale: 0.06,
    roughness: 0.92,
    envMapIntensity: 0.3,
  });
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 vN2;varying vec2 vW;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvN2=normal;vW=position.xz;',
      );
    s.fragmentShader =
      'varying vec3 vN2;varying vec2 vW;\n' +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        '#include <map_fragment>\nfloat mo=smoothstep(.45,.85,vN2.y+sin(vW.x*11.)*sin(vW.y*13.)*.25);diffuseColor.rgb=mix(diffuseColor.rgb,' +
          cor +
          ',mo*.85);',
      );
  };
  m.customProgramCacheKey = () => 'pedra' + cor;
  return m;
};
{
  const A = [],
    B = [],
    P1 = [],
    P2 = [],
    R1 = [],
    R2 = [],
    bu = [],
    fe = [],
    gs = [],
    fl = [],
    mu = [];
  let n = 0;
  const free = (x, z, r) =>
    Math.max(Math.abs(x), Math.abs(z)) > TOWN + 8 &&
    Math.abs(x) > 4.5 &&
    Math.abs(z) > 4.5 &&
    SPOT.every((s) => hy(s[1] - x, s[2] - z) > r) &&
    POND.every((s) => hy(s[0] - x, s[1] - z) > s[2] + 1.5) &&
    hy(x - MAMUTE[0], z - MAMUTE[1]) > 11 &&
    CAMP.every(
      (c) =>
        hy(x - c.toca[0], z - c.toca[1]) > 14 &&
        c.ninho.L.every((n) => hy(x - n[0], z - n[1]) > 4.5 + r * 0.3),
    ) &&
    hy(x - BOCA.p[0], z - BOCA.p[1]) > 13;
  /* a quantidade acompanha o tamanho do mapa */
  const LD = HALF * 2 - 4,
    AREA = (HALF / 64) ** 2,
    BORDA = Math.round((130 * HALF) / 64),
    ARV = BORDA + Math.round(200 * AREA);
  /* vegetação de cada território: q quanto cresce, e de que tipo (pedra, pinheiro 1, pinheiro 2, copa 1; o resto é copa 2) */
  const VEG = [
    { q: 0.8, k: [0.16, 0.3, 0.42, 0.72] },
    { q: 0.62, k: [0.06, 0.1, 0.14, 0.52] },
    { q: 1, k: [0.15, 0.58, 0.94, 0.97] },
    { q: 0.22, k: [0.34, 0.34, 0.36, 0.72] },
    { q: 0.3, k: [0.36, 0.36, 0.36, 0.58] },
    { q: 1, k: [0.2, 0.5, 0.82, 0.92] },
  ];
  while (n < ARV) {
    const e = n < BORDA,
      a = sr() * 6.283,
      x = e ? Math.cos(a) * (HALF + sr() * 12) * 1.12 : (sr() - 0.5) * LD,
      z = e ? Math.sin(a) * (HALF + sr() * 12) * 1.12 : (sr() - 0.5) * LD;
    if (
      e
        ? SPOT.some((s) => hy(s[1] - x, s[2] - z) < 4.5) ||
          CAMP.some((c) => hy(c.toca[0] - x, c.toca[1] - z) < 19) ||
          POND.some((p) => hy(p[0] - x, p[1] - z) < p[2] + 2)
        : !free(x, z, 3.2)
    )
      continue;
    const ve = VEG[terr(x, z)] || VEG[5];
    if (!e && sr() > ve.q) continue;
    n++;
    const s = 0.8 + sr() * 0.6,
      k = sr(),
      t = sr() * 6;
    if (!e && k < ve.k[0]) {
      (k < ve.k[0] / 2 ? R1 : R2).push([x, s * 0.35, z, s * 2.2, s * 1.6, s * 1.9, t]);
      OB.push([x, z, s]);
      for (let i = 0; i < 3; i++)
        fe.push([x + (sr() - 0.5) * 3.4, 0, z + (sr() - 0.5) * 3.4, s * 0.7, s * 0.7, s * 0.7, sr() * 6]);
      continue;
    }
    OB.push([x, z, s * 0.5]);
    (k < ve.k[1] ? P1 : k < ve.k[2] ? P2 : k < ve.k[3] ? A : B).push([
      x,
      0,
      z,
      s,
      s * (0.9 + sr() * 0.25),
      s,
      t,
    ]);
    if (sr() < 0.5) bu.push([x + (sr() - 0.5) * 3, 0.1, z + (sr() - 0.5) * 3, s * 0.8, s * 0.7, s * 0.8, t]);
  }
  for (let i = 0; i < 90 * AREA; i++) {
    const x = (sr() - 0.5) * LD,
      z = (sr() - 0.5) * LD;
    if (free(x, z, 2) && pathD(x, z) > 3.4)
      (i % 2 ? bu : fe).push([x, 0.05, z, 0.8 + sr() * 0.5, 0.7 + sr() * 0.4, 0.8 + sr() * 0.5, sr() * 6]);
  }
  let j = 0;
  while (gs.length < 15000 * AREA && j++ < 60000 * AREA) {
    const x = (sr() - 0.5) * (LD + 12),
      z = (sr() - 0.5) * (LD + 12),
      b = Math.max(Math.abs(x), Math.abs(z));
    if (
      b < TOWN + 0.9 ||
      (rvD(x, z) > 1.7 && rvD(x, z) < 6.4) ||
      pathD(x, z) < 2.1 + sr() * 0.9 ||
      POND.some((s) => hy(s[0] - x, s[1] - z) < s[2] + 0.7)
    )
      continue;
    const c = Math.sin(x * 0.31 + 1) * Math.sin(z * 0.27) + Math.sin(x * 0.11 - z * 0.13);
    if (c < -0.7 && sr() < 0.75) continue;
    const s = 0.55 + sr() * 0.6 + c * 0.12;
    gs.push([x, 0, z, s, s * (0.8 + sr() * 0.6), s, sr() * 6]);
    if (sr() < 0.045 && c > 0.1) fl.push([x, 0, z, 0.9 + sr() * 0.5, 0.9 + sr() * 0.6, 0.9, sr() * 6]);
    if (sr() < 0.012) mu.push([x, 0, z, 0.8 + sr() * 0.7, 0.8 + sr() * 0.7, 0.8 + sr() * 0.7, sr() * 6]);
  }
  const tk = [trunkG(3, 0.3, 0.25), trunkG(3.5, 0.34, -0.3)];
  inst(tk[0], barkM, A);
  inst(tk[1], barkM, B);
  inst(trunkG(5, 0.24, 0.05, 0), barkM, [...P1, ...P2]);
  li(
    crown(
      [
        [0.2, 3.5, 0, 1.25],
        [1.1, 3.1, 0.4, 0.85],
        [-0.7, 3, 0.6, 0.9],
        [-0.3, 3.2, -0.9, 0.9],
        [0.3, 4.35, -0.1, 0.85],
      ],
      46,
      0.5,
    ),
    leafM,
    A,
    [0x6f9e38, 0x82aa3e, 0x5f9034, 0x93a83c],
  );
  li(
    crown(
      [
        [-0.3, 4, 0, 1.3],
        [0.7, 3.6, 0.6, 0.9],
        [-1.3, 3.5, 0.2, 0.85],
        [-0.1, 3.4, -1, 0.85],
        [-0.4, 5, 0.2, 0.9],
      ],
      46,
      0.5,
    ),
    leafM,
    B,
    [0x6c9c38, 0x86ad3e, 0x5f9236, 0xa8983a],
  );
  li(pine(5.9, 1.65, 1, 15), needM, P1, [0x3f7a44, 0x4b8748, 0x35703f]);
  li(pine(6.8, 1.4, 1.2, 17), needM, P2, [0x3a7350, 0x4a8552, 0x5a9048]);
  li(
    crown(
      [
        [0, 0.45, 0, 0.6],
        [0.5, 0.35, 0.2, 0.45],
        [-0.45, 0.35, -0.1, 0.45],
      ],
      26,
      0.3,
    ),
    leafM,
    bu,
    [0x6a9a38, 0x84a83c, 0x5b8c36],
  );
  li(
    leafy((Q) => {
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7 + 0.2,
          o = V(Math.cos(a), 0, Math.sin(a)),
          u = o
            .clone()
            .multiplyScalar(0.42)
            .add(V(0, 0.2 + (i % 3) * 0.07, 0));
        Q(
          o
            .clone()
            .multiplyScalar(0.44)
            .add(V(0, 0.26, 0)),
          V(-o.z, 0, o.x).multiplyScalar(0.24),
          u,
          V(o.x * 0.4, 1, o.z * 0.4).normalize(),
          0.85,
        );
      }
    }),
    fernM,
    fe,
    [0x76a842, 0x8dbb4a, 0x639a3c],
    false,
  );
  inst('r', mossM(), R1);
  inst('r2', mossM(), R2);
  // capim
  const P = [],
    N = [],
    K = [];
  for (let i = 0; i < 11; i++) {
    const a = sr() * 6.3,
      r = sr() * 0.42,
      x = Math.cos(a) * r,
      z = Math.sin(a) * r,
      h = 0.3 + sr() * 0.34,
      t = sr() * 6.3,
      w = 0.028 + sr() * 0.018,
      bx = Math.cos(t) * w,
      bz = Math.sin(t) * w,
      l = 0.1 + sr() * 0.2,
      lx = -Math.sin(t) * l,
      lz = Math.cos(t) * l,
      a1 = [x - bx, 0, z - bz],
      b1 = [x + bx, 0, z + bz],
      a2 = [x - bx * 0.7 + lx * 0.35, h * 0.6, z - bz * 0.7 + lz * 0.35],
      b2 = [x + bx * 0.7 + lx * 0.35, h * 0.6, z + bz * 0.7 + lz * 0.35],
      c = [x + lx, h, z + lz];
    for (const [v, k] of [
      [a1, 0.3],
      [b1, 0.3],
      [b2, 0.85],
      [a1, 0.3],
      [b2, 0.85],
      [a2, 0.85],
      [a2, 0.85],
      [b2, 0.85],
      [c, 1.35],
    ]) {
      P.push(...v);
      N.push(lx * 0.8, 1, lz * 0.8);
      K.push(k, k, k * 0.85);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(K, 3));
  g.normalizeNormals();
  GR.push(
    ...inst(
      g,
      patch(
        new T.MeshStandardMaterial({ vertexColors: true, side: 2, roughness: 0.8, envMapIntensity: 0.3 }),
        0.16,
        0,
        1,
      ),
      gs,
      false,
      [0x5c7a34, 0x6b8739, 0x7d9244, 0x50702f, 0x8f9650],
    ),
  );
  const fg = (() => {
    const o = new T.Group(),
      st = M(0x5f8a34),
      pt = M(0xffffff),
      ce = M(0xf2c14a);
    for (const [x, z, h] of [
      [0, 0, 0.52],
      [0.2, 0.1, 0.4],
      [-0.14, 0.17, 0.45],
    ]) {
      tube(
        o,
        st,
        [
          [x, 0, z],
          [x + 0.03, h * 0.5, z],
          [x, h, z],
        ],
        0.014,
        0.01,
        3,
        4,
      );
      for (let i = 0; i < 5; i++)
        add(o, 'o', pt, x + Math.cos(i * 1.257) * 0.06, h, z + Math.sin(i * 1.257) * 0.06, 0.09, 0.03, 0.09);
      add(o, 'o', ce, x, h + 0.015, z, 0.055);
    }
    bake(o);
    return o.children[0];
  })();
  fg.material = patch(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }), 0.12, 0, 0);
  inst(fg.geometry, fg.material, fl, false, [0xb48cf0, 0xffffff, 0xf7d84e, 0xf08aa8, 0x8fb4ff]);
  const mg = (() => {
    const o = new T.Group();
    for (const [x, z, s] of [
      [0, 0, 1],
      [0.2, 0.12, 0.65],
      [-0.13, 0.16, 0.5],
    ]) {
      add(o, 't', M(0xeee0c4), x, 0.12 * s, z, 0.1 * s, 0.26 * s, 0.1 * s);
      add(o, 'h', M(0xc0392b), x, 0.22 * s, z, 0.34 * s, 0.3 * s, 0.34 * s);
      for (let i = 0; i < 5; i++)
        add(
          o,
          'o',
          M(0xfff4e0),
          x + Math.cos(i * 1.26) * 0.1 * s,
          0.335 * s,
          z + Math.sin(i * 1.26) * 0.1 * s,
          0.05 * s,
        );
    }
    bake(o);
    return o.children[0];
  })();
  inst(mg.geometry, mg.material, mu, false);
  // lagos
  const wm = new T.ShaderMaterial({
    uniforms: { uT, fc: { value: sc.fog.color } },
    vertexShader:
      'varying vec2 v;varying vec3 w;void main(){v=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `uniform float uT;varying vec2 v;varying vec3 w;
float h(vec2 p){return sin(p.x*2.1+uT*1.1)+sin(p.y*2.6-uT*.9)+sin((p.x+p.y)*3.7+uT*1.6)*.6+sin((p.x-p.y)*6.3-uT*2.1)*.35;}
void main(){float r=length(v);if(r>1.)discard;float e=.06;vec3 n=normalize(vec3(h(w.xz)-h(w.xz+vec2(e,0.)),2.2,h(w.xz)-h(w.xz+vec2(0.,e))));vec3 V=normalize(cameraPosition-w),L=normalize(vec3(-.5,.72,.28));float f=pow(1.-max(dot(n,V),0.),3.);
vec3 c=mix(vec3(.02,.13,.15),vec3(.10,.30,.24),smoothstep(.45,1.,r));c=mix(c,vec3(.55,.75,.8),.18+f*.6);c+=vec3(1.,.85,.6)*pow(max(dot(reflect(-L,n),V),0.),90.)*2.6;float fo=smoothstep(.9,.985,r+sin(uT*1.4+atan(v.y,v.x)*9.)*.018);c=mix(c,vec3(.75,.85,.8),fo*.55);gl_FragColor=vec4(c,.93);}`,
    transparent: true,
  });
  const ug = new T.Group(),
    rm = TM(rockT, 0.6);
  for (const [x, z, r] of POND) {
    const ug = new T.Group(),
      w = new T.Mesh(new T.CircleGeometry(r, 48), wm);
    w.rotation.x = -1.571;
    w.position.set(x, 0.06, z);
    sc.add(w);
    OB.push([x, z, r - 0.2]);
    for (let i = 0; i < 26; i++) {
      const a = i * 0.2417 + sr() * 0.1,
        k = 0.3 + sr() * 0.5;
      add(
        ug,
        i % 2 ? 'r' : 'r2',
        rm,
        x + Math.cos(a) * (r + 0.1),
        0.06,
        z + Math.sin(a) * (r + 0.1),
        k,
        k * 0.7,
        k,
        0,
        sr() * 6,
        0,
      );
    }
    for (let i = 0; i < 22; i++) {
      const a = 1 + (i % 2) * 2.6 + sr() * 1.1,
        R0 = r - 0.15 - sr() * 0.7,
        X = x + Math.cos(a) * R0,
        Z = z + Math.sin(a) * R0,
        h = 0.8 + sr() * 0.8;
      tube(
        ug,
        M(0x6f9140),
        [
          [X, 0, Z],
          [X + 0.04, h * 0.6, Z],
          [X + 0.12, h, Z + 0.06],
        ],
        0.03,
        0.012,
        4,
        4,
      );
      if (i % 3 == 0) add(ug, 'o', M(0x6b4428), X + 0.08, h * 0.95, Z + 0.04, 0.09, 0.3, 0.09);
    }
    for (let i = 0; i < 6; i++) {
      const a = sr() * 6.3,
        k = sr() * r * 0.6;
      add(ug, 'c', M(0x5b9440), x + Math.cos(a) * k, 0.085, z + Math.sin(a) * k, 0.6, 0.02, 0.55);
      if (i % 3 == 0)
        for (let p = 0; p < 6; p++)
          add(
            ug,
            'o',
            M(0xf4b6cf),
            x + Math.cos(a) * k + Math.cos(p) * 0.1,
            0.16,
            z + Math.sin(a) * k + Math.sin(p) * 0.1,
            0.1,
            0.16,
            0.1,
          );
    }
    bloco(ug, x, z, r);
  }
  // rio
  {
    const P = [],
      U = [],
      I = [],
      n = RIV.length;
    let L = 0;
    for (let i = 0; i <= n; i++) {
      const a = RIV[i % n],
        b = RIV[(i + 1) % n];
      for (const [d, u] of [
        [2.2, 0],
        [6, 1],
      ]) {
        P.push(a[0] + a[2] * d, 0.05, a[1] + a[3] * d);
        U.push(u, L);
      }
      L += hy(b[0] + b[2] * 4.1 - a[0] - a[2] * 4.1, b[1] + b[3] * 4.1 - a[1] - a[3] * 4.1);
      if (i < n) {
        const k = i * 2;
        I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
    g.setIndex(I);
    const m = wm.clone();
    m.uniforms.uT = uT;
    m.uniforms.fc = wm.uniforms.fc;
    m.side = 2;
    m.fragmentShader = wm.fragmentShader
      .replace(
        'float r=length(v);if(r>1.)discard;',
        'float r=abs(v.x);vec2 fw=vec2(v.x*1.9,(v.y+1.)*.5-uT*1.5);',
      )
      .replace(/w\.xz/g, 'fw')
      .replace('atan(v.y,v.x)*9.', 'v.y*1.7')
      .replace(
        'c=mix(c,vec3(.75,.85,.8),fo*.55);',
        'c=mix(c,vec3(.75,.85,.8),fo*.55);c+=vec3(.10,.14,.13)*smoothstep(.75,1.,sin(v.x*9.+sin(fw.y*.7)*1.4)*sin(fw.y*.9+v.x*4.))*(1.-r);',
      );
    const o = new T.Mesh(g, m);
    o.frustumCulled = false;
    sc.add(o);
    for (let i = 0; i < n; i++)
      for (const d of [2.05, 6.15]) {
        const a = RIV[i],
          j = d > 3 ? 2 : 1;
        for (let q = 0; q < j; q++) {
          const b = RIV[(i + 1) % n],
            t = q / j + sr() * 0.3,
            dx = a[0] + (b[0] - a[0]) * t,
            dz = a[1] + (b[1] - a[1]) * t,
            nx = a[2] + (b[2] - a[2]) * t,
            nz = a[3] + (b[3] - a[3]) * t,
            x = dx + nx * (d + (sr() - 0.5) * 0.25),
            z = dz + nz * (d + (sr() - 0.5) * 0.25);
          if (brL(x, z)[1] < 3) continue;
          const k = 0.38 + sr() * 0.55;
          add(ug, i % 2 ? 'r' : 'r2', rm, x, 0.05, z, k, k * 0.75, k, 0, sr() * 6, 0);
          if (sr() < 0.2) {
            const e = d > 3 ? -0.45 : 0.45,
              X = x + nx * e,
              Z = z + nz * e;
            for (let u = 0; u < 4; u++) {
              const h = 0.7 + sr() * 0.8,
                rx = X + (sr() - 0.5) * 0.5,
                rz = Z + (sr() - 0.5) * 0.5;
              tube(
                ug,
                M(0x6f9140),
                [
                  [rx, 0, rz],
                  [rx + 0.04, h * 0.6, rz],
                  [rx + 0.13, h, rz + 0.07],
                ],
                0.03,
                0.012,
                4,
                4,
              );
              if (u == 1) add(ug, 'o', M(0x6b4428), rx + 0.09, h * 0.95, rz + 0.05, 0.09, 0.3, 0.09);
            }
          } else if (sr() < 0.09) {
            const e = d > 3 ? -1.1 : 1,
              X = x + nx * e,
              Z = z + nz * e;
            for (let u = 0; u < 3; u++)
              add(
                ug,
                'c',
                M(0x5b9440),
                X + (sr() - 0.5) * 0.9,
                0.075,
                Z + (sr() - 0.5) * 0.9,
                0.5,
                0.02,
                0.46,
              );
            for (let p = 0; p < 6; p++)
              add(ug, 'o', M(0xf4b6cf), X + Math.cos(p) * 0.1, 0.15, Z + Math.sin(p) * 0.1, 0.1, 0.16, 0.1);
          }
        }
      }
  }
  // troncos caídos (semente fixa: mesmo lugar em qualquer aparelho)
  sd = 4242;
  const lg = TM(barkT, 0.7);
  for (let i = 0, k = 0; i < 34 && k < 900; k++) {
    const x = (sr() - 0.5) * 210,
      z = (sr() - 0.5) * 210;
    if (!free(x, z, 5) || OB.some((o) => hy(o[0] - x, o[1] - z) < o[2] + 1.8)) continue;
    i++;
    const a = sr() * 6.3,
      tg = new T.Group(),
      o = grp(tg, x, 0, z);
    o.rotation.y = a;
    add(o, 't', lg, 0, 0.36, 0, 0.7, 2.8, 0.7, 0, 0, 1.571);
    add(o, 'c', M(0xd9b27c), 1.41, 0.36, 0, 0.68, 0.03, 0.68, 0, 0, 1.571);
    fur(o, M(0x6f9a3c), 26, [0, 0.36, 0], [1.2, 0.34, 0.33], 0.12, 0.12, (x, y) => y > 0.5, 0);
    OB.push([x, z, 0.9]);
    bloco(tg, x, z, 2);
  }
  bakeFixo(ug);
  ug.userData.fixo = true;
  sc.add(ug);
}
/* vila */
const FL = [];
const fireAt = (p, x, y, z, s = 1) => {
  const f = grp(p, x, y, z);
  for (let i = 0; i < 4; i++) {
    const m = new T.Sprite(
      new T.SpriteMaterial({
        map: glowT,
        color: C([0xff5a1a, 0xff8a2a, 0xffb54a, 0xffe08a][i]),
        blending: T.AdditiveBlending,
        depthWrite: false,
        transparent: true,
      }),
    );
    m.material.color.multiplyScalar([1.2, 1.6, 2, 2.6][i]);
    m.scale.setScalar(s * (1.1 - i * 0.23));
    m.position.y = i * 0.02;
    m.userData = { i, s };
    f.add(m);
  }
  FL.push(f);
  return f;
};
const wallM = TM(wallT, 0.3),
  roofM = TM(roofT, 0.42),
  woodM = TM(woodT, 0.5),
  darkW = TM(woodT, 0.5, 0x8a7060),
  plM = TM(noiT, 0.35, 0xd9c7a0, { bumpScale: 0.02 }),
  goldM = M(0xd9a441, { metalness: 0.85, roughness: 0.32 }),
  ironM = M(0x55565c, { metalness: 0.8, roughness: 0.45 });
const vg = new T.Group();
{
  for (let i = -TOWN; i <= TOWN; i += 2)
    if (Math.abs(i) > 2.5)
      for (const s of [-1, 1]) {
        for (const [x, z, a, b] of [
          [i, s * TOWN, 2.06, 1.1],
          [s * TOWN, i, 1.1, 2.06],
        ]) {
          add(vg, 'x', wallM, x, 1.05, z, a, 2.1, b);
          add(vg, 'b', wallM, x, 2.16, z, a * 1.02 + 0.08, 0.22, b * 1.02 + 0.14);
          for (const k of [-0.5, 0.5])
            add(
              vg,
              'b',
              wallM,
              x + (a > b ? k : 0),
              2.52,
              z + (a > b ? 0 : k),
              a > b ? 0.6 : 0.42,
              0.56,
              a > b ? 0.42 : 0.6,
            );
          add(
            vg,
            'r',
            TM(rockT, 0.6),
            x + (sr() - 0.5),
            0.12,
            z + (a > b ? s * 0.62 : sr() - 0.5),
            0.7,
            0.5,
            0.6,
          );
        }
        OB.push([i, s * TOWN, 1], [s * TOWN, i, 1]);
      }
  const vine = M(0x5d8a34);
  for (let i = 0; i < 60; i++) {
    const s = pk([-1, 1]),
      k = (3.4 + sr() * 10) * pk([-1, 1]),
      y = 0.3 + sr() * 1.7,
      h = sr() < 0.5;
    for (let j = 0; j < 5; j++)
      add(
        vg,
        'o',
        vine,
        (h ? k : s * (TOWN + 0.58)) + (sr() - 0.5) * 0.5,
        y + (sr() - 0.5) * 0.6,
        (h ? s * (TOWN + 0.58) : k) + (sr() - 0.5) * 0.5,
        0.22,
        0.18,
        0.22,
      );
  }
  for (const [x, z] of [
    [-3.2, TOWN],
    [3.2, TOWN],
    [-3.2, -TOWN],
    [3.2, -TOWN],
    [TOWN, -3.2],
    [TOWN, 3.2],
    [-TOWN, -3.2],
    [-TOWN, 3.2],
  ]) {
    lathe(
      vg,
      wallM,
      [
        [0.98, 0],
        [0.86, 0.35],
        [0.8, 3],
        [0.98, 3.25],
        [0.98, 3.7],
        [0.8, 3.72],
      ],
      x,
      0,
      z,
    );
    lathe(
      vg,
      roofM,
      [
        [1.28, 3.6],
        [0.72, 4.6],
        [0.3, 5.6],
        [0, 6.3],
      ],
      x,
      0,
      z,
    );
    add(vg, 'o', goldM, x, 6.35, z, 0.18, 0.3, 0.18);
    const o = Math.abs(x) > Math.abs(z),
      sx = o ? Math.sign(x) : 0,
      sz = o ? 0 : Math.sign(z);
    add(vg, 'x', eb(0xffc46a, 1.6), x + sx * 0.83, 2.3, z + sz * 0.83, o ? 0.08 : 0.24, 0.5, o ? 0.24 : 0.08);
    tube(
      vg,
      ironM,
      [
        [x - sx * 0.75, 1.7, z - sz * 0.75],
        [x - sx * 1.05, 1.7, z - sz * 1.05],
        [x - sx * 1.12, 1.95, z - sz * 1.12],
      ],
      0.04,
      0.05,
      4,
      5,
    );
    fireAt(sc, x - sx * 1.12, 2.15, z - sz * 1.12, 0.75);
    add(vg, 'x', M(0xa32638), x + sx * 0.9, 1.35, z + sz * 0.9, o ? 0.04 : 0.62, 1.3, o ? 0.62 : 0.04);
    add(vg, 'd', goldM, x + sx * 0.93, 1.45, z + sz * 0.93, o ? 0.03 : 0.3, 0.4, o ? 0.3 : 0.03);
  }
  for (const [x, z, r] of [
    [-9, -9, 0.2],
    [9, -9, -0.2],
    [-9.5, 8, 1.5],
    [9.5, 8, -1.5],
  ]) {
    const g = grp(vg, x, 0, z);
    g.rotation.y = r;
    add(g, 'x', wallM, 0, 0.45, 0, 4.5, 0.9, 3.9);
    add(g, 'x', plM, 0, 1.75, 0, 4.3, 1.8, 3.7);
    for (const X of [-2.12, -0.75, 0.75, 2.12])
      for (const Z of [-1.87, 1.87]) add(g, 'b', darkW, X, 1.75, Z, 0.2, 1.9, 0.14);
    for (const Z of [-1.87, 1.87]) {
      for (const y of [0.95, 2.62]) add(g, 'b', darkW, 0, y, Z, 4.5, 0.2, 0.16);
      for (const s of [-1, 1]) add(g, 'b', darkW, s * 1.43, 1.8, Z, 0.13, 1.75, 0.1, 0, 0, s * 0.72);
    }
    for (const X of [-2.17, 2.17]) {
      for (const Z of [-1.2, 0, 1.2]) add(g, 'b', darkW, X, 1.75, Z, 0.12, 1.9, 0.18);
      for (const y of [0.95, 2.62]) add(g, 'b', darkW, X, y, 0, 0.16, 0.2, 3.9);
    }
    const sh = new T.Shape();
    sh.moveTo(-1.95, 0);
    sh.lineTo(1.95, 0);
    sh.lineTo(0, 1.75);
    const gg = new T.ExtrudeGeometry(sh, { depth: 4.2, bevelEnabled: false });
    add(g, gg, plM, -2.1, 2.65, 0, 1, 1, 1, 0, 1.571, 0);
    for (const s of [-1, 1]) {
      const o = add(g, 'x', roofM, 0, 3.52, s * 1.12, 5.1, 0.16, 3.05, s * 0.733, 0, 0);
      o.userData.uv = 0;
      add(g, 'b', darkW, 0, 2.5, s * 2.33, 5.15, 0.14, 0.16);
      for (const X of [-2.52, 2.52]) add(g, 'b', darkW, X, 3.48, s * 1.12, 0.12, 0.24, 3.05, s * 0.733, 0, 0);
    }
    add(g, 'b', roofM, 0, 4.6, 0, 5.2, 0.22, 0.36);
    add(g, 'x', darkW, 0, 0.95, 1.98, 1.25, 2, 0.16);
    add(g, 'x', woodM, 0, 0.92, 2.03, 1, 1.84, 0.16);
    add(g, 'o', goldM, 0.34, 0.95, 2.14, 0.1);
    add(g, 'b', wallM, 0, 0.1, 2.45, 1.6, 0.2, 0.8);
    for (const X of [-1.5, 1.5]) {
      add(g, 'x', eb(0xffc873, 1.5), X, 1.75, 1.9, 0.62, 0.7, 0.08);
      for (const k of [-0.34, 0, 0.34]) add(g, 'x', darkW, X + k, 1.75, 1.95, 0.06, 0.8, 0.08);
      for (const k of [-0.38, 0, 0.38]) add(g, 'x', darkW, X, 1.75 + k, 1.95, 0.72, 0.06, 0.08);
      add(g, 'b', woodM, X, 1.24, 2.08, 0.85, 0.2, 0.3);
      for (let k = 0; k < 9; k++)
        add(
          g,
          'o',
          M(pk([0xe0526a, 0xf2c14a, 0xb48cf0, 0x6f9a3c])),
          X - 0.35 + k * 0.09,
          1.4 + sr() * 0.08,
          2.08 + (sr() - 0.5) * 0.2,
          0.13,
        );
    }
    add(g, 'x', wallM, -1.4, 4.2, -0.9, 0.7, 2, 0.7);
    add(g, 'b', wallM, -1.4, 5.2, -0.9, 0.88, 0.18, 0.88);
    OB.push([x, z, 2.9]);
    for (const [bx, bz] of [
      [2.75, 1.2],
      [2.8, 0.4],
    ]) {
      lathe(
        g,
        woodM,
        [
          [0.26, 0],
          [0.35, 0.4],
          [0.26, 0.8],
          [0.22, 0.8],
          [0.22, 0.74],
          [0, 0.74],
        ],
        bx,
        0,
        bz,
      );
      for (const y of [0.18, 0.62]) add(g, 'q', ironM, bx, y, bz, 0.63, 0.63, 0.5, 1.571);
    }
    add(g, 'x', woodM, -2.75, 0.35, 0.9, 0.7, 0.7, 0.7, 0, 0.3, 0);
    add(g, 'x', woodM, -2.8, 0.95, 0.85, 0.5, 0.5, 0.5, 0, 0.7, 0);
  }
  // pontes
  for (const [x, z, ry] of [
    [-1, TOWN + 4.1, 0],
    [1, -TOWN - 4.1, Math.PI],
    [TOWN + 4.1, -1, Math.PI / 2],
    [-TOWN - 4.1, 1, -Math.PI / 2],
  ]) {
    const g = grp(vg, x, 0, z);
    g.rotation.y = ry;
    const hh = (q) => 0.55 * (1 - Math.pow(q / 3.1, 2)),
      N2 = 15;
    for (let i = 0; i < N2; i++) {
      const q = -2.9 + (i * 5.8) / (N2 - 1),
        y = hh(q),
        sl = Math.atan((0.55 * 2 * q) / 9.61);
      add(
        g,
        'b',
        i % 2 ? woodM : darkW,
        (sr() - 0.5) * 0.08,
        y - 0.05,
        q,
        4.7,
        0.13,
        0.4,
        sl,
        (sr() - 0.5) * 0.02,
        0,
      );
      for (const s of [-1, 1])
        if (i % 2 == 0) {
          add(g, 'x', wallM, s * 2.42, y / 2 + 0.06, q, 0.42, y + 0.22, 0.84);
          add(g, 'b', wallM, s * 2.42, y + 0.38, q, 0.38, 0.5, 0.86, sl);
          add(g, 'b', wallM, s * 2.42, y + 0.68, q, 0.54, 0.16, 0.88, sl);
        }
    }
    for (const s of [-1, 1]) {
      tube(
        g,
        darkW,
        [
          [s * 1.6, 0.1, -2.9],
          [s * 1.6, 0.38, 0],
          [s * 1.6, 0.1, 2.9],
        ],
        0.13,
        0.13,
        8,
        6,
      );
      for (const e of [-3.15, 3.15]) {
        add(g, 'b', wallM, s * 2.42, 0.55, e, 0.62, 1.15, 0.62);
        add(g, 'b', wallM, s * 2.42, 1.15, e, 0.76, 0.16, 0.76);
        add(g, 'b', ironM, s * 2.42, 1.28, e, 0.3, 0.08, 0.3);
        add(g, 'b', eb(0xffc46a, 2.4), s * 2.42, 1.47, e, 0.2, 0.3, 0.2);
        add(g, 'k', ironM, s * 2.42, 1.72, e, 0.42, 0.22, 0.42);
      }
    }
  }
  // pira central
  add(vg, 'c', wallM, 0, 0.15, 0, 3.8, 0.3, 3.8);
  add(vg, 'c', wallM, 0, 0.42, 0, 3, 0.26, 3);
  add(vg, 'c', wallM, 0, 0.7, 0, 1.5, 0.34, 1.5);
  lathe(
    vg,
    ironM,
    [
      [0.5, 0.85],
      [0.3, 1.05],
      [0.24, 1.45],
      [0.4, 1.62],
      [0.82, 1.86],
      [0.88, 2],
      [0.76, 2],
      [0.4, 1.78],
      [0, 1.75],
    ],
    0,
    0,
    0,
  );
  for (let i = 0; i < 26; i++)
    add(
      vg,
      'r',
      i % 3 ? M(0x241a16) : eb(0xff7a2a, 2),
      Math.cos(i * 2.4) * i * 0.024,
      1.9,
      Math.sin(i * 2.4) * i * 0.024,
      0.26,
      0.2,
      0.24,
      0,
      i,
      0,
    );
  for (let i = 0; i < 8; i++)
    add(vg, 'd', goldM, Math.cos(i * 0.785) * 1.56, 0.42, Math.sin(i * 0.785) * 1.56, 0.12, 0.2, 0.12);
  add(vg, 'q', goldM, 0, 1.98, 0, 1.75, 1.75, 1.4, 1.571);
  OB.push([0, 0, 1.6]);
  for (const [x, z] of [
    [-4.5, 3.5],
    [4.5, 3.5],
    [-3, -8],
    [3, -8],
  ]) {
    tube(
      vg,
      ironM,
      [
        [x, 0, z],
        [x, 1.8, z],
        [x + 0.1, 2.5, z],
        [x + 0.5, 2.6, z],
      ],
      0.07,
      0.045,
      8,
      7,
    );
    add(vg, 't', ironM, x, 0.12, z, 0.4, 0.25, 0.4);
    add(vg, 'b', ironM, x + 0.5, 2.48, z, 0.32, 0.06, 0.32);
    add(vg, 'b', eb(0xffc46a, 2.4), x + 0.5, 2.28, z, 0.2, 0.3, 0.2);
    add(vg, 'k', ironM, x + 0.5, 2.6, z, 0.42, 0.2, 0.42);
    OB.push([x, z, 0.35]);
  }
}
const flame = fireAt(sc, 0, 2.2, 0, 1.7);
const pl1 = new T.PointLight(C(0xff9a40), 3, 14, 2);
pl1.position.set(0, 3.2, 0);
sc.add(pl1);
const pl2 = new T.PointLight(C(0xff7a30), 4, 8, 2);
pl2.position.set(-8.6, 1.5, -3.6);
sc.add(pl2);
/* luz entre as árvores e pólen */
const beamM = new T.MeshBasicMaterial({
  map: tex(64, (x, n) => {
    const d = x.createImageData(n, n);
    for (let i = 0; i < n * n; i++) {
      const u = ((i % n) / n) * 2 - 1,
        v = ((i / n) | 0) / n;
      d.data[i * 4] =
        d.data[i * 4 + 1] =
        d.data[i * 4 + 2] =
          255 * Math.pow(1 - Math.abs(u), 2) * Math.sin(v * 3.14);
      d.data[i * 4 + 3] = 255;
    }
    x.putImageData(d, 0, 0);
  }),
  color: C(0xffe2a8).multiplyScalar(0.13),
  blending: T.AdditiveBlending,
  transparent: true,
  depthWrite: false,
  side: 2,
  fog: false,
});
{
  const g = new T.PlaneGeometry(1, 1),
    a = [];
  for (let i = 0; i < 34; i++) {
    const x = (sr() - 0.5) * 116,
      z = (sr() - 0.5) * 116;
    if (Math.max(Math.abs(x), Math.abs(z)) < 17) continue;
    const o = new T.Mesh(g, beamM);
    o.position.set(x, 5, z);
    o.scale.set(1.4 + sr() * 2.2, 15, 1);
    o.rotation.order = 'YXZ';
    o.rotation.set(0, 0.785, 0.5 + sr() * 0.08);
    sc.add(o);
  }
}
const PN = 220,
  pg = new T.BufferGeometry(),
  pp = new Float32Array(PN * 3);
for (let i = 0; i < PN; i++) {
  pp[i * 3] = sr() * 50;
  pp[i * 3 + 1] = sr() * 6;
  pp[i * 3 + 2] = sr() * 50;
}
pg.setAttribute('position', new T.BufferAttribute(pp, 3));
const pol = new T.Points(
  pg,
  new T.ShaderMaterial({
    uniforms: { uT, uC: { value: V(0, 0, 0) }, uK: { value: 1 } },
    vertexShader:
      'uniform float uT,uK;uniform vec3 uC;varying float a;void main(){vec3 p=position;p.x+=uT*.35;p.z+=sin(uT*.4+position.x)*.8;p.xz=mod(p.xz-uC.xz,50.)-25.+uC.xz;p.y=.3+mod(p.y+sin(uT*.6+position.z)*.5,6.);a=.35+.65*abs(sin(uT*.9+position.x*7.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=uK*150./gl_Position.w;}',
    fragmentShader:
      'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.5,1.3,.7)*a,1.)*pow(max(1.-d,0.),2.);}',
    blending: T.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  }),
);
pol.frustumCulled = false;
sc.add(pol);
