// ===== Fighter drawings copied from MPC Smash (fighters-a.js, part 2) =====
function drawGriella(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.35) * 4 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.35)) * 3 : Math.sin(p.t * 0.06) * 1;
  [[-14 + fs], [12 - fs]].forEach(([x]) => { c.fillStyle = '#b98f68'; c.fillRect(x - 4, -12, 9, 10); c.fillStyle = '#4a3527'; c.fillRect(x - 4.5, -4, 10, 4); });
  c.save(); c.translate(0, bob);
  c.beginPath(); c.moveTo(-27, -30); c.quadraticCurveTo(-36, -28 + Math.sin(p.t * 0.12) * 3, -36, -18); c.strokeStyle = '#7a5434'; c.lineWidth = 2.5; c.stroke();
  ell(c, -36, -17, 3, 4, '#5a3a22');
  c.fillStyle = rg(c, -8, -44, 4, 34, [[0, '#ead1b2'], [0.65, '#d6b18a'], [1, '#b98f68']]);
  c.beginPath(); c.arc(0, -31, 28, 0, Math.PI * 2); c.fill();
  ell(c, -12, -38, 6, 4.5, 'rgba(150,100,60,.35)'); ell(c, -16, -22, 4, 3, 'rgba(150,100,60,.3)');
  ell(c, 6, -18, 16, 10.5, '#fffaf0');
  [['#ff595e', 0, -20], ['#1982c4', 8, -15], ['#8ac926', -6, -14], ['#ffca3a', 13, -21], ['#6a4c93', 2, -12], ['#ff924c', -3, -22]].forEach(([col, x, y]) => ell(c, 6 + x * 0.9, y, 1.9, 1.9, col));
  poly(c, [[-4, -56], [-8, -66], [1, -58]], '#f4ead2'); poly(c, [[12, -57], [16, -67], [18, -57]], '#f4ead2');
  ell(c, -10, -52, 6, 3, '#b98f68', -0.5); ell(c, 24, -52, 6, 3, '#b98f68', 0.5);
  if (p.hurt) { eye(c, 2, -46, 3.5, p); eye(c, 16, -46, 3.5, p); }
  else {
    ell(c, 2, -46, 3.6, 4, '#111'); ell(c, 3, -47.3, 1.2, 1.2, '#fff');
    const wink = (p.t % 90) < 45;
    if (wink) { c.beginPath(); c.arc(16, -46, 3.6, Math.PI * 0.15, Math.PI * 0.85); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke(); }
    else { ell(c, 16, -46, 3.6, 4, '#111'); ell(c, 17, -47.3, 1.2, 1.2, '#fff'); }
  }
  ell(c, 9, -36, 10, 6, '#f2a8a8');
  ell(c, 5.5, -37, 1.6, 1.8, '#8a4a4a'); ell(c, 12.5, -37, 1.6, 1.8, '#8a4a4a');
  c.beginPath(); c.arc(9, -36.5, 4, 0.25, Math.PI - 0.25); c.strokeStyle = '#8a4a4a'; c.lineWidth = 1.4; c.stroke();
  c.restore();
}

