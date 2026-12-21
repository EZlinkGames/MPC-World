// ===== Fighter drawings copied from MPC Smash (fighters-a.js, part 1) =====
const SMASH = {}; // id -> draw function
const A = (ox, oy, w, h, dmg, kb, growth, ang, start, active, end, air) => ({ ox, oy, w, h, dmg, kb, growth, ang, start, active, end, air: !!air });
function ell(c, x, y, rx, ry, fill, rot) {
  c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function line(c, x1, y1, x2, y2, col, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function limbAngle(p, idle) {
  if (p.atk === 'charge') return 0.9 + Math.sin(p.t * 1.3) * 0.12;
  if (p.atk === 'side') return -1.5 - Math.min(1, p.atkT / 6) * 0.3;
  if (p.atk === 'fwd') return -1.75 + Math.min(1, p.atkT / 8) * 0.5;
  if (p.atk === 'up') return -2.9;
  if (p.atk === 'down') return 0.1;
  if (p.atk === 'spc' || p.atk === 'grab') return -1.5;
  if (p.atk === 'upspc') return -2.6 + Math.sin(p.t * 0.9) * 0.5;
  if (p.hurt) return -2.4 + Math.sin(p.t * 0.6) * 0.4;
  if (p.air) return -0.9 + Math.sin(p.t * 0.45) * 0.6;
  return (idle || 0.35) + Math.sin(p.t * 0.08) * 0.08 + (p.run ? Math.sin(p.t * 0.35) * 0.4 : 0);
}
function flipper(c, x, y, a, rx, ry, col) {
  c.save(); c.translate(x, y); c.rotate(a); ell(c, 0, ry * 0.8, rx, ry, col); c.restore();
}
function eye(c, x, y, r, p, iris) {
  if (p.hurt) {
    line(c, x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, '#111', 2.2);
    line(c, x + r * 0.7, y - r * 0.7, x - r * 0.7, y + r * 0.7, '#111', 2.2);
    return;
  }
  const blink = ((p.t + 100) % 190) < 6;
  ell(c, x, y, r, blink ? 0.8 : r * 1.08, '#fff');
  if (blink) return;
  if (iris) ell(c, x + r * 0.2, y, r * 0.66, r * 0.7, iris);
  ell(c, x + r * 0.3, y, r * 0.42, r * 0.48, '#111');
  ell(c, x + r * 0.45, y - r * 0.3, r * 0.18, r * 0.18, '#fff');
}

const NONO_K = '#15161c', NONO_CR = '#fff4dc';
function nonoYel(c, y1, y2) { const g = c.createLinearGradient(0, y1, 0, y2); g.addColorStop(0, '#fff1c4'); g.addColorStop(1, '#ffd23f'); return g; }
function nonoFlipper(c, x, y, a) {
  c.save(); c.translate(x, y); c.rotate(a);
  c.beginPath(); c.ellipse(0, 12, 6, 14, 0, 0, Math.PI * 2); c.fillStyle = NONO_K; c.fill();
  c.clip(); c.fillStyle = '#ffffff'; c.fillRect(0, -3, 7, 30);
  c.restore();
}
function nonoFoot(c, x, y) {
  c.save(); c.translate(x, y);
  c.beginPath();
  c.moveTo(-9, 1); c.quadraticCurveTo(-8, -5, 0, -4); c.quadraticCurveTo(8, -5, 10, 1);
  c.quadraticCurveTo(7, 3, 4, 1); c.quadraticCurveTo(1, 3, -2, 1); c.quadraticCurveTo(-5, 3, -9, 1); c.closePath();
  c.fillStyle = nonoYel(c, -5, 3); c.fill();
  c.restore();
}
function drawNono(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.35) * 5 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.35)) * 3 : Math.sin(p.t * 0.06);
  c.save(); c.translate(0, bob);
  if (p.slide) { c.translate(0, 18); c.rotate(1.35); }
  c.save(); c.beginPath(); c.ellipse(-17.5, -7, 4.5, 4, 0, 0, Math.PI * 2); c.fillStyle = NONO_K; c.fill();
  c.clip(); c.fillStyle = '#ffffff'; c.fillRect(-23, -7, 10, 5); c.restore();
  c.fillStyle = NONO_K; c.beginPath();
  c.moveTo(-6, -40); c.lineTo(9, -40); c.quadraticCurveTo(16, -20, 18, -7); c.quadraticCurveTo(18, -3, 14, -3);
  c.lineTo(-13, -3); c.quadraticCurveTo(-17, -3, -16.5, -7); c.quadraticCurveTo(-14, -20, -6, -40); c.fill();
  c.fillStyle = NONO_CR; c.beginPath();
  c.moveTo(1.5, -40); c.lineTo(9, -40); c.quadraticCurveTo(15, -20, 16, -8); c.quadraticCurveTo(16, -5, 13, -5);
  c.lineTo(-3, -5); c.quadraticCurveTo(-5, -20, 1.5, -40); c.fill();
  nonoFoot(c, -1 + fs, -2 - bob); nonoFoot(c, 12 - fs, -2 - bob);
  c.save();
  c.beginPath(); c.arc(3, -51, 15.5, 0, Math.PI * 2); c.fillStyle = NONO_K; c.fill(); c.clip();
  c.beginPath(); c.arc(9, -50, 12.5, 0, Math.PI * 2); c.fillStyle = NONO_CR; c.fill();
  const sh = c.createRadialGradient(-1, -59, 2, 3, -51, 16);
  sh.addColorStop(0, 'rgba(255,255,255,.28)'); sh.addColorStop(0.55, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.28)');
  c.fillStyle = sh; c.fillRect(-14, -68, 34, 34);
  c.restore();
  c.fillStyle = NONO_K; c.beginPath();
  c.moveTo(5.5, -63); c.lineTo(9.5, -63); c.quadraticCurveTo(9, -52, 8.6, -45); c.lineTo(6.4, -45); c.quadraticCurveTo(6, -52, 5.5, -63); c.fill();
  if (p.hurt) { eye(c, 3, -52, 2.6, p); eye(c, 12.5, -52, 2.6, p); }
  else if (((p.t + 100) % 190) < 6) { line(c, 1, -52, 5, -52, '#111', 1.6); line(c, 10.5, -52, 14.5, -52, '#111', 1.6); }
  else [[3, -52], [12.5, -52]].forEach(([x, y]) => { ell(c, x, y, 2.2, 3.4, '#111'); ell(c, x - 0.6, y - 1.3, 0.8, 0.9, '#ffffff'); });
  c.beginPath(); c.arc(7.5, -42, 3.6, 0, Math.PI * 2); c.fillStyle = nonoYel(c, -46, -38); c.fill();
  nonoFlipper(c, 2, -36, limbAngle(p));
  c.restore();
}

