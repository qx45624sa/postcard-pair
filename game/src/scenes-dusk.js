// scenes-dusk.js — the three evening postcards: night bakery, clocktower
// square, and the desert observatory. Same contract as scenes-day.js:
// the right-hand copy applies every difference listed in `diffs`.

import {
  W, H, sky, circle, ellipse, rect, roundRect, poly, line, ring, text,
  cloud, roundTree, lampPost, cat, bird, flower, star, speckles,
  windowPane, clockFace,
} from './paint.js';

function croissant(g, x, y, s, fill = '#e0a458') {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = fill;
  g.beginPath();
  g.arc(0, 0, 17, Math.PI * 0.15, Math.PI * 0.85, false);
  g.arc(0, -6, 12, Math.PI * 0.85, Math.PI * 0.15, true);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(140,90,40,0.65)'; g.lineWidth = 2.5;
  for (const dx of [-9, 0, 9]) {
    g.beginPath(); g.moveTo(dx, 2); g.quadraticCurveTo(dx + 2, -8, dx, -13); g.stroke();
  }
  g.restore();
}

function loaf(g, x, y, s, fill = '#d98e4a') {
  ellipse(g, x, y, 22 * s, 12 * s, fill);
  g.strokeStyle = 'rgba(120,70,30,0.7)'; g.lineWidth = 2.5 * s; g.lineCap = 'round';
  for (const dx of [-11, 0, 11]) {
    g.beginPath();
    g.moveTo(x + dx * s - 4 * s, y - 6 * s);
    g.lineTo(x + dx * s + 3 * s, y + 2 * s);
    g.stroke();
  }
}

