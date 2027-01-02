/* ===== cena ===== */
let tm = 0;
const T = THREE,
  ren = new T.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
ren.shadowMap.enabled = true;
ren.shadowMap.type = T.PCFSoftShadowMap;
const C = (c) => new T.Color(c).convertSRGBToLinear();
const sc = new T.Scene();
sc.background = C(0x9db98a);
sc.fog = new T.Fog(C(0x9db98a), 40, 82);
const cam = new T.PerspectiveCamera(34, 1, 1, 140);
/* câmera sempre perto: do mais perto ao limite são 3 voltas da roda do mouse */
const ZOOM = [0.55, 0.55 * 1.1 ** 3];
let zoom = ZOOM[1];
const hemi = new T.HemisphereLight(C(0xd6e8ff), C(0x55602f), 0.85);
sc.add(hemi);
const sun = new T.DirectionalLight(C(0xffdca6), 3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 27, bottom: -27, near: 5, far: 100 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.035;
sc.add(sun, sun.target);
const envOf = (r, k = 1) => {
  const s = new T.Scene(),
    g = new T.SphereGeometry(10, 24, 16),
    p = g.attributes.position,
    c = [],
    a = C(0xbfd8ff),
    b = C(0xffe2b0),
    d = C(0x3c4a26),
    o = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 10;
    y > 0 ? o.copy(b).lerp(a, Math.min(1, y * 1.6)) : o.copy(b).lerp(d, Math.min(1, -y * 4));
    c.push(o.r * k, o.g * k, o.b * k);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: 1 })));
  const l = new T.Mesh(
    new T.SphereGeometry(1.6, 12, 8),
    new T.MeshBasicMaterial({ color: new T.Color(9 * k, 7.5 * k, 5 * k) }),
  );
  l.position.set(-5, 6, 3);
  s.add(l);
  const q = new T.PMREMGenerator(r),
    t = q.fromScene(s, 0.03).texture;
  q.dispose();
  return t;
};
/* reflexo da floresta e, mais escuro, o da caverna */
const envF = envOf(ren),
  envC = envOf(ren, 0.22);