function drawMinnie(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.45) * 6 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.45)) * 3 : Math.sin(p.t * 0.07);
  c.beginPath(); c.moveTo(-9, -16);
  c.quadraticCurveTo(-30, -14 + Math.sin(p.t * 0.15) * 4, -28, -34 + Math.sin(p.t * 0.12) * 3);
  c.strokeStyle = '#111'; c.lineWidth = 2.2; c.stroke();
  line(c, -4, -14, -5 + fs, -5, '#111', 4); line(c, 4, -14, 6 - fs, -5, '#111', 4);
  ell(c, -4 + fs, -3, 7.5, 4, '#ffcf33'); ell(c, 8 - fs, -3, 7.5, 4, '#ffcf33');
  c.save(); c.translate(0, bob);
  poly(c, [[-15, -9], [15, -9], [9, -27], [-9, -27]], '#e63946');
  [[-8, -13], [0, -16], [8, -13], [-3, -22], [5, -22]].forEach(d => ell(c, d[0], d[1], 1.8, 1.8, '#fff'));
  ell(c, 0, -29, 8, 6, '#111');
  const a = limbAngle(p, 0.6);
  c.save(); c.translate(3, -29); c.rotate(a);
  line(c, 0, 0, 0, 13, '#111', 3.2); ell(c, 0, 15, 4, 4, '#fff');
  if (!p.atk || p.atk === 'spc') poly(c, [[-2, 14], [9, 22], [-2, 25]], '#ffd23f');
  c.restore();
  ell(c, -6, -56, 8.5, 8.5, '#111'); ell(c, 11, -57, 8.5, 8.5, '#111');
  ell(c, 2, -41, 12, 12, '#111');
  ell(c, 8, -38, 8, 8, '#f6d3b3'); ell(c, 12, -35, 6.5, 4.5, '#f6d3b3');
  ell(c, 18, -37, 2.6, 2.1, '#111');
  if (p.hurt) { eye(c, 7, -42, 2.5, p); eye(c, 12, -42, 2.5, p); }
  else { ell(c, 6, -42, 1.8, 3.4, '#111'); ell(c, 11.5, -42, 1.8, 3.4, '#111'); }
  c.beginPath(); c.arc(12, -35, 3.5, 0.2, 1.6); c.strokeStyle = '#111'; c.lineWidth = 1.3; c.stroke();
  poly(c, [[2, -52], [-9, -59], [-8, -46]], '#e63946'); poly(c, [[2, -52], [13, -60], [13, -46]], '#e63946');
  ell(c, 2, -52, 3.4, 3.4, '#c1121f');
  [[-5, -53], [9, -54], [9, -49]].forEach(d => ell(c, d[0], d[1], 1.4, 1.4, '#fff'));
  c.restore();
}

