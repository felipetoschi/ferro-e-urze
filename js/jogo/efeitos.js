/* jogador */
const P = {
  path: [],
  tgt: null,
  npc: null,
  pick: null,
  rot: 0,
  act: null,
  at: 0,
  cd: SK.map(() => 0),
  /* Onda de Corte no ar */
  cortes: [],
  buff: 0,
  pc: 0,
  dead: 0,
  mont: false,
  /* bicho selecionado pelo clique esquerdo */
  sel: null,
  rt: 0,
  stk: 0,
  hl: { poh: 0, pom: 0 },
  mv: false,
  ph: 0,
  /* segundos que faltam: veneno, lentidão, fraqueza, derrubado e recarga da esquiva */
  ven: 0,
  len: 0,
  fra: 0,
  ton: 0,
  rol: 0,
  /* segundos quebrando um veio */
  mina: 0,
  /* espera da poção de mana (pc é a de vida), contra-ataque, proteção ao voltar e calma depois da luta, em segundos */
  pm: 0,
  perf: 0,
  inv: 0,
  calma: 9,
  /* abates em sequência e o tempo para o próximo */
  seq: 0,
  seqT: 0,
  /* só para a tela: tempo parado no impacto, câmera lenta e tremor */
  trava: 0,
  lenta: 0,
  treme: 0,
  /* item melhor que acabou de entrar na mochila */
  sug: null,
};
/* efeitos */
const fx = [],
  drops = [],
  fls = [];
const ringG = new T.RingGeometry(0.45, 1, 48, 4),
  arcG = new T.RingGeometry(0.45, 1, 28, 5, -1.05, 2.1);
for (const g of [ringG, arcG]) {
  const p = g.attributes.position,
    c = [];
  for (let i = 0; i < p.count; i++) {
    const k = (hy(p.getX(i), p.getY(i)) - 0.45) / 0.55,
      e = g == arcG ? 1 - Math.pow(Math.abs(Math.atan2(p.getY(i), p.getX(i))) / 1.1, 2) : 1,
      v = Math.max(0, k * k * e) * 2;
    c.push(v, v, v);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  g.rotateX(-1.571);
}
const eff = (g, x, z, r, c, rot = 0, life = 0.32, y = 0.9) => {
  const m = new T.Mesh(
    g,
    BM({
      color: c,
      vertexColors: true,
      blending: T.AdditiveBlending,
      transparent: true,
      opacity: 0.8,
      side: 2,
      depthWrite: false,
    }),
  );
  m.position.set(x, y, z);
  m.rotation.y = rot;
  sc.add(m);
  fx.push({ m, t: 0, life, r });
};
const spark = (x, y, z, c, n = 6) => {
  for (let i = 0; i < n && fx.length < 140; i++) {
    const m = new T.Mesh(G.d, BM({ color: c }));
    m.material.color.multiplyScalar(2.4);
    m.position.set(x, y, z);
    m.scale.setScalar(0.1 + R() * 0.08);
    sc.add(m);
    fx.push({ m, t: 0, life: 0.5, v: [(R() - 0.5) * 7, R() * 6, (R() - 0.5) * 7] });
  }
};
const v3 = new T.Vector3();
const scr = (x, y, z) => {
  v3.set(x, y, z).project(cam);
  return [((v3.x + 1) / 2) * innerWidth, ((1 - v3.y) / 2) * innerHeight, v3.z < 1];
};
let fast = false;
/* forte: letra maior */
const float = (x, y, z, t, c, forte) => {
  if (fast || fls.length > 40) return;
  const e = document.createElement('div');
  e.className = forte ? 'fl forte' : 'fl';
  e.textContent = t;
  e.style.color = c;
  $('lb').append(e);
  fls.push({ e, x: x + (R() - 0.5) * 0.8, y, z, t: 0 });
};
const log = (t, c) => {
  if (fast) return;
  const p = document.createElement('p');
  p.textContent = t;
  if (c) p.style.color = c;
  $('log').append(p);
  while ($('log').children.length > 5) $('log').firstChild.remove();
  setTimeout(() => p.remove(), 6000);
};
let bt;
const big = (t) => {
  $('big').textContent = t;
  $('big').style.opacity = 1;
  clearTimeout(bt);
  bt = setTimeout(() => ($('big').style.opacity = 0), 2200);
};
