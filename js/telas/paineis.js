/* painéis */
let ssel = null;
let aba2 = 0,
  msAba = 0;
const emLoja = () => pan == 'loja' || pan == 'tudo',
  produtos = () => (pan == 'tudo' ? LOJA2(aba2) : SHOP());
function buy(n) {
  const h = produtos()[ssel];
  if (!h || S.gold < h.c * n) return;
  if (isP(h.i)) {
    const l = addPot(h.i.s, h.i.t, n);
    if (l) log('Mochila cheia.', '#ff9a8d');
    n -= l;
  } else if (!store(mk(h.i.s, h.i.t, 0, h.i.w ? { w: h.i.w } : {}))) return log('Mochila cheia.', '#ff9a8d');
  S.gold -= h.c * n;
  toca('moeda') || snd(800, 0.08, 'triangle', 0.06, 1000);
  upd();
}
function sell(i) {
  const g = price(i);
  S.gold += g;
  del(i);
  sel = fsel = null;
  log('Vendeu ' + nm(i) + ' por ' + fmt(g) + ' moedas', '#ffd76b');
  toca('moeda') || snd(900, 0.1, 'triangle', 0.07, 1300);
  upd();
}
let pan = null,
  sel = null,
  fsel = null,
  msg = '';
const detG = (k) =>
  `<div class="det"><p><b style="color:${GEM[k].c}">${GEM[k].n}</b></p><p>${GD[k]}</p><p class="mut">Você tem ${fmt(S.gem[k])}.</p>`;
/* ficha de um produto da loja */
const detP = (x) => det(x.i).replace(' ×1', '');
const ic = (i, x = '') =>
  `<button class="it ${i.u ? 'rel uni' : i.rel ? 'rel' : ''} ${sel == i.id || fsel == i.id ? 'sel' : ''}" data-i="${i.id}" aria-label="${nm(i)}" ${x}>${isv(i)}<em>${isP(i) ? i.q : i.l ? '+' + i.l : ''}</em></button>`;
const all = () => [...S.inv, ...Object.values(S.eq), ...S.bau.flat()],
  find = (id) => all().find((i) => i.id == id);
const has = (c) => Object.keys(c).every((k) => (k == 'g' ? S.gold >= c.g : S.gem[k] >= c[k]));
const pay = (c) => {
  for (const k in c) k == 'g' ? (S.gold -= c.g) : (S.gem[k] -= c[k]);
};
const ctx = (c) =>
  Object.keys(c)
    .map((k) => (k == 'g' ? fmt(c.g) + ' moedas' : c[k] + ' ' + GEM[k].n))
    .join(', ');
const del = (i) => {
  const k = S.inv.indexOf(i);
  if (k >= 0) S.inv.splice(k, 1);
  else delete S.eq[where(i)];
};
function refine(i) {
  const c = cost(i);
  if (i.l >= 11 || !has(c)) return;
  const p = chance(i);
  pay(c);
  if (R() < p) {
    i.l++;
    msg = `<p class="ok">Deu certo: ${nm(i)}</p>`;
    toca('forja') || chord([500, 700, 1000]);
    if (i.l >= 9) {
      big(nm(i) + '!');
      toca('brilha');
    }
  } else if (i.l >= 9) {
    const n = pedacos(i);
    S.ped += n;
    msg = `<p class="no">Quebrou: ${nm(i)}. Sobraram ${n} pedaços.</p>`;
    del(i);
    sel = fsel = null;
    big('Quebrou…');
    toca('quebra') || snd(200, 0.7, 'sawtooth', 0.1, 30);
  } else {
    i.l = queda(i);
    msg = `<p class="no">Falhou: caiu para +${i.l}.</p>`;
    toca('falha') || snd(220, 0.4, 'sawtooth', 0.08, 60);
  }
  upd();
}
function sap(i) {
  if (!S.gem.s || (i.o || 0) >= 4 || acc(i) || isP(i)) return;
  S.gem.s--;
  if (R() < chLife()) {
    i.o = (i.o || 0) + 1;
    msg = '<p class="ok">Adicional subiu.</p>';
    toca('brilha') || chord([500, 800]);
  } else {
    i.o = 0;
    msg = '<p class="no">Falhou: o adicional zerou.</p>';
    toca('falha') || snd(220, 0.4, 'sawtooth', 0.08, 60);
  }
  upd();
}
/* desmanchar vira pedaços; pedaços viram joia */
function desmancha(L) {
  L = L.filter((i) => S.inv.includes(i) && !isP(i));
  const n = L.reduce((a, i) => a + pedacos(i), 0);
  if (!n) {
    msg = '<p class="mut">Nada comum para desmanchar.</p>';
    return show();
  }
  L.forEach(del);
  S.ped += n;
  fsel = sel = null;
  msg = `<p class="ok">${L.length > 1 ? L.length + ' itens viraram' : 'Virou'} ${n} ${n > 1 ? 'pedaços' : 'pedaço'}.</p>`;
  toca('quebra') || snd(260, 0.3, 'sawtooth', 0.06, 90);
  upd();
}
function juntaPedacos(k) {
  if (!Object.hasOwn(JUNTA, k) || S.ped < JUNTA[k]) return;
  S.ped -= JUNTA[k];
  S.gem[k]++;
  msg = `<p class="ok">Fez 1 ${GEM[k].n}.</p>`;
  toca('joia');
  upd();
}
function trocaRel(i) {
  const c = i.rel && trocaC(i);
  if (!c || !has(c)) return;
  pay(c);
  i.rel = sorteiaRel(i.rel);
  msg = `<p class="ok">Novo bônus: ${RELS[i.rel]}</p>`;
  toca('forja') || chord([500, 800]);
  upd();
}
const gemOk = (k, i) =>
  i &&
  !isP(i) &&
  S.gem[k] > 0 &&
  (k == 's' ? !acc(i) && (i.o || 0) < 4 : k == 't' ? i.l < 6 : k == 'r' ? i.l > 5 && i.l < 9 : 0);