function drawGale(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.35) * 6 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.35)) * 3 : Math.sin(p.t * 0.06 + 1);
  ell(c, -8 + fs, -3, 9, 4, '#f28c28'); ell(c, 10 - fs, -3, 9, 4, '#f28c28');
  c.save(); c.translate(0, bob);
  ell(c, 0, -31, 23, 29, '#2b2d42');
  ell(c, 5, -26, 15, 21, '#fff8ec');
  eye(c, 9, -44, 6, p);
  poly(c, [[17, -40], [30, -36], [17, -32]], '#f28c28');
  c.fillStyle = '#2a9d58'; c.beginPath(); c.roundRect(-19, -39, 38, 7, 3); c.fill();
  const sw = Math.sin(p.t * 0.2) * 3 - (p.run ? 6 : 0);
  poly(c, [[-14, -36], [-24 + sw, -20], [-17 + sw, -18], [-8, -34]], '#2a9d58');
  [-12, -2, 8].forEach(x => { c.fillStyle = '#e63946'; c.fillRect(x, -39, 3, 7); });
  if (!p.atk && !p.hurt) {
    c.fillStyle = '#5c6178'; c.beginPath(); c.roundRect(8, -27, 20, 10, 5); c.fill();
    ell(c, 23, -23, 1.6, 1.6, '#ff4d6d'); ell(c, 20, -20, 1.6, 1.6, '#4cc9f0'); line(c, 11, -22, 15, -22, '#d9dbe8', 1.6); line(c, 13, -24, 13, -20, '#d9dbe8', 1.6);
  }
  flipper(c, -3, -36, p.atk || p.hurt || p.air ? limbAngle(p) : -1.2, 6.5, 14, '#1f2033');
  const flop = Math.sin(p.t * 0.1) * 3 + (p.run ? -5 : 0);
  poly(c, [[-15, -55], [15, -55], [6, -68], [-20 + flop, -70]], '#e63946');
  ell(c, -21 + flop, -70, 5, 5, '#fff');
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-17, -58, 34, 7, 3.5); c.fill();
  c.beginPath(); c.arc(-1, -48, 14, Math.PI * 1.05, Math.PI * 1.95); c.strokeStyle = '#3a3d52'; c.lineWidth = 3; c.stroke();
  ell(c, -3, -46, 5.5, 6.5, '#3a3d52'); ell(c, -3, -46, 2.8, 3.5, '#7cff6b');
  c.beginPath(); c.moveTo(-1, -42); c.quadraticCurveTo(6, -32, 15, -33); c.strokeStyle = '#3a3d52'; c.lineWidth = 2; c.stroke();
  ell(c, 15, -33, 2.2, 2.2, '#7cff6b');
  c.restore();
}