function drawHollieDee(c, p, opt) {
  const fs = p.run ? Math.sin(p.t * 0.26) * 7 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.26)) * 4 : Math.sin(p.t * 0.05) * 1.2;
  ell(c, -14 + fs, -4, 15, 6, '#f2a93b'); ell(c, 16 - fs, -4, 15, 6, '#f2a93b');
  c.save(); c.translate(0, bob);
  c.fillStyle = rg(c, -14, -64, 8, 60, [[0, '#a9b3bd'], [0.7, '#86929e'], [1, '#6b7783']]);
  c.beginPath(); c.ellipse(0, -46, 40, 46, 0, 0, Math.PI * 2); c.fill();
  ell(c, 9, -38, 25, 33, '#c9d1d9');
  flipper(c, -18, -62, limbAngle(p, 0.3), 10, 26, '#6b7783');
  c.fillStyle = rg(c, 0, -90, 4, 26, [[0, '#ffffff'], [1, '#e6e9ec']]); c.beginPath(); c.arc(7, -80, 23, 0, Math.PI * 2); c.fill();
  if (!(opt && opt.noBandana)) {
  c.save(); c.beginPath(); c.moveTo(-15, -86); c.quadraticCurveTo(7, -112, 30, -87); c.lineTo(30, -92); c.quadraticCurveTo(7, -118, -15, -92); c.closePath(); c.clip();
  c.fillStyle = '#fff'; c.fillRect(-16, -118, 48, 34);
  c.fillStyle = '#111'; for (let y = -118; y < -84; y += 5) for (let x = -16 + (((y + 118) / 5) % 2) * 5; x < 32; x += 10) c.fillRect(x, y, 5, 5);
  c.restore();
  c.beginPath(); c.moveTo(-15, -86); c.quadraticCurveTo(7, -112, 30, -87); c.strokeStyle = '#111'; c.lineWidth = 1.5; c.stroke();
  const fl = Math.sin(p.t * 0.25) * 3 - (p.run ? 5 : 0);
  [[-14, -90, -28 + fl, -96], [-14, -88, -26 + fl, -80]].forEach(([x1, y1, x2, y2]) => {
    c.save(); c.beginPath(); c.moveTo(x1, y1 - 3); c.lineTo(x2, y2 - 3); c.lineTo(x2, y2 + 3); c.lineTo(x1, y1 + 3); c.closePath(); c.clip();
    c.fillStyle = '#fff'; c.fillRect(Math.min(x1, x2) - 2, Math.min(y1, y2) - 6, 20, 22);
    c.fillStyle = '#111'; for (let y = Math.min(y1, y2) - 6; y < Math.max(y1, y2) + 6; y += 3) for (let x = Math.min(x1, x2) - 2 + ((y % 6 + 6) % 6 < 3 ? 0 : 3); x < Math.max(x1, x2) + 2; x += 6) c.fillRect(x, y, 3, 3);
    c.restore();
  });
  }
  if (p.hurt) { eye(c, 10, -82, 3.6, p); eye(c, 21, -82, 3.6, p); }
  else { ell(c, 10, -82, 3.4, 4.2, '#111'); ell(c, 21, -82, 3.4, 4.2, '#111'); ell(c, 11, -83.5, 1.1, 1.1, '#fff'); ell(c, 22, -83.5, 1.1, 1.1, '#fff'); }
  poly(c, [[24, -76], [39, -72], [24, -67]], '#f2a93b'); line(c, 25, -72, 37, -72, '#c47a1e', 1);
  flipper(c, 26, -58, p.atk ? limbAngle(p) : 0.5 + Math.sin(p.t * 0.08) * 0.1, 9, 24, '#7a8692');
  c.restore();
}

