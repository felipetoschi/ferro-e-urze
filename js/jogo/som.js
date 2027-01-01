/* ===== som ===== */
let AC;
const snd = (f, d = 0.1, t = 'square', g = 0.05, f2 = f * 0.5) => {
  if (S.mute || !AC) return;
  const o = AC.createOscillator(),
    a = AC.createGain(),
    n = AC.currentTime;
  o.type = t;
  o.frequency.setValueAtTime(f, n);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), n + d);
  a.gain.setValueAtTime(g, n);
  a.gain.exponentialRampToValueAtTime(0.0001, n + d);
  o.connect(a).connect(AC.destination);
  o.start();
  o.stop(n + d);
};
const chord = (fs, t = 'triangle') => fs.forEach((f, i) => setTimeout(() => snd(f, 0.3, t, 0.07, f), i * 90));
/* joia caindo: sininho agudo, duas notas que ficam soando */
const plim = () => {
  snd(2093, 0.5, 'sine', 0.16, 2093);
  setTimeout(() => {
    snd(3136, 0.9, 'sine', 0.14, 3136);
    snd(6272, 0.35, 'sine', 0.04, 6272);
  }, 70);
};
