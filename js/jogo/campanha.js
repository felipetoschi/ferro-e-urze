/* campanha dos territórios. S.cp[k] = { e, n } na ordem de CAMP:
   e 0 caçar (n abates), 1 destruir os ninhos (n é a soma de 1, 2, 4... dos já destruídos), 2 vencer a guarda,
   3 derrotar o chefe, 4 pegar o fragmento, 5 território vencido */
const nomeMin = (t) => t[0].toLowerCase() + t.slice(1);
const ninhoCaiu = (k, j) => !!(S.cp[k].n & (1 << j)),
  ninhosCaidos = (k) => CAMP[k].ninho.L.filter((_, j) => ninhoCaiu(k, j)).length,
  fragmentos = () => S.cp.filter((c) => c.e > 4).length;
/* bichos que a campanha pôs no mapa: m.camp = [posição em CAMP, 'ninho' | 'guarda' | 'chefe' | 'cria', número do ninho] */
const daCamp = (k, tipo) => mobs.filter((m) => m.camp && m.camp[0] == k && m.camp[1] == tipo && !m.gone);
function poeCamp(t, x, z, camp, ex = {}) {
  const m = spawn(t, x, z, ex.l || MOB[t].l, ex);
  m.camp = camp;
  revive(m, false);
  return m;
}
/* outro personagem entrou, ou o jogo foi zerado */
function limpaCamp() {
  for (const m of mobs) if (m.camp) m.gone = 1;
  for (const d of [...drops]) if (d.frag !== undefined) rmDrop(d);
  P.terr = undefined;
}
/* território do jogador: -1 na vila */
const terrAqui = () => (inTown(S.x, S.z) ? -1 : terr(S.x, S.z));
/* etapa em andamento em um território, como texto curto */
function textoCamp(k) {
  const c = CAMP[k],
    s = S.cp[k],
    em = onde(...c.toca);
  if (s.e == 0) return `abater ${TERR[c.i].b} ${s.n}/${c.caca}`;
  if (s.e == 1) {
    const L = c.ninho.L.filter((_, j) => !ninhoCaiu(k, j)).sort(
      (a, b) => hy(a[0] - S.x, a[1] - S.z) - hy(b[0] - S.x, b[1] - S.z),
    );
    return `destruir ninhos ${ninhosCaidos(k)}/${c.ninho.L.length}${L[0] ? ` (${onde(...L[0])})` : ''}`;
  }
  if (s.e == 2) return `vencer a guarda do chefe em ${em}`;
  if (s.e == 3) return `derrotar ${MOB[c.chefe].n} em ${em}`;
  if (s.e == 4) return `pegar o fragmento em ${em}`;
  return 'território vencido';
}
const curto = (t) => t[0].toUpperCase() + t.slice(1);
/* nível que falta para a etapa de agora, ou 0 */
const faltaNivel = (k) => {
  const s = S.cp[k],
    n = CAMP[k].pede[s.e] || 0;
  return S.lvl < n ? n : 0;
};
/* um território por vez, na ordem de CAMP; -1 quando acabou */
const campAtual = () => S.cp.findIndex((s) => s.e < 5);
/* missão principal: nome do lugar, o que fazer e o prêmio */
function principal() {
  const k = campAtual();
  if (k >= 0) {
    const c = CAMP[k],
      e = S.cp[k].e,
      nv = faltaNivel(k);
    return {
      n: TERR[c.i].n,
      t: textoCamp(k) + (nv ? `, nível ${nv}` : ''),
      g:
        e < 3
          ? `${fmt(c.o * (e + 1))} moedas, 1 ${GEM.t.n}`
          : e == 3
            ? `relíquia, 1 item, 3 joias e o ${c.frag[0]}`
            : c.frag[0],
    };
  }
  const i = chefeVez();
  if (i === undefined) return null;
  const q = MISSOES[i],
    nv = nivelMissao(q);
  return {
    n: MOB[q.m].n,
    t: `derrotar ${MOB[q.m].n} (${ondeMob(q.m)})${S.lvl < nv ? `, nível ${nv}` : ''}`,
    g: premioMissao(q),
  };
}
const textoObjetivo = () => {
  const q = principal();
  return q ? curto(q.t) : `Fragmentos ${fragmentos()}/${FRAGS}`;
};
function passaEtapa(k) {
  const c = CAMP[k],
    s = S.cp[k];
  s.e++;
  s.n = 0;
  if (s.e < 4) {
    S.gold += c.o * s.e;
    S.gem.t++;
    log(`Missão cumprida: ${fmt(c.o * s.e)} moedas e 1 ${GEM.t.n}.`, '#ffd76b');
    big(s.e == 3 ? MOB[c.chefe].n + ' apareceu!' : 'Missão cumprida!');
    toca(s.e == 3 ? 'invasao' : 'missao') || chord([520, 660, 880]);
  }
  upd();
}
/* chamada por kill() */
function contaCampanha(m) {
  if (m.camp) {
    const [k, tipo, j] = m.camp,
      s = S.cp[k];
    if (tipo == 'ninho' && s.e == 1) {
      s.n |= 1 << j;
      if (ninhosCaidos(k) == CAMP[k].ninho.L.length) passaEtapa(k);
      else log(`Ninho destruído: ${ninhosCaidos(k)} de ${CAMP[k].ninho.L.length}.`, '#ffd76b');
    }
    if (tipo == 'guarda' && s.e == 2 && daCamp(k, 'guarda').every((m) => m.dead)) passaEtapa(k);
    if (tipo == 'chefe' && s.e == 3) passaEtapa(k);
    return;
  }
  const i = MOB.findIndex((t) => t.n == m.t.n);
  const k = campAtual();
  if (k >= 0 && S.cp[k].e == 0 && CAMP[k].bi.includes(i) && ++S.cp[k].n >= CAMP[k].caca) passaEtapa(k);
}
function pegaFragmento(k) {
  if (S.cp[k].e != 4) return;
  passaEtapa(k);
  big(`${CAMP[k].frag[0]}! ${fragmentos()} de ${FRAGS}`);
  log(`${TERR[CAMP[k].i].n} é seu.`, CAMP[k].frag[1]);
  toca('vitoria') || chord([400, 500, 650, 800, 1000]);
}
/* solta crias: some com elas quando morrem ou quando o jogador se afasta */
function soltaCria(m, t, q, l) {
  const k = m.camp[0];
  for (let i = 0; i < q && daCamp(k, 'cria').filter((c) => !c.dead).length < CRIA.max; i++) {
    const a = R() * 6.28,
      c = poeCamp(t, m.x + Math.cos(a) * 1.8, m.z + Math.sin(a) * 1.8, [k, 'cria'], { ag: 1, l, es: null });
    c.ag = c.agA = true;
    eff(ringG, c.x, c.z, 1, 0xd8d4dc, 0, 0.4, 0.2);
  }
}
/* cada passo do ninho e do chefe da campanha; devolve true se o bicho não anda nem ataca */
function passoCamp(m, dt) {
  const [k, tipo] = m.camp,
    c = CAMP[k],
    d = hy(S.x - m.x, S.z - m.z);
  if (tipo == 'cria' && (P.dead || d > 26)) m.gone = 1;
  if (tipo == 'ninho') {
    m.mv = false;
    if (!m.ag) return true;
    if (P.dead || d > 15) {
      m.ag = false;
      m.hp = m.max;
      return true;
    }
    if ((m.cr = (m.cr ?? 0.4) - dt) < 0) {
      m.cr = CRIA.cada;
      soltaCria(m, c.ninho.sai, CRIA.q, Math.max(2, c.ninho.l - 4));
    }
    return true;
  }
  if (tipo == 'chefe') {
    if (!m.ag) m.fase = 0;
    else {
      const f = m.hp < m.max * 0.25 ? 2 : m.hp < m.max * 0.5 ? 1 : 0;
      if (f > (m.fase || 0)) {
        m.fase = f;
        big(m.t.n + ' está em fúria!');
        voz(m, { v: 1.3, r: 0.7 }) || snd(90, 0.8, 'sawtooth', 0.1, 50);
        soltaCria(m, c.ninho.sai, f + 1, Math.max(2, Math.round(m.t.l * 0.5)));
      }
    }
  }
  return false;
}
/* a cada passo: põe no mapa o que a etapa pede, e avisa a troca de território */
let tCamp = 0;
function campanha(dt) {
  if ((tCamp -= dt) > 0) return;
  tCamp = 0.25;
  const t = terrAqui();
  if (P.terr !== undefined && t >= 0 && t < 6 && t != P.terr && !P.dead) {
    if (!fast) big(TERR[t].n);
  }
  if (t >= 0 || P.terr === undefined) P.terr = t;
  if (desl(S.x)) return;
  const agora = campAtual();
  CAMP.forEach((c, k) => {
    if (S.cp[k].e < 5 && k != agora) return;
    const s = S.cp[k],
      longeT = hy(S.x - c.toca[0], S.z - c.toca[1]);
    if (s.e == 1)
      c.ninho.L.forEach(([x, z], j) => {
        if (ninhoCaiu(k, j) || mobs.some((m) => m.camp?.[0] == k && m.camp[1] == 'ninho' && m.camp[2] == j))
          return;
        const n = c.ninho;
        poeCamp(n.sai, x, z, [k, 'ninho', j], {
          n: n.n,
          l: n.l,
          k: 'ninho',
          v: n.v,
          s: 1,
          vi: 3,
          fixo: 1,
          ag: 0,
          es: null,
        });
      });
    const G = daCamp(k, 'guarda');
    if (s.e == 2 && !G.length && longeT < 34 && !P.dead)
      for (let j = 0; j < c.guarda.q; j++) {
        const g = c.guarda,
          a = (j / g.q) * 6.28 + 0.5;
        poeCamp(g.m, c.toca[0] + Math.cos(a) * 4, c.toca[1] + Math.sin(a) * 4, [k, 'guarda'], {
          n: j ? g.n : g.p,
          l: g.l,
          s: MOB[g.m].s * (j ? 1.25 : 1.05),
          ag: 1,
          /* a primeira protege as outras: fica atrás, e é fraca */
          ...(j ? { vi: 3.5 } : { vi: 1.6, prot: 1, j: 'longe', rg: 5.5, sc: 0xc8a0ff }),
        });
      }
    /* fugir ou cair no meio: a guarda volta inteira */
    if (G.length && (P.dead || longeT > 48) && s.e == 2) for (const m of G) m.gone = 1;
    if (s.e >= 3 && !daCamp(k, 'chefe').length) poeCamp(c.chefe, ...c.toca, [k, 'chefe']);
    if (s.e == 4 && !drops.some((d) => d.frag == k)) drop(...c.toca, { frag: k });
  });
}
