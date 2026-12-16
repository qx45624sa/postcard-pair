// paint.js — small canvas brushes shared by every postcard scene.
// All scenes are drawn in a 560x420 panel space with plain vector shapes,
// so the left and right pictures differ only where a scene says they do.

export const W = 560;
export const H = 420;

// Deterministic speckle so both panels share the exact same texture.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(g, top, bottom) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
}

export function circle(g, x, y, r, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

export function ellipse(g, x, y, rx, ry, fill, rot = 0) {
  g.fillStyle = fill;
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fill();
}

export function rect(g, x, y, w, h, fill) {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
}

export function roundRect(g, x, y, w, h, r, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

export function poly(g, points, fill) {
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) g.lineTo(x, y);
  g.closePath();
  g.fill();
}

export function line(g, x1, y1, x2, y2, stroke, width = 3) {
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

export function ring(g, x, y, r, stroke, width = 4) {
  g.strokeStyle = stroke;
  g.lineWidth = width;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

export function text(g, str, x, y, size, fill, align = 'center', weight = 700) {
  g.fillStyle = fill;
  g.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.fillText(str, x, y);
}

export function cloud(g, x, y, s, fill = 'rgba(255,255,255,0.92)') {
  ellipse(g, x, y, 34 * s, 15 * s, fill);
  ellipse(g, x - 26 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ellipse(g, x + 27 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ellipse(g, x + 2 * s, y - 10 * s, 24 * s, 14 * s, fill);
}

export function pine(g, x, y, s, dark = '#1e5c46', light = '#2e7d5b') {
  rect(g, x - 3 * s, y - 14 * s, 6 * s, 16 * s, '#6b4632');
  poly(g, [[x, y - 78 * s], [x - 24 * s, y - 34 * s], [x + 24 * s, y - 34 * s]], dark);
  poly(g, [[x, y - 62 * s], [x - 29 * s, y - 14 * s], [x + 29 * s, y - 14 * s]], light);
  poly(g, [[x, y - 44 * s], [x - 33 * s, y + 4 * s], [x + 33 * s, y + 4 * s]], dark);
}

export function roundTree(g, x, y, s, leaf = '#3d8b57', hi = '#57a86e') {
  rect(g, x - 4 * s, y - 30 * s, 8 * s, 32 * s, '#7a5138');
  circle(g, x, y - 52 * s, 30 * s, leaf);
  circle(g, x - 24 * s, y - 38 * s, 21 * s, leaf);
  circle(g, x + 24 * s, y - 38 * s, 21 * s, hi);
  circle(g, x - 8 * s, y - 64 * s, 16 * s, hi);
}

export function lampPost(g, x, y, s, lit) {
  line(g, x, y, x, y - 74 * s, '#2c3440', 5 * s);
  line(g, x - 13 * s, y, x + 13 * s, y, '#2c3440', 5 * s);
  if (lit) circle(g, x, y - 84 * s, 24 * s, 'rgba(255,214,120,0.35)');
  circle(g, x, y - 84 * s, 11 * s, lit ? '#ffd873' : '#cfd8dc');
  ring(g, x, y - 84 * s, 11 * s, '#2c3440', 3 * s);
  poly(g, [[x - 15 * s, y - 92 * s], [x + 15 * s, y - 92 * s], [x, y - 106 * s]], '#2c3440');
}

export function cat(g, x, y, s, fur = '#3a3f4a', tailUp = true) {
  ellipse(g, x, y, 17 * s, 11 * s, fur);
  circle(g, x + 15 * s, y - 9 * s, 9 * s, fur);
  poly(g, [[x + 8 * s, y - 15 * s], [x + 11 * s, y - 24 * s], [x + 15 * s, y - 16 * s]], fur);
  poly(g, [[x + 17 * s, y - 16 * s], [x + 22 * s, y - 24 * s], [x + 24 * s, y - 14 * s]], fur);
  g.strokeStyle = fur;
  g.lineWidth = 4.5 * s;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 15 * s, y - 2 * s);
  if (tailUp) g.quadraticCurveTo(x - 30 * s, y - 16 * s, x - 24 * s, y - 32 * s);
  else g.quadraticCurveTo(x - 32 * s, y + 4 * s, x - 38 * s, y - 4 * s);
  g.stroke();
  circle(g, x + 18 * s, y - 10 * s, 1.8 * s, '#ffd873');
}

export function bird(g, x, y, s, body = '#e4572e', wing = '#c23e1d') {
  ellipse(g, x, y, 13 * s, 9 * s, body, -0.25);
  circle(g, x + 11 * s, y - 7 * s, 7 * s, body);
  poly(g, [[x + 17 * s, y - 7 * s], [x + 26 * s, y - 4 * s], [x + 17 * s, y - 2 * s]], '#f2a541');
  ellipse(g, x - 2 * s, y - 2 * s, 9 * s, 5.5 * s, wing, -0.4);
  poly(g, [[x - 12 * s, y], [x - 24 * s, y - 6 * s], [x - 22 * s, y + 5 * s]], wing);
  circle(g, x + 13 * s, y - 8 * s, 1.7 * s, '#20242c');
}

export function flower(g, x, y, s, petal, center = '#ffd166') {
  line(g, x, y, x, y - 16 * s, '#2e7d5b', 3 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(g, x + Math.cos(a) * 7 * s, y - 20 * s + Math.sin(a) * 7 * s, 5.5 * s, petal);
  }
  circle(g, x, y - 20 * s, 4.5 * s, center);
}

export function star(g, x, y, r, fill, points = 5, rot = -Math.PI / 2) {
  g.fillStyle = fill;
  g.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.48;
    const a = rot + (i / (points * 2)) * Math.PI * 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fill();
}

export function speckles(g, seed, count, color, yMin, yMax, size = 2.2) {
  const rand = rng(seed);
  g.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = rand() * W;
    const y = yMin + rand() * (yMax - yMin);
    g.beginPath();
    g.arc(x, y, 0.8 + rand() * size, 0, Math.PI * 2);
    g.fill();
  }
}

export function windowPane(g, x, y, w, h, lit, frame = '#4a3628') {
  rect(g, x - 3, y - 3, w + 6, h + 6, frame);
  rect(g, x, y, w, h, lit ? '#ffd98a' : '#9fc6d8');
  line(g, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(g, x, y + h / 2, x + w, y + h / 2, frame, 3);
  if (lit) {
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.beginPath();
    g.moveTo(x + 3, y + h);
    g.lineTo(x + w * 0.45, y);
    g.lineTo(x + w * 0.7, y);
    g.lineTo(x + w * 0.3, y + h);
    g.closePath();
    g.fill();
  }
}

export function clockFace(g, x, y, r, hourAngle, minuteAngle) {
  circle(g, x, y, r, '#fdf6e3');
  ring(g, x, y, r, '#334155', 4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(g, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7), i % 3 === 0 ? 2.6 : 1.5, '#334155');
  }
  line(g, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, '#1f2937', 5);
  line(g, x, y, x + Math.sin(minuteAngle) * r * 0.78, y - Math.cos(minuteAngle) * r * 0.78, '#1f2937', 3.5);
  circle(g, x, y, 3.5, '#b45309');
}