const OWEN_BANDS = ['#ff595e', '#ff924c', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];
function drawOwen(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.28) * 5 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.28)) * 4 : Math.sin(p.t * 0.05) * 1.5;
  ell(c, -12 + fs, -3, 10, 4.5, '#f4a261'); ell(c, 12 - fs, -3, 10, 4.5, '#f4a261');
  c.save(); c.translate(0, bob);
  const flap = p.air ? Math.sin(p.t * 0.5) * 0.7 : 0;
  flipper(c, -30, -46, 0.5 + flap, 9, 19, '#6a4c93');
  c.save(); c.beginPath(); c.arc(0, -38, 35, 0, Math.PI * 2); c.clip();
  const bh = 70 / OWEN_BANDS.length;
  OWEN_BANDS.forEach((col, i) => {
    c.fillStyle = col; c.beginPath();
    const y0 = -73 + i * bh;
    c.moveTo(-40, y0 + 4);
    for (let x = -40; x <= 40; x += 10) c.lineTo(x, y0 + Math.sin(x * 0.12 + p.t * 0.03) * 2.5);
    c.lineTo(40, y0 + bh + 6); c.lineTo(-40, y0 + bh + 6); c.closePath(); c.fill();
  });
  ell(c, 7, -26, 20, 19, 'rgba(255,250,235,0.75)');
  c.strokeStyle = 'rgba(200,150,90,0.5)'; c.lineWidth = 1.4;
  for (let r = 0; r < 3; r++) for (let k = -2; k <= 2; k++) {
    c.beginPath(); c.arc(7 + k * 7 + (r % 2) * 3.5, -34 + r * 8, 3.4, 0.2, Math.PI - 0.2); c.stroke();
  }
  c.restore();
  ell(c, 4, -50, 24, 15, 'rgba(255,255,255,0.35)');
  eye(c, -6, -50, 10, p, '#ffb703'); eye(c, 15, -50, 10, p, '#ffb703');
  poly(c, [[2, -44], [10, -44], [6, -34]], '#f4a261');
  flipper(c, 18, -46, limbAngle(p, 0.25), 9, 19, '#7b4fa8');
  c.restore();
}

function drawSeahorse(c, p) {
  const bob = -5 + Math.sin(p.t * 0.1) * 3;
  c.save(); c.translate(0, bob);
  c.beginPath(); c.moveTo(-1, -22);
  c.bezierCurveTo(-4, -6, 12, -2, 12, -11);
  c.arc(7, -11, 5, 0, Math.PI * 1.5, true);
  c.strokeStyle = '#ff7b54'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
  const fl = 1 + Math.sin(p.t * 0.6) * 0.25;
  ell(c, -12, -34, 6 * fl, 11, '#7b5cff');
  c.strokeStyle = '#b8a6ff'; c.lineWidth = 1;
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-9, -34 + i * 4); c.lineTo(-12 - 5 * fl, -34 + i * 4.5); c.stroke(); }
  ell(c, 0, -34, 12, 17, '#ff7b54');
  for (let i = 0; i < 5; i++) ell(c, 7, -45 + i * 5, 4.5, 2, '#ffd166');
  ell(c, 3, -54, 10, 9, '#ff7b54');
  c.fillStyle = '#ff7b54'; c.beginPath(); c.roundRect(8, -58, 15, 6.5, 3); c.fill();
  ell(c, 23, -55, 2.6, 3.8, '#e85d3a');
  poly(c, [[-5, -61], [-3, -69], [1, -62], [4, -70], [7, -61]], '#7b5cff');
  eye(c, 5, -56, 3.2, p);
  c.beginPath(); c.arc(1, -54, 11, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = '#222'; c.lineWidth = 2.6; c.stroke();
  ell(c, -1, -52, 4.2, 5.2, '#2ec4b6');
  flipper(c, 6, -36, limbAngle(p, 0.5), 3.5, 7, '#7b5cff');
  if (!p.hurt) {
    const ny = -78 + Math.sin(p.t * 0.08) * 4, na = 0.5 + Math.sin(p.t * 0.05) * 0.5;
    c.save(); c.globalAlpha *= na; drawNote(c, 14, ny, 0.7, '#7b5cff'); c.restore();
  }
  c.restore();
}
function drawNote(c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 0, 6, 4.5, col, -0.4);
  line(c, 5, -1, 5, -20, col, 2.4);
  c.beginPath(); c.moveTo(5, -20); c.quadraticCurveTo(13, -16, 11, -8); c.strokeStyle = col; c.stroke();
  c.restore();
}

