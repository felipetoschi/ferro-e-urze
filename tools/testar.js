// Testes do jogo. Uma vez: npm i --no-save playwright three@0.128.0 && npx playwright install chromium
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
      /^X \d+, Y \d+$/.test(document.getElementById('xy').textContent);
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
    pot('poh');
    r.maca = r.maca && g.P.hl.poh > 20 && !g.count('poh');
    const anda = () => {
      g.S.x = -1;
      g.S.z = 26;
      g.P.rt = 0;
      KD.s = true;
      for (let i = 0; i < 20; i++) g.step(0.05);
      KD.s = false;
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
    /* missão secundária: vem sozinha, conta, paga sozinha, some e dá lugar a outra */
    g.S.lvl = 1;
    g.S.ms = null;
    g.S.mf = [];
    g.S.gold = g.S.gem.t = 0;
    g.S.inv = [];
    missoes();
    const ms0 = g.S.ms.i,
      q0 = MISSOES[ms0],
      outroB = g.mobs.find((m) => m.t.k == 'spider' && !m.dead);
    r.missao = q0.m == 1 && q0.q <= 10;
    contaMissao(outroB);
    r.missao = r.missao && g.S.ms.n === 0;
    for (let i = 0; i < q0.q; i++) contaMissao({ t: MOB[q0.m] });
    r.missao = r.missao && limpaSave(JSON.parse(JSON.stringify(g.S))).ms.n == q0.q;
    missoes();
    r.missao =
      r.missao &&
      g.S.gold == q0.o &&
      g.S.gem.t == q0.g.t &&
      g.S.inv.length == 1 &&
      g.S.mf.join() == String(ms0) &&
      g.S.ms.i != ms0 &&
      limpaSave({ v: 3, mf: [ms0], ms: { i: ms0, n: 1 } }).ms === null;
    /* nenhuma pede mais de 10, e todas as secundárias vêm uma vez só, até acabar */
    r.dez =
      MISSOES.every((q) => q.q <= 10) &&
      CAMP.every((c) => c.caca <= 10) &&
      HORDA.ondas.reduce((a, b) => a + b) <= 10;
    g.S.lvl = 50;
    const vistas = [ms0];
    for (let i = 0; i < 60 && g.S.ms; i++) {
      vistas.push(g.S.ms.i);
      g.S.ms.n = missao().q;
      g.S.inv = [];
      missoes();
    }
    const secs = MISSOES.filter((q) => !q.pr).length;
    r.dez = r.dez && vistas.length == secs && new Set(vistas).size == secs && !g.S.ms && g.S.cav;
    /* principal: a campanha, e depois os chefes, um por vez */
    const cp0 = g.S.cp;
    g.S.cp = CAMP.map(() => ({ e: 5, n: 0 }));
    const chefes = [];
    for (let i = 0; i < 5 && chefeVez() !== undefined; i++) {
      const q = MISSOES[chefeVez()];
      chefes.push(q.m);
      contaMissao({ t: MOB[q.m] });
    }
    r.chefes = chefes.join() == '8,14,24' && !principal() && /Fragmentos/.test(textoObjetivo());
    g.S.cp = cp0;
    g.S.cav = false;
    g.S.mf = [];
    g.S.ms = null;
    g.S.lvl = 1;
    g.S.inv = [];
    drops.slice().forEach(rmDrop);
    r.msRuim = [{ i: 99, n: 1 }, { i: '__proto__' }, 5].every((ms) => limpaSave({ v: 3, ms }).ms === null);
    /* mapa maior: agressivos do meio para a borda, tudo alcançável a pé */
    const longe = (x, z) => Math.max(Math.abs(x), Math.abs(z));
    r.agr =
      longe(...MAMUTE) >= 50 &&
      g.mobs.every((m) => !!m.t.ag == m.t.l >= 5) &&
      SPOT.some(([t, , , l]) => (l || MOB[t].l) < 5);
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
  ok('missão secundária: vem, conta, salva e paga sozinha', r.missao);
  ok('missões: nunca mais de 10 bichos, e cada uma só uma vez', r.dez);
  ok('missão principal: depois da campanha vêm os chefes', r.chefes);
  ok('missão estragada no save é ignorada', r.msRuim);
  ok('do nível 5 em diante todo bicho ataca primeiro, e a invasão fica longe da vila', r.agr);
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
    g.P.dead = 0;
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
    __g.open('ajustes');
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
    r.entra = naCav(g.S.x) && g.cx(g.S.x) == HALF;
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
        g.cx(g.S.x) == HALF;
      function seg_() {
        return seg.visible && neve.visible && !cvg.visible && onde3 == 2;
      }
      s.cena = g.mobs.every((m) => !!m.g.parent == naSer(m.hx));
      vai(0, 6, 8, () => !naSer(g.S.x));
      draw(0.01);
      s.sai = !naSer(g.S.x) && !seg.visible && !neve.visible && sc.fog.far == 82;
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
    /* tiro acerta mesmo sem desenhar a tela */
    {
      const nv = g.S.lvl;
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
      g.S.lvl = SK[6].lv - 1;
      r.corte =
        r.corte &&
        !usa(6, 34, 36, 0.1) &&
        limpaSave({ v: 3, sk: 6 }).sk == 6 &&
        limpaSave({ v: 3, sk: 9 }).sk == 6;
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
      g.S.ms = { i: id('caixa'), n: 0 };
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
      eventos();
      r.caixa = r.caixa && g.S.mf.includes(id('caixa')) && CAIXAS.every((g) => !g.visible);
      r.caixa =
        r.caixa &&
        g.S.ms?.i != id('caixa') &&
        limpaSave({ v: 3, ms: { i: id('caixa'), n: 0, p: [['a', 1], 5] } }).ms.p.length == 0;
      g.S.ms = { i: id('onda'), n: 0 };
      [g.S.x, g.S.z] = HORDA.p;
      r.horda = HORDA.p.every((v) => !blk(...HORDA.p)) && !!g.path(0, 6, ...HORDA.p).length;
      eventos();
      const fuga = g.P.onda.L;
      [g.S.x, g.S.z] = [0, 6];
      eventos();
      r.horda =
        r.horda && !g.P.onda && fuga.length == HORDA.ondas[0] && fuga.every((m) => m.gone) && !g.S.ms.n;
      eventos();
      [g.S.x, g.S.z] = HORDA.p;
      for (const n of HORDA.ondas) {
        eventos();
        r.horda = r.horda && g.P.onda.L.length == n && g.P.onda.L.every((m) => m.ag && !blk(m.x, m.z));
        g.P.onda.L.forEach(kill);
      }
      eventos();
      eventos();
      r.horda = r.horda && !g.P.onda && g.S.mf.includes(id('onda'));
      [g.S.x, g.S.z] = [0, 6];
      anda(3);
      r.horda = r.horda && !g.mobs.some((m) => m.onda);
      g.S.ms = null;
      g.S.lvl = nv;
      [g.S.x, g.S.z] = [x0, z0];
      calc();
    }
    /* Alfa da missão: se não há nenhum, um aparece, e o lugar fica na tela */
    {
      const L = g.mobs.filter((m) => !desl(m.hx) && !m.camp && m.t.l < 5).slice(0, 12);
      g.S.lvl = 20;
      [g.S.x, g.S.z] = [0, 6];
      L.forEach((m) => revive(m, false));
      L.forEach((m) => (m.ag = false));
      g.S.ms = { i: MISSOES.findIndex((q) => q.tipo == 'alfa'), n: 0 };
      eventos(2);
      const a = alfaPerto();
      r.alfaM = !!a && textoMissao().includes(onde(a.hx, a.hz));
      if (a) kill(a);
      r.alfaM = r.alfaM && missaoPronta();
      L.forEach((m) => (m.dead = 1e9));
      g.S.ms = null;
      g.S.mf = [4];
      r.mf =
        limpaSave(JSON.parse(JSON.stringify(g.S))).mf.join() == '4' &&
        limpaSave({ v: 3, mf: [99, 'x', 4, 4] }).mf.join() == '4' &&
        !limpaSave({ v: 3 }).mf.length;
    }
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
    g.S.ms = { i: 9, n: 0 };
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
  ok('tiro de monstro acerta sem desenhar a tela', r.tiro);
  ok('Salto: cai no alvo, atordoa e não atravessa a muralha', r.salto);
  ok('Onda de Corte: atravessa a fila e só ela', r.corte, r.corteT);
  ok('caixas perdidas: lugares alcançáveis e missão completa', r.caixa);
  ok('horda: fugir perde, vencer completa', r.horda);
  ok('missão do Alfa: sempre há um, com o lugar na tela', r.alfaM);
  ok('missões feitas ficam no save', r.mf);
  ok('lobo chama a matilha', r.matilha);
  ok('missão da caverna conta todos os níveis', r.missao);
  await p.evaluate(() => {
    __g.fast = false;
    for (const m of __g.mobs) m.dead = 1e9;
    __g.P.dead = 0;
    __g.S.ms = null;
    [__g.S.x, __g.S.z] = [0, 6];
    if (pan) __g.open(pan);
    __g.open('objetivos');
  });
  const cabe = () =>
    p.evaluate(() => {
      const e = document.getElementById('pn');
      return (
        e.getBoundingClientRect().bottom <= document.getElementById('hud').getBoundingClientRect().top + 1 &&
        e.scrollHeight <= e.clientHeight + 1
      );
    });
  await p.waitForFunction(() => $('pn').querySelector('.sec p'), null, { timeout: 15000 }).catch(() => {});
  const c0 = await cabe(),
    c1 = await p.evaluate(() => [
      $('pn').querySelector('.pri p')?.textContent,
      $('pn').querySelector('.sec p')?.textContent,
      $('obj').textContent,
      $('qst').textContent,
      NPC.some((n) => n.k == 'missao'),
      $('pn').querySelectorAll('button').length,
    ]);
  ok(
    'missões: painel e tela mostram a principal e a secundária, sem morador nem botão de aceitar',
    c0 && c1[0] && c1[1] && /^Principal: /.test(c1[2]) && /^Secundária: /.test(c1[3]) && !c1[4] && c1[5] == 1,
    c0 + c1.join(' | '),
  );
  await p.evaluate(() => __g.open('viajar'));
  if (process.env.MOVER) await p.screenshot({ path: process.env.MOVER });
  const c2 = await cabe();
  await p.click('[data-w="-2"]');
  ok(
    'Mover leva até a porta da caverna',
    c2 && (await p.evaluate(() => __g.cx(__g.S.x) == BOCA.s[0] + HALF && !naCav(__g.S.x))),
  );
}
/* territórios e campanha (v3.0), em uma quinta página */
async function campanhas(p) {
  const r = await p.evaluate(() => {
    const g = __g,
      r = { ruim: [] },
      anda = (s) => {
        for (let i = 0; i < s * 20; i++) {
          g.tm += 0.05;
          evT = 999;
          g.step(0.05);
        }
      };
    g.fast = true;
    for (const m of g.mobs) m.dead = 1e9;
    /* cada bicho no território da sua família, com nível dentro da faixa */
    const casa = { 0: 0, 25: 0, 26: 0, 1: 1, 2: 1, 27: 1, 28: 1, 16: 1, 3: 2, 4: 3, 15: 3, 5: 4, 6: 4, 7: 5 };
    r.casa = SPOT.filter(([t, x, z, l = MOB[t].l]) => {
      const q = terr(x, z);
      return q != casa[t] || l < TERR[q].nv[0] || l > TERR[q].nv[1];
    }).map(String);
    r.todos = [0, 1, 2, 3, 4, 5].every((i) => SPOT.filter((s) => terr(s[1], s[2]) == i).length >= 25);
    r.ent = TERR.slice(0, 6)
      .filter((t, i) => blk(...t.ent) || !g.path(0, 6, ...t.ent).length || terr(...t.ent) != i)
      .map((t) => t.n);
    r.lugar = CAMP.flatMap((c) => [c.toca, ...c.ninho.L])
      .filter(([x, z]) => blk(x, z) || !g.path(0, 6, x, z).length)
      .map(String);
    r.longe = CAMP.every((c) => Math.max(...c.toca.map(Math.abs)) >= ANEL);
    const vida = () => {
      g.P.dead = 0;
      g.S.hp = g.D.hp = 1e6;
    };
    g.S.lvl = 30;
    CAMP.forEach((c, k) => {
      const diz = (t) => r.ruim.push(TERR[c.i].n + ': ' + t),
        s = () => g.S.cp[k],
        volta = () => JSON.stringify(limpaSave(JSON.parse(JSON.stringify(g.S))).cp[k]) == JSON.stringify(s());
      [g.S.x, g.S.z] = [0, 30];
      vida();
      /* caça: bicho de fora não conta */
      kill({ t: MOB[7], x: 0, z: 30 });
      if (s().n) diz('contou bicho de fora');
      for (let i = 0; i < c.caca; i++) {
        if (s().e) diz('passou cedo');
        kill({ t: MOB[c.bi[i % c.bi.length]], x: 0, z: 30 });
      }
      if (s().e != 1) diz('caça não passou');
      anda(0.5);
      const N = () => daCamp(k, 'ninho').filter((m) => !m.dead);
      if (N().length != c.ninho.L.length) diz('ninhos ' + N().length);
      /* ninho atacado solta crias, não anda, e elas somem de longe */
      const n0 = N()[0];
      [g.S.x, g.S.z] = [n0.x + 4, n0.z];
      n0.ag = true;
      for (let i = 0; i < 30; i++) (vida(), anda(0.5));
      const q = daCamp(k, 'cria').length;
      if (!q || q > CRIA.max || n0.x != n0.hx) diz('crias ' + q);
      [g.S.x, g.S.z] = [0, 30];
      anda(0.3);
      if (daCamp(k, 'cria').length || n0.hp != n0.max) diz('cria ou ninho não voltou ao normal');
      kill(n0);
      if (ninhosCaidos(k) != 1 || !volta()) diz('ninho caído não ficou salvo');
      /* abrir de novo não devolve o que já caiu */
      limpaCamp();
      anda(0.5);
      if (N().length != c.ninho.L.length - 1) diz('ninho caído voltou');
      for (const m of N()) kill(m);
      if (s().e != 2) diz('ninhos não passaram');
      /* guarda: fugir faz voltar inteira */
      const G = () => daCamp(k, 'guarda');
      anda(0.5);
      if (G().length) diz('guarda apareceu de longe');
      [g.S.x, g.S.z] = c.toca;
      vida();
      anda(0.5);
      if (G().length != c.guarda.q || G().some((m) => blk(m.x, m.z))) diz('guarda ' + G().length);
      kill(G()[0]);
      [g.S.x, g.S.z] = [0, 30];
      anda(0.6);
      if (G().length || s().e != 2) diz('guarda não sumiu na fuga');
      [g.S.x, g.S.z] = c.toca;
      vida();
      anda(0.5);
      for (const m of [...G()]) kill(m);
      if (s().e != 3) diz('guarda não passou');
      [g.S.x, g.S.z] = [0, 30];
      anda(0.5);
      const B = daCamp(k, 'chefe')[0];
      if (!B || B.t.n != MOB[c.chefe].n) return diz('sem chefe');
      /* ferido, entra em fúria e chama crias */
      [g.S.x, g.S.z] = [B.x + 3, B.z];
      B.ag = B.agA = true;
      B.hp = B.max * 0.4;
      vida();
      anda(0.1);
      if (B.fase != 1 || !daCamp(k, 'cria').length) diz('sem fúria');
      /* golpe avisado pesa mais que a mordida */
      const rnd = Math.random;
      Math.random = () => 0.5;
      if (B.t.es.some((e) => danoDe(B, ESP[e].m * PESO) < danoDe(B) * 1.4)) diz('golpe fraco');
      Math.random = rnd;
      for (const d of [...drops]) rmDrop(d);
      kill(B);
      if (s().e != 4 || B.dead != VOLTA * 60) diz('chefe não passou');
      anda(0.5);
      const F = () => drops.filter((d) => d.frag == k);
      if (F().length != 1) diz('fragmento ' + F().length);
      F()[0].t = 999;
      anda(0.1);
      if (F().length != 1) diz('fragmento sumiu');
      limpaCamp();
      anda(0.5);
      if (F().length != 1 || !volta()) diz('fragmento não voltou ao abrir de novo');
      take(F()[0]);
      if (s().e != 5 || fragmentos() != k + 1 || !volta() || F().length) diz('fragmento não contou');
      anda(0.5);
      if (F().length || daCamp(k, 'chefe').length != 1) diz('sobrou fragmento ou faltou o chefe');
    });
    const mau = limpaSave({
      v: 3,
      cp: [
        { e: 99, n: 'x' },
        { e: 1, n: 1e9 },
      ],
    }).cp;
    r.mau =
      mau[0].e == 5 &&
      mau[0].n === 0 &&
      mau[1].n < (1 << CAMP[1].ninho.L.length) - 1 &&
      limpaSave({ v: 3, cp: 'x' }).cp.every((c) => c.e === 0 && c.n === 0);
    /* nome do território e objetivo na tela; Mover leva a cada um */
    g.fast = false;
    g.S.gold = 1e6;
    calc();
    g.P.dead = 0;
    g.S.hp = g.D.hp;
    r.mover = TERR.slice(0, 6).every((t, i) => {
      travel(i);
      ui();
      return terr(g.S.x, g.S.z) == i && $('zone').textContent.startsWith(t.n) && $('obj').textContent;
    });
    g.S.lvl = 3;
    const x0 = g.S.z;
    travel(0);
    const x1 = g.S.z;
    travel(5);
    r.mover = r.mover && x0 != x1 && g.S.z == x1;
    return r;
  });
  ok('territórios: cada bicho na sua casa e no seu nível', !r.casa.length && r.todos, r.casa.join(' | '));
  ok(
    'territórios: entradas, tocas e ninhos alcançáveis',
    !r.ent.length && !r.lugar.length && r.longe,
    [...r.ent, ...r.lugar].join(' | '),
  );
  ok('campanha: caça, ninhos, guarda, chefe e fragmento', !r.ruim.length, r.ruim.join(' | '));
  ok('campanha: save estragado é limpo', r.mau);
  ok('Mover leva a cada território e respeita o nível', r.mover);
}
/* v3.1: luta que pede reação, em uma sexta página */
async function luta(p) {
  const r = await p.evaluate(() => {
    const g = __g,
      r = { jeito: [] },
      rnd = Math.random;
    g.fast = true;
    for (const m of g.mobs) m.dead = 1e9;
    g.S.lvl = 20;
    g.S.vit = 400;
    calc();
    g.S.hp = g.D.hp;
    const anda = (s, f) => {
        for (let i = 0; i < s * 20 && !f?.(); i++) {
          g.tm += 0.05;
          evT = 999;
          g.step(0.05);
        }
      },
      poe = (n, dx, dz) => {
        const m = g.mobs.find((m) => m.t.n == n && m.dead);
        revive(m, false);
        Object.assign(m, { x: g.S.x + dx, z: g.S.z + dz, ag: true, agA: true, ec: 999, to: 0 });
        [m.hx, m.hz] = [m.x, m.z];
        return m;
      },
      d = (m) => hy(m.x - g.S.x, m.z - g.S.z),
      fim = (...L) => L.forEach((m) => (m.dead = 1e9));
    [g.S.x, g.S.z] = [-1, 30];
    /* poção: uma atrás da outra, sem espera, e sem gastar quando já vai encher */
    g.S.inv = [];
    g.addPot('poh', 1, 5);
    g.addPot('pom', 0, 5);
    g.S.hp = g.S.mp = 5;
    pot('poh');
    pot('poh');
    pot('pom');
    r.pot = g.count('poh') == 3 && g.count('pom') == 4;
    for (let i = 0; i < 9; i++) pot('poh');
    r.pot = r.pot && g.count('poh') > 0 && g.S.hp + g.P.hl.poh >= g.D.hp;
    g.S.hp = g.D.hp;
    /* foge e traz a família */
    Math.random = () => 0.5;
    let a = poe('Aranha Pequena', 3, 0),
      b = poe('Aranha Pequena', 9, 0);
    b.ag = b.agA = false;
    a.hp = a.max * 0.2;
    anda(1);
    if (d(a) < 4 || !b.ag) r.jeito.push('foge ' + d(a).toFixed(1));
    fim(a, b);
    /* mantém distância */
    a = poe('Aranha-Tecelã', 2, 0);
    a.rv = -9;
    anda(0.9);
    if (d(a) < 3) r.jeito.push('longe ' + d(a).toFixed(1));
    fim(a);
    /* lobos: dois mordem, os outros rodeiam */
    const L = [0, 1, 2, 3, 4].map((i) =>
      poe('Lobo Cinzento', Math.cos(i * 1.25) * 6, Math.sin(i * 1.25) * 6),
    );
    L.forEach((m) => (m.rv = -1));
    anda(0.6);
    if (L.filter((m) => m.vez).length != CERCO) r.jeito.push('cerca ' + L.filter((m) => m.vez).length);
    fim(...L);
    /* morde e sai */
    a = poe('Onça-Pintada', 1.5, 0);
    a.at = 0;
    anda(0.9);
    if (d(a) < 2.6) r.jeito.push('recua ' + d(a).toFixed(1));
    fim(a);
    /* fúria na metade da vida */
    a = poe('Urso Pardo', 2, 0);
    a.hp = a.max * 0.45;
    anda(0.1);
    if (!a.bravo) r.jeito.push('furia');
    fim(a);
    /* escudo: de frente quase nada, pelas costas mais, e vira devagar */
    a = poe('Búfalo do Banhado', 2, 0);
    a.fr = Math.atan2(g.S.x - a.x, g.S.z - a.z);
    const frente = peso(a);
    a.fr += Math.PI;
    const costas = peso(a);
    viraPara(a, 0.1);
    if (!(frente < 0.5 && costas > 1.5) || ladoDe(a) > 0) r.jeito.push('escudo ' + [frente, costas]);
    fim(a);
    /* esquiva perfeita: na última hora dá contra-ataque; cedo demais, não */
    const rola = (falta) => {
      const m = poe('Javali', 6, 0);
      Object.assign(g.P, { rol: 0, act: null, perf: 0, ton: 0 });
      g.S.ag = g.D.ag;
      const q = zona({ x: g.S.x, z: g.S.z, r: 2, av: 1, m, f: () => {} });
      q.t = 1 - falta;
      rolar(1, 0);
      const ok = g.P.perf > 0;
      tiraZona(ZON.indexOf(q));
      fim(m);
      return ok;
    };
    r.perf = rola(0.2) && !rola(0.8);
    g.P.act = null;
    a = poe('Javali', 2, 0);
    a.hp = a.max = 1e6;
    g.D.acc = 1e6;
    RECUO = 0;
    hurt(a, 1);
    const n1 = 1e6 - a.hp;
    g.P.perf = 2;
    hurt(a, 1);
    r.perf = r.perf && 1e6 - a.hp - n1 > n1 * 2 && g.P.perf == 0;
    /* três contra-ataques deixam o chefe tonto */
    const B = spawn(29, g.S.x + 3, g.S.z, 8);
    B.hp = B.max = 1e7;
    B.ag = true;
    for (let i = 0; i < PERFEITA.quebra; i++) {
      g.P.perf = 2;
      hurt(B, 1);
    }
    r.tonto = B.to == PERFEITA.tonto;
    B.gone = 1;
    fim(a);
    RECUO = 0.7;
    /* sequência */
    g.P.seq = 0;
    for (let i = 0; i < 9; i++) contaSeq();
    const nove = bonusSeq();
    g.S.hp = g.D.hp * 0.5;
    contaSeq();
    r.seq = nove > 1.3 && g.S.hp > g.D.hp * 0.7 && g.P.seq == 10;
    anda(SEQ.t + 0.2);
    r.seq = r.seq && !g.P.seq;
    /* quem protege: as outras quase não sentem até ela cair */
    g.S.cp[0] = { e: 2, n: 0 };
    [g.S.x, g.S.z] = CAMP[0].toca;
    anda(0.4);
    const G = daCamp(0, 'guarda'),
      pr = G.find((m) => m.t.prot),
      ou = G.find((m) => !m.t.prot);
    r.prot = !!pr && peso(ou) < 0.2 && peso(pr) == 1;
    kill(pr);
    r.prot = r.prot && peso(ou) == 1;
    limpaCamp();
    /* caiu: volta na entrada do território, protegido */
    g.P.inv = 0;
    fere(1e9);
    anda(3.1);
    r.volta = !g.P.dead && hy(g.S.x - TERR[0].ent[0], g.S.z - TERR[0].ent[1]) < 1 && g.P.inv > 0;
    const h0 = g.S.hp;
    fere(50);
    r.volta = r.volta && g.S.hp == h0;
    Math.random = rnd;
    /* espaço pega tudo em volta de uma vez, */
    for (const q of [...drops]) rmDrop(q);
    g.S.eq = {};
    g.S.inv = [];
    g.S.gold = 0;
    for (let i = 0; i < 4; i++) drop(g.S.x, g.S.z, { gold: 10 });
    drop(g.S.x, g.S.z, { it: g.mk('elmo', 0, 3) });
    grab();
    r.sug = g.S.gold == 40 && !drops.length && g.S.inv[0]?.s == 'elmo';
    /* a pedido do dono: nada de seta, tecla flutuante ou ajuda na tela */
    r.sem =
      !document.querySelector('#guia, #sug, kbd') && !('gd' in g.S) && typeof alvoObjetivo == 'undefined';
    /* 100% raiz: nenhum painel explica como jogar */
    for (const k of Object.keys(VP))
      r.sem =
        r.sem &&
        !/[Aa]rraste|[Cc]lique|Botão direito|Distribuir|Se falhar|guarda relíquias/.test(VP[k].call(VP)[1]);
    g.S.cp = cpSave();
    g.S.cp[0].e = 1;
    r.sem = r.sem && /X \d+, Y \d+/.test(textoObjetivo());
    return r;
  });
  ok('poção: sem espera, e não gasta à toa', r.pot);
  ok('jeitos: foge, longe, cerca, recua, fúria e escudo', !r.jeito.length, r.jeito.join(' | '));
  ok('esquiva perfeita dá contra-ataque e deixa o chefe tonto', r.perf && r.tonto);
  ok('sequência de abates: bônus, cura a cada 10 e acaba', r.seq);
  ok('guarda: quem protege precisa cair primeiro', r.prot);
  ok('caiu: volta na entrada do território, protegido', r.volta);
  ok('espaço pega tudo', r.sug);
  ok('sem seta nem ajuda na tela, objetivo com coordenada', r.sem);
}
/* resistência: joga ao acaso em todo lugar, com som e textos ligados. Nenhum erro pode aparecer */
async function resiste(p, passos = 2600, semente = 7) {
  await p.mouse.click(400, 300);
  await p.waitForFunction(() => AC && Object.keys(BUF).length > 20, null, { timeout: 30000 }).catch(() => {});
  const r = await p.evaluate(
    async ([passos, semente]) => {
      const g = __g,
        erros = new Map();
      let sm = semente,
        fez = '';
      Math.random = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      const t = (nome, f) => {
          try {
            f();
          } catch (e) {
            const k = e.message + ' | ' + (e.stack.split('\n')[1] || '').trim();
            if (!erros.has(k)) erros.set(k, nome + ' ' + fez);
          }
        },
        lugares = [
          ...TERR.slice(0, 6).map((t) => t.ent),
          ...CAMP.flatMap((c) => [c.toca, ...c.ninho.L]),
          ...SPOTC.filter((_, i) => i % 9 == 0).map(([, x, z]) => [x + CAVX, z]),
          ...SPOTS.filter((_, i) => i % 9 == 0).map(([, x, z]) => [x + SERX, z]),
          [0, 6],
          MAMUTE,
        ];
      ren.render = () => {};
      comp && (comp.render = () => {});
      const vai = {
        /* começa por todos os bichos que a campanha põe no mapa: foi onde o ninho travou o jogo */
        camp: () => {
          const k = ri(0, CAMP.length - 1),
            e = ri(0, 5);
          /* um território por vez: os de antes já foram vencidos */
          for (let j = 0; j < k; j++) g.S.cp[j] = { e: 5, n: 0 };
          g.S.cp[k] = { e, n: 0 };
          limpaCamp();
          [g.S.x, g.S.z] =
            e == 1 ? CAMP[k].ninho.L[ri(0, 3)].map((v) => v + 2) : CAMP[k].toca.map((v) => v + 2);
        },
        lugar: () => ([g.S.x, g.S.z] = lugares[ri(0, lugares.length - 1)]),
        hab: () => cast(ri(1, 6), g.S.x + R() * 6 - 3, g.S.z + R() * 6 - 3),
        direito: () => {
          const m = near(g.S.x, g.S.z, 12)[0];
          escolheHab(ri(1, 6));
          mouse = m ? scr(m.x, 1, m.z).slice(0, 2) : [ri(0, 1280), ri(0, 650)];
          usaHab(true);
        },
        mata: () =>
          near(g.S.x, g.S.z, 9)
            .slice(0, 3)
            .forEach((m) => hurt(m, 30, { x: 0, z: 1 })),
        fim: () => near(g.S.x, g.S.z, 9)[0] && kill(near(g.S.x, g.S.z, 9)[0]),
        bravo: () => near(g.S.x, g.S.z, 12).forEach((m) => (m.ag = true)),
        rola: () => rolar(R() - 0.5, R() - 0.5),
        bate: () => ataca(),
        pega: () => grab(),
        poe: () => drop(g.S.x, g.S.z, { it: rndItem(ri(1, 48), R() < 0.3) }),
        veste: () =>
          g.S.inv.filter((i) => !isP(i) && canEq(i))[0] &&
          equip(g.S.inv.filter((i) => !isP(i) && canEq(i))[0]),
        bebe: () => pot(R() < 0.5 ? 'poh' : 'pom'),
        painel: () => open(Object.keys(VP)[ri(0, Object.keys(VP).length - 1)]),
        monta: () => montar(),
        invade: () => R() < 0.1 && invade(),
        cai: () => R() < 0.3 && fere(1e9),
        nivel: () => ((g.S.lvl = ri(1, 50)), calc()),
        move: () => travel(ri(-3, 5)),
        salva: () => aplicaSave(limpaSave(JSON.parse(JSON.stringify(g.S)))),
      };
      g.S.cav = true;
      for (let i = 0; i < passos; i++) {
        g.S.str = g.S.vit = g.S.agi = 300;
        g.S.gold = 1e6;
        g.S.mp = g.D.mp;
        g.S.ag = g.D.ag;
        if (i % 3 == 0) {
          const k = Object.keys(vai);
          fez = i % 60 == 0 ? 'camp' : k[ri(0, k.length - 1)];
          t('ação', vai[fez]);
        }
        g.tm += 0.05;
        t('step', () => step(0.05));
        t('draw', () => draw(0.05));
        t('som', () => sonsMundo(0.05));
        t('ui', () => i % 2 || ui());
        t('seq', pintaSeq);
        t('cursor', () => atualizaCursor());
        if (![g.S.hp, g.S.mp, g.S.x, g.S.z, g.S.gold, g.S.xp].every(Number.isFinite))
          erros.set('número quebrado ' + fez, i);
        if (i % 40 == 0) await new Promise((f) => setTimeout(f));
      }
      const soa = [...new Set([...mobs.map((m) => m.t.k), 'ninho'])].filter((k) => !SOM['b' + k]);
      return {
        e: [...erros].map((x) => x.join(' <- ')),
        soa,
        som: !!AC && Object.keys(BUF).length > 20,
        laco: [...ERROS],
      };
    },
    [passos, semente],
  );
  ok(
    'resistência: ' + passos + ' passos ao acaso sem erro',
    !r.e.length && !r.laco.length && r.som,
    [r.som, ...r.e, ...r.laco].join('\n  '),
  );
  ok('todo bicho do mapa tem voz, até o ninho', !r.soa.length, r.soa.join());
}
/* um erro em uma parte do quadro não para o jogo */
async function naoPara(p) {
  const n = await p.evaluate(async () => {
    const a = tm,
      w = console.error;
    console.error = () => {};
    SOM.bninho = null;
    const s = sonsMundo;
    mobs.unshift(null);
    await new Promise((f) => setTimeout(f, 1200));
    mobs.shift();
    const falhou = ERROS.size;
    const b = tm;
    await new Promise((f) => setTimeout(f, 1200));
    ERROS.clear();
    console.error = w;
    return [falhou > 0, tm > b];
  });
  ok('erro em uma parte não para o jogo', n[0] && n[1], n.join());
}
/* v2.0, em uma quarta página: começo, morte, drop, moradores, sons e música */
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
      g.P.buff = 0;
      g.P.act = null;
    };
    /* o que é pego em cada opção */
    g.S.eq.peito = g.mk('peito', 1);
    limpa();
    g.S.gold = g.S.gem.t = 0;
    drop(0, 30, { gold: 7 });
    drop(0, 30, { gem: 't' });
    drop(0, 30, { it: g.mk('peito', 0) });
    anda(6);
    r.pega = [g.S.gold, g.S.gem.t, g.S.inv.length].join();
    limpa();
    drop(0, 30, { gold: 7 });
    g.S.gold = 0;
    grab();
    r.manual = g.S.gold == 7;
    /* o automático saiu na v3.0: nada dele sobra, nem do save antigo */
    const velho = limpaSave({ v: 3, lvl: 9, au: { pg: 2 }, fx: [3, 40] });
    r.antigo =
      velho.lvl == 9 &&
      !('au' in velho || 'fx' in velho || 'au' in g.S || 'auto' in g.P) &&
      !document.querySelector('#bZ, #bA') &&
      typeof setAuto == 'undefined' &&
      typeof autoStep == 'undefined';
    /* morte */
    limpa();
    g.S.lvl = 10;
    g.S.xp = 900;
    fere(1e9);
    r.morte = g.S.xp == 600 && g.S.lvl == 10 && g.P.dead > 0;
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
    for (let i = 0; i < N; i++) kill({ ...mob });
    drop = d0;
    r.joias = Object.keys(gem).every((k) => Math.abs(gem[k] / N - DROPJ[k].p * MAO) < 0.007);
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
  ok('nada é pego sozinho', r.pega == '0,0,0', r.pega);
  ok('pegar por ordem do jogador continua', r.manual);
  ok('automático removido, e o save antigo abre sem ele', r.antigo);
  ok('morrer tira 1/3 da barra e nunca o nível', r.morte);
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
      atualizaCursor();
      return atualizaCursor.c == CUR_MAO;
    }).every(Boolean);
  });
  ok('mouse em morador ou baú mostra a mão', cur);
  /* mouse de verdade: esquerdo dá o golpe comum, direito usa a habilidade escolhida com 1 a 6 */
  {
    const r = {},
      lugar = await p.evaluate(() => {
        const g = __g,
          [a, b] = g.mobs.filter((m) => m.t.n == 'Javali');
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
        P.treme = P.trava = P.lenta = 0;
        for (let i = 0; i < 60; i++) draw(0.05);
        return [a, b].map((m) => scr(m.x, m.t.s * 1.1, m.z).slice(0, 2));
      });
    const espera = (n, f) =>
      p.waitForFunction(f, null, { timeout: 15000 }).then(
        () => (r[n] = true),
        () => (r[n] = false),
      );
    /* só passar o mouse: nome e nível, sem barra e sem atacar */
    await p.mouse.move(...lugar[0]);
    await espera(
      'nome',
      () =>
        !$('nome').hidden && /^Javali, nível \d+$/.test($('nome').textContent) && $('tg').hidden && !P.tgt,
    );
    /* esquerdo: golpe comum, sem gastar mana, e segurando passa para o próximo */
    await p.mouse.move(...lugar[0]);
    await p.mouse.down();
    await espera('esquerdoBate', () => P.tgt == alv[0] && alv[0].hp < 1e6 && S.mp >= D.mp - 1);
    r.semSel = await p.evaluate(() => $('tg').hidden && !('sel' in P));
    await p.evaluate(() => kill(alv[0]));
    await espera('proximo', () => P.tgt == alv[1]);
    await p.mouse.up();
    /* 1 a 6 escolhem, e escolher não usa */
    r.escolhe = [];
    for (const t of ['1', '2', '3', '4']) {
      await p.keyboard.press(t);
      r.escolhe.push(await p.evaluate(() => habAtual()));
    }
    r.escolhe = r.escolhe.join() == '1,2,3,5' && (await p.evaluate(() => S.mp >= D.mp - 1));
    /* direito: chega perto e usa a escolhida, e só ela */
    await p.keyboard.press('1');
    const onde = await p.evaluate(() => {
      clr();
      P.act = null;
      drops.slice().forEach(rmDrop);
      [S.x, S.z] = [30, 34];
      Object.assign(alv[1], { x: 36, z: 31, hp: 1e6 });
      window.usou = [];
      P.cd.fill(0);
      const c = cast;
      cast = (i, ...a) => {
        const d = hy(alv[1].x - S.x, alv[1].z - S.z),
          v = c(i, ...a);
        if (v) usou.push([i, d]);
        return v;
      };
      for (let i = 0; i < 60; i++) draw(0.05);
      return scr(alv[1].x, alv[1].t.s * 1.1, alv[1].z).slice(0, 2);
    });
    await p.mouse.move(...onde);
    await p.mouse.down({ button: 'right' });
    await espera('direitoUsa', () => usou.length > 1 && alv[1].hp < 1e6);
    await p.mouse.up({ button: 'right' });
    r.soEla = await p.evaluate(() => usou.every(([i, d]) => i == 1 && d < 5));
    /* nível 1, sem habilidade: o direito dá o golpe comum */
    r.nivel1 = await p.evaluate(() => {
      const nv = S.lvl;
      S.lvl = 1;
      clr();
      mouse = scr(alv[1].x, alv[1].t.s * 1.1, alv[1].z).slice(0, 2);
      usaHab(true);
      const v = P.tgt == alv[1] && !P.hab;
      S.lvl = nv;
      return v;
    });
    /* arrastar na barra troca a tecla, e save estranho volta ao padrão */
    const bt = async (k) => {
      const c = await p.locator(`#sk [data-k="${k}"]`).boundingBox();
      return [c.x + 20, c.y + 20];
    };
    await p.evaluate(() => ui());
    await p.mouse.move(...(await bt(6)));
    await p.mouse.down();
    await p.mouse.move(...(await bt(3)), { steps: 5 });
    await p.mouse.move(...(await bt(1)), { steps: 5 });
    await p.mouse.up();
    r.troca = await p.evaluate(
      () =>
        S.oh.join() == '6,2,3,5,4,1' &&
        limpaSave({ v: 3, oh: [1, 1, 2], hab: 99 }).oh.join() == '1,2,3,5,4,6',
    );
    await p.evaluate(() => (S.oh = ordemHab()));
    const mau = Object.keys(r).filter((k) => !r[k]);
    ok('mouse: esquerdo ataca, direito usa a habilidade escolhida em 1 a 6', !mau.length, mau.join());
    await p.evaluate(() => {
      clr();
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
    open('ajustes');
    const v0 = g.S.vm;
    document.querySelector('#pn [data-mu="+"]').click();
    document.querySelector('#pn [data-mu="+"]').click();
    document.querySelector('#pn [data-mu="-"]').click();
    r.vol = g.S.vm == v0 + PASSOVOL;
    for (let i = 0; i < 12; i++) document.querySelector('#pn [data-mu="-"]').click();
    musica(0.01);
    r.zero = g.S.vm == 0 && MU === null;
    g.S.vm = VOLM;
    open('ajustes');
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
    /* o jogo não pode pedir a mesma música no meio: ela só avisa quem pediu por último */
    paraMusica();
    pausaM = 1e9;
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
  const [p, p2, p3, p4, p5] = await Promise.all([abre(), abre(), abre(), abre(), abre()]);
  const outra = Promise.all([novos(p2), caverna(p3), bot(p4), campanhas(p5)]);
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
    roda(60);
    r.parado = g.S.kills == 0 && g.S.hp > 0;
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
  ok('parado, o cavaleiro não luta sozinho', r.parado);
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
    g.S.x = -1;
    g.S.z = 18;
    g.P.dead = 0;
    const z = g.S.z;
    KD.s = true;
    for (let i = 0; i < 20; i++) g.step(0.05);
    KD.s = false;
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
    g.S.lvl = 15;
    g.S.ms = { i: cv1, n: 0 };
    for (let k = 0; k < MISSOES[cv1].q; k++) contaMissao({ t: MOB[MISSOES[cv1].m] });
    missoes();
    r.cv = g.S.cav && g.S.ms?.i != cv1 && feita(cv1);
    const anda = () => {
      g.S.x = -1;
      g.S.z = 26;
      g.P.rt = 0;
      /* o teste anterior pode ter deixado o cavaleiro caído */
      g.P.dead = 0;
      g.S.hp = g.D.hp;
      limpaEfeitos();
      KD.s = true;
      for (let i = 0; i < 20; i++) g.step(0.05);
      KD.s = false;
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
  /* habilidade travada não aparece na barra */
  const so = await p.evaluate(() => {
    const nv = S.lvl;
    S.lvl = 1;
    ui();
    const n = [...document.querySelectorAll('#sk [data-k]')].filter((b) => !b.hidden).length;
    S.lvl = 50;
    ui();
    return [n, [...document.querySelectorAll('#sk [data-k]')].every((b) => !b.hidden), ((S.lvl = 50), nv)];
  });
  ok('barra mostra só as habilidades liberadas', so[0] == 0 && so[1]);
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
  ok('teclado anda', t.joy);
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
  /* botão direito no item faz o que o painel pede, e nada de celular sobrou */
  const dois = await p.evaluate(() => {
    const g = __g,
      r = {},
      toca = (i) =>
        document
          .querySelector(`#pn [data-i="${i.id}"]`)
          .dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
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
    r.sem =
      !document.querySelector('#rap, #jy, #ta, #bR, [data-tq]') && !('tq' in limpaSave({ v: 3, tq: true }));
    return r;
  });
  ok(
    'botão direito: equipa, tira, vende e guarda',
    dois.equipa && dois.tira && dois.vende && dois.guarda,
    JSON.stringify(dois),
  );
  ok('controles de celular removidos', dois.sem);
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
  await luta(await abre());
  const pr = await abre();
  await resiste(pr);
  await naoPara(await abre());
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
