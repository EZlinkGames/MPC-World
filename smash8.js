// ===== Fighter drawings copied from MPC Smash (players.js: Pierre, Stitch, Pitaya) =====
function crochet(c, x, y, rx, ry, col) {
  c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.clip();
  c.strokeStyle = col; c.lineWidth = 0.9; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
  for (let yy = y - ry + 2, row = 0; yy < y + ry; yy += 4, row++)
    for (let xx = x - rx + (row % 2) * 2; xx < x + rx; xx += 4) { c.moveTo(xx - 1.4, yy - 1.2); c.lineTo(xx, yy + 1); c.lineTo(xx + 1.4, yy - 1.2); }
  c.stroke(); c.restore();
}
function plasticEye(c, x, y, r, p) {
  if (p.hurt) return eye(c, x, y, r, p);
  if (((p.t + 80) % 210) < 6) return line(c, x - r, y, x + r, y, '#111', 1.5);
  ell(c, x, y, r, r, '#0d0d12');
  ell(c, x - r * 0.35, y - r * 0.38, r * 0.34, r * 0.3, '#ffffff');
  ell(c, x + r * 0.38, y + r * 0.36, r * 0.13, r * 0.13, 'rgba(255,255,255,.65)');
}
function knitEye(c, x, y, r, p) {
  if (p.hurt) return eye(c, x, y, r, p);
  if (((p.t + 30) % 200) < 6) return line(c, x - r, y, x + r, y, '#111', 1.5);
  ell(c, x, y, r, r * 1.1, '#141418');
  c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 0.6; c.beginPath();
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; c.moveTo(x - Math.cos(a) * r * 0.8, y - Math.sin(a) * r * 0.8); c.lineTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8); }
  c.stroke();
}
function pierreCamera(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#2b2d42'; c.beginPath(); c.roundRect(-8, -5, 16, 10, 2.5); c.fill();
  c.fillStyle = '#3d405b'; c.fillRect(-5, -7.5, 5, 3);
  ell(c, 2, 0, 4.2, 4.2, '#8d99ae'); ell(c, 2, 0, 2.6, 2.6, '#1d2340'); ell(c, 1.2, -0.8, 0.9, 0.9, '#ffffff');
  ell(c, -6, -3, 1, 1, '#f4b41a');
  c.restore();
}
function pierreSuitcase(c) {
  c.fillStyle = '#8a5a2b'; c.beginPath(); c.roundRect(-11, 4, 22, 17, 3); c.fill();
  line(c, -4, 4, -4, 0, '#5a3b22', 2); line(c, 4, 4, 4, 0, '#5a3b22', 2); line(c, -4, 0, 4, 0, '#5a3b22', 2);
  ell(c, -5, 10, 3, 3, '#e63946'); ell(c, 5, 15, 3.2, 2.4, '#2a6fdb'); c.fillStyle = '#f4b41a'; c.fillRect(1, 7, 6, 4); ell(c, -4, 17, 2.4, 2, '#2a9d58');
}
const PI_BLUE = '#6fb4ea', PI_DARK = '#4f97d2', PI_WHITE = '#fbfaf5';
function drawPierre(c, p) {
  const t = p.actT, an = p.anim, fs = p.run ? Math.sin(p.t * 0.33) * 5 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.33)) * 3 : Math.sin(p.t * 0.06) * 0.8;
  ell(c, -9 + fs, -2, 7, 3, '#f28c28'); ell(c, 10 - fs, -2, 7, 3, '#f28c28');
  c.save(); c.translate(0, bob);
  if (p.run) c.rotate(Math.sin(p.t * 0.33) * 0.05);
  flipper(c, -23, -34, (an === 'flag' ? -2.4 : 0.5) + (p.air ? Math.sin(p.t * 0.45) * 0.5 : 0), 5, 11, PI_DARK);
  ell(c, 0, -30, 27, 28, PI_BLUE); crochet(c, 0, -30, 27, 28, 'rgba(40,95,135,.26)');
  ell(c, 5, -24, 19, 19, PI_WHITE); crochet(c, 5, -24, 19, 19, 'rgba(150,140,120,.28)');
  ell(c, -9, -46, 7, 4, 'rgba(255,255,255,.25)', -0.5);
  plasticEye(c, 6, -42, 3.6, p); plasticEye(c, 16, -42, 3.6, p);
  ell(c, 15, -34, 9, 3.6, '#f28c28'); line(c, 7, -34, 23, -34, '#c4661a', 0.8);
  const photo = an === 'photo' && t < 22;
  if (!photo) {
    c.beginPath(); c.moveTo(-14, -48); c.quadraticCurveTo(-2, -26, 10, -18); c.strokeStyle = '#3d405b'; c.lineWidth = 1.4; c.stroke();
    pierreCamera(c, 10, -16, 0.8);
  }
  let a = p.atk ? limbAngle(p) : -0.35 - Math.sin(p.t * 0.08) * 0.08;
  if (photo) a = -2.6; else if (an === 'suitcase') a = t < 8 ? -1.1 : -0.35; else if (an === 'flag') a = -2.5; else if (an === 'balloon') a = -2.9;
  flipper(c, 25, -27, a, 5, 11, PI_DARK);
  if (photo) pierreCamera(c, 29, -42, 1);
  if (an === 'suitcase' && t < 8) { const [hx, hy] = limbEnd(25, -27, a, 16); c.save(); c.translate(hx, hy); c.rotate(a); pierreSuitcase(c); c.restore(); }
  c.restore();
}
const ST_RED = '#d93a48', ST_DARK = '#a82633';
function drawStitch(c, p) {
  const t = p.actT, an = p.anim, fs = p.run ? Math.sin(p.t * 0.38) * 5 : 0;
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.38)) * 3 : Math.sin(p.t * 0.065) * 0.8;
  ell(c, -7 + fs, -2, 6, 2.6, '#f28c28'); ell(c, 8 - fs, -2, 6, 2.6, '#f28c28');
  c.save(); c.translate(0, bob);
  flipper(c, -16, -24, 0.45 + (p.air ? Math.sin(p.t * 0.45) * 0.5 : 0), 4, 9, ST_DARK);
  ell(c, 0, -19, 18, 18, ST_RED); ell(c, 2, -48, 13.5, 13, ST_RED);
  crochet(c, 0, -19, 18, 18, 'rgba(90,10,20,.25)'); crochet(c, 2, -48, 13.5, 13, 'rgba(90,10,20,.25)');
  ell(c, 4, -17, 13, 13, PI_WHITE); crochet(c, 4, -17, 13, 13, 'rgba(150,140,120,.28)');
  const sw = Math.sin(p.t * 0.09) * 0.4;
  for (let i = 0; i < 6; i++) {
    const x = -4.5 + i * 2.6, u = (x - 2) / 13.5, top = -48 - 13 * Math.sqrt(Math.max(0, 1 - u * u));
    line(c, x, top + 1.5, x + sw, top - 9, ST_DARK, 0.8);
  }
  knitEye(c, 6.5, -50, 1.8, p); knitEye(c, 13, -50, 1.8, p);
  poly(c, [[14, -45], [20.5, -43.5], [14, -41.5]], '#f28c28');
  let a = p.atk ? limbAngle(p) : 0.35 + Math.sin(p.t * 0.09) * 0.08;
  if (an === 'hook') a = -1.6; else if (an === 'yarn') a = t < 8 ? -2.5 : -1.3; else if (an === 'knot') a = -0.2;
  flipper(c, 13, -26, a, 4, 9, ST_DARK);
  const [hx, hy] = limbEnd(13, -26, a, 14);
  if (an === 'hook' && t < 26) { c.save(); c.translate(hx, hy); c.rotate(a); line(c, 0, 0, 0, 26, '#c0c7cf', 2.2); c.beginPath(); c.arc(-2, 26, 2.4, 0, Math.PI); c.strokeStyle = '#c0c7cf'; c.lineWidth = 2.2; c.stroke(); c.restore(); }
  if (an === 'yarn' && t < 8) { ell(c, hx, hy, 6, 6, ST_RED); c.beginPath(); c.arc(hx, hy, 4, 0.3, 2.6); c.strokeStyle = '#ffffff'; c.lineWidth = 0.8; c.stroke(); }
  c.restore();
}
const PT_GREEN = '#3dbb4f', PT_DARK = '#2a8a3a', PT_YEL = '#ffd23f';
function drawPitaya(c, p) {
  const an = p.anim, t = p.actT, fs = p.run ? Math.sin(p.t * 0.5) * 4 : 0;
  const fly = an === 'flutter' && t < 30, bob = fly ? 0 : p.run ? -Math.abs(Math.sin(p.t * 0.5)) * 3 : Math.sin(p.t * 0.08) * 0.8;
  [-4 + fs, 5 - fs].forEach(x => { line(c, x, -8, x, -2, '#9a8a7a', 2); line(c, x - 3, -1, x + 4, -1, '#9a8a7a', 1.8); });
  c.save(); c.translate(0, bob);
  if (an === 'peck' && t < 22) { c.translate(0, -16); c.rotate(0.5); c.translate(0, 16); }
  const flap = fly ? Math.sin(p.t * 1.4) * 1.1 : 0;
  flipper(c, -8, -26, (fly ? -2.2 + flap : 0.45 + (p.air ? Math.sin(p.t * 0.5) * 0.6 : 0)), 4.5, 11, PT_YEL);
  ell(c, 0, -20, 13, 17, PT_GREEN); crochet(c, 0, -20, 13, 17, 'rgba(15,70,25,.28)');
  ell(c, 3, -17, 8, 11.5, PT_YEL); crochet(c, 3, -17, 8, 11.5, 'rgba(150,110,10,.3)');
  ell(c, 4, -36, 11, 10, PT_GREEN); crochet(c, 4, -36, 11, 10, 'rgba(15,70,25,.28)');
  [[-1, -45, -0.6], [3, -47, -0.2], [7, -46, 0.3]].forEach(([x, y, r]) => { ell(c, x, y, 2, 4.5, PT_DARK, r); line(c, x, y - 3, x, y + 3, 'rgba(10,50,18,.35)', 0.6); });
  plasticEye(c, 5, -38, 2.8, p); plasticEye(c, 12, -38, 2.8, p);
  c.fillStyle = '#3a3f4a'; c.beginPath(); c.moveTo(13, -36); c.quadraticCurveTo(22, -37, 20, -29); c.quadraticCurveTo(17, -31, 13, -31); c.closePath(); c.fill();
  let a = p.atk ? limbAngle(p) : 0.4 + Math.sin(p.t * 0.1) * 0.08;
  if (fly) a = -2.2 - flap; else if (an === 'toss') a = t < 8 ? -2.6 : -1.2; else if (an === 'drop') a = t < 8 ? -1.2 : -0.3;
  flipper(c, 6, -26, a, 4.5, 11, PT_YEL);
  if (an === 'toss' && t < 8) { const [hx, hy] = limbEnd(6, -26, a, 15); pitayaFruit(c, hx, hy, 0.8); }
  if (an === 'drop' && t < 8) { const [hx, hy] = limbEnd(6, -26, a, 15); pierreCamera(c, hx, hy + 3, 0.9); }
  c.restore();
}
function pitayaFruit(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 0, 0, 8, 10, '#e83e8c');
  [[-6, -5, -0.8], [6, -4, 0.8], [-6, 4, -2.2], [6, 5, 2.2], [0, -10, 0]].forEach(([px, py, r]) => { c.save(); c.translate(px, py); c.rotate(r); poly(c, [[-2, 0], [2, 0], [0, -5]], '#7cc24a'); c.restore(); });
  ell(c, -2.5, -3, 2, 3, 'rgba(255,255,255,.35)');
  c.restore();
}
