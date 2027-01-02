/* arrastar */
let dg = null,
  moved = false,
  /* último toque em item, para reconhecer dois toques */
  toqueP = false,
  ult = { i: 0, t: 0 };
const pn = $('pn');
/* todo item ocupa um espaço só */
const free = (it, x, y, L = S.inv) =>
  x >= 0 && y >= 0 && x < 8 && y < 8 && L.every((o) => o === it || o.gx != x || o.gy != y);
const fits = (k, i) => k == i.s || (i.s == 'anel' && k.startsWith('anel'));
pn.addEventListener('pointerdown', (e) => {
  pdn = true;
  moved = false;
  toqueP = e.pointerType != 'mouse';
  $('tip').style.display = 'none';
  const b = e.target.closest('.it,.gem');
  if (!b || e.button || (pan != 'mochila' && !emLoja() && pan != 'bau') || b.dataset.h) return;
  const gk = b.dataset.g,
    i = gk ? null : find(+b.dataset.i),
    q = b.getBoundingClientRect();
  dg = { i, gk, b, x: e.clientX, y: e.clientY, ox: e.clientX - q.left, oy: e.clientY - q.top };
});
addEventListener('pointermove', (e) => {
  if (!dg) return;
  if (!moved && hy(e.clientX - dg.x, e.clientY - dg.y) > 7) {
    moved = true;
    const g = document.createElement('div');
    g.id = 'gh';
    g.append(dg.b.querySelector('svg').cloneNode(true));
    document.body.append(g);
    dg.b.style.opacity = 0.3;
    dg.gk
      ? pn
          .querySelectorAll('.it')
          .forEach((b) => b.classList.toggle('can', !!gemOk(dg.gk, find(+b.dataset.i))))
      : document
          .querySelectorAll('[data-e]')
          .forEach((b) => b.classList.toggle('can', fits(b.dataset.e, dg.i) && canEq(dg.i)));
  }
  if (moved && dg.i && isP(dg.i))
    document.querySelectorAll('[data-sl]').forEach((b) => b.classList.add('can'));
  if (moved && emLoja()) pn.querySelector('.sh')?.classList.add('can');
  if (moved) {
    $('gh').style.left = e.clientX + 'px';
    $('gh').style.top = e.clientY + 'px';
  }
});
const endDrag = (e) => {
  if (!pdn) return;
  const g = dg;
  dg = null;
  if (g && moved) {
    $('gh').remove();
    document.querySelectorAll('[data-sl]').forEach((b) => b.classList.remove('can'));
    const i = g.i,
      at = e.type == 'pointerup' ? document.elementFromPoint(e.clientX, e.clientY) : null,
      k = at && at.closest('[data-e]'),
      gr = $('gr'),
      w = i && where(i);
    if (g.gk) {
      const b = at && at.closest('.it');
      if (b) useGem(g.gk, find(+b.dataset.i));
    } else if (at && !find(i.id)) 0;
    else if (isP(i) && at && at.closest('[data-sl]')) {
      if (S.inv.includes(i)) poeAtalho(+at.closest('[data-sl]').dataset.sl, i);
    } else if (emLoja() && at && at.closest('.sh')) sell(i);
    else if (pan == 'bau') {
      const b = at && at.closest('.gr');
      if (b) {
        const q = b.getBoundingClientRect(),
          c = q.width / 8,
          x = cl(Math.round((e.clientX - g.ox - q.left) / c), 0, 7),
          y = cl(Math.round((e.clientY - g.oy - q.top) / c), 0, 7);
        if (putIn(i, b.id == 'gb' ? S.bau[bpg] : S.inv, x, y))
          somItem(i) || snd(400, 0.05, 'triangle', 0.05, 500);
      }
    } else if (k && k.dataset.e && !w) {
      if (!isP(i) && fits(k.dataset.e, i)) equip(i, k.dataset.e);
    } else if (at && at.closest('#gr')) {
      const q = gr.getBoundingClientRect(),
        c = q.width / 8,
        x = cl(Math.round((e.clientX - (w ? c / 2 : g.ox) - q.left) / c), 0, 7),
        y = cl(Math.round((e.clientY - (w ? c / 2 : g.oy) - q.top) / c), 0, 7),
        st = isP(i) && S.inv.find((o) => o !== i && o.s == i.s && o.t == i.t && o.gx == x && o.gy == y);
      if (st) {
        const a = Math.min(i.q, 100 - st.q);
        st.q += a;
        i.q -= a;
        if (!i.q) S.inv.splice(S.inv.indexOf(i), 1);
      } else if (free(i, x, y)) {
        i.gx = x;
        i.gy = y;
        if (w) {
          delete S.eq[w];
          S.inv.push(i);
        }
        somItem(i) || snd(400, 0.05, 'triangle', 0.05, 500);
      }
    } else if (
      pan == 'mochila' &&
      at &&
      !at.closest('#pn') &&
      !at.closest('#hud, #ta, #jy') &&
      !at.closest('#menu')
    ) {
      del(i);
      drop(S.x, S.z, { it: i, full: 30 });
      sel = null;
    }
    dirty = true;
  }
  setTimeout(() => {
    pdn = false;
    if (dirty) {
      dirty = false;
      upd();
    }
  }, 0);
};
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);
pn.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  const y = e.target.closest('[data-h]');
  if (y) {
    pdn = false;
    ssel = +y.dataset.h;
    return buy(1);
  }
  const b = e.target.closest('.it');
  if (!b) return;
  rapido(find(+b.dataset.i));
});
/* mover, vender, equipar, tirar ou usar direto, conforme o painel aberto */
function rapido(i) {
  if (!i) return;
  pdn = false;
  if (pan == 'bau') return swapB(i);
  if (emLoja() && S.inv.includes(i)) sell(i);
  else if (pan == 'mochila') {
    if (i.s == 'tel') recall();
    else if (isP(i)) pot(i.s, i.t);
    else if (where(i)) {
      const k = where(i);
      if (store(i)) delete S.eq[k];
      upd();
    } else equip(i);
  }
}
/* dica: basta passar o mouse em item, joia, produto da loja, habilidade, poção da barra ou item caído */
const tip = $('tip'),
  vende = (i) => `<p style="color:#ffd76b">Vende por ${fmt(price(i))} moedas</p>`,
  custa = (x) => `<p style="color:#ffd76b">Preço: ${fmt(x.c)} moedas</p>`;
