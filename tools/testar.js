// Teste automático do jogo. Uma vez: npm i --no-save playwright three@0.128.0 && npx playwright install chromium
// Uso: node tools/testar.js   (CHROME=/caminho/do/chrome usa um navegador já instalado)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const raiz = path.join(__dirname, '..');
const three = path.dirname(require.resolve('three/package.json'));
let falhas = 0;
const ok = (nome, passou, extra = '') => {
  if (!passou) falhas++;
  console.log(passou ? 'ok    ' : 'FALHOU', nome, extra);
};
(async () => {
  const nav = await chromium.launch({
    executablePath: process.env.CHROME,
    args: [
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
    ],
  });
  const p = await (await nav.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  const erros = [];
  p.on('pageerror', (e) => erros.push(e.message));
  await p.route('**/*', (r) => {
    const u = new URL(r.request().url());
    if (u.protocol == 'blob:') return r.continue();
    if (u.pathname.endsWith('three.min.js'))
      return r.fulfill({ path: path.join(three, 'build/three.min.js') });
    const ex = u.pathname.match(/examples\/js\/.*/);
    if (ex) return r.fulfill({ path: path.join(three, ex[0]) });
    if (u.host != 'jogo') return r.abort();
    const f = path.join(raiz, u.pathname == '/' ? 'index.html' : u.pathname);
    return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404, body: '' });
  });
  await p.goto('http://jogo/');
  await p.waitForFunction(() => window.__g && !document.getElementById('load'), null, { timeout: 90000 });
  await p.evaluate(() => {
    __g.setQ(0);
    __g.ren.render = () => {};
  });
  const r = await p.evaluate(() => {
    const g = __g,
      r = {};
    g.fast = true;
    const roda = (s) => {
      for (let i = 0; i < s * 20; i++) {
        g.tm += 0.05;
        g.step(0.05);
      }
    };
    r.paineis = Object.keys(VP).filter((k) => {
      g.open(k);
      const a = document.getElementById('pn').getBoundingClientRect(),
        h = document.getElementById('hud').getBoundingClientRect();
      const cabe = a.height > 50 && a.bottom <= h.top + 1;
      g.open(k);
      return !cabe;
    });
    r.pontes = [
      [0, 30],
      [0, -30],
      [30, -2],
      [-30, 2],
    ].every(([x, z]) => g.path(0, 6, x, z).length > 0);
    g.S.x = 0;
    g.S.z = 24;
    g.setAuto();
    roda(300);
    r.auto = g.S.kills;
    r.ligado = g.P.auto;
    g.setAuto();
    g.invade();
    r.dragoes = g.mobs.filter((m) => m.t.gd).length;
    g.S.bau[1].push(g.mk('elmo', 1, 3));
    g.S.bau[1][0].gx = 2;
    g.S.bau[1][0].gy = 2;
    g.upd();
    const cod = exportaSave(),
      lvl = g.S.lvl,
      ouro = g.S.gold,
      itens = JSON.stringify([g.S.inv.length, g.S.bau.map((b) => b.length), Object.keys(g.S.eq)]);
    g.S.lvl = 1;
    g.S.gold = 0;
    g.S.bau = [[], [], []];
    const novo = leSave(cod);
    aplicaSave(novo);
    r.save =
      g.S.lvl == lvl &&
      g.S.gold == ouro &&
      JSON.stringify([g.S.inv.length, g.S.bau.map((b) => b.length), Object.keys(g.S.eq)]) == itens;
    r.recusa = [leSave('lixo'), leSave('FERRO1.@@'), leSave('')].every((x) => x === null);
    const mau = limpaSave({
      v: 1,
      lvl: 999,
      gold: 'x',
      inv: [
        { s: 'arma', t: 0, l: 99, id: '"><img src=x onerror=alert(1)>', gx: 99, gy: -5, rel: '<b>' },
        { s: 'constructor' },
        null,
      ],
      eq: { peito: { s: 'arma', t: 1 } },
    });
    r.limpa =
      mau.lvl == 50 &&
      mau.gold === 0 &&
      mau.inv.length == 1 &&
      mau.inv[0].l == 11 &&
      typeof mau.inv[0].id == 'number' &&
      mau.inv[0].rel === null &&
      !mau.eq.peito;
    g.fast = false;
    return r;
  });
  ok('painéis cabem na tela', !r.paineis.length, r.paineis.join(', '));
  ok('caminho pelas 4 pontes', r.pontes);
  ok('automático caça e continua ligado', r.auto > 10 && r.ligado, `${r.auto} abates em 5 min`);
  ok('invasão com 7 animais dourados', r.dragoes == 7);
  ok('exportar e importar', r.save);
  ok('código inválido é recusado', r.recusa);
  ok('save estragado é limpo', r.limpa);
  await p.keyboard.press('x');
  await p.click('[data-sv]');
  await p.click('#sve');
  const cod = await p.inputValue('#svt');
  await p.fill('#svt', cod);
  await p.click('#svi');
  await p.click('#svi');
  ok('importar pela janela', (await p.textContent('#sva')).startsWith('Importado'));
  await p.click('#svu');
  ok('voltar ao anterior', (await p.textContent('#sva')).startsWith('Voltou'));
  if (process.env.FOTO) await p.screenshot({ path: process.env.FOTO });
  const t = await p.evaluate(() => {
    const g = __g,
      r = {};
    svJanela.hidden = true;
    g.S.tq = true;
    aplicaToque();
    g.S.x = -1;
    g.S.z = 18;
    g.P.dead = 0;
    const z = g.S.z;
    JOY.y = 1;
    for (let i = 0; i < 20; i++) g.step(0.05);
    soltaJoy();
    r.joy = g.S.z > z + 1;
    g.S.x = 2;
    g.S.z = 8;
    g.S.gold = 1e6;
    g.S.inv = [];
    g.open('tudo');
    aba2 = 7;
    ssel = 3;
    const n = g.S.gem.n;
    buy(1);
    aba2 = 0;
    ssel = 7;
    buy(1);
    r.loja =
      g.S.gem.n == n + 1 &&
      g.S.inv.length == 1 &&
      g.S.inv[0].t == 3 &&
      g.S.gold == 1e6 - preco(12000) - preco(40000);
    g.open('tudo');
    g.S.tq = false;
    aplicaToque();
    return r;
  });
  const n = await p.evaluate(() => {
    const g = __g,
      r = {};
    const velho = limpaSave({
      v: 1,
      inv: [
        { s: 'peito', t: 3, l: 5, gx: 0, gy: 0 },
        { s: 'arma', t: 3, gx: 4, gy: 0 },
      ],
      eq: { elmo: { s: 'elmo', t: 0 } },
      bau: [[{ s: 'botas', t: 1, gx: 0, gy: 0 }]],
    });
    const de = (o) => [o.inv[0].t, o.inv[1].t, o.eq.elmo.t, o.bau[0][0].t].join();
    r.migra = de(velho) == '4,3,1,2' && de(limpaSave(JSON.parse(JSON.stringify(velho)))) == '4,3,1,2';
    g.S.x = 0;
    g.S.z = 8;
    g.S.gold = 6000;
    g.S.cav = false;
    g.open('loja');
    ssel = SHOP().findIndex((x) => x.m);
    buy(1);
    buy(1);
    g.open('loja');
    const anda = () => {
      g.S.x = -1;
      g.S.z = 26;
      JOY.y = 1;
      for (let i = 0; i < 20; i++) g.step(0.05);
      soltaJoy();
      return g.S.z - 26;
    };
    const ape = anda();
    montar();
    const acavalo = anda();
    r.cavalo = g.S.cav && g.S.gold == 6000 - preco(CAVALO.c) && acavalo > ape * 1.4 && limpaSave(g.S).cav;
    montar();
    draw(0.01);
    r.maos = H.sw.parent == H.ar && H.sh.parent == H.al;
    g.S.x = 0;
    g.S.z = 8;
    draw(0.01);
    r.costas = H.sw.parent == H.b && H.sh.parent == H.b;
    g.S.inv = [];
    g.store(g.mk('elmo', 2));
    g.open('mochila');
    return r;
  });
  ok('save antigo mantém a força das armaduras', n.migra);
  ok('cavalo: compra única, anda mais rápido e fica no save', n.cavalo);
  ok('armas nas costas na vila e nas mãos fora dela', n.maos && n.costas);
  await p.hover('#gr .it');
  const dicaT = await p.textContent('#tip');
  ok(
    'dica ao passar o mouse, com valor de venda',
    /Elmo de Bronze.*Vende por 120 moedas/.test(dicaT) && (await p.isVisible('#tip')),
  );
  await p.evaluate(() => __g.open('mochila'));
  ok('analógico anda', t.joy);
  ok('loja da Nina vende item e joia', t.loja);
  if (await p.evaluate(() => TUDO_A_1)) {
    await p.evaluate(() => {
      __g.S.lvl = 29;
      __g.S.pts = 0;
      __g.open('ficha');
    });
    await p.click('[data-lv="1"]');
    await p.click('[data-lv="10"]');
    const s = await p.evaluate(() => [__g.S.lvl, __g.S.pts].join());
    if (process.env.FICHA) await p.screenshot({ path: process.env.FICHA });
    await p.click('[data-lv="10"]');
    await p.click('[data-s="str"][data-n="10"]');
    ok(
      'botão de teste sobe nível e dá os pontos',
      s == '40,65' &&
        (await p.evaluate(
          () => __g.S.lvl == 50 && __g.S.pts == 115 && document.querySelector('[data-lv]').disabled,
        )),
    );
    await p.evaluate(() => __g.open('ficha'));
  }
  await p.setViewportSize({ width: 800, height: 400 });
  ok(
    'menu lateral não entra na barra',
    await p.evaluate(() => {
      const h = document.getElementById('hud').getBoundingClientRect().top;
      return [...document.querySelectorAll('#menu button')].every(
        (b) => b.getBoundingClientRect().bottom <= h,
      );
    }),
  );
  ok('sem erros na página', !erros.length, erros.join(' | '));
  await nav.close();
  process.exit(falhas ? 1 : 0);
})();