function drawBakery(g, alt) {
  sky(g, '#2b3358', '#6b4a6e');
  speckles(g, 41, 80, 'rgba(255,244,214,0.85)', 8, 180, 1.5);
  // Crescent moon; on the right it wears a star earring.
  circle(g, 84, 72, 30, '#f7e7b4');
  circle(g, 100, 62, 26, '#323a63');
  if (alt.has('moonstar')) star(g, 66, 104, 11, '#ffd166', 5);
  rect(g, 0, 356, W, 64, '#4a3b4f');
  for (let x = 0; x < W; x += 56) line(g, x, 356, x - 22, 420, 'rgba(0,0,0,0.22)', 4);
  line(g, 0, 356, W, 356, '#372b3d', 5);
  // Bakery building.
  rect(g, 128, 128, 330, 232, '#8a5a6b');
  rect(g, 128, 128, 330, 14, '#74495a');
  poly(g, [[112, 132], [293, 76], [474, 132]], '#4a3350');
  poly(g, [[112, 132], [293, 76], [474, 132], [458, 132], [293, 90], [128, 132]], '#5d4066');
  rect(g, 398, 84, 26, 44, '#6e4a5a');
  circle(g, 412, 72, 10, 'rgba(240,230,240,0.75)');
  circle(g, 424, 56, 13, 'rgba(240,230,240,0.55)');
  // Sign board with a croissant emblem.
  roundRect(g, 178, 138, 230, 46, 10, '#fdf3d8');
  g.strokeStyle = '#8a6d3b'; g.lineWidth = 3;
  g.beginPath(); g.roundRect(178, 138, 230, 46, 10); g.stroke();
  text(g, 'MOONCRUST', 328, 162, 26, '#5b3a4a');
  croissant(g, 206, 164, 0.95, alt.has('emblem') ? '#c77dff' : '#e0a458');
  // Striped awning over the shop window; one stripe changes colour.
  for (let i = 0; i < 9; i++) {
    const x = 142 + i * 27;
    let fill = i % 2 === 0 ? '#c2553b' : '#fdf3d8';
    if (alt.has('awning') && i === 4) fill = '#3d8b84';
    poly(g, [[x, 202], [x + 27, 202], [x + 22, 232], [x + 5, 232]], fill);
    ellipse(g, x + 13.5, 232, 13.5, 7, fill);
  }
  // Shop window with shelves of bread.
  rect(g, 148, 238, 226, 112, '#5b3a4a');
  rect(g, 156, 246, 210, 96, '#ffe3a3');
  const glow = g.createLinearGradient(0, 246, 0, 342);
  glow.addColorStop(0, 'rgba(255,255,255,0.35)');
  glow.addColorStop(1, 'rgba(255,180,90,0.12)');
  g.fillStyle = glow; g.fillRect(156, 246, 210, 96);
  line(g, 156, 288, 366, 288, '#8a5a33', 5);
  line(g, 156, 324, 366, 324, '#8a5a33', 5);
  loaf(g, 196, 276, 1.0);
  loaf(g, 258, 276, 1.0, '#c97e3d');
  loaf(g, 320, 276, 1.0);
  croissant(g, 190, 314, 1.05);
  croissant(g, 246, 314, 1.05);
  if (!alt.has('croissant')) croissant(g, 302, 314, 1.05);
  croissant(g, 344, 314, 0.9);
  // Little cakes on the bottom shelf.
  for (const [x, c] of [[196, '#e86a92'], [252, '#f4f1de'], [308, '#c77dff']]) {
    roundRect(g, x - 17, 330, 34, 12, 3, c);
    circle(g, x, 327, 5, '#c2553b');
  }
  line(g, 261, 246, 261, 342, '#5b3a4a', 5);
  // Door with a wreath whose bow changes colour.
  rect(g, 392, 226, 56, 134, '#4a6b5a');
  windowPane(g, 404, 240, 32, 44, true, '#33503f');
  circle(g, 438, 302, 4, '#ffd166');
  ring(g, 420, 318, 17, '#2e7d5b', 8);
  for (const a of [0.4, 1.4, 2.6, 3.8, 5.0]) {
    circle(g, 420 + Math.cos(a) * 17, 318 + Math.sin(a) * 17, 3.6, '#c2553b');
  }
  const bow = alt.has('wreath') ? '#4cc9f0' : '#ffd166';
  poly(g, [[420, 336], [406, 328], [407, 344]], bow);
  poly(g, [[420, 336], [434, 328], [433, 344]], bow);
  circle(g, 420, 336, 4.5, bow);
  // String lights across the front; one bulb swaps colour.
  g.strokeStyle = 'rgba(30,24,40,0.8)'; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(120, 196); g.quadraticCurveTo(293, 238, 466, 196); g.stroke();
  const bulbColors = ['#ffd166', '#ff8c69', '#8ce8c3', '#ffd166', '#f4a7b9', '#ffd166', '#8ce8c3', '#ff8c69', '#ffd166'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = 120 + (466 - 120) * t;
    const y = 196 + Math.sin(t * Math.PI) * 21 + 6;
    let c = bulbColors[i];
    if (alt.has('bulbs') && i === 6) c = '#4cc9f0';
    circle(g, x, y, 11, 'rgba(255,220,150,0.22)');
    circle(g, x, y, 5.5, c);
  }
  // Chalkboard menu: a star becomes a moon.
  roundRect(g, 52, 272, 66, 88, 5, '#33413d');
  g.strokeStyle = '#8a6d3b'; g.lineWidth = 5;
  g.beginPath(); g.roundRect(52, 272, 66, 88, 5); g.stroke();
  text(g, 'TODAY', 85, 290, 14, '#fdf3d8');
  line(g, 64, 306, 106, 306, 'rgba(253,243,216,0.75)', 3);
  line(g, 64, 318, 98, 318, 'rgba(253,243,216,0.55)', 3);
  if (alt.has('chalk')) {
    circle(g, 85, 340, 11, '#fdf3d8');
    circle(g, 91, 335, 9.5, '#33413d');
  } else {
    star(g, 85, 340, 12, '#fdf3d8', 5);
  }
  // Cat on the step, tail up or curled; potted flowers flank the door.
  cat(g, 472, 368, 1.0, '#2e2a38', true);
  const potPlant = (x, bloom) => {
    poly(g, [[x - 16, 360], [x + 16, 360], [x + 11, 386], [x - 11, 386]], '#a85b3b');
    circle(g, x, 348, 15, '#2e7d5b');
    flower(g, x - 9, 344, 0.7, bloom);
    flower(g, x + 10, 348, 0.65, bloom);
  };
  potPlant(138, '#e86a92');
  lampPost(g, 514, 392, 1.05, true);
  lampPost(g, 34, 392, 0.9, true);
}