function useGem(k, i) {
  if (!gemOk(k, i))
    return log(
      k == 'n' ? 'A Chaos é usada na forja da Zefa.' : 'Essa joia não serve nesse item agora.',
      '#ff9a8d',
    );
  sel = null;
  k == 's' ? sap(i) : refine(i);
  log(msg.replace(/<[^>]+>/g, ''), msg.includes('ok') ? '#5fd3c0' : '#ff9a8d');
}
/* valor mostrado: na arma, já com o estilo */
const vd = (i) => (i.s == 'arma' ? Math.round(val(i) * est(i).dano) : val(i));
const det = (i) => {
  if (i.s == 'tel')
    return `<div class="det"><p><b>${nm(i)}</b> ×${i.q}</p><p>Leva você na hora para a vila.</p>`;
  if (isP(i))
    return `<div class="det"><p><b>${nm(i)}</b> ×${i.q}</p><p>Recupera ${i.s == 'poh' ? POTV[i.t].f + ' + ' + Math.round(POTV[i.t].p * 100) + '% da vida' : Math.floor(POT[i.t].f * 0.5) + ' + ' + Math.round(POT[i.t].p * 100 + 10) + '% da mana'}</p>`;
  const e = !!where(i),
    o = S.eq[slotOf(i)];
  return `<div class="det"><p><b ${i.u ? `style="color:${UNIC}"` : i.rel ? 'style="color:#7dffb0"' : ''}>${i.u ? 'Único: ' : i.rel ? 'Relíquia: ' : ''}${nm(i)}</b></p><p>${i.s == 'arma' ? 'Dano' : i.s == 'anel' ? 'Vida máxima %' : i.s == 'colar' ? 'Dano %' : 'Defesa'} ${vd(i)}${!e && o ? ` <span class="${vd(i) >= vd(o) ? 'ok' : 'no'}">(${vd(i) >= vd(o) ? '+' : ''}${vd(i) - vd(o)} que o atual)</span>` : ''}</p>${i.w ? `<p>${est(i).d}</p>` : ''}${i.u ? `<p style="color:${UNIC}">${UNICO[i.u].d}</p>` : ''}${i.s == 'manto' ? `<p>+${12 + i.l * 2}% de dano e anda mais rápido</p>` : ''}${i.o ? `<p style="color:#a6e36b">Adicional: +${i.o * 4} de ${i.s == 'arma' ? 'dano' : 'defesa'}</p>` : ''}${i.luck ? '<p class="ok">Sorte: +5% de crítico, refino mais seguro</p>' : ''}${i.rel ? `<p style="color:#7dffb0">${RELS[i.rel]}</p>` : ''}<p class="${canEq(i) ? 'mut' : 'no'}">${reqS(i) ? 'Pede força ' + reqS(i) + (reqA(i) ? ' e agilidade ' + reqA(i) : '') : 'Sem requisito'}</p>`;
};
const refB = (i) =>
  i.l >= 11
    ? '<p class="ok">Refino máximo.</p>'
    : `<p class="mut">+${i.l + 1}: ${Math.round(chance(i) * 100)}% de chance. Gasta ${ctx(cost(i))}. ${chance(i) >= 1 ? '' : i.l < 9 ? `Se falhar, cai para +${queda(i)}.` : `Se falhar, quebra e sobram ${pedacos(i)} pedaços.`}</p>`;
const GD = {
  t: '+1 ao +6, nunca falha',
  r: '+7 ao +9, pode cair',
  n: 'forja: +10, +11 e manto',
  s: 'adicional +4, até +16',
};
const gems = () =>
  `<div class="gm">${Object.keys(GEM)
    .map(
      (k) =>
        `<button class="gem" data-g="${k}" aria-label="${GEM[k].n}: ${GD[k]}">${gsv(k)}<em>${S.gem[k]}</em></button>`,
    )
    .join('')}</div><p class="mut">Arraste a joia em cima do item: ${Object.keys(GEM)
    .slice(0, 2)
    .concat('s')
    .map((k) => `<b style="color:${GEM[k].c}">${GEM[k].n}</b> ${GD[k]}`)
    .join('; ')}.</p>`;
const grid = (L = S.inv, id = 'gr') =>
  `<div id="${id}" class="gr">${L.map((i) => ic(i, `style="left:${i.gx * 12.5}%;top:${i.gy * 12.5}%"`)).join('')}</div>`;
