// ===== Fighter drawings copied from MPC Smash (fixes.js) =====
// Fonjum & Adelie (one duo fighter): Adelie gets six strands of hair standing straight up
function drawDuoHair(c, p) {
  const t = p.actT, an = p.anim, fs = p.run ? Math.sin(p.t * 0.35) * 5 : 0;
  const groove = p.run || p.air ? 0 : Math.sin(p.t * 0.2) * 1.2;
  const fly = an === 'fly' && t >= 3 && t < 32, sing = an === 'sing' && t < 22, beat = an === 'beat' && t < 20;
  const flap = fly ? Math.sin(p.t * 1.3) * 0.9 : 0;
  c.save(); c.translate(0, groove + (fly ? 8 : 0));
  ell(c, -17 - fs * 0.6, -2, 5, 2.5, '#f4a261'); ell(c, -8 + fs * 0.6, -2, 5, 2.5, '#f4a261');
  flipper(c, -24, -30, 0.5 + flap, 3.5, 9, '#1c2030');
  ell(c, -13, -24, 13, 20, '#1c2030'); ell(c, -10, -20, 9, 15, '#ffffff');
  ell(c, -6, -36, 7, 6, '#ffffff');
  eye(c, -6, -37, 3, p); poly(c, [[-1, -35], [5, -34], [-1, -32]], '#f28c28');
  for (let i = 0; i < 6; i++) {
    const x = -19.5 + i * 2.6, u = (x + 13) / 13, top = -24 - 20 * Math.sqrt(Math.max(0, 1 - u * u));
    const sw = Math.sin(p.t * 0.1 + i) * 0.8, len = i === 2 || i === 3 ? 10 : 8;
    line(c, x, top + 2, x + sw, top - len, '#111111', 0.9);
  }
  const ma = sing ? -2.3 : p.atk && !an ? limbAngle(p) : beat ? -2.8 : -0.9 + Math.sin(p.t * 0.08) * 0.1;
  const [mx, my] = limbEnd(-3, -27, ma, 11);
  line(c, -3, -27, mx, my, '#1c2030', 5);
  line(c, mx, my, mx - Math.sin(ma) * 6, my + Math.cos(ma) * 6, '#3a3f4a', 2.5); ell(c, mx - Math.sin(ma) * 8, my + Math.cos(ma) * 8, 3.2, 3.2, '#9aa3b5');
  c.restore();
  c.save(); c.translate(0, -groove);
  ell(c, 7 + fs, -2, 5.5, 2.6, '#ff7a1a'); ell(c, 17 - fs, -2, 5.5, 2.6, '#ff7a1a');
  ell(c, 12, -22, 14, 19, '#15161c'); ell(c, 15, -17, 9, 13, '#ffffff');
  ell(c, 12, -40, 12, 10, '#15161c'); ell(c, 17, -37, 8.5, 7.5, '#f2f2f2');
  eye(c, 18, -39, 2.6, p); poly(c, [[16, -42], [21, -41], [18, -40]], '#3a3f4a');
  poly(c, [[22, -41], [35, -35.5], [22, -29]], '#f26b1d');
  poly(c, [[22, -41], [27, -39], [27, -31], [22, -29]], '#f4c430');
  line(c, 22, -41, 22, -29, '#8a8f98', 1.6);
  if (fly) { flipper(c, 4, -30, -2.4 + flap, 4, 11, '#15161c'); flipper(c, 20, -30, 2.4 - flap, 4, 11, '#15161c'); }
  const swing = an === 'guitar';
  const ga = swing ? (t < 10 ? -2.7 : t < 16 ? -2.7 + (t - 10) / 6 * 3.3 : 0.6) : p.atk === 'side' || p.atk === 'fwd' ? limbAngle(p) : null;
  if (ga !== null) {
    c.save(); c.translate(14, -28); c.rotate(ga);
    line(c, 0, 0, 0, 14, '#7a4e24', 3); ell(c, 0, 24, 8, 10, '#b5651d'); ell(c, 0, 26, 3, 3, '#3a2210');
    line(c, -2, 14, -2, 32, '#e9e9e9', 0.6); line(c, 2, 14, 2, 32, '#e9e9e9', 0.6);
    c.restore();
  } else if (!fly) {
    c.save(); c.translate(15, -18); c.rotate(-0.55);
    line(c, 4, 0, 26, 0, '#7a4e24', 3); poly(c, [[25, -2.5], [31, -3], [31, 3], [25, 2.5]], '#3a2210');
    ell(c, 0, 0, 9, 7.5, '#b5651d'); ell(c, 1, 0, 2.8, 2.8, '#3a2210');
    line(c, 4, -0.8, 28, -0.8, '#e9e9e9', 0.5); line(c, 4, 0.8, 28, 0.8, '#e9e9e9', 0.5);
    c.restore();
    flipper(c, 8, -28, -0.9 + (sing ? Math.sin(p.t * 0.9) * 0.4 : Math.sin(p.t * 0.2) * 0.15), 4, 10, '#15161c');
  }
  if (sing && typeof duoNote === 'function') { c.save(); c.translate(-8, -62 - (t % 11)); c.globalAlpha *= 0.8; duoNote(c, '♪', '#9b5de5', 13); c.restore(); }
  c.restore();
}

