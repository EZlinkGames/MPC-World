// ===== Fighter drawings copied from MPC Smash (fighters-b.js, part 3) =====
function celStar(c, x, y, r, col, rot) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = (rot || 0) - Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath(); c.fillStyle = col; c.fill();
}
function drawCeleste(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.32) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.32)) * 3 : Math.sin(p.t * 0.06) * 1.2;
  const flow = (p.run || p.air ? 8 : 0) + Math.sin(p.t * 0.15) * 2;
  ell(c, -8 + fs, -3, 7, 3.5, '#f4b41a'); ell(c, 9 - fs, -3, 7, 3.5, '#f4b41a');
  c.save(); c.translate(0, bob);
  c.beginPath(); c.moveTo(-6, -48); c.quadraticCurveTo(-30 - flow, -30, -26 - flow, -6); c.lineTo(-4, -10); c.closePath(); c.fillStyle = '#23306b'; c.fill();
  [[-17 - flow * 0.6, -26], [-21 - flow * 0.8, -13], [-12, -38]].forEach(([x, y], i) => celStar(c, x, y, 2.6, i === 1 ? '#ffffff' : '#ffd23f', p.t * 0.04 + i));
  const flap = p.air ? Math.sin(p.t * 0.5) * 0.6 : 0;
  flipper(c, -22, -36, 0.45 + flap, 7, 15, '#c8641a');
  ell(c, 0, -30, 26, 26, '#f28c28'); ell(c, 3, -18, 15, 11, '#ffd8a8');
  c.strokeStyle = 'rgba(200,100,26,.5)'; c.lineWidth = 1.2;
  for (let r = 0; r < 2; r++) for (let k = -1; k <= 1; k++) { c.beginPath(); c.arc(3 + k * 6 + (r % 2) * 3, -22 + r * 6, 2.8, 0.2, Math.PI - 0.2); c.stroke(); }
  poly(c, [[-15, -48], [-20, -62], [-6, -54]], '#c8641a'); poly(c, [[17, -48], [23, -62], [10, -54]], '#c8641a');
  ell(c, 3, -38, 17, 11.5, '#ffe7c7');
  eye(c, -4, -39, 5, p, '#2b3a8c'); eye(c, 10, -39, 5, p, '#2b3a8c');
  c.strokeStyle = '#c9a227'; c.lineWidth = 1.6;
  [-4, 10].forEach(x => { c.beginPath(); c.arc(x, -39, 6.6, 0, Math.PI * 2); c.stroke(); });
  poly(c, [[0, -34], [6, -34], [3, -27]], '#f4b41a');
  poly(c, [[-9, -54], [15, -54], [5, -75]], '#23306b');
  c.fillStyle = '#c9a227'; c.fillRect(-9, -56, 24, 3);
  ell(c, 3, -63, 3.2, 3.2, '#ffd23f'); ell(c, 4.6, -64, 2.8, 2.8, '#23306b');
  celStar(c, 5, -76, 3.2, '#ffd23f', p.t * 0.05);
  if (p.anim === 'telescope') {
    const t = p.actT, ext = t < 6 ? 0 : t < 10 ? (t - 6) / 4 : t < 20 ? 1 : Math.max(0, 1 - (t - 20) / 8), L = 22 + ext * 84;
    [[0, 0.45, 7], [0.4, 0.75, 5.5], [0.7, 1, 4.2]].forEach(([u0, u1, w], i) => line(c, 10 + L * u0, -40, 10 + L * u1, -40, i % 2 ? '#d9b44a' : '#b8902a', w));
    [0.45, 0.75].forEach(u => line(c, 10 + L * u, -43.5, 10 + L * u, -36.5, '#7a5c14', 1.5));
    ell(c, 10 + L, -40, 2.4, 3.4, '#bfe3f2');
    if (ext >= 1 && t < 14) { c.save(); c.globalAlpha *= 0.7; celStar(c, 12 + L, -40, 9 + (t % 3) * 2, '#fff6c4', t * 0.3); c.restore(); }
    flipper(c, 14, -38, -1.5, 6, 12, '#d9701f');
  } else flipper(c, 20, -32, p.atk ? limbAngle(p) : 0.35 + Math.sin(p.t * 0.08) * 0.08, 6, 13, '#d9701f');
  c.restore();
}