let bpg = 0;
const maisBau = () => BAUMAIS[S.bau.length - 3] && preco(BAUMAIS[S.bau.length - 3]);
const inB = (i) => S.bau[bpg].includes(i);
function putIn(i, L, x, y) {
  const F = S.inv.includes(i) ? S.inv : S.bau[bpg];
  if (isP(i)) {
    for (const o of L)
      if (o !== i && o.s == i.s && o.t == i.t && o.q < 100 && (F !== L || (o.gx == x && o.gy == y))) {
        const a = Math.min(i.q, 100 - o.q);
        o.q += a;
        i.q -= a;
      }
    if (!i.q) {
      F.splice(F.indexOf(i), 1);
      return true;
    }
  }
  const p = x !== undefined && free(i, x, y, L) ? [x, y] : F === L ? null : fit(i, L);
  if (!p) return false;
  [i.gx, i.gy] = p;
  if (F !== L) {
    F.splice(F.indexOf(i), 1);
    L.push(i);
  }
  return true;
}
function swapB(i) {
  const g = inB(i);
  if (!putIn(i, g ? S.inv : S.bau[bpg]))
    log(g ? 'Mochila cheia.' : 'Esta página do baú está cheia.', '#ff9a8d');
  else somItem(i) || snd(400, 0.06, 'triangle', 0.06, 560);
  sel = null;
  upd();
}
/* área do item escolhido: aviso, botões e ficha, sempre nesta ordem e com a mesma altura (css), para nada sair do lugar */
const inf = (bts, h, vazio) =>
  `<div class="inf"><div class="avi">${msg == 'rs' || msg == 'zr' ? '' : msg}</div><div class="row bts">${bts}</div>${h ? h + '</div>' : `<p class="mut">${vazio}</p>`}</div>`;
