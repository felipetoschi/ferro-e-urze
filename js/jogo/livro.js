/* Livro de caça: S.liv abates por posição em MOB */
function contaLivro(m) {
  const i = MOB.findIndex((t) => t.n == m.t.n);
  if (i < 0) return;
  const e = estrelas(i);
  S.liv[i] = (S.liv[i] || 0) + 1;
  if (estrelas(i) == e) return;
  calc();
  const b = BONUS[i % 5];
  log(`Livro de caça: ${MOB[i].n} ganhou ${e + 1}ª estrela, +${b.p * 100}% de ${b.n} para sempre.`, UNIC);
  big('★ '.repeat(e + 1) + MOB[i].n);
  toca('missao') || chord([520, 660, 880]);
}
