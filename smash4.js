// ===== Fighter drawings copied from MPC Smash (fighters-b.js, part 1) =====
const XP_RED = '#d62839';
function xEar(c, x, y, a) {
  c.save(); c.translate(x, y); c.rotate(a); c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = XP_RED; c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-1, -12, 2, -24); c.stroke();
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(-0.5, -9); c.quadraticCurveTo(-6, -11, -8, -17); c.stroke();
  c.beginPath(); c.moveTo(1, -16); c.quadraticCurveTo(6, -18, 8, -25); c.stroke();
  line(c, -2.6, -5, 2.4, -5.6, '#f4c430', 1.8); line(c, -2.2, -13, 2.6, -13.6, '#f4c430', 1.8);
  c.restore();
}
function xFlip(c, x, y, a) {
  c.save(); c.translate(x, y); c.rotate(a);
  c.beginPath(); c.ellipse(0, 8, 4.5, 10.5, 0, 0, Math.PI * 2); c.fillStyle = '#1b1b1f'; c.fill(); c.clip();
  c.fillStyle = XP_RED; c.fillRect(-5, 13, 10, 7);
  c.restore();
}
function xScarf(c, x, y, w, h) {
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, 3); c.clip();
  const cols = [XP_RED, '#2a9d58', '#ffffff'];
  for (let k = 0; k * 4 < w; k++) { c.fillStyle = cols[k % 3]; c.fillRect(x + k * 4, y, 4, h); }
  c.restore();
}
function drawXPing(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.4) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.4)) * 3 : Math.sin(p.t * 0.06) * 0.9;
  ell(c, -6 + fs, -3, 7, 3, '#26262b'); ell(c, 8 - fs, -3, 7, 3, '#26262b');
  c.save(); c.translate(0, bob);
  const sw = Math.sin(p.t * 0.1) * 0.35;
  xEar(c, -6, -48, -0.45 + sw); xEar(c, 12, -49, 0.45 + sw);
  xFlip(c, -12, -34, p.air ? -0.9 + Math.sin(p.t * 0.45) * 0.5 : 0.35);
  ell(c, 0, -28, 18, 25, '#1b1b1f');
  ell(c, 3, -20, 12, 15, '#ffffff');
  ell(c, 6, -42, 10.5, 8.5, '#ffffff');
  if (p.hurt) { eye(c, 2, -45, 3, p); eye(c, 10, -45, 3, p); }
  else if (((p.t + 100) % 200) < 6) { line(c, 0, -45, 4.5, -45, '#111', 1.5); line(c, 8, -45, 12.5, -45, '#111', 1.5); }
  else { [2, 10].forEach(x => { ell(c, x, -45, 2.4, 3.4, '#111'); ell(c, x, -43.1, 0.9, 0.9, '#ffffff'); }); }
  ell(c, 9, -38.5, 7.5, 3.2, '#f28c28'); line(c, 2.5, -38.5, 15.5, -38.5, '#c4661a', 0.8);
  xScarf(c, -18, -35, 36, 6);
  c.save(); c.translate(-9, -31); c.rotate(0.15 + (p.run ? Math.sin(p.t * 0.4) * 0.2 : 0)); xScarf(c, -3.5, 0, 8, 15); c.restore();
  xFlip(c, 11, -32, p.atk ? limbAngle(p) : -0.3);
  c.restore();
}

