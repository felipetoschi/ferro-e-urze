/* exportar e importar o personagem como texto */
const PREFIXO = 'FERRO1.';
const ANTES = 'ferro-e-urze-antes';

function exportaSave() {
  const bytes = new TextEncoder().encode(JSON.stringify(S));
  let t = '';
  for (const b of bytes) t += String.fromCharCode(b);
  return PREFIXO + btoa(t);
}

/* versão 2: entrou o Tecido antes do Couro, então cada peça de armadura antiga sobe uma posição e mantém a força.
   versão 3: entrou a maçã antes da poção de vida pequena, então cada poção de vida sobe uma posição */
function migraSave(o) {
  if (!o || !(o.v < 3)) return o;
  const lista = (l) => (Array.isArray(l) ? l : []);
  for (const i of [...lista(o.inv), ...lista(o.bau).flatMap(lista), ...Object.values(o.eq || {})])
    if (i && Number.isFinite(i.t) && (i.s == 'poh' || (o.v < 2 && PECAS.includes(i.s)))) i.t++;
  o.v = 3;
  return o;
}

/* opção de pegar itens: até a v1.9 era só all, sim ou não */
const pegaSave = (A) => ([0, 1, 2].includes(A?.pg) ? A.pg : A?.all === true ? 2 : 1);
/* até a v2.0, mute calava também a música: quem estava com tudo desligado continua em silêncio */
const musSave = (o) => ({
  mus: o.mus !== false && !(o.vm === undefined && o.mute === true),
  vm: Number.isFinite(o.vm) ? Math.round(cl(o.vm, 0, 100) / PASSOVOL) * PASSOVOL : VOLM,
});
/* refaz o save só com campos conhecidos: o texto pode vir de outra pessoa */
function limpaSave(o) {
  if (!o || typeof o != 'object' || !o.v) return null;
  migraSave(o);
  const num = (x, a, b, padrao) => (Number.isFinite(x) ? cl(x, a, b) : padrao),
    int = (x, a, b, padrao) => Math.floor(num(x, a, b, padrao));
  const item = (i) => {
    if (!i || typeof i != 'object' || !Object.hasOwn(SLOT, i.s)) return null;
    const pilha = ['poh', 'pom', 'tel'].includes(i.s),
      n = mk(i.s, int(i.t, 0, i.s == 'tel' ? 0 : pilha ? pots(i.s).length - 1 : mats(i.s).length - 1, 0));
    if (pilha) {
      n.q = int(i.q, 0, 100, 0);
      if (!n.q) return null;
    } else {
      n.l = int(i.l, 0, 11, 0);
      n.luck = i.luck === true;
      n.rel = Object.hasOwn(RELS, i.rel) ? i.rel : null;
      n.o = int(i.o, 0, 4, 0);
      if (i.s == 'arma') n.w = int(i.w, 0, ESTILO.length - 1, 0);
      if (Object.hasOwn(UNICO, i.u) && UNICO[i.u].s == i.s)
        Object.assign(n, { u: i.u, t: UNICO[i.u].t }, UNICO[i.u].w && { w: UNICO[i.u].w });
    }
    n.gx = int(i.gx, 0, 7, 0);
    n.gy = int(i.gy, 0, 7, 0);
    return n;
  };
  const lista = (l) => {
    const r = [];
    for (const bruto of (Array.isArray(l) ? l : []).slice(0, 64)) {
      const i = item(bruto);
      if (!i) continue;
      if (!free(i, i.gx, i.gy, r)) {
        const p = fit(i, r);
        if (!p) continue;
        [i.gx, i.gy] = p;
      }
      r.push(i);
    }
    return r;
  };
  const n = {
    v: 3,
    tl: 1,
    cav: o.cav === true,
    x: 0,
    z: 6,
    mute: o.mute === true,
    ...musSave(o),
    an: null,
  };
  n.lvl = int(o.lvl, 1, RESET, 1);
  n.xp = int(o.xp, 0, need(n.lvl), 0);
  for (const [k, padrao] of [
    ['str', 28],
    ['agi', 20],
    ['vit', 25],
    ['ene', 10],
  ])
    n[k] = int(o[k], padrao, 1e6, padrao);
  for (const k of ['pts', 'gold', 'res', 'kills']) n[k] = int(o[k], 0, 1e12, 0);
  for (const k of ['hp', 'mp', 'ag']) n[k] = num(o[k], 1, 1e9, 999);
  n.sk = int(o.sk, 1, SK.length - 1, 1);
  if ([0, 1, 2].includes(o.q)) n.q = o.q;
  if (typeof o.tq == 'boolean') n.tq = o.tq;
  n.ms =
    Number.isInteger(o.ms?.i) && MISSOES[o.ms.i]
      ? {
          i: o.ms.i,
          n: int(o.ms.n, 0, MISSOES[o.ms.i].q, 0),
          /* lugares das caixas perdidas */
          ...(MISSOES[o.ms.i].tipo == 'caixa' && {
            p: (Array.isArray(o.ms.p) ? o.ms.p : [])
              .slice(0, 3)
              .filter((c) => Array.isArray(c) && c.length == 2 && c.every((v) => Math.abs(v) < HALF))
              .map((c) => c.map(Number)),
          }),
        }
      : null;
  n.mf = [...new Set(Array.isArray(o.mf) ? o.mf : [])].filter((i) => Number.isInteger(i) && MISSOES[i]);
  n.atl = [0, 1, 2].map((p) => {
    const k = o.atl?.[p];
    if (k === false) return false;
    const m = typeof k == 'string' && /^(poh|pom|tel)(\d)$/.exec(k);
    return m && +m[2] < (m[1] == 'tel' ? 1 : pots(m[1]).length) ? k : null;
  });
  n.cb = int(o.cb, 0, Date.now() + VERME.min * 6e4, 0);
  n.gem = {};
  for (const k in GEM) n.gem[k] = int(o.gem?.[k], 0, 1e6, 0);
  const A = o.au || {};
  n.au = { hp: int(A.hp, 1, 99, 50), mp: int(A.mp, 1, 99, 25), r: int(A.r, 5, 40, 15) };
  for (const k of ['s1', 's2', 's4', 's5', 'k5', 'k6', 'stock', 'back']) n.au[k] = A[k] !== false;
  n.au.pg = pegaSave(A);
  for (const k of ['sell', 'fix']) n.au[k] = A[k] === true;
  if (
    Array.isArray(o.fx) &&
    o.fx.length == 2 &&
    o.fx.every((p) => Number.isFinite(p)) &&
    Math.abs(o.fx[0] - desl(o.fx[0])) < HALF &&
    Math.abs(o.fx[1]) < HALF
  )
    n.fx = [...o.fx];
  n.inv = lista(o.inv);
  n.bau = Array.from({ length: cl(o.bau?.length || 3, 3, 3 + BAUMAIS.length) }, (_, p) => lista(o.bau?.[p]));
  n.ve = VEIO.map((_, i) => int(o.ve?.[i], 0, Date.now() + MINA.min * 6e4, 0));
  n.liv = MOB.map((_, i) => int(o.liv?.[i], 0, 1e9, 0));
  n.ped = int(o.ped, 0, 1e9, 0);
  n.eq = {};
  for (const k of [
    'arma',
    'escudo',
    'elmo',
    'peito',
    'calca',
    'luvas',
    'botas',
    'manto',
    'colar',
    'anel1',
    'anel2',
  ]) {
    const i = item(o.eq?.[k]);
    if (i && i.s == k.replace(/\d/, '')) n.eq[k] = i;
  }
  return n;
}