function drawMickey(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.42) * 6 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.42)) * 3 : Math.sin(p.t * 0.07 + 2);
  c.beginPath(); c.moveTo(-9, -16);
  c.quadraticCurveTo(-30, -12 + Math.sin(p.t * 0.15) * 4, -27, -32);
  c.strokeStyle = '#111'; c.lineWidth = 2.2; c.stroke();
  line(c, -4, -14, -5 + fs, -5, '#111', 4.5); ell(c, -4 + fs, -3, 8, 4.5, '#ffcf33');
  const kick = { fwd: -1.35, side: -1.6, up: -2.7, upspc: -2.9, down: -0.05 }[p.atk];
  if (kick !== undefined) {
    c.save(); c.translate(4, -15); c.rotate(kick);
    line(c, 0, 0, 0, 17, '#111', 4.5); ell(c, 3, 19, 8.5, 5, '#ffcf33', -0.3);
    c.restore();
  } else { line(c, 4, -14, 6 - fs, -5, '#111', 4.5); ell(c, 9 - fs, -3, 8, 4.5, '#ffcf33'); }
  c.save(); c.translate(0, bob);
  c.fillStyle = '#e63946'; c.beginPath(); c.roundRect(-12, -27, 24, 15, 6); c.fill();
  ell(c, 4, -21, 2.2, 3, '#fff'); ell(c, 9, -21, 2.2, 3, '#fff');
  ell(c, 0, -30, 9, 7, '#111');
  c.save(); c.translate(3, -30); c.rotate(p.atk === 'spc' ? -1.6 : limbAngle(p, 0.6));
  line(c, 0, 0, 0, 13, '#111', 3.4); ell(c, 0, 16, 4.8, 4.8, '#fff');
  if (p.atk === 'spc' || (!p.atk && !p.hurt && !p.run)) { ell(c, 0, 21, 11, 3, '#e8eef5'); [-5, 0, 5].forEach(x => { c.fillStyle = '#ffd23f'; c.fillRect(x - 2, 15, 4, 4); }); }
  c.restore();
  ell(c, -7, -57, 9.5, 9.5, '#111'); ell(c, 11, -58, 9.5, 9.5, '#111');
  ell(c, 2, -42, 12.5, 12.5, '#111');
  ell(c, 8, -39, 8.5, 8, '#f6d3b3'); ell(c, 12, -36, 7, 4.8, '#f6d3b3');
  ell(c, 19, -38, 3, 2.4, '#111');
  if (p.hurt) { eye(c, 7, -43, 2.6, p); eye(c, 12, -43, 2.6, p); }
  else { ell(c, 6, -43, 2, 3.8, '#fff'); ell(c, 11.5, -43, 2, 3.8, '#fff'); ell(c, 6.6, -42, 1.3, 2.3, '#111'); ell(c, 12.1, -42, 1.3, 2.3, '#111'); }
  c.beginPath(); c.arc(12, -36, 4, 0.2, 1.7); c.strokeStyle = '#111'; c.lineWidth = 1.4; c.stroke();
  c.restore();
}