function drawBrocoDun(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.4) * 4 : 0;
  [-6 + fs, 7 - fs].forEach(x => { line(c, x, -9, x, -3, '#f28c28', 2.5); line(c, x, -2, x - 4, 0, '#f28c28', 2); line(c, x, -2, x + 5, 0, '#f28c28', 2); });
  c.save(); c.translate(0, dunBob(p));
  c.fillStyle = lg(c, -18, 0, 18, 0, [[0, '#5f9e3f'], [0.5, '#8bc34a'], [1, '#4f8a33']]);
  c.beginPath(); c.moveTo(-17, -10); c.bezierCurveTo(-20, -28, -15, -46, -11, -54); c.lineTo(11, -54); c.bezierCurveTo(15, -46, 20, -28, 17, -10); c.quadraticCurveTo(0, -4, -17, -10); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,90,20,.25)'; c.lineWidth = 1.2; [-8, 0, 8].forEach(x => { c.beginPath(); c.moveTo(x * 1.3, -10); c.quadraticCurveTo(x * 0.9, -32, x * 0.6, -54); c.stroke(); });
  flipper(c, -14, -32, 0.45 + (p.air ? Math.sin(p.t * 0.6) * 0.6 : 0.2), 5, 9, '#b5e48c');
  const sw = Math.sin(p.t * 0.07) * 0.6;
  [[-24, -62, 9], [24, -62, 9], [-15, -58, 11], [15, -58, 11], [-12, -72, 12], [12, -72, 12], [0, -80, 13], [0, -62, 13]].forEach(([x, y, r], i) => {
    x += sw * (y + 54) / -20;
    ell(c, x, y, r, r * 0.92, '#2e7d32');
    for (let k = 0; k < 6; k++) { const a = k * 1.05 + i; ell(c, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.5, r * 0.32, r * 0.3, k % 2 ? '#3f9a3a' : '#43a047'); }
    ell(c, x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.18, 'rgba(160,220,120,.55)');
  });
  dunFace(c, 9, -38, p);
  flipper(c, 15, -32, p.atk ? limbAngle(p) : -0.4, 5, 9, '#b5e48c');
  c.restore();
}

const TR_GREEN = '#43a047', TR_DARK = '#2e7d32', TR_BELLY = '#c5e1a5';
function trTeeth(c, x1, x2, y, dir) {
  c.fillStyle = '#ffffff';
  for (let x = x1; x < x2; x += 4.5) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y); c.lineTo(x + 2, y - dir * 4.5); c.closePath(); c.fill(); }
}
function drawTRexie(c, p) {
  const st = p.run ? Math.sin(p.t * 0.3) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.3)) * 3 : Math.sin(p.t * 0.05) * 1;
  const tw = Math.sin(p.t * 0.08) * 4;
  c.fillStyle = TR_DARK;
  c.beginPath(); c.moveTo(-12, -42); c.quadraticCurveTo(-34, -34 + tw, -46, -18 + tw); c.quadraticCurveTo(-30, -20, -10, -20); c.closePath(); c.fill();
  [[-9 + st, TR_DARK], [9 - st, TR_GREEN]].forEach(([x, col]) => {
    ell(c, x, -12, 8, 11, col); ell(c, x + 3, -2, 9, 3.5, col);
    line(c, x + 10, -2, x + 13, -1, '#ffffff', 1.5);
  });
  c.save(); c.translate(0, bob);
  ell(c, 0, -34, 20, 22, TR_GREEN);
  ell(c, 6, -30, 11, 16, TR_BELLY);
  ell(c, -10, -44, 3, 2, TR_DARK); ell(c, -14, -34, 2.5, 2, TR_DARK); ell(c, -6, -52, 2.5, 1.8, TR_DARK);
  const open = p.atk ? 7 : 3.5 + Math.sin(p.t * 0.07) * 1;
  ell(c, 10, -60, 12, 9, TR_GREEN);
  c.fillStyle = TR_GREEN; c.beginPath(); c.roundRect(4, -78, 30, 15, 7); c.fill();
  c.fillStyle = '#c62828'; c.beginPath(); c.roundRect(10, -64, 23, open + 3, 3); c.fill();
  ell(c, 22, -62 + open * 0.6, 6, 1.8, '#ef5350');
  trTeeth(c, 12, 33, -63.5, -1);
  c.fillStyle = TR_GREEN; c.beginPath(); c.roundRect(6, -62 + open, 26, 7, 4); c.fill();
  trTeeth(c, 13, 31, -62 + open, 1);
  ell(c, 30, -74, 1.4, 1, TR_DARK);
  if (p.hurt) eye(c, 16, -72, 3, p);
  else if (((p.t + 60) % 210) < 6) line(c, 13, -72, 19, -72, '#111', 1.8);
  else { ell(c, 16, -72, 3, 3.6, '#111'); ell(c, 15, -73.4, 1, 1, '#ffffff'); }
  const aa = p.atk ? limbAngle(p) : 0.3 + Math.sin(p.t * 0.1) * 0.15;
  c.save(); c.translate(14, -42); c.rotate(aa); line(c, 0, 0, 9, 3, TR_DARK, 4); line(c, 9, 3, 12, 6, '#ffffff', 1.2); c.restore();
  c.restore();
}

