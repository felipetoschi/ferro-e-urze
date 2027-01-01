/* desenho */
function draw(dt) {
  tm += dt;
  const run = P.mv ? 1 : 0;
  P.ph += dt * D.spd * 1.75 * run;
  const s = Math.sin(P.ph) * 0.75 * run,
    g = H.g;
  g.position.set(S.x, run * Math.abs(Math.cos(P.ph)) * 0.07 + brY(S.x, S.z), S.z);
  g.rotation.set(0, P.rot, 0);
  H.lr.rotation.set(s, 0, 0);
  H.ll.rotation.set(-s, 0, 0);
  H.al.rotation.set(s * 0.7 - 0.25, 0, 0);
  H.ar.rotation.set(-s * 0.5 - 0.25, 0, 0);
  H.b.rotation.set(run * 0.12, 0, 0);
  H.b.position.y = 1.05 + Math.sin(tm * 2.2) * 0.015;
  H.cp.rotation.x = 0.12 + run * 0.5 + Math.sin(tm * 5) * 0.05 * (1 + run);
  const gd = inTown(S.x, S.z);
  if (gd != !!H.gd) guarda(H, gd);
  if (!gd) H.sw.rotation.x = 0.35;
  montaria(run);
  if (P.act) {
    const p = cl(P.act.t / P.act.d, 0, 1),
      e = Math.sin(p * 3.1416);
    if (P.act.k == 0) {
      H.ar.rotation.x = -2.6 + p * 2.7;
      H.ar.rotation.z = (P.fl ? -0.9 : 0.5) * e;
      H.b.rotation.y = (P.fl ? 0.6 : -0.6) * Math.cos(p * 3.14);
    }
    if (P.act.k == 1) {
      H.ar.rotation.set(-1.5, 1.4 - p * 2.8, 0);
      H.b.rotation.y = 0.9 - p * 1.8;
    }
    if (P.act.k == 2) {
      g.rotation.y = P.rot + p * 12.566;
      H.ar.rotation.set(0, 0, -1.45);
      H.al.rotation.set(0, 0, 1.3);
    }
    if (P.act.k == 3) {
      H.ar.rotation.x = -1.5;
      H.b.rotation.x = 0.5;
      H.lr.rotation.x = -0.8;
      H.ll.rotation.x = 0.8;
    }
    if (P.act.k == 4) {
      H.ar.rotation.x = -3 * e;
      H.al.rotation.x = -2 * e;
    }
  }
  if (P.dead) g.rotation.x = -Math.min(1.5, (3 - P.dead) * 4);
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
  for (const m of mobs) {
    const v = hy(m.x - S.x, m.z - S.z) < (Qv == 2 ? 42 : 34);
    if (m.dead) {
      m.g.visible = v && m.dt < 1;
      m.g.rotation.z = Math.min(1.5, m.dt * 4);
      m.g.position.y = -Math.max(0, m.dt - 0.5) * 3;
      continue;
    }
    m.g.visible = v;
    if (!v) continue;
    {
      const h = m.hit > 0;
      if (h != !!m.hf) {
        m.hf = h;
        for (const o of m.g.userData.ms) o.material = h ? hitM : o.userData.m0;
      }
    }
    m.ph += dt * (m.mv ? (m.ag ? 13 : 7) : 0);
    const at = m.sw > 0 ? Math.sin((m.sw / 0.35) * 3.14) : 0;
    m.g.position.set(
      m.x + Math.sin(m.fr || 0) * at * 0.6,
      brY(m.x, m.z) + (m.t.k == 'frog' && m.mv ? Math.abs(Math.sin(m.ph * 0.6)) * 0.55 : 0),
      m.z + Math.cos(m.fr || 0) * at * 0.6,
    );
    m.g.rotation.y = turn(m.g.rotation.y, m.fr || 0, 0.15);
    m.g.rotation.x = at * 0.25;
    m.g.rotation.z = m.hit > 0 ? 0.15 : 0;
    m.L.forEach((l, i) => {
      if (l.userData.sn) l.rotation.y = Math.sin(m.ph * 0.7 + tm + l.userData.sn * 0.95) * 0.42;
      else if (l.userData.tl) l.rotation.y = Math.sin(tm * 2.2 + m.hx) * 0.3;
      else if (l.userData.y) l.rotation.y = m.mv ? Math.sin(m.ph * 1.4 + i * 2) * 0.4 : 0;
      else l.rotation.x = m.mv ? Math.sin(m.ph + (i % 2) * 3.14) * 0.7 : i > 1 && at ? -at * 1.6 : 0;
    });
  }
  lid.rotation.x += ((pan == 'bau' ? -1.25 : 0) - lid.rotation.x) * Math.min(1, dt * 7);
  for (const n of NPC) {
    if (!n.h) continue;
    n.h.b.rotation.y = Math.sin(tm + n.x) * 0.12;
    n.h.ar.rotation.x = n.k == 'forja' ? -1 + Math.sin(tm * 4) * 0.7 : -0.2;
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
      if (f.sh) hitP(f.sh);
      sc.remove(f.m);
      f.sh || f.m.material.dispose();
      fx.splice(i, 1);
    }
  }
  for (const d of drops) d.m.rotation.y += dt * 2;
  const k = (innerWidth < innerHeight ? 44 : 34) * zoom;
  cam.position.set(S.x + k * 0.5, k * 0.78, S.z + k * 0.5);
  cam.lookAt(S.x, 1, S.z);
  cam.updateMatrixWorld();
  {
    const a = Math.round(S.x * 4) / 4,
      b = Math.round(S.z * 4) / 4;
    sun.position.set(a - 27, 36, b + 15);
    sun.target.position.set(a, 0, b);
  }
  fxM.visible = !!(S.au.fix && S.fx);
  if (fxM.visible) fxM.position.set(S.fx[0], 0.1, S.fx[1]);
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
