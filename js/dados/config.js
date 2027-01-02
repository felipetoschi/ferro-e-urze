/* utilidades e tamanhos gerais */
const $ = (i) => document.getElementById(i),
  R = () => Math.random(),
  ri = (a, b) => a + Math.floor(R() * (b - a + 1)),
  cl = (v, a, b) => Math.max(a, Math.min(b, v)),
  hy = Math.hypot,
  fmt = (n) => Math.floor(n).toLocaleString('pt-BR');
if (!window.THREE)
  $('lt').innerHTML =
    'Não consegui carregar o 3D.<br><small>Confira a internet e recarregue a página.</small>';
const RESET = 50,
  HALF = 80,
  TOWN = 14;
/* aparelho de toque: modelos com menos polígonos */
const LEVE = matchMedia('(pointer:coarse)').matches;
/* MODO DE TESTE: true deixa tudo que se paga em moedas por 1. Volte para false para valer o preço normal */
const TUDO_A_1 = false;
/* MODO DE TESTE: true mostra na Ficha os botões de subir nível */
const BOTOES_NIVEL = true;
/* MODO DE TESTE: true faz refino, adicional e manto darem certo sempre. Começa desligado; o botão de teste na Ficha liga até recarregar a página */
let MELHORA_100 = false;
const preco = (c) => (TUDO_A_1 ? 1 : c);
