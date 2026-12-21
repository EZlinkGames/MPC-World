// ===== Fighter drawings copied from MPC Smash (fighters-a.js, part 3) =====
function drawShrimpToon(c, x, y, r) {
  const segs = 6, a0 = Math.PI * 1.08, a1 = Math.PI * 1.92;
  c.lineCap = 'round';
  c.beginPath(); c.arc(x, y + r, r, a0, a1); c.strokeStyle = 'rgba(205,110,70,.55)'; c.lineWidth = 11; c.stroke();
  for (let i = 0; i < segs; i++) {
    const s = a0 + (a1 - a0) * i / segs, e = a0 + (a1 - a0) * (i + 1) / segs + 0.02;
    c.beginPath(); c.arc(x, y + r, r, s, e); c.strokeStyle = i % 2 ? '#ffffff' : '#ffb38a'; c.lineWidth = 9 - i * 0.5; c.lineCap = i === 0 || i === segs - 1 ? 'round' : 'butt'; c.stroke();
  }
  c.beginPath(); c.arc(x, y + r - 2, r, a0 + 0.2, a1 - 0.25); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; c.lineCap = 'round'; c.stroke();
}
function drawShrimpLie(c, x, y, len, dir) {
  const segs = 6, pts = [];
  for (let i = 0; i <= segs; i++) { const u = i / segs; pts.push([x + (u - 0.5) * len * dir, y - Math.sin(u * Math.PI) * 3.5]); }
  c.lineCap = 'round';
  c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.strokeStyle = 'rgba(205,110,70,.55)'; c.lineWidth = 9.5; c.stroke();
  for (let i = 0; i < segs; i++) {
    c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[i + 1][0], pts[i + 1][1]);
    c.strokeStyle = i % 2 ? '#ffffff' : '#ffb38a'; c.lineWidth = 8 - i * 0.6; c.lineCap = i === 0 || i === segs - 1 ? 'round' : 'butt'; c.stroke();
  }
  c.beginPath(); for (let i = 1; i < segs; i++) c.lineTo(pts[i][0], pts[i][1] - 2.2); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.3; c.lineCap = 'round'; c.stroke();
}
function drawEbiDun(c, p) {
  const hop = p.run ? Math.abs(Math.sin(p.t * 0.35)) * 6 : 0;
  ell(c, 0, -1, 28 - hop, 3, 'rgba(0,0,0,.12)');
  c.save(); c.translate(0, -hop + Math.sin(p.t * 0.07) * 0.6);
  if (p.run) { const sq = 1 + Math.cos(p.t * 0.7) * 0.04; c.translate(0, -16); c.scale(1 / sq, sq); c.translate(0, 16); }
  c.fillStyle = lg(c, 0, -34, 0, 0, [[0, '#fff1a6'], [0.5, '#ffd84d'], [1, '#e9b824']]);
  c.beginPath(); c.roundRect(-30, -32, 60, 32, 11); c.fill();
  c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.roundRect(-26, -30, 40, 5, 3); c.fill();
  c.save(); c.translate(-10, -16); c.rotate(p.atk ? limbAngle(p) + 1.6 : -0.15 + (p.air ? Math.sin(p.t * 0.6) * 0.4 : 0)); ell(c, 0, 0, 11, 5.5, '#f4c430'); c.restore();
  drawShrimpLie(c, -10, -35, 28, 1);
  drawShrimpLie(c, 12, -35.5, 24, -1);
  dunFace(c, 17, -22, p);
  c.restore();
}

