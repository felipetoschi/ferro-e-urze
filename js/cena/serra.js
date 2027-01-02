/* serra nevada: distância até a pedra (negativa no vale, positiva na encosta), em coordenada local.
   A grade de colisão e o relevo saem da mesma conta, como na caverna */
const serD = (x, z) => {
  const n =
    Math.sin(x * 0.31 + z * 0.17) * 0.8 +
    Math.sin(z * 0.43 - x * 0.12) * 0.7 +
    Math.sin(x * 0.9 + z * 0.8) * 0.3;
  let d = (hy(x / VALE[0], z / VALE[1]) - 1) * VALE[0] + n;
  for (const [a, b, c, e, r] of CRISTA) {
    const u = c - a,
      v = e - b,
      t = cl(((x - a) * u + (z - b) * v) / (u * u + v * v), 0, 1);
    d = Math.max(d, r - hy(x - a - u * t, z - b - v * t) + n * 0.5);
  }
  return d;
};
const serY = (x, z) => {
  const d = serD(x, z),
    s = cl((d + 0.4) / 2.2, 0, 1);
  return (
    s * s * (3 - 2 * s) * (2.6 + Math.sin(x * 0.7 + z * 0.3) * 0.6 + Math.sin(z * 1.1) * 0.4) +
    Math.max(0, d - 2) * (0.8 + Math.sin(x * 0.37 - z * 0.29) * 0.25)
  );
};
const seg = new T.Group(),
  /* obstáculos da serra, em coordenada local [x, z, raio] */
  OBS = [];