const VP = {
  bau: () => {
    let i = find(sel);
    if (i && where(i)) i = null;
    return [
      'Baú',
      `<div class="row"><b class="pag" style="flex:1">Página</b>${S.bau.map((_, n) => `<button data-u="${n}" class="${bpg == n ? 'on' : ''}">${n + 1}</button>`).join('')}${maisBau() ? `<button data-a="bpg" ${S.gold < maisBau() ? 'disabled' : ''}>Nova: ${fmt(maisBau())}</button>` : ''}</div>` +
        grid(S.bau[bpg], 'gb') +
        inf(
          `<button data-a="mvb" ${i ? '' : 'disabled'}>${i && inB(i) ? 'Retirar' : 'Guardar'}</button>`,
          i && det(i),
          'Arraste de um lado para o outro. Botão direito (no celular, dois toques) move direto.',
        ) +
        '<!--|-->' +
        `<div class="row"><b style="flex:1">Mochila</b><button data-a="gall">Guardar tudo</button></div>` +
        grid() +
        '<p class="mut">Guardar tudo deixa as poções e os pergaminhos com você.</p>',
    ];
  },
  ficha: () => [
    'Ficha',
    `<p>Nível <b class="ok">${S.lvl}</b>, pontos livres: <b class="ok">${S.pts}</b></p>` +
      [
        [
          'str',
          'Força',
          `dano: Força ÷ 5,5 até Força ÷ 3,7`,
          '+10 dá cerca de +2 a +3 de dano e libera itens',
        ],
        [
          'agi',
          'Agilidade',
          'defesa: Agilidade ÷ 3,5',
          '+10 dá +3 de defesa, +12 de precisão e 4% de velocidade',
        ],
        ['vit', 'Vitalidade', 'vida: 5 por ponto', '+10 dá +50 de vida'],
        ['ene', 'Energia', 'mana: 2,5 por ponto', '+10 dá +25 de mana e +3% nas habilidades'],
      ]
        .map(
          ([k, n, d, x]) =>
            `<div class="row"><span><b>${n} ${S[k]}</b><br><small class="mut">${d}<br>${x}</small></span>${[1, 10, 100].map((q) => `<button data-s="${k}" data-n="${q}" ${S.pts >= (q > 10 ? q : 1) ? '' : 'disabled'}>+${q}</button>`).join('')}</div>`,
        )
        .join('') +
      `<p class="mut">Cada nível dá 5 pontos; do 31 em diante, 6.</p><!--|-->` +
      `<div class="det"><p>Dano: ${D.min} a ${D.max}</p><p>Precisão: ${fmt(D.acc)}</p><p>Defesa: ${D.def}${D.full ? ' (conjunto completo, +12%)' : ''}</p><p>Vida: ${D.hp}, mana: ${D.mp}</p><p>${D.run ? 'Correndo' : 'Andando: bota +' + BOTA_CORRE + ' ou mais faz correr'}</p><p>Ataques por segundo: ${D.as.toFixed(2).replace('.', ',')}</p><p>Crítico: ${Math.round(D.crit * 100)}%, esquiva: ${Math.round(D.dodge * 100)}%</p><p>Abates: ${fmt(S.kills)}</p></div><div class="row"><button data-a="livro">Livro de caça (L)</button></div><h2 style="font-size:24px">Reset</h2><p>No nível ${RESET}, volta ao nível 1 e zera os atributos. Fica com os itens e ganha 100 pontos por reset. Cada reset deixa os monstros mais fortes e os prêmios ${MUNDO.premio * 100}% maiores.</p><button data-a="reset" ${S.lvl < RESET ? 'disabled' : ''}>${msg == 'rs' ? 'Confirmar reset' : 'Resetar'}</button>` +
      (BOTOES_NIVEL
        ? `<h2 style="font-size:24px">Teste</h2><div class="row">${[1, 10].map((n) => `<button data-lv="${n}" ${S.lvl < RESET ? '' : 'disabled'}>+${n} ${n > 1 ? 'níveis' : 'nível'}</button>`).join('')}<button data-a="m100" class="${MELHORA_100 ? 'on' : ''}">Refino 100%</button></div>`
        : ''),
  ],
  mochila: () => {
    const i = find(sel),
      sl = (k, n) => {
        const e = S.eq[k];
        return e ? ic(e, `data-e="${k}"`) : `<button data-e="${k}" class="mut">${n}</button>`;
      };
    return [
      'Personagem',
      `<div id="doll"><div>${sl('elmo', 'Elmo')}${sl('peito', 'Peito')}${sl('calca', 'Calça')}${sl('luvas', 'Luvas')}${sl('botas', 'Botas')}</div><div id="pvw"></div><div>${sl('arma', 'Arma')}${sl('escudo', 'Escudo')}${sl('manto', 'Manto')}${sl('colar', 'Colar')}${sl('anel1', 'Anel')}${sl('anel2', 'Anel')}</div></div>` +
        inf(
          !i
            ? ''
            : isP(i)
              ? '<button data-a="use">Usar</button><button data-a="drop">Largar</button><span>Atalho</span>' +
                TECLAS.map(
                  (k, n) =>
                    `<button data-at="${n}" class="${S.atl[n] == chaveP(i) ? 'on' : ''}">${k}</button>`,
                ).join('')
              : (where(i)
                  ? '<button data-a="uneq">Tirar</button>'
                  : `<button data-a="eq" ${canEq(i) ? '' : 'disabled'}>Equipar</button>`) +
                `<button data-a="drop" ${where(i) ? 'disabled' : ''}>Largar</button><button data-a="ref" ${i.l < 9 && has(cost(i)) ? '' : 'disabled'}>Refinar</button><button data-a="opt" title="${chLife() * 100}% de chance de +4 no adicional, até +16.${chLife() < 1 ? ' Se falhar, zera.' : ''}" ${!acc(i) && S.gem.s && (i.o || 0) < 4 ? '' : 'disabled'}>Life (${chLife() * 100}%)</button>`,
          i &&
            det(i) + (isP(i) ? '' : refB(i) + (i.l > 8 && i.l < 11 ? '<p class="mut">Só na forja.</p>' : '')),
          'Arraste para equipar, mover ou jogar no chão. Botão direito (no celular, dois toques) equipa ou usa. Poção e pergaminho também vão para os atalhos.</p><p class' +
            gems()
              .split('<p class')[1]
              .replace(/<\/p>$/, ''),
        ) +
        '<!--|-->' +
        gems().split('<p class')[0] +
        grid() +
        `<p><b>${fmt(S.gold)}</b> moedas</p>`,
    ];
  },
  auto: () => {
    const A = S.au,
      ch = (k, t) =>
        `<div class="row"><span>${t}</span><button data-t="${k}" class="${A[k] ? 'on' : ''}">${A[k] ? 'Sim' : 'Não'}</button></div>`,
      op = (k, t, v, f) =>
        `<p>${t}</p><div class="row">${v.map((x) => `<button data-o="${k}" data-v="${x}" class="${A[k] == x ? 'on' : ''}">${f(x)}</button>`).join('')}</div>`,
      pc = (x) => x + '%';
    return [
      'Ajustes',
      `<p>Gráficos</p><div class="row">${['Leve', 'Médio', 'Bonito'].map((n, i) => `<button data-q="${i}" class="${Qv == i ? 'on' : ''}">${n}</button>`).join('')}<button data-sv="1">Exportar / importar save</button></div><div class="row"><span>Analógico e botões na tela</span><button data-tq="1" class="${toqueLigado() ? 'on' : ''}">${toqueLigado() ? 'Sim' : 'Não'}</button></div><div class="row"><span>Som</span><button data-mu="e" class="${S.mute ? '' : 'on'}">Efeitos</button><button data-mu="m" class="${S.mus ? 'on' : ''}">Música</button></div><div class="row"><span>Volume da música</span><button data-mu="-" aria-label="Diminuir"${S.vm ? '' : ' disabled'}>−</button><b style="width:3em;text-align:center">${S.vm}%</b><button data-mu="+" aria-label="Aumentar"${S.vm < 100 ? '' : ' disabled'}>+</button></div><h2 style="font-size:24px">Automático</h2><p>Posição</p><div class="row"><button data-f="0" class="${A.fix ? '' : 'on'}">Livre</button><button data-f="1" class="${A.fix ? 'on' : ''}">Fixa</button><button data-f="2">Salvar aqui (P)</button></div><p class="mut">${A.fix ? (S.fx ? 'Fixa em ' + onde(...S.fx) + ': você pode andar, e depois ele volta para lá.' : 'Nenhuma posição salva ainda. Vá até o ponto e clique em Salvar aqui.') : 'Livre: ande quanto quiser, ele caça onde você parar e não volta.'}</p>` +
        op('hp', 'Tomar poção de vida abaixo de', [30, 50, 70], pc) +
        op('mp', 'Tomar poção de mana abaixo de', [15, 25, 50], pc) +
        '<!--|-->' +
        op('r', 'Distância da caça', [8, 15, 25], (x) => (x == 8 ? 'Perto' : x == 15 ? 'Média' : 'Longe')) +
        `<p>Habilidades que ele usa</p><div class="row hab">${[
          ['s1', 1],
          ['s2', 2],
          ['k5', 5],
          ['s4', 4],
          ['k6', 6],
        ]
          .map(([k, i]) => `<button data-t="${k}" class="${A[k] ? 'on' : ''}">${SK[i].n}</button>`)
          .join('')}</div>` +
        ch('s5', 'Esquivar dos avisos no chão') +
        op('pg', 'Pegar o que cai', [0, 1, 2], (x) => ['Nada', 'Só o que vale', 'Tudo'][x]) +
        ch('stock', 'Comprar poção na vila e voltar') +
        ch('sell', 'Vender comuns quando for à vila') +
        ch('back', 'Voltar ao ponto depois de morrer') +
        `<div class="row zer"><span>${msg == 'zr' ? '<b class="no">Apaga nível, itens, moedas e baú. Não dá para voltar.</b>' : 'Apagar tudo e começar do zero'}</span><button data-a="zero">${msg == 'zr' ? 'Confirmar: apagar tudo' : 'Zerar o jogo'}</button></div>`,
    ];
  },
  livro: () => {
    const tq = document.body.classList.contains('tq'),
      tot = BONUS.map((b) => `+${Math.round((livro(b.k) - 1) * 100)}% de ${b.n}`).join(', '),
      L = MOB.map((m, i) => {
        const e = estrelas(i),
          q = metaLivro(i),
          n = S.liv[i] || 0,
          b = BONUS[i % 5];
        return `<div class="lvr"><span><b>${m.n}</b><small class="mut">+${b.p * 100}% de ${b.n} por ★</small></span><small>${fmt(n)}${e < 3 ? ' / ' + fmt(q[e]) : ''}</small><i>${'★'.repeat(e)}<s>${'★'.repeat(3 - e)}</s></i></div>`;
      });
    return [
      'Livro de caça',
      `<p class="lvt">Abates dão estrelas, e cada estrela um bônus para sempre, que o reset não apaga.${tq ? ` <b>Total: ${tot}.</b>` : ''}</p>` +
        L.slice(0, Math.floor(L.length / 2)).join('') +
        '<!--|-->' +
        (tq ? '' : `<p class="lvt">Total: ${tot}.</p>`) +
        L.slice(Math.floor(L.length / 2)).join(''),
    ];
  },
  viajar: () => [
    'Mover',
    `<p><b>${fmt(S.gold)}</b> moedas</p><div class="row"><span>Vila</span><button data-w="-1">Ir de graça</button></div>` +
      MOB.map((m, t) => [m, t])
        .filter(([m]) => !m.boss && !m.gd && !m.cav && !m.ser)
        .map(
          ([m, t], n) =>
            `<div class="row"><span>${m.n}<br><small class="mut">nível ${m.l}, ${m.ag ? 'ataca primeiro' : 'passivo'}, pede nível ${Math.max(1, m.l - 3)}<br>X ${cx(SPOT.find((s) => s[0] == t)[1])}, Y ${cx(SPOT.find((s) => s[0] == t)[2])}</small></span><button data-w="${t}" ${S.gold < preco(m.l * 15) || S.lvl < m.l - 3 ? 'disabled' : ''}>${preco(m.l * 15)}</button></div>${n == 4 ? '<!--|-->' : ''}`,
        )
        .join('') +
      [
        ['Caverna', SPOTC, BOCA, 'mais joias', -2],
        ['Serra Nevada', SPOTS, PASSO, 'mais moedas e itens', -3],
      ]
        .map(
          ([n, L, b, d, w]) =>
            `<div class="row"><span>${n}<br><small class="mut">nível ${CAVN} a ${Math.max(...L.map((s) => s[3]))}, ${d}, pede nível ${CAVN}<br>X ${cx(b.p[0])}, Y ${cx(b.p[1])}</small></span><button data-w="${w}" ${S.gold < preco(CAVN * 15) || S.lvl < CAVN ? 'disabled' : ''}>${preco(CAVN * 15)}</button></div>`,
        )
        .join(''),
  ],
  missao: () => {
    const a = missao(),
      L = MISSOES.map((q, i) => [q, i]).filter(([q]) => abaMissao(q) == msAba && !(q.cav && S.cav));
    return [
      'Bento, o caçador',
      `<div class="mat">${
        a
          ? `<div class="det"><p><b>${tituloMissao(a)}</b><br><small class="mut">${missaoPronta() ? 'Missão cumprida.' : 'Agora: ' + textoMissao() + '.'}</small></p><div class="row"><button data-ms="ok" ${missaoPronta() ? '' : 'disabled'}>Receber recompensa</button>${missaoPronta() ? '' : '<button data-ms="no">Desistir</button>'}</div></div>`
          : '<p>Escolha uma missão. Dá para repetir quantas vezes quiser, menos a do cavalo. As joias grandes são da primeira vez. Dão também um item de +0 a +6.</p>' +
            msg
      }</div>` +
        `<div class="row abas">${MSABAS.map((n, i) => `<button data-ma="${i}" class="${msAba == i ? 'on' : ''}">${n}</button>`).join('')}</div>` +
        L.map(
          ([q, i], n) =>
            `<div class="row"><span><b>${tituloMissao(q)}</b><br><small class="mut">pede nível ${nivelMissao(q)}${q.tipo ? '. ' + ESPECIAL[q.tipo][1] : ', ' + ondeMob(q.m)}<br>${premioMissao(q)}</small></span><button data-ms="${i}" class="${S.ms?.i == i ? 'on' : ''}" ${S.ms || S.lvl < nivelMissao(q) ? 'disabled' : ''}>${S.ms?.i == i ? 'Ativa' : 'Aceitar'}</button></div>${n == (L.length > 5 ? 2 : 1) ? '<!--|-->' : ''}`,
        ).join(''),
    ];
  },
  tudo: () => VP.loja(),
  loja: () => {
    const i = S.inv.find((i) => i.id == sel),
      h = produtos()[ssel];
    return [
      pan == 'tudo' ? 'Nina, a colecionadora' : 'Tonho, o mercador',
      `<p><b>${fmt(S.gold)}</b> moedas</p>${pan == 'tudo' ? `<div class="row abas">${ABAS.map((a, n) => `<button data-ab="${n}" class="${aba2 == n ? 'on' : ''}">${a}</button>`).join('')}</div>` : ''}<div class="sh">${produtos()
        .map(
          (x, n) =>
            `<button data-h="${n}" class="${ssel === n ? 'sel' : ''}" aria-label="${nm(x.i)}">${isv(x.i)}${fmt(x.c)}</button>`,
        )
        .join('')}</div>` +
        inf(
          h
            ? (isP(h.i) ? [1, 10, 50] : [1])
                .map(
                  (n) =>
                    `<button data-y="${n}" ${S.gold < h.c * n ? 'disabled' : ''}>Comprar ${n > 1 ? n : ''}</button>`,
                )
                .join('')
            : i
              ? `<button data-a="sell">Vender por ${fmt(price(i))}</button>`
              : '',
          h ? detP(h) : i && det(i),
          'Para vender, arraste o item até a banca ou clique nele com o botão direito (no celular, dois toques). Para comprar, clique no produto.',
        ) +
        '<!--|-->' +
        grid() +
        `<div class="row"><button data-a="junk">Vender comuns</button><small class="mut">guarda relíquias, sorte, adicional e +4 ou mais</small></div>`,
    ];
  },
  forja: () => {
    let i = find(fsel);
    if (i && isP(i)) i = null;
    return [
      'Zefa, a ferreira',
      `<p><b>${fmt(S.gold)}</b> moedas, <b>${fmt(S.ped)}</b> pedaços. ${MELHORA_100 ? 'Modo de teste: nada falha.' : 'A partir do +10, o que falha quebra.'}</p>` +
        gems().split('<p class')[0] +
        `<div class="row jun"><span>Juntar pedaços</span>${Object.keys(JUNTA)
          .map(
            (k) =>
              `<button data-ju="${k}" title="${JUNTA[k]} pedaços viram 1 ${GEM[k].n}" ${S.ped < JUNTA[k] ? 'disabled' : ''}>${GEM[k].n} ${JUNTA[k]}</button>`,
          )
          .join('')}</div>` +
        inf(
          `<button data-a="fref" ${i && i.l < 11 && has(cost(i)) ? '' : 'disabled'}>Refinar</button><button data-a="man" ${i && i.s != 'manto' && !acc(i) && i.l >= 4 && S.gem.n ? '' : 'disabled'}>Fazer manto</button><button data-a="sell" ${i && S.inv.includes(i) ? '' : 'disabled'}>Vender${i && S.inv.includes(i) ? ' ' + fmt(price(i)) : ''}</button></div><div class="row bts"><button data-a="desm" ${i && S.inv.includes(i) ? '' : 'disabled'}>Desmanchar${i && S.inv.includes(i) ? ': ' + pedacos(i) + ' pedaços' : ''}</button><button data-a="trel" title="Sorteia outro bônus para a relíquia" ${i?.rel && has(trocaC(i)) ? '' : 'disabled'}>Trocar bônus</button>`,
          i &&
            det(i) +
              refB(i) +
              (i.rel ? `<p class="mut">Trocar o bônus da relíquia gasta ${ctx(trocaC(i))}.</p>` : '') +
              (i.s != 'manto' && !acc(i)
                ? `<p class="mut">Manto de Urze: sacrifica este item e 1 Chaos. ${i.l < 4 ? 'O item precisa ser +4 ou mais.' : mch(i) + '% de chance' + (MELHORA_100 ? '.' : '; se falhar, perde os dois.')}</p>`
                : ''),
          'Escolha o item.',
        ) +
        `<!--|--><div id="eq">${Object.values(S.eq)
          .map((i) => ic(i))
          .join('')}</div>` +
        grid() +
        `<div class="row"><button data-a="dcom">Desmanchar comuns</button><small class="mut">guarda relíquias, sorte, adicional e +4 ou mais</small></div>`,
    ];
  },
};
function open(k) {
  $('tip').style.display = 'none';
  const antes = pan;
  pan = pan == k ? null : k;
  toca(pan ? (k == 'bau' ? 'bau' : 'abre') : antes == 'bau' ? 'baufecha' : 'fecha');
  sel = fsel = ssel = null;
  msg = '';
  show();
}
let pdn = false,
  dirty = false;