function leSave(texto) {
  try {
    const t = texto.replace(/\s+/g, '');
    if (!t.startsWith(PREFIXO)) return null;
    const bytes = Uint8Array.from(atob(t.slice(PREFIXO.length)), (c) => c.charCodeAt(0));
    return limpaSave(JSON.parse(new TextDecoder().decode(bytes)));
  } catch (_) {
    return null;
  }
}

function aplicaSave(novo) {
  S = novo;
  P.auto = P.man = false;
  P.trip = P.act = null;
  for (const c of P.cortes) c.l = 0;
  P.dead = P.buff = 0;
  P.hl = { poh: 0, pom: 0 };
  P.mont = false;
  clr();
  sel = fsel = ssel = null;
  arrumaVerme();
  arrumaVeios();
  arrumaMundo();
  upd();
  aplicaToque();
  save();
}

/* apaga o personagem e a cópia anterior e começa de novo. Ficam só gráficos, toque e som, que são do aparelho */
function zeraJogo() {
  const { q, tq, mute, mus, vm } = S;
  for (const d of [...drops]) rmDrop(d);
  for (const m of mobs) {
    m.ag = false;
    m.hp = m.max;
  }
  P.cd = [0, 0, 0, 0, 0];
  P.an = false;
  pan = null;
  msg = '';
  S = { ...JSON.parse(INICIAL), mute, mus, vm };
  if (q !== undefined) S.q = q;
  if (tq !== undefined) S.tq = tq;
  kitInicial();
  aplicaSave(S);
  S.hp = D.hp;
  S.mp = D.mp;
  S.ag = D.ag;
  save();
  try {
    localStorage.removeItem(ANTES);
  } catch (_) {}
  big('Novo começo');
}

