/* pós-processamento */
let comp = null,
  Qv = 2,
  bloom = null;
const finS = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;varying vec2 v;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(tDiffuse,v).rgb*.6;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.03);c=mix(c,c*vec3(1.05,1.,.92),smoothstep(.2,.9,l));c+=vec3(.0,.006,.014)*(1.-l);float d=length((v-.5)*vec2(1.05,1.));c*=1.-smoothstep(.42,.95,d)*.5;gl_FragColor=vec4(pow(max(c,0.),vec3(1./2.2)),1.);}`,
};
function setQ(n) {
  Qv = n;
  const dp = Math.min(devicePixelRatio, n == 2 ? 1.75 : n ? 1.15 : 1);
  ren.setPixelRatio(dp);
  sun.shadow.mapSize.setScalar(n == 2 ? 2048 : 1024);
  if (sun.shadow.map) {
    sun.shadow.map.dispose();
    sun.shadow.map = null;
  }
  GR[0].count = [4500, 9000, 15000][n];
  pol.visible = n > 0;
  comp = null;
  const pp = n > 0 && T.EffectComposer && T.UnrealBloomPass && ren.capabilities.isWebGL2;
  if (pp) {
    try {
      const o = {
          type: T.HalfFloatType,
          format: T.RGBAFormat,
          minFilter: T.LinearFilter,
          magFilter: T.LinearFilter,
        },
        w = innerWidth * dp,
        h = innerHeight * dp,
        rt = n == 2 ? new T.WebGLMultisampleRenderTarget(w, h, o) : new T.WebGLRenderTarget(w, h, o);
      if (rt.samples) rt.samples = 4;
      comp = new T.EffectComposer(ren, rt);
      comp.addPass(new T.RenderPass(sc, cam));
      bloom = new T.UnrealBloomPass(new T.Vector2(innerWidth / 2, innerHeight / 2), 0.42, 0.5, 0.96);
      comp.addPass(bloom);
      comp.addPass(new T.ShaderPass(finS));
    } catch (_) {
      comp = null;
    }
  }
  ren.outputEncoding = comp ? T.LinearEncoding : T.sRGBEncoding;
  ren.toneMapping = comp ? T.NoToneMapping : T.ACESFilmicToneMapping;
  ren.toneMappingExposure = 0.8;
  sc.traverse((o) => {
    if (o.material) o.material.needsUpdate = true;
  });
  sizeR();
}
function sizeR() {
  const w = innerWidth,
    h = innerHeight;
  ren.setSize(w, h, false);
  if (comp) {
    comp.setPixelRatio(ren.getPixelRatio());
    comp.setSize(w, h);
  }
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
}
let fpT = 0,
  fpN = 0;
function paint(dt) {
  uT.value = tm;
  pol.material.uniforms.uC.value.set(S.x, 0, S.z);
  pol.material.uniforms.uK.value = ren.getPixelRatio();
  for (const f of FL)
    for (const s of f.children) {
      const { i, s: z } = s.userData,
        p = (tm * (1.1 + i * 0.25) + i * 0.27 + f.position.x) % 1;
      s.position.y = p * z * (0.35 + i * 0.1);
      s.position.x = Math.sin(tm * 7 + i * 2) * 0.05 * z;
      s.scale.set(z * (1 - i * 0.2) * (1 - p * 0.6), z * (1.35 - i * 0.22) * (1 - p * 0.4), 1);
      s.material.opacity = (1 - p) * 0.8;
    }
  pl1.intensity = 2.6 + Math.sin(tm * 11) * 0.6 + Math.sin(tm * 17) * 0.5;
  pl2.intensity = 4 + Math.sin(tm * 13) * 0.7;
  v3.set(S.x, 1.2, S.z).applyMatrix4(cam.matrixWorldInverse);
  const dz = -v3.z;
  v3.applyMatrix4(cam.projectionMatrix);
  const dp = ren.getPixelRatio();
  uS.value.set(
    ((v3.x + 1) / 2) * innerWidth * dp,
    ((v3.y + 1) / 2) * innerHeight * dp,
    dz,
    Math.min(innerWidth, innerHeight) * 0.2 * dp,
  );
  comp ? comp.render(dt) : ren.render(sc, cam);
  if (S.q === undefined && !document.hidden) {
    fpT += dt;
    if (++fpN == 100) {
      if (fpT / 100 > 0.03 && Qv > 0) setQ(Qv - 1);
      fpT = fpN = 0;
    }
  }
}
/* rastro da espada */
const TN = 16,
  trP = new Float32Array(TN * 6),
  trK = new Float32Array(TN * 6),
  trG = new T.BufferGeometry();
trG.setAttribute('position', new T.BufferAttribute(trP, 3));
trG.setAttribute('color', new T.BufferAttribute(trK, 3));
{
  const a = [];
  for (let i = 0; i < TN - 1; i++) a.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  trG.setIndex(a);
}
const trail = new T.Mesh(
  trG,
  new T.MeshBasicMaterial({
    vertexColors: true,
    blending: T.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    side: 2,
  }),
);
trail.frustumCulled = false;
sc.add(trail);
let trA = [];
function trailUp() {
  const on = P.act && P.act.k < 4 && S.eq.arma && !P.dead,
    a = V(0, 0, 0.6),
    b = V(0, 0, 2.05);
  H.sw.updateWorldMatrix(true, false);
  a.applyMatrix4(H.sw.matrixWorld);
  b.applyMatrix4(H.sw.matrixWorld);
  trA.unshift([a, b, on ? 1 : 0]);
  if (trA.length > TN) trA.pop();
  const g = S.eq.arma ? H.mt.arma.userData.g : [0, 0],
    c = g && g[1] ? C(g[0]).multiplyScalar(2.2) : new T.Color(0.9, 1.05, 1.3);
  trA.forEach(([a, b, o], i) => {
    const k = o * Math.pow(1 - i / TN, 1.6);
    trP.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
    trK.set([0, 0, 0, c.r * k, c.g * k, c.b * k], i * 6);
  });
  trG.attributes.position.needsUpdate = trG.attributes.color.needsUpdate = true;
}
const mobs = [];
const spawn = (ti, hx, hz) => {
  const t = MOB[ti],
    b = beast(t),
    m = { t, ...b, hx, hz, el: false };
  mobs.push(m);
  revive(m);
  return m;
};
/* sorteia um lugar livre; quanto mais forte o monstro, mais longe da vila */
function sorteiaLugar(m) {
  const longe = 24 + m.t.l * 2.2;
  for (let i = 0; i < 400; i++) {
    const x = (R() - 0.5) * 122,
      z = (R() - 0.5) * 122;
    if (Math.abs(hy(x, z) - longe) > 11 || rvD(x, z) < 8 || blk(x, z) || hy(x - S.x, z - S.z) < 14) continue;
    if (SPOT.some((s) => hy(s[1] - x, s[2] - z) < 7)) continue;
    m.hx = x;
    m.hz = z;
    return;
  }
}
function spawnSolto(tipo) {
  const m = spawn(tipo, 0, -40);
  m.solto = true;
  revive(m);
}
function revive(m) {
  if (m.solto) sorteiaLugar(m);
  const a = R() * 6.28,
    r = m.t.boss || m.solto ? 0 : R() * 4.5;
  m.x = m.hx + Math.cos(a) * r;
  m.z = m.hz + Math.sin(a) * r;
  m.el = m.t.gd == 1;
  m.max = m.hp = mhp(m.t) * (m.el ? 4 : 1);
  m.dead = 0;
  m.ag = false;
  m.at = R();
  m.wt = R() * 4;
  m.tx = m.x;
  m.tz = m.z;
  m.ph = R() * 6;
  m.hit = 0;
  m.sw = 0;
  m.g.visible = true;
  m.g.scale.setScalar(m.t.s * (m.el ? 1.45 : 1));
  m.g.rotation.set(0, R() * 6, 0);
}
