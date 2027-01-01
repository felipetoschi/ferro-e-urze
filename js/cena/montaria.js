/* cavalo do jogador: aparece só quando está montado */
const CAV = beast({ n: 'Cavalo', s: 1, k: 'horse', c: 0x8a5230 });
CAV.g.visible = false;
CAV.g.userData.ms.forEach((o) => (o.castShadow = true));
function montaria(run) {
  CAV.g.visible = P.mont;
  if (!P.mont) return;
  const y = brY(S.x, S.z),
    pulo = run * Math.abs(Math.sin(P.ph * 0.5)) * 0.12;
  CAV.g.position.set(S.x, y + pulo, S.z);
  CAV.g.rotation.y = P.rot;
  CAV.L.forEach((l, i) => {
    if (l.userData.tl) l.rotation.set(run * 0.5, Math.sin(tm * 2.2) * 0.2, 0);
    else l.rotation.x = run * Math.sin(P.ph * 0.5 + (i % 2) * 3.14 + (i > 1 ? 0.5 : 0)) * 0.75;
  });
  /* cavaleiro sentado, com as mãos nas rédeas */
  H.g.position.y = y + pulo + 0.95;
  H.b.rotation.x = run * 0.15;
  H.lr.rotation.set(-0.75, 0, -0.5);
  H.ll.rotation.set(-0.75, 0, 0.5);
  H.ar.rotation.set(-0.75, 0, 0.1);
  H.al.rotation.set(-0.75, 0, -0.1);
}