/* janela */
const svJanela = $('sv'),
  svTexto = $('svt');
let svNovo = null;
const svAviso = (t, ruim) => {
  $('sva').textContent = t;
  $('sva').className = ruim ? 'no' : 'ok';
};
function svReinicia() {
  svNovo = null;
  $('svi').textContent = 'Importar';
}
const svTemAntes = () => {
  try {
    return !!localStorage.getItem(ANTES);
  } catch (_) {
    return false;
  }
};
function abreSave() {
  if (pan) open(pan);
  svJanela.hidden = false;
  svTexto.value = '';
  svReinicia();
  svAviso(`Personagem atual: nível ${S.lvl}, ${S.res} resets.`);
  $('svu').hidden = !svTemAntes();
  $('svb').hidden = !!window.claude; // a página do Claude não deixa baixar arquivo
}
$('svx').onclick = () => (svJanela.hidden = true);
svTexto.oninput = svReinicia;
$('sve').onclick = () => {
  svReinicia();
  svTexto.value = exportaSave();
  svTexto.select();
  svAviso('Este é o código do seu personagem. Copie e guarde.');
};
$('svc').onclick = async () => {
  svReinicia();
  svTexto.value = exportaSave();
  svTexto.select();
  try {
    await navigator.clipboard.writeText(svTexto.value);
    svAviso('Código copiado.');
  } catch (_) {
    svAviso('Não copiou sozinho. O código está selecionado: aperte Ctrl+C.', true);
  }
};
$('svb').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([exportaSave()], { type: 'text/plain' }));
  a.download = `ferro-e-urze-nivel-${S.lvl}.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  svAviso('Arquivo baixado.');
};
$('svf').onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  svReinicia();
  if (f.size > 2e6) return svAviso('Esse arquivo é grande demais para ser um save.', true);
  svTexto.value = await f.text();
  svAviso('Arquivo aberto. Agora clique em Importar.');
};
$('svi').onclick = () => {
  if (!svNovo) {
    const novo = leSave(svTexto.value);
    if (!novo) return svAviso('Esse código não é um save válido.', true);
    svNovo = novo;
    $('svi').textContent = 'Confirmar troca';
    return svAviso(
      `Vai trocar seu nível ${S.lvl} (${S.res} resets) por um nível ${novo.lvl} (${novo.res} resets).`,
    );
  }
  try {
    localStorage.setItem(ANTES, exportaSave());
  } catch (_) {}
  aplicaSave(svNovo);
  svReinicia();
  svTexto.value = '';
  $('svu').hidden = !svTemAntes();
  svAviso(`Importado: nível ${S.lvl}, ${S.res} resets.`);
};
$('svu').onclick = () => {
  let antes = null;
  try {
    antes = leSave(localStorage.getItem(ANTES) || '');
  } catch (_) {}
  if (!antes) return svAviso('Não achei o personagem anterior.', true);
  try {
    localStorage.setItem(ANTES, exportaSave());
  } catch (_) {}
  aplicaSave(antes);
  svReinicia();
  svAviso(`Voltou ao personagem anterior: nível ${S.lvl}.`);
};