sc.environment = envF;
let sd = 7;
const sr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
/* texturas pintadas em código */
const tex = (n, f, srgb = true) => {
  const c = document.createElement('canvas');
  c.width = c.height = n;
  f(c.getContext('2d'), n);
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.encoding = T.sRGBEncoding;
  return t;
};
const pk = (a) => a[Math.floor(sr() * a.length)];
const wrap = (n, x, y, r, f) => {
  for (const i of [-n, 0, n])
    for (const j of [-n, 0, n])
      if (x + i > -r && x + i < n + r && y + j > -r && y + j < n + r) f(x + i, y + j);
};
const blot = (x, n, N, cs, a, b, al = 1) => {
  for (let i = 0; i < N; i++) {
    const X = sr() * n,
      Y = sr() * n,
      r = a + sr() * (b - a),
      k = 0.5 + sr() * 0.5,
      t = sr() * 3;
    x.fillStyle = pk(cs);
    x.globalAlpha = al * (0.4 + sr() * 0.6);
    wrap(n, X, Y, r, (u, v) => {
      x.beginPath();
      x.ellipse(u, v, r, r * k, t, 0, 7);
      x.fill();
    });
  }
  x.globalAlpha = 1;
};
const grassT = tex(1024, (x, n) => {
  x.fillStyle = '#5d7a35';
  x.fillRect(0, 0, n, n);
  blot(x, n, 240, ['#4c6a2c', '#6d8a3c', '#7a8f45', '#456226'], 20, 80, 0.35);
  x.lineCap = 'round';
  for (let i = 0; i < 15000; i++) {
    const X = sr() * n,
      Y = sr() * n,
      l = 6 + sr() * 15,
      a = -1.57 + (sr() - 0.5) * 1.8;
    x.strokeStyle = pk(['#3f5c22', '#547532', '#6f9140', '#86a64c', '#9db35c', '#4a6a2a']);
    x.globalAlpha = 0.65;
    x.lineWidth = 1 + sr() * 1.7;
    wrap(n, X, Y, 20, (u, v) => {
      x.beginPath();
      x.moveTo(u, v);
      x.lineTo(u + Math.cos(a) * l, v + Math.sin(a) * l);
      x.stroke();
    });
  }
  x.globalAlpha = 1;
  blot(x, n, 120, ['#8a7a45', '#6b5a32'], 2, 5, 0.6);
});
const dirtT = tex(512, (x, n) => {
  x.fillStyle = '#8d6f4a';
  x.fillRect(0, 0, n, n);
  blot(x, n, 200, ['#7a5d3b', '#a3845a', '#6e5334', '#b0926a'], 12, 50, 0.3);
  blot(x, n, 2600, ['#6b5133', '#a98a60', '#c0a47a', '#59432a'], 0.6, 2.4, 0.7);
  for (let i = 0; i < 90; i++) {
    const X = sr() * n,
      Y = sr() * n,
      r = 3 + sr() * 8;
    wrap(n, X, Y, r + 3, (u, v) => {
      x.fillStyle = '#0004';
      x.beginPath();
      x.ellipse(u + 1.5, v + 2, r, r * 0.75, 0, 0, 7);
      x.fill();
      x.fillStyle = '#9c917f';
      x.beginPath();
      x.ellipse(u, v, r, r * 0.7, 0, 0, 7);
      x.fill();
      x.fillStyle = '#c4baa6';
      x.beginPath();
      x.ellipse(u - r * 0.2, v - r * 0.22, r * 0.55, r * 0.35, 0, 0, 7);
      x.fill();
    });
  }
});
const stones = (cols, rows, cs, mort, brick) =>
  tex(1024, (x, n) => {
    x.fillStyle = mort;
    x.fillRect(0, 0, n, n);
    blot(x, n, 500, ['#0003', '#fff1'], 3, 12, 0.6);
    const w = n / cols,
      h = n / rows;
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const X = i * w + (j % 2 ? w / 2 : 0),
          Y = j * h,
          p = () => (sr() - 0.5) * Math.min(w, h) * (brick ? 0.08 : 0.2),
          g = Math.min(w, h) * 0.07,
          a = [
            [g + p() / 2, g + p() / 2],
            [w - g + p() / 2, g + p() / 2],
            [w - g + p() / 2, h - g + p() / 2],
            [g + p() / 2, h - g + p() / 2],
          ],
          c = pk(cs),
          r = Math.min(w, h) * (brick ? 0.16 : 0.34);
        for (const k of [0, -n]) {
          x.save();
          x.translate(X + k, Y);
          const pa = () => {
            x.beginPath();
            const m = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
            const s = m(a[3], a[0]);
            x.moveTo(...s);
            for (let q = 0; q < 4; q++) x.arcTo(...a[q], ...m(a[q], a[(q + 1) % 4]), r);
            x.closePath();
          };
          x.translate(3, 4);
          x.fillStyle = '#0006';
          pa();
          x.fill();
          x.translate(-3, -4);
          x.fillStyle = c;
          pa();
          x.fill();
          x.clip();
          const l = x.createLinearGradient(0, 0, w * 0.5, h);
          l.addColorStop(0, '#fff5');
          l.addColorStop(0.35, '#fff0');
          l.addColorStop(1, '#0005');
          x.fillStyle = l;
          x.fillRect(0, 0, w, h);
          for (let q = 0; q < 22; q++) {
            x.fillStyle = pk(['#0002', '#fff2', '#0001']);
            x.beginPath();
            x.arc(sr() * w, sr() * h, 1 + sr() * 7, 0, 7);
            x.fill();
          }
          x.restore();
        }
      }
  });