const limbEnd = (x, y, a, L) => [x - Math.sin(a) * L, y + Math.cos(a) * L];
function tyEye(c, x, y, r, iris, p) {
  if (p.hurt) return eye(c, x, y, r * 0.8, p);
  if (((p.t + 40) % 200) < 6) return line(c, x - r, y, x + r, y, '#111', 1.6);
  ell(c, x, y, r, r * 1.12, iris); ell(c, x + r * 0.12, y + r * 0.05, r * 0.62, r * 0.68, '#111');
  ell(c, x - r * 0.25, y - r * 0.38, r * 0.32, r * 0.32, '#fff'); ell(c, x + r * 0.35, y + r * 0.35, r * 0.14, r * 0.14, '#fff');
}
function heart(c, x, y, s, col) { ell(c, x - s * 0.5, y, s * 0.55, s * 0.55, col); ell(c, x + s * 0.5, y, s * 0.55, s * 0.55, col); poly(c, [[x - s * 1.02, y + s * 0.15], [x + s * 1.02, y + s * 0.15], [x, y + s * 1.3]], col); }

function drawPlatteTys(c, p) {
  const gallop = p.anim === 'stampede' && p.actT >= 6 && p.actT < 24, buck = p.anim === 'stampede' && p.actT >= 24 && p.actT < 34;
  const run = p.run || gallop ? Math.sin(p.t * (gallop ? 0.8 : 0.3)) : 0, sway = Math.sin(p.t * 0.07) * 1.4 + run * 1.6;
  const topple = p.anim === 'topple' ? Math.min(1, p.actT / 12) * (p.actT < 30 ? 1 : Math.max(0, 1 - (p.actT - 30) / 6)) : 0;
  c.save(); if (topple) { c.rotate(topple * 1.2); }
  if (gallop) c.translate(0, -Math.abs(run) * 5);
  if (buck) c.rotate(Math.sin((p.actT - 24) * 0.9) * 0.12);
  const lx = k => sway * k;
  ell(c, -6 + run * 4, -2, 6, 3, '#f28c28'); ell(c, 7 - run * 4, -2, 6, 3, '#f28c28');
  ell(c, 0, -13, 14, 13, '#1f2a44'); ell(c, 3, -10, 9, 9, '#fffaf0');
  flipper(c, -10, -16, p.atk ? limbAngle(p) : 0.3, 3.5, 7, '#161f36');
  tyEye(c, 1, -17, 3.6, '#4aa3df', p); tyEye(c, 9, -17, 3.6, '#4aa3df', p);
  poly(c, [[12, -13], [17, -11.5], [12, -10]], '#f28c28');
  heart(c, -13, -8, 3, '#d62839');
  c.save(); c.translate(lx(1), 0);
  ell(c, 0, -37, 13, 11.5, '#fbfbf7');
  [[-9, -44, -6, -29], [-3, -47, -1, -28], [-12, -38, -9, -30], [4, -47, 4, -42]].forEach(([a, b, d, e]) => line(c, a, b, d, e, '#1d1d24', 2.4));
  ell(c, 10, -33, 5.5, 4.5, '#3b3b44'); ell(c, 12, -34, 1, 1, '#111');
  poly(c, [[-7, -47], [-3, -53], [1, -48]], '#1d1d24'); poly(c, [[1, -48], [4, -53], [7, -47]], '#1d1d24');
  tyEye(c, 1, -40, 3.4, '#e0559a', p); tyEye(c, 8, -40, 3.4, '#e0559a', p);
  c.restore();
  c.save(); c.translate(lx(2), 0);
  [['#e6e2d8', -14, -58], ['#fbfaf6', -15, -63], ['#dcd8cc', -12, -67]].forEach(([col, x, y]) => ell(c, x, y, 6, 3, col, -0.5));
  ell(c, 0, -59, 12, 11, '#fbfaf6');
  c.beginPath(); c.ellipse(0, -59, 12, 11, 0, 0, Math.PI * 2); c.strokeStyle = 'rgba(60,50,40,.18)'; c.lineWidth = 1.2; c.stroke();
  ell(c, -4, -56, 6, 4.5, '#ece8de', -0.4);
  ell(c, -3, -71, 3, 3.5, '#d62828'); ell(c, 1, -72, 3, 4, '#d62828'); ell(c, 5, -70.5, 2.6, 3, '#d62828');
  poly(c, [[10, -60], [17, -58], [10, -56]], '#f4a300'); ell(c, 11, -54, 2, 3, '#d62828');
  tyEye(c, 1, -62, 3.2, '#2a9d58', p); tyEye(c, 7.5, -62, 3.2, '#2a9d58', p);
  c.restore();
  c.save(); c.translate(lx(3), 0);
  const flap = p.anim === 'owllift' ? Math.sin(p.t * 0.9) * 1.1 : 0.2;
  [[-1, 1], [1, -1]].forEach(([s, r]) => { c.save(); c.translate(s * 10, -82); c.rotate(-s * (0.3 + flap)); ell(c, s * 4, 0, 6, 3.5, '#6a4c93'); c.restore(); });
  c.save(); c.beginPath(); c.ellipse(0, -81, 11.5, 11, 0, 0, Math.PI * 2); c.clip();
  const bh = 22 / OWEN_BANDS.length;
  OWEN_BANDS.forEach((col, i) => { c.fillStyle = col; c.fillRect(-12, -92 + i * bh, 24, bh + 0.6); });
  c.restore();
  poly(c, [[-9, -88], [-8, -97], [-3, -90]], '#6a4c93'); poly(c, [[9, -88], [8, -97], [3, -90]], '#6a4c93');
  ell(c, -1, -82, 5.5, 5.5, 'rgba(255,250,235,.85)'); ell(c, 7, -82, 5.5, 5.5, 'rgba(255,250,235,.85)');
  tyEye(c, -1, -82, 3.6, '#ffb703', p); tyEye(c, 7, -82, 3.6, '#ffb703', p);
  poly(c, [[2, -78], [5, -78], [3.5, -74]], '#f4a261');
  c.restore();
  c.restore();
}

