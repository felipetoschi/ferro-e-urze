/* habilidade do botão direito. S.oh: ordem delas na barra; S.hab: a escolhida.
   As teclas 1 a 6 valem pela posição na barra */
const TECHAB = ['1', '2', '3', '4', '5', '6'];
/* ordem salva; se faltar ou repetir alguma, volta ao padrão, que é a ordem em que elas liberam */
const ordemHab = (o) =>
  Array.isArray(o) && o.length == SK.length - 1 && SK.every((_, i) => !i || o.includes(i))
    ? [...o]
    : [1, 2, 3, 5, 4, 6];
const habs = () => S.oh.filter((i) => S.lvl >= SK[i].lv);
/* a escolhida, se já liberou; senão a primeira da barra. Sem nenhuma (nível 1), undefined */
const habAtual = () => (habs().includes(S.hab) ? S.hab : habs()[0]);
function escolheHab(i) {
  if (!i || S.lvl < SK[i].lv) return;
  S.hab = i;
  P.hab = null;
  ui();
}
/* arrastar uma em cima da outra troca as duas de lugar, e de tecla */
function trocaHab(a, b) {
  const x = S.oh.indexOf(a),
    y = S.oh.indexOf(b);
  if (x < 0 || y < 0 || x == y) return;
  [S.oh[x], S.oh[y]] = [b, a];
  toca('pano') || snd(500, 0.08, 'triangle', 0.06, 800);
  ui();
}
/* botão direito. novo: acabou de apertar; preso, repete sem avisar que falta mana ou vigor.
   P.hab é o pedido: m bicho (chega perto antes de soltar), ou x e z de um ponto no chão */
function usaHab(novo) {
  if (P.dead || (P.hab && !novo)) return;
  const i = habAtual(),
    k = SK[i];
  /* antes da primeira habilidade, o direito também dá o golpe comum */
  if (!i) return (novo || !P.tgt) && ataca();
  if (P.cd[i] > 0 || (!novo && (S.ag < k.ag || S.mp < Math.ceil(k.mp * D.eco)))) return;
  const m = bichoEm(...mouse) || (P.tgt && !P.tgt.dead ? P.tgt : null),
    [x, z] = ground(...mouse);
  P.npc = P.pick = null;
  P.path = [];
  if (m) P.sel = m;
  if (m != P.tgt) P.tgt = null;
  P.hab = { i, m, x, z };
}
/* a cada passo, enquanto há pedido */
function soltaHab() {
  const h = P.hab,
    m = h.m;
  if (P.dead || m?.dead || P.ton > 0) return (P.hab = null);
  /* ainda no meio de outro golpe: espera */
  if (P.act && P.act.t < P.act.d * 0.6) return;
  if (m && hy(m.x - S.x, m.z - S.z) > SK[h.i].rg + m.t.s * 0.5 && !(KD.w || KD.a || KD.s || KD.d)) return;
  P.hab = null;
  P.path = [];
  cast(h.i, m ? m.x : h.x, m ? m.z : h.z);
}