function starPts(cy, ro, ri) { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? ri : ro; pts.push([Math.cos(a) * r, cy + Math.sin(a) * r]); } return pts; }
function drawSheppard(c, p) {
  const run = p.run, cy = -27;
  const pts = starPts(cy, 31, 15.5);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const path = () => {
    c.beginPath(); const s = mid(pts[9], pts[0]); c.moveTo(s[0], s[1]);
    for (let i = 0; i < 10; i++) { const p = pts[i], m = mid(p, pts[(i + 1) % 10]); c.arcTo(p[0], p[1], m[0], m[1], i % 2 ? 5 : 9); }
    c.closePath();
  };
  const tip = i => { const a = pts[(i + 9) % 10], b = pts[i], d = pts[(i + 1) % 10]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.closePath(); };
  c.save();
  const rock = run ? Math.sin(p.t * 0.45) * 0.16 : p.air ? -0.08 : Math.sin(p.t * 0.05) * 0.02;
  c.translate(0, -2); c.rotate(rock); c.translate(0, 2);
  if (!p.atk) { line(c, -26, -52, 8, -10, '#d9e2ec', 2.6); line(c, -30, -56, -24, -50, '#6b3f2a', 4); line(c, -27, -49, -23, -53, '#f4b41a', 2); }
  c.save(); c.translate(1.5, 2); path(); c.fillStyle = 'rgba(40,60,110,.18)'; c.fill(); c.restore();
  c.save(); path(); c.clip();
  for (let y = -60, k = 0; y < 0; y += 5, k++) { c.fillStyle = k % 2 ? '#5b8fd9' : '#f7f4ee'; c.fillRect(-34, y, 68, 5); }
  [0, 4, 6].forEach(i => { tip(i); c.fillStyle = '#fbf9f4'; c.fill(); });
  [2, 4, 6, 8].forEach(i => { const [x, y] = pts[i]; ell(c, x + (0 - x) * 0.1, y + (cy - y) * 0.1, 9, 9, '#7a4a2a'); });
  c.fillStyle = rg(c, -8, cy - 10, 4, 36, [[0, 'rgba(255,255,255,.25)'], [1, 'rgba(0,0,0,.12)']]); c.fillRect(-34, -60, 68, 62);
  c.restore();
  path(); c.strokeStyle = 'rgba(40,60,110,.4)'; c.lineWidth = 1.4; c.lineJoin = 'round'; c.stroke();
  const hx = 2;
  ell(c, hx - 9, -48, 4, 2.2, '#fbf9f4', -0.5); ell(c, hx - 9, -48, 2.2, 1.1, '#f4b6c2', -0.5);
  const wv = Math.sin(p.t * 0.3) * 4 - (run ? 5 : 0);
  poly(c, [[hx - 6, -50], [hx - 20 + wv, -55], [hx - 18 + wv, -50]], '#e63946'); poly(c, [[hx - 6, -49], [hx - 18 + wv, -45], [hx - 15 + wv, -42]], '#c1121f');
  c.fillStyle = '#e63946'; c.fillRect(hx - 7, -51, 14, 3);
  c.fillStyle = '#111'; c.beginPath(); c.roundRect(hx - 8, -47, 16, 5.5, 2.5); c.fill();
  if (p.hurt) { line(c, hx + 1, -46.5, hx + 4, -43, '#fff', 1.4); line(c, hx + 4, -46.5, hx + 1, -43, '#fff', 1.4); }
  else { ell(c, hx + 3, -44.3, 2.8, 1.4, '#fff'); ell(c, hx + 3.8, -44.3, 1.1, 1.1, '#111'); }
  ell(c, hx + 4, -39, 1.4, 1, '#f4b6c2');
  if (p.atk) {
    const [ax, ay] = pts[2];
    c.save(); c.translate(ax, ay); c.rotate(limbAngle(p, 0.5) + 1.57);
    line(c, 0, 0, 34, 0, '#d9e2ec', 3); line(c, 3, -5, 3, 5, '#f4b41a', 3); line(c, -5, 0, 2, 0, '#6b3f2a', 4);
    c.restore();
  }
  c.restore();
}

