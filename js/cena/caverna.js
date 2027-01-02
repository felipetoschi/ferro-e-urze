/* caverna: distância até a parede (negativa dentro, positiva na rocha), em coordenada local.
   A grade de colisão e o modelo saem da mesma conta */
const cavD = (x, z) => {
  const n =
    Math.sin(x * 0.55 + z * 0.31) * 0.55 +
    Math.sin(z * 0.73 - x * 0.2) * 0.5 +
    Math.sin(x * 1.3 + z * 1.1) * 0.25;
  let d = 99;
  for (const [a, b, r, s] of SALA) d = Math.min(d, (hy((x - a) / r, (z - b) / s) - 1) * Math.min(r, s) + n);
  for (const [a, b, c, e, r] of CORR) {
    const u = c - a,
      v = e - b,
      t = cl(((x - a) * u + (z - b) * v) / (u * u + v * v), 0, 1);
    d = Math.min(d, hy(x - a - u * t, z - b - v * t) - r + n * 0.35);
  }
  for (const [a, b, r] of COLUNA) d = Math.max(d, r - hy(x - a, z - b));
  return d;
};
/* sorteio próprio, para não mudar o da floresta */
let cvs = 11;
const cvr = () => (cvs = (cvs * 16807) % 2147483647) / 2147483647;
const cvg = new T.Group(),
  /* luzes: [x, z, cor, força, alcance] */
  LAMP = [],
  /* veios prontos para usar: x e z do mundo, p pepitas, sala */
  VEIOS = [];
{
  cvg.position.x = CAVX;
  cvg.visible = false;
  sc.add(cvg);
  /* parede na direção a, saindo do ponto x, z */
  const parede = (x, z, a, f = -0.4) => {
    let r = 0;
    while (r < 40 && cavD(x + Math.cos(a) * r, z + Math.sin(a) * r) < f) r += 0.2;
    return [x + Math.cos(a) * r, z + Math.sin(a) * r];
  };
  const fix = new T.Group();
  /* tochas nas paredes do fundo, que a câmera vê de frente */
  for (const [x, z, a] of [
    [0, -46, -2.5],
    [0, -46, -1.95],
    [0, -46, -1.05],
    [0, -46, 3.1],
    [4, -8, -2.6],
    [4, -8, -1.9],
    [4, -8, 3],
    [-2, 32, -2.3],
    [-2, 32, -0.9],
    [4, 61, -2.5],
    [4, 61, -0.95],
    [50, 34, -2.4],
    [50, 34, -1.57],
    [50, 34, -0.8],
  ]) {
    const [u, v] = parede(x, z, a, -0.9);
    add(fix, 'c', woodM, u, 1.05, v, 0.14, 2.1, 0.14);
    add(fix, 't', ironM, u, 2.1, v, 0.34, 0.3, 0.34, 3.14);
    add(fix, 't', ironM, u, 0.1, v, 0.5, 0.2, 0.5);
    fireAt(cvg, u, 2.25, v, 0.95);
    LAMP.push([u, v, C(0xffb878), 3.4, 11]);
  }
  /* cristais: a cor muda em cada sala */
  for (const [x, z, L, cor] of [
    [0, -46, [2.5, 0.9, 0.2], 0x38c8d8],
    [4, -8, [2.3, 1.2, 0.3, -0.5, 3.7], 0x5ad86a],
    [-2, 32, [2.6, 1.9, 0.7, 0.1, 3.3, -1.6], 0xa060ff],
    [4, 61, [2.6, 1.57, 0.5, 3.3, -0.3, -1.57], 0xff5a2a],
    [50, 34, [2.6, 2, 1.2, 0.5, -0.2, -2.9], 0xffc23a],
  ])
    for (const a of L) {
      const [u, v] = parede(x, z, a, -0.2),
        m = eb(cor, 1.5),
        m2 = eb(cor, 0.8);
      for (let i = 0; i < 6; i++) {
        const h = 0.7 + cvr() * 1.5;
        add(
          fix,
          'd',
          i % 2 ? m : m2,
          u + (cvr() - 0.5) * 1.3,
          h * 0.35,
          v + (cvr() - 0.5) * 1.3,
          0.3 + cvr() * 0.25,
          h,
          0.3 + cvr() * 0.25,
          (cvr() - 0.5) * 0.9,
          cvr() * 3,
          (cvr() - 0.5) * 0.9,
        );
      }
      LAMP.push([u, v, C(cor), 3, 8]);
    }
  for (const [x, z] of COLUNA) LAMP.push([x + 1, z + 1.5, C(0x7a6a8a), 0.5, 4]);
  /* luz do dia na saída */
  LAMP.push([SAIDA.p[0], SAIDA.p[1], C(0xcfe8b0), 7, 9]);
  {
    const [x, z] = SAIDA.p,
      m = new T.Mesh(
        new T.CircleGeometry(1.9, 24),
        new T.MeshBasicMaterial({
          color: C(0xdff0b8).multiplyScalar(1.6),
          map: glowT,
          transparent: true,
          depthWrite: false,
          fog: false,
        }),
      );
    m.scale.set(1.5, 1.7, 1);
    m.position.set(x, 1.7, z - 1.3);
    cvg.add(m);
  }
  /* pedras e estalagmites rente à parede: não precisam de colisão */
  const pd = TM(rockT, 0.5, 0xb0a090);
  for (let i = 0, n = 0; i < 12000 && n < 205; i++) {
    const g4 = n >= 150,
      x = g4 ? 30 + cvr() * 40 : (cvr() - 0.5) * 56,
      z = g4 ? 12 + cvr() * 44 : -74 + cvr() * 149,
      d = cavD(x, z);
    if (d < -0.75 || d > 0.25) continue;
    n++;
    const s = 0.5 + cvr();
    if (n % 3)
      add(
        fix,
        'k',
        pd,
        x,
        s * 0.8,
        z,
        s * 0.75,
        s * 2,
        s * 0.75,
        (cvr() - 0.5) * 0.25,
        0,
        (cvr() - 0.5) * 0.25,
      );
    else add(fix, n % 2 ? 'r' : 'r2', pd, x, 0.15, z, s * 1.3, s * 0.9, s, 0, cvr() * 6);
  }
  /* casulos na sala das aranhas e ossos no covil */
  const teia = M(0xd8d4e4, { roughness: 1 }),
    osso = M(0xd8cba8);
  for (let i = 0; i < 16; i++) {
    const [u, v] = parede(-2, 32, cvr() * 6.28, -0.5 - cvr() * 0.6),
      s = 0.5 + cvr() * 0.5;
    add(fix, 's', teia, u, s * 0.4, v, s, s * 1.3, s, cvr() - 0.5, 0, cvr() - 0.5);
  }
  for (let i = 0; i < 26; i++) {
    const a = cvr() * 6.28,
      [u, v] = parede(4, 61, a, -0.8 - cvr() * 2.5);
    if (i % 5) add(fix, 'c', osso, u, 0.08, v, 0.09, 0.5 + cvr() * 0.5, 0.09, 1.57, 0, cvr() * 6);
    else add(fix, 's', osso, u, 0.16, v, 0.34, 0.3, 0.4, 0, cvr() * 6);
  }
  cvg.add(bakeFixo(fix));
  /* veios de minério: a pedra fica; as pepitas somem quando alguém quebra */
  const ouro = eb(0xffb52e, 1.5),
    prata = M(0xd8e2ea, { metalness: 0.8, roughness: 0.25 });
  for (const [a, b, an, sala] of VEIO) {
    const [x, z] = parede(a, b, an, -1),
      g = new T.Group(),
      r = new T.Group(),
      p = new T.Group();
    for (let i = 0; i < 4; i++)
      add(
        r,
        i % 2 ? 'r' : 'r2',
        pd,
        (cvr() - 0.5) * 1.1,
        0.25 + i * 0.14,
        (cvr() - 0.5) * 1.1,
        1.1 - i * 0.12,
        0.95,
        1,
        0,
        cvr() * 6,
      );
    for (let i = 0; i < 14; i++) {
      /* mais do lado da câmera */
      const u = 0.785 + (cvr() - 0.5) * 3.8,
        h = 0.25 + cvr() * 0.9,
        k = 1 - h * 0.45;
      add(
        p,
        'd',
        i % 3 ? ouro : prata,
        Math.cos(u) * k,
        h,
        Math.sin(u) * k,
        0.32,
        0.46,
        0.32,
        cvr(),
        cvr() * 3,
        cvr(),
      );
    }
    g.position.set(x, 0, z);
    g.add(bake(r), bake(p));
    cvg.add(g);
    VEIOS.push({ x: x + CAVX, z, p, sala });
    LAMP.push([x, z, C(0xffb52e), 1.1, 4]);
  }

  /* chão e rocha: uma malha de relevo só, com a luz das tochas pintada nos vértices */
  const Q = LEVE ? 1.1 : 0.75,
    X0 = -33,
    Z0 = -80,
    nx = Math.ceil(105 / Q),
    nz = Math.ceil(160 / Q),
    pt = [],
    TOM = [C(0xc8b49c), C(0xa8b09a), C(0xa49cb8), C(0xb89890), C(0xb8a888)];
  for (let j = 0; j <= nz; j++)
    for (let i = 0; i <= nx; i++) {
      const x = X0 + i * Q,
        z = Z0 + j * Q,
        d = cavD(x, z),
        s = cl((d + 0.35) / 1.3, 0, 1),
        y = s * s * (3 - 2 * s) * (2.9 + Math.sin(x * 0.9 + z * 0.4) * 0.5 + Math.sin(z * 1.3) * 0.35),
        k = TOM[Math.max(0, trecho(z, x))],
        /* a rocha some no escuro longe da sala */
        e = d > 0.6 ? Math.max(0, 1 - (d - 0.6) / 4) * 0.6 : 1,
        c = [0.62, 0.62, 0.7];
      for (const [a, b, cor, f, r] of d > 6 ? [] : LAMP) {
        const l = hy(x - a, z - b, (y - 1.5) * 0.7);
        if (l > r) continue;
        const g = f * (1 - l / r) ** 2;
        c[0] += cor.r * g;
        c[1] += cor.g * g;
        c[2] += cor.b * g;
      }
      pt.push({ x, y, z, d, c: [c[0] * k.r * e, c[1] * k.g * e, c[2] * k.b * e] });
    }
  const malha = (chao) => {
    const P = [],
      U = [],
      K = [];
    const tri = (...t) => {
      if (t.every((p) => p.d > 5)) return;
      if (t.every((p) => p.y < 0.5) != chao) return;
      for (const p of t) {
        P.push(p.x, p.y, p.z);
        chao ? U.push(p.x * 0.17, p.z * 0.17) : U.push((p.x - p.z) * 0.2, p.y * 0.28 + (p.x + p.z) * 0.12);
        K.push(...p.c);
      }
    };
    for (let j = 0; j < nz; j++)
      for (let i = 0; i < nx; i++) {
        const a = pt[j * (nx + 1) + i],
          b = pt[j * (nx + 1) + i + 1],
          c = pt[(j + 1) * (nx + 1) + i],
          d = pt[(j + 1) * (nx + 1) + i + 1];
        tri(a, c, b);
        tri(b, c, d);
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
    g.setAttribute('color', new T.Float32BufferAttribute(K, 3));
    g.computeVertexNormals();
    const t = chao ? dirtT : rockT,
      m = new T.MeshStandardMaterial({
        map: t,
        bumpMap: t,
        bumpScale: 0.06,
        vertexColors: true,
        roughness: 0.95,
        envMapIntensity: 0.4,
      }),
      /* a parede na frente do jogador fica furada, como as árvores */
      o = new T.Mesh(g, chao ? m : patch(m, 0, 1, 0));
    o.receiveShadow = true;
    o.castShadow = !chao;
    cvg.add(o);
  };
  malha(true);
  malha(false);
}
/* boca da caverna, na borda norte da floresta */
{
  const g = new T.Group(),
    [x, z] = BOCA.p,
    pd = TM(rockT, 0.4, 0xa8a294);
  for (const [a, b, c, s, h, k] of [
    [-3.7, 0.9, -0.6, 3.4, 4.2, 1],
    [3.8, 0.9, -0.5, 3.5, 4, 3],
    [-2.5, 3, -0.9, 3, 2.8, 5],
    [2.5, 3, -0.9, 3, 3, 2],
    [0, 4.1, -1, 4.6, 2.4, 4],
    [-5.9, 0.5, -1.8, 3.6, 2.6, 2],
    [6, 0.5, -1.8, 3.6, 2.8, 6],
    [0, 1.5, -4.6, 9, 6.4, 0],
  ]) {
    add(g, k % 2 ? 'r' : 'r2', pd, x + a, b, z + c, s, h, s * 0.95, 0, k);
    /* as de cima formam o arco: passa-se por baixo */
    if (b < 3) OB.push([x + a, z + c, s * 0.42]);
  }
  OB.push([x, z - 2.6, 1.2]);
  add(g, 's', eb(0x060408, 1), x, 0.9, z - 0.5, 3.9, 4.6, 1.4);
  for (const s of [-1, 1]) {
    add(g, 'c', woodM, x + s * 2.7, 1, z + 1.7, 0.16, 2, 0.16);
    add(g, 't', ironM, x + s * 2.7, 2, z + 1.7, 0.36, 0.3, 0.36, 3.14);
    OB.push([x + s * 2.7, z + 1.7, 0.2]);
    fireAt(sc, x + s * 2.7, 2.15, z + 1.7, 0.95);
    for (let i = 0; i < 4; i++)
      add(
        g,
        'd',
        eb(0x38c8d8, 1.5),
        x + s * (4.6 + i * 0.35),
        0.4,
        z + 1.1 - i * 0.3,
        0.3,
        1 + (i % 2) * 0.7,
        0.3,
        0.2,
        i,
        s * -0.35,
      );
  }
  sc.add(bakeFixo(g));
}

/* troca de mundo: luz, neblina e quais bichos entram na cena */
let emCav = false,
  onde3 = 0;
const CEU = {
  f: C(0x9db98a),
  c: C(0x07060a),
  /* serra */
  n: C(0x8fa6b8),
  sn: C(0xffe2c0),
  gn: C(0x5f7890),
  gf: hemi.groundColor.clone(),
  hf: hemi.color.clone(),
  hc: C(0xb8b4e0),
  sf: sun.color.clone(),
  sc: C(0xc0c8ff),
};
const LUZ0 = [pl1, pl2].map((l) => ({ p: l.position.clone(), c: l.color.clone(), d: l.distance }));
function trocaMundo() {
  const l = (onde3 = lado(S.x)),
    v = (emCav = l == 1),
    s = l == 2;
  sc.background.copy(v ? CEU.c : s ? CEU.n : CEU.f);
  sc.fog.color.copy(v ? CEU.c : s ? CEU.n : CEU.f);
  hemi.color.copy(v ? CEU.hc : CEU.hf);
  hemi.groundColor.copy(s ? CEU.gn : CEU.gf);
  hemi.intensity = v ? 1.05 : s ? 0.42 : 0.85;
  sun.color.copy(v ? CEU.sc : s ? CEU.sn : CEU.sf);
  sun.intensity = v ? 0.8 : s ? 1.35 : 3;
  sc.environment = v ? envC : envF;
  cvg.visible = v;
  seg.visible = neve.visible = s;
  pol.visible = Qv > 0 && !l;
  if (!v) {
    sc.fog.near = s ? 34 : 40;
    sc.fog.far = s ? 76 : 82;
    [pl1, pl2].forEach((l, i) => {
      l.position.copy(LUZ0[i].p);
      l.color.copy(LUZ0[i].c);
      l.distance = LUZ0[i].d;
    });
  }
  /* bicho do outro lado sai da cena, para não pesar */
  for (const m of mobs) lado(m.hx) == l ? sc.add(m.g) : sc.remove(m.g);
}
/* quanto mais fundo, mais perto fica o escuro. No Bonito, uma luz segue o jogador e outra a tocha mais próxima */
function luzCaverna() {
  const k = cam.position.distanceTo(v3.set(S.x, 1, S.z)),
    t = Math.max(0, trecho(S.z, S.x));
  sc.fog.near = k + [3, 1.5, 0, 2, 0.5][t];
  sc.fog.far = k + [24, 20, 16, 22, 17][t];
  if (!pl1.visible) return;
  let b = LAMP[0],
    bd = 1e9;
  for (const l of LAMP) {
    const d = hy(l[0] + CAVX - S.x, l[1] - S.z);
    if (l[3] > 2 && d < bd) [b, bd] = [l, d];
  }
  pl1.position.set(b[0] + CAVX, 2.6, b[1]);
  pl1.color.copy(b[2]);
  pl1.distance = 12;
  pl2.position.set(S.x + 0.8, 3.4, S.z + 0.8);
  pl2.color.copy(LUZ0[0].c);
  pl2.intensity = 2.2;
  pl2.distance = 11;
}
