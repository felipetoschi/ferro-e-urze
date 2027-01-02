/* o que toca em cada lugar: sorteia, sem repetir a última. Cada nome é um arquivo sons/musica-<nome>.js,
   gerado por tools/gerar-musicas.js */
const TRILHA = {
  vila: ['cidade', 'taverna'],
  floresta: ['exploracao', 'harpa', 'agosto'],
  caverna: ['batalha', 'espadas'],
  serra: ['harpa', 'exploracao'],
};
/* segundos de silêncio entre uma música e outra */
const PAUSAM = { vila: 15, floresta: 25, caverna: 5, serra: 20 };
/* volume da música, de 0 a 100, e quanto cada toque no botão muda */
const VOLM = 40,
  PASSOVOL = 10;
