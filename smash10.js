// ===== Fighter drawings copied from MPC Smash (fighters-b.js: Slalie, Ben, Koeguy) =====
function drawSlalie(c, p) {
  const t = p.actT, an = p.anim, fs = p.run ? Math.sin(p.t * 0.35) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.35)) * 2 : Math.sin(p.t * 0.06);
  c.save();
  if (an === 'roll' && t >= 4 && t < 34) { c.translate(0, -26); c.rotate((t - 4) * 0.55); c.translate(0, 26); }
  if (an === 'copter' && t >= 3 && t < 32) { c.translate(0, -32); c.rotate(Math.PI); c.scale(Math.cos(t * 0.9), 1); c.translate(0, 32); }
  c.translate(0, bob);
  ell(c, -6 + fs, -2, 6, 2.8, '#f28c28'); ell(c, 7 - fs, -2, 6, 2.8, '#f28c28');
  flipper(c, -11, -22, 0.4 + Math.sin(p.t * 0.08) * 0.1, 3.5, 8, '#1c2030');
  ell(c, 0, -15, 13, 14, '#1c2030'); ell(c, 2, -13, 9, 10, '#ffffff');
  const fa = p.atk && !an ? limbAngle(p) : 0.35 + Math.sin(p.t * 0.08) * 0.1;
  flipper(c, 9, -22, fa, 3.5, 8, '#1c2030');
  const lean = an === 'headbutt' ? (t < 14 ? -0.3 * Math.min(1, t / 8) : t < 24 ? 0.45 : 0) : 0;
  c.save(); c.translate(2, -28); c.rotate(lean); c.translate(-2, 28);
  ell(c, 2, -46, 21, 19, '#1c2030'); ell(c, 7, -43, 15, 14, '#ffffff');
  poly(c, [[-1, -64], [2, -71], [5, -64]], '#1c2030');
  eye(c, 2, -46, 4.6, p, '#5b3a29'); eye(c, 13, -46, 4.6, p, '#5b3a29');
  ell(c, 0, -38, 3, 1.8, 'rgba(255,120,150,.5)'); ell(c, 16, -38, 3, 1.8, 'rgba(255,120,150,.5)');
  ell(c, 19, -40, 4, 2.2, '#f4a300');
  if (an === 'brain' && t < 16) {
    const k = Math.min(1, t / 5);
    c.save(); c.globalAlpha *= k; ell(c, 4, -78, 5.5, 5.5, '#ffe066'); c.fillStyle = '#9aa3b5'; c.fillRect(1.5, -73, 5, 3);
    [[-8, -80], [16, -80], [4, -90]].forEach(([x, y]) => line(c, 4 + (x - 4) * 0.6, -78 + (y + 78) * 0.6, x, y, '#ffe066', 1.5)); c.restore();
  }
  c.restore();
  c.restore();
}

