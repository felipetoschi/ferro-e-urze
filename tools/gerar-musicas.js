// Converte as músicas em sons/musica-<nome>.js. Precisa de ffmpeg e dos arquivos originais, baixados do OpenGameArt (todos CC0).
// Uso: node tools/gerar-musicas.js <pasta com os originais>. A página de cada uma está em sons/LEIA-ME.md
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const de = process.argv[2];
/* nome no jogo: [arquivo original, volume geral de chegada em LUFS] */
const LISTA = {
  cidade: ['TownTheme.mp3', -20],
  taverna: ['The_Old_Tower_Inn.mp3', -20],
  exploracao: ['Exploration_0.mp3', -20],
  harpa: ['025_A_New_Town.mp3', -20],
  agosto: ['013_Another_August_0.mp3', -20],
  batalha: ['battle_8.mp3', -19],
  espadas: ['prepare_your_swords.mp3', -19],
};
for (const [nome, [arq, alvo]] of Object.entries(LISTA)) {
  const orig = path.join(de, arq),
    mede = spawnSync('ffmpeg', ['-i', orig, '-af', 'ebur128', '-f', 'null', '-'], {
      encoding: 'utf8',
    }).stderr,
    lufs = +[...mede.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()[1],
    b = spawnSync(
      'ffmpeg',
      [
        ...['-v', 'error', '-i', orig, '-vn', '-af', `volume=${alvo - lufs}dB`, '-ac', '2', '-ar', '32000'],
        ...['-b:a', '80k', '-write_xing', '0', '-map_metadata', '-1', '-f', 'mp3', '-'],
      ],
      { maxBuffer: 1e8 },
    ).stdout,
    sai = path.join(__dirname, '..', 'sons', `musica-${nome}.js`);
  fs.writeFileSync(
    sai,
    `/* música CC0 em MP3; gerado por tools/gerar-musicas.js */\nMUSB('${nome}', '${b.toString('base64')}');\n`,
  );
  console.log(nome, Math.round(b.length / 10000) + ' s', Math.round(fs.statSync(sai).size / 1024) + ' KB');
}