function drawHeyMan(c, p) {
  const hov = Math.sin(p.t * 0.1) * 2.5 - 3, wig = Math.sin(p.t * 0.12);
  ell(c, 0, -1, 14, 3, 'rgba(110,60,180,.25)');
  c.save(); c.translate(0, hov);
  ell(c, -7, -4, 5, 3.5, '#5a2f9e'); ell(c, 8, -4, 5, 3.5, '#5a2f9e');
  [[-5, -1], [6, 1]].forEach(([x, s]) => { line(c, x, -38, x + s * 5 + wig * 2, -50, '#6a3fb5', 2); ell(c, x + s * 5 + wig * 2, -51, 3.5, 3.5, '#b8f25c'); ell(c, x + s * 5 + wig * 2 - 1, -52, 1.2, 1.2, '#fff'); });
  ell(c, 0, -22, 20, 19, '#8e5cd9'); ell(c, 3, -15, 12, 9, '#a983e6');
  ell(c, -12, -30, 4, 2.5, 'rgba(255,255,255,.35)', -0.6);
  if (p.hurt) { eye(c, 2, -26, 5, p); eye(c, 13, -26, 4.5, p); }
  else if (((p.t + 20) % 180) < 6) { line(c, -3, -26, 7, -26, '#111', 2); line(c, 10, -26, 16, -26, '#111', 2); }
  else {
    ell(c, 2, -26, 6, 4, '#16121f', -0.35); ell(c, 13, -26, 4.6, 3.6, '#16121f', 0.35);
    ell(c, 0, -27.5, 1.6, 1.2, '#fff'); ell(c, 11.5, -27.3, 1.3, 1, '#fff');
  }
  c.beginPath(); c.arc(8, -17, 4.5, 0.2, Math.PI - 0.2); c.strokeStyle = '#3b1d6e'; c.lineWidth = 1.8; c.stroke();
  const a = p.atk ? limbAngle(p) : 0.5 + wig * 0.15, [ex, ey] = limbEnd(14, -18, a, 12);
  line(c, 14, -18, ex, ey, '#7a4cc7', 3.4); ell(c, ex, ey, 2.6, 2.6, '#7a4cc7');
  c.restore();
}