function drawSamBammerHam(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.42) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.42)) * 3 : Math.sin(p.t * 0.06) * 0.8;
  line(c, -8, -14, -9 + fs, -3, '#7a5230', 3.5); line(c, 8, -14, 9 - fs, -3, '#7a5230', 3.5);
  ell(c, -8 + fs, -2.5, 5, 2.6, '#5a3a22'); ell(c, 10 - fs, -2.5, 5, 2.6, '#5a3a22');
  c.save(); c.translate(0, bob);
  const L = -22, T = -60, S = 44;
  c.fillStyle = '#c8955c'; c.beginPath(); c.roundRect(L + 3, T + 3, S, S, 9); c.fill();
  c.fillStyle = '#7cc24a'; c.beginPath(); c.moveTo(L - 3, T + 6);
  for (let k = 0; k <= 10; k++) c.lineTo(L - 3 - (k % 2) * 3, T + 6 + k * 4.2);
  for (let k = 0; k <= 12; k++) c.lineTo(L + k * 4.2, T + S + 3 + (k % 2) * 3);
  c.lineTo(L + S + 4, T + S); c.lineTo(L + S + 4, T + 4); c.closePath(); c.fill();
  c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(L + S - 6, T - 2); c.lineTo(L + S + 5, T + 6); c.lineTo(L + S + 2, T + 18); c.lineTo(L + S - 16, T + 8); c.fill();
  ell(c, L + S - 4, T + 10, 9, 8, '#e63946'); ell(c, L + S - 4, T + 10, 6, 5, '#ff6b6b'); [[-2, -2], [2, 1], [-1, 3]].forEach(([x, y]) => ell(c, L + S - 4 + x, T + 10 + y, 0.9, 1.3, '#ffd6a5'));
  const front = new Path2D(); front.roundRect(L, T, S, S, 9);
  c.save(); c.beginPath(); c.rect(L - 10, T - 10, S + 20, S + 20); c.arc(L + S, T, 15, 0, Math.PI * 2, true); c.clip();
  c.fillStyle = '#b5773e'; c.fill(front);
  c.fillStyle = lg(c, 0, T, 0, T + S, [[0, '#fbe7c2'], [1, '#f1d29b']]); c.beginPath(); c.roundRect(L + 3.5, T + 3.5, S - 7, S - 7, 7); c.fill();
  c.fillStyle = 'rgba(180,130,70,.25)'; [[-8, 12], [6, 26], [-12, 30], [10, 14], [0, 34]].forEach(([x, y]) => ell(c, x, T + y, 0.9, 0.6, c.fillStyle));
  c.restore();
  c.strokeStyle = '#b5773e'; c.lineWidth = 1.5; c.beginPath(); c.arc(L + S, T, 15, Math.PI * 0.52, Math.PI * 0.98); c.stroke();
  const fx = 2, fy = -36;
  line(c, fx - 10, fy - 9, fx - 4, fy - 11, '#5a3a22', 1.6); line(c, fx + 4, fy - 11, fx + 10, fy - 9, '#5a3a22', 1.6);
  if (p.hurt) { eye(c, fx - 6, fy - 4, 2.6, p); eye(c, fx + 6, fy - 4, 2.6, p); }
  else { ell(c, fx - 6, fy - 4, 2.6, 3, '#2a1a0a'); ell(c, fx + 6, fy - 4, 2.6, 3, '#2a1a0a'); ell(c, fx - 5.2, fy - 5, 0.9, 0.9, '#fff'); ell(c, fx + 6.8, fy - 5, 0.9, 0.9, '#fff'); }
  c.beginPath(); c.moveTo(fx - 6, fy + 6); c.quadraticCurveTo(fx - 3, fy + 3, fx, fy + 6); c.quadraticCurveTo(fx + 3, fy + 9, fx + 6, fy + 5); c.strokeStyle = '#5a3a22'; c.lineWidth = 1.6; c.stroke();
  const sw = (p.t % 120) / 120; c.globalAlpha = 1 - sw * 0.5;
  c.beginPath(); c.moveTo(fx - 15, fy - 10 + sw * 6); c.quadraticCurveTo(fx - 18, fy - 4 + sw * 6, fx - 15, fy - 2 + sw * 6); c.quadraticCurveTo(fx - 12, fy - 4 + sw * 6, fx - 15, fy - 10 + sw * 6); c.fillStyle = '#7cc6f0'; c.fill();
  c.globalAlpha = 1;
  c.save(); c.translate(L + S - 4, T + 28); c.rotate(limbAngle(p, 0.5)); line(c, 0, 0, 0, 12, '#7a5230', 3); ell(c, 0, 13, 2.8, 2.8, '#fbe7c2'); c.restore();
  c.restore();
}

