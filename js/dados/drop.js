/* o que cai dos monstros.
   REFMOB: chance de cada refino do item, do +0 ao +6 (soma 1) */
const REFMOB = [0.6, 0.18, 0.1, 0.06, 0.035, 0.017, 0.008];
/* joias, na ordem do sorteio: l nível mínimo do monstro, p chance no comum, el no Lobo Dourado, jo se a chance aumenta nos monstros com jo.
   As garantidas dos chefes e do Urso Dourado são à parte, em kill() */
const DROPJ = {
  s: { l: 7, p: 0.006, el: 0.1, jo: 1 },
  t: { l: 1, p: 0.017, el: 0.2 },
  r: { l: 5, p: 0.011, el: 0.15, jo: 1 },
  n: { l: 10, p: 0.006, el: 0.1 },
};
/* estilo da arma que cai: 40% espada, o resto dividido */
const sorteiaEstilo = () => (R() < 0.4 ? 0 : ri(1, 3));
/* parte da experiência da barra que se perde ao morrer */
const PERDE = 1 / 3;
