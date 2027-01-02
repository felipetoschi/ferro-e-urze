/* desenho */
const anelSel = new T.Mesh(
  new T.RingGeometry(0.86, 1, 40).rotateX(-1.571),
  new T.MeshBasicMaterial({ color: C(0xff5a3a), transparent: true, opacity: 0.9, depthWrite: false }),
);
anelSel.visible = false;
sc.add(anelSel);
function draw(dt) {
  bolhas();
  tm += dt;
  if (onde3 != lado(S.x)) trocaMundo();
  animaJogador(dt);
  for (const k in H.mt) {
    const m = H.mt[k],
      u = m.userData.g;
    if (u && u[1] > 1) m.emissiveIntensity = u[1] * (0.8 + 0.2 * Math.sin(tm * 4));
  }
  if (S.eq.arma && S.eq.arma.l >= 7 && R() < dt * 14) {
    H.sw.getWorldPosition(v3);
    const x = v3.x,
      y = v3.y,
      z = v3.z;
    spark(x, y, z, GLOW(S.eq.arma.l)[0], 1);
  }
  for (const m of mobs) animaMonstro(m, dt);
  /* anel no bicho selecionado; longe demais, solta */
  const e = P.sel;
  if (e && (e.dead || hy(e.x - S.x, e.z - S.z) > 30)) P.sel = null;
  anelSel.visible = !!P.sel;
  if (P.sel) {
    anelSel.position.set(e.x, 0.09, e.z);
    anelSel.scale.setScalar(0.7 + tamanho(e) * 0.85 + Math.sin(tm * 5) * 0.05);
  }
  lid.rotation.x += ((pan == 'bau' ? -1.25 : 0) - lid.rotation.x) * Math.min(1, dt * 7);
  for (const n of NPC) {
    if (!n.h) continue;
    animaMorador(n);
    if (n.av) {
      n.av.visible = !S.ms || missaoPronta();
      n.av.position.y = 2.75 + Math.sin(tm * 3) * 0.08;
      n.av.rotation.y = tm * 1.5;
    }
  }

  for (let i = fx.length; i--;) {
    const f = fx[i];
    f.t += dt;
    const p = f.t / f.life;
    if (f.sh) {
      f.m.position.set(f.x + (S.x - f.x) * p, 1.6, f.z + (S.z - f.z) * p);
      f.m.rotation.z = -Math.atan2(S.x - f.x, S.z - f.z);
    } else if (f.v) {
      f.v[1] -= 14 * dt;
      f.m.position.x += f.v[0] * dt;
      f.m.position.y += f.v[1] * dt;
      f.m.position.z += f.v[2] * dt;
    } else {
      f.m.scale.setScalar(f.r * (0.45 + 0.55 * Math.min(1, p * 1.6)));
      f.m.material.opacity = 0.8 * (1 - p);
    }
    if (p >= 1) {
      sc.remove(f.m);
      f.sh || f.m.material.dispose();
      fx.splice(i, 1);
    }
  }
  for (const d of drops) d.m.rotation.y += dt * 2;
  desenhaZonas();
  const k = (innerWidth < innerHeight ? 44 : 34) * zoom;
  const tr = P.treme * P.treme * 1.6,
    tx = Math.sin(performance.now() * 0.071) * tr,
    tz = Math.cos(performance.now() * 0.093) * tr;
  cam.position.set(S.x + k * 0.5 + tx, k * 0.78, S.z + k * 0.5 + tz);
  cam.lookAt(S.x + tx, 1, S.z + tz);
  cam.updateMatrixWorld();
  {
    const a = Math.round(S.x * 4) / 4,
      b = Math.round(S.z * 4) / 4;
    sun.position.set(a - 27, 36, b + 15);
    sun.target.position.set(a, 0, b);
  }
  trailUp();
  paint(dt);
  if (pan == 'mochila') prev();
  for (const d of drops) {
    const [x, y] = scr(d.x, 0.9, d.z);
    d.e.style.left = x + 'px';
    d.e.style.top = y + 'px';
    d.e.style.display = y > innerHeight - 62 || x < 0 || x > innerWidth ? 'none' : '';
  }
  for (let i = fls.length; i--;) {
    const f = fls[i];
    f.t += dt;
    const [x, y] = scr(f.x, f.y + f.t * 1.8, f.z);
    f.e.style.transform = `translate(${x}px,${y}px) translateX(-50%)`;
    f.e.style.opacity = 1.6 - f.t * 1.7;
    if (f.t > 0.95) {
      f.e.remove();
      fls.splice(i, 1);
    }
  }
}
