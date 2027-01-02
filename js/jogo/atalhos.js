/* atalhos da barra (Q, R e T): S.atl guarda, em cada posição, tipo + tamanho ('poh0'),
   null se nunca foi usada ou false se o jogador esvaziou (aí nada entra sozinho) */
const TECLAS = ['Q', 'R', 'T'],
  PILHAS = ['poh', 'pom', 'tel'];
const chaveP = (i) => i.s + i.t;
const qtdP = (s, t) => S.inv.reduce((n, i) => n + (i.s == s && i.t == t ? i.q : 0), 0);
/* o que o atalho usa agora: se o escolhido acabou, usa outro do mesmo tipo até ele voltar */
function atalho(n) {
  const k = S.atl[n];
  if (!k) return null;
  const s = k.slice(0, 3),
    t = +k[3];
  if (qtdP(s, t)) return { s, t };
  const o = S.inv.find((i) => i.s == s && !S.atl.includes(chaveP(i)));
  return { s, t: o ? o.t : t };
}
/* por padrão, o primeiro de cada tipo que entra na mochila vai para o seu atalho */
function arrumaAtalhos() {
  for (const i of S.inv) {
    const n = PILHAS.indexOf(i.s);
    if (n >= 0 && S.atl[n] === null && !S.atl.some((k) => k && k.startsWith(i.s))) S.atl[n] = chaveP(i);
  }
}
function tiraAtalho(n) {
  if (!S.atl[n]) return;
  S.atl[n] = false;
  log('Atalho ' + TECLAS[n] + ' vazio.');
  toca('pano') || snd(400, 0.06, 'triangle', 0.06, 300);
  upd();
}
/* se o item já estava em outro atalho, os dois trocam de lugar */
function poeAtalho(n, i) {
  const k = chaveP(i),
    de = S.atl.indexOf(k);
  if (de == n) return;
  if (de >= 0) S.atl[de] = S.atl[n] || false;
  S.atl[n] = k;
  log(nm({ ...i, l: 0 }) + ' no atalho ' + TECLAS[n] + '.', '#5fd3c0');
  toca('pano') || snd(500, 0.08, 'triangle', 0.06, 800);
  upd();
}
function usaAtalho(n) {
  const a = atalho(n);
  if (!a) return log('Atalho ' + TECLAS[n] + ' vazio. Arraste um item da mochila para ele.');
  a.s == 'tel' ? recall() : pot(a.s, a.t);
}