function drawPumpkinDun(c, p) {
  chickLegs(c, p, '#f2a541');
  c.save(); c.translate(0, dunBob(p));
  const lobes = [[-17, 12.5, 23], [17, 12.5, 23], [-8.5, 10.5, 24.5], [8.5, 10.5, 24.5], [0, 9, 25]];
  lobes.forEach(([lx, rx, ry]) => {
    c.fillStyle = rg(c, lx - rx * 0.35, -40, 2, ry * 1.3, [[0, '#ffb35c'], [0.6, '#f28a24'], [1, '#c8641a']]);
    c.beginPath(); c.ellipse(lx, -31, rx, ry, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(150,70,10,.35)'; c.lineWidth = 1.4; c.stroke();
  });
  flipper(c, -12, -32, 0.45 + (p.air ? Math.sin(p.t * 0.6) * 0.6 : 0.2), 6, 10, '#b84a12');
  c.fillStyle = '#7a4a22'; c.beginPath(); c.roundRect(1, -62, 6, 9, 2); c.fill();
  c.save(); c.translate(-2, -56); c.rotate(-0.5 + Math.sin(p.t * 0.06) * 0.08);
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10, -9, -18, -2); c.quadraticCurveTo(-9, 5, 0, 0); c.fillStyle = '#4caf50'; c.fill();
  line(c, 0, 0, -15, -2, '#2e7d32', 1); c.restore();
  dunFace(c, 11, -40, p, '#b84a12');
  flipper(c, 19, -32, p.atk ? limbAngle(p) : -0.4, 6, 9, '#b84a12');
  c.restore();
}

function drawPisangDun(c, p) {
  chickLegs(c, p, '#f2a541');
  c.save(); c.translate(0, dunBob(p));
  const sw = Math.sin(p.t * 0.12) * 0.05 + (p.run ? Math.sin(p.t * 0.4) * 0.08 : 0);
  c.fillStyle = lg(c, -18, 0, 18, 0, [[0, '#f3e2a8'], [0.45, '#fff6d8'], [1, '#ead593']]);
  c.beginPath(); c.moveTo(-16.5, -58); c.bezierCurveTo(-18, -34, -12, -18, 0, -17); c.bezierCurveTo(12, -18, 18, -34, 16.5, -58); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(190,160,90,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-5, -40); c.quadraticCurveTo(-6, -28, -2, -21); c.stroke();
  ell(c, 0, -18, 2.4, 1.8, '#b8954a');
  [-1, 1].forEach(s => {
    c.save(); c.translate(s * 16, -44); c.rotate(-s * sw);
    c.beginPath(); c.moveTo(-s * 3, 0); c.quadraticCurveTo(s * 3, 14, s * 12, 22); c.quadraticCurveTo(s * 5, 14, s * 3, 0); c.closePath();
    c.fillStyle = '#ffd23f'; c.fill(); c.strokeStyle = '#d9a61c'; c.lineWidth = 1; c.stroke();
    c.beginPath(); c.moveTo(s * 1, 6); c.quadraticCurveTo(s * 5, 15, s * 10, 20); c.quadraticCurveTo(s * 5, 13, s * 3, 5); c.closePath(); c.fillStyle = '#fff4d0'; c.fill();
    c.restore();
  });
  c.fillStyle = lg(c, -20, 0, 20, 0, [[0, '#f2c230'], [0.5, '#ffe066'], [1, '#e0ac1c']]);
  c.beginPath(); c.moveTo(-18.5, -44); c.bezierCurveTo(-20, -62, -12, -73, 0, -74); c.bezierCurveTo(12, -73, 20, -62, 18.5, -44);
  c.lineTo(11, -31); c.lineTo(6, -43); c.lineTo(0, -29); c.lineTo(-6, -43); c.lineTo(-11, -31); c.closePath(); c.fill();
  c.strokeStyle = '#d9a61c'; c.lineWidth = 1; c.stroke();
  c.strokeStyle = 'rgba(160,110,10,.35)'; [[-11, -33], [0, -31], [11, -33]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x * 0.3, -72); c.quadraticCurveTo(x * 1.1, -55, x, y - 2); c.stroke(); });
  c.fillStyle = '#6a4a12'; c.beginPath(); c.roundRect(-2.5, -80, 5, 8, 2); c.fill();
  dunFace(c, 6, -60, p);
  c.restore();
}