function drawArtis(c, p) {
  const SK = '#b4b8bf', DK = '#7b8089', st = p.run ? Math.sin(p.t * 0.25) : 0, bob = p.run ? -Math.abs(st) * 3 : Math.sin(p.t * 0.05);
  c.save();
  [[-1, DK], [1, SK]].forEach(([s, col]) => {
    const sw = st * s * 0.55, kx = 2 + Math.sin(sw) * 18 + 4, ky = -26, fx2 = Math.sin(sw) * 26, fy = -2;
    line(c, 0, -50 + bob, kx, ky + bob * 0.5, col, 5); line(c, kx, ky + bob * 0.5, fx2, fy, col, 4.5); ell(c, fx2 + 4, -1.5, 6, 2.5, col);
  });
  c.save(); c.translate(0, bob);
  c.fillStyle = SK; c.beginPath(); c.roundRect(-7, -88, 14, 42, 7); c.fill();
  line(c, 0, -90, 0, -95, SK, 4);
  ell(c, 2, -103, 9, 11, SK); ell(c, -4, -110, 3, 2, 'rgba(255,255,255,.35)');
  if (p.hurt) { eye(c, 4, -105, 2.6, p); eye(c, 10, -105, 2.6, p); }
  else if (((p.t + 70) % 230) < 6) { line(c, 2, -105, 6, -105, '#111', 1.4); line(c, 8, -105, 12, -105, '#111', 1.4); }
  else { ell(c, 4, -105, 1.7, 2.6, '#111'); ell(c, 10, -105, 1.7, 2.6, '#111'); }
  c.beginPath(); c.arc(8, -99, 2.4, 0.3, Math.PI - 0.3); c.strokeStyle = '#3d4048'; c.lineWidth = 1.2; c.stroke();
  poly(c, [[0, -86], [-8, -90], [-8, -82]], '#d62828'); poly(c, [[0, -86], [8, -90], [8, -82]], '#d62828'); ell(c, 0, -86, 2.4, 2.4, '#a61b1b');
  const cord = p.anim === 'noodle' ? Math.min(1, p.actT / 10) * (p.actT < 18 ? 1 : Math.max(0, 1 - (p.actT - 18) / 8)) : 0;
  const cards = p.anim === 'cards' && p.actT < 16, applause = p.anim === 'applause' && p.actT < 30;
  const back = cards ? -2.4 + Math.min(1, p.actT / 8) * 1.3 : applause ? -2.7 : 0.15 + Math.sin(p.t * 0.06) * 0.08;
  const front = cord ? -1.57 : applause ? -2.7 : p.atk ? limbAngle(p) : -0.3 + Math.sin(p.t * 0.06 + 1) * 0.08;
  [[-1, DK, back], [1, SK, front]].forEach(([s, col, a]) => {
    const [ex, ey] = limbEnd(0, -84, a, 26), [hx, hy] = limbEnd(ex, ey, a + 0.25, 26);
    line(c, 0, -84, ex, ey, col, 4); line(c, ex, ey, hx, hy, col, 3.6); ell(c, hx, hy, 4, 4, col);
    if (s < 0) return;
    const mx = hx + cord * 80, my = hy - cord * 4;
    if (cord) { c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo((hx + mx) / 2, hy + 6 + 14 * (1 - cord), mx, my); c.strokeStyle = '#1d2340'; c.lineWidth = 1.4; c.stroke(); }
    line(c, mx - 1, my + 3, mx + 3, my - 6, '#2b2b33', 3); ell(c, mx + 4, my - 8, 3.8, 3.8, '#c0c7cf'); ell(c, mx + 3, my - 9, 1.2, 1.2, '#ffffff');
  });
  c.restore(); c.restore();
}

