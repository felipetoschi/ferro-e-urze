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
/* sombra redonda e barata dos monstros e moradores fora do Bonito */
const manchas = new T.InstancedMesh(
  new T.CircleGeometry(1, 16).rotateX(-Math.PI / 2),
  new T.MeshBasicMaterial({
    color: 0x000000,
    map: glowT,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  }),
  140,
);
manchas.frustumCulled = false;
sc.add(manchas);
function sombreia() {
  let n = 0;
  const poe = (x, z, r) =>
    manchas.setMatrixAt(n++, fm4.makeScale(r, 1, r).setPosition(x, 0.07 + brY(x, z), z));
  for (const m of mobs) if (!m.dead && m.g.visible && n < 130) poe(m.x, m.z, m.t.s * 1.5);
  for (const p of NPC) if (p.h) poe(p.x, p.z, 0.9);
  manchas.count = n;
  manchas.instanceMatrix.needsUpdate = true;
}
/* escala baixa a resolução sozinha quando o aparelho não acompanha */
let escala = 1,
  quadro = 0;
function setQ(n) {
  Qv = n;
  const dp = Math.min(devicePixelRatio, [1, 1.3, 1.75][n]) * escala;
  ren.setPixelRatio(dp);
  sun.shadow.mapSize.setScalar(n == 2 ? 2048 : 1024);
  if (sun.shadow.map) {
    sun.shadow.map.dispose();
    sun.shadow.map = null;
  }
  for (const o of GR) o.count = Math.ceil(o.userData.n * [0.2, 0.45, 1][n]);
  for (const b of BLOCOS) b.o.castShadow = b.o.userData.sombra && !(n == 0 && b.o.userData.folha);
  ren.shadowMap.type = n == 2 ? T.PCFSoftShadowMap : T.PCFShadowMap;
  ren.shadowMap.autoUpdate = n == 2;
  ren.shadowMap.needsUpdate = true;
  pl1.visible = pl2.visible = beamM.visible = n == 2;
  for (const m of mobs) for (const o of m.g.userData.ms) o.castShadow = n == 2;
  manchas.visible = n < 2;
  pol.visible = n > 0 && !onde3;
  comp = null;
  const pp = n == 2 && T.EffectComposer && T.UnrealBloomPass && ren.capabilities.isWebGL2;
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
        rt = new T.WebGLMultisampleRenderTarget(w, h, o);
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
  relevo();
  sizeR();
}
/* relevo das texturas só no Bonito: é o que mais pesa */
function relevo() {
  sc.traverse((o) => {
    const m = o.material;
    if (!m) return;
    if (m.bumpMap) m.userData.relevo = m.bumpMap;
    if (m.userData.relevo) m.bumpMap = Qv == 2 ? m.userData.relevo : null;
    m.needsUpdate = true;
  });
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
  if (emCav) luzCaverna();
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
  cull();
  if (Qv < 2) sombreia();
  if (Qv < 2) ren.shadowMap.needsUpdate = ++quadro % (Qv ? 2 : 3) == 0;
  comp ? comp.render(dt) : ren.render(sc, cam);
  if (!document.hidden) {
    fpT += dt;
    if (++fpN == 80) {
      if (fpT / 80 > 0.023) {
        if (escala > 0.75) {
          escala -= 0.15;
          setQ(Qv);
        } else if (S.q === undefined && Qv > 0) {
          escala = 1;
          setQ(Qv - 1);
        }
      }
      fpT = fpN = 0;
    }
  }
}
/* rastro da espada */
const TR = 12,
  TS = 3,
  TN = (TR - 1) * TS + 1,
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
/* curva que passa pelos pontos guardados, para o arco sair liso mesmo com poucos quadros */
const curva = (L, n, i, t) => {
  const p = [-1, 0, 1, 2].map((k) => L[cl(i + k, 0, L.length - 1)][n]),
    c = (e) => {
      const [a, b, d, f] = p.map((v) => v[e]);
      return b + 0.5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - f + t * (3 * (b - d) + f - a)));
    };
  return [c('x'), c('y'), c('z')];
};
function trailUp() {
  const A = P.act,
    p = A ? A.t / A.d : 0,
    on = A && (A.k < 4 || A.k > 5) && S.eq.arma && !P.dead && (A.k ? p > 0.1 : p > 0.26 && p < 0.72),
    [r0, r1] = est(S.eq.arma).r,
    a = V(0, 0, r0),
    b = V(0, 0, r1);
  H.sw.updateWorldMatrix(true, false);
  a.applyMatrix4(H.sw.matrixWorld);
  b.applyMatrix4(H.sw.matrixWorld);
  trA.unshift([a, b, on ? 1 : 0]);
  if (trA.length > TR) trA.pop();
  const g = S.eq.arma ? H.mt.arma.userData.g : [0, 0],
    c = g && g[1] ? C(g[0]).multiplyScalar(2.2) : new T.Color(0.9, 1.05, 1.3);
  for (let n = 0; n < TN; n++) {
    const i = Math.min(Math.floor(n / TS), trA.length - 1),
      t = n / TS - Math.floor(n / TS),
      o = trA[i][2] * (1 - t) + (trA[i + 1] ? trA[i + 1][2] : 0) * t,
      k = o * Math.pow(1 - n / TN, 1.6);
    trP.set([...curva(trA, 0, i, t), ...curva(trA, 1, i, t)], n * 6);
    trK.set([0, 0, 0, c.r * k, c.g * k, c.b * k], n * 6);
  }
  trG.attributes.position.needsUpdate = trG.attributes.color.needsUpdate = true;
}
const mobs = [];
/* l: nível diferente do normal (na caverna ele sobe conforme entra); ex: o que mais muda no bicho */
const spawn = (ti, hx, hz, l, ex) => {
  const t = l ? { ...MOB[ti], l, ...ex } : MOB[ti],
    b = beast(t),
    m = { t, ...b, hx, hz, el: false };
  mobs.push(m);
  revive(m);
  return m;
};
/* tamanho na tela e nome do bicho */
const tamanho = (m) => m.t.s * (m.el ? 1.45 : m.alfa ? ALFA.tam : 1),
  nomeMob = (m) => m.t.n + (m.alfa ? ' Alfa' : '');