const CHAB_MATS = [
  { name: 'Fluff', body: '#1d1d21', face: '#f4f6f8' }, { name: 'Gold', body: '#e9c46a', face: '#fff1b8', shine: true, dmg: 10, kb: 6.5 },
  { name: 'Stone', body: '#8d8d8d', face: '#bdbdbd', dmg: 12, kb: 6 }, { name: 'Ice', body: 'rgba(170,225,255,.85)', face: 'rgba(230,248,255,.9)', shine: true, dmg: 8, kb: 5, stun: 35 },
  { name: 'Jelly', body: 'rgba(255,120,180,.8)', face: 'rgba(255,200,225,.85)', dmg: 6, kb: 7.5, ang: 80 }, { name: 'Wood', body: '#a0703c', face: '#d9b382', dmg: 9, kb: 6 }
];
function drawChabwick(c, x, y, r, mat, t) {
  const m = CHAB_MATS[mat || 0];
  ell(c, x - r * 0.15, y + r * 0.95, r * 0.35, r * 0.15, '#f2a541'); ell(c, x + r * 0.45, y + r * 0.95, r * 0.35, r * 0.15, '#f2a541');
  ell(c, x, y, r, r, m.body);
  if (m.name === 'Wood') { c.strokeStyle = 'rgba(90,50,20,.45)'; c.lineWidth = 0.8; for (let k = -2; k <= 2; k++) { c.beginPath(); c.ellipse(x - 2, y, r * 0.7 + k, r * 0.35, 0.4, 0, Math.PI * 2); c.stroke(); } }
  if (m.name === 'Stone') { [[-4, -3], [3, 4], [5, -4]].forEach(([dx, dy]) => ell(c, x + dx, y + dy, 1.6, 1.1, 'rgba(60,60,60,.35)')); }
  ell(c, x + r * 0.25, y + r * 0.1, r * 0.62, r * 0.6, m.face);
  ell(c, x + r * 0.05, y - r * 0.15, r * 0.12, r * 0.15, '#111'); ell(c, x + r * 0.5, y - r * 0.15, r * 0.12, r * 0.15, '#111');
  ell(c, x + r * 0.32, y + r * 0.12, r * 0.18, r * 0.1, '#f2a541');
  if (m.shine) { ell(c, x - r * 0.4, y - r * 0.45, r * 0.22, r * 0.12, 'rgba(255,255,255,.8)', -0.6); }
}
function drawHappyPing(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.38) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.38)) * 3 : Math.sin(p.t * 0.06) * 0.9;
  if (!p.chabOut) { const hop = p.run ? Math.abs(Math.sin(p.t * 0.5 + 1)) * 5 : 0; drawChabwick(c, -27, -11 - hop, 10, p.atk === 'spc' ? (p.mat || 1) : 0, p.t); }
  ell(c, -6 + fs, -3, 7, 3, '#f2a541'); ell(c, 8 - fs, -3, 7, 3, '#f2a541');
  c.save(); c.translate(0, bob);
  ell(c, 0, -27, 22, 24, '#1d1d21');
  c.strokeStyle = 'rgba(255,255,255,.10)'; c.lineWidth = 1;
  for (let y = -49; y < -5; y += 4) for (let x = -20; x < 20; x += 4) {
    if ((x * x) / 441 + ((y + 27) * (y + 27)) / 529 > 1) continue;
    c.beginPath(); c.arc(x + ((y / 4) % 2) * 2, y, 1.6, Math.PI, 0); c.stroke();
  }
  ell(c, 5, -20, 13, 14, '#ffffff');
  if (p.hurt) { eye(c, 5, -40, 3.2, p); eye(c, 13, -40, 3.2, p); }
  else if (((p.t + 100) % 200) < 6) { line(c, 2, -40, 8, -40, '#fff', 1.6); line(c, 10, -40, 16, -40, '#fff', 1.6); }
  else { ell(c, 5, -40, 3.2, 3.6, '#ffffff'); ell(c, 13, -40, 3.2, 3.6, '#ffffff'); ell(c, 5.8, -39.5, 1, 1.2, '#111'); ell(c, 13.8, -39.5, 1, 1.2, '#111'); }
  ell(c, 15, -34, 4, 2, '#f2a541');
  const tilt = Math.sin(p.t * 0.05) * 0.04;
  c.save(); c.translate(2, -52); c.rotate(tilt);
  ell(c, 0, 0, 27, 5.5, '#8fd46a'); ell(c, 0, -1, 25, 4, '#b9f09a');
  c.strokeStyle = 'rgba(60,120,40,.4)'; c.lineWidth = 0.8; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(k * 7, -3); c.lineTo(k * 8, 3); c.stroke(); }
  c.fillStyle = lg(c, -10, 0, 10, 0, [[0, '#8fd46a'], [0.5, '#c8f5a8'], [1, '#7cc25a']]); c.beginPath(); c.ellipse(0, -7, 11, 10, 0, Math.PI, 0); c.fill();
  ['#e63946', '#2a9d58', '#ffffff', '#e63946'].forEach((col, k) => { c.fillStyle = col; c.fillRect(-11 + k * 5.5, -6, 5.5, 3); });
  for (let k = -4; k <= 4; k++) ell(c, k * 6, 4.5, 1.4, 1.4, k % 2 ? '#e63946' : '#2a9d58');
  c.restore();
  c.restore();
}