const TILT = { fwd: 0.35, side: 0.5, up: -0.25, down: 0.45, spc: 0.15, grab: 0.25, charge: -0.3 };
function drawTravelPen(c, p) {
  const hop = p.run ? Math.abs(Math.sin(p.t * 0.3)) * 7 : 0;
  ell(c, -9, -1, 7, 2.2, 'rgba(0,0,0,.12)'); ell(c, 9, -1, 7, 2.2, 'rgba(0,0,0,.12)');
  c.save();
  c.translate(0, -hop);
  if (p.run) { const sq = 1 - Math.cos(p.t * 0.6) * 0.04; c.scale(1 / sq, sq); }
  const tilt = TILT[p.atk] || 0; c.translate(0, -20); c.rotate(tilt); c.translate(0, 20);
  c.lineCap = 'round';
  const u = () => { c.beginPath(); c.moveTo(-13, -5); c.lineTo(-13, -30); c.arc(0, -30, 13, Math.PI, 0); c.lineTo(13, -5); };
  u(); c.strokeStyle = '#8cc8ec'; c.lineWidth = 19; c.stroke();
  u(); c.strokeStyle = '#b9e2f8'; c.lineWidth = 15; c.stroke();
  c.save(); c.translate(-2, -2); u(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.stroke(); c.restore();
  if (p.hurt) { line(c, 0, -46, 4, -42, '#1d2340', 1.8); line(c, 4, -46, 0, -42, '#1d2340', 1.8); line(c, 8, -46, 12, -42, '#1d2340', 1.8); line(c, 12, -46, 8, -42, '#1d2340', 1.8); }
  else if (((p.t + 100) % 200) < 7) { line(c, 0, -44, 4, -44, '#1d2340', 1.8); line(c, 8, -44, 12, -44, '#1d2340', 1.8); }
  else { ell(c, 2, -44, 2, 2.6, '#1d2340'); ell(c, 10, -44, 2, 2.6, '#1d2340'); ell(c, 2.6, -45, 0.7, 0.7, '#fff'); ell(c, 10.6, -45, 0.7, 0.7, '#fff'); }
  ell(c, -2, -39.5, 3.2, 1.9, 'rgba(255,120,150,.75)'); ell(c, 14.5, -39.5, 3.2, 1.9, 'rgba(255,120,150,.75)');
  poly(c, [[3.5, -41.5], [17, -38.5], [3.5, -35.5]], '#f5a623'); line(c, 4.5, -38.5, 15, -38.5, '#c47a1e', 0.9);
  c.restore();
}

function drawCocoDun(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.4) * 5 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.4)) * 3 : Math.sin(p.t * 0.07) * 0.8;
  [[-7 + fs, 1], [8 - fs, 1]].forEach(([x]) => { line(c, x, -10, x, -3, '#f2a541', 3); line(c, x, -2, x - 5, 0, '#f2a541', 2.4); line(c, x, -2, x + 6, 0, '#f2a541', 2.4); line(c, x, -2, x + 1, 1, '#f2a541', 2.4); });
  c.save(); c.translate(0, bob);
  const flap = p.air ? Math.sin(p.t * 0.6) * 0.6 : 0.2;
  c.fillStyle = rg(c, -8, -44, 4, 34, [[0, '#a6dc6e'], [0.6, '#6fb23f'], [1, '#4a8a28']]);
  c.beginPath(); c.ellipse(0, -32, 24, 26, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(40,90,20,.25)'; c.lineWidth = 1.5;
  for (let k = -2; k <= 2; k++) { c.beginPath(); c.ellipse(0, -32, Math.abs(k) * 8 + 2, 25, 0, -Math.PI / 2 - 0.5, Math.PI / 2 + 0.5); c.stroke(); }
  flipper(c, -11, -34, 0.45 + flap, 6, 10, '#2f6b1f');
  c.save(); c.translate(-11, -34); c.rotate(0.45 + flap); c.beginPath(); c.ellipse(0, 8, 6, 10, 0, 0, Math.PI * 2); c.strokeStyle = 'rgba(20,50,10,.6)'; c.lineWidth = 1.2; c.stroke(); c.restore();
  ell(c, 0, -56, 17, 5.5, '#f7f6ea'); ell(c, 0, -56, 12, 3.6, '#e7efd4');
  c.beginPath(); c.moveTo(1, -56); c.lineTo(3, -72); c.lineTo(11, -80); c.strokeStyle = '#ffd23f'; c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  c.beginPath(); c.moveTo(1, -56); c.lineTo(3, -72); c.lineTo(11, -80); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.2; c.stroke();
  if (p.hurt) { eye(c, 7, -40, 3, p); eye(c, 15, -40, 3, p); }
  else { ell(c, 7, -40, 3, 3.3, '#111'); ell(c, 15, -40, 3, 3.3, '#111'); ell(c, 8, -41.2, 1, 1, '#fff'); ell(c, 16, -41.2, 1, 1, '#fff'); }
  poly(c, [[11, -37], [15.5, -32.5], [11, -28], [6.5, -32.5]], '#f2a541'); line(c, 6.5, -32.5, 15.5, -32.5, '#c47a1e', 1);
  flipper(c, 18, -34, p.atk ? limbAngle(p) : -0.4 - flap, 6, 9, '#2f6b1f');
  c.restore();
}

