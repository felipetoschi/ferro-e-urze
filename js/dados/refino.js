/* chance de cada nível, custo e chance do manto */
const chance = (i) =>
  MELHORA_100 || i.l < 6
    ? 1
    : i.l < 9
      ? 0.65 + (i.luck ? 0.2 : 0)
      : (i.l == 9 ? 0.6 : 0.5) + (i.luck ? 0.15 : 0);
const cost = (i) =>
  i.l < 6 ? { t: 1 } : i.l < 9 ? { r: 1 } : { n: 1, t: i.l - 8, r: i.l - 8, g: preco(2000 * (i.l - 8)) };
const mch = (i) =>
  MELHORA_100 ? 100 : Math.min(95, 30 + (i.l - 4) * 9 + (i.rel ? 20 : 0) + (i.luck ? 5 : 0));
/* chance de subir o adicional com a Life */
const chLife = () => (MELHORA_100 ? 1 : 0.5);
/* nível em que o item fica quando o refino do +7 ao +9 falha. No +10 e no +11 ele quebra e sobram pedaços */
const queda = (i) => (i.l == 6 ? 5 : i.l - 2);
