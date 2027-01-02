/* colisão + caminho */
const N = HALF * 2 + 1,
  GRD = new Uint8Array(N * N),
  /* a caverna e a serra têm grade própria; desl() é o quanto estão deslocadas no mundo */
  GRC = new Uint8Array(N * N),
  GRS = new Uint8Array(N * N),
  desl = (x) => [0, CAVX, SERX][lado(x)],
  grade = (x) => [GRD, GRC, GRS][lado(x)];
const blk = (x, z) => {
  const o = desl(x),
    i = Math.round(x - o) + HALF,
    j = Math.round(z) + HALF;
  return i < 1 || j < 1 || i > N - 2 || j > N - 2 || grade(x)[j * N + i];
};
for (const [L, G] of [
  [OB, GRD],
  [OBS, GRS],
])
  for (const [x, z, r] of L)
    for (let i = -8; i < 9; i++)
      for (let j = -8; j < 9; j++) {
        const a = Math.round(x) + i,
          b = Math.round(z) + j;
        if (Math.abs(a) <= HALF && Math.abs(b) <= HALF && hy(a - x, b - z) < r + 0.45)
          G[(b + HALF) * N + a + HALF] = 1;
      }
for (let x = -HALF; x <= HALF; x++)
  for (let z = -HALF; z <= HALF; z++) {
    const d = rvD(x, z);
    if (d > 1.8 && d < 6.4 && brL(x, z)[1] > 2.05) GRD[(z + HALF) * N + x + HALF] = 1;
  }
for (let x = -HALF; x <= HALF; x++)
  for (let z = -HALF; z <= HALF; z++) if (cavD(x, z) > -0.5) GRC[(z + HALF) * N + x + HALF] = 1;
for (let x = -HALF; x <= HALF; x++)
  for (let z = -HALF; z <= HALF; z++) if (serD(x, z) > -0.5) GRS[(z + HALF) * N + x + HALF] = 1;
const los = (x, z, a, b) => {
  const d = hy(a - x, b - z),
    n = Math.ceil(d * 2);
  for (let i = 1; i <= n; i++) if (blk(x + ((a - x) * i) / n, z + ((b - z) * i) / n)) return false;
  return true;
};
const pv = new Int32Array(N * N),
  qu = new Int32Array(N * N),
  D8 = [1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1];
function path(x, z, a, b) {
  const o = desl(x),
    gr = grade(x);
  /* destino em outro lugar: vai até a porta; da caverna para a serra, sai primeiro */
  if (desl(a) != o) {
    const p = o ? PORTAS[lado(x)].la.p : PORTAS[lado(a)].ca.p;
    [a, b] = [p[0] + o, p[1]];
  }
  if (blk(a, b)) {
    let f = null;
    for (let r = 1; r < 7 && !f; r++)
      for (let k = 0; k < 16; k++) {
        const u = a + Math.cos(k * 0.393) * r,
          v = b + Math.sin(k * 0.393) * r;
        if (!blk(u, v) && (!f || hy(u - x, v - z) < hy(f[0] - x, f[1] - z))) f = [u, v];
      }
    if (!f) return [];
    [a, b] = f;
  }
  if (los(x, z, a, b)) return [[a, b]];
  pv.fill(-1);
  const id = (x, z) => (Math.round(z) + HALF) * N + Math.round(x - o) + HALF,
    s = id(x, z),
    e = id(a, b);
  let h = 0,
    t = 0;
  qu[t++] = e;
  pv[e] = e;
  while (h < t) {
    const c = qu[h++];
    if (c == s) break;
    for (const d of D8) {
      const n = c + d;
      if (n > 0 && n < N * N && pv[n] < 0 && (!gr[n] || n == s) && n % N > 0 && n % N < N - 1) {
        pv[n] = c;
        qu[t++] = n;
      }
    }
  }
  if (pv[s] < 0) return [];
  const w = [];
  let c = s;
  while (c != e) {
    c = pv[c];
    w.push([(c % N) - HALF + o, ((c / N) | 0) - HALF]);
  }
  w.push([a, b]);
  const r = [];
  let p = [x, z],
    i = 0;
  while (i < w.length) {
    let j = Math.min(w.length - 1, i + 30);
    while (j > i && !los(p[0], p[1], w[j][0], w[j][1])) j--;
    r.push((p = w[j]));
    i = j + 1;
  }
  return r;
}
const inTown = (x, z) => Math.abs(x) < TOWN + 1 && Math.abs(z) < TOWN + 1;
