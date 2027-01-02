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
/* mudanças da v1.6, em outra página para rodar ao mesmo tempo */
async function novos(p) {
  const r = await p.evaluate(() => {
    const g = __g,
      r = {};
    const roda = (k, n) => {
      for (let i = 0; i < n; i++)
        document
          .getElementById('c')
          .dispatchEvent(new WheelEvent('wheel', { deltaY: k * 100, cancelable: true }));
    };
    roda(-1, 20);
    const perto = zoom;
    roda(1, 3);
    const tres = zoom;
    roda(1, 10);
    r.zoom = perto == 0.55 && Math.abs(tres - zoom) < 1e-9 && zoom < 0.74;
    r.mapa =
      !document.querySelector('#mm, #bm, #bN') &&
      /^X \d+ +Y \d+$/.test(document.getElementById('xy').textContent);
    /* sempre o pior sorteio: nada pode falhar com a melhora em 100% */
    const rnd = Math.random,
      it = g.mk('arma', 0);
    Math.random = () => 0.999999;
    g.S.gem = { t: 99, r: 99, n: 99, s: 99 };
    g.S.gold = 1e6;
    g.S.inv = [];
    g.store(it);
    for (let i = 0; i < 11; i++) refine(it);
    for (let i = 0; i < 4; i++) sap(it);
    r.melhora = !MELHORA_100 || (it.l == 11 && it.o == 4 && mch(it) == 100);
    Math.random = rnd;
    g.S.inv = [];
    const loja = SHOP();
    r.maca = nm(loja[0].i) == 'Maçã' && nm(loja[1].i) == 'Poção de vida pequena';
    const v2 = limpaSave({
      v: 2,
      inv: [
        { s: 'poh', t: 0, q: 5, gx: 0, gy: 0 },
        { s: 'peito', t: 3, gx: 2, gy: 0 },
      ],
    });
    r.maca = r.maca && nm(v2.inv[0]) == 'Poção de vida pequena' && v2.inv[1].t == 3 && v2.v == 3;
    g.addPot('poh', 0, 1);
    g.S.hp = 10;
    g.P.pc = 0;
    pot('poh');
    r.maca = r.maca && g.P.hl.poh > 20 && !g.count('poh');
    const anda = () => {
      g.S.x = -1;
      g.S.z = 26;
      g.P.rt = 0;
      JOY.y = 1;
      for (let i = 0; i < 20; i++) g.step(0.05);
      soltaJoy();
      return g.S.z - 26;
    };
    g.S.eq.botas = g.mk('botas', 0, 4);
    g.upd();
    const lento = anda();
    g.S.eq.botas.l = 5;
    g.upd();
    const normal = anda();
    r.vel = lento > 1 && Math.abs(normal / lento - 1 / ANDA) < 0.1;
    r.velT = lento.toFixed(1) + ' e ' + normal.toFixed(1) + ' em 1 s';
    /* drops e prêmios */
    const ms = Array.from({ length: 4000 }, () => rndItem(20, false)),
      qs = Array.from({ length: 4000 }, () => rndItem(20, false, true));
    r.drop =
      ms.every((i) => i.l === 0) &&
      [0, 1, 2, 3, 4, 5, 6].every((l) => qs.some((i) => i.l == l)) &&
      qs.every((i) => i.l <= 6);
    /* missão do começo ao fim, abatendo de verdade */
    g.S.lvl = 1;
    g.S.ms = null;
    g.S.gold = 0;
    g.S.gem.t = 0;
    aceitaMissao(7);
    const travada = !g.S.ms;
    aceitaMissao(0);
    const ar = g.mobs.filter((m) => m.t == MOB[0] && !m.dead),
      sapo = g.mobs.find((m) => m.t == MOB[1]);
    kill(sapo);
    const errado = g.S.ms.n;
    recebeMissao();
    for (let i = 0; i < 10; i++) kill(ar[i]);
    const salvo = limpaSave(JSON.parse(JSON.stringify(g.S))).ms;
    g.S.inv = [];
    g.S.gold = g.S.gem.t = 0;
    recebeMissao();
    r.missao =
      travada &&
      errado === 0 &&
      salvo.n == 10 &&
      !g.S.ms &&
      g.S.gold == 200 &&
      g.S.gem.t == 1 &&
      g.S.inv.length == 1;
    r.msRuim = [{ i: 99, n: 1 }, { i: '__proto__' }, 5].every((ms) => limpaSave({ v: 3, ms }).ms === null);
    /* mapa maior: agressivos do meio para a borda, tudo alcançável a pé */
    const longe = (x, z) => Math.max(Math.abs(x), Math.abs(z));
    r.agr = SPOT.every(([t, x, z]) => !MOB[t].ag || longe(x, z) >= 50) && longe(...MAMUTE) >= 50;
    for (let i = 0; i < 8; i++) {
      g.invade();
      const d = g.mobs.filter((m) => m.t.gd);
      r.agr = r.agr && d.length == 7 && d.every((m) => longe(m.hx, m.hz) >= 50);
      d.forEach((m) => (m.gone = 1));
      g.step(0.01);
    }
    r.preso = [...SPOT, [8, ...MAMUTE]]
      .filter(([, x, z]) => blk(x, z) || !g.path(0, 6, x, z).length)
      .map(String);
    r.npc = NPC.filter((n) => !g.path(0, 6, n.x, n.z).length).map((n) => n.n);
    return r;
  });
  ok('câmera para na terceira rolada', r.zoom);
  ok('sem mapa, só coordenadas', r.mapa);
  ok('melhoria em 100%', r.melhora);
  ok('maçã antes da poção pequena, e save antigo mantém as poções', r.maca);
  ok('anda a 62,5% da velocidade até a bota +5', r.vel, r.velT);
  ok('monstro derruba só +0 e missão dá até +6', r.drop);
  ok('missão: aceita, conta, salva e paga', r.missao);
  ok('missão estragada no save é ignorada', r.msRuim);
  ok('agressivos e invasão só do meio do mapa para a borda', r.agr);
  ok(
    'todos os pontos de monstro e moradores são alcançáveis',
    !r.preso.length && !r.npc.length,
    [...r.preso, ...r.npc].join(' | '),
  );
  const at = await p.evaluate(() => {
    const g = __g,
      r = {};
    g.S.inv = [];
    g.S.atl = [null, null, null];
    g.addPot('poh', 1, 5);
    g.addPot('poh', 3, 5);
    g.addPot('tel', 0, 1);
    g.upd();
    r.padrao = JSON.stringify(g.S.atl) == '["poh1",null,"tel0"]';
    g.S.hp = 10;
    g.P.pc = g.P.dead = 0;
    usaAtalho(0);
    r.certo = qtdP('poh', 1) == 4 && qtdP('poh', 3) == 5;
    g.S.inv = g.S.inv.filter((i) => i.s != 'poh' || i.t == 3);
    r.reserva = atalho(0).t == 3;
    g.addPot('poh', 1, 5);
    r.reserva = r.reserva && atalho(0).t == 1;
    const s = (atl) => JSON.stringify(limpaSave({ v: 3, atl }).atl);
    r.save =
      s(['pom2', false, 'tel0']) == '["pom2",false,"tel0"]' &&
      s(['poh9', '<b>', {}]) == '[null,null,null]' &&
      s() == '[null,null,null]';
    g.open('mochila');
    return r;
  });
  ok('atalho: o primeiro de cada tipo entra sozinho e é usado o certo', at.padrao && at.certo);
  ok('atalho: usa reserva do mesmo tipo e volta ao escolhido', at.reserva);
  ok('atalho: fica no save e valor ruim é ignorado', at.save);
  const atl = () => p.evaluate(() => JSON.stringify(__g.S.atl));
  const id = await p.evaluate(() => __g.S.inv.find((i) => i.s == 'poh' && i.t == 3).id);
  const de = await p.locator(`#gr [data-i="${id}"]`).boundingBox(),
    para = await p.locator('#sk [data-sl="1"]').boundingBox();
  await p.mouse.move(de.x + 10, de.y + 10);
  await p.mouse.down();
  await p.mouse.move(para.x + 10, para.y - 40, { steps: 4 });
  await p.mouse.move(para.x + 20, para.y + 20, { steps: 4 });
  await p.mouse.up();
  await p.waitForTimeout(50);
  const a1 = await atl();
  await p.click('#sk [data-sl="0"]', { button: 'right' });
  await p.evaluate(() => {
    __g.addPot('poh', 0, 1);
    __g.upd();
  });
  const a2 = await atl();
  await p.click(`#gr [data-i="${id}"]`);
  if (process.env.ATALHO) await p.screenshot({ path: process.env.ATALHO });
  await p.click('[data-at="2"]');
  const a3 = await atl();
  await p.click('[data-at="2"]');
  const a4 = await atl();
  ok(
    'atalho: arrastar põe, botão direito tira e não volta sozinho',
    a1 == '["poh1","poh3","tel0"]' && a2 == '[false,"poh3","tel0"]',
    a1 + a2,
  );
  ok(
    'atalho: botões da mochila trocam e tiram',
    a3 == '[false,"tel0","poh3"]' && a4 == '[false,"tel0",false]',
    a3 + a4,
  );
  await p.evaluate(() => {
    localStorage.setItem('ferro-e-urze-antes', 'x');
    __g.S.lvl = 30;
    __g.S.res = 2;
    __g.S.bau[0].push(__g.mk('elmo', 1));
    __g.open('auto');
  });
  await p.click('[data-a="zero"]');
  const antes = await p.evaluate(() => __g.S.lvl);
  await p.click('[data-a="zero"]');
  ok(
    'zerar o jogo pede confirmação e apaga tudo',
    antes == 30 &&
      (await p.evaluate(() => {
        const s = JSON.parse(localStorage.getItem('ferro-e-urze'));
        return (
          s.lvl == 1 &&
          s.res == 0 &&
          s.gold == 300 &&
          !s.bau.flat().length &&
          !s.ms &&
          s.str == 28 &&
          Object.keys(s.eq).join() == 'arma' &&
          s.inv.some((i) => i.s == 'poh' && i.q == 20) &&
          __g.S.hp == __g.D.hp &&
          localStorage.getItem('ferro-e-urze-antes') === null
        );
      })),
  );
}
/* caverna (v1.8), em uma terceira página */
async function caverna(p) {
  const r = await p.evaluate(() => {
    const g = __g,
      r = {},
      S0 = () => g.S,
      anda = (s, f) => {
        for (let i = 0; i < s * 20 && !f?.(); i++) {
          g.tm += 0.05;
          g.step(0.05);
        }
      };
    g.fast = true;
    /* só o que está sendo testado age */
    for (const m of g.mobs) if (!m.t.cav) m.dead = 1e9;
    const todos = [...SPOTC.map((s) => [s[1], s[2]]), [VERME.x, VERME.z]];
    r.preso = todos
      .filter(([x, z]) => blk(x + CAVX, z) || !g.path(SAIDA.s[0] + CAVX, SAIDA.s[1], x + CAVX, z).length)
      .map(String);
    r.porta = g.path(0, 6, ...BOCA.p).length > 0 && !blk(...BOCA.s) && !blk(SAIDA.s[0] + CAVX, SAIDA.s[1]);
    r.fora = [
      [CAVX + 30, 0],
      [CAVX - 79, 0],
      [CAVX, 79],
    ].every(([x, z]) => blk(x, z));
    r.dados =
      SPOTC.every(([t, , z, l]) => {
        const s = trecho(z);
        return MOB[t].ag && MOB[t].cav && t == 11 + s && l >= [20, 26, 32][s] && l <= [25, 31, 38][s];
      }) && MOB[VERME.m].l == 40;
    /* nível baixo não entra */
    g.S.lvl = 19;
    [g.S.x, g.S.z] = BOCA.s;
    g.P.path = g.path(g.S.x, g.S.z, ...BOCA.p);
    anda(4);
    r.nivel = !naCav(g.S.x);
    g.S.lvl = 20;
    g.upd();
    [g.S.x, g.S.z] = BOCA.s;
    g.P.path = g.path(g.S.x, g.S.z, ...BOCA.p);
    anda(6, () => naCav(g.S.x));
    r.entra = naCav(g.S.x) && g.cx(g.S.x) == 80;
    draw(0.01);
    ui();
    r.luz = emCav && cvg.visible && document.getElementById('zone').textContent == 'Caverna: Sala 1';
    r.cena = g.mobs.every((m) => !!m.g.parent == naCav(m.hx));
    /* caminho até a vila sai pela porta */
    for (const m of g.mobs) m.dead = 1e9;
    g.P.path = g.path(g.S.x, g.S.z, 0, 6);
    anda(8, () => !naCav(g.S.x));
    draw(0.01);
    r.sai = !naCav(g.S.x) && !emCav && sc.fog.far == 82 && g.mobs.every((m) => !!m.g.parent != naCav(m.hx));
    /* automático fixo lá dentro: volta sozinho; depois do reset não tenta */
    const dentro = [CAVX - 2, -43];
    g.S.fx = [...dentro];
    g.S.au.fix = true;
    r.fx = JSON.stringify(limpaSave(JSON.parse(JSON.stringify(g.S))).fx) == JSON.stringify(dentro);
    [g.S.x, g.S.z] = BOCA.s;
    if (!g.P.auto) g.setAuto();
    anda(40, () => !g.P.trip);
    r.volta = hy(g.S.x - dentro[0], g.S.z - dentro[1]) < 4;
    g.S.lvl = 1;
    r.reset = !anchor();
    g.setAuto();
    g.S.au.fix = false;
    g.S.lvl = 40;
    /* chefe: some por 10 minutos no relógio, mesmo recarregando */
    const v = verme();
    v.dead = 0;
    revive(v);
    g.S.x = v.x + 3;
    g.S.z = v.z;
    drops.slice().forEach(rmDrop);
    kill(v);
    const it = drops.filter((d) => d.it).map((d) => d.it);
    r.drop =
      it.filter((i) => i.rel).length >= 1 &&
      it.filter((i) => mats(i.s)[i.t].n == 'Titânio').length >= 2 &&
      it.every((i) => !i.l) &&
      drops.filter((d) => d.gem == 'n').length >= 3;
    const falta = esperaVerme();
    g.step(0.05);
    const cb = limpaSave(JSON.parse(JSON.stringify(g.S))).cb;
    r.hora = falta > 595 && falta <= 600 && v.dead > 590 && cb == g.S.cb;
    r.cbRuim = limpaSave({ v: 3, cb: 1e15 }).cb <= Date.now() + 6e5 && limpaSave({ v: 3, cb: 'x' }).cb === 0;
    g.S.cb = Date.now() - 1;
    g.step(0.05);
    r.hora = r.hora && !v.dead;
    /* tremor: parado apanha, quem sai do círculo não */
    const bate = (foge) => {
      v.ag = false;
      v.hx = v.x = CAVX + 4;
      v.hz = v.z = 62;
      g.S.x = CAVX + 10;
      g.S.z = 62;
      g.P.dead = 0;
      calc();
      g.S.hp = g.D.hp;
      v.tr = 99;
      v.at = 99;
      zona(g.S.x, g.S.z, v);
      if (foge) g.S.z += 5;
      anda(TREMOR.aviso + 0.2);
      return g.S.hp / g.D.hp;
    };
    r.fuga = bate(true) > 0.95;
    r.parado = bate(false) < 0.25;
    r.zonas = !ZON.length;
    /* missão conta monstro de qualquer nível da sala */
    g.P.dead = 0;
    g.S.ms = null;
    aceitaMissao(9);
    for (const m of g.mobs.filter((m) => m.t.n == MOB[11].n).slice(0, 5)) kill(m);
    r.missao = g.S.ms.n == 5 && g.mobs.filter((m) => m.t.n == MOB[11].n).length == 9;
    g.S.ms = null;
    /* posição salva dentro da caverna continua valendo ao abrir */
    g.S.x = 2;
    g.S.z = 5;
    g.S.gold = 1e6;
    return r;
  });
  ok('caverna: salas, chefe e portas alcançáveis', r.porta && r.fora && !r.preso.length, r.preso.join(' | '));
  ok('caverna: tudo ataca primeiro e o nível sobe por sala', r.dados);
  ok('caverna: pede nível 20 e a porta leva para dentro', r.nivel && r.entra);
  ok('caverna: luz, nome da sala e só os bichos do lado certo', r.luz && r.cena);
  ok('caverna: o caminho para a vila sai pela porta', r.sai);
  ok('caverna: automático fixo volta para dentro, menos abaixo do nível', r.fx && r.volta && r.reset);
  ok('chefe da caverna: Titânio, relíquia e Chaos, tudo +0', r.drop);
  ok('chefe da caverna: volta em 10 minutos no relógio', r.hora && r.cbRuim);
  ok('tremor: tira 80% de quem fica e nada de quem sai', r.fuga && r.parado && r.zonas);
  ok('missão da caverna conta todos os níveis', r.missao);
  await p.evaluate(() => {
    __g.fast = false;
    for (const m of __g.mobs) m.dead = 1e9;
    __g.open('missao');
  });
  const cabe = () =>
    p.evaluate(() => {
      const e = document.getElementById('pn');
      return (
        e.getBoundingClientRect().bottom <= document.getElementById('hud').getBoundingClientRect().top + 1 &&
        e.scrollHeight <= e.clientHeight + 1
      );
    });
  const c0 = await cabe();
  await p.click('[data-ma="1"]');
  if (process.env.BENTO) await p.screenshot({ path: process.env.BENTO });
  const c1 = (await cabe()) && (await p.locator('#pn [data-ms]').count()) == 4;
  await p.click('#pn [data-ms="12"]');
  ok(
    'Bento: abas Floresta e Caverna cabem e aceitam',
    c0 && c1 && (await p.evaluate(() => __g.S.ms.i == 12)),
  );
  await p.evaluate(() => __g.open('viajar'));
  if (process.env.MOVER) await p.screenshot({ path: process.env.MOVER });
  const c2 = await cabe();
  await p.click('[data-w="-2"]');
  ok(
    'Mover leva até a porta da caverna',
    c2 && (await p.evaluate(() => __g.cx(__g.S.x) == 98 && !naCav(__g.S.x))),
  );
}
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
  const erros = [];
  const abre = async () => {
    const p = await (await nav.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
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
    await p.goto('http://jogo/', { waitUntil: 'commit' });
    await p.waitForFunction(() => window.__g && !document.getElementById('load'), null, { timeout: 90000 });
    await p.evaluate(() => {
      __g.setQ(0);
      __g.ren.render = () => {};
    });
    return p;
  };
  const [p, p2, p3] = await Promise.all([abre(), abre(), abre()]);
  const outra = Promise.all([novos(p2), caverna(p3)]);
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
    aba2 = 2;
    ssel = 1;
    buy(1);
    const vende = [SHOP(), ...ABAS.map((_, n) => LOJA2(n))].flat();
    r.loja =
      g.S.inv.length == 1 &&
      nm(g.S.inv[0]) == 'Peitoral de Couro' &&
      g.S.gold == 1e6 - TIER[1].pc &&
      vende.length == 34 &&
      vende.every((x) => x.i && (isP(x.i) || (x.i.t <= 1 && reqS(x.i) <= reqS({ s: 'peito', t: 1, l: 0 }))));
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
    g.S.cav = false;
    const cv1 = MISSOES.findIndex((q) => q.cav);
    g.S.ms = null;
    g.S.lvl = 14;
    aceitaMissao(cv1);
    r.cv = !g.S.ms;
    g.S.lvl = 15;
    aceitaMissao(cv1);
    for (let k = 0; k < MISSOES[cv1].q; k++) contaMissao({ t: MOB[MISSOES[cv1].m] });
    recebeMissao();
    aceitaMissao(cv1);
    r.cv = r.cv && g.S.cav && !g.S.ms;
    const anda = () => {
      g.S.x = -1;
      g.S.z = 26;
      JOY.y = 1;
      for (let i = 0; i < 20; i++) g.step(0.05);
      soltaJoy();
      return g.S.z - 26;
    };
    g.S.eq.botas = g.mk('botas', 0, 5);
    g.upd();
    const ape = anda();
    montar();
    const acavalo = anda();
    r.cavalo = r.cv && acavalo > ape * 1.4 && limpaSave(g.S).cav;
    montar();
    draw(0.01);
    r.maos = H.sw.parent == H.fr && H.sh.parent == H.fl;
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
  ok('cavalo: missão do nível 15, uma vez só, anda mais rápido e fica no save', n.cavalo);
  ok('armas nas costas na vila e nas mãos fora dela', n.maos && n.costas);
  await p.hover('#gr .it');
  const dicaT = await p.textContent('#tip');
  ok(
    'dica ao passar o mouse, com valor de venda',
    /Elmo de Bronze.*Vende por 120 moedas/.test(dicaT) && (await p.isVisible('#tip')),
  );
  await p.evaluate(() => __g.open('mochila'));
  ok('analógico anda', t.joy);
  /* painéis parados: nada muda de tamanho ou de lugar ao escolher itens e refinar */
  const menus = await p.evaluate(() => {
    const g = __g,
      r = { um: true, par: [] };
    g.S.inv = [];
    g.S.gold = 1e6;
    g.S.gem = { t: 99, r: 99, n: 99, s: 99 };
    for (let n = 0; n < 64; n++) r.um = r.um && !!g.store(g.mk(n % 2 ? 'arma' : 'peito', n % 4, 0));
    r.um = r.um && !g.store(g.mk('anel', 0)) && limpaSave(JSON.parse(JSON.stringify(g.S))).inv.length == 64;
    Object.assign(g.S.inv[1], { l: 8, luck: true, o: 3, rel: Object.keys(RELS)[0] });
    g.S.inv[3].l = 4;
    for (const t of ['mochila', 'forja', 'loja', 'tudo', 'bau']) {
      if (pan != t) g.open(t);
      const med = () => {
        const b = document.querySelector('.bts button')?.getBoundingClientRect(),
          f = document.querySelector('.inf'),
          u = f.lastElementChild;
        if (u.offsetTop + u.offsetHeight > f.offsetTop + f.clientHeight) r.par.push(t + ' corta o texto');
        return [
          document.getElementById('pi').style.transform,
          document.getElementById('pn').offsetHeight,
          document.getElementById('pi').offsetHeight,
          ...(b ? [b.left, b.top] : []),
        ]
          .map((x) => (x.toFixed ? x.toFixed(1) : x))
          .join();
      };
      const base = med();
      for (const i of g.S.inv.slice(0, 4)) {
        t == 'forja' ? (fsel = i.id) : (sel = i.id);
        show();
        if (!med().startsWith(base)) r.par.push(t + ' ' + base + ' → ' + med());
      }
      if (t == 'forja') {
        fsel = g.S.inv[0].id;
        show();
        const a = med();
        for (let n = 0; n < 11; n++) {
          document.querySelector('[data-a="fref"]').click();
          if (med() != a) r.par.push('refino ' + n);
        }
        if (g.S.inv[0].l != 11) r.par.push('não refinou: ' + g.S.inv[0].l);
      }
    }
    return r;
  });
  ok('todo item ocupa 1 espaço: cabem 64', menus.um);
  ok('painéis não mudam de tamanho e os botões ficam parados', !menus.par.length, menus.par.join(' | '));
  const dois = await p.evaluate(() => {
    const g = __g,
      r = {},
      toca = (i) => {
        for (let n = 0; n < 2; n++) {
          const b = document.querySelector(`#pn [data-i="${i.id}"]`);
          b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }));
          pdn = false;
          dg = null;
          b.click();
        }
      };
    g.S.inv = [g.mk('elmo', 0), g.mk('arma', 0), g.mk('anel', 0)];
    g.S.inv.forEach((i, n) => ((i.gx = n), (i.gy = 0)));
    g.S.eq = {};
    g.S.bau = [[], [], []];
    bpg = 0;
    const [e, a, n] = g.S.inv;
    g.open('mochila');
    toca(e);
    r.equipa = g.S.eq.elmo == e;
    toca(e);
    r.tira = !g.S.eq.elmo && g.S.inv.includes(e);
    g.open('loja');
    const o = g.S.gold;
    toca(a);
    r.vende = !g.S.inv.includes(a) && g.S.gold > o;
    g.open('bau');
    toca(n);
    r.guarda = g.S.bau[0][0] == n;
    g.open('bau');
    g.S.tq = true;
    aplicaToque();
    document.getElementById('bV2').click();
    r.mochila = pan == 'mochila';
    document.getElementById('bC2').click();
    r.ficha = pan == 'ficha' && document.getElementById('pn').textContent.includes('Nível ' + g.S.lvl);
    g.open('ficha');
    g.S.tq = false;
    aplicaToque();
    return r;
  });
  ok(
    'dois toques: equipa, tira, vende e guarda',
    dois.equipa && dois.tira && dois.vende && dois.guarda,
    JSON.stringify(dois),
  );
  ok('mochila e ficha com botão próprio no celular, ficha com nível', dois.mochila && dois.ficha);
  ok('lojas só vendem até o Couro, sem joia nem cavalo, a preço normal', t.loja);
  if (await p.evaluate(() => BOTOES_NIVEL)) {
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
  await outra;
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