function drawSquare(g, alt) {
  sky(g, '#f7c59f', '#fdeeda');
  circle(g, 84, 76, 30, '#ff9e5e');
  circle(g, 84, 76, 46, 'rgba(255,158,94,0.28)');
  cloud(g, 240, 54, 0.8, 'rgba(255,240,230,0.9)');
  cloud(g, 462, 88, 0.7, 'rgba(255,240,230,0.85)');
  // Rooftops behind the square.
  const house = (x, w, h, wall, roof) => {
    rect(g, x, 330 - h, w, h, wall);
    poly(g, [[x - 6, 330 - h], [x + w / 2, 330 - h - 34], [x + w + 6, 330 - h]], roof);
    windowPane(g, x + w * 0.18, 330 - h + 22, 20, 28, true, '#5b4632');
    windowPane(g, x + w * 0.6, 330 - h + 22, 20, 28, false, '#5b4632');
  };
  house(8, 104, 128, '#e8b48c', '#9c4a32');
  house(448, 104, 142, '#dfa0a0', '#7a3b4f');
  house(368, 84, 104, '#e8d29a', '#9c6a32');
  // Clock tower in the middle.
  rect(g, 232, 128, 96, 222, '#e6d3b3');
  rect(g, 232, 128, 96, 12, '#c9ad7e');
  poly(g, [[222, 130], [280, 58], [338, 130]], '#3d6b6a');
  line(g, 280, 58, 280, 34, '#334155', 4);
  poly(g, [[280, 34], [308, 40], [280, 48]], alt.has('towerflag') ? '#ffd166' : '#c2553b');
  clockFace(g, 280, 168, 34, alt.has('towerclock') ? 1.05 : 6.0, alt.has('towerclock') ? 3.6 : 0.0);
  windowPane(g, 266, 224, 28, 42, true, '#6b5636');
  poly(g, [[252, 350], [252, 306], [280, 288], [308, 306], [308, 350]], '#5b4632');
  circle(g, 298, 326, 3.5, '#ffd166');
  // Square paving.
  rect(g, 0, 348, W, 72, '#d9c3a5');
  for (let x = -40; x < W + 40; x += 52) line(g, x, 420, x + 34, 348, 'rgba(140,110,80,0.4)', 3);
  line(g, 0, 374, W, 374, 'rgba(140,110,80,0.4)', 3);
  line(g, 0, 398, W, 398, 'rgba(140,110,80,0.4)', 3);
  // Fountain on the left.
  ellipse(g, 128, 384, 74, 18, '#7fb3c8');
  ellipse(g, 128, 378, 74, 17, '#a8d4e6');
  rect(g, 120, 330, 16, 46, '#6b93a8');
  ellipse(g, 128, 330, 28, 9, '#8fbcd2');
  g.strokeStyle = 'rgba(110,180,220,0.95)'; g.lineWidth = 4; g.lineCap = 'round';
  for (const dx of [-36, -18, 0, 18, 36]) {
    g.beginPath();
    g.moveTo(128, 320);
    g.quadraticCurveTo(128 + dx * 0.7, 292, 128 + dx * 1.6, 372);
    g.stroke();
  }
  if (alt.has('duck')) {
    ellipse(g, 92, 374, 15, 10, '#ffd166');
    circle(g, 105, 365, 8, '#ffd166');
    poly(g, [[112, 365], [122, 368], [112, 371]], '#e4572e');
    circle(g, 107, 363, 1.8, '#20242c');
  }
  // Market stall on the right with apples.
  rect(g, 420, 300, 112, 52, '#a06a3a');
  for (let i = 0; i < 6; i++) {
    const x = 414 + i * 21;
    poly(g, [[x, 262], [x + 21, 262], [x + 18, 288], [x + 3, 288]],
      i % 2 === 0 ? '#3d8b84' : '#fdf3d8');
    ellipse(g, x + 10.5, 288, 10.5, 6, i % 2 === 0 ? '#3d8b84' : '#fdf3d8');
  }
  line(g, 426, 352, 426, 288, '#6f5439', 6);
  line(g, 526, 352, 526, 288, '#6f5439', 6);
  const apple = (x, y, c) => {
    circle(g, x, y, 9, c);
    line(g, x, y - 8, x + 2, y - 13, '#5b4632', 2.5);
    ellipse(g, x + 6, y - 11, 5, 2.8, '#57a86e', -0.5);
  };
  for (let i = 0; i < 5; i++) apple(440 + i * 20, 316, '#c73e3e');
  for (let i = 0; i < 4; i++) apple(450 + i * 20, 300, alt.has('apples') && i === 2 ? '#8ce83d' : '#e4572e');
  text(g, 'ORCHARD', 476, 340, 14, '#fdf3d8');
  // Bicycle leaning by the tower.
  const wheel = (x, y) => { ring(g, x, y, 21, '#334155', 4); circle(g, x, y, 3.5, '#334155'); };
  wheel(352, 378); wheel(404, 378);
  line(g, 352, 378, 378, 348, '#c2553b', 4.5);
  line(g, 378, 348, 404, 378, '#c2553b', 4.5);
  line(g, 352, 378, 382, 378, '#c2553b', 4.5);
  line(g, 378, 348, 382, 378, '#c2553b', 4.5);
  line(g, 368, 344, 390, 344, '#334155', 5);
  if (alt.has('basket')) {
    poly(g, [[398, 350], [424, 350], [419, 368], [403, 368]], '#a06a3a');
    flower(g, 406, 348, 0.65, '#e86a92');
    flower(g, 417, 350, 0.6, '#ffd166');
  }
  // Pigeons pecking on the paving; one more joins on the right.
  const pigeon = (x, y, s) => {
    ellipse(g, x, y, 13 * s, 9 * s, '#8d99ae', -0.2);
    circle(g, x + 12 * s, y - 7 * s, 6 * s, '#5b7a99');
    poly(g, [[x + 17 * s, y - 7 * s], [x + 24 * s, y - 4 * s], [x + 17 * s, y - 2 * s]], '#f2a541');
    ellipse(g, x - 2 * s, y - 2 * s, 8 * s, 5 * s, '#6e7f96', -0.35);
    line(g, x - 2 * s, y + 8 * s, x - 2 * s, y + 13 * s, '#c2553b', 2.5);
    line(g, x + 4 * s, y + 8 * s, x + 4 * s, y + 13 * s, '#c2553b', 2.5);
  };
  pigeon(238, 392, 1.0);
  pigeon(286, 404, 0.85);
  if (alt.has('pigeon')) pigeon(196, 406, 0.9);
  // Banner strung between tower and stall.
  g.strokeStyle = 'rgba(90,70,50,0.8)'; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(328, 196); g.quadraticCurveTo(400, 228, 472, 200); g.stroke();
  const banner = ['#c2553b', '#ffd166', '#3d8b84', '#e86a92', '#4a7fb5', '#f2a541'];
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6;
    const x = 328 + (472 - 328) * t;
    const y = 196 + Math.sin(t * Math.PI) * 17 + (t - 0.5) * 4;
    let c = banner[i];
    if (alt.has('banner') && i === 3) c = '#7c5cbf';
    poly(g, [[x - 10, y], [x + 10, y], [x, y + 20]], c);
  }
  roundTree(g, 176, 356, 0.95);
  lampPost(g, 36, 398, 1.0, false);
  bird(g, 150, 150, 0.8, '#5b7a99', '#47637f');
}