const cobT = stones(9, 10, ['#a59b88', '#8f8878', '#b3a78f', '#9a8f7c', '#7f7a6e', '#aa9a80'], '#5b5340'),
  wallT = stones(5, 9, ['#a7a294', '#938e80', '#b5ae9c', '#89867b', '#9d9480'], '#5e5a4e', 1),
  roofT = tex(512, (x, n) => {
    x.fillStyle = '#5a261a';
    x.fillRect(0, 0, n, n);
    const h = n / 10,
      w = n / 10;
    for (let j = 0; j < 11; j++)
      for (let i = -1; i < 11; i++) {
        const X = i * w + (j % 2 ? w / 2 : 0),
          Y = j * h;
        x.save();
        x.beginPath();
        x.moveTo(X + 1, Y - 4);
        x.lineTo(X + 1, Y + h * 0.6);
        x.quadraticCurveTo(X + w / 2, Y + h * 1.25, X + w - 1, Y + h * 0.6);
        x.lineTo(X + w - 1, Y - 4);
        x.closePath();
        x.fillStyle = pk(['#a14a30', '#8d3d28', '#b2573a', '#994530', '#7f3726']);
        x.fill();
        x.clip();
        const l = x.createLinearGradient(0, Y, 0, Y + h);
        l.addColorStop(0, '#0008');
        l.addColorStop(0.45, '#0000');
        l.addColorStop(1, '#ffb98a44');
        x.fillStyle = l;
        x.fillRect(X, Y - 4, w, h * 1.4);
        x.restore();
      }
  }),
  woodT = tex(512, (x, n) => {
    for (let i = 0; i < 5; i++) {
      const w = n / 5;
      x.fillStyle = pk(['#6d482c', '#7a5232', '#604026', '#82593a']);
      x.fillRect(i * w, 0, w, n);
      for (let k = 0; k < 46; k++) {
        x.strokeStyle = pk(['#0003', '#fff1', '#3a241466']);
        x.lineWidth = 1 + sr() * 2;
        const X = i * w + sr() * w;
        x.beginPath();
        x.moveTo(X, 0);
        x.bezierCurveTo(X + sr() * 8 - 4, n / 3, X + sr() * 8 - 4, n * 0.66, X, n);
        x.stroke();
      }
      x.fillStyle = '#0008';
      x.fillRect(i * w, 0, 4, n);
    }
  }),
  barkT = tex(512, (x, n) => {
    x.fillStyle = '#4f3a28';
    x.fillRect(0, 0, n, n);
    for (let k = 0; k < 520; k++) {
      const X = sr() * n,
        Y = sr() * n,
        l = 40 + sr() * 130;
      x.strokeStyle = pk(['#2b1d12', '#6e543b', '#83674a', '#3a2819', '#5e4630']);
      x.lineWidth = 2 + sr() * 6;
      x.globalAlpha = 0.7;
      wrap(n, X, Y, 140, (u, v) => {
        x.beginPath();
        x.moveTo(u, v);
        x.quadraticCurveTo(u + sr() * 18 - 9, v + l / 2, u + sr() * 8 - 4, v + l);
        x.stroke();
      });
    }
    x.globalAlpha = 1;
    blot(x, n, 40, ['#5f7a35', '#6f8a40'], 6, 22, 0.35);
  }),
  rockT = tex(512, (x, n) => {
    x.fillStyle = '#8a887e';
    x.fillRect(0, 0, n, n);
    blot(x, n, 240, ['#6f6e66', '#a09d90', '#7c7a70', '#b0ab9a'], 10, 60, 0.35);
    blot(x, n, 1800, ['#5c5b54', '#b8b3a3', '#76756c'], 0.8, 3, 0.6);
    x.lineWidth = 2;
    for (let k = 0; k < 26; k++) {
      x.strokeStyle = '#4a494399';
      let X = sr() * n,
        Y = sr() * n;
      x.beginPath();
      x.moveTo(X, Y);
      for (let q = 0; q < 5; q++) x.lineTo((X += sr() * 50 - 25), (Y += sr() * 50 - 20));
      x.stroke();
    }
  }),
  noiT = tex(
    256,
    (x, n) => {
      x.fillStyle = '#ccc';
      x.fillRect(0, 0, n, n);
      blot(x, n, 260, ['#aaa', '#e6e6e6', '#bbb'], 4, 22, 0.4);
      blot(x, n, 2600, ['#999', '#fff', '#b5b5b5'], 0.6, 2.2, 0.55);
    },
    false,
  ),
  leafT = tex(256, (x, n) => {
    const L = (X, Y, a, s, c) => {
      x.save();
      x.translate(X, Y);
      x.rotate(a);
      x.fillStyle = c;
      x.beginPath();
      x.moveTo(0, -s);
      x.quadraticCurveTo(s * 0.62, -s * 0.2, 0, s);
      x.quadraticCurveTo(-s * 0.62, -s * 0.2, 0, -s);
      x.fill();
      x.strokeStyle = '#ffffff33';
      x.lineWidth = 1.5;
      x.beginPath();
      x.moveTo(0, -s * 0.8);
      x.lineTo(0, s * 0.8);
      x.stroke();
      x.restore();
    };
    for (let i = 0; i < 120; i++) {
      const a = sr() * 6.3,
        r = Math.sqrt(sr()) * n * 0.4;
      L(
        n / 2 + Math.cos(a) * r,
        n / 2 + Math.sin(a) * r,
        a + 1.57 + sr() - 0.5,
        13 + sr() * 11,
        pk(i < 50 ? ['#5c5c5c', '#6b6b6b'] : ['#a9a9a9', '#c9c9c9', '#e4e4e4', '#8d8d8d']),
      );
    }
  }),
  needT = tex(256, (x, n) => {
    x.lineCap = 'round';
    x.strokeStyle = '#6a5a48';
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(n / 2, n);
    x.lineTo(n / 2, 10);
    x.stroke();
    for (let i = 0; i < 900; i++) {
      const t = sr(),
        s = sr() < 0.5 ? -1 : 1,
        Y = n - 6 - t * (n - 22),
        l = (1 - t * 0.72) * n * 0.46 * (0.45 + sr() * 0.55);
      x.strokeStyle = pk(['#7b7b7b', '#a5a5a5', '#cfcfcf', '#e8e8e8', '#5f5f5f']);
      x.lineWidth = 1 + sr() * 1.6;
      x.beginPath();
      x.moveTo(n / 2, Y);
      x.quadraticCurveTo(n / 2 + s * l * 0.6, Y - l * 0.2, n / 2 + s * l, Y - l * 0.62 - sr() * 10);
      x.stroke();
    }
  }),
  glowT = tex(128, (x, n) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.25, '#fffa');
    g.addColorStop(1, '#fff0');
    x.fillStyle = g;
    x.fillRect(0, 0, n, n);
  });