function show() {
  if (pdn) {
    dirty = true;
    return;
  }
  const e = $('pn');
  e.style.display = pan ? 'block' : 'none';
  if (!pan) return (altP.k = '');
  e.dataset.p = pan;
  const [t, h] = VP[pan]();
  e.innerHTML = `<div id="pi"><header><h2>${t}</h2><button data-a="x">Fechar</button></header><div class="c2">${h
    .split('<!--|-->')
    .map((x) => `<div>${x}</div>`)
    .join('')}</div></div>`;
  const v = $('pvw');
  if (v) v.replaceWith(pcv);
  telaBaixa();
  /* celular deitado: o item escolhido ganha a coluna do meio */
  const fi = document.body.classList.contains('bx') && e.querySelector('.inf');
  if (fi) {
    const c = document.createElement('div');
    fi.parentElement.after(c);
    c.append(fi);
    if ($('eq')) c.previousElementSibling.append($('eq'));
  }
  /* texto comprido demais (relíquia com tudo) diminui a letra em vez de empurrar o resto */
  const f = e.querySelector('.inf'),
    u = f?.lastElementChild;
  for (let n = 16; n > 11 && u && u.offsetTop + u.offsetHeight > f.offsetTop + f.clientHeight; n--)
    u.style.fontSize = n + 'px';
  fitP();
}
/* a altura do painel só pode crescer enquanto ele está aberto: assim a escala não muda a cada clique */
let altP = { k: '', h: 0 };
/* celular deitado: painel de tela inteira, em três colunas (.bx no CSS) */
const telaBaixa = () =>
  document.body.classList.toggle(
    'bx',
    document.body.classList.contains('tq') && innerWidth > innerHeight && innerHeight < 560,
  );