function drawObservatory(g, alt) {
  sky(g, '#1d2547', '#5a4468');
  speckles(g, 67, 150, 'rgba(255,244,214,0.9)', 6, 250, 1.6);
  star(g, 96, 66, 7, '#ffe9a8', 4);
  star(g, 470, 48, 6, '#ffe9a8', 4);
  star(g, 330, 92, 5, '#ffe9a8', 4);
  // Moon: full on the left, crescent on the right.
  circle(g, 500, 84, 27, '#f7e7b4');
  circle(g, 490, 76, 5, 'rgba(210,190,140,0.7)');
  circle(g, 510, 94, 4, 'rgba(210,190,140,0.7)');
  if (alt.has('moon')) circle(g, 516, 74, 24, '#232c52');
  // Dunes.
  g.fillStyle = '#c98d5a';
  g.beginPath();
  g.moveTo(0, 330);
  g.quadraticCurveTo(160, 288, 330, 322);
  g.quadraticCurveTo(460, 346, 560, 320);
  g.lineTo(560, 420); g.lineTo(0, 420);
  g.closePath(); g.fill();
  g.fillStyle = '#b57a48';
  g.beginPath();
  g.moveTo(0, 378);
  g.quadraticCurveTo(200, 346, 400, 372);
  g.quadraticCurveTo(500, 384, 560, 370);
  g.lineTo(560, 420); g.lineTo(0, 420);
  g.closePath(); g.fill();
  speckles(g, 71, 70, 'rgba(90,55,30,0.35)', 350, 418, 1.8);
  // Observatory dome on its drum.
  rect(g, 330, 248, 150, 104, '#e8dcc4');
  rect(g, 330, 248, 150, 10, '#c9b48c');
  g.fillStyle = '#7d8aa5';
  g.beginPath(); g.arc(405, 250, 78, Math.PI, 0); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(50,60,85,0.55)'; g.lineWidth = 3;
  for (const dx of [-52, -26, 0, 26, 52]) {
    g.beginPath();
    g.moveTo(405 + dx, 250);
    g.quadraticCurveTo(405 + dx * 0.55, 196, 405, 174);
    g.stroke();
  }
  // Dome slit and the telescope poking out, aimed higher on the right.
  poly(g, [[392, 250], [418, 250], [412, 176], [398, 176]], '#2c3550');
  g.save();
  g.translate(405, 214);
  g.rotate(alt.has('telescope') ? -0.95 : -0.55);
  roundRect(g, -11, -86, 22, 92, 8, '#d9dee8');
  roundRect(g, -14, -92, 28, 16, 5, '#8d99ae');
  circle(g, 0, -88, 8, '#4cc9f0');
  g.restore();
  windowPane(g, 352, 282, 30, 40, true, '#6b5636');
  windowPane(g, 428, 282, 30, 40, alt.has('domewindow'), '#6b5636');
  poly(g, [[392, 352], [392, 312], [405, 300], [418, 312], [418, 352]], '#5b4632');
  // Tent and campfire on the left.
  poly(g, [[70, 356], [140, 282], [210, 356]], alt.has('tent') ? '#3d8b84' : '#c97e3d');
  poly(g, [[112, 356], [140, 306], [168, 356]], '#5b3a2a');
  line(g, 140, 282, 140, 262, '#5b4632', 4);
  poly(g, [[140, 262], [164, 268], [140, 276]], '#ffd166');
  const fire = (x, y) => {
    line(g, x - 18, y + 8, x + 18, y - 2, '#6b4632', 7);
    line(g, x - 16, y - 2, x + 18, y + 8, '#8a5a33', 7);
    poly(g, [[x, y - 34], [x - 13, y + 2], [x + 13, y + 2]], '#e4572e');
    poly(g, [[x, y - 22], [x - 8, y + 2], [x + 8, y + 2]], '#f2a541');
    poly(g, [[x, y - 12], [x - 4.5, y + 2], [x + 4.5, y + 2]], '#ffd166');
    circle(g, x, y - 14, 26, 'rgba(255,170,80,0.18)');
  };
  fire(248, 366);
  ellipse(g, 248, 380, 34, 8, 'rgba(90,55,30,0.35)');
  // Cactus with a flower that only opens on the right.
  const cactus = (x, y, s) => {
    roundRect(g, x - 11 * s, y - 78 * s, 22 * s, 78 * s, 11 * s, '#2e8b57');
    roundRect(g, x - 34 * s, y - 58 * s, 14 * s, 34 * s, 7 * s, '#2e8b57');
    roundRect(g, x - 34 * s, y - 34 * s, 26 * s, 13 * s, 6 * s, '#2e8b57');
    roundRect(g, x + 20 * s, y - 68 * s, 14 * s, 38 * s, 7 * s, '#35995f');
    roundRect(g, x + 8 * s, y - 40 * s, 26 * s, 13 * s, 6 * s, '#35995f');
    g.strokeStyle = 'rgba(20,80,50,0.6)'; g.lineWidth = 2.5;
    for (const dx of [-5, 0, 5]) line(g, x + dx * s, y - 72 * s, x + dx * s, y - 6 * s, 'rgba(20,80,50,0.6)', 2.5);
  };
  cactus(516, 386, 1.0);
  if (alt.has('cactusflower')) flower(g, 516, 300, 1.15, '#e86a92');
  cactus(44, 396, 0.7);
  // Signpost to the observatory; its arrow flips.
  line(g, 292, 392, 292, 322, '#6f5439', 6);
  g.save();
  g.translate(292, 336);
  if (alt.has('sign')) g.scale(-1, 1);
  poly(g, [[-44, -13], [34, -13], [50, 0], [34, 13], [-44, 13]], '#fdf3d8');
  g.restore();
  text(g, 'STARS', 292, 337, 14, '#5b4632');
  // Shooting star only on the right.
  if (alt.has('shooting')) {
    const grad = g.createLinearGradient(120, 60, 210, 116);
    grad.addColorStop(0, 'rgba(255,240,200,0)');
    grad.addColorStop(1, 'rgba(255,240,200,0.95)');
    g.strokeStyle = grad; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(118, 58); g.lineTo(208, 114); g.stroke();
    star(g, 214, 118, 9, '#fff3c4', 4);
  }
  // Rocks and tufts.
  ellipse(g, 150, 392, 26, 11, '#9a7a5c');
  ellipse(g, 462, 402, 20, 9, '#9a7a5c');
  ellipse(g, 84, 404, 15, 7, '#8a6a4e');
  for (const x of [196, 330, 492]) {
    line(g, x, 404, x - 7, 388, '#7a8b4a', 3.5);
    line(g, x, 404, x, 386, '#8fa055', 3.5);
    line(g, x, 404, x + 7, 388, '#7a8b4a', 3.5);
  }
}