/* animal Alfa: anel dourado em volta */
function poeAlfa(m) {
  if (m.halo) {
    m.g.remove(m.halo);
    m.halo = null;
  }
  if (!m.alfa) return;
  m.halo = new T.Mesh(
    ringG,
    new T.MeshBasicMaterial({
      color: C(0xffb52e),
      vertexColors: true,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      side: 2,
    }),
  );
  m.halo.rotation.x = -1.571;
  m.halo.position.y = 0.12;
  m.halo.scale.setScalar(1.7);
  m.g.add(m.halo);
  if (tm > 2 && lado(m.hx) == lado(S.x))
    log(
      `${nomeMob(m)} apareceu${m.t.cav ? ' na caverna' : ' em ' + onde(m.hx, m.hz)}: mais forte, com prêmio melhor.`,
      UNIC,
    );
}
/* o reset mudou, ou entrou outro personagem: quem está vivo ganha a força certa */
function arrumaMundo() {
  for (const m of mobs) if (!m.dead && !m.t.gd && !m.onda) revive(m, m.alfa);
}
/* alfa: força ser ou não ser; sem valor, sorteia */
function revive(m, alfa) {
  m.tiro = 0;
  const a = R() * 6.28,
    r = m.t.boss || m.t.fixo ? 0 : R() * (m.t.gd ? 4.5 : 3);
  m.x = m.hx + Math.cos(a) * r;
  m.z = m.hz + Math.sin(a) * r;
  if (blk(m.x, m.z)) {
    m.x = m.hx;
    m.z = m.hz;
  }
  m.el = m.t.gd == 1;
  const era = m.alfa;
  m.alfa = alfa ?? (!m.t.boss && !m.t.gd && R() < ALFA.p);
  if (m.alfa || era) poeAlfa(m);
  m.max = m.hp = Math.floor(mhp(m.t) * (m.el ? 4 : m.alfa ? ALFA.vida : 1) * mundo('vida'));
  m.dead = 0;
  m.ag = false;
  m.at = R();
  m.wt = R() * 4;
  m.tx = m.x;
  m.tz = m.z;
  m.ph = R() * 6;
  m.hit = 0;
  m.sw = 0;
  m.gp = false;
  m.rc = 0;
  m.ec = undefined;
  m.to = 0;
  m.agA = m.ch = m.vez = m.bravo = false;
  m.fg = undefined;
  m.rv = m.qb = 0;
  m.fr = m.fr ?? R() * 6;
  paraGolpe(m);
  m.g.visible = true;
  m.g.scale.setScalar(tamanho(m));
  m.g.rotation.set(0, R() * 6, 0);
}
