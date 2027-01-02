/* combate */
const b0 = (m) => m.t.boss || m.t.gd == 2;
/* recuo do bicho ao levar golpe forte */
let RECUO = 0.7;
function kill(m) {
  if (m.t.boss && m.t.cav) S.cb = Date.now() + VERME.min * 6e4;
  /* os do começo voltam mais depressa */
  m.dead = m.t.boss ? (m.t.ser ? ALCE.min * 60 : m.t.ter ? VOLTA * 60 : 90) : (m.t.l < 6 ? 5 : 9) + R() * 5;
  m.dt = 0;
  S.kills++;
  contaMissao(m);
  contaLivro(m);
  contaCampanha(m);
  contaSeq();
  P.trava = Math.max(P.trava, b0(m) ? 0.22 : 0.035);
  P.treme = Math.max(P.treme, b0(m) ? 0.9 : 0.22);
  if (P.tgt == m) P.tgt = null;
  if (P.sel == m) P.sel = null;
  const l = m.t.l,
    jo = m.t.jo || 1,
    b = m.t.boss || m.t.gd == 2;
  gain(
    Math.floor(
      mxp(l) *
        (b ? (m.t.ter ? 12 : 25) : m.camp?.[1] == 'guarda' ? 4 : m.el ? 5 : m.alfa ? ALFA.exp : 1) *
        D.exp *
        MAO *
        bonusSeq(),
    ),
  );
  if (D.vamp) S.hp = Math.min(D.hp, S.hp + D.hp * D.vamp);
  spark(m.x, 1, m.z, m.t.c, 10);
  voz(m, { r: 0.8, v: 1.1 }) || snd(160, 0.22, 'sawtooth', 0.05, 40);
  toca('cai', { x: m.x, z: m.z });
  /* cria não larga nada, para o ninho não virar mina de ouro */
  if (m.camp?.[1] == 'cria') return;
  if (R() < 0.55 || b || m.alfa)
    drop(m.x, m.z, {
      gold: Math.floor(
        (5 + l * 5) *
          (0.7 + R() * 0.6) *
          (b ? 20 : m.el ? 6 : m.alfa ? ALFA.ouro : 1) *
          (m.t.mo || 1) *
          D.gold,
      ),
    });
  const pr = mundo('premio');
  if (R() < (m.el ? 0.7 : 0.12 * pr * (m.t.it || 1)) || S.kills == 3)
    drop(m.x, m.z, { it: rndItem(l, R() < (m.el ? 0.2 : 0.025) * pr) });
  if (R() < 0.07) {
    const t = l < 7 ? 0 : l < 14 ? 1 : 2;
    /* até o nível 4 a cura que cai é maçã */
    drop(m.x, m.z, {
      it: R() < 0.65 ? mk('poh', l < 5 ? 0 : t + 1, 0, { q: ri(1, 3) }) : mk('pom', t, 0, { q: ri(1, 3) }),
    });
  }
  for (const k in DROPJ) {
    const j = DROPJ[k];
    if (l >= j.l && R() < (m.el ? j.el : j.p * (j.jo ? jo : 1)) * pr * MAO) drop(m.x, m.z, { gem: k });
  }
  if (m.alfa) {
    drop(m.x, m.z, { it: rndItem(l, R() < ALFA.rel, true) });
    drop(m.x, m.z, {
      gem: (l >= CAVN ? 'trsn' : l < 5 ? 't' : l < 10 ? 'tr' : 'trs')[
        ri(0, l >= CAVN ? 3 : l < 5 ? 0 : l < 10 ? 1 : 2)
      ],
    });
    big('Derrotou: ' + nomeMob(m) + '!');
    toca('vitoria');
  }
  for (const k in UNICO)
    if (MOB[UNICO[k].m].n == m.t.n && R() < UNICO[k].p) {
      const it = fazUnico(k);
      drop(m.x, m.z, { it });
      log('Caiu um item único: ' + nm(it) + '!', UNIC);
    }
  if (b) {
    /* os chefes da caverna e da serra garantem o melhor material e mais 2 joias de Chaos */
    const c = m.t.cav || m.t.ser;
    drop(m.x, m.z, { it: rndItem(c || m.t.ter ? l : 20, true, false, c || m.t.ter) });
    drop(m.x, m.z, { it: rndItem(l, false, false, c) });
    for (const g of c ? 'trnsnn' : m.t.ter ? (l < 10 ? 'ttr' : 'trs') : 'trns') drop(m.x, m.z, { gem: g });
    big('Derrotou: ' + m.t.n + '!');
    toca('vitoria') || chord([400, 500, 600, 800]);
  }
}
const pontosDoNivel = (l) => (l > 30 ? 6 : 5);
/* modo de teste: sobe n níveis de uma vez, com os pontos que eles dariam */
function sobeTeste(n) {
  if (!BOTOES_NIVEL) return;
  for (; n > 0 && S.lvl < RESET; n--) S.pts += pontosDoNivel(++S.lvl);
  S.xp = 0;
  calc();
  S.hp = D.hp;
  S.mp = D.mp;
  big('Nível ' + S.lvl);
  toca('nivel') || chord([520, 660, 780]);
  upd();
}
function gain(x) {
  S.xp += x;
  float(S.x, 3.4, S.z, '+' + fmt(x) + ' exp', '#8ff0de');
  while (S.lvl < RESET && S.xp >= need(S.lvl)) {
    S.xp -= need(S.lvl);
    S.lvl++;
    S.pts += pontosDoNivel(S.lvl);
    calc();
    S.hp = D.hp;
    S.mp = D.mp;
    eff(ringG, S.x, S.z, 4, 0x8ff0de, 0, 0.8, 0.2);
    big('Nível ' + S.lvl);
    toca('nivel') || chord([520, 660, 780]);
    const k = SK.find((k) => k.lv == S.lvl);
    if (k) log('Nova habilidade: ' + k.n, '#5fd3c0');
    if (S.lvl == RESET) log('Você já pode resetar na Ficha (C)!', '#ffd76b');
  }
  if (S.lvl >= RESET) S.xp = Math.min(S.xp, need(RESET));
  upd();
}
function hurt(m, k) {
  if (m.dead) return;
  m.ag = true;
  const miss = 1 - cl(0.45 + (0.5 * D.acc) / (m.t.l * 7 + 12), 0.4, 0.98);
  if (R() < miss) return float(m.x, 2.4, m.z, 'errou', '#cdb4bd');
  const ps = peso(m),
    ca = contraAtaque(m),
    x = R() < D.ex,
    c = !x && (ca > 1 || R() < D.crit),
    d = Math.max(
      1,
      Math.floor(
        (x ? D.max * 1.6 : c ? D.max * 1.35 : D.min + R() * (D.max - D.min)) *
          k *
          ps *
          ca *
          (P.fra > 0 ? FRACO : 1) *
          (100 / (100 + m.t.l * 1.1)),
      ),
    );
  m.hp -= d;
  m.hit = 0.07;
  m.rc = 0.28;
  toca(x || c ? 'critico' : 'acerto', { x: m.x, z: m.z });
  float(m.x, 2.2 * m.t.s + 0.4, m.z, fmt(d), x ? '#7dffb0' : c ? '#ffd76b' : '#fff', x || c);
  if (x || c || k > 1) {
    P.trava = Math.max(P.trava, 0.03);
    P.treme = Math.max(P.treme, 0.2);
    const a = Math.atan2(m.x - S.x, m.z - S.z);
    if (!m.t.boss && !m.t.fixo && ps >= 1) empurra(m, m.x + Math.sin(a) * RECUO, m.z + Math.cos(a) * RECUO);
  }
  spark(m.x, 1, m.z, 0xffe0b0, 3);
  if (m.hp <= 0) kill(m);
}
const near = (x, z, r) => mobs.filter((m) => !m.dead && hy(m.x - x, m.z - z) < r + m.t.s * 0.5);
/* recarga em segundos; a da Meia-lua e a do Rodopio caem com a velocidade de ataque */
const recarga = (i) => SK[i].cd / (i < 3 ? D.as / 1.25 : 1);
function cast(i, ax, az) {
  const k = SK[i];
  if (!i || P.dead || P.ton > 0 || S.lvl < k.lv || P.cd[i] > 0 || (P.act && P.act.t < P.act.d * 0.6))
    return false;
  if (inTown(S.x, S.z) && i < 4) {
    return false;
  }
  const mp = Math.ceil(k.mp * D.eco);
  if (S.mp < mp) {
    log('Mana insuficiente.', '#8fb8ff');
    P.cd[i] = 0.5;
    return false;
  }
  if (S.ag < k.ag) {
    log('Sem vigor.', '#ffd76b');
    P.cd[i] = 0.5;
    return false;
  }
  P.mont = false;
  guiaFeito('h' + i);
  S.mp -= mp;
  S.ag -= k.ag;
  P.cd[i] = recarga(i);
  if (ax == null) {
    const t =
      P.tgt ||
      (P.sel && hy(P.sel.x - S.x, P.sel.z - S.z) < 12 ? P.sel : null) ||
      near(S.x, S.z, 7).sort((a, b) => hy(a.x - S.x, a.z - S.z) - hy(b.x - S.x, b.z - S.z))[0];
    if (t) {
      ax = t.x;
      az = t.z;
    }
  }
  if (ax != null && i != 2) P.rot = Math.atan2(ax - S.x, az - S.z);
  const mu = (k.m || 0) * D.skm;
  if (i == 5) salta(k, mu, ax, az);
  if (i == 6) soltaCorte(k, mu);
  if (i == 1) {
    P.act = { k: 1, t: 0, d: 0.32 };
    eff(arcG, S.x, S.z, 3.9, 0x8ff0de, P.rot - 1.571);
    toca('meialua') || snd(320, 0.16, 'sawtooth', 0.05, 900);
    near(S.x, S.z, 3.9).forEach((m) => {
      let a = Math.atan2(m.x - S.x, m.z - S.z) - P.rot;
      a = Math.atan2(Math.sin(a), Math.cos(a));
      if (Math.abs(a) < 1.15) hurt(m, mu);
    });
  }
  if (i == 2) {
    P.act = { k: 2, t: 0, d: 0.45 };
    eff(ringG, S.x, S.z, 4, 0xffb0a0, 0, 0.45);
    toca('rodopio') || snd(240, 0.3, 'sawtooth', 0.05, 700);
    near(S.x, S.z, 4).forEach((m) => hurt(m, mu));
  }
  if (i == 3) {
    P.act = { k: 3, t: 0, d: 0.26, vx: Math.sin(P.rot), vz: Math.cos(P.rot), mu, hs: new Set() };
    P.path = [];
    toca('investida') || snd(180, 0.3, 'sawtooth', 0.06, 1200);
  }
  if (i == 4) {
    P.act = { k: 4, t: 0, d: 0.5 };
    P.buff = 25;
    eff(ringG, S.x, S.z, 6, 0xffd76b, 0, 0.8, 0.3);
    toca('brado') || chord([200, 300, 400], 'sawtooth');
    calc();
    log('Brado: +30% de dano e defesa por 25 s', '#ffd76b');
  }
  ui();
  return true;
}
/* t: tamanho certo (atalho ou mochila); sem t, usa a maior */
function pot(k, t) {
  const h = k == 'poh',
    esp = h ? 'pc' : 'pm';
  if (P.dead) return;
  if (P[esp] > 0) return h && float(S.x, 3.2, S.z, Math.ceil(P[esp]) + ' s', '#ffb0a8');
  const L = S.inv.filter((i) => i.s == k && (t === undefined || i.t == t)).sort((a, b) => b.t - a.t),
    i = L[0];
  if (!i) {
    P[esp] = 1;
    return log('Acabou a poção de ' + (h ? 'vida' : 'mana') + '. O Tonho vende, na vila.', '#ff9a8d');
  }
  if (h ? S.hp >= D.hp : S.mp >= D.mp) return;
  if (!--i.q) S.inv.splice(S.inv.indexOf(i), 1);
  P[esp] = ESPERA[k];
  if (h) guiaFeito('vida');
  const c = pots(k)[i.t];
  P.hl[k] += h ? c.f + D.hp * c.p : c.f * 0.5 + D.mp * (c.p + 0.1);
  toca(h && !i.t ? 'come' : 'bebe') || snd(h ? 300 : 380, 0.18, 'sine', 0.09, 620);
  ui();
  if (pan == 'mochila') show();
}
function hitP(m) {
  if (P.dead) return;
  if (R() < D.dodge) return float(S.x, 3, S.z, 'esquivou', '#8ff0de');
  if (fere(danoDe(m)) === false) return;
  if (m.t.es == 'veneno') aplica({ ven: 3 });
  if (m.t.su && !m.dead) m.hp = Math.min(m.max, m.hp + m.max * m.t.su);
}
/* tira d de vida do jogador; devolve false se ele esquivou */
function fere(d) {
  if (P.dead || P.inv > 0) return;
  /* rolando, nada acerta */
  if (P.act?.k == 5) {
    float(S.x, 3, S.z, 'esquivou', '#8ff0de');
    return false;
  }
  S.hp -= d;
  P.treme = Math.max(P.treme, cl((d / D.hp) * 3, 0.2, 0.9));
  P.dor = 0.25;
  float(S.x, 2.8, S.z, '-' + d, '#ff8a7a');
  toca('apanha') || snd(110, 0.08, 'square', 0.03, 60);
  if (S.hp <= 0) {
    S.hp = 0;
    P.dead = 3;
    limpaEfeitos();
    P.seq = P.perf = 0;
    P.mont = false;
    P.hl = { poh: 0, pom: 0 };
    clr();
    const l = Math.floor(S.xp * PERDE);
    S.xp -= l;
    big('Você caiu');
    toca('morre') || snd(300, 0.8, 'sawtooth', 0.07, 40);
    log('Perdeu ' + fmt(l) + ' de experiência.', '#ff9a8d');
  }
  ui();
}
/* coordenada que aparece na tela, e o texto de um lugar */
const cx = (v) => Math.round(v - desl(v) + HALF),
  onde = (x, z) => 'X ' + cx(x) + ', Y ' + cx(z) + ['', ' da caverna', ' da serra'][lado(x)],
  KD = {},
  wk = () => KD.w || KD.a || KD.s || KD.d;