function drawBagheera(c, p) {
  const g = p.t * 0.38, run = p.run, crouch = p.atk === 'spc' ? 4 : 0;
  c.beginPath(); c.moveTo(-28, -32 + crouch);
  c.bezierCurveTo(-46, -30, -54, -40 + Math.sin(p.t * 0.08) * 4, -50, -56 + Math.sin(p.t * 0.08) * 5);
  c.strokeStyle = lg(c, -28, -32, -50, -58, [[0, '#16161c'], [1, '#a8dcf5']]); c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
  const legP = (x, ph, col) => {
    const s = run ? Math.sin(ph) * 7 : p.air ? 4 : 0, lift = run ? Math.max(0, Math.cos(ph)) * 4 : 0;
    line(c, x, -24 + crouch, x + s * 0.4, -12 - lift * 0.4, col, 7); line(c, x + s * 0.4, -12 - lift * 0.4, x + s, -3 - lift, col, 6);
    ell(c, x + s + 2, -2.5 - lift, 5, 2.6, col);
  };
  const G = lg(c, 0, -56, 0, -2, [[0, '#a8dcf5'], [0.3, '#5f97bd'], [0.62, '#1c2430'], [1, '#08080c']]);
  legP(-18, g + Math.PI, G); legP(18, g, G);
  c.save(); c.translate(0, crouch);
  c.fillStyle = G;
  c.beginPath(); c.ellipse(0, -29, 31, 12.5, 0, 0, Math.PI * 2); c.fill();
  ell(c, 22, -30, 12, 12, G);
  c.globalAlpha = 0.35; ell(c, -2, -38, 22, 3, '#e4f5ff'); c.globalAlpha = 1;
  ell(c, 34, -37, 12, 10.5, G);
  ell(c, 43, -33, 6.5, 5, '#3b5a72'); ell(c, 48.5, -35, 2, 1.6, '#0d0d12');
  poly(c, [[26, -44], [28, -53], [33, -46]], '#9fd3ee'); poly(c, [[34, -46], [37, -54], [40, -45]], '#9fd3ee');
  if (p.hurt) { line(c, 37, -41, 42, -37, '#d6e05a', 2); line(c, 42, -41, 37, -37, '#d6e05a', 2); }
  else { ell(c, 39.5, -39, 3.6, 2.2, '#d6e05a', -0.2); ell(c, 40, -39, 0.8, 2, '#111'); }
  c.strokeStyle = 'rgba(200,200,210,.35)'; c.lineWidth = 0.8;
  [[-1, -31], [1, -33.5], [0, -36]].forEach(([dx, yy]) => { c.beginPath(); c.moveTo(45, -33); c.lineTo(56, yy + dx); c.stroke(); });
  const a = p.atk === 'fwd' || p.atk === 'side' || p.atk === 'grab' ? -1.4 : p.atk === 'up' ? -2.6 : null;
  if (a !== null) { c.save(); c.translate(24, -26); c.rotate(a); line(c, 0, 0, 0, 20, '#1c2430', 7); ell(c, 0, 22, 5, 4, '#0d0d12'); [-3, 0, 3].forEach(k => line(c, k, 25, k * 1.3, 29, '#e8e8f0', 1.3)); c.restore(); }
  else legP(26, g + 0.6, G);
  c.restore();
  legP(-10, g + 0.6 + Math.PI, G);
}