function benPie(c) { ell(c, 0, 2, 12, 4, '#c8862a'); ell(c, 0, -1, 11, 4, '#fffaf0'); ell(c, -5, -2.5, 3, 2, '#ffffff'); ell(c, 0, -5, 2.5, 2.5, '#e63946'); }
function drawBen(c, p) {
  const t = p.actT, an = p.anim, fs = p.run ? Math.sin(p.t * 0.33) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.33)) * 2.5 : Math.sin(p.t * 0.06);
  const flow = (p.run || p.air ? 8 : 0) + Math.sin(p.t * 0.15) * 2;
  ell(c, -22, -6, 12, 4.5, '#5a3b22', -0.25);
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 0.8;
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-22 + i * 4, -10); c.lineTo(-20 + i * 4, -2); c.stroke(); }
  ell(c, -8 + fs, -2, 6, 2.6, '#3e2a18'); ell(c, 8 - fs, -2, 6, 2.6, '#3e2a18');
  c.save(); c.translate(0, bob);
  c.beginPath(); c.moveTo(-4, -44); c.quadraticCurveTo(-27 - flow, -28, -23 - flow, -5); c.lineTo(4, -10); c.closePath(); c.fillStyle = '#6a2c91'; c.fill();
  c.beginPath(); c.moveTo(-23 - flow, -5); c.lineTo(4, -10); c.strokeStyle = '#b07ad0'; c.lineWidth = 2; c.stroke();
  ell(c, 0, -22, 17, 20, '#8b5a2b'); ell(c, 4, -18, 11, 14, '#d9b48a');
  ell(c, -2, -53, 3.5, 3.5, '#6b4423'); ell(c, 10, -54, 3.5, 3.5, '#6b4423');
  ell(c, 6, -44, 13, 11, '#8b5a2b');
  ell(c, 15, -41, 7, 5, '#d9b48a'); ell(c, 20, -44, 2.6, 2, '#2b1a10');
  poly(c, [[13, -37], [19, -37], [19, -32], [13, -32]], '#fffaf0'); line(c, 16, -37, 16, -32, '#c9b9a0', 0.8);
  eye(c, 10, -47, 3, p);
  ell(c, 2, -35, 2.6, 2.6, '#f4c430');
  const sx = 6, sy = -28;
  let a, weapon = null;
  if (an === 'hammer') { a = t < 10 ? -2.8 : t < 16 ? -2.8 + (t - 10) / 6 * 2 : -0.8; weapon = 'jelly'; }
  else if (an === 'pie') { a = t < 9 ? -2.6 : -1.4; weapon = t < 9 ? 'pie' : null; }
  else if (an === 'soda') { a = t < 8 ? -1.6 + Math.sin(t * 2) * 0.4 : 0; weapon = t < 30 ? 'soda' : null; }
  else if (an === 'spaghetti') { a = t < 7 ? -1.5 : -0.6; weapon = t < 7 ? 'plate' : null; }
  else if (p.atk && !an) { a = limbAngle(p); weapon = p.atk === 'side' ? 'baguette' : 'spoon'; }
  else a = 0.3 + Math.sin(p.t * 0.08) * 0.08;
  const [hx, hy] = limbEnd(sx, sy, a, 12);
  line(c, sx, sy, hx, hy, '#7a4e24', 5.5); ell(c, hx, hy, 3.5, 3.5, '#6b4423');
  if (weapon) {
    c.save(); c.translate(hx, hy); c.rotate(a);
    if (weapon === 'jelly') {
      line(c, 0, 0, 0, 20, '#c9a26b', 3);
      const w = 1 + Math.sin(p.t * 0.8) * 0.12;
      c.fillStyle = 'rgba(230,57,70,.85)'; c.beginPath(); c.roundRect(-12 * w, 20, 24 * w, 16 / w, 5); c.fill();
      ell(c, -6 * w, 24, 3, 2, 'rgba(255,255,255,.6)');
    } else if (weapon === 'spoon') { line(c, 0, 0, 0, 16, '#c9a26b', 2.5); ell(c, 0, 19, 3.6, 4.6, '#c9a26b'); }
    else if (weapon === 'baguette') { c.fillStyle = '#d99a4e'; c.beginPath(); c.roundRect(-3.5, -2, 7, 34, 3.5); c.fill(); [8, 16, 24].forEach(y => line(c, -2.5, y, 2.5, y - 3, '#f3d29a', 1.2)); }
    else if (weapon === 'pie') { c.translate(0, 6); benPie(c); }
    else if (weapon === 'soda') { c.fillStyle = '#2a9d58'; c.beginPath(); c.roundRect(-3.5, 0, 7, 16, 2); c.fill(); c.fillStyle = '#e63946'; c.fillRect(-3.5, 6, 7, 4); line(c, 0, 16, 0, 20, '#2a9d58', 3); }
    else if (weapon === 'plate') { ell(c, 0, 6, 10, 3, '#f2f2f2'); ell(c, 0, 3.5, 6, 3, '#f4c96b'); ell(c, 1, 2, 2, 2, '#7a3b1e'); }
    c.restore();
  }
  c.restore();
}

