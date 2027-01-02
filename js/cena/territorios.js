/* enfeites dos territórios: teias, casulos, tocas dos chefes e ossos. Tudo em lugar fixo, igual em qualquer aparelho */
{
  const sd0 = sd,
    teiaT = tex(256, (x, n) => {
      x.clearRect(0, 0, n, n);
      x.strokeStyle = '#ffffffd0';
      const c = n / 2,
        raio = (i) => (i / 14) * 6.2832 + Math.sin(i * 7) * 0.08;
      for (let i = 0; i < 14; i++) {
        x.lineWidth = 1.6;
        x.beginPath();
        x.moveTo(c, c);
        x.lineTo(c + Math.cos(raio(i)) * c, c + Math.sin(raio(i)) * c);
        x.stroke();
      }
      for (let k = 1; k < 10; k++) {
        x.lineWidth = 1.1;
        x.beginPath();
        for (let i = 0; i <= 14; i++) {
          const a = raio(i % 14),
            a0 = raio((i + 13) % 14),
            r = (k / 9.6) * c * (0.95 + Math.sin(i * 3 + k) * 0.05),
            m = (a + a0 + (i % 14 == 0 ? -6.2832 : 0)) / 2;
          i
            ? x.quadraticCurveTo(
                c + Math.cos(m) * r * 0.86,
                c + Math.sin(m) * r * 0.86,
                c + Math.cos(a) * r,
                c + Math.sin(a) * r,
              )
            : x.moveTo(c + Math.cos(a) * r, c + Math.sin(a) * r);
        }
        x.stroke();
      }
    }),
    teiaM = new T.MeshBasicMaterial({
      map: teiaT,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      side: 2,
    }),
    teiaG = new T.PlaneGeometry(1, 1),
    /* teia esticada: no chão (rx -90°) ou em pé */
    teia = (x, y, z, r, rx, ry) => {
      const m = new T.Mesh(teiaG, teiaM),
        g = new T.Group();
      m.scale.setScalar(r * 2);
      m.rotation.set(rx, ry, 0, 'YXZ');
      m.position.set(x, y, z);
      g.add(m);
      sc.add(g);
      BLOCOS.push({ o: g, e: new T.Sphere(V(x, y, z), r + 1) });
    },
    fio = M(0xd8d4dc, { roughness: 0.95 }),
    osso = M(0xe2d8bc, { roughness: 0.8 }),
    lama = M(0x3c3020, { roughness: 1 });
  sd = 9091;
  /* teias em pé entre as árvores do anel, longe dos caminhos */
  const arv = OB.filter(
    (o) => o[2] > 0.3 && o[2] < 0.75 && terr(o[0], o[1]) == 0 && Math.abs(o[0]) > 7 && Math.abs(o[1]) > 7,
  );
  let n = 0;
  for (const [i, a] of arv.entries()) {
    if (n > 44) break;
    const b = arv
      .slice(i + 1)
      .find((b) => hy(a[0] - b[0], a[1] - b[1]) < 6.5 && hy(a[0] - b[0], a[1] - b[1]) > 2.4);
    if (!b) continue;
    n++;
    teia(
      (a[0] + b[0]) / 2,
      1.7,
      (a[1] + b[1]) / 2,
      hy(a[0] - b[0], a[1] - b[1]) * 0.52,
      0,
      -Math.atan2(b[1] - a[1], b[0] - a[0]),
    );
  }
  for (const [x, z] of CAMP[0].ninho.L) teia(x, 0.08, z, 4.2, -1.571, 0.3);
  /* toca da Aranha-Mãe: teia enorme no chão, colunas de teia e casulos */
  {
    const [x, z] = CAMP[0].toca,
      g = new T.Group();
    teia(x, 0.09, z, 12, -1.571, 0);
    for (let i = 0; i < 11; i++) {
      const a = i * 0.571 + 0.2,
        X = x + Math.cos(a) * 12.6,
        Z = z + Math.sin(a) * 12.6;
      /* abertura para quem vem da vila */
      if (hy(X - x + 11, Z - z + 6.5) < 5) continue;
      add(g, 'r', TM(rockT, 0.5), X, 0.7, Z, 2, 2.6 + (i % 3), 2, 0, i);
      OB.push([X, Z, 1]);
      for (let k = 0; k < 2; k++)
        tube(
          g,
          fio,
          [
            [X, 1.8 + k * 0.7, Z],
            [x + Math.cos(a) * 9.5, 0.9, z + Math.sin(a) * 9.5],
            [x + Math.cos(a + k * 0.2) * 7, 0.05, z + Math.sin(a + k * 0.2) * 7],
          ],
          0.05,
          0.02,
          6,
          4,
        );
      if (i % 2) {
        add(g, 's', fio, X - Math.cos(a) * 1.7, 0.8, Z - Math.sin(a) * 1.7, 0.7, 1.7, 0.7, 0.15, a);
        add(g, 'o', osso, X - Math.cos(a) * 2, 1.35, Z - Math.sin(a) * 2, 0.24);
      }
    }
    bloco(g, x, z, 15);
  }
  /* toca do Jacaré Ancião: chão de lama, costelas e troncos podres */
  {
    const [x, z] = CAMP[1].toca,
      g = new T.Group();
    add(g, new T.CylinderGeometry(0.5, 0.5, 1, 48), lama, x, 0.03, z, 23, 0.05, 23);
    for (let i = 0; i < 7; i++)
      add(
        g,
        'c',
        M(0x2c3a24, { roughness: 0.25 }),
        x + (sr() - 0.5) * 15,
        0.06,
        z + (sr() - 0.5) * 15,
        2 + sr() * 2.5,
        0.03,
        1.6 + sr() * 2,
      );
    for (let i = 0; i < 12; i++) {
      const a = i * 0.5236 + 0.1,
        X = x + Math.cos(a) * 12.8,
        Z = z + Math.sin(a) * 12.8;
      if (hy(X - x - 9, Z - z + 9) < 5.5) continue;
      add(g, 't', TM(barkT, 0.7), X, 1.5, Z, 0.9, 3 + (i % 3), 0.9, 0.12 * (i % 2 ? 1 : -1), i);
      add(g, 's', lama, X, 0.15, Z, 2, 0.7, 2);
      OB.push([X, Z, 0.7]);
    }
    for (const [a, r] of [
      [2.2, 8.5],
      [4.9, 9],
    ]) {
      const X = x + Math.cos(a) * r,
        Z = z + Math.sin(a) * r;
      tube(
        g,
        osso,
        [
          [X - 1.6, 0.2, Z],
          [X, 0.32, Z + 0.2],
          [X + 1.7, 0.2, Z],
        ],
        0.13,
        0.08,
        8,
        6,
      );
      for (let i = -2; i < 3; i++)
        for (const s of [-1, 1])
          tube(
            g,
            osso,
            [
              [X + i * 0.55, 0.25, Z],
              [X + i * 0.55, 0.95, Z + s * 0.5],
              [X + i * 0.55 + 0.1, 0.75, Z + s * 0.95],
            ],
            0.07,
            0.03,
            6,
            5,
          );
      add(g, 's', osso, X + 2.2, 0.3, Z, 0.8, 0.5, 0.5);
    }
    bloco(g, x, z, 15);
  }
  sd = sd0;
}