function drawOwa(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.45) * 6 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.45)) * 3 : Math.sin(p.t * 0.07) * 1;
  c.beginPath(); c.moveTo(-12, -22); c.bezierCurveTo(-34, -20, -36, -50, -24, -52);
  c.arc(-24, -46, 6, -Math.PI / 2, Math.PI * 0.9); c.strokeStyle = '#6a3f22'; c.lineWidth = 3.5; c.lineCap = 'round'; c.stroke();
  line(c, -5, -16, -8 + fs, -5, '#6a3f22', 6); line(c, 5, -16, 7 - fs, -5, '#7a4a2a', 6);
  ell(c, -6 + fs, -3, 6, 3, '#d9a877'); ell(c, 9 - fs, -3, 6, 3, '#d9a877');
  c.save(); c.translate(0, bob);
  flipper(c, -6, -36, p.air ? -2.2 : 0.4, 3.5, 11, '#5e371d');
  ell(c, 0, -28, 14, 16, '#7a4a2a'); ell(c, 4, -26, 9, 11, '#d9a877');
  ell(c, -10, -50, 6, 6, '#7a4a2a'); ell(c, -10, -50, 3.4, 3.4, '#d9a877');
  ell(c, 3, -48, 14, 13.5, '#7a4a2a');
  ell(c, 9, -45, 10, 10, '#e0b384');
  if (p.hurt) { line(c, 4, -53, 8, -50, '#3a2212', 1.5); line(c, 8, -53, 4, -50, '#3a2212', 1.5); }
  else { line(c, 4, -51, 8, -51.5, '#2a160a', 1.6); line(c, 11, -51.5, 15, -51, '#2a160a', 1.6); }
  line(c, 3, -54.5, 8, -55.5, '#5e371d', 2); line(c, 11, -55.5, 16, -54.5, '#5e371d', 2);
  ell(c, 12, -46, 1.2, 1, '#5e371d'); ell(c, 15, -46, 1.2, 1, '#5e371d');
  ell(c, 12, -40, 5, 4.2, '#4a1414'); ell(c, 12, -38.5, 3.4, 2.2, '#d63a3a');
  c.save(); c.translate(5, -34); c.rotate(limbAngle(p, 0.7));
  line(c, 0, 0, 0, 14, '#7a4a2a', 4.5); ell(c, 0, 15.5, 3.6, 3.2, '#d9a877');
  c.beginPath(); c.arc(-2, 22, 9, -Math.PI * 0.55, Math.PI * 0.35); c.strokeStyle = '#ffd23f'; c.lineWidth = 4.5; c.stroke();
  c.beginPath(); c.arc(-2, 22, 9, -Math.PI * 0.55, Math.PI * 0.35); c.strokeStyle = 'rgba(200,150,0,.5)'; c.lineWidth = 1.2; c.stroke();
  ell(c, -2 + Math.cos(-Math.PI * 0.55) * 9, 22 + Math.sin(-Math.PI * 0.55) * 9, 1.6, 1.6, '#6a4a12');
  c.restore();
  c.restore();
}

function drawWaddles(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.32) * 6 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.32)) * 3 : Math.sin(p.t * 0.05) * 1;
  ell(c, -8 + fs, -3, 9, 4, '#2563eb'); ell(c, 10 - fs, -3, 9, 4, '#3b82f6');
  c.save(); c.translate(0, bob);
  c.save(); c.translate(-2, -50); c.rotate(-1.15 + (p.atk ? -0.3 : Math.sin(p.t * 0.06) * 0.05)); ell(c, 0, 14, 5.5, 17, '#2563eb'); c.restore();
  c.fillStyle = lg(c, -20, 0, 22, 0, [[0, '#0b0c10'], [0.6, '#1c1f26'], [1, '#2a2e37']]);
  c.beginPath(); c.ellipse(0, -38, 21, 37, 0, 0, Math.PI * 2); c.fill();
  ell(c, 5, -32, 13, 27, '#fbfbf7');
  if (p.hurt) { eye(c, 7, -62, 5, p); eye(c, 17, -62, 4.5, p); }
  else {
    const blink = ((p.t + 100) % 210) < 6;
    [[7, -62, 5.8], [17.5, -62, 5]].forEach(([x, y, r]) => {
      if (blink) { line(c, x - r, y, x + r, y, '#111', 1.8); return; }
      ell(c, x, y, r, r * 1.12, '#fff'); ell(c, x + r * 0.15, y + 0.5, r * 0.72, r * 0.78, '#3b82f6'); ell(c, x + r * 0.25, y + 0.5, r * 0.36, r * 0.4, '#0b1d3a'); ell(c, x + r * 0.4, y - r * 0.35, r * 0.2, r * 0.2, '#fff');
    });
  }
  ell(c, 21, -53.5, 8.5, 3.6, '#f59e0b'); line(c, 14, -53.5, 28, -53.5, '#c2410c', 0.9);
  const mx = 27, my = p.atk ? -48 : -40;
  ell(c, mx - 4, my + 6, 4, 4, '#2563eb');
  c.fillStyle = '#7fa6c4'; c.beginPath(); c.ellipse(mx + 1, my - 10, 3.6, 9, 0.15, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#1f3b57'; c.lineWidth = 0.9; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(mx - 2, my - 15 + k * 3); c.quadraticCurveTo(mx + 1, my - 13 + k * 3, mx + 4, my - 15 + k * 3); c.stroke(); }
  poly(c, [[mx + 2, my - 18], [mx - 3, my - 25], [mx + 7, my - 24]], '#5b84a6');
  c.fillStyle = '#f8f5ee'; c.beginPath(); c.roundRect(mx - 6, my - 4, 14, 15, 3); c.fill();
  c.beginPath(); c.arc(mx + 9, my + 3, 4, -Math.PI / 2, Math.PI / 2); c.strokeStyle = '#f8f5ee'; c.lineWidth = 2.4; c.stroke();
  ell(c, mx + 1, my - 3.5, 6.5, 1.8, '#6b3e1f');
  c.fillStyle = '#e63946'; c.fillRect(mx - 6, my + 3, 14, 2.5);
  flipper(c, -3, -46, limbAngle(p, 0.3), 6, 18, '#3b82f6');
  c.restore();
}

