/* missões: S.ms = { i posição em MISSOES, n abates } ou null */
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
  return 'em ' + onde(x, z);
};
/* abas do painel do Bento */
const MSABAS = ['Floresta', '11+', 'Caverna', 'Serra', 'Especiais'],
  abaMissao = (q) => (q.tipo ? 4 : MOB[q.m].ser ? 3 : MOB[q.m].cav ? 2 : nivelMissao(q) > 7 ? 1 : 0);
/* S.mf: posições das missões que já pagaram o prêmio da primeira vez */
const joiasDe = (q) => (S.mf.includes(MISSOES.indexOf(q)) ? REPETE[q.q == 1 ? 1 : 0] : q.g);
const joiasMissao = (q) =>
  Object.entries(joiasDe(q))
    .map(([k, n]) => `<b style="color:${GEM[k].c}">${n}× ${GEM[k].n}</b>`)
    .join(', ');
const premioMissao = (q) => (q.cav ? '<b class="ok">1 cavalo</b>' : `${fmt(q.o)} moedas, ${joiasMissao(q)}`);
function aceitaMissao(i) {
  const q = MISSOES[i];
  if (!q || S.ms || S.lvl < nivelMissao(q) || (q.cav && S.cav)) return;
  S.ms = { i, n: 0 };
  log(
    q.tipo
      ? `Missão aceita: ${q.tipo == 'caixa' ? 'achar 3 caixas' : tituloMissao(q).toLowerCase()}. ${ESPECIAL[q.tipo][1]}`
      : `Missão aceita: abata ${q.q} de ${MOB[q.m].n}, ${ondeMob(q.m)}.`,
    '#ffd76b',
  );
  toca('aceita') || snd(600, 0.12, 'triangle', 0.08, 900);
  upd();
}
function contaMissao(m) {
  if (!S.ms || missaoPronta()) return;
  const q = missao();
  if (q.tipo ? q.tipo == 'alfa' && m.alfa && !m.onda : MOB[q.m].n == m.t.n) avancaMissao();
}
function avancaMissao() {
  S.ms.n++;
  if (!missaoPronta()) return;
  log('Missão cumprida! Receba a recompensa com o Bento, na vila.', '#ffd76b');
  big('Missão cumprida!');
  toca('missao') || chord([520, 660, 880]);
}
function desisteMissao() {
  S.ms = null;
  upd();
}
function recebeMissao() {
  if (!missaoPronta()) return;
  if (missao().cav) {
    S.cav = true;
    S.ms = null;
    msg = '<p class="ok">O cavalo é seu. H monta e desmonta; no celular, pelo Menu.</p>';
    big('Você ganhou um cavalo!');
    toca('premio') || chord([500, 700, 900, 1200]);
    return upd();
  }
  const q = missao(),
    l = q.tipo ? S.lvl : MOB[q.m].l,
    it = rndItem(q.m == 8 ? 20 : l, false, true);
  if (!store(it)) return log('Mochila cheia. Abra espaço para o item da missão.', '#ff9a8d');
  S.gold += q.o;
  const g = joiasDe(q);
  for (const k in g) S.gem[k] += g[k];
  if (!S.mf.includes(S.ms.i)) S.mf.push(S.ms.i);
  S.ms = null;
  msg = `<p class="ok">Recebeu ${nm(it)}${it.luck ? ' + sorte' : ''} e ${fmt(q.o)} moedas.</p>`;
  log('Recebeu ' + nm(it) + ', joias e ' + fmt(q.o) + ' moedas.', '#ffd76b');
  toca('premio') || chord([500, 700, 900, 1200]);
  upd();
}
/* andamento, para o canto da tela e o painel */
const textoMissao = () => {
  const q = missao();
  if (!q.tipo) return `${MOB[q.m].n} ${S.ms.n}/${q.q} (${ondeMob(q.m)})`;
  if (q.tipo == 'caixa')
    return `caixas ${S.ms.n}/${q.q}${S.ms.p?.length ? ` (${onde(...caixaPerto())})` : ''}`;
  if (q.tipo == 'veio') return `veios de minério ${S.ms.n}/${q.q}`;
  if (q.tipo == 'alfa') return 'abater 1 animal Alfa';
  return P.onda ? `horda, onda ${P.onda.w + 1} de ${HORDA.ondas.length}` : `horda em ${onde(...HORDA.p)}`;
};