// Koeguy: a white cow-shaped squeeze flashlight
function drawKoeguy(c, p) {
  const t = p.actT, an = p.anim;
  let sq = 0, glow = 0.15 + Math.sin(p.t * 0.05) * 0.05;
  if (an === 'squeeze') { sq = t < 10 ? Math.abs(Math.sin(t * 0.9)) * 0.5 : 0; glow = t < 10 ? 0.4 + (t % 3) * 0.15 : t < 26 ? 1 : Math.max(0.15, 1 - (t - 26) / 10); }
  else if (an === 'dash') { sq = t < 8 ? t / 8 : t < 12 ? 1 - (t - 8) / 4 : 0; glow = t < 20 ? 0.7 : 0.2; }
  else if (an === 'spring') { sq = t < 6 ? t / 6 : 0; glow = 0.5; }
  else if (an === 'quake') { sq = t < 10 ? t / 12 : t < 18 ? 0.8 - (t - 10) / 10 : 0; glow = t >= 14 && t < 22 ? 1 : 0.3; }
  else if (p.atk === 'down') sq = 0.4;
  const stretch = an === 'spring' && t >= 6 && t < 16 ? 0.2 : p.atk === 'up' ? 0.12 : 0;
  const lean = p.atk === 'fwd' || p.atk === 'side' || p.atk === 'grab' ? 0.22 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.3)) * 2 : 0, fs = p.run ? Math.sin(p.t * 0.3) * 2.5 : 0;
  [[-14, -fs], [-5, fs], [5, -fs], [14, fs]].forEach(([x, dy]) => { ell(c, x, -2 + Math.min(0, dy), 4.2, 3, '#e9e9e4'); });
  c.save(); c.translate(0, bob - 3); c.rotate(lean); c.scale(1 + sq * 0.18, 1 - sq * 0.22 + stretch);
  c.beginPath(); c.moveTo(-20, -4); c.lineTo(-20, -40); c.bezierCurveTo(-20, -63, 20, -63, 20, -40); c.lineTo(20, -4); c.quadraticCurveTo(20, 1, 15, 1); c.lineTo(-15, 1); c.quadraticCurveTo(-20, 1, -20, -4); c.closePath();
  c.fillStyle = lg(c, -20, 0, 20, 0, [[0, '#d6d6d0'], [0.45, '#ffffff'], [0.8, '#f4f4ef'], [1, '#cfcfc8']]); c.fill();
  c.strokeStyle = '#b9b9b2'; c.lineWidth = 1.2; c.stroke();
  c.beginPath(); c.moveTo(-20, -35); c.quadraticCurveTo(0, -32, 20, -35); c.strokeStyle = '#c4c4bd'; c.lineWidth = 1.2; c.stroke();
  poly(c, [[-19, -50], [-28, -48], [-19, -43]], '#c9a27a'); poly(c, [[19, -50], [28, -48], [19, -43]], '#c9a27a');
  ell(c, 9, -47, 8, 7, '#1a1a1a');
  eye(c, -3, -47, 5, p); eye(c, 9, -47, 5, p);
  ell(c, 4, -38, 10, 5, '#d9b48a'); ell(c, 0, -38, 1.3, 1.7, '#2b1a10'); ell(c, 8, -38, 1.3, 1.7, '#2b1a10');
  c.save(); c.beginPath(); c.rect(-20, -34, 40, 34); c.clip(); ell(c, 17, -22, 5, 7, '#1a1a1a'); c.restore();
  c.fillStyle = '#ececea'; c.fillRect(18, -30, 3.5, 7); c.strokeStyle = '#b9b9b2'; c.lineWidth = 0.8; c.strokeRect(18, -30, 3.5, 7);
  ell(c, 2, -18, 13, 11, '#e9e9e4');
  c.fillStyle = rg(c, 2, -18, 1, 13, [[0, '#ffffff'], [0.6, `rgba(255,250,215,${0.6 + glow * 0.4})`], [1, `rgba(255,236,150,${0.3 + glow * 0.5})`]]);
  c.beginPath(); c.ellipse(2, -18, 12, 10, 0, 0, Math.PI * 2); c.fill();
  if (glow > 0.3) { c.save(); c.globalAlpha *= Math.min(1, glow) * 0.5; ell(c, 2, -18, 22, 19, 'rgba(255,248,200,.7)'); c.restore(); }
  c.restore();
}
