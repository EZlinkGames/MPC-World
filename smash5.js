// ===== Fighter drawings copied from MPC Smash (fighters-b.js, part 2) =====
function drawSimo(c, p) {
  const st = p.run ? Math.sin(p.t * 0.5) * 4 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.5)) * 2 : Math.sin(p.t * 0.08) * 0.6;
  const tw = Math.sin(p.t * 0.12) * 5;
  c.beginPath(); c.moveTo(-14, -9); c.quadraticCurveTo(-30, -6 + tw, -36, -18 - tw); c.strokeStyle = '#e8a3a8'; c.lineWidth = 2.4; c.lineCap = 'round'; c.stroke();
  ell(c, -6 + st, -1.5, 4.5, 2, '#e8a3a8'); ell(c, 8 - st, -1.5, 4.5, 2, '#e8a3a8');
  c.save(); c.translate(0, bob);
  ell(c, -2, -11, 16, 10, '#9a9ca3'); ell(c, 1, -8, 9, 5, '#c9cbd1');
  ell(c, 12, -18, 9, 8, '#9a9ca3'); poly(c, [[17, -22], [28, -16], [17, -12]], '#9a9ca3'); ell(c, 28, -16, 2.2, 2, '#f06a8a');
  ell(c, 6, -27, 6, 6, '#9a9ca3'); ell(c, 6, -27, 3.8, 3.8, '#f2b8c0');
  ell(c, 12, -27, 5, 5, '#8b8d94'); ell(c, 12, -27, 3, 3, '#f2b8c0');
  eye(c, 16, -20, 2.4, p);
  [[-2, -1], [0, 1.5], [2, 3.5]].forEach(([d, e]) => line(c, 24, -15, 33, -15 + d * 1.5 + e * 0.2, 'rgba(40,40,50,.55)', 0.8));
  ell(c, 21, -12, 1.6, 1, '#fff');
  const a = p.atk ? limbAngle(p) : 0.3, [ex, ey] = limbEnd(8, -10, a, 7);
  line(c, 8, -10, ex, ey, '#8b8d94', 2.6);
  c.restore();
}

