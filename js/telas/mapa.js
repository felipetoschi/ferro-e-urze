/* mapa grande */
let bmo = [0, 0],
  bhv = null;
const bc = $('bc'),
  bg2 = bc.getContext('2d');
function mapT() {
  const b = $('bm');
  b.hidden = !b.hidden;
  if (!b.hidden) {
    if (pan) open(pan);
    bmap();
  }
}
const mpos = (x, z, W) => [W / 2 + ((x - z) * W) / 284, W / 2 + ((x + z) * W) / 284],
  munp = (X, Y, W) => {
    const a = ((X - W / 2) * 284) / W,
      b = ((Y - W / 2) * 284) / W;
    return [(a + b) / 2, (b - a) / 2];
  };
function bmap() {
  if ($('bm').hidden) return;
  const W = bc.clientWidth,
    q = Math.min(devicePixelRatio, 2);
  if (bc.width != Math.round(W * q)) bc.width = bc.height = Math.round(W * q);
  const c = bg2;
  c.setTransform(q, 0, 0, q, 0, 0);
  c.clearRect(0, 0, W, W);
  const u = W / 201,
    poly = (a, f) => {
      c.fillStyle = f;
      c.beginPath();
      for (const p of a) c.lineTo(...mpos(p[0], p[1], W));
      c.closePath();
      c.fill();
    },
    dot = (x, z, r, f) => {
      const p = mpos(x, z, W);
      c.fillStyle = f;
      c.beginPath();
      c.arc(p[0], p[1], r, 0, 7);
      c.fill();
      return p;
    },
    sq = (a, b, d, e) => [
      [a, b],
      [d, b],
      [d, e],
      [a, e],
    ];
  poly(sq(-64, -64, 64, 64), '#4d7f3c');
  c.strokeStyle = '#3f8fa8';
  c.lineWidth = 4 * u;
  c.beginPath();
  for (const a of RIV) c.lineTo(...mpos(a[0] + a[2] * 4.1, a[1] + a[3] * 4.1, W));
  c.closePath();
  c.stroke();
  for (const f of [0, 1]) {
    c.strokeStyle = '#c09a62';
    c.lineWidth = 3.4 * u;
    c.beginPath();
    for (let i = -64; i <= 64; i += 2) {
      const o = -Math.sin(i * 0.12) * 2;
      c.lineTo(...mpos(f ? i : o, f ? o : i, W));
    }
    c.stroke();
  }
  for (const o of OB)
    if (Math.abs(o[0]) < 63 && Math.abs(o[1]) < 63 && !inTown(o[0], o[1]))
      dot(o[0], o[1], 0.9 * u, '#2f5f30');
  for (const o of POND) dot(o[0], o[1], o[2] * u * 0.95, '#3f8fa8');
  poly(sq(-TOWN, -TOWN, TOWN, TOWN), '#8c8675');
  poly(sq(-TOWN + 1, -TOWN + 1, TOWN - 1, TOWN - 1), '#c9bd9f');
  c.font = '700 13px "Alegreya Sans",sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const tx = (t, x, y, f) => {
    c.lineWidth = 3;
    c.strokeStyle = '#1c130f';
    c.strokeText(t, x, y);
    c.fillStyle = f;
    c.fillText(t, x, y);
  };
  for (let v = -64; v <= 64; v += 16) {
    c.strokeStyle = '#ffffff2e';
    c.lineWidth = 1;
    for (const [a, b] of [
      [
        [v, -64],
        [v, 64],
      ],
      [
        [-64, v],
        [64, v],
      ],
    ]) {
      c.beginPath();
      c.moveTo(...mpos(...a, W));
      c.lineTo(...mpos(...b, W));
      c.stroke();
    }
    const a = mpos(v, 67.5, W),
      b = mpos(67.5, v, W);
    tx(v + 64, a[0] - 3, a[1] + 3, '#ffd98a');
    tx(v + 64, b[0] + 3, b[1] + 3, '#9fe6ff');
  }
  {
    const a = mpos(0, 75, W),
      b = mpos(75, 0, W);
    tx('X', a[0] - 6, a[1] + 6, '#ffd98a');
    tx('Y', b[0] + 6, b[1] + 6, '#9fe6ff');
  }
  for (const [t, x, z] of SPOT) {
    const m = MOB[t],
      p = dot(x, z, 8, m.ag ? '#a8322a' : '#3a2c26');
    tx(m.l, p[0], p[1], '#fff');
  }
  /* legenda nos cantos vazios; vermelho ataca primeiro */
  MOB.slice(0, 8).forEach((m, i) => {
    c.textAlign = i < 4 ? 'left' : 'right';
    tx(
      i < 4 ? m.l + ' ' + m.n : m.n + ' ' + m.l,
      i < 4 ? 4 : W - 4,
      10 + (i % 4) * 17,
      m.ag ? '#ff9a8d' : '#fff',
    );
  });
  c.textAlign = 'center';
  {
    const p = dot(0, -52, 13, '#d9822a');
    tx(MOB[8].n, p[0], p[1] - 21, '#ffc98a');
  }
  for (const m of mobs) if (m.t.gd && !m.dead) dot(m.x, m.z, m.t.gd == 2 ? 8 : 4, '#ffe14a');
  for (const n of NPC) dot(n.x, n.z, 4, n.h ? '#2f7f7c' : '#8a5a1e');
  {
    const p = mpos(0, -9, W);
    tx('Vila', p[0], p[1], '#fff');
  }
  if (S.fx) {
    const p = mpos(...S.fx, W);
    c.strokeStyle = '#5fd3c0';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(p[0], p[1], 9, 0, 7);
    c.stroke();
    tx('Bot', p[0], p[1] - 18, '#5fd3c0');
  }
  const e = P.path[P.path.length - 1];
  if (e) {
    const p = mpos(e[0], e[1], W);
    tx('✕', p[0], p[1], '#fff');
  }
  dot(S.x, S.z, 8, '#10302c');
  dot(S.x, S.z, 5.5, '#5fffe0');
  $('bh').textContent = bhv
    ? 'Cursor: X ' + bhv[0] + ', Y ' + bhv[1]
    : 'Você: X ' + cx(S.x) + ', Y ' + cx(S.z);
}
const goXY = (x, z) => {
    if (P.dead) return;
    man();
    clr();
    P.path = path(S.x, S.z, x, z);
    if (!P.path.length) log('Não dá para chegar lá.', '#ff9a8d');
    bmap();
  },
  bxy = (e) => {
    const b = bc.getBoundingClientRect();
    return munp(e.clientX - b.left, e.clientY - b.top, b.width);
  };
bc.onpointermove = (e) => {
  const [x, z] = bxy(e);
  bhv = Math.abs(x) <= 64 && Math.abs(z) <= 64 ? [cx(x), cx(z)] : null;
  bmap();
};
bc.onpointerleave = () => {
  bhv = null;
  bmap();
};
bc.onclick = (e) => {
  const [x, z] = bxy(e);
  if (Math.abs(x) <= 63 && Math.abs(z) <= 63) goXY(x, z);
};
$('gf').onsubmit = (e) => {
  e.preventDefault();
  const x = $('gx').value,
    y = $('gy').value;
  if (x === '' || y === '') return;
  goXY(cl(+x, 1, 127) - 64, cl(+y, 1, 127) - 64);
  document.activeElement.blur();
};
