/* habilidades dos níveis 25 e 40. P.act.k: 6 Salto, 7 Onda de Corte (5 é a esquiva) */

/* onde o Salto cai: no alvo, ou o mais perto que dá a pé, para não atravessar muralha nem rio */
function quedaSalto(rg, ax, az) {
  const a = P.rot,
    d = Math.min(rg, ax == null ? 4 : hy(ax - S.x, az - S.z)),
    x = S.x + Math.sin(a) * d,
    z = S.z + Math.cos(a) * d;
  if (!blk(x, z) && desl(x) == desl(S.x) && !inTown(x, z)) {
    let n = 0,
      [u, v] = [S.x, S.z];
    for (const [b, c] of path(S.x, S.z, x, z)) {
      n += hy(b - u, c - v);
      [u, v] = [b, c];
    }
    if (n && n < d * 1.6 + 3) return [x, z];
  }
  const l = Math.max(0, Math.min(d, livre(S.x, S.z, a, d)) - 0.3);
  return [S.x + Math.sin(a) * l, S.z + Math.cos(a) * l];
}
function salta(k, mu, ax, az) {
  const [x, z] = quedaSalto(k.rg, ax, az);
  P.path = [];
  P.act = { k: 6, t: 0, d: 0.62, x0: S.x, z0: S.z, x, z, mu, s: k };
  toca('investida') || snd(200, 0.3, 'sawtooth', 0.06, 900);
}
/* no ar de 15% a 70% do tempo; a pancada sai na queda */
function passoSalto() {
  const a = P.act,
    p = cl((a.t / a.d - 0.15) / 0.55, 0, 1);
  S.x = a.x0 + (a.x - a.x0) * p;
  S.z = a.z0 + (a.z - a.z0) * p;
  a.h = Math.sin(p * Math.PI) * 2.6;
  if (p < 1 || a.ok) return;
  a.ok = true;
  eff(ringG, S.x, S.z, a.s.r * 1.1, 0xffd76b, 0, 0.5, 0.25);
  poeira(S.x, S.z);
  toca('tremor', { x: S.x, z: S.z }) || snd(70, 0.35, 'sawtooth', 0.1, 30);
  for (const m of near(S.x, S.z, a.s.r)) {
    hurt(m, a.mu);
    if (!m.dead && !m.t.boss) {
      paraGolpe(m);
      m.to = a.s.to;
    }
  }
}

function soltaCorte(k, mu) {
  P.act = { k: 7, t: 0, d: 0.34 };
  const c = { x: S.x, z: S.z, a: P.rot, l: k.rg, r: k.r, mu, hs: new Set() };
  if (!segundoPlano()) {
    c.m = new T.Mesh(
      arcG,
      BM({
        color: 0x8ff0de,
        vertexColors: true,
        blending: T.AdditiveBlending,
        transparent: true,
        side: 2,
        depthWrite: false,
      }),
    );
    c.m.rotation.y = P.rot - 1.571;
    c.m.scale.set(2.3, 1, 2.3);
    c.m.position.set(c.x, 1, c.z);
    sc.add(c.m);
  }
  P.cortes.push(c);
  toca('meialua', { r: 0.75, v: 1.2 }) || snd(500, 0.25, 'sawtooth', 0.06, 1400);
}
function voaCortes(dt) {
  for (let i = P.cortes.length; i--;) {
    const c = P.cortes[i],
      v = Math.min(c.l, 24 * dt);
    c.l -= v;
    c.x += Math.sin(c.a) * v;
    c.z += Math.cos(c.a) * v;
    if (c.m) {
      c.m.position.set(c.x, 1, c.z);
      c.m.material.opacity = Math.min(0.9, c.l * 0.35);
    }
    for (const m of near(c.x, c.z, c.r))
      if (!c.hs.has(m)) {
        c.hs.add(m);
        hurt(m, c.mu);
      }
    /* parede da caverna e crista da serra seguram o corte; entre as árvores ele passa */
    if (c.l > 0 && !(naCav(c.x) && blk(c.x, c.z)) && !(naSer(c.x) && serD(c.x - SERX, c.z) > -0.5)) continue;
    if (c.m) {
      sc.remove(c.m);
      c.m.material.dispose();
    }
    P.cortes.splice(i, 1);
  }
}