function fitP() {
  const e = $('pn'),
    q = $('pi');
  if (!pan || !q) return;
  const era = document.body.classList.contains('bx');
  telaBaixa();
  /* girou o aparelho: a divisão em colunas é outra */
  if (era != document.body.classList.contains('bx')) return show();
  const tq = document.body.classList.contains('tq'),
    /* no toque o painel cobre também a barra de baixo */
    lim = tq ? innerHeight - 30 : e.parentElement.clientHeight - $('hud').offsetHeight - 44,
    k0 = pan + innerWidth + 'x' + innerHeight + tq;
  q.style.transform = '';
  if (tq) {
    /* a letra menor deixa caber mais na largura: procura a maior escala em que tudo cabe.
       A largura é escolhida ao abrir; depois só muda se o conteúdo crescer */
    const w = e.clientWidth - 24,
      poe = (k) => {
        q.style.width = w / k + 'px';
        return q.offsetHeight * k <= lim;
      };
    if (altP.k != k0) altP = { k: k0, h: 0, e: 1 };
    while (!poe(altP.e) && altP.e > 0.4) altP.e -= 0.02;
    q.style.transform = altP.e < 1 ? `scale(${altP.e})` : '';
    altP.h = Math.max(altP.h, q.offsetHeight * altP.e);
    e.style.height = Math.ceil(altP.h) + 24 + 'px';
    return;
  }
  q.style.width = '';
  if (altP.k != k0) altP = { k: k0, h: 0 };
  const h = (altP.h = Math.max(altP.h, q.offsetHeight)),
    k = Math.min(1, lim / h);
  q.style.transform = k < 1 ? `scale(${k})` : '';
  e.style.height = Math.ceil(h * k) + 24 + 'px';
}
addEventListener('resize', fitP);
const upd = () => {
  arrumaAtalhos();
  calc();
  dress();
  ui();
  show();
};
$('pn').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b || moved) return;
  const d = b.dataset,
    i = find(pan == 'forja' ? fsel : sel);
  if (msg == 'zr' && d.a != 'zero') msg = '';
  if (d.ms) {
    msg = '';
    return d.ms == 'ok' ? recebeMissao() : d.ms == 'no' ? desisteMissao() : aceitaMissao(+d.ms);
  }
  if (d.i) {
    /* dois toques no mesmo item valem como o botão direito */
    const t = performance.now(),
      dois = toqueP && ult.i == d.i && t - ult.t < 450;
    ult = { i: dois ? 0 : d.i, t };
    if (dois) return rapido(find(+d.i));
    pan == 'forja' ? (fsel = +d.i) : (sel = +d.i);
    ssel = null;
    msg = '';
    return show();
  }
  if (d.s) {
    const n = Math.min(+d.n, S.pts);
    S[d.s] += n;
    S.pts -= n;
    return upd();
  }
  if (d.at) {
    if (!i || !isP(i)) return;
    return S.atl[+d.at] == chaveP(i) ? tiraAtalho(+d.at) : poeAtalho(+d.at, i);
  }
  if (d.lv) return sobeTeste(+d.lv);
  if (d.sv) return abreSave();
  if (d.tq) {
    S.tq = !toqueLigado();
    aplicaToque();
    return show();
  }
  if (d.ab) {
    aba2 = +d.ab;
    ssel = null;
    return show();
  }
  if (d.q) {
    S.q = +d.q;
    setQ(S.q);
    return show();
  }
  if (d.f) {
    if (d.f == '2') return savePos();
    S.au.fix = d.f == '1';
    P.trip = null;
    if (!anchor()) {
      P.ax = S.x;
      P.az = S.z;
    } else if (P.auto && hy(S.x - P.ax, S.z - P.az) > 3) {
      clr();
      P.trip = 'back';
    }
    ui();
    return show();
  }
  if (d.t) {
    S.au[d.t] = !S.au[d.t];
    return show();
  }
  if (d.mu) {
    if (d.mu == 'e') S.mute = !S.mute;
    else if (d.mu == 'm') S.mus = !S.mus;
    else S.vm = cl(S.vm + (d.mu == '+' ? PASSOVOL : -PASSOVOL), 0, 100);
    ui();
    return show();
  }
  if (d.o) {
    S.au[d.o] = +d.v;
    return show();
  }
  if (d.w) return travel(+d.w);
  if (d.ma) {
    msAba = +d.ma;
    return show();
  }
  if (d.h) {
    ssel = +d.h;
    sel = null;
    return show();
  }
  if (d.y) return buy(+d.y);
  if (d.ju) return juntaPedacos(d.ju);
  if (d.g) {
    if (d.g == 't' || d.g == 'r' || d.g == 's') log('Arraste a joia em cima do item.');
    return;
  }
  if (d.u) {
    bpg = +d.u;
    sel = null;
    return show();
  }
  const a = d.a;
  if (a == 'x') return open(pan);
  if (a == 'livro') return open('livro');
  if (a == 'm100') {
    MELHORA_100 = BOTOES_NIVEL && !MELHORA_100;
    return show();
  }
  if (a == 'zero') {
    if (msg == 'zr') return zeraJogo();
    msg = 'zr';
    return show();
  }
  if (a == 'gall') {
    let n = 0,
      f = 0;
    for (const i of [...S.inv]) if (!isP(i)) putIn(i, S.bau[bpg]) ? n++ : f++;
    sel = null;
    log(
      f
        ? `Guardou ${n}. ${f} não couberam: use outra página.`
        : n
          ? `Guardou ${n} no baú.`
          : 'Nada para guardar.',
      f ? '#ff9a8d' : '#5fd3c0',
    );
    return upd();
  }
  if (a == 'mvb' && i) return swapB(i);
  if (a == 'reset') {
    if (msg != 'rs') {
      msg = 'rs';
      return show();
    }
    msg = '';
    S.res++;
    S.lvl = 1;
    S.xp = 0;
    S.str = 28;
    S.agi = 20;
    S.vit = 25;
    S.ene = 10;
    S.pts = 100 * S.res;
    S.x = 0;
    S.z = 6;
    clr();
    P.auto = false;
    for (const k of Object.keys(S.eq)) if (!canEq(S.eq[k]) && 0) delete S.eq[k];
    calc();
    S.hp = D.hp;
    S.mp = D.mp;
    /* o mundo fica mais forte na hora */
    arrumaMundo();
    big(S.res + 'º reset!');
    toca('vitoria') || chord([400, 500, 650, 800, 1000]);
    return upd();
  }
  if (a == 'bpg') {
    if (S.gold < maisBau()) return;
    S.gold -= maisBau();
    S.bau.push([]);
    bpg = S.bau.length - 1;
    sel = null;
    toca('bau');
    return upd();
  }
  if (a == 'dcom') {
    fsel = null;
    desmancha(S.inv.filter(comum));
    return;
  }
  if (a == 'junk') {
    sellJunk();
    sel = null;
    return upd();
  }
  if (!i) return;
  msg = '';
  if (a == 'eq') equip(i);
  if (a == 'use') i.s == 'tel' ? recall() : pot(i.s, i.t);
  if (a == 'opt') sap(i);
  if (a == 'uneq') {
    const k = where(i);
    if (store(i)) delete S.eq[k];
    else log('Mochila cheia.', '#ff9a8d');
    upd();
  }
  if (a == 'drop') {
    del(i);
    sel = null;
    drop(S.x, S.z, { it: i });
    upd();
  }
  if (a == 'sell') sell(i);
  if (a == 'desm') desmancha([i]);
  if (a == 'trel') trocaRel(i);
  if (a == 'ref' || a == 'fref') refine(i);
  if (a == 'man') {
    S.gem.n--;
    const p = mch(i);
    del(i);
    fsel = null;
    if (R() * 100 < p) {
      const m = mk('manto', 2, 0, { luck: R() < 0.2 });
      if (!store(m)) drop(S.x, S.z, { it: m });
      msg = '<p class="ok">Saiu um Manto de Urze!</p>';
      big('Manto de Urze!');
      toca('vitoria') || chord([500, 700, 900, 1200]);
    } else {
      msg = '<p class="no">A fusão falhou e consumiu o item.</p>';
      toca('quebra') || snd(200, 0.7, 'sawtooth', 0.1, 30);
    }
    upd();
  }
};
