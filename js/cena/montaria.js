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
  CAV.g.rotation.set(run * Math.sin(P.ph * 0.5) * 0.05, H.g.rotation.y, 0);
  CAV.L.forEach((l) => passoBicho(l, P.ph * 0.5, run * 0.75, true));
  /* cavaleiro sentado, com as mãos nas rédeas */
  H.g.position.y = y + pulo + 0.95;
  H.b.rotation.set(run * 0.18 + pulo, 0, 0);
  H.lr.rotation.set(-1, 0, -0.5);
  H.ll.rotation.set(-1, 0, 0.5);
  H.kr.rotation.x = H.kl.rotation.x = 0.85;
  H.ar.rotation.set(-0.45, 0, 0.1);
  H.al.rotation.set(-0.45, 0, -0.1);
  H.fr.rotation.set(-0.7 + pulo, 0, 0);
  H.fl.rotation.set(-0.7 + pulo, 0, 0);
}
