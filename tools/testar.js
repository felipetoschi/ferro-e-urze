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
    /* sempre o pior sorteio: nada falha com a melhora em 100%; sem ela, cai ou quebra como prometido */
    const rnd = Math.random,
      it = g.mk('arma', 0);
    Math.random = () => 0.999999;
    g.S.gem = { t: 99, r: 99, n: 99, s: 99 };
    g.S.gold = 1e6;
    g.S.inv = [];
    g.store(it);
    MELHORA_100 = true;
    for (let i = 0; i < 11; i++) refine(it);
    for (let i = 0; i < 4; i++) sap(it);
    r.melhora = it.l == 11 && it.o == 4 && mch(it) == 100;
    MELHORA_100 = false;
    const cai = [5, 6, 7, 8].map((l) => {
      it.l = l;
      refine(it);
      return it.l;
    });
    it.l = 9;
    g.S.ped = 0;
    refine(it);
    r.melhora = r.melhora && cai.join() == '6,5,5,6' && !g.S.inv.includes(it) && g.S.ped > 9;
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
      ms.every((i) => i.l <= 6) &&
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
  ok('refino: 100% no teste; no normal cai, e quebra com sobra', r.melhora);
  ok('maçã antes da poção pequena, e save antigo mantém as poções', r.maca);
  ok('anda a 62,5% da velocidade até a bota +5', r.vel, r.velT);
  ok('monstro e missão dão até +6', r.drop);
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
          s.gold == 0 &&
          s.inv.length == 1 &&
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
      SPOTC.every(([t, x, z, l]) => {
        const s = trecho(z, x);
        return (
          MOB[t].ag &&
          MOB[t].cav &&
          (s == 4 ? t == 17 || t == 18 : t == 11 + s) &&
          l >= [20, 26, 32, 0, 41][s] &&
          l <= [25, 31, 38, 0, 48][s]
        );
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
    r.cena = g.mobs.every((m) => !!m.g.parent == (lado(m.hx) == 1));
    /* caminho até a vila sai pela porta */
    for (const m of g.mobs) m.dead = 1e9;
    g.P.path = g.path(g.S.x, g.S.z, 0, 6);
    anda(8, () => !naCav(g.S.x));
    draw(0.01);
    r.sai = !naCav(g.S.x) && !emCav && sc.fog.far == 82 && g.mobs.every((m) => !!m.g.parent == !lado(m.hx));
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
    /* serra: todo monstro alcançável, porta com nível, luz própria e volta pela porta */
    {
      const todos = [...SPOTS.map((s) => [s[1], s[2]]), [ALCE.x, ALCE.z]];
      r.serra = {
        preso: todos
          .filter(([x, z]) => blk(x + SERX, z) || !g.path(DESCE.s[0] + SERX, DESCE.s[1], x + SERX, z).length)
          .map(String),
        fora: [
          [SERX + 70, 0],
          [SERX - 70, 0],
          [SERX, -78],
          [SERX - 40, 22],
        ].every(([x, z]) => blk(x, z)),
        ordem: SPOTS.every(
          ([t, , z, l]) =>
            MOB[t].ser && l >= [45, 38, 28, 20][trechoSer(z)] && l <= [50, 44, 37, 27][trechoSer(z)],
        ),
        chega: g.path(0, 6, ...PASSO.p).length > 0 && !blk(...PASSO.s),
      };
      const s = r.serra;
      for (const m of g.mobs) m.dead = 1e9;
      g.S.lvl = 19;
      const vai = (a, b, seg, f) => {
        g.P.path = g.path(g.S.x, g.S.z, a, b);
        anda(seg, f);
      };
      g.P.dead = 0;
      g.S.hp = g.D.hp;
      [g.S.x, g.S.z] = PASSO.s;
      vai(...PASSO.p, 4);
      s.nivel = !naSer(g.S.x);
      g.S.lvl = 20;
      [g.S.x, g.S.z] = PASSO.s;
      vai(SERX, 50, 6, () => naSer(g.S.x));
      draw(0.01);
      ui();
      s.entra =
        naSer(g.S.x) &&
        seg_() &&
        document.getElementById('zone').textContent == 'Serra: Sopé' &&
        g.cx(g.S.x) == 80;
      function seg_() {
        return seg.visible && neve.visible && !cvg.visible && onde3 == 2;
      }
      s.cena = g.mobs.every((m) => !!m.g.parent == naSer(m.hx));
      vai(0, 6, 8, () => !naSer(g.S.x));
      draw(0.01);
      s.sai = !naSer(g.S.x) && !seg.visible && !neve.visible && sc.fog.far == 82;
      /* posição salva na serra continua valendo */
      const fx = g.S.fx;
      g.S.fx = [SERX + 5, 40];
      s.fx = limpaSave(JSON.parse(JSON.stringify(g.S))).fx?.[0] == SERX + 5;
      g.S.fx = fx;
      /* o chefe volta em minutos e garante o bom */
      const a = g.mobs.find((m) => m.t.ser && m.t.boss);
      a.dead = 0;
      revive(a);
      drops.slice().forEach(rmDrop);
      kill(a);
      s.chefe =
        a.dead == ALCE.min * 60 &&
        drops.some((d) => d.it?.rel) &&
        drops.filter((d) => d.gem == 'n').length >= 3;
      drops.slice().forEach(rmDrop);
      g.S.lvl = 40;
      calc();
      g.S.hp = g.D.hp;
    }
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
      v.hp = v.max;
      v.tr = 0;
      v.at = 99;
      v.ag = true;
      v.ec = 99;
      tremor(v, 0);
      if (foge) g.S.z += 5;
      anda(TREMOR.aviso + 0.2);
      return g.S.hp / g.D.hp;
    };
    r.fuga = bate(true) > 0.95;
    r.parado = bate(false) < 0.25;
    r.zonas = !ZON.length;
    /* golpes especiais: cada um acerta quem fica, com o seu efeito, e erra quem rola na hora */
    r.golpes = [];
    g.S.x = -34;
    g.S.z = 60;
    for (const nome in ESP) {
      const e = ESP[nome],
        m = g.mobs.find((m) => [].concat(m.t.es).includes(nome)),
        luta = (rola) => {
          ZON.length = 0;
          limpaEfeitos();
          m.dead = 0;
          revive(m);
          const dist = (e.de + e.ate) / 2;
          Object.assign(m, {
            hx: g.S.x,
            hz: g.S.z,
            x: g.S.x + (rola ? 0 : 0) + dist,
            z: g.S.z,
            ag: true,
            agA: true,
          });
          Object.assign(m, { ec: 0, at: 99, tr: 99 });
          const es = m.t.es;
          m.t.es = nome;
          g.S.hp = 1e6;
          g.S.ag = g.D.ag;
          g.P.rol = 0;
          const x0 = g.S.x,
            z0 = g.S.z;
          let n = 0;
          const px = m.x,
            pz = m.z;
          for (let i = 0; i < 60; i++) {
            m.at = 99;
            especial(m, 0.05, hy(g.S.x - m.x, g.S.z - m.z));
            if (ZON.length) n = 1;
            if (rola && ZON[0] && ZON[0].av - ZON[0].t < 0.2) rolar(0, 1);
            if (g.P.act) (g.P.act.t += 0.05) > g.P.act.d && (g.P.act = null);
            zonas(0.05);
            m.ec = 99;
          }
          const o = {
            n,
            perde: g.S.hp < 1e6,
            ef: ['ven', 'len', 'fra', 'ton'].filter((k) => g.P[k] > 0).join(),
            anda: hy(m.x - px, m.z - pz) > 1,
          };
          [g.S.x, g.S.z] = [x0, z0];
          m.t.es = es;
          m.ag = false;
          revive(m);
          g.P.act = null;
          limpaEfeitos();
          return o;
        };
      const a = luta(false),
        b = luta(true),
        ef = ['ven', 'len', 'fra', 'ton'].filter((k) => e[k]).join();
      if (!a.n || a.perde != e.m > 0 || a.ef != ef || a.anda != ['pulo', 'avanco'].includes(e.k))
        r.golpes.push(nome + ' ' + JSON.stringify(a));
      if (b.perde) r.golpes.push(nome + ' acertou quem rolou');
    }
    /* efeitos: veneno não mata, teia deixa lento, derrubado não anda, e a esquiva anda e gasta vigor */
    g.S.hp = 2;
    aplica({ ven: 4, len: 1 });
    r.efeito = Math.abs(veloc() / (D.spd * (D.run ? 1 : ANDA)) - LENTO) < 0.01;
    for (let i = 0; i < 40; i++) efeitos(0.1);
    r.efeito = r.efeito && g.S.hp == 1 && !(g.P.len > 0);
    g.S.hp = g.D.hp;
    g.S.ag = g.D.ag;
    const ax = g.S.x;
    rolar(1, 0);
    const gasto = g.D.ag - g.S.ag;
    for (let i = 0; i < 12; i++) g.step(0.05);
    r.efeito = r.efeito && gasto == ROLA.ag && g.S.x - ax > ROLA.dist * 0.7 && !rolar(1, 0);
    /* estilos de arma: alcance, velocidade, golpe em mais de um, e únicos */
    {
      const eqA = { ...g.S.eq },
        L = [0, 1, 2, 3].map((w) => {
          g.S.eq = { arma: mk('arma', 3, 0, { w }) };
          calc();
          return [D.max, D.as, D.crit, D.alc];
        }),
        alvo = g.mobs.filter((m) => !m.t.boss && !m.t.cav).slice(0, 3),
        pega = (w) => {
          g.S.eq = { arma: mk('arma', 3, 0, { w }) };
          calc();
          D.acc = 1e9;
          alvo.forEach((m, k) => {
            m.dead = 0;
            revive(m);
            Object.assign(m, {
              x: g.S.x + 1.8 + (k == 1 ? 1.6 : 0),
              z: g.S.z + (k == 2 ? 1 : 0),
              hp: 1e6,
              max: 1e6,
            });
          });
          for (let i = 0; i < 20; i++) golpeia(alvo[0]);
          const r = alvo
            .map((m) => m.hp < 1e6)
            .map(Number)
            .join('');
          alvo.forEach((m) => (m.dead = 1e9));
          return r;
        };
      r.estT = [pega(0), pega(1), pega(2), pega(3)].join();
      r.estilo =
        L[1][0] > L[0][0] &&
        L[1][1] < L[0][1] &&
        L[2][3] > 1 &&
        L[3][1] > L[0][1] &&
        L[3][2] > L[0][2] &&
        r.estT == '100,111,110,100';
      const u = Object.keys(UNICO).map(fazUnico);
      g.S.eq = { arma: u[0], peito: u[1], anel1: u[2] };
      calc();
      r.unico = D.presa && D.casca < 1 && D.exp >= 1.15 && u.every((i) => nm(i).startsWith(UNICO[i.u].n));
      const v = limpaSave(JSON.parse(JSON.stringify({ v: 3, inv: u, eq: {} }))).inv,
        mau = limpaSave({
          v: 3,
          inv: [
            { s: 'elmo', t: 1, u: 'presa' },
            { s: 'arma', t: 1, w: 77 },
            { s: 'arma', t: 1, u: '__proto__' },
          ],
        }).inv;
      r.unico =
        r.unico &&
        v.every((i, k) => i.u == u[k].u && i.t == u[k].t && i.w == u[k].w) &&
        !mau[0].u &&
        mau[1].w == 3 &&
        !mau[2].u;
      const d0 = drop,
        cai = {};
      drop = (x, z, d) => d.it?.u && (cai[d.it.u] = (cai[d.it.u] || 0) + 1);
      for (const k in UNICO)
        for (let i = 0; i < 400; i++) kill({ t: { ...MOB[UNICO[k].m], cav: 0 }, x: 0, z: 30 });
      drop = d0;
      r.unico = r.unico && Object.keys(UNICO).every((k) => Math.abs(cai[k] / 400 - UNICO[k].p) < 0.08);
      g.S.eq = eqA;
      /* desmanchar, juntar, trocar bônus e página a mais do baú */
      g.S.inv = [];
      g.S.ped = 0;
      const a = mk('elmo', 2),
        b = mk('elmo', 2, 0, { rel: 'vel' });
      store(a);
      store(b);
      desmancha(g.S.inv.filter(comum));
      r.pedaco = g.S.inv.length == 1 && g.S.ped == pedacos(a) && pedacos(b) > pedacos(a);
      g.S.ped = JUNTA.t;
      g.S.gem.t = 0;
      juntaPedacos('t');
      juntaPedacos('t');
      r.pedaco = r.pedaco && g.S.gem.t == 1 && g.S.ped == 0;
      g.S.gold = trocaC(b).g;
      g.S.gem.r = 1;
      trocaRel(b);
      r.pedaco = r.pedaco && b.rel != 'vel' && RELS[b.rel] && !g.S.gold && !g.S.gem.r;
      g.S.gold = BAUMAIS[0];
      g.open('bau');
      document.querySelector('[data-a="bpg"]')?.click();
      r.pedaco =
        r.pedaco &&
        g.S.bau.length == 4 &&
        !g.S.gold &&
        limpaSave(JSON.parse(JSON.stringify(g.S))).bau.length == 4;
      r.pedaco = r.pedaco && limpaSave({ v: 3, bau: Array(99).fill([]) }).bau.length == 5;
      if (pan) g.open(pan);
      g.S.bau = [[], [], []];
      bpg = 0;
      calc();
    }
    /* animal Alfa: mais vida, tamanho, prêmio garantido; e some ao renascer comum */
    {
      const m = g.mobs.find((m) => m.t.n == 'Javali'),
        ch = [0, 0];
      for (let i = 0; i < 6000; i++) {
        ALFA.p = ALFA.p0;
        m.alfa = false;
        revive(m);
        ch[+!!m.alfa]++;
      }
      ALFA.p = 1;
      revive(m);
      const d0 = drop,
        L = [];
      const b = g.mobs.find((m) => m.t.boss && !m.t.cav);
      revive(b);
      r.alfa =
        m.alfa &&
        m.max == mhp(m.t) * ALFA.vida &&
        !!m.halo &&
        tamanho(m) > m.t.s &&
        nomeMob(m) == 'Javali Alfa' &&
        !b.alfa;
      drop = (x, z, d) => L.push(d);
      kill(m);
      drop = d0;
      r.alfa = r.alfa && L.some((d) => d.it && !isP(d.it)) && L.some((d) => d.gem) && L.some((d) => d.gold);
      ALFA.p = 0;
      revive(m);
      r.alfa = r.alfa && !m.alfa && !m.halo && m.max == mhp(m.t) && Math.abs(ch[1] / 6000 - ALFA.p0) < 0.01;
      m.dead = b.dead = 1e9;
    }
    /* veios: alcançáveis, quebram parado ao lado, dão pedaços e voltam em minutos */
    {
      const x0 = g.S.x,
        z0 = g.S.z;
      r.veioT = VEIOS.map((v, i) => [v, i])
        .filter(([v]) => {
          for (let a = 0; a < 6.28; a += 0.3)
            for (const q of [1.4, 1.9, 2.4]) {
              const x = v.x + Math.cos(a) * q,
                z = v.z + Math.sin(a) * q;
              if (!blk(x, z) && g.path(SAIDA.s[0] + CAVX, SAIDA.s[1], x, z).length) {
                v.t = [x, z];
                return false;
              }
            }
          return true;
        })
        .map(([, i]) => i)
        .join();
      g.S.ped = 0;
      g.S.ve = [];
      g.S.ms = { i: MISSOES.findIndex((q) => q.tipo == 'veio'), n: 0 };
      [g.S.x, g.S.z] = VEIOS[9].t;
      /* o teste do chefe pode ter derrubado o jogador */
      g.P.dead = 0;
      g.S.hp = g.D.hp;
      for (const m of g.mobs) m.dead = 1e9;
      while (ZON.length) tiraZona(0);
      limpaEfeitos();
      clr();
      g.P.act = null;
      anda(MINA.seg - 0.5);
      const cedo = g.S.ped;
      anda(1);
      const n = g.S.ped;
      anda(4);
      r.veioN = [
        g.S.ms.n,
        cedo,
        n,
        g.S.ped,
        VEIOS[9].p.visible,
        VEIOS[8].p.visible,
        g.P.dead,
        S.x,
        S.z,
      ].join();
      r.veio =
        !r.veioT &&
        VEIOS.length == VEIO.length &&
        g.S.ms.n == 1 &&
        !cedo &&
        n >= 7 &&
        g.S.ped == n &&
        !VEIOS[9].p.visible &&
        VEIOS[8].p.visible;
      const ve = limpaSave(JSON.parse(JSON.stringify(g.S))).ve;
      r.veio =
        r.veio &&
        ve[9] > Date.now() &&
        limpaSave({ v: 3, ve: [1e15, 'x'] }).ve[0] <= Date.now() + MINA.min * 6e4;
      g.S.ve[9] = Date.now() - 1;
      anda(1.2);
      r.veio = r.veio && VEIOS[9].p.visible;
      g.S.ve = [];
      [g.S.x, g.S.z] = [x0, z0];
    }
    /* livro de caça: estrela dá bônus, fica salva, e dado estranho não entra */
    {
      const ar = { t: MOB[0] };
      g.S.ms = null;
      g.S.liv = [];
      calc();
      const v0 = g.D.hp;
      for (let i = 0; i < LIVROQ.comum[1]; i++) contaLivro(ar);
      r.livro =
        estrelas(0) == 2 &&
        Math.abs(g.D.hp - v0 * 1.02) <= 2 &&
        limpaSave(JSON.parse(JSON.stringify(g.S))).liv[0] == LIVROQ.comum[1] &&
        limpaSave({ v: 3, liv: ['x', -4, 1e99] }).liv.every((n) => n >= 0 && n <= 1e9);
      g.S.liv = [];
      calc();
      /* cada reset deixa o mundo mais forte e o prêmio maior, até o limite */
      const m = g.mobs.find((m) => m.t.n == 'Javali'),
        o0 = g.D.gold;
      g.S.res = 3;
      calc();
      revive(m);
      r.mundo =
        m.max == Math.floor(mhp(m.t) * (1 + 3 * MUNDO.vida)) &&
        Math.abs(g.D.gold / o0 - 1 - 3 * MUNDO.premio) < 1e-9;
      g.S.res = 99;
      r.mundo = r.mundo && g.D.exp == livro('exp') && mundo('vida') == 1 + MUNDO.max * MUNDO.vida;
      g.S.res = 0;
      calc();
      revive(m);
    }
    /* na mão rende mais que no automático; tiro acerta mesmo sem desenhar a tela */
    {
      const ganha = (auto) => {
        g.S.xp = 0;
        g.S.lvl = 30;
        g.P.auto = auto;
        const m = g.mobs.find((m) => m.t.n == 'Javali');
        revive(m);
        kill(m);
        g.P.auto = false;
        return g.S.xp;
      };
      const nv = g.S.lvl,
        a = ganha(true);
      r.mao = Math.abs(ganha(false) / a - MAO) < 0.02;
      const c = g.mobs.find((m) => m.t.n == 'Cobra Verde'),
        pos = [g.S.x, g.S.z];
      revive(c);
      [g.S.x, g.S.z] = [c.x + 3, c.z];
      g.P.dead = 0;
      g.S.hp = 1e6;
      const esq = g.D.dodge;
      g.D.dodge = 0;
      c.ag = true;
      c.ec = 99;
      for (let i = 0; i < 60; i++) {
        g.P.act = null;
        g.step(0.05);
      }
      r.tiro = g.S.hp < 1e6 - 5;
      g.D.dodge = esq;
      limpaEfeitos();
      g.S.lvl = nv;
      g.S.xp = 0;
      [g.S.x, g.S.z] = pos;
      c.dead = 1e9;
      calc();
    }
    /* Salto e Onda de Corte */
    {
      const pos = [g.S.x, g.S.z],
        nv = g.S.lvl,
        L = g.mobs.filter((m) => m.t.n == 'Javali').slice(0, 4),
        poe = (m, x, z) => {
          revive(m, false);
          Object.assign(m, { x, z, hx: x, hz: z, wt: 99, to: 9, hp: 1e6, max: 1e6 });
        },
        usa = (i, x, z, t) => {
          Object.assign(g.S, { mp: 999, ag: 999, hp: 1e6 });
          g.P.cd = SK.map(() => 0);
          g.P.act = null;
          g.P.dead = g.P.ton = 0;
          const foi = cast(i, x, z);
          anda(t);
          return foi;
        },
        apanhou = (m) => m.hp < m.max;
      for (const m of g.mobs) m.dead = 1e9;
      g.S.lvl = 45;
      g.S.ene = 100;
      calc();
      /* sem sorteio de erro */
      g.D.acc = 1e6;
      const rnd = Math.random;
      Math.random = () => 0.5;
      [g.S.x, g.S.z] = [30, 34];
      poe(L[0], 35, 37);
      poe(L[1], 36.5, 38);
      poe(L[2], 24, 30);
      L[0].to = L[1].to = 0;
      usa(5, 35, 37, 0.5);
      r.salto =
        Math.hypot(g.S.x - 35, g.S.z - 37) < 0.1 &&
        apanhou(L[0]) &&
        apanhou(L[1]) &&
        !apanhou(L[2]) &&
        L[0].to > 0;
      /* não pula para dentro da muralha */
      [g.S.x, g.S.z] = [0, 25];
      usa(5, 0, 17, 0.7);
      r.salto = r.salto && !inTown(g.S.x, g.S.z) && !blk(g.S.x, g.S.z) && !g.P.act;
      [g.S.x, g.S.z] = [30, 34];
      poe(L[0], 34, 36);
      poe(L[1], 38, 38);
      poe(L[2], 26, 32);
      poe(L[3], 34, 42);
      usa(6, 34, 36, 1);
      r.corte = apanhou(L[0]) && apanhou(L[1]) && !apanhou(L[2]) && !apanhou(L[3]) && !g.P.cortes.length;
      r.corteT = L.map((m) => 1e6 - m.hp).join() + ' ' + g.P.cortes.length;
      g.S.lvl = 39;
      r.corte =
        r.corte &&
        !usa(6, 34, 36, 0.1) &&
        limpaSave({ v: 3, sk: 6 }).sk == 6 &&
        limpaSave({ v: 3, sk: 9 }).sk == 6 &&
        limpaSave({ v: 3 }).au.k5;
      Math.random = rnd;
      L.forEach((m) => (m.dead = 1e9));
      g.S.lvl = nv;
      g.S.ene = 10;
      [g.S.x, g.S.z] = pos;
      calc();
      g.S.hp = g.D.hp;
    }
    /* missões especiais: caixas, horda vencida e horda perdida */
    {
      const x0 = g.S.x,
        z0 = g.S.z,
        nv = g.S.lvl,
        id = (t) => MISSOES.findIndex((q) => q.tipo == t);
      g.S.lvl = 20;
      g.P.dead = 0;
      [g.S.x, g.S.z] = [0, 6];
      aceitaMissao(id('caixa'));
      eventos();
      const L = (g.S.ms.p || []).map((c) => [...c]);
      r.caixa =
        L.length == 3 &&
        L.every(([x, z]) => !blk(x, z) && g.path(0, 6, x, z).length) &&
        limpaSave(JSON.parse(JSON.stringify(g.S))).ms.p.join() == L.join();
      for (const c of L) {
        [g.S.x, g.S.z] = c;
        eventos();
      }
      r.caixa = r.caixa && missaoPronta() && CAIXAS.every((g) => (eventos(), !g.visible));
      recebeMissao();
      r.caixa =
        r.caixa &&
        !g.S.ms &&
        limpaSave({ v: 3, ms: { i: id('caixa'), n: 0, p: [['a', 1], 5] } }).ms.p.length == 0;
      aceitaMissao(id('onda'));
      [g.S.x, g.S.z] = HORDA.p;
      r.horda = HORDA.p.every((v) => !blk(...HORDA.p)) && !!g.path(0, 6, ...HORDA.p).length;
      eventos();
      const fuga = g.P.onda.L;
      [g.S.x, g.S.z] = [0, 6];
      eventos();
      r.horda = r.horda && !g.P.onda && fuga.length == 4 && fuga.every((m) => m.gone) && !g.S.ms.n;
      eventos();
      [g.S.x, g.S.z] = HORDA.p;
      for (const n of HORDA.ondas) {
        eventos();
        r.horda = r.horda && g.P.onda.L.length == n && g.P.onda.L.every((m) => m.ag && !blk(m.x, m.z));
        g.P.onda.L.forEach(kill);
      }
      eventos();
      r.horda = r.horda && !g.P.onda && missaoPronta();
      [g.S.x, g.S.z] = [0, 6];
      anda(3);
      r.horda = r.horda && !g.mobs.some((m) => m.onda);
      g.S.ms = null;
      g.S.lvl = nv;
      [g.S.x, g.S.z] = [x0, z0];
      calc();
    }
    /* missão repetida paga menos joias que a primeira */
    g.S.mf = [];
    const pagas = [0, 1].map(() => {
      g.S.gem.t = 0;
      g.S.inv = [];
      g.S.ms = { i: 4, n: MISSOES[4].q };
      recebeMissao();
      return g.S.gem.t;
    });
    r.repete =
      pagas.join() == [MISSOES[4].g.t || 0, REPETE[0].t].join() &&
      limpaSave(JSON.parse(JSON.stringify(g.S))).mf.join() == '4';
    r.repete =
      r.repete && limpaSave({ v: 3, mf: [99, 'x', 4, 4] }).mf.join() == '4' && !limpaSave({ v: 3 }).mf.length;
    /* matilha: um lobo bravo chama os de perto */
    const lb = g.mobs.filter((m) => m.t.mat);
    lb.forEach(revive);
    lb.forEach((m) => (m.ag = m.ch = false));
    [lb[1].x, lb[1].z] = [lb[0].x + 10, lb[0].z];
    chama(lb[0]);
    r.matilha =
      lb.filter((m) => m.ag).length > 0 &&
      lb.filter((m) => m.ag).every((m) => hy(m.x - lb[0].x, m.z - lb[0].z) < MATILHA);
    lb.forEach((m) => (m.ag = m.ch = false));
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
  {
    const { preso, ...e } = r.serra,
      mau = Object.keys(e).filter((k) => !e[k]);
    ok(
      'serra: tudo alcançável, porta no nível 20, luz, saída e chefe',
      !preso.length && !mau.length,
      [...preso, ...mau].join(' | '),
    );
  }
  ok('caverna: salas, chefe e portas alcançáveis', r.porta && r.fora && !r.preso.length, r.preso.join(' | '));
  ok('caverna: tudo ataca primeiro e o nível sobe por sala', r.dados);
  ok('caverna: pede nível 20 e a porta leva para dentro', r.nivel && r.entra);
  ok('caverna: luz, nome da sala e só os bichos do lado certo', r.luz && r.cena);
  ok('caverna: o caminho para a vila sai pela porta', r.sai);
  ok('caverna: automático fixo volta para dentro, menos abaixo do nível', r.fx && r.volta && r.reset);
  ok('chefe da caverna: Titânio, relíquia e Chaos', r.drop);
  ok('chefe da caverna: volta em 10 minutos no relógio', r.hora && r.cbRuim);
  ok('tremor: tira 80% de quem fica e nada de quem sai', r.fuga && r.parado && r.zonas);
  ok('golpes especiais: acertam quem fica e erram quem rola', !r.golpes.length, r.golpes.join(' | '));
  ok('veneno, teia e esquiva funcionam', r.efeito);
  ok('estilos de arma: machado, lança e adagas', r.estilo, r.estT);
  ok('itens únicos: efeito, drop e save', r.unico);
  ok('desmanchar, juntar joia, trocar bônus e página do baú', r.pedaco);
  ok('animal Alfa: força, chance e prêmio', r.alfa);
  ok('veios de minério: alcançáveis, dão pedaços e voltam', r.veio, r.veioT + ' ' + r.veioN);
  ok('livro de caça dá bônus e fica salvo', r.livro);
  ok('reset deixa monstros e prêmios maiores', r.mundo);
  ok('na mão rende mais que no automático', r.mao);
  ok('tiro de monstro acerta sem desenhar a tela', r.tiro);
  ok('Salto: cai no alvo, atordoa e não atravessa a muralha', r.salto);
  ok('Onda de Corte: atravessa a fila e só ela', r.corte, r.corteT);
  ok('caixas perdidas: lugares alcançáveis e missão completa', r.caixa);
  ok('horda: fugir perde, vencer completa', r.horda);
  ok('missão repetida paga menos joias', r.repete);
  ok('lobo chama a matilha', r.matilha);
  ok('missão da caverna conta todos os níveis', r.missao);
  await p.evaluate(() => {
    __g.fast = false;
    for (const m of __g.mobs) m.dead = 1e9;
    __g.P.dead = 0;
    __g.S.ms = null;
    [__g.S.x, __g.S.z] = [0, 6];
    if (pan) __g.open(pan);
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
  await p.click('[data-ma="2"]');
  if (process.env.BENTO) await p.screenshot({ path: process.env.BENTO });
  const c1 = (await cabe()) && (await p.locator('#pn [data-ms]').count()) == 6;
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
/* v2.0, em uma quarta página: começo, bot, morte, drop, moradores, sons e música */
async function bot(p) {
  const r = await p.evaluate(() => {
    const g = __g,
      r = {};
    const s0 = g.S;
    r.inicio =
      s0.inv.length == 1 &&
      nm(s0.inv[0]) == 'Maçã' &&
      s0.inv[0].q == 20 &&
      Object.keys(s0.eq).join() == 'arma' &&
      nm(s0.eq.arma) == 'Espada de Madeira' &&
      s0.gold == 0 &&
      Object.values(s0.gem).every((n) => !n) &&
      !s0.bau.flat().length;
    g.fast = true;
    for (const m of g.mobs) m.dead = 1e9;
    const anda = (s) => {
      for (let i = 0; i < s * 20; i++) {
        g.tm += 0.05;
        evT = 999;
        g.step(0.05);
      }
    };
    const limpa = () => {
      for (const d of [...drops]) rmDrop(d);
      if (g.P.auto) g.setAuto();
      g.P.dead = 0;
      g.S.inv = [];
      g.S.x = 0;
      g.S.z = 30;
      clr();
      calc();
      g.S.hp = g.D.hp;
      g.S.mp = g.D.mp;
      g.S.ag = g.D.ag;
      g.P.hl = { poh: 0, pom: 0 };
      g.P.cd = [0, 0, 0, 0, 0];
      g.P.buff = g.P.pc = 0;
      g.P.act = null;
    };
    /* o que é pego em cada opção */
    g.S.eq.peito = g.mk('peito', 1);
    const pega = (auto, pg) => {
      limpa();
      g.S.gold = g.S.gem.t = 0;
      g.S.au.pg = pg;
      drop(0, 30, { gold: 7 });
      drop(0, 30, { gem: 't' });
      drop(0, 30, { it: g.mk('peito', 0) });
      if (auto) {
        g.addPot('poh', 0, 5);
        g.setAuto();
      }
      anda(6);
      return [g.S.gold, g.S.gem.t, g.S.inv.filter((i) => !isP(i)).length].join();
    };
    r.pega = [pega(false, 2), pega(true, 0), pega(true, 1), pega(true, 2)].join(' | ');
    limpa();
    drop(0, 30, { gold: 7 });
    g.S.gold = 0;
    grab();
    r.manual = g.S.gold == 7;
    r.antigo = [{ all: true }, { all: false }, {}, { pg: 0 }, { pg: 9 }]
      .map((au) => limpaSave({ v: 3, au }).au.pg)
      .join();
    /* morte */
    limpa();
    g.S.lvl = 10;
    g.S.xp = 900;
    fere(1e9);
    r.morte = g.S.xp == 600 && g.S.lvl == 10 && g.P.dead > 0;
    /* chefes */
    const mam = g.mobs.find((m) => m.t.boss && !m.t.cav),
      alvo = (m, l, ag) => {
        limpa();
        g.S.lvl = l;
        m.dead = 0;
        revive(m);
        m.ag = ag;
        m.x = m.hx;
        m.z = m.hz;
        g.addPot('poh', 3, 9);
        g.S.x = m.x + 8;
        g.S.z = m.z;
        g.P.ax = g.S.x;
        g.P.az = g.S.z;
        g.P.auto = true;
        autoStep();
        const t = g.P.tgt == m;
        m.dead = 1e9;
        return t;
      };
    r.chefe = [
      alvo(mam, 15),
      alvo(mam, 12),
      alvo(mam, 11),
      alvo(mam, 5, true),
      alvo(verme(), 40),
      alvo(verme(), 40, true),
    ]
      .map(Number)
      .join('');
    /* comprar poção */
    const compra = (stock) => {
      limpa();
      g.S.gold = 1000;
      g.S.au.stock = stock;
      g.S.hp = g.D.hp * 0.1;
      g.setAuto();
      g.P.man = false;
      autoStep();
      return g.P.trip;
    };
    r.compra = compra(true) === 'go' && compra(false) === null;
    g.S.au.stock = true;
    const vende = (sell) => {
      limpa();
      g.S.au.sell = sell;
      g.store(g.mk('elmo', 0));
      restock();
      return g.S.inv.some((i) => i.s == 'elmo');
    };
    r.vende = vende(false) && !vende(true);
    g.S.au.sell = false;
    /* poção por porcentagem */
    const bebe = (k, campo, lim, tem) => {
      limpa();
      g.addPot(k, 1, 5);
      g.S.au[campo] = lim;
      if (k == 'poh') g.S.hp = (g.D.hp * tem) / 100;
      else g.S.mp = (g.D.mp * tem) / 100;
      g.P.auto = true;
      autoStep();
      return g.count(k) == 4;
    };
    r.pocao =
      bebe('poh', 'hp', 70, 60) &&
      !bebe('poh', 'hp', 50, 60) &&
      bebe('pom', 'mp', 50, 40) &&
      !bebe('pom', 'mp', 15, 40);
    /* distância e habilidades */
    const bicho = (x, z) => {
      const m = spawn(0, x, z);
      m.hp = m.max = 1e9;
      m.x = m.hx = x;
      m.z = m.hz = z;
      return m;
    };
    const longe = bicho(0, 42);
    const dist = (d) => {
      limpa();
      g.addPot('poh', 1, 5);
      longe.ag = false;
      longe.x = 0;
      longe.z = 42;
      g.S.au.r = d;
      g.P.auto = true;
      autoStep();
      return g.P.tgt == longe;
    };
    r.dist = !dist(8) && dist(15);
    longe.gone = 1;
    g.S.lvl = 40;
    g.S.ene = 300;
    const perto = [bicho(1, 31), bicho(-1, 31)];
    const usa = (...L) => {
      limpa();
      g.addPot('poh', 1, 5);
      for (const k of ['s1', 's2', 's4']) g.S.au[k] = L.includes(k);
      g.P.auto = true;
      const v = new Set();
      perto.forEach((m, k) => Object.assign(m, { x: k ? -1 : 1, z: 31 }));
      for (let i = 0; i < 80; i++) {
        perto.forEach((m) => (m.hp = m.max));
        g.S.hp = g.D.hp;
        g.S.mp = g.D.mp;
        g.S.ag = g.D.ag;
        anda(0.05);
        [1, 2, 4].forEach((k) => g.P.cd[k] > 0 && v.add(k));
      }
      return [...v].sort().join('');
    };
    r.hab = [usa(), usa('s1'), usa('s2'), usa('s4'), usa('s1', 's2', 's4')].join('|');
    perto.forEach((m) => (m.gone = 1));
    /* voltar depois de morrer */
    const volta = (back) => {
      limpa();
      g.addPot('poh', 1, 20);
      g.S.au.back = back;
      g.setAuto();
      anda(0.1);
      fere(1e9);
      anda(3.1);
      return g.P.trip;
    };
    r.volta = volta(true) == 'back' && volta(false) === null;
    limpa();
    /* refino e joias */
    const L = Array.from({ length: 20000 }, () => rndItem(20, false).l),
      q = (l) => L.filter((x) => x == l).length / L.length;
    r.ref =
      Math.abs(REFMOB.reduce((a, b) => a + b) - 1) < 1e-9 &&
      REFMOB.every((x, l) => Math.abs(q(l) - x) < 0.02);
    const mob = { t: MOB[6], x: 0, z: 30, el: false },
      N = 6000,
      gem = { t: 0, r: 0, s: 0, n: 0 },
      d0 = drop;
    drop = (x, z, d) => d.gem && gem[d.gem]++;
    /* na mão a chance é maior: aqui vale a do automático */
    g.P.auto = true;
    for (let i = 0; i < N; i++) kill({ ...mob });
    g.P.auto = false;
    drop = d0;
    r.joias = Object.keys(gem).every((k) => Math.abs(gem[k] / N - DROPJ[k].p) < 0.007);
    r.gem = JSON.stringify(gem);
    /* moradores */
    r.olham = NPC.filter((n) => n.h).every((n) => {
      const a = n.h.g.rotation.y,
        d = Math.hypot(n.x, n.z);
      return (Math.sin(a) * -n.x + Math.cos(a) * -n.z) / d > 0.99;
    });
    g.fast = false;
    return r;
  });
  ok('começo: só espada, 20 maçãs e nenhuma moeda', r.inicio);
  ok(
    'sem o bot nada é pego; com ele, nada, só o que vale ou tudo',
    r.pega == '0,0,0 | 0,0,0 | 7,1,0 | 7,1,1',
    r.pega,
  );
  ok('pegar por ordem do jogador continua', r.manual);
  ok('save antigo: opção de pegar itens convertida', r.antigo == '2,1,1,0,1', r.antigo);
  ok('morrer tira 1/3 da barra e nunca o nível', r.morte);
  ok('bot: caça o Mamute e revida chefes', r.chefe == '110101', r.chefe);
  ok('bot: comprar poção e vender comuns obedecem', r.compra && r.vende);
  ok('bot: poções por porcentagem e distância da caça', r.pocao && r.dist);
  ok('bot: cada habilidade obedece à sua opção', r.hab == '|1|2|4|124', r.hab);
  ok('bot: voltar depois de morrer obedece', r.volta);
  ok('monstro derruba de +0 a +6 nas chances da tabela', r.ref);
  ok('joias caem nas chances da tabela', r.joias, r.gem);
  ok('moradores olham para a praça', r.olham);
  const cur = await p.evaluate(async () => {
    const g = __g;
    g.S.x = 0;
    g.S.z = 3;
    for (let i = 0; i < 60; i++) draw(0.05);
    return NPC.map((n) => {
      const [x, y] = scr(n.x, 1.1, n.z);
      mouse = [x, y];
      ptr = 'mouse';
      atualizaCursor();
      return atualizaCursor.c == CUR_MAO;
    }).every(Boolean);
  });
  ok('mouse em morador ou baú mostra a mão', cur);
  /* mouse de verdade: esquerdo só seleciona, direito dá o golpe comum e nunca habilidade */
  {
    const r = {},
      lugar = await p.evaluate(() => {
        const g = __g,
          [a, b] = g.mobs.filter((m) => m.t.n == 'Javali');
        if (g.P.auto) g.setAuto();
        for (const m of g.mobs) m.dead = 1e9;
        [g.S.x, g.S.z] = [30, 34];
        g.P.dead = 0;
        g.S.lvl = 45;
        calc();
        g.S.hp = g.D.hp;
        g.S.mp = g.D.mp;
        clr();
        P.act = null;
        drops.slice().forEach(rmDrop);
        [a, b].forEach((m, i) => {
          revive(m, false);
          Object.assign(m, { x: 32 + i * 2, z: 35 - i * 3, hx: 32, hz: 35, to: 1e9, hp: 1e6, max: 1e6 });
        });
        window.alv = [a, b];
        for (let i = 0; i < 60; i++) draw(0.05);
        return [a, b].map((m) => scr(m.x, m.t.s * 1.1, m.z).slice(0, 2));
      });
    const ve = () =>
      p.evaluate(() =>
        [
          alv.indexOf(P.sel),
          alv.indexOf(P.tgt),
          P.act ? P.act.k : -1,
          P.path.length,
          S.mp >= D.mp - 1,
        ].join(),
      );
    await p.mouse.click(...lugar[0]);
    await p.waitForTimeout(400);
    r.seleciona = (await ve()) == '0,-1,-1,0,true' && (await p.evaluate(() => alv[0].hp == 1e6));
    await p.mouse.move(640, 200);
    await p.mouse.down({ button: 'right' });
    r.selecionado = (await ve()).startsWith('0,0');
    await p.waitForFunction(() => alv[0].hp < 1e6, null, { timeout: 15000 }).catch(() => (r.bate = false));
    await p.evaluate(() => kill(alv[0]));
    await p.waitForFunction(() => P.tgt == alv[1], null, { timeout: 5000 }).catch(() => (r.proximo = false));
    await p.mouse.up({ button: 'right' });
    r.semMana = await p.evaluate(() => S.mp >= D.mp - 1);
    const mau = Object.keys(r).filter((k) => !r[k]);
    ok('mouse: esquerdo seleciona sem atacar, direito dá o golpe comum', !mau.length, mau.join());
    await p.evaluate(() => {
      clr();
      P.sel = null;
      for (const m of mobs) m.dead = 1e9;
      drops.slice().forEach(rmDrop);
      big('');
    });
  }
  await p.mouse.click(5, 300);
  await p.waitForFunction(
    () =>
      AC &&
      AC.state == 'running' &&
      Object.values(SOM).every((L) => [].concat(L).every((s) => s.f.every((f) => BUF[f]))),
    null,
    {
      timeout: 40000,
    },
  );
  const s = await p.evaluate(() => {
    const g = __g,
      r = {};
    const falta = Object.entries(SOM).filter(([, L]) => [].concat(L).some((s) => !s.f.every((f) => BUF[f])));
    r.sons = falta.map((x) => x[0]).concat(MOB.filter((m) => !SOM['b' + m.k]).map((m) => m.n));
    /* todo toca('nome') do código existe */
    r.toca = toca('golpe') && vozes > 0;
    const em = (x, z) => {
      g.S.x = x;
      g.S.z = z;
      paraMusica();
      pausaM = 0;
      musica(0.01);
      return MU?.nome;
    };
    const fl = Array.from({ length: 8 }, () => em(0, 40));
    r.lugar = TRILHA.vila.includes(em(0, 3)) && TRILHA.caverna.includes(em(CAVX, 70)) && new Set(fl).size > 1;
    r.repete = fl.some((n, i) => i && n == fl[i - 1]);
    /* efeitos e música são independentes */
    $('bM').click();
    musica(0.01);
    r.soMusica = g.S.mute && g.S.mus && MU !== null;
    $('bM').click();
    $('bMu').click();
    musica(0.01);
    r.soEfeitos = !g.S.mute && !g.S.mus && MU === null && toca('golpe') && vozes > 0;
    $('bMu').click();
    open('auto');
    const v0 = g.S.vm;
    document.querySelector('#pn [data-mu="+"]').click();
    document.querySelector('#pn [data-mu="+"]').click();
    document.querySelector('#pn [data-mu="-"]').click();
    r.vol = g.S.vm == v0 + PASSOVOL;
    for (let i = 0; i < 12; i++) document.querySelector('#pn [data-mu="-"]').click();
    musica(0.01);
    r.zero = g.S.vm == 0 && MU === null;
    g.S.vm = VOLM;
    open('auto');
    const sv = (o) => {
      const n = limpaSave({ v: 3, ...o });
      return [+n.mute, +n.mus, n.vm].join();
    };
    r.save =
      [
        sv({}),
        sv({ mute: true }),
        sv({ mute: true, mus: true, vm: 70 }),
        sv({ mus: false, vm: 999 }),
        sv({ vm: 'x' }),
      ].join(' ') == `0,1,${VOLM} 1,0,${VOLM} 1,1,70 0,0,100 0,1,${VOLM}`;
    r.arvore = [leafM, needM, barkM].every((m) => m.customProgramCacheKey().slice(-2, -1) == '0');
    return r;
  });
  ok('sons: todas as gravações existem e tocam', !s.sons.length && s.toca, s.sons.join());
  ok('música: conforme o lugar, sem repetir', s.lugar && !s.repete);
  ok('efeitos e música desligam separados, com volume', s.soMusica && s.soEfeitos && s.vol && s.zero);
  ok('som antigo desligado continua em silêncio', s.save);
  ok('árvore esconde o jogador', s.arvore);
  const ms = await p.evaluate(async () => {
    const r = [];
    await Promise.all(
      /* a mesma música pode tocar em mais de um lugar */
      [...new Set(Object.values(TRILHA).flat())].map(
        (n) =>
          new Promise((f) =>
            baixaMusica(n, (b) => {
              const x = b && b.getChannelData(0);
              let m = 0;
              if (x) for (let i = 0; i < x.length; i += 7) m = Math.max(m, Math.abs(x[i]));
              if (!b || b.duration < 50 || m < 0.1) r.push(n);
              f();
            }),
          ),
      ),
    );
    return r;
  });
  ok('todas as músicas baixam e têm som', !ms.length, ms.join());
  /* toca de verdade, no laço do jogo */
  await p.evaluate(() => {
    pausaM = 0;
    paraMusica(0.1);
  });
  await p.waitForFunction(() => MU && MU.o && MU.g.gain.value > 0.2, null, { timeout: 20000 });
  ok('música toca sozinha no jogo', true);
}
(async () => {
  const nav = await chromium.launch({
    executablePath: process.env.CHROME,
    args: [
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
      '--autoplay-policy=no-user-gesture-required',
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
      /* sem sorteio de Alfa: ele é testado à parte */
      ALFA.p0 = ALFA.p;
      ALFA.p = 0;
      for (const m of __g.mobs) if (m.alfa) revive(m);
      __g.ren.render = () => {};
    });
    return p;
  };
  const [p, p2, p3, p4] = await Promise.all([abre(), abre(), abre(), abre()]);
  const outra = Promise.all([novos(p2), caverna(p3), bot(p4)]);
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
      vende.length == 40 &&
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
      g.P.rt = 0;
      /* o teste anterior pode ter deixado o cavaleiro caído */
      g.P.dead = 0;
      g.S.hp = g.D.hp;
      limpaEfeitos();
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
    r.cvT = [r.cv, ape, acavalo, g.P.dead, g.P.mont].join();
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
  ok('cavalo: missão do nível 15, uma vez só, anda mais rápido e fica no save', n.cavalo, n.cvT);
  ok('armas nas costas na vila e nas mãos fora dela', n.maos && n.costas);
  await p.hover('#gr .it');
  const dicaT = await p.textContent('#tip');
  ok(
    'dica ao passar o mouse, com valor de venda',
    /Elmo de Bronze.*Vende por 120 moedas/.test(dicaT) && (await p.isVisible('#tip')),
  );
  await p.evaluate(() => __g.open('mochila'));
  /* dica das habilidades, até da que ainda não abriu, sem cobrir a barra */
  const sem = [];
  for (const [s, re] of [
    ...(await p.evaluate(() =>
      SK.slice(1).map((k, i) => [`[data-k="${i + 1}"]`, k.n + '.*de mana.*Recarga']),
    )),
    ['[data-rl]', 'Esquiva.*de vigor'],
  ]) {
    await p.hover('#sk ' + s);
    const d = await p.evaluate(() => [
      tip.textContent,
      tip.style.display == 'block' &&
        tip.getBoundingClientRect().top >= 0 &&
        tip.getBoundingClientRect().bottom <= $('hud').getBoundingClientRect().top,
    ]);
    if (!new RegExp(re).test(d[0]) || !d[1]) sem.push(s + d);
  }
  ok('dica das habilidades e da esquiva ao passar o mouse', !sem.length, sem.join(' | '));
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
        MELHORA_100 = true;
        for (let n = 0; n < 11; n++) {
          document.querySelector('[data-a="fref"]').click();
          if (med() != a) r.par.push('refino ' + n);
        }
        MELHORA_100 = false;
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
  /* celular: letra de bom tamanho, tudo dentro do painel, e escolher item não muda nada de lugar */
  const cel = [];
  for (const [w, h] of [
    [800, 360],
    [360, 740],
  ]) {
    await p.setViewportSize({ width: w, height: h });
    cel.push(
      ...(await p.evaluate(() => {
        const g = __g,
          ruim = [];
        g.S.tq = true;
        aplicaToque();
        [g.S.x, g.S.z] = [0, 6];
        g.P.dead = 0;
        for (const m of g.mobs) m.dead = 1e9;
        for (const t of [
          'ficha',
          'mochila',
          'auto',
          'livro',
          'viajar',
          'missao',
          'loja',
          'tudo',
          'forja',
          'bau',
        ]) {
          [g.S.x, g.S.z] = [0, 6];
          if (pan != t) g.open(t);
          const med = () => {
            const e = document.getElementById('pn').getBoundingClientRect(),
              k = +(/scale\(([\d.]+)/.exec(document.getElementById('pi').style.transform)?.[1] || 1),
              fora = [...document.querySelectorAll('#pi button, #pi .gr, #pi p')].filter((b) => {
                const r = b.getBoundingClientRect();
                return (
                  r.height &&
                  !b.closest('.inf') &&
                  (r.bottom > e.bottom + 1 || r.right > e.right + 1 || r.left < e.left - 1)
                );
              }).length;
            return [k, fora, e.bottom <= innerHeight + 1, Math.round(e.height)];
          };
          const a = med();
          if (t == 'forja') fsel = g.S.inv[0]?.id;
          else sel = g.S.inv[0]?.id;
          show();
          const b = med();
          if (a[0] < 0.64 || a[1] || !a[2] || a.join() != b.join())
            ruim.push(innerWidth + ' ' + t + ': ' + a + ' → ' + b);
        }
        g.open(pan);
        g.S.tq = false;
        aplicaToque();
        return ruim;
      })),
    );
  }
  ok('painéis no celular: letra grande, tudo cabe e fica parado', !cel.length, cel.join(' | '));
  ok('sem erros na página', !erros.length, erros.join(' | '));
  await nav.close();
  process.exit(falhas ? 1 : 0);
})();
