// Junta as gravações em sons/pacote.js. Precisa de ffmpeg e da pasta do pacote npm "game-sound-effects" 0.2.6 (sons CC0).
// Uso: npm pack game-sound-effects@0.2.6, descompacte e rode: node tools/gerar-sons.js <pasta>/package/public/sounds
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const de = process.argv[2];
/* pasta: [arquivo, duração máxima em segundos]; sem duração, vai inteiro */
const LISTA = {
  opengameart: [
    ...[
      'roar-1',
      'roar-2',
      'roar-3',
      'roar-4',
      'roar-5',
      'dog-1',
      'dog-3',
      'dog-4',
      'hiss-1',
      'hiss-2',
      'hiss-4',
    ],
    ...[
      'frog-1',
      'frog-2',
      'frog-3',
      'horse-1',
      'wing_flap-2',
      'squish-1',
      'squish-3',
      'squish-4',
      'squish-5',
    ],
    ...['drink-2', 'drink-4', 'drink-5', 'eat-1', 'eat-2', 'eat-4', 'hammer-3', 'hammer-4', 'hammer-5'],
    ...['clang-1', 'clang-2', 'clang-3', 'clang-4', 'chime-1', 'chime-2', 'chime-4', 'whoosh-4'],
    ...['ground_slam-1', 'ground_slam-2', 'ground_slam-4', 'drum-3', 'drum-4', 'bird-3', 'bird-4', 'bird-5'],
    ...['magic-1', 'magic-4', 'portal-2', 'portal-4', 'page_turn-1', 'page_turn-3'],
    ['bird-2', 3],
    ['campfire-2', 3.6],
    ['wind-3', 1.5],
  ],
  freesound: [
    'pig-2',
    'pig-3',
    'pig-4',
    'gasp-1',
    'gasp-2',
    ['wolf_howl-1', 3.5],
    ['drip-1', 2],
    ['drip-3', 2],
    ['trumpet-3', 1.5],
  ],
  'rpg-audio': [
    ...[
      'knifeSlice',
      'knifeSlice2',
      'drawKnife1',
      'drawKnife2',
      'handleCoins',
      'handleCoins2',
      'cloth2',
      'cloth3',
    ],
    ...[
      'cloth4',
      'dropLeather',
      'handleSmallLeather',
      'handleSmallLeather2',
      'metalLatch',
      'metalClick',
      'metalPot2',
    ],
    ...['chop', 'doorOpen_1', 'doorClose_4', 'creak2', 'bookFlip2', 'bookClose'],
  ],
  'impact-sounds': [
    ...[0, 1, 2, 3, 4].flatMap((n) => [`footstep_grass_00${n}`, `footstep_concrete_00${n}`]),
    ...[0, 1, 2].flatMap((n) => [
      `footstep_wood_00${n}`,
      `impactPunch_medium_00${n}`,
      `impactPunch_heavy_00${n}`,
    ]),
    ...[0, 1, 2].flatMap((n) => [`impactMetal_light_00${n}`, `impactSoft_heavy_00${n}`]),
    ...['impactGlass_heavy_000', 'impactGlass_heavy_002', 'impactMining_000', 'impactMining_002'],
  ],
  'music-jingles': ['jingles_PIZZI01', 'jingles_PIZZI03', 'jingles_PIZZI07', 'jingles_PIZZI10'],
};
const r = {};
let seg = 0;
for (const [pasta, L] of Object.entries(LISTA))
  for (const x of L) {
    const [nome, max] = [].concat(x);
    const corte = max ? ['-t', max, '-af', `afade=t=out:st=${max - 0.4}:d=0.4`] : [];
    const b = execFileSync('ffmpeg', [
      ...['-v', 'error', '-i', path.join(de, pasta, nome + '.mp3'), ...corte],
      ...[
        '-ac',
        '1',
        '-ar',
        '32000',
        '-b:a',
        '48k',
        '-write_xing',
        '0',
        '-map_metadata',
        '-1',
        '-f',
        'mp3',
        '-',
      ],
    ]);
    r[nome] = b.toString('base64');
    seg += b.length / 6000;
  }
fs.writeFileSync(
  path.join(__dirname, '..', 'sons', 'pacote.js'),
  '/* gravações CC0 em MP3; gerado por tools/gerar-sons.js */\nconst PACOTE = {\n' +
    Object.entries(r)
      .map(([k, v]) => `  '${k}': '${v}',\n`)
      .join('') +
    '};\n',
);
console.log(
  Object.keys(r).length +
    ' sons, ' +
    Math.round(seg) +
    ' s, ' +
    Math.round(fs.statSync(path.join(__dirname, '..', 'sons', 'pacote.js')).size / 1024) +
    ' KB',
);
