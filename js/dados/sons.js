/* sons do jogo: f gravações (sorteia sem repetir a última), v volume, r velocidade (abaixo de 1, mais grave), d atraso em segundos.
   Um som pode ser uma lista: todos tocam juntos */
const nums = (n, L) => L.map((i) => n + i);
const SOM = {
  golpe: [
    { f: ['whoosh-4'], v: 0.16, r: 2.1 },
    { f: ['knifeSlice', 'knifeSlice2'], v: 0.3, r: 1.1 },
  ],
  meialua: [
    { f: ['whoosh-4'], v: 0.34, r: 1.6 },
    { f: ['drawKnife1', 'drawKnife2'], v: 0.34, r: 0.9 },
  ],
  rodopio: [
    { f: ['whoosh-4'], v: 0.42, r: 1.15 },
    { f: ['knifeSlice', 'knifeSlice2'], v: 0.34, r: 0.8 },
  ],
  investida: [
    { f: ['wind-3'], v: 0.5, r: 1.7 },
    { f: ['whoosh-4'], v: 0.42, r: 1.4 },
  ],
  brado: [
    { f: ['trumpet-3'], v: 0.34, r: 0.75 },
    { f: ['drum-4'], v: 0.8 },
  ],
  acerto: { f: [...nums('impactPunch_medium_00', [0, 1, 2]), 'chop'], v: 0.42 },
  critico: [
    { f: nums('impactPunch_heavy_00', [0, 1, 2]), v: 0.6 },
    { f: nums('impactMetal_light_00', [0, 1, 2]), v: 0.3 },
  ],
  apanha: { f: nums('impactSoft_heavy_00', [0, 1, 2]), v: 0.55 },
  morre: [
    { f: ['gasp-1', 'gasp-2'], v: 0.6, r: 0.9 },
    { f: ['drum-4'], v: 0.8, r: 0.7, d: 0.25 },
  ],
  cai: { f: nums('impactSoft_heavy_00', [0, 1, 2]), v: 0.5, r: 0.75, d: 0.3 },
  nivel: [
    { f: ['jingles_PIZZI07'], v: 0.6 },
    { f: ['magic-1'], v: 0.25 },
  ],
  missao: { f: ['jingles_PIZZI03'], v: 0.6 },
  premio: [
    { f: ['jingles_PIZZI10'], v: 0.6 },
    { f: ['handleCoins'], v: 0.45, d: 0.3 },
  ],
  aceita: { f: nums('page_turn-', [1, 3]), v: 0.6 },
  invasao: [
    { f: ['trumpet-3'], v: 0.4 },
    { f: ['drum-3'], v: 0.7, d: 0.2 },
    { f: ['drum-3'], v: 0.7, d: 0.6 },
  ],
  vitoria: [
    { f: ['jingles_PIZZI01'], v: 0.65 },
    { f: ['drum-4'], v: 0.8 },
  ],
  moeda: { f: ['handleCoins', 'handleCoins2'], v: 0.5 },
  joia: { f: nums('chime-', [1, 2, 4]), v: 0.5, r: 1.5 },
  raro: { f: ['magic-4'], v: 0.5 },
  pega: { f: [...nums('cloth', [2, 4]), ...nums('handleSmallLeather', ['', 2])], v: 0.45 },
  pano: { f: nums('cloth', [2, 3, 4]), v: 0.55 },
  couro: { f: ['dropLeather', 'handleSmallLeather'], v: 0.55 },
  metal: [
    { f: ['metalLatch', 'metalClick'], v: 0.5 },
    { f: ['metalPot2'], v: 0.16 },
  ],
  lamina: { f: ['drawKnife1', 'drawKnife2'], v: 0.55 },
  bebe: { f: nums('drink-', [2, 4, 5]), v: 0.5 },
  come: { f: nums('eat-', [1, 2, 4]), v: 0.55 },
  forja: [
    { f: nums('hammer-', [3, 4, 5]), v: 0.5 },
    { f: nums('clang-', [1, 2, 3]), v: 0.3 },
  ],
  falha: [
    { f: nums('hammer-', [3, 4, 5]), v: 0.5 },
    { f: ['clang-4'], v: 0.5, r: 0.6, d: 0.08 },
  ],
  quebra: [
    { f: ['clang-4'], v: 0.5, r: 0.7 },
    { f: ['impactGlass_heavy_000', 'impactGlass_heavy_002'], v: 0.7, d: 0.05 },
  ],
  brilha: { f: nums('chime-', [1, 2, 4]), v: 0.5 },
  bau: { f: ['creak2', 'doorOpen_1'], v: 0.4 },
  baufecha: { f: ['doorClose_4'], v: 0.45 },
  abre: { f: ['bookFlip2', 'page_turn-1'], v: 0.35 },
  fecha: { f: ['bookClose'], v: 0.3 },
  portal: { f: ['portal-2', 'portal-4'], v: 0.55, r: 0.9 },
  cavalo: { f: ['horse-1'], v: 0.5 },
  grama: { f: nums('footstep_grass_00', [0, 1, 2, 3, 4]), v: 0.13 },
  pedra: { f: nums('footstep_concrete_00', [0, 1, 2, 3, 4]), v: 0.13 },
  madeira: { f: nums('footstep_wood_00', [0, 1, 2]), v: 0.15 },
  casco: { f: nums('footstep_wood_00', [0, 1, 2]), v: 0.24, r: 1.35 },
  ronca: { f: ['ground_slam-1', 'ground_slam-4'], v: 0.6, r: 0.4 },
  tremor: [
    { f: ['ground_slam-1', 'ground_slam-2', 'ground_slam-4'], v: 0.9, r: 0.7 },
    { f: ['impactMining_000', 'impactMining_002'], v: 0.7, r: 0.7 },
  ],
  passaro: { f: nums('bird-', [2, 3, 4, 5]), v: 0.09 },
  uivo: { f: ['wolf_howl-1'], v: 0.07 },
  gota: { f: ['drip-1', 'drip-3'], v: 0.16 },
  fogo: { f: ['campfire-2'], v: 0.3 },
  /* voz de cada bicho: b + modelo (k em MOB) */
  bspider: { f: nums('squish-', [1, 3, 4, 5]), v: 0.3, r: 1.25 },
  /* ninho da campanha */
  bninho: { f: nums('squish-', [1, 3, 4, 5]), v: 0.35, r: 0.65 },
  bscorpion: { f: nums('squish-', [1, 3, 4, 5]), v: 0.42, r: 0.8 },
  bfrog: { f: nums('frog-', [1, 2, 3]), v: 0.4 },
  bsnake: { f: nums('hiss-', [1, 2, 4]), v: 0.5 },
  bwolf: { f: nums('dog-', [1, 3, 4]), v: 0.5, r: 0.72 },
  bboar: { f: nums('pig-', [2, 3, 4]), v: 0.42, r: 0.85 },
  bcat: { f: ['roar-4', 'roar-5'], v: 0.5, r: 1.15 },
  bbear: { f: ['roar-1', 'roar-5'], v: 0.5, r: 0.85 },
  bmammoth: { f: ['roar-2', 'roar-3'], v: 0.75, r: 0.75 },
  bbuffalo: { f: ['roar-2', 'roar-3'], v: 0.55, r: 1.05 },
  bgator: { f: ['roar-1', ...nums('hiss-', [1, 2])], v: 0.5, r: 0.7 },
  bram: { f: nums('pig-', [2, 3, 4]), v: 0.35, r: 1.35 },
  belk: { f: ['roar-2', 'roar-3'], v: 0.5, r: 1.3 },
  bcentipede: { f: nums('hiss-', [1, 2, 4]), v: 0.5, r: 1.5 },
  bmole: { f: nums('pig-', [2, 3, 4]), v: 0.5, r: 0.6 },
  mina: [
    { f: ['impactMining_000', 'impactMining_002'], v: 0.5 },
    { f: nums('impactMetal_light_00', [0, 1, 2]), v: 0.25 },
  ],
  bbat: { f: ['wing_flap-2'], v: 0.4, r: 1.3 },
  bworm: [
    { f: ['roar-2', 'roar-3'], v: 0.75, r: 0.55 },
    { f: ['impactMining_000', 'impactMining_002'], v: 0.5, r: 0.6 },
  ],
};