const seg1 = (x) => String(Math.round(x * 10) / 10).replace('.', ',') + ' s',
  /* ficha da habilidade: custo, recarga e dano já com os atributos e o equipamento */
  detSK = (i) => {
    const k = SK[i],
      mu = (k.m || 0) * D.skm;
    return `<div class="det"><p><b>${k.n}</b> ${document.body.classList.contains('tq') ? '' : `(tecla ${i})`}</p><p>${k.d}</p>${mu ? `<p>Dano: ${fmt(D.min * mu)} a ${fmt(D.max * mu)}</p>` : ''}<p style="color:#8fb8ff">${Math.ceil(k.mp * D.eco)} de mana, ${k.ag} de vigor</p><p>Recarga: ${seg1(recarga(i))}</p>${S.lvl < k.lv ? `<p class="no">Libera no nível ${k.lv}</p>` : ''}`;
  },
  detRL = () =>
    `<div class="det"><p><b>Esquiva</b> ${document.body.classList.contains('tq') ? '' : '(tecla E)'}</p><p>Rola para o lado. Nada acerta você durante o rolamento.</p><p style="color:#8fb8ff">${ROLA.ag} de vigor</p><p>Recarga: ${seg1(ROLA.cd)}</p>`;
function dica(e) {
  if (e.pointerType != 'mouse' || dg || e.buttons) return (tip.style.display = 'none');
  const b = e.target.closest?.('.it,.gem,[data-h],[data-sl],#sk [data-k],#sk [data-rl],.dr'),
    chao = b ? b.d : e.target == cv ? dropAt(e.clientX, e.clientY) : null;
  let h = '';
  if (chao) h = chao.gem ? detG(chao.gem) : chao.it ? det(chao.it) + vende(chao.it) : '';
  else if (b) {
    const d = b.dataset;
    if (d.h) h = produtos()[+d.h] ? detP(produtos()[+d.h]) + custa(produtos()[+d.h]) : '';
    else if (d.k) h = detSK(+d.k);
    else if (d.rl) h = detRL();
    else if (d.g) h = detG(d.g);
    else if (d.sl) {
      const a = atalho(+d.sl);
      h = a
        ? det({ ...a, q: qtdP(a.s, a.t) }) + '<p class="mut">Botão direito tira do atalho.</p>'
        : '<div class="det"><p>Atalho vazio. Arraste uma poção ou pergaminho da mochila.</p>';
    } else {
      const i = find(+d.i);
      h = i ? det(i) + vende(i) : '';
    }
  }
  if (!h) return (tip.style.display = 'none');
  tip.innerHTML = h + '</div>';
  tip.style.display = 'block';
  const w = tip.offsetWidth,
    x = e.clientX + 18;
  tip.style.left = Math.max(6, x + w > innerWidth - 6 ? e.clientX - w - 14 : x) + 'px';
  tip.style.top =
    Math.max(
      6,
      /* na barra, acima dos botões, para não tapar os vizinhos */
      b?.closest('#sk')
        ? $('hud').getBoundingClientRect().top - tip.offsetHeight - 6
        : Math.min(e.clientY - 40, innerHeight - tip.offsetHeight - 8),
    ) + 'px';
}
document.addEventListener('pointermove', dica);
document.documentElement.addEventListener('pointerleave', () => (tip.style.display = 'none'));
