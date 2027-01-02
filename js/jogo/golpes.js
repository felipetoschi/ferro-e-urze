/* golpes especiais dos monstros, avisos no chão, efeitos ruins e a esquiva do jogador */

/* ===== avisos no chão ===== */
/* área: {x, z, r raio, av aviso, m dono, f o que faz em quem está dentro}. Faixa: também a direção e l comprimento */
const ZON = [],
  zonG = new T.CircleGeometry(1, 40).rotateX(-Math.PI / 2),
  faixaG = new T.PlaneGeometry(2, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
function zona(q) {
  const o = new T.Group(),
    mt = (op) =>
      BM({ color: q.cor || 0xff3018, transparent: true, opacity: op, depthWrite: false, fog: false });
  for (const op of [0.28, 0.5]) o.add(new T.Mesh(q.l ? faixaG : zonG, mt(op)));
  o.children[1].position.y = 0.02;
  o.position.set(q.x, 0.1, q.z);
  if (q.l) {
    o.rotation.y = q.a;
    o.scale.set(q.r, 1, q.l);
  } else o.scale.setScalar(q.r);
  sc.add(o);
  q.t = 0;
  q.o = o;
  ZON.push(q);
  return q;
}
const tiraZona = (i) => {
  const [q] = ZON.splice(i, 1);
  sc.remove(q.o);
  q.o.children.forEach((c) => c.material.dispose());
};
const naZona = (q, x, z) => {
  const a = x - q.x,
    b = z - q.z;
  if (!q.l) return hy(a, b) < q.r;
  const s = Math.sin(q.a),
    c = Math.cos(q.a),
    f = a * s + b * c;
  return f > -0.5 && f < q.l + 0.5 && Math.abs(a * c - b * s) < q.r;
};
function zonas(dt) {
  for (let i = ZON.length; i--;) {
    const q = ZON[i];
    q.t += dt;
    if (q.m.dead || q.m.gone || !q.m.ag || P.dead) {
      tiraZona(i);
      continue;
    }
    if (q.t < q.av) continue;
    tiraZona(i);
    q.fim?.();
    if (q.f && naZona(q, S.x, S.z)) q.f();
  }
}
function desenhaZonas() {
  for (const q of ZON) {
    const k = Math.max(0.01, Math.min(1, q.t / q.av));
    q.l ? q.o.children[1].scale.set(1, 1, k) : q.o.children[1].scale.setScalar(k);
  }
}
const poeira = (x, z, n = 3) => {
  for (let k = 0; k < n; k++) spark(x + (R() - 0.5) * 4, 0.3, z + (R() - 0.5) * 4, 0xa08a70, 5);
};

/* tremor do chefe da caverna */
function tremor(m, dt) {
  m.tr = (m.tr ?? 3) - dt;
  if (m.tr > 0) return;
  m.tr = TREMOR.cada;
  const bate = (x, z) =>
    zona({
      x,
      z,
      r: TREMOR.r,
      av: TREMOR.aviso,
      m,
      fim: () => {
        m.sw = GOLPE;
        eff(ringG, x, z, TREMOR.r * 1.15, 0xff7a3a, 0, 0.5, 0.3);
        poeira(x, z);
        toca('tremor', { x, z }) || snd(60, 0.45, 'sawtooth', 0.12, 25);
      },
      /* poção não resolve: tira parte da vida máxima, sem defesa */
      f: () => fere(Math.floor(D.hp * TREMOR.dano * D.casca)),
    });
  bate(S.x, S.z);
  /* ferido, bate em mais dois lugares em volta */
  if (m.hp < m.max / 2) {
    const a = R() * 6.28;
    for (const k of [0, 2.1]) bate(S.x + Math.cos(a + k) * 4.6, S.z + Math.sin(a + k) * 4.6);
  }
  toca('ronca') || snd(70, 0.9, 'sawtooth', 0.09, 140);
}

/* ===== efeitos no jogador ===== */
function aplica(e) {
  if (P.dead) return;
  const diz = (k, t, c) => {
    if (e[k] && !(P[k] > 0)) float(S.x, 3.3, S.z, t, c);
    P[k] = Math.max(P[k], e[k] || 0);
  };
  diz('ven', 'envenenado', '#a6f05a');
  diz('len', 'lento', '#e8e4ff');
  diz('fra', 'enfraquecido', '#ffb35a');
  diz('ton', 'derrubado', '#ffd76b');
  if (e.ton) P.act = null;
}
const limpaEfeitos = () => (P.ven = P.len = P.fra = P.ton = 0);
function efeitos(dt) {
  if (P.ven > 0) S.hp = Math.max(1, S.hp - D.hp * VENENO * dt);
  for (const k of ['ven', 'len', 'fra', 'ton']) P[k] = Math.max(0, P[k] - dt);
  P.rol = Math.max(0, P.rol - dt);
}
const textoEfeitos = () =>
  [
    [P.ven, 'Envenenado'],
    [P.len, 'Lento'],
    [P.fra, 'Enfraquecido'],
    [P.ton, 'Derrubado'],
  ]
    .filter((e) => e[0] > 0)
    .map((e) => `${e[1]} ${Math.ceil(e[0])} s`)
    .join(', ');

/* ===== golpes ===== */
/* dano normal do bicho m vezes k, já com a defesa */
const danoDe = (m, k = 1) =>
  Math.max(
    1,
    Math.floor(
      ((6 + m.t.l * 3.3) *
        (m.el ? 1.3 : mdn(m.t)) *
        (m.alfa ? ALFA.dano : 1) *
        mundo('dano') *
        (0.8 + R() * 0.4) *
        100 *
        k) /
        (100 + D.def * 1.5),
    ),
  );
const acerta = (m, e) => () => {
  if (e.m) fere(Math.ceil(danoDe(m, e.m) * D.casca));
  aplica(e);
};
/* anda sem entrar em obstáculo; devolve se conseguiu */
const empurra = (m, x, z) => {
  if (blk(x, z)) return false;
  m.x = x;
  m.z = z;
  return true;
};
/* até onde dá para ir em linha reta */
const livre = (x, z, a, l) => {
  let r = 0;
  while (r < l && !blk(x + Math.sin(a) * (r + 0.5), z + Math.cos(a) * (r + 0.5))) r += 0.5;
  return r;
};
const paraGolpe = (m) => {
  m.pr = m.vo = m.co = null;
  m.pu = 0;
};
/* devolve true enquanto o bicho está preparando ou dando o golpe: aí ele não anda nem morde */
function especial(m, dt, d) {
  if (m.co) {
    /* corrida em linha reta */
    const c = m.co,
      v = 19 * dt;
    c.l -= v;
    m.mv = true;
    m.fr = c.a;
    if (c.l <= 0 || !empurra(m, m.x + Math.sin(c.a) * v, m.z + Math.cos(c.a) * v)) m.co = null;
    return true;
  }
  if (m.pr) {
    const q = m.pr;
    q.t -= dt;
    m.sw = q.e.k == 'circulo' && q.t < 0.26 ? Math.max(m.sw, q.t + 0.24) : m.sw;
    if (q.vo && q.e.sob) {
      /* entra na terra, anda por baixo e sai no alvo */
      const k = 1 - Math.max(0, q.t) / q.e.av,
        v = cl((k - 0.25) / 0.5, 0, 1);
      m.pu = -3.4 * (k < 0.8 ? Math.min(1, k * 4) : (1 - k) / 0.2);
      empurra(m, q.vo[0] + (q.x - q.vo[0]) * v, q.vo[1] + (q.z - q.vo[1]) * v);
      if (!fast && R() < dt * 20) spark(m.x + R() - 0.5, 0.2, m.z + R() - 0.5, 0x9a8468, 2);
    } else if (q.vo && q.t < 0.34) {
      const k = cl(1 - q.t / 0.34, 0, 1);
      m.pu = Math.sin(k * 3.14) * 1.5;
      empurra(m, q.vo[0] + (q.x - q.vo[0]) * k, q.vo[1] + (q.z - q.vo[1]) * k);
    }
    if (q.t <= 0) {
      if (q.e.k == 'avanco') m.co = { a: q.a, l: q.l };
      m.pr = null;
      m.pu = 0;
      m.at = Math.max(m.at, 0.5);
    }
    return true;
  }
  const L = [].concat(m.t.es).filter((k) => ESP[k]);
  if (!L.length) return false;
  m.ec = (m.ec ?? 1.5 + R() * 2.5) - dt;
  if (m.ec > 0 || m.sw > 0) return false;
  const e = L.map((k) => ESP[k]).find((e) => d >= e.de && d <= e.ate);
  if (!e || !los(m.x, m.z, S.x, S.z)) return false;
  m.ec = e.cada * (0.85 + R() * 0.3);
  const a = Math.atan2(S.x - m.x, S.z - m.z),
    alvo = e.k == 'pulo' || e.k == 'alvo',
    x = alvo ? S.x : m.x,
    z = alvo ? S.z : m.z,
    l = e.k == 'avanco' ? livre(m.x, m.z, a, e.l) : 0;
  if (e.k == 'avanco' && l < 2) return false;
  m.fr = a;
  m.pr = { e, t: e.av, x, z, a, l, vo: e.k == 'pulo' ? [m.x, m.z] : null };
  zona({
    ...{ x, z, a, l, m, cor: e.cor, av: e.av, f: acerta(m, e) },
    r: e.r * (e.k == 'circulo' ? Math.max(1, m.t.s / 1.35) : 1),
    fim: () => {
      if (e.k != 'avanco') {
        eff(ringG, x, z, e.r * 1.1, e.cor || 0xff7a3a, 0, 0.4, 0.3);
        poeira(x, z, 2);
      }
      if (e.ton) toca('tremor', { x, z, v: 0.7, r: 1.2 });
    },
  });
  voz(m);
  return true;
}
/* lobo chama os outros */
function chama(m) {
  if (!m.t.mat) return;
  for (const o of mobs)
    if (o != m && !o.dead && !o.ag && o.t.mat && hy(o.x - m.x, o.z - m.z) < MATILHA) o.ag = o.ch = true;
  if (m.ch) return;
  toca('uivo', { x: m.x, z: m.z, v: 6 });
  float(m.x, 2.6, m.z, 'auuu!', '#cfd8e0');
}

/* ===== esquiva ===== */
/* x e z: direção; sem ela, a do teclado, ou para onde o cavaleiro olha */
function rolar(x, z) {
  if (P.dead || P.ton > 0 || P.rol > 0 || P.act?.k == 5) return false;
  if (S.ag < ROLA.ag) {
    log('Sem vigor para esquivar.', '#ffd76b');
    return false;
  }
  if (x === undefined) {
    const u = (KD.w ? 1 : 0) - (KD.s ? 1 : 0) - JOY.y,
      h = (KD.d ? 1 : 0) - (KD.a ? 1 : 0) + JOY.x;
    [x, z] = u || h ? [h - u, -u - h] : [Math.sin(P.rot), Math.cos(P.rot)];
  }
  const n = hy(x, z) || 1;
  S.ag -= ROLA.ag;
  P.rol = ROLA.cd;
  P.mont = false;
  P.len = 0;
  P.rot = Math.atan2(x, z);
  P.act = { k: 5, t: 0, d: ROLA.d, vx: x / n, vz: z / n };
  toca('pano') || snd(260, 0.16, 'triangle', 0.05, 120);
  ui();
  return true;
}
/* automático: sai do aviso na última hora, para o lado mais perto que dá */
function autoEsquiva() {
  const q = ZON.find((q) => q.f && q.av - q.t < 0.32 && naZona(q, S.x, S.z));
  if (!q || P.rol > 0) return false;
  let b = null;
  for (let i = 0; i < 16; i++) {
    const a = i * 0.3927,
      x = Math.sin(a),
      z = Math.cos(a);
    for (let r = 1; r <= ROLA.dist; r += 0.5) {
      if (blk(S.x + x * r, S.z + z * r)) break;
      if (!naZona(q, S.x + x * r, S.z + z * r) && (!b || r < b[0])) b = [r, x, z];
    }
  }
  return b ? rolar(b[1], b[2]) : rolar();
}
