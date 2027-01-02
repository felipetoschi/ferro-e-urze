/* guia: ensina mostrando. Seta e marca levam ao objetivo; a tecla certa aparece em cima do lugar, na hora em que serve,
   e some para sempre depois que o jogador faz aquilo uma vez. S.gd guarda o que ele já sabe */
const tc = (k) => `<kbd>${k}</kbd>`,
  rato = (l) =>
    `<svg viewBox="0 0 30 40" class="rato"><rect x="3" y="2" width="24" height="36" rx="12" fill="#2a1e19" stroke="#ffe9b0" stroke-width="2.5"/><path d="${l == 'd' ? 'M15 3h1a11 11 0 0 1 10 11v4H15z' : 'M15 3h-1A11 11 0 0 0 4 14v4h11z'}" fill="#ffc24a"/><path d="M4 18h22M15 3v15" stroke="#ffe9b0" stroke-width="2"/></svg>`;
const habNova = () =>
  SK.findIndex(
    (k, i) => i && S.lvl >= k.lv && !sabe('h' + i) && P.cd[i] <= 0 && S.mp >= k.mp && S.ag >= (k.ag || 0),
  );
const naVila = () => inTown(S.x, S.z);
let guiaM = {},
  guiaA = null,
  guiaN = 0;
const sabe = (id) => S.gd.includes(id);
function guiaFeito(id) {
  if (!sabe(id)) S.gd.push(id);
}
/* avisa que uma situação aconteceu agora (golpe bloqueado, bicho protegido) */
function guiaVe(id, m) {
  if (!sabe(id)) guiaM[id] = { m, t: tm + 4 };
}
const guiaVivo = (id) => guiaM[id] && guiaM[id].t > tm && !guiaM[id].m.dead && guiaM[id].m;
/* na ordem de importância: q quando aparece (devolve o bicho, ou true para aparecer no jogador), h o que mostra */
const GUIA = {
  esq: {
    q: () => ZON.some((q) => q.f && q.av - q.t < 0.6 && naZona(q, S.x, S.z)) && P.rol <= 0 && S.ag >= ROLA.ag,
    h: () => tc('E') + 'Role!',
  },
  vida: { q: () => S.hp < D.hp * 0.5 && count('poh') && P.pc <= 0, h: () => tc('Q') + 'Beba' },
  prot: { q: () => guiaVivo('prot'), h: () => 'Acerte esta!' },
  costas: { q: () => guiaVivo('costas'), h: () => '↻ Bata nas costas' },
  anda: { q: () => true, h: () => `<span class="wasd">${tc('W')}<br>${tc('A')}${tc('S')}${tc('D')}</span>` },
  bate: {
    q: () =>
      !naVila() && near(S.x, S.z, 8).sort((a, b) => hy(a.x - S.x, a.z - S.z) - hy(b.x - S.x, b.z - S.z))[0],
    h: () => rato('d') + 'Segure',
  },
  hab: {
    q: () => habNova() > 0 && near(S.x, S.z, 3.6)[0] && true,
    h: () => tc(habNova()) + SK[Math.max(1, habNova())].n,
  },
  pega: {
    q: () => P.calma > 0.6 && drops.some((d) => !(d.full > 0) && hy(d.x - S.x, d.z - S.z) < 7),
    h: () => tc('Espaço') + 'Pegar',
  },
  pontos: { q: () => S.pts > 0 && P.calma > 2 && !pan, h: () => tc('C') + 'Fique mais forte' },
};
/* o primeiro aviso vermelho de todos: o tempo quase para, até o jogador rolar */
const guiaPara = () => !fast && !sabe('esq') && !P.dead && GUIA.esq.q();

/* ===== para onde ir ===== */
const setaG = (() => {
  const s = new T.Shape();
  s.moveTo(0, 0.75);
  s.lineTo(0.5, -0.1);
  s.lineTo(0.18, -0.02);
  s.lineTo(0.18, -0.6);
  s.lineTo(-0.18, -0.6);
  s.lineTo(-0.18, -0.02);
  s.lineTo(-0.5, -0.1);
  return new T.ShapeGeometry(s).rotateX(-Math.PI / 2).rotateY(Math.PI);
})();
const seta = new T.Mesh(
    setaG,
    BM({ color: 0xffc83a, transparent: true, opacity: 0.95, depthWrite: false, depthTest: false, side: 2 }),
  ),
  marca = new T.Mesh(G.d, BM({ color: 0xffc83a, fog: false })),
  feixe = new T.Mesh(
    new T.CylinderGeometry(0.35, 0.9, 16, 16, 1, true),
    BM({
      color: 0xffd76b,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: 2,
      blending: T.AdditiveBlending,
      fog: false,
    }),
  );
seta.renderOrder = 5;
seta.visible = marca.visible = feixe.visible = false;
sc.add(seta, marca, feixe);
const maisPerto = (L) => L.sort((a, b) => hy(a.x - S.x, a.z - S.z) - hy(b.x - S.x, b.z - S.z))[0];
/* bicho ou lugar do objetivo de agora */
function alvoObjetivo() {
  const k = objetivo();
  if (k < 0) return null;
  const c = CAMP[k],
    s = S.cp[k],
    vivo = mobs.filter((m) => !m.dead && !m.camp && !m.t.boss && !m.t.gd && !desl(m.hx)),
    falta = faltaNivel(k);
  if (falta) {
    const L = vivo.filter((m) => m.t.l <= S.lvl + 1 && m.t.l >= S.lvl - 2);
    return maisPerto(L.length ? L : vivo.filter((m) => m.t.l <= S.lvl + 1)) || null;
  }
  if (s.e == 0) {
    const L = vivo.filter((m) => c.bi.some((b) => MOB[b].n == m.t.n));
    return maisPerto(L.filter((m) => m.t.l <= S.lvl + 2)) || maisPerto(L) || null;
  }
  if (s.e == 1) {
    const L = c.ninho.L.filter((_, j) => !ninhoCaiu(k, j)).map(([x, z]) => ({ x, z }));
    return maisPerto(L) || null;
  }
  if (s.e > 4) return null;
  const f = s.e == 4 && drops.find((d) => d.frag == k);
  return f || { x: c.toca[0], z: c.toca[1] };
}
let tSeta = 0,
  rumo = 0;