const DUCK = '#fde68a';
function swimRing(c, cols, front) {
  const seg = 12;
  for (let i = 0; i < seg; i++) {
    const a0 = (front ? 0 : Math.PI) + i * Math.PI / seg, a1 = a0 + Math.PI / seg + 0.02;
    c.beginPath(); c.ellipse(0, -19, 27, 8, 0, a0, a1); c.strokeStyle = cols[i % cols.length]; c.lineWidth = 9; c.lineCap = 'butt'; c.stroke();
  }
  if (front) { c.beginPath(); c.ellipse(0, -21.5, 24, 5, 0, 0.3, Math.PI - 0.3); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.lineCap = 'round'; c.stroke(); }
}
function drawDuck(c, p, acc) {
  const fs = p.run ? Math.sin(p.t * 0.4) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.4)) * 3 : Math.sin(p.t * 0.07) * 0.9;
  ell(c, -9 + fs, -3, 9, 3.5, '#f59e42'); ell(c, 10 - fs, -3, 9, 3.5, '#f59e42');
  c.save(); c.translate(0, bob);
  if (acc.back) acc.back(c, p);
  poly(c, [[-22, -30], [-31, -36], [-26, -24]], '#f6d55c');
  c.fillStyle = rg(c, -6, -34, 3, 28, [[0, '#fff6c4'], [0.7, DUCK], [1, '#f2d25a']]);
  c.beginPath(); c.ellipse(0, -24, 24, 20, 0, 0, Math.PI * 2); c.fill();
  if (acc.waist) acc.waist(c, p);
  const flap = p.air ? Math.sin(p.t * 0.6) * 0.5 : 0;
  c.save(); c.translate(-6, -28); c.rotate(p.atk ? limbAngle(p) + 1.6 : -0.25 - flap); ell(c, 0, 0, 12, 7, '#f7d774'); c.restore();
  c.fillStyle = rg(c, 4, -54, 3, 17, [[0, '#fff6c4'], [0.7, DUCK], [1, '#f2d25a']]);
  c.beginPath(); c.arc(8, -48, 15, 0, Math.PI * 2); c.fill();
  [[3, 0], [7, 0.3], [11, 0.6]].forEach(([x, a]) => { c.beginPath(); c.moveTo(x, -61); c.quadraticCurveTo(x - 3, -68, x + 2, -69 + a * 2); c.strokeStyle = '#f2d25a'; c.lineWidth = 2.2; c.lineCap = 'round'; c.stroke(); });
  if (p.hurt) eye(c, 14, -51, 2.8, p);
  else if (acc.joy) { c.beginPath(); c.arc(14, -50, 3.2, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = '#2a1a0a'; c.lineWidth = 2; c.stroke(); }
  else { ell(c, 14, -51, 2.6, 3, '#2a1a0a'); ell(c, 14.8, -52, 0.9, 0.9, '#fff'); }
  ell(c, 11, -44, 3, 1.8, 'rgba(255,140,140,.55)');
  c.fillStyle = '#f59e42'; c.beginPath(); c.ellipse(26, -46, 8, 3.8, 0.05, 0, Math.PI * 2); c.fill();
  line(c, 19, -45.5, 32, -45.5, '#c76a1c', 0.9); ell(c, 24, -48, 0.9, 0.7, '#c76a1c');
  if (acc.head) acc.head(c, p);
  c.restore();
}
function drawPato(c, p) {
  drawDuck(c, p, {
    head(c) {
      for (let i = 0; i < 10; i++) { const a0 = Math.PI * 0.95 + i * 0.13; c.beginPath(); c.arc(8, -48, 15.5, a0, a0 + 0.14); c.strokeStyle = i % 2 ? '#ffffff' : '#e63946'; c.lineWidth = 3.4; c.stroke(); }
      c.beginPath(); c.moveTo(-6, -51); c.lineTo(-11, -53); c.strokeStyle = '#e63946'; c.lineWidth = 3; c.stroke();
      c.beginPath(); c.arc(15, -51, 6.2, 0, Math.PI * 2); c.fillStyle = 'rgba(150,215,245,.45)'; c.fill();
      c.strokeStyle = '#7cc6e8'; c.lineWidth = 2.2; c.stroke();
      c.beginPath(); c.arc(13.5, -53, 2.2, Math.PI, Math.PI * 1.6); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.2; c.stroke();
    }
  });
}
function drawVerano(c, p) {
  drawDuck(c, p, {
    joy: true,
    back(c) { swimRing(c, ['#2a6fdb', '#ffffff'], false); },
    waist(c) { swimRing(c, ['#2a6fdb', '#ffffff'], true); }
  });
}
function drawRosa(c, p) {
  const pinks = ['#ff8fab', '#ffb3c6'];
  drawDuck(c, p, {
    back(c) { swimRing(c, pinks, false); },
    waist(c, p) {
      swimRing(c, pinks, true);
      c.beginPath(); c.moveTo(24, -19); c.bezierCurveTo(34, -24, 26, -36, 32, -42); c.strokeStyle = '#ff6f91'; c.lineWidth = 4.5; c.lineCap = 'round'; c.stroke();
      ell(c, 33, -43, 4, 3.4, '#ff6f91'); ell(c, 34, -44, 0.9, 0.9, '#2a1a0a');
      poly(c, [[36, -43.5], [41, -41], [36, -41]], '#fff'); poly(c, [[39.5, -42], [41, -41], [39.5, -40]], '#2a1a0a');
    },
    head(c) { ell(c, 3, -60, 3.4, 2.2, '#ff8fab', -0.4); ell(c, 7, -60, 3.4, 2.2, '#ff8fab', 0.4); ell(c, 5, -60, 1.5, 1.5, '#e05a7a'); }
  });
}
function drawPlatana(c, p) {
  drawDuck(c, p, {
    waist(c, p) {
      for (let k = 0; k < 7; k++) {
        const x = -20 + k * 7, sw = Math.sin(p.t * 0.15 + k) * 0.08;
        c.save(); c.translate(x, -22); c.rotate(-0.15 + k * 0.05 + sw);
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(5, 7, 1, 14); c.quadraticCurveTo(-2, 7, 0, 0); c.fillStyle = k % 2 ? '#ffd23f' : '#f7c62f'; c.fill();
        ell(c, 1, 14, 1, 1, '#6a4a12'); c.restore();
      }
      c.fillStyle = '#7bbf3a'; c.fillRect(-21, -24, 42, 3);
    },
    head(c, p) {
      const sw = Math.sin(p.t * 0.1) * 0.06;
      c.save(); c.translate(7, -61); c.rotate(sw);
      [[-1, -0.9], [1, 0.9], [0, 0.15]].forEach(([s, a]) => { c.save(); c.rotate(a); c.beginPath(); c.moveTo(-3, 0); c.quadraticCurveTo(-4, 6, 0, 9); c.quadraticCurveTo(4, 6, 3, 0); c.closePath(); c.fillStyle = '#ffd23f'; c.fill(); c.restore(); });
      c.fillStyle = '#fff4d0'; c.beginPath(); c.moveTo(-3.5, 1); c.quadraticCurveTo(-4, -12, 0, -15); c.quadraticCurveTo(4, -12, 3.5, 1); c.closePath(); c.fill();
      ell(c, 0, -14, 1.6, 1.4, '#e8d7a0');
      c.restore();
    }
  });
}
function drawMi(c, p) {
  drawDuck(c, p, {
    waist(c) {
      c.beginPath(); c.moveTo(-23, -26); c.quadraticCurveTo(0, -18, 22, -24); c.strokeStyle = '#2f7d32'; c.lineWidth = 2.2; c.stroke();
      c.save(); c.translate(13, -18);
      c.beginPath(); c.arc(0, 0, 9, 0, Math.PI); c.closePath(); c.fillStyle = '#2f9e44'; c.fill();
      c.beginPath(); c.arc(0, 0, 7, 0, Math.PI); c.closePath(); c.fillStyle = '#f9fbe7'; c.fill();
      c.beginPath(); c.arc(0, 0, 6, 0, Math.PI); c.closePath(); c.fillStyle = '#ef4b5c'; c.fill();
      [[-3, 2], [0, 3.5], [3, 2]].forEach(([x, y]) => ell(c, x, y, 0.8, 1.2, '#1b1b1b'));
      c.restore();
    },
    head(c) {
      line(c, -6, -52, 9, -53, '#2f9e44', 2.2);
      c.save(); c.translate(15, -52);
      c.beginPath(); c.arc(0, -2, 7, 0, Math.PI); c.closePath(); c.fillStyle = '#2f9e44'; c.fill();
      c.beginPath(); c.arc(0, -2, 5.4, 0, Math.PI); c.closePath(); c.fillStyle = '#ef4b5c'; c.fill();
      [[-2.5, 0], [0.5, 1.6], [2.8, -0.2]].forEach(([x, y]) => ell(c, x, y, 0.7, 1.1, '#1b1b1b'));
      line(c, -2, -1.5, 2, -1.5, 'rgba(255,255,255,.5)', 1);
      c.restore();
    }
  });
}