function penguinBase(c, p, body, feetCol) {
  const fs = p.run ? Math.sin(p.t * 0.35) * 6 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.35)) * 3 : Math.sin(p.t * 0.06);
  ell(c, -8 + fs, -3, 9, 4, feetCol); ell(c, 10 - fs, -3, 9, 4, feetCol);
  c.save(); c.translate(0, bob);
  ell(c, 0, -31, 22, 28, body); ell(c, 5, -26, 14, 20, '#fffaf0');
  return bob;
}
const HOPE_BLUE = '#2a6fdb';
function hopeFoot(c, x, y) {
  ell(c, x, y - 1.5, 5, 2.8, HOPE_BLUE);
  [-0.4, 0, 0.4].forEach(a => ell(c, x + 4 + Math.cos(a) * 3, y - 1.5 + Math.sin(a) * 3, 3.4, 1.8, HOPE_BLUE, a));
}
function hopeFlipper(c, x, y, a) {
  c.save(); c.translate(x, y); c.rotate(a);
  ell(c, 0, 12, 6, 14, '#141826');
  c.beginPath(); c.rect(-7, 12, 14, 16); c.clip(); ell(c, 0, 12, 6, 14, HOPE_BLUE);
  c.restore();
}
function hopeText(c, p) {
  const m = c.getTransform(), mir = p.mirror !== undefined ? p.mirror : m.a * m.d - m.b * m.c < 0;
  c.save(); c.translate(3, -21); if (mir) c.scale(-1, 1);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#1d2340';
  c.font = 'bold 8px "Trebuchet MS", sans-serif'; c.fillText('Hope', 0, -7.5);
  c.font = 'bold 6.5px "Trebuchet MS", sans-serif'; c.fillText('F', -3.8, 0.3);
  ell(c, 0, 0, 2.3, 2.3, '#d62828');
  c.fillStyle = '#1d2340'; c.fillText('r', 3.6, 0.3); c.fillText('Japan', 0, 7.5);
  c.restore();
}
function drawHope(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.35) * 6 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.35)) * 3 : Math.sin(p.t * 0.06);
  const t = p.actT, crane = p.anim === 'crane', kick = crane && t >= 10 && t < 20;
  c.save();
  if (p.anim === 'dragon' && t >= 3 && t < 22) c.scale(Math.cos(t * 0.6), 1);
  if (crane && !kick) hopeFoot(c, 3, -6);
  else { hopeFoot(c, -7 + fs, -1); hopeFoot(c, 9 - fs, -1); }
  if (kick) { line(c, 4, -10, 24, -20, HOPE_BLUE, 5); hopeFoot(c, 25, -19); }
  c.translate(0, bob);
  ell(c, 0, -21, 19, 19, '#1b1f2e'); ell(c, 2, -49, 15, 14.5, '#1b1f2e');
  ell(c, 3, -21, 15.5, 16, '#fffaf0'); ell(c, 5, -48, 11, 10.5, '#fffaf0');
  if (p.hurt) { eye(c, 2, -50, 3.6, p); eye(c, 11, -50, 3.6, p); }
  else if (((p.t + 100) % 190) < 6) { line(c, -1, -50, 5, -50, '#111', 1.6); line(c, 8, -50, 14, -50, '#111', 1.6); }
  else { ell(c, 2, -50, 3.3, 3.6, HOPE_BLUE); ell(c, 11, -50, 3.3, 3.6, HOPE_BLUE); ell(c, 2.8, -50.6, 1.3, 1.3, '#ffffff'); ell(c, 11.8, -50.6, 1.3, 1.3, '#ffffff'); }
  ell(c, 15, -44, 7, 2.3, '#f4a300'); line(c, 9, -44, 21, -44, 'rgba(120,60,0,.35)', 0.8);
  hopeText(c, p);
  let a = p.atk ? limbAngle(p) : 0.35;
  if (p.anim === 'chain' && t >= 4 && t < 29) a = t % 3 < 2 ? -1.65 : -1.15;
  else if (crane) a = kick ? -0.6 : -2.5;
  else if (p.anim === 'mantis') a = -2.1;
  if (crane || p.anim === 'mantis') hopeFlipper(c, -12, -34, crane ? 2.5 : 2.1);
  hopeFlipper(c, -4, -34, a);
  c.restore();
}
function drawPongo(c, p) {
  penguinBase(c, p, '#22305a', '#ffffff');
  c.fillStyle = '#ff7f11'; c.beginPath(); c.moveTo(-17, -44); c.lineTo(-8, -46); c.quadraticCurveTo(4, -38, 14, -46); c.lineTo(20, -42); c.lineTo(19, -12); c.quadraticCurveTo(0, -6, -20, -12); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.font = 'bold 13px "Trebuchet MS", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('10', 6, -26);
  line(c, -18, -42, -6, -44, '#fff', 1.5);
  c.fillStyle = '#fff'; c.fillRect(-16, -55, 32, 5); c.fillStyle = '#e63946'; c.fillRect(-16, -53.5, 32, 2);
  line(c, 2, -44, 12, -36, '#2a6fdb', 1.2); ell(c, 13, -35, 3, 2.2, '#c0c7cf');
  eye(c, 9, -45, 5.8, p);
  line(c, 4, -52, 15, -51, '#0f1730', 2.2);
  poly(c, [[17, -41], [30, -38], [17, -34]], '#f28c28');
  const a = p.atk ? limbAngle(p) : 0.3 + Math.sin(p.t * 0.1) * 0.1;
  flipper(c, -3, -38, a, 6.5, 15, '#18223f'); c.save(); c.translate(-3, -38); c.rotate(a); c.fillStyle = '#e63946'; c.fillRect(-6, 12, 12, 4); c.restore();
  c.restore();
  line(c, -14, -3, -2, -3, '#2a6fdb', 1.5); line(c, 4, -3, 16, -3, '#2a6fdb', 1.5);
}
