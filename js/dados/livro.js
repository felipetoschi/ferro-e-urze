/* Livro de caça: abates de cada bicho dão estrelas, e cada estrela um bônus permanente.
   LIVROQ abates para 1, 2 e 3 estrelas: bicho comum e chefe ou dourado. BONUS: o bicho de posição i em MOB dá o bônus i % 5 */
const LIVROQ = { comum: [50, 200, 600], raro: [3, 10, 30] };
const BONUS = [
  { k: 'vida', n: 'vida', p: 0.01 },
  { k: 'def', n: 'defesa', p: 0.01 },
  { k: 'dano', n: 'dano', p: 0.01 },
  { k: 'ouro', n: 'moedas', p: 0.02 },
  { k: 'exp', n: 'experiência', p: 0.01 },
];
const metaLivro = (i) => (MOB[i].boss || MOB[i].gd ? LIVROQ.raro : LIVROQ.comum),
  estrelas = (i) => metaLivro(i).filter((q) => (S.liv[i] || 0) >= q).length,
  /* soma do bônus k em todo o livro, como multiplicador */
  livro = (k) => MOB.reduce((a, _, i) => a + (BONUS[i % 5].k == k ? estrelas(i) * BONUS[i % 5].p : 0), 1);
/* cada reset deixa o mundo mais forte e mais generoso, até max resets.
   vida e dano dos monstros; premio multiplica moedas e as chances de item, relíquia e joia.
   A experiência não aumenta: senão cada volta ao 50 ficaria mais curta que a anterior */
const MUNDO = { vida: 0.3, dano: 0.3, premio: 0.2, max: 10 };
const mundo = (k) => 1 + MUNDO[k] * Math.min(S.res, MUNDO.max);