function drawCptDodo(c, p) {
  const st = p.run ? Math.sin(p.t * 0.32) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.32)) * 3 : Math.sin(p.t * 0.06);
  const flow = (p.run || p.air ? 12 : 2) + Math.sin(p.t * 0.2) * 3;
  c.beginPath(); c.moveTo(-4, -50 + bob); c.quadraticCurveTo(-30 - flow, -36, -30 - flow, -6); c.lineTo(-4, -12); c.closePath(); c.fillStyle = '#2a6fdb'; c.fill();
  line(c, -30 - flow, -6, -4, -12, '#1b4fa8', 3);
  line(c, -4 + st, -14, -6 + st, -2, '#e9a23b', 3.5); line(c, 6 - st, -14, 8 - st, -2, '#e9a23b', 3.5);
  ell(c, -3 + st, -1.5, 6, 2.5, '#e9a23b'); ell(c, 11 - st, -1.5, 6, 2.5, '#e9a23b');
  c.save(); c.translate(0, bob);
  [['#2a6fdb', -20, -27, -0.2], ['#f4b41a', -23, -31, -0.6], ['#d62828', -22, -36, -0.9], ['#2a6fdb', -25, -39, -1.2], ['#f4b41a', -19, -40, -1.5]].forEach(([col, x, y, r]) => ell(c, x, y, 6, 3, col, r));
  ell(c, 0, -32, 22, 21, '#d62828'); ell(c, 5, -26, 13, 13, '#f4d35e');
  ell(c, 8, -56, 13, 12, '#d62828');
  if (p.hurt) eye(c, 13, -59, 3, p);
  else if (((p.t + 30) % 200) < 6) line(c, 10, -59, 16, -59, '#3a1010', 1.5);
  else { ell(c, 13, -59, 3, 2.9, '#fff'); ell(c, 14, -59, 1.5, 1.6, '#111'); ell(c, 14.5, -59.7, 0.5, 0.5, '#fff'); }
  c.fillStyle = '#e9c46a'; c.beginPath(); c.moveTo(18, -58); c.quadraticCurveTo(34, -60, 34, -50); c.quadraticCurveTo(30, -46, 18, -49); c.closePath(); c.fill();
  c.fillStyle = '#6d4c2f'; c.beginPath(); c.moveTo(30, -56); c.quadraticCurveTo(36, -54, 33, -47); c.quadraticCurveTo(31, -50, 29, -50); c.closePath(); c.fill();
  const a = p.atk ? limbAngle(p) : 0.35 + Math.sin(p.t * 0.1) * 0.1;
  c.save(); c.translate(-6, -38); c.rotate(a); ell(c, 0, 8, 6, 11, '#b51f1f'); c.restore();
  c.restore();
}
