/* missões: sempre uma principal e uma secundária, e as duas aparecem e pagam sozinhas.
   Principal: a campanha, um território por vez (campanha.js), e depois os chefes de MISSOES (pr).
   Secundária: S.ms = { i posição em MISSOES, n abates }. S.mf: as que já foram feitas e não voltam */
const missao = () => (S.ms ? MISSOES[S.ms.i] : null),
  missaoPronta = () => !!S.ms && S.ms.n >= missao().q;
/* trecho da caverna onde fica o bicho de posição m em MOB */
const trechoMob = (m) => {
  const s = SPOTC.find((s) => s[0] == m);
  return s ? trecho(s[2], s[1]) : 3;
};
const ondeMob = (m) => {
  if (MOB[m].cav) return 'na caverna, ' + TRECHO[trechoMob(m)][0].toLowerCase();
  if (MOB[m].ser)
    return (
      'na serra, ' + ALTURA[trechoSer((SPOTS.find((s) => s[0] == m) || [0, 0, ALCE.z])[2])][0].toLowerCase()
    );
  const [, x, z] = SPOT.find((s) => s[0] == m) || [0, ...MAMUTE];
  return onde(x, z);
};
const feita = (i) => S.mf.includes(i) || !!(MISSOES[i].cav && S.cav);
/* a mais alta que o nível alcança, de preferência sem repetir os bichos da principal; sem nenhuma, a mais baixa das que faltam */
function proximaMissao() {
  const L = MISSOES.map((_, i) => i).filter((i) => !MISSOES[i].pr && !feita(i)),
    nv = (i) => nivelMissao(MISSOES[i]),
    bi = CAMP[campAtual()]?.bi || [],
    igual = (i) => bi.includes(MISSOES[i].m),
    pode = L.filter((i) => nv(i) <= S.lvl).sort((a, b) => igual(a) - igual(b) || nv(b) - nv(a));
  return pode[0] ?? L.sort((a, b) => nv(a) - nv(b))[0];
}
/* chefe da vez, depois da campanha: posição em MISSOES, ou undefined */
const chefeVez = () =>
  campAtual() < 0
    ? MISSOES.map((_, i) => i)
        .filter((i) => MISSOES[i].pr && !feita(i))
        .sort((a, b) => nivelMissao(MISSOES[a]) - nivelMissao(MISSOES[b]))[0]
    : undefined;
/* a cada passo: paga a que terminou e põe outra no lugar */
function missoes() {
  if (missaoPronta()) {
    const i = S.ms.i;
    S.ms = null;
    pagaMissao(i);
  }
  if (S.ms) return;
  const i = proximaMissao();
  if (i !== undefined) S.ms = { i, n: 0 };
}
function pagaMissao(i) {
  const q = MISSOES[i];
  S.mf.push(i);
  if (q.cav) {
    S.cav = true;
    big('Você ganhou um cavalo!');
  } else {
    const it = rndItem(q.m == 8 ? 20 : q.tipo ? S.lvl : MOB[q.m].l, false, true);
    /* mochila cheia: cai no chão */
    if (!store(it)) drop(S.x, S.z, { it });
    S.gold += q.o;
    for (const k in q.g) S.gem[k] += q.g[k];
    log(`${tituloMissao(q)}: ${nm(it)}, ${fmt(q.o)} moedas, ${textoJoias(q.g)}.`, '#ffd76b');
    big('Missão cumprida!');
  }
  toca('premio') || chord([500, 700, 900, 1200]);
  upd();
}
const textoJoias = (g) =>
  Object.keys(g)
    .map((k) => g[k] + ' ' + GEM[k].n)
    .join(', ');
const premioMissao = (q) => (q.cav ? '1 cavalo' : `${fmt(q.o)} moedas, ${textoJoias(q.g)}, 1 item`);
/* chamada por kill() */
function contaMissao(m) {
  if (m.onda) return;
  const c = chefeVez();
  if (c !== undefined && MOB[MISSOES[c].m].n == m.t.n) pagaMissao(c);
  const q = missao();
  if (!q || missaoPronta()) return;
  if (q.tipo ? q.tipo == 'alfa' && m.alfa : MOB[q.m].n == m.t.n) avancaMissao();
}
function avancaMissao() {
  S.ms.n++;
}
/* o animal Alfa da missão: o mais perto que o jogador aguenta. Se não houver, um bicho da floresta vira Alfa */
function alfaPerto() {
  const d = (m) => hy(m.x - S.x, m.z - S.z),
    serve = (m) => !m.dead && !m.t.boss && !m.t.gd && !m.camp && !m.onda && m.t.l <= Math.max(5, S.lvl + 2);
  return mobs.filter((m) => m.alfa && serve(m)).sort((a, b) => d(a) - d(b))[0];
}
let tAlfa = 0;
function alfas(q, dt) {
  if (q?.tipo != 'alfa' || (tAlfa -= dt) > 0) return;
  tAlfa = 1;
  if (alfaPerto()) return;
  const L = mobs
    .filter(
      (m) =>
        !m.dead &&
        !m.ag &&
        !m.t.boss &&
        !m.t.gd &&
        !m.camp &&
        !m.onda &&
        !desl(m.hx) &&
        m.t.l <= Math.max(5, S.lvl) &&
        hy(m.x - S.x, m.z - S.z) > 20,
    )
    .sort((a, b) => b.t.l - a.t.l);
  if (L.length) revive(L[ri(0, Math.min(9, L.length - 1))], true);
}
/* andamento das secundárias, para a tela e o painel */
const textoMissao = () => {
  const q = missao();
  if (!q) return '';
  if (!q.tipo) return `abater ${MOB[q.m].n} ${S.ms.n}/${q.q} (${ondeMob(q.m)})`;
  if (q.tipo == 'caixa')
    return `achar caixas ${S.ms.n}/${q.q}${S.ms.p?.length ? ` (${onde(...caixaPerto())})` : ''}`;
  if (q.tipo == 'veio') return `quebrar veios de minério ${S.ms.n}/${q.q} (na caverna)`;
  if (q.tipo == 'alfa') {
    const m = alfaPerto();
    return 'abater 1 animal Alfa' + (m ? ` (${m.t.cav ? 'na caverna' : onde(m.hx, m.hz)})` : '');
  }
  return P.onda
    ? `vencer a horda, onda ${P.onda.w + 1} de ${HORDA.ondas.length}`
    : `vencer a horda (${onde(...HORDA.p)})`;
};
/* missão em andamento de um save: sem valor se não existe, se é principal ou se já foi feita */
function msSave(o) {
  const q = Number.isInteger(o.ms?.i) && MISSOES[o.ms.i];
  if (!q || q.pr || (Array.isArray(o.mf) && o.mf.includes(o.ms.i)) || (q.cav && o.cav)) return null;
  return {
    i: o.ms.i,
    n: cl(Math.floor(+o.ms.n) || 0, 0, q.q),
    /* lugares das caixas perdidas */
    ...(q.tipo == 'caixa' && {
      p: (Array.isArray(o.ms.p) ? o.ms.p : [])
        .slice(0, 3)
        .filter((c) => Array.isArray(c) && c.length == 2 && c.every((v) => Math.abs(v) < HALF))
        .map((c) => c.map(Number)),
    }),
  };
}
