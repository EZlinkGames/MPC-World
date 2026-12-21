// ===== Fighter drawings copied from MPC Smash (players.js: Vogelbekdier, Pinkwin, Roy, Goose) =====
const VB_BROWN = '#8a5a3a', PK_PINK = '#ff8fc8', PK_BEAK = '#e0661a', ROY_BLUE = '#2a6fdb', ROY_ORANGE = '#f28c28', GS_CHIP = '#efc66a', GS_ORANGE = '#f4791f';
function drawVogelbekdier(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.5) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.5)) * 2 : Math.sin(p.t * 0.07) * 0.6;
  [[-14 + fs, '#5a3a24'], [12 - fs, '#5a3a24']].forEach(([x, col]) => { ell(c, x, -3, 6, 3, col); poly(c, [[x + 2, -3], [x + 9, -1], [x + 2, 0]], '#3a2616'); });
  c.save(); c.translate(0, bob);
  const tw = Math.sin(p.t * 0.1) * 0.12;
  c.save(); c.translate(-24, -10); c.rotate(tw);
  ell(c, -14, 0, 16, 6, '#5e3b22');
  c.save(); c.beginPath(); c.ellipse(-14, 0, 16, 6, 0, 0, Math.PI * 2); c.clip();
  c.strokeStyle = 'rgba(30,18,10,.45)'; c.lineWidth = 0.8;
  for (let k = -34; k < 6; k += 5) { c.beginPath(); c.moveTo(k, -7); c.lineTo(k + 7, 7); c.moveTo(k + 7, -7); c.lineTo(k, 7); c.stroke(); }
  c.restore(); c.restore();
  c.fillStyle = lg(c, 0, -26, 0, -2, [[0, '#a06a44'], [1, '#6e4528']]);
  c.beginPath(); c.ellipse(0, -13, 27, 12, 0, 0, Math.PI * 2); c.fill();
  ell(c, 4, -8, 18, 5, '#c4936a');
  c.strokeStyle = 'rgba(60,36,20,.35)'; c.lineWidth = 0.8; for (let k = -18; k < 18; k += 6) { c.beginPath(); c.moveTo(k, -22); c.quadraticCurveTo(k + 2, -18, k + 1, -14); c.stroke(); }
  const slam = p.anim === 'beakslam', st = p.actT || 0;
  const ba = slam ? (st < 10 ? -0.55 * st / 10 : st < 20 ? 0.5 : 0.5 * Math.max(0, 1 - (st - 20) / 12)) : p.atk ? -0.1 : 0;
  c.save(); c.translate(22, -14); c.rotate(ba);
  c.fillStyle = lg(c, 0, -5, 0, 5, [[0, '#3d3d46'], [1, '#26262c']]); c.beginPath(); c.ellipse(10, 0, 13, 5, 0, 0, Math.PI * 2); c.fill();
  ell(c, 18, -2, 1, 0.8, '#5a5a66'); ell(c, 15, -2.5, 1, 0.8, '#5a5a66');
  c.restore();
  if (p.hurt) eye(c, 16, -19, 2.2, p); else { ell(c, 16, -19, 2.2, 2.2, '#111'); ell(c, 15.4, -19.7, 0.7, 0.7, '#fff'); }
  const a = limbAngle(p, 0.5); c.save(); c.translate(10, -10); c.rotate(a); ell(c, 0, 5, 3, 6, '#6e4528'); c.restore();
  c.restore();
}
function drawPinkwin(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.4) * 5 : 0;
  const giggle = Math.sin(p.t * 0.5) * (p.run ? 0 : 1.2);
  const bob = p.run ? -Math.abs(Math.sin(p.t * 0.4)) * 3 : Math.sin(p.t * 0.08) * 1 + giggle * 0.5;
  [-6 + fs, 9 - fs].forEach(x => { ell(c, x, -3, 7.5, 3.2, PK_BEAK); poly(c, [[x + 4, -4], [x + 10, -2], [x + 4, -1]], '#c4520f'); });
  c.save(); c.translate(0, bob);
  flipper(c, -15, -30, p.air ? -0.9 + Math.sin(p.t * 0.45) * 0.5 : 0.4 + giggle * 0.08, 4.5, 11, '#e86fae');
  c.fillStyle = lg(c, -20, 0, 20, 0, [[0, '#e86fae'], [0.5, PK_PINK], [1, '#ffb3dc']]);
  c.beginPath(); c.ellipse(0, -17, 18, 17, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(3, -45, 14, 13, 0, 0, Math.PI * 2); c.fill();
  ell(c, 1.5, -31, 9, 4, PK_PINK);
  ell(c, 4, -16, 12, 13, '#ffffff');
  ell(c, 6, -43, 10, 9, '#ffffff');
  ell(c, -1, -40, 3.2, 2, 'rgba(255,90,150,.45)'); ell(c, 13, -40, 3, 2, 'rgba(255,90,150,.45)');
  const laughShut = !p.hurt && (p.t % 150) < 40;
  if (p.hurt) { eye(c, 1, -47, 3, p); eye(c, 10, -47, 3, p); }
  else if (laughShut) [1, 10].forEach(x => { c.beginPath(); c.arc(x, -46, 2.8, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = '#1d2340'; c.lineWidth = 1.6; c.lineCap = 'round'; c.stroke(); });
  else [1, 10].forEach(x => { ell(c, x, -47, 3.4, 3.6, '#2f8fe8'); ell(c, x + 0.3, -47, 1.9, 2, '#ffffff'); ell(c, x - 0.8, -48.4, 0.6, 0.6, '#ffffff'); });
  c.fillStyle = PK_BEAK; c.beginPath(); c.arc(7, -41.5, 3.6, 0, Math.PI * 2); c.fill();
  if (!p.hurt) { c.fillStyle = '#8a2a10'; c.beginPath(); c.ellipse(7, -40, 2, 1.2 + Math.abs(giggle) * 0.6, 0, 0, Math.PI * 2); c.fill(); }
  flipper(c, 12, -32, p.atk ? limbAngle(p) : -0.5 + giggle * 0.15, 4.5, 11, '#e86fae');
  c.restore();
}
function drawRoy(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.6) * 6 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.6)) * 3 : Math.sin(p.t * 0.07) * 0.8;
  [-4 + fs, 6 - fs].forEach(x => { line(c, x, -10, x, -2, '#d9682a', 2); line(c, x, -2, x + 5, -1, '#d9682a', 1.8); });
  c.save(); c.translate(0, bob);
  if (p.run) { c.translate(0, -2); c.rotate(0.25); }
  flipper(c, -10, -30, p.air ? -1 + Math.sin(p.t * 0.6) * 0.6 : 0.5, 4, 10, '#1f55b0');
  c.fillStyle = lg(c, -16, 0, 16, 0, [[0, '#1f55b0'], [1, ROY_BLUE]]);
  c.beginPath(); c.ellipse(0, -23, 15, 19, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = lg(c, 0, -34, 0, -6, [[0, '#ffa64a'], [1, '#e8701a']]);
  c.beginPath(); c.ellipse(4, -20, 10.5, 15, 0, 0, Math.PI * 2); c.fill();
  ell(c, 4, -39, 11.5, 4, '#ffffff');
  c.fillStyle = lg(c, -8, 0, 16, 0, [[0, '#1f55b0'], [1, '#3f86f0']]);
  c.beginPath(); c.ellipse(4, -47, 11, 10, 0, 0, Math.PI * 2); c.fill();
  ell(c, 0, -52, 5, 2, 'rgba(160,210,255,.5)');
  const eyes = [4, 10];
  if (p.hurt) eyes.forEach(x => eye(c, x, -48, 2.4, p));
  else if (((p.t + 60) % 180) < 6) eyes.forEach(x => line(c, x - 2, -48, x + 2, -48, '#111', 1.4));
  else eyes.forEach(x => { ell(c, x, -48, 2.2, 2.6, '#111'); ell(c, x - 0.6, -49, 0.7, 0.7, '#fff'); });
  c.fillStyle = lg(c, 0, -49, 0, -42, [[0, '#a9b0ba'], [1, '#6d747e']]);
  c.beginPath(); c.moveTo(13, -48.5); c.lineTo(38, -45.5); c.lineTo(13, -42.5); c.closePath(); c.fill();
  line(c, 14, -45.5, 36, -45.5, 'rgba(40,44,52,.5)', 0.7);
  flipper(c, 8, -28, p.atk ? limbAngle(p) : -0.3, 4, 10, ROY_BLUE);
  c.restore();
}
function gooseRibs(c, path, col) {
  c.save(); path(); c.clip();
  c.strokeStyle = col; c.lineWidth = 1.2;
  for (let y = -60; y < 4; y += 4) { c.beginPath(); for (let x = -40; x <= 64; x += 4) { const yy = y + Math.sin(x * 0.45) * 1.6; x === -40 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); }
  c.restore();
}
function drawGoose(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.45) * 4 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.45)) * 2 : Math.sin(p.t * 0.06) * 0.6;
  const RIB = 'rgba(140,150,170,.4)';
  [[-30, -3 + fs * 0.4], [-28, -8 - fs * 0.4]].forEach(([x, y]) => {
    c.fillStyle = GS_ORANGE; c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x - 13, y - 4); c.lineTo(x - 14, y + 1); c.lineTo(x - 12, y + 3); c.lineTo(x, y + 2); c.closePath(); c.fill();
    line(c, x - 2, y, x - 12, y - 1, '#c4520f', 0.7); line(c, x - 2, y + 1, x - 12, y + 2, '#c4520f', 0.7);
  });
  c.save(); c.translate(0, bob);
  const body = () => { c.beginPath(); c.ellipse(-4, -11, 27, 11, 0, 0, Math.PI * 2); };
  c.fillStyle = lg(c, 0, -22, 0, 0, [[0, '#ffffff'], [1, '#d9dde6']]); body(); c.fill();
  gooseRibs(c, body, RIB);
  poly(c, [[-28, -15], [-38, -19], [-30, -8]], '#e6e9f0');
  const sway = Math.sin(p.t * 0.06) * 1.5 + (p.atk ? 5 : 0);
  const neck = () => { c.beginPath(); c.moveTo(14, -19); c.quadraticCurveTo(28, -24, 38 + sway, -32); c.lineTo(42 + sway, -24); c.quadraticCurveTo(30, -14, 16, -8); c.closePath(); };
  c.fillStyle = lg(c, 0, -32, 0, -8, [[0, '#ffffff'], [1, '#e2e6ee']]); neck(); c.fill();
  gooseRibs(c, neck, RIB);
  const hx = 44 + sway, hy = -30;
  const head = () => { c.beginPath(); c.ellipse(hx, hy, 9, 8, 0, 0, Math.PI * 2); };
  c.fillStyle = '#ffffff'; head(); c.fill(); gooseRibs(c, head, 'rgba(140,150,170,.3)');
  if (p.hurt) eye(c, hx + 2, hy - 2, 2.4, p);
  else {
    ell(c, hx + 2, hy - 2, 2.4, 2.6, '#111'); ell(c, hx + 1.3, hy - 3, 0.9, 0.9, '#fff');
    c.beginPath(); c.arc(hx + 2, hy + 1.2, 2.6, Math.PI * 1.15, Math.PI * 1.85, true); c.strokeStyle = '#ffffff'; c.lineWidth = 1.6; c.stroke();
    ell(c, hx + 5.5, hy + 2.5, 2, 1.2, 'rgba(255,120,90,.35)');
  }
  c.fillStyle = lg(c, 0, hy - 4, 0, hy + 4, [[0, '#ff9a3c'], [1, '#e0600f']]);
  c.beginPath(); c.moveTo(hx + 7, hy - 3.5); c.quadraticCurveTo(hx + 22, hy - 1.5, hx + 32, hy + 1); c.quadraticCurveTo(hx + 22, hy + 3, hx + 7, hy + 3.5); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(150,60,10,.5)'; c.lineWidth = 0.8;
  [12, 17, 22, 27].forEach(d => { c.beginPath(); c.moveTo(hx + d, hy - 2.5 + d * 0.08); c.lineTo(hx + d + 1, hy + 2.2 - d * 0.04); c.stroke(); });
  const wa = p.atk ? limbAngle(p) : p.air ? -1.2 + Math.sin(p.t * 0.5) * 0.7 : 1.35;
  c.save(); c.translate(2, -17); c.rotate(wa);
  c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, 8, 4, 22); c.quadraticCurveTo(-4, 14, -6, 2); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(140,150,170,.75)'; c.lineWidth = 1; c.stroke();
  c.lineWidth = 0.8; [8, 13, 18].forEach(y => { c.beginPath(); c.moveTo(-2, y - 4); c.lineTo(5, y); c.stroke(); });
  c.restore();
  c.restore();
}