/* materiais */
const uT = { value: 0 },
  uS = { value: new T.Vector4(0, 0, 0, 1) };
const M = (c, o = {}) => {
  const m = new T.MeshStandardMaterial({ roughness: 0.75, envMapIntensity: 0.55, ...o, color: C(c) });
  if (o.emissive !== undefined) m.emissive = C(o.emissive);
  if (o.emissive === undefined && !o.map) m.userData.vc = 1;
  return m;
};
const Bc = {},
  BM = (o) => {
    const m = new T.MeshBasicMaterial({ ...o, color: C(o.color) });
    return m;
  },
  eb = (c, k = 2.2) =>
    Bc[c + '_' + k] ||
    (Bc[c + '_' + k] = (() => {
      const m = BM({ color: c });
      m.color.multiplyScalar(k);
      return m;
    })());
const TM = (t, s, c = 0xffffff, o = {}) => {
  const m = M(c, { map: t, bumpMap: t, bumpScale: 0.05, roughness: 0.9, ...o });
  m.userData.tw = s;
  return m;
};
/* w balanço do vento; fade abre um buraco em volta do jogador quando a peça está na frente dele (só as paredes da caverna:
   árvore esconde o jogador, a pedido do dono); leaf folha */
const patch = (m, w, fade, leaf) => {
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = uT;
    s.uniforms.uS = uS;
    s.vertexShader =
      'uniform float uT;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;float wa=' +
          w.toFixed(3) +
          '*position.y;transformed.x+=(sin(uT*1.5+ph)+.45*sin(uT*3.7+ph*2.+position.z*2.))*wa;transformed.z+=cos(uT*1.2+ph)*wa*.6;\n#endif',
      );
    let f = s.fragmentShader;
    if (leaf)
      f = f.replace(
        '#include <normal_fragment_begin>',
        T.ShaderChunk.normal_fragment_begin.replace(/normal = normal \* faceDirection;/g, ''),
      );
    if (fade)
      f = f.replace(
        '#include <clipping_planes_fragment>',
        '#include <clipping_planes_fragment>\nfloat fd=length(gl_FragCoord.xy-uS.xy);if(vViewPosition.z<uS.z-1.2&&fd<uS.w){float dn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(dn>smoothstep(.45,1.,fd/uS.w))discard;}',
      );
    s.fragmentShader = 'uniform vec4 uS;\n' + f;
  };
  m.customProgramCacheKey = () => 'p' + w + fade + leaf;
  return m;
};
/* geometria */
const rbox = (r = 0.12) => {
  const g = new T.BoxGeometry(1, 1, 1, 4, 4, 4),
    p = g.attributes.position,
    n = g.attributes.normal,
    v = new T.Vector3(),
    k = new T.Vector3(),
    h = 0.5 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    for (const a of ['x', 'y', 'z']) {
      const e = v[a];
      if (Math.abs(e) > 0.2 && Math.abs(e) < 0.3) v[a] = Math.sign(e) * h;
    }
    k.set(cl(v.x, -h, h), cl(v.y, -h, h), cl(v.z, -h, h));
    v.sub(k);
    if (v.lengthSq() < 1e-8) continue;
    v.normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    v.multiplyScalar(r).add(k);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
};
const rockG = (k) => {
  const g = new T.IcosahedronGeometry(0.5, LEVE ? 1 : 3),
    p = g.attributes.position,
    v = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n =
      Math.sin(v.x * 9 + k) * Math.sin(v.y * 8 + k * 2) * Math.sin(v.z * 9 + k * 3) * 0.16 +
      Math.sin(v.x * 19 + v.y * 17 + k) * 0.03;
    v.multiplyScalar(1 + n);
    v.y = Math.max(v.y, -0.38);
    v.x = cl(v.x, -0.46, 0.45);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
};
const G = {
  b: rbox(0.12),
  x: new T.BoxGeometry(1, 1, 1),
  s: new T.SphereGeometry(0.5, LEVE ? 9 : 16, LEVE ? 7 : 12),
  o: new T.SphereGeometry(0.5, LEVE ? 5 : 8, LEVE ? 4 : 6),
  c: new T.CylinderGeometry(0.5, 0.5, 1, LEVE ? 9 : 16),
  t: new T.CylinderGeometry(0.36, 0.5, 1, LEVE ? 8 : 14),
  k: new T.ConeGeometry(0.5, 1, LEVE ? 6 : 10),
  h: new T.SphereGeometry(0.5, LEVE ? 11 : 20, LEVE ? 5 : 9, 0, 6.3, 0, 1.6),
  r: rockG(1),
  r2: rockG(4),
  d: new T.OctahedronGeometry(0.5),
  q: new T.TorusGeometry(0.5, 0.08, LEVE ? 4 : 8, LEVE ? 14 : 24),
};
const add = (p, g, m, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) => {
  const o = new T.Mesh(G[g] || g, m);
  o.position.set(x, y, z);
  o.scale.set(sx, sy, sz);
  o.rotation.set(rx, ry, rz);
  o.castShadow = o.receiveShadow = true;
  p.add(o);
  return o;
};
const grp = (p, x, y, z) => {
  const g = new T.Group();
  g.position.set(x, y, z);
  p.add(g);
  return g;
};
const V = (x, y, z) => new T.Vector3(x, y, z);
const tube = (p, m, pts, r0, r1, sg = 10, rs = 8) => {
  if (LEVE) {
    sg = Math.max(3, Math.ceil(sg * 0.55));
    rs = Math.max(3, Math.ceil(rs * 0.55));
  }
  const c = new T.CatmullRomCurve3(pts.map((a) => V(...a))),
    g = new T.TubeGeometry(c, sg, 1, rs),
    a = g.attributes.position,
    v = V(0, 0, 0);
  for (let i = 0; i <= sg; i++) {
    const t = i / sg,
      q = c.getPointAt(t),
      r = r0 + (r1 - r0) * t;
    for (let j = 0; j <= rs; j++) {
      const k = i * (rs + 1) + j;
      v.fromBufferAttribute(a, k).sub(q).multiplyScalar(r).add(q);
      a.setXYZ(k, v.x, v.y, v.z);
    }
  }
  return add(p, g, m, 0, 0, 0);
};
const lathe = (p, m, pts, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, n = 20) =>
  add(
    p,
    new T.LatheGeometry(
      pts.map((a) => new T.Vector2(...a)),
      LEVE ? Math.ceil(n * 0.55) : n,
    ),
    m,
    x,
    y,
    z,
    sx,
    sy,
    sz,
  );