/* golpe comum, conforme a arma: o machado pega quem está colado ao alvo; a lança, quem está atrás dele */
function golpeia(m) {
  const w = S.eq.arma?.w || 0,
    a = Math.atan2(m.x - S.x, m.z - S.z);
  hurt(m, 1);
  if (D.presa && !m.dead && !m.t.boss && R() < 0.1) {
    m.to = 1.5;
    float(m.x, 2.4, m.z, 'atordoado', UNIC);
  }
  if (w == 1) for (const o of near(m.x, m.z, 1.5)) if (o != m) hurt(o, 0.5);
  if (w == 2)
    for (const o of near(S.x, S.z, 4.6)) {
      const b = Math.atan2(o.x - S.x, o.z - S.z) - a;
      if (o != m && Math.cos(b) > 0.93) hurt(o, 0.6);
    }
}
function shAtk() {
  if (!KD.shift || P.act || P.dead) return false;
  const w = wk(),
    d = (m) => hy(m.x - S.x, m.z - S.z);
  if (w && P.at > 0) return false;
  if (!w && P.sh && P.tgt && !P.tgt.dead) return true;
  const m = mobs
    .filter((m) => !m.dead && d(m) < (w ? 1.7 + D.alc + m.t.s * 0.6 : 9))
    .sort((a, b) => d(a) - d(b))[0];
  if (!m) return false;
  clr();
  P.tgt = m;
  P.sh = true;
  return true;
}
/* montaria: atacar ou cair desmonta */
const veloc = () => D.spd * (P.mont ? CAVALO.vel : D.run ? 1 : ANDA) * (P.len > 0 ? LENTO : 1);
function montar() {
  if (P.dead) return;
  if (!S.cav) return log('Você não tem cavalo. Ganhe um na missão do Bento, no nível 15.', '#ff9a8d');
  if (!P.mont && P.act) return;
  P.mont = !P.mont;
  eff(ringG, S.x, S.z, 1.6, 0xe0b13a, 0, 0.4, 0.2);
  toca('cavalo', { r: P.mont ? 1 : 0.85 }) ||
    snd(P.mont ? 260 : 200, 0.14, 'triangle', 0.07, P.mont ? 420 : 120);
  ui();
}
function wasd(dt) {
  const u = (KD.w ? 1 : 0) - (KD.s ? 1 : 0),
    h = (KD.d ? 1 : 0) - (KD.a ? 1 : 0);
  if (!u && !h) return false;
  clr();
  let x = h - u,
    z = -u - h;
  const d = hy(x, z);
  P.rt += dt;
  const k = (veloc() * (P.rt > 1 ? 1.18 : 0.95) * dt) / d;
  x *= k;
  z *= k;
  P.rot = turn(P.rot, Math.atan2(x, z), 0.3);
  if (!blk(S.x + x, S.z + z)) {
    S.x += x;
    S.z += z;
  } else if (!blk(S.x + x, S.z)) S.x += x;
  else if (!blk(S.x, S.z + z)) S.z += z;
  P.mv = true;
  return true;
}
const clr = () => {
  P.path = [];
  P.tgt = P.npc = P.pick = null;
};
