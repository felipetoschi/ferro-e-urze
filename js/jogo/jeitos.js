/* jeito de lutar de cada bicho (campo j em MOB) e o que premia quem reage: esquiva perfeita, golpe pelas costas e sequência.
   foge: ferido, corre e traz a família; longe: atira e recua; recua: morde e sai; cerca: dois atacam e os outros rodeiam;
   furia: na metade da vida fica rápido; escudo: a frente quase não sente, e ele vira devagar */
const GIRO = 1.7,
  CERCO = 2;
/* lado em que o jogador está do bicho: 1 de frente, -1 pelas costas */
const ladoDe = (m) => Math.cos(Math.atan2(S.x - m.x, S.z - m.z) - (m.fr || 0));
const protetora = (m) =>
  m.camp && m.camp[1] == 'guarda' && !m.t.prot
    ? mobs.find((o) => o.t.prot && !o.dead && !o.gone && o.camp?.[0] == m.camp[0])
    : null;
const longeDoJogador = (m, r) => {
  const a = Math.atan2(m.x - S.x, m.z - S.z);
  /* desvia de parede: tenta os lados */
  for (const k of [0, 0.7, -0.7, 1.4, -1.4]) {
    const x = m.x + Math.sin(a + k) * 1.5,
      z = m.z + Math.cos(a + k) * 1.5;
    if (!blk(x, z)) return ([m.tx, m.tz] = [m.x + Math.sin(a + k) * r, m.z + Math.cos(a + k) * r]);
  }
};
/* devolve a velocidade se o bicho está se mexendo do seu jeito, e 0 se deve lutar normalmente */
function jeito(m, dt, d) {
  const j = m.t.j;
  if (!j || m.camp?.[1] == 'chefe') return 0;
  if (j == 'foge' && m.fg === undefined && m.hp < m.max * 0.4 && !m.alfa && !m.camp) {
    m.fg = 1.8;
    float(m.x, 2.2, m.z, '!', '#ffd76b', 1);
    for (const o of mobs)
      if (o != m && !o.dead && !o.ag && !o.camp && o.t.k == m.t.k && hy(o.x - m.x, o.z - m.z) < 11)
        o.ag = true;
  }
  if (m.fg > 0) {
    m.fg -= dt;
    longeDoJogador(m, 4);
    return 4.4;
  }
  m.rv = (m.rv || 0) - dt;
  if (j == 'longe' && d < 3.2 && m.rv < -3) m.rv = 1;
  if ((j == 'longe' || j == 'recua') && m.rv > 0) {
    longeDoJogador(m, 4);
    return j == 'longe' ? 3.3 : 5;
  }
  if (j == 'cerca' && !m.vez) {
    const n = mobs.filter((o) => o.vez && !o.dead && o.ag && hy(o.x - S.x, o.z - S.z) < 9).length;
    if (n < CERCO && m.rv < 0) m.vez = true;
    else if (d < 7) {
      const a = Math.atan2(m.x - S.x, m.z - S.z) + 0.6 * (m.hx % 2 ? 1 : -1);
      m.tx = S.x + Math.sin(a) * 4;
      m.tz = S.z + Math.cos(a) * 4;
      return 3.7;
    }
  }
  if (j == 'furia' && !m.bravo && m.hp < m.max * 0.5) {
    m.bravo = true;
    m.at = 0.5;
    float(m.x, 2.4 * m.t.s, m.z, 'fúria!', '#ff6a4a', 1);
    voz(m, { v: 1.2, r: 0.8 });
    eff(ringG, m.x, m.z, 2.6, 0xff5a3a, 0, 0.5, 0.2);
  }
  return 0;
}
/* depois de morder: a onça e o morcego saem de perto; o lobo dá a vez */
function depoisDaMordida(m) {
  if (m.t.j == 'recua') m.rv = 0.9;
  if (m.t.j == 'cerca') {
    m.vez = false;
    m.rv = 1.4;
  }
}
/* vira para o jogador: quem tem escudo vira devagar, e dá para ficar nas costas dele */
function viraPara(m, dt) {
  const a = Math.atan2(S.x - m.x, S.z - m.z);
  if (m.t.j != 'escudo') return ((m.fr = a), true);
  const e = Math.atan2(Math.sin(a - m.fr), Math.cos(a - m.fr));
  m.fr += cl(e, -GIRO * dt, GIRO * dt);
  return Math.abs(e) < 0.9;
}
/* quanto o golpe do jogador vale, conforme o lado e o escudo */
function peso(m) {
  if (protetora(m)) {
    guiaVe('prot', protetora(m));
    float(m.x, 2.4 * m.t.s, m.z, 'protegido', '#c8a0ff');
    return 0.12;
  }
  let k = m.to > 0 ? 1.5 : 1;
  if (m.t.j == 'escudo' && !(m.to > 0) && !m.pr && !m.co) {
    const l = ladoDe(m);
    if (l > 0.3 && m.ag) {
      guiaVe('costas', m);
      float(m.x, 2.4 * m.t.s, m.z, 'bloqueou', '#b8c4cc');
      toca('metal', { x: m.x, z: m.z });
      return 0.35;
    }
    if (l < -0.1) {
      k *= 1.7;
      guiaFeito('costas');
      float(m.x, 2.8 * m.t.s, m.z, 'nas costas!', '#ffd76b');
    }
  }
  return k;
}
/* ===== esquiva perfeita: rolar na última hora ===== */
const PERFEITA = { j: 0.4, dura: 3, m: 2.2, quebra: 3, tonto: 3 };
function esquivaPerfeita() {
  const z = ZON.some((q) => q.f && q.av - q.t < PERFEITA.j && naZona(q, S.x, S.z)),
    b = mobs.some(
      (m) =>
        !m.dead &&
        m.ag &&
        ((m.gp && m.sw < GOLPE * 0.52 + 0.24 && hy(m.x - S.x, m.z - S.z) < (m.t.rg || 2 + m.t.s)) ||
          (m.tiro > 0 && m.tiro < 0.25)),
    );
  if (!z && !b) return;
  P.perf = PERFEITA.dura;
  P.lenta = 0.5;
  P.pc = Math.max(0, P.pc - 2);
  S.ag = Math.min(D.ag, S.ag + ROLA.ag);
  float(S.x, 3.4, S.z, 'PERFEITO!', '#7df0ff', 1);
  eff(ringG, S.x, S.z, 2.4, 0x7df0ff, 0, 0.5, 0.3);
  toca('brilha') || chord([900, 1300]);
}
/* contra-ataque: o primeiro golpe depois da esquiva perfeita. Três deles deixam o chefe tonto */
function contraAtaque(m) {
  if (!(P.perf > 0)) return 1;
  P.perf = 0;
  P.trava = 0.09;
  P.treme = 0.35;
  float(m.x, 3 * m.t.s, m.z, 'contra-ataque!', '#7df0ff', 1);
  if (m.t.boss && !(m.to > 0) && (m.qb = (m.qb || 0) + 1) >= PERFEITA.quebra) {
    m.qb = 0;
    m.to = PERFEITA.tonto;
    paraGolpe(m);
    m.gp = false;
    big(m.t.n + ' ficou tonto!');
  }
  return PERFEITA.m;
}
/* ===== sequência de abates ===== */
const SEQ = { t: 7, exp: 0.05, max: 10 };
const bonusSeq = () => 1 + Math.min(SEQ.max, Math.max(0, P.seq - 1)) * SEQ.exp;
function contaSeq() {
  P.seq++;
  P.seqT = SEQ.t;
  if (P.seq % 10) return;
  S.hp = Math.min(D.hp, S.hp + D.hp * 0.25);
  P.pc = 0;
  float(S.x, 3.6, S.z, P.seq + ' seguidos!', '#ffb35a', 1);
  toca('nivel');
}
/* tempos que correm a cada passo: sequência, contra-ataque, calma depois da luta e proteção ao voltar */
function ritmo(dt) {
  P.perf = Math.max(0, P.perf - dt);
  P.inv = Math.max(0, P.inv - dt);
  if (P.seq && (P.seqT -= dt) < 0) P.seq = 0;
  P.calma = mobs.some((m) => m.ag && !m.dead && hy(m.x - S.x, m.z - S.z) < 20) ? 0 : P.calma + dt;
}
/* bolha de quem está protegido e brilho de quem protege */
const bolhaG = new T.SphereGeometry(1, 18, 12);
function bolhas() {
  for (const m of mobs) {
    if (!m.camp || m.camp[1] != 'guarda') continue;
    const c = m.t.prot ? 0xffe08a : protetora(m) ? 0xa070ff : 0;
    if (!c) {
      if (m.bolha) m.g.remove(m.bolha);
      m.bolha = null;
      continue;
    }
    if (!m.bolha) {
      m.bolha = new T.Mesh(
        m.t.prot ? G.d : bolhaG,
        BM({ color: c, transparent: true, opacity: m.t.prot ? 0.95 : 0.24, depthWrite: false }),
      );
      m.bolha.userData.nb = 1;
      m.g.add(m.bolha);
    }
    m.bolha.visible = !m.dead;
    if (m.t.prot) {
      m.bolha.position.y = 2.1 + Math.sin(tm * 4) * 0.12;
      m.bolha.rotation.y = tm * 3;
      m.bolha.scale.set(0.45, 0.8, 0.45);
    } else {
      m.bolha.position.y = 0.7;
      m.bolha.scale.setScalar(1.5 + Math.sin(tm * 5) * 0.05);
    }
  }
}
