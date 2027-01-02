/* itens caídos no chão: um modelo pequeno por tipo e cor, feito uma vez e repetido */
const MODCH = {};
/* halo no chão com a cor da raridade */
const haloG = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const haloM = {};
function modeloChao(d, c) {
  const i = d.it,
    k =
      d.frag !== undefined
        ? 'frag' + d.frag
        : d.gold
          ? 'ouro'
          : d.gem
            ? 'gem' + d.gem
            : i.s + i.t + (i.w || '');
  if (!MODCH[k]) {
    const g = new T.Group(),
      cor = i && !isP(i) ? (i.s == 'manto' ? '#b02848' : acc(i) ? ACC[i.t] : mat(i).c) : c,
      me = i && !isP(i) && (acc(i) || mat(i).me),
      m = M(cor, me ? { metalness: 0.7, roughness: 0.3 } : { roughness: 0.8 }),
      es = M(0x4a2c1a),
      o = M(0xd9a441, { metalness: 0.8, roughness: 0.3 });
    if (d.frag !== undefined) {
      const b = M(c, { emissive: c, emissiveIntensity: 1.2, roughness: 0.1 });
      add(g, 'd', b, 0, 0.8, 0, 0.6, 1.5, 0.5, 0, 0, 0.2);
      add(g, 'd', b, 0.32, 0.45, 0.1, 0.3, 0.8, 0.3, 0, 0.5, -0.5);
      add(g, 'd', b, -0.3, 0.4, -0.1, 0.26, 0.7, 0.26, 0.3, 0, 0.6);
    } else if (d.gold)
      for (let n = 0; n < 9; n++)
        add(
          g,
          'c',
          o,
          Math.cos(n * 2.4) * n * 0.03,
          0.05 + (9 - n) * 0.022,
          Math.sin(n * 2.4) * n * 0.03,
          0.26,
          0.05,
          0.26,
          n % 3 ? 0.15 : 0,
          0,
          n % 2 ? 0.2 : -0.1,
        );
    else if (d.gem) {
      const b = M(c, { emissive: c, emissiveIntensity: 1.1, roughness: 0.15 });
      add(g, 'd', b, 0, 0.36, 0, 0.36, 0.56, 0.36);
      add(g, 'd', b, 0.2, 0.2, 0.05, 0.18, 0.3, 0.18, 0, 0.5, -0.5);
    } else if (i.w == 1) {
      add(g, 'c', es, 0, 0.5, 0, 0.07, 1, 0.07);
      for (const s of i.t ? [-1, 1] : [1]) {
        add(g, 'b', m, s * 0.17, 0.88, 0, 0.26, 0.24, 0.05);
        add(g, 'b', m, s * 0.3, 0.88, 0, 0.07, 0.42, 0.04);
      }
      add(g, 'b', o, 0, 0.88, 0, 0.12, 0.28, 0.1);
      g.rotation.z = 0.22;
    } else if (i.w == 2) {
      add(g, 'c', es, 0, 0.66, 0, 0.055, 1.3, 0.055);
      add(g, 'd', m, 0, 1.45, 0, 0.17, 0.5, 0.05);
      add(g, 'c', o, 0, 1.2, 0, 0.1, 0.1, 0.1);
      g.rotation.z = 0.22;
    } else if (i.w == 3)
      for (const s of [-1, 1]) {
        const k = new T.Group();
        k.position.x = s * 0.16;
        k.rotation.z = s * 0.3;
        add(k, 'b', m, 0, 0.26, 0, 0.1, 0.52, 0.035);
        add(k, 'b', o, 0, 0.54, 0, 0.24, 0.05, 0.08);
        add(k, 'c', es, 0, 0.64, 0, 0.055, 0.18, 0.055);
        g.add(k);
      }
    else if (i.s == 'arma') {
      /* fincada no chão */
      add(g, 'b', m, 0, 0.42, 0, 0.15 + i.t * 0.02, 0.9, 0.045);
      add(g, 'b', o, 0, 0.88, 0, 0.44, 0.07, 0.1);
      add(g, 'c', es, 0, 1.02, 0, 0.07, 0.24, 0.07);
      add(g, 's', o, 0, 1.17, 0, 0.12);
      g.rotation.z = 0.22;
    } else if (i.s == 'escudo') {
      add(g, 'c', m, 0, 0.42, 0, 0.78, 0.08, 0.78, 1.35);
      add(g, 'q', o, 0, 0.42, 0.02, 0.76, 0.76, 0.8, -0.22);
      add(g, 's', o, 0, 0.43, 0.06, 0.22, 0.22, 0.12);
    } else if (i.s == 'elmo') {
      add(g, 'h', m, 0, 0.2, 0, 0.58, 0.72, 0.64);
      add(g, 'c', m, 0, 0.14, 0, 0.6, 0.18, 0.66);
      add(g, 'x', M(0x120a08), 0, 0.22, 0.27, 0.36, 0.1, 0.16);
      if (me) add(g, 'b', o, 0, 0.38, 0.02, 0.06, 0.36, 0.66);
    } else if (i.s == 'peito') {
      add(g, 's', m, 0, 0.4, 0, 0.66, 0.74, 0.42);
      for (const s of [-1, 1]) add(g, 's', m, s * 0.36, 0.62, 0, 0.32, 0.26, 0.36);
      add(g, 'c', es, 0, 0.18, 0, 0.56, 0.09, 0.4);
      add(g, 'b', o, 0, 0.18, 0.2, 0.12, 0.12, 0.05);
    } else if (i.s == 'calca') {
      for (const s of [-1, 1]) add(g, 't', m, s * 0.15, 0.3, 0, 0.3, 0.6, 0.3, 3.14);
      add(g, 'c', es, 0, 0.6, 0, 0.56, 0.11, 0.34);
      add(g, 'b', o, 0, 0.6, 0.17, 0.12, 0.12, 0.05);
    } else if (i.s == 'luvas')
      for (const s of [-1, 1]) {
        add(g, 't', m, s * 0.2, 0.16, 0, 0.28, 0.32, 0.28);
        add(g, 's', m, s * 0.2, 0.4, 0.02, 0.24, 0.28, 0.17);
        add(g, 's', m, s * 0.07, 0.36, 0.05, 0.09, 0.18, 0.09, 0, 0, s * 0.5);
      }
    else if (i.s == 'botas')
      for (const s of [-1, 1]) {
        add(g, 't', m, s * 0.17, 0.3, -0.06, 0.25, 0.5, 0.27, 3.14);
        add(g, 's', m, s * 0.17, 0.1, 0.08, 0.24, 0.2, 0.5);
        add(g, 'c', es, s * 0.17, 0.53, -0.06, 0.27, 0.08, 0.29);
      }
    else if (i.s == 'manto') {
      for (let n = 0; n < 5; n++)
        add(g, 's', m, (n - 2) * 0.13, 0.13 + (n % 2) * 0.05, 0, 0.24, 0.22, 0.62 - Math.abs(n - 2) * 0.06);
      add(g, 's', M(0xd9cbb0), 0, 0.24, -0.22, 0.6, 0.2, 0.24);
    } else if (acc(i)) {
      add(g, 'q', m, 0, 0.3, 0, i.s == 'anel' ? 0.34 : 0.5, i.s == 'anel' ? 0.34 : 0.5, 0.5);
      const c2 = i.s == 'anel' ? 0x4fd0c4 : 0xd8394a;
      add(
        g,
        'd',
        M(c2, { emissive: c2, emissiveIntensity: 0.6, roughness: 0.15 }),
        0,
        i.s == 'anel' ? 0.52 : 0.06,
        0,
        0.17,
        0.2,
        0.17,
      );
    } else if (i.s == 'tel') {
      add(g, 'c', M(0xf0dfb0), 0, 0.13, 0, 0.2, 0.62, 0.2, 1.571);
      for (const z of [-0.33, 0.33]) add(g, 'c', es, 0, 0.13, z, 0.13, 0.09, 0.13, 1.571);
      add(g, 'c', M(0x8d5bd0), 0, 0.13, 0, 0.215, 0.1, 0.215, 1.571);
    } else if (i.s == 'poh' && !i.t) {
      add(g, 's', M(0xd8303c, { roughness: 0.35 }), 0, 0.2, 0, 0.42, 0.38, 0.42);
      add(g, 'c', es, 0, 0.42, 0, 0.04, 0.14, 0.04, 0, 0, 0.2);
      add(g, 's', M(0x6fb04a), 0.09, 0.44, 0, 0.18, 0.04, 0.1, 0, 0, 0.3);
    } else {
      const li = i.s == 'poh' ? 0xe02f42 : 0x3a78ea,
        e = 0.85 + i.t * 0.1;
      add(
        g,
        's',
        M(li, { emissive: li, emissiveIntensity: 0.35, roughness: 0.1 }),
        0,
        0.2 * e,
        0,
        0.42 * e,
        0.4 * e,
        0.42 * e,
      );
      add(g, 'c', M(0xcfe0e0, { roughness: 0.15 }), 0, 0.43 * e, 0, 0.15 * e, 0.18 * e, 0.15 * e);
      add(g, 'c', es, 0, 0.55 * e, 0, 0.17 * e, 0.09 * e, 0.17 * e);
    }
    const r = new T.Group();
    r.add(g);
    MODCH[k] = bake(r);
  }
  const r = MODCH[k].clone(),
    h = new T.Mesh(
      haloG,
      haloM[c] ||
        (haloM[c] = new T.MeshBasicMaterial({
          map: glowT,
          color: C(c).multiplyScalar(0.55),
          blending: T.AdditiveBlending,
          transparent: true,
          depthWrite: false,
        })),
    );
  h.scale.setScalar(1.7);
  h.position.y = 0.06;
  r.add(h);
  return r;
}