let neve;
{
  /* sorteio próprio, e o da floresta volta como estava */
  const sd0 = sd;
  sd = 777;
  seg.position.x = SERX;
  seg.visible = false;
  sc.add(seg);
  const neveT = tex(512, (x, n) => {
    x.fillStyle = '#e9eff5';
    x.fillRect(0, 0, n, n);
    blot(x, n, 160, ['#d5e0ea', '#f7fafc', '#cad8e5', '#ffffff'], 16, 70, 0.35);
    blot(x, n, 900, ['#ffffff', '#c3d2e0'], 0.6, 2.2, 0.6);
  });
  /* relevo: chão e encosta. Onde é íngreme aparece a pedra */
  const Q = LEVE ? 1.5 : 1,
    X0 = -76,
    Z0 = -88,
    nx = Math.ceil(152 / Q),
    nz = Math.ceil(176 / Q),
    pt = [],
    NE = C(0xced9e6),
    PE = C(0x5f5a5c),
    TR = C(0x8f8070);
  for (let j = 0; j <= nz; j++)
    for (let i = 0; i <= nx; i++) {
      const x = X0 + i * Q,
        z = Z0 + j * Q,
        y = serY(x, z),
        /* quanto sobe em 1 metro */
        g = Math.max(Math.abs(serY(x + 0.6, z) - y), Math.abs(serY(x, z + 0.6) - y)) / 0.6,
        c = NE.clone().lerp(PE, cl((g - 0.55) * 1.5 + Math.sin(x * 2.1 + z * 1.7) * 0.15, 0, 1));
      /* trilha pisada, da entrada até o topo */
      const t = Math.abs(x - Math.sin(z * 0.12) * 3);
      if (z > 20 && y < 0.3) c.lerp(TR, cl(1.7 - t * 0.6, 0, 1) * 0.55);
      pt.push({ x, y, z, d: serD(x, z), c });
    }
  const malha = (chao) => {
    const P = [],
      U = [],
      K = [],
      tri = (...t) => {
        if (t.every((p) => p.d > 13) || t.every((p) => p.y < 0.4) != chao) return;
        for (const p of t) {
          P.push(p.x, p.y, p.z);
          U.push(p.x * 0.13, p.z * 0.13 + p.y * 0.1);
          K.push(p.c.r, p.c.g, p.c.b);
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
    const m = new T.MeshStandardMaterial({
        map: neveT,
        bumpMap: neveT,
        bumpScale: 0.05,
        vertexColors: true,
        roughness: 0.9,
        envMapIntensity: 0.3,
        flatShading: !chao,
      }),
      o = new T.Mesh(g, chao ? m : patch(m, 0, 1, 0));
    o.receiveShadow = true;
    o.castShadow = !chao;
    seg.add(o);
  };
  malha(true);
  malha(false);
  /* gelo */
  const gelo = new T.MeshStandardMaterial({
      color: C(0x6fa3bd),
      map: neveT,
      roughness: 0.12,
      metalness: 0.15,
      envMapIntensity: 1.1,
      transparent: true,
      opacity: 0.62,
    }),
    risco = new T.MeshBasicMaterial({ color: C(0xeaf6ff), transparent: true, opacity: 0.5 });
  const fix = new T.Group();
  for (const [x, z, r] of GELO) {
    const s = new T.Shape();
    for (let i = 0; i <= 40; i++) {
      const a = (i % 40) * 0.15708,
        k = r * (1 + Math.sin(a * 3 + x) * 0.09 + Math.sin(a * 5 + z) * 0.05);
      s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k);
    }
    const o = new T.Mesh(new T.ShapeGeometry(s), gelo);
    o.rotation.x = -1.571;
    o.position.set(x, 0.03, z);
    o.receiveShadow = true;
    seg.add(o);
    /* rachaduras */
    for (let i = 0; i < 9; i++) {
      const a = sr() * 6.3,
        k = sr() * r * 0.6,
        l = new T.Mesh(new T.PlaneGeometry(0.05, 1.5 + sr() * 3), risco);
      l.rotation.set(-1.571, 0, sr() * 3);
      l.position.set(x + Math.cos(a) * k, 0.045, z + Math.sin(a) * k);
      seg.add(l);
    }
  }
  /* pinheiros, pedras e cristais */
  const P1 = [],
    P2 = [],
    R1 = [],
    R2 = [],
    livreS = (x, z, r) =>
      [...SPOTS, [0, ALCE.x, ALCE.z]].every((s) => hy(s[1] - x, s[2] - z) > (s[0] ? r : 10)) &&
      GELO.every((g) => hy(g[0] - x, g[1] - z) > g[2] + 1.5) &&
      hy(x - DESCE.p[0], z - DESCE.p[1]) > 11 &&
      (z < 20 || Math.abs(x - Math.sin(z * 0.12) * 3) > 3.5) &&
      OBS.every((o) => hy(o[0] - x, o[1] - z) > 1.9);
  for (let n = 0, i = 0; n < 150 && i < 9000; i++) {
    const x = (sr() - 0.5) * 120,
      z = (sr() - 0.5) * 144;
    if (serD(x, z) > -1.6 || !livreS(x, z, 3.4)) continue;
    n++;
    const s = 0.75 + sr() * 0.6,
      t = sr() * 6;
    if (n % 5 == 0) {
      (n % 2 ? R1 : R2).push([x + SERX, s * 0.35, z, s * 2.2, s * 1.6, s * 1.9, t]);
      OBS.push([x, z, s]);
    } else {
      (n % 2 ? P1 : P2).push([x + SERX, 0, z, s, s * (0.9 + sr() * 0.25), s, t]);
      OBS.push([x, z, s * 0.5]);
    }
  }
  /* na encosta, só enfeite */
  for (let n = 0, i = 0; n < (LEVE ? 90 : 170) && i < 9000; i++) {
    const x = (sr() - 0.5) * 144,
      z = (sr() - 0.5) * 168,
      d = serD(x, z);
    if (d < 1.6 || d > 9 || hy(x - DESCE.p[0], z - DESCE.p[1]) < 9) continue;
    n++;
    const s = 0.6 + sr() * 0.6;
    (n % 2 ? P1 : P2).push([x + SERX, serY(x, z) - 0.15, z, s, s, s, sr() * 6]);
  }
  /* galho com neve na ponta */
  const pinM = fm(needT, 0.006),
    base = pinM.onBeforeCompile;
  pinM.onBeforeCompile = (s) => {
    base(s);
    s.fragmentShader = s.fragmentShader.replace(
      '#include <color_fragment>',
      '#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.58,.68),smoothstep(.3,.75,vUv.y)*.85);',
    );
  };
  pinM.customProgramCacheKey = () => 'pinheiro com neve';
  const pdM = mossM('vec3(.55,.62,.72)');
  inst(trunkG(5, 0.24, 0.05, 0), barkM, [...P1, ...P2]);
  li(pine(5.9, 1.65, 1, 14), pinM, P1, [0x3f7a5c, 0x4b8768, 0x35704f]);
  li(pine(6.8, 1.4, 1.2, 15), pinM, P2, [0x3a7360, 0x4a8562]);
  inst('r', pdM, R1);
  inst('r2', pdM, R2);
  /* cristais de gelo ao pé das cristas */
  for (let n = 0, i = 0; n < 34 && i < 9000; i++) {
    const x = (sr() - 0.5) * 112,
      z = (sr() - 0.5) * 138,
      d = serD(x, z);
    if (d < -0.5 || d > 0.1 || z > 52) continue;
    n++;
    for (let k = 0; k < 4; k++) {
      const h = 0.6 + sr() * 1.3;
      add(
        fix,
        'd',
        eb(0x8fdcff, k % 2 ? 1.3 : 0.8),
        x + (sr() - 0.5) * 1.2,
        h * 0.35,
        z + (sr() - 0.5) * 1.2,
        0.3,
        h,
        0.3,
        (sr() - 0.5) * 0.8,
        sr() * 3,
        (sr() - 0.5) * 0.8,
      );
    }
  }
  /* acampamento abandonado na entrada */
  const lona = M(0x8a6a4a, { roughness: 1 });
  for (const [x, z, r] of [
    [-8.5, 61, 0.5],
    [8.5, 62, -0.6],
  ]) {
    add(fix, 'k', lona, x, 1.1, z, 2.9, 2.3, 2.9, 0, r);
    add(fix, 'c', woodM, x, 1.35, z, 0.09, 2.7, 0.09);
    OBS.push([x, z, 1.2]);
  }
  for (let i = 0; i < 7; i++)
    add(
      fix,
      'r',
      TM(rockT, 0.5, 0xb8c0c8),
      5 + Math.cos(i * 0.9) * 0.6,
      0.1,
      57 + Math.sin(i * 0.9) * 0.6,
      0.36,
    );
  fireAt(seg, 5, 0.15, 57, 1);
  OBS.push([5, 57, 0.7]);
  for (const s of [-1, 1]) {
    add(fix, 'c', woodM, s * 2.6, 1, 65.5, 0.16, 2, 0.16);
    add(fix, 't', ironM, s * 2.6, 2, 65.5, 0.36, 0.3, 0.36, 3.14);
    fireAt(seg, s * 2.6, 2.15, 65.5, 0.9);
    OBS.push([s * 2.6, 65.5, 0.2]);
  }
  seg.add(bakeFixo(fix));
  /* neve caindo em volta do jogador */
  const g = new T.BufferGeometry(),
    a = new Float32Array((LEVE ? 350 : 800) * 3).map((_, i) => sr() * (i % 3 == 1 ? 14 : 50));
  g.setAttribute('position', new T.BufferAttribute(a, 3));
  neve = new T.Points(
    g,
    new T.ShaderMaterial({
      uniforms: { uT, uC: pol.material.uniforms.uC, uK: pol.material.uniforms.uK },
      vertexShader:
        'uniform float uT,uK;uniform vec3 uC;varying float a;void main(){vec3 p=position;p.x+=uT*.9+sin(uT*.8+position.y)*.5;p.z+=uT*.3+sin(uT*.6+position.x)*.5;p.xz=mod(p.xz-uC.xz,50.)-25.+uC.xz;p.y=mod(p.y-uT*(1.5+fract(position.x)),14.);a=.5+.5*fract(position.z);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=uK*(60.+70.*fract(position.x*3.))/gl_Position.w;}',
      fragmentShader:
        'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.),a*.85*smoothstep(1.,.3,d));}',
      transparent: true,
      depthWrite: false,
    }),
  );
  neve.frustumCulled = false;
  neve.visible = false;
  sc.add(neve);
  sd = sd0;
}
/* passagem para a serra, no fim da estrada do oeste */
{
  const g = new T.Group(),
    [x, z] = PASSO.p,
    pd = mossM('vec3(.55,.62,.72)');
  for (const [a, b, c, s, h, k] of [
    [-0.6, 0.9, -4, 3.4, 4.4, 1],
    [-0.5, 0.9, 4, 3.5, 3.8, 3],
    [-1.8, 0.8, -6.3, 3.6, 2.8, 2],
    [-1.8, 0.8, 6.4, 3.4, 2.6, 6],
    [-5, 1.2, -2.6, 4.5, 5.6, 5],
    [-5.2, 1.2, 2.8, 4.5, 5, 4],
  ]) {
    add(g, k % 2 ? 'r' : 'r2', pd, x + a, b, z + c, s * 0.95, h, s, 0, k);
    OB.push([x + a, z + c, s * 0.42]);
  }
  for (const s of [-1, 1]) {
    add(g, 'c', woodM, x + 2, 1, z + s * 2.7, 0.16, 2, 0.16);
    add(g, 't', ironM, x + 2, 2, z + s * 2.7, 0.36, 0.3, 0.36, 3.14);
    OB.push([x + 2, z + s * 2.7, 0.2]);
    fireAt(sc, x + 2, 2.15, z + s * 2.7, 0.95);
  }
  sc.add(bakeFixo(g));
  /* neve que escapa pela passagem */
  for (const [a, r, o] of [
    [-1.5, 4.6, 0.95],
    [1.6, 3, 0.7],
  ]) {
    const m = new T.Mesh(
      new T.CircleGeometry(r, 32),
      new T.MeshBasicMaterial({
        color: C(0xe8f2fa),
        map: glowT,
        transparent: true,
        opacity: o,
        depthWrite: false,
      }),
    );
    m.rotation.x = -1.571;
    m.position.set(x + a, 0.05, z);
    sc.add(m);
  }
}