function dunFace(c, x, y, p, beak) {
  if (p.hurt) { eye(c, x - 4, y, 3, p); eye(c, x + 4, y, 3, p); }
  else if (((p.t + 100) % 200) < 6) { line(c, x - 7, y, x - 1, y, '#111', 1.6); line(c, x + 1, y, x + 7, y, '#111', 1.6); }
  else { ell(c, x - 4, y, 3, 3.3, '#111'); ell(c, x + 4, y, 3, 3.3, '#111'); ell(c, x - 3, y - 1.2, 1, 1, '#fff'); ell(c, x + 5, y - 1.2, 1, 1, '#fff'); }
  poly(c, [[x, y + 3], [x + 4.5, y + 7.5], [x, y + 12], [x - 4.5, y + 7.5]], beak || '#f2a541'); line(c, x - 4.5, y + 7.5, x + 4.5, y + 7.5, 'rgba(120,50,10,.6)', 1);
}
function chickLegs(c, p, col) {
  const fs = p.run ? Math.sin(p.t * 0.4) * 5 : 0;
  [-7 + fs, 8 - fs].forEach(x => { line(c, x, -10, x, -3, col, 3); line(c, x, -2, x - 5, 0, col, 2.4); line(c, x, -2, x + 6, 0, col, 2.4); line(c, x, -2, x + 1, 1, col, 2.4); });
}
const dunBob = p => p.run ? -Math.abs(Math.sin(p.t * 0.4)) * 3 : Math.sin(p.t * 0.07) * 0.8;

