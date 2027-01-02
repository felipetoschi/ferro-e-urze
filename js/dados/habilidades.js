/* lv nível, mp mana, ag vigor, rg alcance, cd recarga, m multiplicador; need = exp para subir, mxp = exp de um monstro */
const SK = [
  { n: 'Corte', lv: 1, mp: 0, cd: 0, d: 'Ataque comum.' },
  { n: 'Meia-lua', lv: 3, mp: 6, ag: 4, rg: 3.6, cd: 0.9, m: 1.5 },
  { n: 'Rodopio', lv: 10, mp: 11, ag: 8, rg: 3.4, cd: 1.3, m: 1.4 },
  { n: 'Investida', lv: 20, mp: 14, ag: 14, rg: 7, cd: 4, m: 2.3 },
  { n: 'Brado', lv: 30, mp: 30, ag: 20, rg: 99, cd: 30 },
  /* r raio da pancada; to segundos de atordoamento (chefe não atordoa) */
  { n: 'Salto', lv: 25, mp: 16, ag: 15, rg: 8.5, cd: 6, m: 2.4, r: 3.6, to: 1.2 },
  /* rg distância que o corte voa; r meia largura */
  { n: 'Onda de Corte', lv: 40, mp: 20, ag: 14, rg: 12, cd: 5, m: 2.8, r: 1.5 },
];
/* caçar na mão, sem o automático, multiplica a experiência e a chance de joia */
const MAO = 1.3;
const need = (l) => Math.floor((6 + l * 0.7) * (10 + l * l * 1.2)),
  mxp = (l) => 10 + l * l * 1.2;
