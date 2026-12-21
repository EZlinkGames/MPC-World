// ===== Fighter drawings copied from MPC Smash (fighters-b.js: Leon, Eierwarmio, Mac) =====
function duoNote(c, glyph, col, size) {
  c.font = `bold ${size}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = 3; c.strokeStyle = '#ffffff'; c.strokeText(glyph, 0, 0); c.fillStyle = col; c.fillText(glyph, 0, 0);
}
const LEON_RAINBOW = ['#e63946', '#f4b41a', '#2a9d58', '#2a6fdb', '#9b5de5'];
function drawLeon(c, p) {
  const t = p.actT, an = p.anim, g = p.t * 0.4, run = p.run;
  const flash = an === 'flash' && t < 30;
  const body = flash ? LEON_RAINBOW[(p.t >> 2) % 5] : '#57b846', dark = flash ? '#1d2340' : '#2f7d32';
  c.beginPath(); c.moveTo(-14, -18); c.quadraticCurveTo(-32, -20, -31, -9); c.arc(-25, -9, 6, Math.PI, Math.PI * 2.7);
  c.strokeStyle = body; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
  ell(c, -25, -9, 1.8, 1.8, dark);
  const leg = (x, ph) => { const s = run ? Math.sin(ph) * 5 : p.air ? 2 : 0; line(c, x, -13, x + s, -3, dark, 4.5); ell(c, x + s + 1, -2, 3.6, 2, dark); };
  leg(-10, g + Math.PI); leg(12, g + 0.6 + Math.PI);
  ell(c, 0, -18, 19, 10, body); ell(c, 2, -13, 14, 4.5, '#c9e86a');
  for (let i = -3; i <= 2; i++) poly(c, [[i * 5 - 2, -26], [i * 5 + 0.5, -31], [i * 5 + 3, -26]], dark);
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1;
  [-10, -4, 2, 8].forEach(x => { c.beginPath(); c.moveTo(x, -26); c.lineTo(x + 2, -11); c.stroke(); });
  leg(-4, g);
  if (p.atk && !an) { const a = limbAngle(p), [ex, ey] = limbEnd(12, -14, a, 12); line(c, 12, -14, ex, ey, dark, 4.5); ell(c, ex, ey, 3.4, 3, dark); }
  else leg(16, g + 0.6);
  poly(c, [[10, -28], [15, -39], [25, -30]], body);
  ell(c, 19, -24, 11, 9, body);
  line(c, 22, -20, 30, -21, dark, 1.3);
  ell(c, 19, -26, 6, 6, '#7fd36a'); c.strokeStyle = dark; c.lineWidth = 1.2; c.beginPath(); c.arc(19, -26, 6, 0, Math.PI * 2); c.stroke();
  if (p.hurt) { line(c, 16, -29, 22, -23, '#111', 1.8); line(c, 22, -29, 16, -23, '#111', 1.8); }
  else { const ea = p.t * 0.05; ell(c, 19 + Math.cos(ea) * 2.2, -26 + Math.sin(ea * 1.3) * 2.2, 2.2, 2.2, '#111'); }
  let tx = null, ty = null;
  if (an === 'tongue') { const e = t < 6 ? t / 6 : t < 11 ? 1 : Math.max(0, 1 - (t - 11) / 7); if (e > 0) { tx = 29 + e * 96; ty = -21; } }
  if (an === 'grapple') { const e = t < 5 ? t / 5 : t < 10 ? 1 : Math.max(0, 1 - (t - 10) / 4); if (e > 0) { tx = 29 + e * 56; ty = -21 - e * 88; } }
  if (tx !== null) { line(c, 29, -21, tx, ty, '#ff6f91', 3); ell(c, tx, ty, 4.8, 4.8, '#ff4f7b'); }
}

function drawEierwarmio(c, p) {
  const t = p.actT, an = p.anim, fs = p.run ? Math.sin(p.t * 0.35) * 5 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.35)) * 2 : Math.sin(p.t * 0.06) * 1.2;
  const jet = (an === 'jet' && t >= 4 && t < 20) || (an === 'float' && t < 14);
  const cozy = an === 'cozy' && t < 46;
  if (jet) { const fl = 8 + Math.random() * 8; poly(c, [[-22, -22], [-14, -22], [-18 - (an === 'jet' ? fl : 0), -18 + (an === 'jet' ? 0 : fl)]], '#ff8c1a'); ell(c, -18, -20, 2.5, 3, '#ffe066'); }
  c.fillStyle = '#b8bec8'; c.beginPath(); c.roundRect(-22, -44, 10, 24, 3); c.fill(); c.fillStyle = '#e63946'; c.fillRect(-21, -40, 8, 3);
  ell(c, -7 + fs, -2, 6, 2.8, '#f28c28'); ell(c, 7 - fs, -2, 6, 2.8, '#f28c28');
  c.save(); c.translate(0, bob);
  if (cozy) { c.translate(0, -2); c.scale(1.08, 0.94); }
  flipper(c, -13, -28, 0.45 + Math.sin(p.t * 0.08) * 0.1, 4, 9, '#8d939c');
  ell(c, 0, -20, 15, 19, '#9aa0a8'); ell(c, 4, -18, 8.5, 11, '#c9ced6');
  c.strokeStyle = 'rgba(60,66,76,.28)'; c.lineWidth = 1;
  for (let y = -34; y < -4; y += 5) { c.beginPath(); c.moveTo(-13, y); c.quadraticCurveTo(0, y + 2.5, 13, y); c.stroke(); }
  c.fillStyle = '#1d2340'; c.beginPath(); c.roundRect(-3, -28, 10, 6, 2); c.fill(); c.fillStyle = '#ffd23f'; c.font = 'bold 4.5px sans-serif'; c.textAlign = 'center'; c.fillText('MPC', 2, -23.6);
  c.beginPath(); c.moveTo(-17, -34); c.bezierCurveTo(-18, -68, 18, -68, 17, -34); c.closePath(); c.fillStyle = '#8d939c'; c.fill();
  c.strokeStyle = 'rgba(60,66,76,.3)'; c.lineWidth = 1.2;
  for (let k = -12; k <= 12; k += 4) { c.beginPath(); c.moveTo(k, -35); c.quadraticCurveTo(k * 0.9, -52, k * 0.4, -60); c.stroke(); }
  ell(c, 0, -34, 17.5, 4, '#7a8089');
  [[0, -66], [-4, -69], [4, -69], [0, -72], [-3, -64], [3, -64]].forEach(([x, y]) => ell(c, x, y, 4, 4, '#b4bac3'));
  ell(c, 6, -46, 10.5, 9, '#1b2238');
  c.save(); c.beginPath(); c.ellipse(6, -46, 10, 8.5, 0, 0, Math.PI * 2); c.clip();
  ell(c, 7, -44, 8, 7, '#ffffff'); eye(c, 9, -47, 2.6, p); poly(c, [[13, -44], [18, -43], [13, -41.5]], '#f28c28');
  c.globalAlpha = 0.35; ell(c, 2, -50, 4, 2, '#ffffff'); c.restore();
  const fa = p.atk && !an ? limbAngle(p) : an === 'yarn' && t < 12 ? -1.6 : 0.35 + Math.sin(p.t * 0.08) * 0.08;
  flipper(c, 11, -28, fa, 4, 9, '#8d939c');
  if (cozy) { c.globalAlpha = 0.25 + Math.sin(p.t * 0.3) * 0.1; ell(c, 0, -34, 26, 38, '#ffb36b'); c.globalAlpha = 1; }
  c.restore();
}

function burger(c, s) {
  ell(c, 0, 6 * s, 16 * s, 5 * s, '#d99a4e'); ell(c, 0, 2 * s, 17 * s, 4 * s, '#6b3b1e'); poly(c, [[-15 * s, 0], [15 * s, 0], [10 * s, 4 * s], [-10 * s, 4 * s]], '#f4c430');
  ell(c, 0, -1 * s, 17 * s, 2.5 * s, '#5aa83a'); c.beginPath(); c.ellipse(0, -3 * s, 16 * s, 9 * s, 0, Math.PI, 0); c.fillStyle = '#e0a050'; c.fill();
  [[-6, -7], [0, -9], [6, -7], [-2, -5], [4, -5]].forEach(([x, y]) => ell(c, x * s, y * s, 1.2 * s, 0.7 * s, '#fff6dc'));
}
function drawMac(c, p) {
  const t = p.actT, an = p.anim, fs = p.run ? Math.sin(p.t * 0.32) * 5 : 0;
  let sq = 0;
  if (an === 'bounce') sq = t < 4 ? t / 4 : t >= 16 && t < 20 ? (t - 16) / 4 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.32)) * 3 : Math.sin(p.t * 0.06) * 1.2;
  ell(c, -12 + fs, -4, 9, 4.5, '#f4c430'); ell(c, 12 - fs, -4, 9, 4.5, '#f4c430');
  c.save(); c.translate(0, bob); c.translate(0, -2); c.scale(1 + sq * 0.15, 1 - sq * 0.2); c.translate(0, 2);
  ell(c, -19, -55, 11, 11, '#1a1a1a'); ell(c, 18, -57, 11, 11, '#1a1a1a');
  ell(c, 0, -28, 26, 26, '#1a1a1a');
  c.save(); c.beginPath(); c.ellipse(0, -28, 26, 26, 0, 0, Math.PI * 2); c.clip();
  c.fillStyle = '#d62828'; c.fillRect(-27, -20, 54, 30); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-27, -20, 54, 3);
  c.restore();
  c.setLineDash([3, 3]); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, -28, 23.5, 23.5, 0, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
  ell(c, -7, -11, 2.6, 3.2, '#ffffff'); ell(c, 7, -11, 2.6, 3.2, '#ffffff');
  c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(-18, -19, 15, 7, 2); c.fill();
  c.fillStyle = '#1d2340'; c.font = 'bold 5px sans-serif'; c.textAlign = 'center'; c.save(); const mt = c.getTransform(); if (p.mirror !== undefined ? p.mirror : mt.a * mt.d - mt.b * mt.c < 0) { c.translate(-10.5, 0); c.scale(-1, 1); c.translate(10.5, 0); } c.fillText('MAC', -10.5, -13.8); c.restore();
  ell(c, 5, -35, 15, 11, '#f2c7a0'); ell(c, 10, -30, 9, 6, '#f2c7a0');
  eye(c, 1, -40, 3.2, p); eye(c, 9, -40, 3.2, p);
  ell(c, 16, -32, 3.6, 2.8, '#111111');
  c.strokeStyle = '#5a2a1a'; c.lineWidth = 1.4; c.beginPath(); c.arc(9, -30, 5, 0.3, Math.PI - 0.6); c.stroke();
  c.beginPath(); c.ellipse(0, -48, 20, 9, 0, Math.PI, 0); c.fillStyle = '#d62828'; c.fill();
  c.fillStyle = '#ffffff'; c.fillRect(-20, -49, 40, 2.5);
  poly(c, [[14, -49], [30, -46], [28, -43], [12, -46]], '#b51f1f');
  c.save(); c.translate(-2, -53); burger(c, 0.28); c.restore();
  const ha = an === 'fries' ? (t < 8 ? -2.4 : -1.4) : an === 'tray' ? (t < 8 ? -2.2 : -1.3) : an === 'order' ? -2.9 : p.atk && !an ? limbAngle(p) : 0.4 + Math.sin(p.t * 0.08) * 0.1;
  const [hx, hy] = limbEnd(20, -26, ha, 12);
  line(c, 20, -26, hx, hy, '#1a1a1a', 5); ell(c, hx, hy, 5, 4.5, '#ffffff');
  if (an === 'fries' && t < 8) { c.save(); c.translate(hx, hy - 4); c.fillStyle = '#d62828'; c.fillRect(-4, -2, 8, 8); [-3, -1, 1, 3].forEach(x => line(c, x, -2, x, -7, '#f4c430', 1.4)); c.restore(); }
  if (an === 'tray' && t < 9) { c.save(); c.translate(hx, hy); ell(c, 0, 0, 12, 3, '#c0392b'); c.restore(); }
  if (an === 'order' && t < 14) { c.save(); c.translate(hx, hy - 6); c.beginPath(); c.arc(0, 0, 5, Math.PI, 0); c.fillStyle = '#d4af37'; c.fill(); c.fillRect(-6, 0, 12, 2); c.restore(); }
  ell(c, -24, -22, 5, 4.5, '#ffffff');
  c.restore();
}