function drawPeanutShell(c, x, y, s, rot) {
  c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s);
  ell(c, 0, -5, 5, 6, '#d8a860'); ell(c, 0, 5, 5.5, 6.5, '#d8a860'); ell(c, 0, 0, 3.6, 2.5, '#d8a860');
  c.strokeStyle = 'rgba(120,80,30,.45)'; c.lineWidth = 0.8; [-6, -2, 2, 6].forEach(yy => { c.beginPath(); c.moveTo(-3.5, yy); c.lineTo(3.5, yy + 1); c.stroke(); });
  c.restore();
}
function drawPeanut(c, p) {
  const fs = p.run ? Math.sin(p.t * 0.4) * 5 : 0, bob = p.run ? -Math.abs(Math.sin(p.t * 0.4)) * 3 : Math.sin(p.t * 0.07) * 0.8;
  const blue = '#1f2a5a', orange = '#f28c28';
  ell(c, -6 + fs, -2.5, 7, 3, orange); ell(c, 8 - fs, -2.5, 7, 3, orange);
  c.save(); c.translate(0, bob);
  flipper(c, -9, -30, p.air ? -0.9 + Math.sin(p.t * 0.45) * 0.5 : 0.35, 4, 10, '#18224a');
  ell(c, 0, -24, 15, 20, blue);
  ell(c, 3, -20, 10, 14, '#ffffff');
  ell(c, 3, -46, 12.5, 12, blue); ell(c, 4, -45.5, 10.5, 10, '#ffffff');
  if (p.hurt) { eye(c, 4, -48, 2.4, p); eye(c, 10, -48, 2.4, p); }
  else if (((p.t + 100) % 200) < 6) { line(c, 2.5, -48, 5.5, -48, '#111', 1.4); line(c, 8.5, -48, 11.5, -48, '#111', 1.4); }
  else { ell(c, 4, -48, 1.6, 1.8, '#111'); ell(c, 10, -48, 1.6, 1.8, '#111'); }
  ell(c, 12, -42.5, 6, 2.6, orange); line(c, 7, -42.5, 17, -42.5, '#c4661a', 0.8);
  flipper(c, 9, -30, p.atk ? limbAngle(p) : -0.3, 4, 10, blue);
  c.restore();
  if (!p.atk || p.atk === 'spc') drawPeanutShell(c, 17, -24, 0.7, 0.4);
}