const fur = (p, m, n, c, r, len, w, ok = () => 1, lean = 0.3) => {
  if (LEVE) {
    n = Math.ceil(n * 0.5);
    w *= 1.35;
  }
  const u = V(0, 1, 0);
  for (let i = 0, j = 0; i < n && j < n * 6; j++) {
    const y = 1 - 2 * sr(),
      a = sr() * 6.283,
      k = Math.sqrt(1 - y * y),
      d = V(Math.cos(a) * k, y, Math.sin(a) * k);
    if (!ok(d.x, d.y, d.z)) continue;
    i++;
    const l = len * (0.7 + sr() * 0.6),
      o = add(p, sr() < 2 ? coneL : 0, m, c[0] + d.x * r[0], c[1] + d.y * r[1], c[2] + d.z * r[2], w, l, w);
    d.z -= lean;
    d.normalize();
    o.quaternion.setFromUnitVectors(u, d);
  }
};
const coneL = new T.ConeGeometry(0.5, 1, 5);
/* junta as peças de cada grupo em uma malha só */
const vcs = {};
const vcm = (m) => {
  const k = LEVE ? (m.metalness > 0.4 ? 'metal' : 'fosco') : m.roughness + '|' + m.metalness;
  return (
    vcs[k] ||
    (vcs[k] = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: m.roughness,
      metalness: m.metalness,
      map: noiT,
      bumpMap: noiT,
      bumpScale: 0.018,
      envMapIntensity: 0.6,
    }))
  );
};
const ni = new Map();
/* no celular, todo brilho de um grupo vira uma malha só */
const brilho = new T.MeshBasicMaterial({ vertexColors: true });
const bake = (root) => {
  const gs = [];
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh) gs.push(o);
  });
  for (const g of gs) {
    const B = new Map();
    for (const o of [...g.children])
      if (o.isMesh && !o.isInstancedMesh && !o.userData.nb) {
        const v = o.material.userData.vc,
          k = v
            ? vcm(o.material)
            : LEVE && o.material.isMeshBasicMaterial && !o.material.transparent
              ? brilho
              : o.material;
        if (!B.has(k)) B.set(k, []);
        B.get(k).push(o);
        g.remove(o);
      }
    for (const [m, L] of B) {
      const P = [],
        N = [],
        U = [],
        K = [],
        v = V(0, 0, 0),
        w = V(0, 0, 0),
        nm3 = new T.Matrix3();
      for (const o of L) {
        let q = ni.get(o.geometry);
        if (!q) {
          q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
          ni.set(o.geometry, q);
        }
        o.updateMatrix();
        nm3.getNormalMatrix(o.matrix);
        const p = q.attributes.position,
          n = q.attributes.normal,
          u = q.attributes.uv,
          c = o.material.color,
          s = m.userData.tw;
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i).applyMatrix4(o.matrix);
          w.fromBufferAttribute(n, i).applyMatrix3(nm3).normalize();
          P.push(v.x, v.y, v.z);
          N.push(w.x, w.y, w.z);
          if (s) {
            const t = i - (i % 3);
            if (i % 3 == 0) {
              bake.a = [Math.abs(w.x), Math.abs(w.y), Math.abs(w.z)];
            }
            const a = bake.a;
            if (o.userData.uv) U.push(u.getX(i) * o.userData.uv[0], u.getY(i) * o.userData.uv[1]);
            else if (a[1] > 0.75) U.push(v.x * s, v.z * s);
            else if (a[0] > a[2]) U.push(v.z * s, v.y * s);
            else U.push(v.x * s, v.y * s);
          } else U.push(u ? u.getX(i) * 2 : 0, u ? u.getY(i) * 2 : 0);
          if (m.vertexColors) K.push(c.r, c.g, c.b);
        }
      }
      const q = new T.BufferGeometry();
      q.setAttribute('position', new T.Float32BufferAttribute(P, 3));
      q.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
      q.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
      if (m.vertexColors) q.setAttribute('color', new T.Float32BufferAttribute(K, 3));
      const o = new T.Mesh(q, m);
      o.castShadow = !m.isMeshBasicMaterial && !m.transparent;
      o.receiveShadow = true;
      g.add(o);
    }
  }
  return root;
};
/* cenário parado: sobe todas as peças para a raiz e junta em uma malha por material */
const bakeFixo = (root) => {
  root.updateMatrixWorld(true);
  const pecas = [];
  root.traverse((o) => o.isMesh && !o.userData.nb && o.parent != root && pecas.push(o));
  for (const o of pecas) root.attach(o);
  return bake(root);
};
