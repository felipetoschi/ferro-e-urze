/* utilidades e tamanhos gerais */
const $ = (i) => document.getElementById(i),
  R = Math.random,
  ri = (a, b) => a + Math.floor(R() * (b - a + 1)),
  cl = (v, a, b) => Math.max(a, Math.min(b, v)),
  hy = Math.hypot,
  fmt = (n) => Math.floor(n).toLocaleString('pt-BR');
if (!window.THREE)
  $('lt').innerHTML =
    'Não consegui carregar o 3D.<br><small>Confira a internet e recarregue a página.</small>';
const RESET = 50,
  HALF = 64,
  TOWN = 14;
/* aparelho de toque: modelos com menos polígonos */
const LEVE = matchMedia('(pointer:coarse)').matches;
