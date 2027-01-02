/* músicas próprias, tocadas por js/jogo/musica.js.
   bpm velocidade, c tempos por compasso, ac acordes (um por compasso), mel melodia 'nota:tempos' (- é pausa),
   forma: [parte, instrumento da melodia] na ordem em que toca; sem instrumento, só o acompanhamento */
const MUSICAS = {
  praca: {
    bpm: 92,
    c: 3,
    base: 'valsa',
    partes: [
      {
        ac: 'G D Em C G C D G',
        mel: 'D5:1 B4:1 G4:1 A4:1.5 B4:.5 C5:1 B4:2 G4:1 E4:1 G4:1 C5:1 B4:1.5 C5:.5 D5:1 E5:1 D5:.5 C5:.5 B4:1 A4:1.5 B4:.5 A4:1 G4:3',
      },
      {
        ac: 'Em Bm C G Am C D D',
        mel: 'E5:2 D5:1 D5:1 B4:2 C5:1 D5:1 E5:1 D5:3 C5:1.5 B4:.5 A4:1 G4:1 C5:2 A4:1 B4:1 C5:1 A4:3',
      },
    ],
    forma: [[0], [0, 'flauta'], [1, 'flauta'], [0, 'alaude'], [1, 'alaude'], [0, 'flauta']],
  },
  trilha: {
    bpm: 78,
    c: 4,
    base: 'arpejo',
    partes: [
      {
        ac: 'Dm C Dm Am F C G Dm',
        mel: 'D5:2 F5:1 E5:1 C5:3 D5:1 A4:2 D5:1 F5:1 E5:4 F5:1.5 G5:.5 A5:1 F5:1 E5:2 C5:2 D5:1 B4:1 G4:1 A4:1 D5:4',
      },
      {
        ac: 'F G Am Dm F C Am Dm',
        mel: 'A5:2 G5:1 F5:1 G5:2 D5:2 E5:1 D5:1 C5:1 A4:1 D5:4 F5:2 E5:1 D5:1 C5:2 G4:2 A4:1 C5:1 E5:1 C5:1 D5:4',
      },
    ],
    forma: [[0], [0, 'flauta'], [1, 'flauta'], [0, 'alaude'], [1], [0, 'flauta']],
  },
  clareira: {
    bpm: 168,
    c: 6,
    base: 'seis',
    partes: [
      {
        ac: 'Am F C G Am F G Am',
        mel: 'A4:3 C5:2 B4:1 A4:2 C5:1 F5:3 E5:2 D5:1 C5:3 D5:3 B4:3 C5:2 D5:1 E5:3 F5:2 E5:1 C5:3 B4:2 C5:1 D5:2 B4:1 A4:6',
      },
      {
        ac: 'C G Am Em F C Dm E',
        mel: 'G5:3 E5:3 D5:2 E5:1 G5:3 E5:2 C5:1 A4:3 B4:6 A4:2 C5:1 F5:3 E5:2 D5:1 C5:3 D5:2 F5:1 A5:3 G#5:3 B4:3',
      },
    ],
    forma: [[0], [0, 'alaude'], [1, 'flauta'], [0, 'flauta'], [1, 'alaude'], [0, 'alaude']],
  },
  nevoa: {
    bpm: 62,
    c: 4,
    base: 'lento',
    partes: [
      {
        ac: 'Em C G D Em Am C B',
        mel: 'E5:3 G5:1 E5:4 D5:3 B4:1 A4:4 G4:2 B4:2 C5:3 A4:1 G4:2 E4:2 F#4:4',
      },
      {
        ac: 'C D Em Em Am G D Em',
        mel: 'E5:2 C5:2 F#5:3 D5:1 G5:2 F#5:1 E5:1 B4:4 C5:2 E5:2 D5:3 B4:1 A4:2 F#4:2 E4:4',
      },
    ],
    forma: [[0], [0, 'flauta'], [1, 'flauta'], [0, 'alaude']],
  },
  fundo: {
    bpm: 150,
    c: 4,
    base: 'marcha',
    partes: [
      {
        ac: 'Dm Dm Bb C Dm Dm Gm A',
        mel: 'D4:1 F4:.5 E4:.5 D4:1 A3:1 D4:1 F4:.5 G4:.5 A4:2 Bb4:1 A4:.5 G4:.5 F4:1 D4:1 E4:1.5 C4:.5 E4:1 G4:1 F4:1 A4:.5 G4:.5 F4:1 D4:1 A4:1 D5:1 C5:.5 A4:.5 F4:1 G4:1 Bb4:.5 A4:.5 G4:1 D4:1 C#4:1 E4:1 A4:2',
      },
      {
        ac: 'Bb C Dm Dm Bb C A A',
        mel: 'D5:1.5 C5:.5 Bb4:1 F4:1 E5:1.5 D5:.5 C5:1 G4:1 F5:1 E5:.5 D5:.5 A4:2 D5:.5 E5:.5 F5:1 D5:2 D5:1 Bb4:1 F4:1 Bb4:1 C5:1 G4:1 E4:1 G4:1 A4:1 C#5:1 E5:1 C#5:1 A4:4',
      },
    ],
    forma: [
      [0],
      [0, 'rabeca'],
      [1, 'rabeca'],
      [0],
      [0, 'alaude'],
      [1, 'rabeca'],
      [1, 'alaude'],
      [0, 'rabeca'],
    ],
  },
};
/* o que toca em cada lugar: sorteia, sem repetir a última */
const TRILHA = { vila: ['praca'], floresta: ['trilha', 'clareira', 'nevoa'], caverna: ['fundo'] };
