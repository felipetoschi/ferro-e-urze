/* passo */
let hold = -1,
  rh = false,
  /* o esquerdo foi apertado em cima de um bicho */
  caca = false;
/* duração do bote dos monstros */
const GOLPE = 0.5,
  /* tempo que o tiro leva até o jogador */
  TIRO = 0.35;
const turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
let rp = 0,
  evT = 240;
function invade() {
  evT = 300;
  if (mobs.some((m) => m.t.gd)) return;
  /* só onde já vivem os agressivos, longe da vila */
  const L = SPOT.filter((s) => MOB[s[0]].ag),
    [, x, z] = L[ri(0, L.length - 1)];
  for (let i = 0; i < 6; i++) spawn(9, x, z).tmp = 200;
  spawn(10, x, z).tmp = 200;
  const w = onde(x, z);
  if (!fast) big('Animais dourados em ' + w + '!');
  log('Invasão dourada em ' + w + '. Eles somem em 3 minutos.', '#ffd24a');
  toca('invasao') || chord([300, 300, 450, 600]);
}
function goTo(x, z, dt) {
  rp -= dt;
  const l = P.path[P.path.length - 1];
  if (!l || (rp <= 0 && hy(l[0] - x, l[1] - z) > 0.6)) {
    P.path = path(S.x, S.z, x, z);
    rp = 0.25;
  }
}
function step(dt) {
  P.at -= dt;
  ritmo(dt);
  for (let i = 1; i < SK.length; i++) P.cd[i] = Math.max(0, P.cd[i] - dt);
  if (P.buff > 0 && (P.buff -= dt) <= 0) calc();
  P.mv = false;
  efeitos(dt);
  voaCortes(dt);
  if (P.dead) {
    if ((P.dead -= dt) <= 0) {
      P.dead = 0;
      /* volta perto de onde caiu: na entrada do território ou na porta da caverna e da serra */
      const l = lado(S.x);
      [S.x, S.z] = inTown(S.x, S.z) ? [0, 6] : l ? PORTAS[l].ca.s : TERR[terr(S.x, S.z)].ent;
      P.inv = 4;
      P.seq = 0;
      S.hp = D.hp;
      S.mp = D.mp;
      clr();
      upd();
    }
  } else {
    const tw = inTown(S.x, S.z);
    S.hp = Math.min(D.hp, S.hp + D.hp * (tw ? 0.12 : P.calma > 3 ? 0.07 : 0.003) * dt);
    S.mp = Math.min(D.mp, S.mp + (tw ? D.mp * 0.15 : 0.6 + D.mp * (P.calma > 3 ? 0.08 : 0.02)) * dt);
    S.ag = Math.min(D.ag, S.ag + D.ag * 0.075 * dt);
    for (const k of ['poh', 'pom'])
      if (P.hl[k] > 0) {
        const h = k == 'poh',
          mx = h ? D.hp : D.mp,
          a = Math.min(P.hl[k], (mx * 1.2 + 40) * dt);
        P.hl[k] -= a;
        if (h) S.hp = Math.min(mx, S.hp + a);
        else S.mp = Math.min(mx, S.mp + a);
      }
    if (P.act) {
      P.act.t += dt;
      if (P.act.k == 5)
        for (let i = 0; i < 3; i++) {
          const v = ((ROLA.dist / ROLA.d) * dt) / 3,
            x = S.x + P.act.vx * v,
            z = S.z + P.act.vz * v;
          if (!blk(x, z)) [S.x, S.z] = [x, z];
          else if (!blk(x, S.z)) S.x = x;
          else if (!blk(S.x, z)) S.z = z;
        }
      if (P.act.k == 6) passoSalto();
      if (P.act?.k == 3) {
        for (let i = 0; i < 3; i++) {
          const x = S.x + (P.act.vx * 32 * dt) / 3,
            z = S.z + (P.act.vz * 32 * dt) / 3;
          if (!blk(x, z)) {
            S.x = x;
            S.z = z;
          }
        }
        near(S.x, S.z, 1.9).forEach((m) => {
          if (!P.act.hs.has(m)) {
            P.act.hs.add(m);
            hurt(m, P.act.mu);
          }
        });
      }
      if (P.act?.k == 0 && !P.act.done && P.act.t > P.act.d * 0.45) {
        P.act.done = 1;
        const m = P.act.m;
        if (!m.dead && hy(m.x - S.x, m.z - S.z) < 3.4 + D.alc + m.t.s) {
          golpeia(m);
        }
      }
      if (P.act && P.act.t >= P.act.d) P.act = null;
    }
    if (P.hab) soltaHab(dt);
    if (P.ton > 0) {
      /* derrubado: não anda nem ataca */
    } else if (!P.act && !shAtk() && wasd(dt)) {
    } else if (!P.act) {
      let go = true;
      if (P.hab) {
        goTo(P.hab.m.x, P.hab.m.z, dt);
        /* sem caminho até ele: desiste */
        if (!P.path.length) P.hab = null;
      } else if (P.tgt) {
        const m = P.tgt,
          d = hy(m.x - S.x, m.z - S.z);
        if (m.dead) P.tgt = null;
        else if (d < 1.7 + D.alc + m.t.s * 0.6) {
          go = false;
          P.path = [];
          P.rot = turn(P.rot, Math.atan2(m.x - S.x, m.z - S.z), 0.5);
          P.mont = false;
          if (P.at <= 0) {
            P.at = 1 / D.as;
            P.act = { k: 0, t: 0, d: Math.min(0.5, 0.8 / D.as), m };
            toca('golpe') || snd(420, 0.07, 'square', 0.03, 140);
            P.gp = ((P.gp || 0) + 1) % 3;
          }
        } else {
          goTo(m.x, m.z, dt);
          if (!P.path.length && (P.stk += dt) > 0.8) {
            P.stk = 0;
            m.nt = tm + 15;
            P.tgt = null;
          }
        }
      } else if (P.pick) {
        const d = P.pick;
        if (hy(d.x - S.x, d.z - S.z) < 1.3) {
          P.path = [];
          take(d);
        } else goTo(d.x, d.z, dt);
      } else if (P.npc) {
        const n = P.npc;
        if (hy(n.x - S.x, n.z - S.z) < 2.8) {
          P.path = [];
          P.npc = null;
          open(n.k);
        } else goTo(n.x, n.z, dt);
      }
      if (go && P.path.length) {
        P.rt += dt;
        let mv = veloc() * (P.rt > 1 ? 1.18 : 0.95) * dt;
        while (mv > 0 && P.path.length) {
          const [a, b] = P.path[0],
            d = hy(a - S.x, b - S.z);
          if (d <= mv) {
            S.x = a;
            S.z = b;
            mv -= d;
            P.path.shift();
          } else {
            S.x += ((a - S.x) / d) * mv;
            S.z += ((b - S.z) / d) * mv;
            P.rot = turn(P.rot, Math.atan2(a - S.x, b - S.z), 0.25);
            mv = 0;
          }
        }
        P.mv = true;
      } else P.rt = 0;
    }
  }
  portas();
  minera(dt);
  eventos();
  campanha(dt);
  zonas(dt);
  if ((evT -= dt) < 0) invade();
  for (const m of mobs) {
    if (m.t.gd && (m.tmp -= dt) < 0 && !m.ag) m.gone = 1;
    if (m.dead) {
      m.dt += dt;
      /* ninho, guarda e cria não voltam; o chefe do território volta depois */
      if (m.t.gd || m.onda || (m.camp && m.camp[1] != 'chefe')) {
        if (m.dt > 1.5) m.gone = 1;
        continue;
      }
      /* o chefe da caverna volta pela hora do relógio, para recarregar a página não adiantar */
      if (m.t.boss && m.t.cav) m.dead = esperaVerme();
      else m.dead -= dt;
      if (m.dead <= 0) {
        m.dead = 0;
        revive(m);
        if (m.t.boss)
          log(
            m.camp
              ? `${m.t.n} voltou em ${onde(m.hx, m.hz)}.`
              : m.t.cav
                ? 'O Verme de Pedra voltou ao covil.'
                : m.t.ser
                  ? 'O Alce Ancestral voltou ao topo da serra.'
                  : 'O Mamute Ancestral voltou ao norte.',
            '#ffb35a',
          );
      }
      continue;
    }
    m.at -= dt;
    m.hit -= dt;
    m.sw -= dt;
    if (m.to > 0) {
      /* atordoado pela Presa do Ancestral */
      m.to -= dt;
      m.mv = false;
      continue;
    }
    if (m.camp && passoCamp(m, dt)) continue;
    const d = hy(S.x - m.x, S.z - m.z),
      hd = hy(m.x - m.hx, m.z - m.hz),
      safe = inTown(S.x, S.z) || P.dead || P.inv > 0;
    m.mv = false;
    /* o tiro acerta aqui, e não no desenho */
    if (m.tiro > 0 && (m.tiro -= dt) <= 0 && !safe) hitP(m);
    /* o dano sai no meio do bote, não no começo */
    if (m.gp && m.sw < GOLPE * 0.52) {
      m.gp = false;
      if (!safe && m.t.rg) {
        m.tiro = TIRO;
        if (fx.length < 140) fx.push(shot(m));
      } else if (!safe && d < (m.t.rg || 2.4 + m.t.s * 0.9)) hitP(m);
      depoisDaMordida(m);
    }
    if (m.t.ag && !m.ag && !safe && d < (m.t.gd ? 11 : 6.5)) m.ag = true;
    if (m.ag && !m.agA) chama(m);
    m.agA = m.ag;
    /* longe de casa ele desiste e recupera a vida; chefe vai mais longe, porque a investida dele o empurra */
    if (m.ag && (safe || hd > (m.ch ? 32 : m.t.boss ? (m.t.ser ? 36 : 24) : 17))) {
      m.ag = false;
      m.tx = m.hx;
      m.tz = m.hz;
      m.wt = 5;
      m.hp = m.max;
      m.agA = m.ch = false;
      paraGolpe(m);
    }
    let sp = 1.3;
    if (m.ag && m.t.boss && m.t.cav && !safe) tremor(m, dt);
    if (m.ag && especial(m, dt, d)) continue;
    const vj = m.ag && !safe ? jeito(m, dt, d) : 0;
    if (vj) sp = vj;
    else if (m.ag) {
      const rg = m.t.rg || 1.5 + m.t.s * 0.7;
      if (d < rg) {
        m.tx = m.x;
        m.tz = m.z;
        const mira = viraPara(m, dt);
        if (m.at <= 0 && mira) {
          m.at = m.t.boss ? 1.3 : m.bravo ? 1 : 1.7;
          m.sw = GOLPE;
          m.gp = true;
        }
      } else {
        m.tx = S.x;
        m.tz = S.z;
        sp = m.t.boss ? 4 : m.bravo ? 5 : 3.9;
      }
    } else if ((m.wt -= dt) <= 0) {
      m.wt = 3 + R() * 5;
      m.tx = m.hx + (R() - 0.5) * 8;
      m.tz = m.hz + (R() - 0.5) * 8;
    }
    const dx = m.tx - m.x,
      dz = m.tz - m.z,
      dd = hy(dx, dz);
    if (dd > 0.2) {
      m.mv = true;
      if (m.ag && m.t.j == 'escudo') viraPara(m, dt);
      else m.fr = Math.atan2(dx, dz);
      const s = Math.min(dd, sp * dt),
        nx = m.x + (dx / dd) * s,
        nz = m.z + (dz / dd) * s;
      if (!blk(nx, nz)) {
        m.x = nx;
        m.z = nz;
      } else if (!blk(nx, m.z)) m.x = nx;
      else if (!blk(m.x, nz)) m.z = nz;
    }
    if (m.ag)
      for (const o of mobs)
        if (o != m && !o.dead && o.ag) {
          const a = m.x - o.x,
            b = m.z - o.z,
            e = hy(a, b),
            r = (m.t.s + o.t.s) * 0.65;
          if (e < r && e > 0.01) {
            const x = m.x + (a / e) * (r - e) * 0.3,
              z = m.z + (b / e) * (r - e) * 0.3;
            if (!blk(x, z)) {
              m.x = x;
              m.z = z;
            }
          }
        }
  }
  for (let i = mobs.length; i--;) {
    const m = mobs[i];
    if (m.gone) {
      m.dead = 1;
      sc.remove(m.g);
      mobs.splice(i, 1);
      if (P.tgt == m) P.tgt = null;
      if (P.sel == m) P.sel = null;
      if (hov == m) hov = null;
    }
  }
  for (const d of [...drops]) {
    d.t += dt;
    if (d.full > 0) d.full -= dt;
    /* o fragmento espera o tempo que for */
    if (d.t > 60 && d.frag === undefined) rmDrop(d);
  }
}
function shot(m) {
  const o = add(
    sc,
    m.t.sc ? 's' : 'k',
    eb(m.t.sc || 0xffe06a, 3),
    m.x,
    1.6,
    m.z,
    m.t.sc ? 0.5 : 0.25,
    m.t.sc ? 0.5 : 0.8,
    m.t.sc ? 0.5 : 0.25,
    1.57,
    0,
    0,
  );
  return { m: o, t: 0, life: TIRO, sh: m, x: m.x, z: m.z };
}