function apontaObjetivo(dt) {
  if ((tSeta -= dt) < 0 || (guiaA?.dead && tSeta < 0.5)) {
    tSeta = 0.6;
    guiaA = alvoObjetivo();
    if (guiaA) {
      /* segue o caminho de verdade, para contornar muro, rio e lago */
      const p = path(S.x, S.z, guiaA.x, guiaA.z),
        q = p.find((c) => hy(c[0] - S.x, c[1] - S.z) > 2.5) || [guiaA.x, guiaA.z];
      rumo = Math.atan2(q[0] - S.x, q[1] - S.z);
    }
  }
  const a = guiaA,
    d = a ? hy(a.x - S.x, a.z - S.z) : 0,
    luta = P.calma < 0.3;
  seta.visible = !!a && d > 7 && !P.dead && !luta;
  if (seta.visible) {
    seta.rotation.y = turn(seta.rotation.y, rumo, Math.min(1, dt * 8));
    const r = 2 + Math.sin(tm * 5) * 0.15;
    seta.position.set(
      S.x + Math.sin(seta.rotation.y) * r,
      0.16 + brY(S.x, S.z),
      S.z + Math.cos(seta.rotation.y) * r,
    );
    seta.scale.setScalar(1.15);
  }
  const perto = !!a && d < 46 && !desl(S.x);
  marca.visible = perto && !a.dead && (!luta || !a.t);
  if (marca.visible) {
    marca.position.set(a.x, (a.t?.n ? 2 * tamanho(a) : 2.6) + 0.7 + Math.sin(tm * 4) * 0.15, a.z);
    marca.rotation.y = tm * 2.5;
    marca.scale.set(0.34, 0.6, 0.34);
  }
  feixe.visible = perto && d > 14 && !a.t?.n;
  if (feixe.visible) feixe.position.set(a.x, 8, a.z);
}

/* ===== item melhor: um botão equipa ===== */
const forca = (i) => vd(i) * (i.s == 'arma' ? est(i).vel : 1);
function sugere(i) {
  if (isP(i) || !canEq(i) || !S.inv.includes(i)) return;
  const o = S.eq[slotOf(i)],
    g = vd(i) - (o ? vd(o) : 0);
  if (o && forca(i) <= forca(o)) return;
  P.sug = i;
  P.sugT = tm + 14;
  $('sug').innerHTML =
    `${isv(i)}<span><b>${nm(i)}</b><i>▲ ${g > 0 ? '+' + g : 'mais rápida'} ${i.s == 'arma' ? 'dano' : i.s == 'anel' ? '% vida' : i.s == 'colar' ? '% dano' : 'defesa'}</i></span>${tc('G')}`;
}
function usaSugestao() {
  const i = P.sug;
  P.sug = null;
  if (i && S.inv.includes(i) && canEq(i)) equip(i);
}
$('sug').onclick = usaSugestao;
/* pontos de nível, na proporção de um cavaleiro equilibrado */
const RECEITA = { str: 0.45, agi: 0.2, vit: 0.3, ene: 0.05 };
function distribui() {
  const n = S.pts;
  for (const k in RECEITA) {
    const q = Math.min(S.pts, Math.round(n * RECEITA[k]));
    S[k] += q;
    S.pts -= q;
  }
  S.str += S.pts;
  S.pts = 0;
  guiaFeito('pontos');
  toca('nivel');
  upd();
}
/* o que o jogador fez vale como aprendido */
let andou = 0,
  ox = 0,
  oz = 0;
function guia(dt) {
  apontaObjetivo(dt);
  bolhas();
  const e = hy(S.x - ox, S.z - oz);
  [ox, oz] = [S.x, S.z];
  if (e < 1 && (andou += e) > 5) guiaFeito('anda');
  if (S.kills) guiaFeito('bate');
  const el = $('guia');
  let a = null,
    h = '';
  if (!P.dead && !pan)
    for (const k in GUIA) {
      if (sabe(k) || !(a = GUIA[k].q())) continue;
      h = GUIA[k].h();
      break;
    }
  el.hidden = !h;
  if (h) {
    if (el.h != h) el.innerHTML = el.h = h;
    const [x, y] = a.t ? scr(a.x, 2.1 * tamanho(a) + 0.6, a.z) : scr(S.x, 3.6, S.z);
    el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
  }
  $('sug').hidden = !(P.sug && P.sugT > tm && S.inv.includes(P.sug) && !pan);
  const q = $('seq');
  q.hidden = P.seq < 2;
  if (P.seq > 1) {
    if (guiaN != P.seq) {
      q.firstChild.textContent = '×' + P.seq;
      q.classList.remove('pu');
      void q.offsetWidth;
      q.classList.add('pu');
    }
    q.lastChild.firstChild.style.width = (P.seqT / SEQ.t) * 100 + '%';
  }
  guiaN = P.seq;
}
