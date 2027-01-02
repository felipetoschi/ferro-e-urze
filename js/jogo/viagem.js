/* vender comuns, viagem e coleta. Nada é pego sozinho */
const comum = (i) => !(isP(i) || i.rel || i.u || i.luck || i.o || i.l > 3 || i.s == 'manto');
const sellJunk = () => {
  let g = 0,
    n = 0;
  S.inv = S.inv.filter((i) => {
    if (!comum(i)) return true;
    g += price(i);
    n++;
    return false;
  });
  S.gold += g;
  log(n ? `Vendeu ${n} por ${fmt(g)} moedas` : 'Nada comum para vender', '#ffd76b');
};
function recall() {
  if (P.dead) return;
  if (inTown(S.x, S.z)) return log('Você já está na vila.');
  const i = S.inv.find((i) => i.s == 'tel');
  if (!i) return log('Sem Pergaminho de Retorno. O Tonho vende.', '#ff9a8d');
  if (!--i.q) S.inv.splice(S.inv.indexOf(i), 1);
  travel(-1);
}
/* Espaço: tudo o que está em volta, de uma vez; sem nada em volta, o mais próximo */
function grab() {
  if (P.dead) return;
  const d = (q) => hy(q.x - S.x, q.z - S.z),
    L = drops.filter((q) => !(q.full > 0) && d(q) < 16).sort((a, b) => d(a) - d(b));
  for (const q of L.filter((q, i) => !i || d(q) < 7)) {
    eff(ringG, q.x, q.z, 0.8, 0xfff0a0, 0, 0.3, 0.2);
    take(q);
  }
}
/* t: posição em TERR, -1 vila, -2 porta da caverna, -3 da serra */
const nivelMover = (t) => (t < -1 ? CAVN : t < 0 ? 0 : Math.max(1, TERR[t].nv[0] - 2)),
  custoMover = (t) => (t == -1 ? 0 : preco((t < -1 ? CAVN : TERR[t].nv[0]) * 15));
function travel(t) {
  const c = custoMover(t);
  if (P.dead || S.gold < c || S.lvl < nivelMover(t)) return;
  S.gold -= c;
  clr();
  P.act = null;
  [S.x, S.z] = t < -1 ? (t == -2 ? BOCA : PASSO).s : t < 0 ? [0, 6] : TERR[t].ent;
  eff(ringG, S.x, S.z, 3, 0x8ff0de, 0, 0.7, 0.2);
  toca('portal') || chord([400, 700, 1000]);
  pan = null;
  upd();
}