function drawShrimp(c, x, base, len, lean, t) {
  const segs = 8;
  for (let i = segs - 1; i >= 0; i--) {
    const u = i / (segs - 1), yy = base - u * len, xx = x + Math.sin(u * 2.2) * 6 * lean, r = 5.6 - u * 2.4;
    ell(c, xx, yy, r + 0.6, 3.6, i % 2 ? '#ffffff' : '#ffb38a');
    c.strokeStyle = 'rgba(200,110,70,.35)'; c.lineWidth = 0.7; c.beginPath(); c.ellipse(xx, yy, r + 0.6, 3.6, 0, 0, Math.PI * 2); c.stroke();
  }
  const tx = x + Math.sin(2.2) * 6 * lean, ty = base - len - 3;
  poly(c, [[tx, ty + 2], [tx - 6, ty - 6], [tx - 1, ty - 3]], '#ffb38a'); poly(c, [[tx, ty + 2], [tx + 6, ty - 6], [tx + 1, ty - 3]], '#ffb38a'); poly(c, [[tx - 1, ty], [tx, ty - 8], [tx + 1, ty]], '#fff');
  ell(c, x + 1, base + 2, 5, 4, '#ffb38a'); ell(c, x + 3, base + 1, 1, 1, '#2a1a0a');
  c.beginPath(); c.moveTo(x + 4, base + 3); c.quadraticCurveTo(x + 14, base + 4 + Math.sin(t * 0.1) * 2, x + 18, base - 4); c.strokeStyle = '#e88a5a'; c.lineWidth = 0.9; c.stroke();
}