export const DUSK_SCENES = [
  {
    id: 'bakery', name: 'Night Bakery', sub: 'Mooncrust, open till late',
    par: 95, draw: drawBakery,
    diffs: [
      { id: 'moonstar', x: 70, y: 92, r: 40, label: 'moon star' },
      { id: 'emblem', x: 206, y: 162, r: 32, label: 'sign croissant' },
      { id: 'awning', x: 263, y: 216, r: 34, label: 'awning stripe' },
      { id: 'croissant', x: 302, y: 312, r: 36, label: 'missing croissant' },
      { id: 'wreath', x: 420, y: 332, r: 36, label: 'wreath bow' },
      { id: 'bulbs', x: 370, y: 218, r: 34, label: 'string light' },
      { id: 'chalk', x: 85, y: 340, r: 34, label: 'chalkboard doodle' },
    ],
  },
  {
    id: 'square', name: 'Clocktower Square', sub: 'Market day, golden hour',
    par: 110, draw: drawSquare,
    diffs: [
      { id: 'towerclock', x: 280, y: 168, r: 44, label: 'tower clock' },
      { id: 'towerflag', x: 294, y: 42, r: 30, label: 'tower flag' },
      { id: 'duck', x: 100, y: 370, r: 38, label: 'fountain duck' },
      { id: 'apples', x: 490, y: 300, r: 36, label: 'green apple' },
      { id: 'basket', x: 411, y: 356, r: 38, label: 'bicycle basket' },
      { id: 'pigeon', x: 200, y: 402, r: 36, label: 'extra pigeon' },
      { id: 'banner', x: 412, y: 218, r: 36, label: 'banner pennant' },
    ],
  },
  {
    id: 'observatory', name: 'Desert Observatory', sub: 'Last postcard, clearest sky',
    par: 125, draw: drawObservatory,
    diffs: [
      { id: 'moon', x: 500, y: 84, r: 42, label: 'moon phase' },
      { id: 'telescope', x: 356, y: 156, r: 52, label: 'telescope aim' },
      { id: 'domewindow', x: 443, y: 302, r: 36, label: 'dome window' },
      { id: 'tent', x: 140, y: 322, r: 52, label: 'tent canvas' },
      { id: 'cactusflower', x: 516, y: 296, r: 36, label: 'cactus flower' },
      { id: 'sign', x: 292, y: 336, r: 44, label: 'signpost arrow' },
      { id: 'shooting', x: 180, y: 96, r: 52, label: 'shooting star' },
    ],
  },
];

export { W, H };