// Artis: an egg-shaped head, mostly taken up by a big dark-to-green nose, with two black eyes on top
function drawArtisHost(c, p) {
  const SK = '#b4b8bf', DK = '#7b8089', st = p.run ? Math.sin(p.t * 0.25) : 0, bob = p.run ? -Math.abs(st) * 3 : Math.sin(p.t * 0.05);
  c.save();
  [[-1, DK], [1, SK]].forEach(([s, col]) => {
    const sw = st * s * 0.55, kx = 2 + Math.sin(sw) * 18 + 4, ky = -26, fx2 = Math.sin(sw) * 26, fy = -2;
    line(c, 0, -50 + bob, kx, ky + bob * 0.5, col, 5); line(c, kx, ky + bob * 0.5, fx2, fy, col, 4.5); ell(c, fx2 + 4, -1.5, 6, 2.5, col);
  });
  c.save(); c.translate(0, bob);
  c.fillStyle = SK; c.beginPath(); c.roundRect(-7, -88, 14, 42, 7); c.fill();
  line(c, 0, -90, 0, -95, SK, 4);
  c.beginPath(); c.moveTo(2, -120);
  c.bezierCurveTo(9, -120, 13, -104, 13, -99); c.bezierCurveTo(13, -93, 8, -90, 2, -90);
  c.bezierCurveTo(-4, -90, -9, -93, -9, -99); c.bezierCurveTo(-9, -104, -5, -120, 2, -120);
  c.closePath(); c.fillStyle = SK; c.fill();
  ell(c, -3, -113, 2.6, 1.8, 'rgba(255,255,255,.35)');
  c.fillStyle = lg(c, -4, -106, 20, -94, [[0, '#14251a'], [0.45, '#2f6b3c'], [1, '#62c66f']]);
  c.beginPath(); c.ellipse(8, -99, 11, 9.5, -0.1, 0, Math.PI * 2); c.fill();
  ell(c, 12, -103, 3.2, 2, 'rgba(255,255,255,.3)', -0.3);
  if (p.hurt) { eye(c, 3, -112, 2.2, p); eye(c, 9, -112, 2.2, p); }
  else if (((p.t + 70) % 230) < 6) { line(c, 1.5, -112, 4.5, -112, '#111', 1.4); line(c, 7.5, -112, 10.5, -112, '#111', 1.4); }
  else { ell(c, 3, -112, 1.7, 2.3, '#111'); ell(c, 9, -112, 1.7, 2.3, '#111'); ell(c, 3.5, -112.9, 0.6, 0.6, '#fff'); ell(c, 9.5, -112.9, 0.6, 0.6, '#fff'); }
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

// Sheppard: a big wooden belly button with an X on it
function drawSheppardFixed(c, p) {
  drawSheppard(c, p);
  const rock = p.run ? Math.sin(p.t * 0.45) * 0.16 : p.air ? -0.08 : Math.sin(p.t * 0.05) * 0.02;
  c.save(); c.translate(0, -2); c.rotate(rock); c.translate(0, 2);
  const x = 0, y = -27, r = 6.5;
  c.fillStyle = rg(c, x - 2, y - 2, 1, r, [[0, '#d9a86c'], [0.7, '#a8733f'], [1, '#7a4c24']]);
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#5a3418'; c.lineWidth = 1.3; c.stroke();
  c.beginPath(); c.arc(x, y, r - 2, 0, Math.PI * 2); c.strokeStyle = 'rgba(90,52,24,.35)'; c.lineWidth = 0.8; c.stroke();
  line(c, x - 2.6, y - 2.6, x + 2.6, y + 2.6, '#4a2a12', 1.7); line(c, x + 2.6, y - 2.6, x - 2.6, y + 2.6, '#4a2a12', 1.7);
  c.restore();
}

// Slalie: flippers hang straight down and the eyes are half shut (wraps drawSlalie)
function slalieFix(draw) {
  return function (c, p) {
    const fl = flipper, ey = eye, swing = p.atk && !p.anim;
    flipper = function (c2, x, y, a, rx, ry, col) { if (y === -22 && (x === -11 || (x === 9 && !swing))) a = 0; return fl(c2, x, y, a, rx, ry, col); };
    eye = function (c2, x, y, r, pp, iris) {
      ey(c2, x, y, r, pp, iris);
      if (pp.hurt || r !== 4.6) return;
      c2.save(); c2.beginPath(); c2.ellipse(x, y, r * 1.05, r * 1.15, 0, 0, Math.PI * 2); c2.clip();
      c2.fillStyle = '#1c2030'; c2.fillRect(x - r * 1.2, y - r * 1.3, r * 2.4, r * 1.4); c2.restore();
      line(c2, x - r * 0.95, y + r * 0.1, x + r * 0.95, y + r * 0.1, '#111111', 1.3);
    };
    try { return draw(c, p); } finally { flipper = fl; eye = ey; }
  };
}
