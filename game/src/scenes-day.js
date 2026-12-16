// scenes-day.js — the three daylight postcards: alpine station, coral reef,
// and the botanical glasshouse. Each scene paints the same picture twice;
// the right-hand copy applies every difference listed in `diffs`.

import {
  W, H, sky, circle, ellipse, rect, roundRect, poly, line, ring, text,
  cloud, pine, roundTree, lampPost, cat, bird, flower, star, speckles,
  windowPane, clockFace, rng,
} from './paint.js';

function drawAlpine(g, alt) {
  sky(g, '#8ec9e8', '#fdeec9');
  circle(g, 76, 64, 30, '#ffd166');
  circle(g, 76, 64, 42, 'rgba(255,209,102,0.28)');
  cloud(g, 210, 58, 0.9);
  cloud(g, 452, 44, 0.75);
  // Mountain range, middle peak carries the snowcap difference.
  poly(g, [[-20, 300], [130, 120], [270, 300]], '#7d93ad');
  poly(g, [[150, 300], [292, 84], [430, 300]], '#5f7d9c');
  poly(g, [[330, 300], [468, 140], [580, 300]], '#87a3ba');
  poly(g, [[292, 84], [262, 132], [282, 122], [296, 140], [312, 120], [326, 134]],
    alt.has('snowcap') ? '#ffffff' : '#dbe9f2');
  poly(g, [[130, 120], [108, 156], [126, 148], [140, 160], [152, 150]], '#eef6fb');
  speckles(g, 11, 90, 'rgba(255,255,255,0.5)', 120, 300, 1.6);
  // Meadow and platform.
  rect(g, 0, 292, W, H - 292, '#79b473');
  rect(g, 0, 330, W, 90, '#cbb59a');
  rect(g, 0, 330, W, 8, '#a98f6f');
  for (let x = 8; x < W; x += 46) rect(g, x, 372, 30, 6, '#8a7358');
  line(g, 0, 386, W, 386, '#5b4a38', 4);
  pine(g, 36, 322, 1.0);
  pine(g, 528, 318, 0.85);
  roundTree(g, 500, 330, 0.8);
  // Station house on the right.
  rect(g, 384, 168, 152, 164, '#f3e2c2');
  poly(g, [[372, 172], [460, 116], [548, 172]], '#9c4a32');
  poly(g, [[372, 172], [460, 116], [548, 172], [536, 172], [460, 128], [384, 172]], '#b85c3e');
  rect(g, 446, 252, 34, 80, '#6b4632');
  circle(g, 472, 294, 3.5, '#ffd166');
  windowPane(g, 402, 196, 34, 44, alt.has('window'));
  windowPane(g, 492, 196, 34, 44, true);
  clockFace(g, 460, 156, 25, alt.has('clock') ? 5.6 : 3.35, alt.has('clock') ? 1.2 : 5.5);
  roundRect(g, 404, 140, 112, 0, 0, '#000');
  // Train on the left: engine, tender smoke, one carriage.
  for (const [x, y, r] of [[128, 150, 13], [108, 132, 17], [82, 112, 21]]) {
    circle(g, x, y, r, 'rgba(255,255,255,0.88)');
  }
  roundRect(g, 58, 238, 196, 58, 10, '#2f6f6a');
  roundRect(g, 58, 238, 196, 16, 8, '#3d8b84');
  rect(g, 196, 196, 58, 52, '#265a56');
  poly(g, [[190, 198], [225, 178], [260, 198]], '#1d4744');
  windowPane(g, 208, 206, 32, 30, true, '#173b38');
  rect(g, 104, 202, 20, 40, '#334155');
  rect(g, 96, 192, 36, 14, '#1f2937');
  circle(g, 86, 268, 15, '#ffd166');
  ring(g, 86, 268, 15, '#b45309', 4);
  for (const x of [96, 150, 222]) {
    circle(g, x, 312, 21, '#374151');
    circle(g, x, 312, 9, '#9ca3af');
    line(g, x - 18, 312, x + 18, 312, '#d1d5db', 4);
  }
  line(g, 96, 312, 222, 312, '#e5e7eb', 4);
  // Pennant flag on the engine cab.
  line(g, 252, 196, 252, 152, '#5b4a38', 4);
  poly(g, [[252, 152], [284, 160], [252, 170]], alt.has('flag') ? '#7c5cbf' : '#e4572e');
  // Hanging station sign with a perched bird.
  line(g, 70, 330, 70, 226, '#5b4a38', 6);
  roundRect(g, 22, 228, 118, 34, 6, '#fdf6e3');
  ring(g, 81, 245, 0, '#000', 0);
  g.strokeStyle = '#8a6d3b'; g.lineWidth = 3;
  g.beginPath(); g.roundRect(22, 228, 118, 34, 6); g.stroke();
  text(g, 'ALPINE', 81, 246, 19, '#5b4632');
  if (!alt.has('bird')) bird(g, 112, 214, 0.85);
  // Luggage stack and the platform cat.
  roundRect(g, 290, 336, 58, 32, 6, alt.has('suitcase') ? '#7c5cbf' : '#c2553b');
  line(g, 290, 352, 348, 352, 'rgba(0,0,0,0.25)', 4);
  roundRect(g, 300, 312, 38, 25, 5, '#e0a458');
  line(g, 311, 312, 311, 302, '#8a6d3b', 4);
  line(g, 328, 312, 328, 302, '#8a6d3b', 4);
  cat(g, 150, 352, 0.95, '#4a4f5a', true);
  lampPost(g, 352, 356, 0.9, alt.has('lamp'));
  flower(g, 28, 404, 0.9, '#e86a92');
  flower(g, 540, 406, 0.9, '#f2a541');
  flower(g, 492, 410, 0.8, '#e86a92');
}

function fish(g, x, y, s, body, fin, flip = 1, stripes = 0) {
  g.save();
  g.translate(x, y);
  g.scale(flip * s, s);
  ellipse(g, 0, 0, 26, 14, body);
  poly(g, [[-22, 0], [-40, -14], [-40, 14]], fin);
  ellipse(g, 2, -12, 12, 6, fin, -0.3);
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath();
    g.ellipse(8 - i * 13, 0, 4, 12.5, 0.15, 0, Math.PI * 2);
    g.fill();
  }
  circle(g, 15, -3, 3, '#10222e');
  g.restore();
}

function coralBranch(g, x, y, s, color) {
  g.strokeStyle = color;
  g.lineCap = 'round';
  const branch = (bx, by, angle, len, wdt, depth) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    g.lineWidth = wdt;
    g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke();
    circle(g, ex, ey, wdt * 0.55, color);
    if (depth === 0) return;
    branch(ex, ey, angle - 0.45, len * 0.72, wdt * 0.72, depth - 1);
    branch(ex, ey, angle + 0.4, len * 0.68, wdt * 0.72, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 3);
}

function drawReef(g, alt) {
  sky(g, '#1b7f9e', '#0d4d6e');
  g.fillStyle = 'rgba(190,240,255,0.16)';
  for (const x of [60, 170, 300, 430]) {
    g.beginPath();
    g.moveTo(x, 0); g.lineTo(x + 44, 0); g.lineTo(x + 110, 330); g.lineTo(x + 30, 330);
    g.closePath(); g.fill();
  }
  speckles(g, 23, 130, 'rgba(220,245,255,0.5)', 10, 340, 1.7);
  // Sandy floor with ripples.
  g.fillStyle = '#e8d29a';
  g.beginPath();
  g.moveTo(0, 356);
  g.quadraticCurveTo(140, 332, 300, 352);
  g.quadraticCurveTo(450, 370, 560, 348);
  g.lineTo(560, 420); g.lineTo(0, 420);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(180,150,90,0.55)';
  g.lineWidth = 3;
  for (const y of [378, 396, 410]) {
    g.beginPath();
    for (let x = 0; x <= W; x += 20) {
      const yy = y + Math.sin(x / 34 + y) * 3;
      if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
    }
    g.stroke();
  }
  // Seaweed fronds.
  const weed = (x, h, color) => {
    g.strokeStyle = color; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x, 372);
    g.bezierCurveTo(x - 16, 372 - h * 0.4, x + 18, 372 - h * 0.7, x - 4, 372 - h);
    g.stroke();
  };
  weed(40, 130, '#2e9e6b'); weed(66, 96, '#3cb87e'); weed(512, 142, '#2e9e6b');
  weed(486, 100, '#57c98d'); weed(268, 74, '#2e9e6b');
  coralBranch(g, 116, 376, 1.05, '#ff7e67');
  coralBranch(g, 452, 380, 0.85, '#f49ac1');
  coralBranch(g, 330, 384, 0.6, '#ffb26b');
  // Anemone whose colour changes.
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(g, 222, 368, 222 + Math.cos(a) * 26, 368 + Math.sin(a) * 24,
      alt.has('anemone') ? '#ffd166' : '#c77dff', 6);
    circle(g, 222 + Math.cos(a) * 26, 368 + Math.sin(a) * 24, 4.5,
      alt.has('anemone') ? '#ff9e5e' : '#e0aaff');
  }
  ellipse(g, 222, 372, 24, 10, '#7b4b94');
  // Treasure chest, lid shut or open on gold.
  roundRect(g, 356, 356, 76, 42, 6, '#8a5a33');
  line(g, 356, 372, 432, 372, '#5f3c20', 4);
  if (alt.has('chest')) {
    g.save();
    g.translate(356, 356); g.rotate(-0.62);
    roundRect(g, 0, -20, 76, 22, 9, '#a06a3a');
    g.restore();
    ellipse(g, 394, 356, 32, 10, '#ffd166');
    circle(g, 380, 350, 7, '#ffe29a'); circle(g, 404, 349, 6, '#ffe29a');
  } else {
    roundRect(g, 356, 338, 76, 22, 10, '#a06a3a');
  }
  roundRect(g, 386, 362, 16, 20, 3, '#ffd166');
  circle(g, 394, 371, 3.5, '#8a5a33');
  // Starfish and the pearl shell.
  star(g, 92, 392, 24, alt.has('starfish') ? '#4cc9f0' : '#ff9e5e', 5, -0.4);
  circle(g, 92, 392, 4, 'rgba(255,255,255,0.7)');
  ellipse(g, 488, 394, 26, 13, '#f4a7b9');
  if (alt.has('pearl')) {
    g.save(); g.translate(464, 390); g.rotate(-0.7);
    ellipse(g, 24, 0, 26, 12, '#f8c3d0');
    g.restore();
    circle(g, 488, 386, 9, '#ffffff');
    circle(g, 485, 383, 3, '#e8f4ff');
  } else {
    ellipse(g, 488, 388, 24, 11, '#f8c3d0');
  }
  // Turtle paddling across the top right.
  ellipse(g, 408, 118, 52, 34, '#3d9970');
  ellipse(g, 408, 112, 42, 26, '#57b98a');
  const spots = [[386, 104], [412, 96], [432, 112], [398, 124], [424, 128]];
  for (const [x, y] of spots) ellipse(g, x, y, 10, 7, '#2e7d5b');
  if (alt.has('turtle')) star(g, 408, 110, 11, '#ffd166', 5);
  circle(g, 466, 108, 14, '#57b98a');
  circle(g, 471, 104, 2.6, '#10222e');
  ellipse(g, 372, 146, 18, 8, '#3d9970', 0.6);
  ellipse(g, 440, 148, 18, 8, '#3d9970', -0.5);
  // Fish: hero clownfish plus a small school.
  fish(g, 150, 138, 1.15, '#ff8c42', '#e56b1f', 1, alt.has('clown') ? 3 : 2);
  fish(g, 96, 210, 0.8, '#ffd166', '#f2a541', 1, 0);
  fish(g, 210, 232, 0.7, '#4cc9f0', '#2a9dcc', 1, 0);
  fish(g, 492, 216, 0.85, '#c77dff', '#9d4edd', -1, 1);
  fish(g, 300, 170, 0.62, '#ff7e9d', '#e75480', 1, 0);
  fish(g, 356, 262, 0.66, '#8ce8c3', '#4cb894', -1, 0);
  // Jellyfish and bubbles.
  g.fillStyle = 'rgba(244,167,185,0.85)';
  g.beginPath(); g.arc(70, 84, 24, Math.PI, 0); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(244,167,185,0.8)'; g.lineWidth = 3.5; g.lineCap = 'round';
  for (const dx of [-16, -6, 5, 15]) {
    g.beginPath();
    g.moveTo(70 + dx, 86);
    g.bezierCurveTo(70 + dx - 7, 108, 70 + dx + 7, 122, 70 + dx - 3, 146);
    g.stroke();
  }
  const bubble = (x, y, r) => {
    circle(g, x, y, r, 'rgba(220,245,255,0.25)');
    ring(g, x, y, r, 'rgba(220,245,255,0.75)', 2);
    circle(g, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  };
  bubble(262, 120, 8); bubble(282, 92, 6); bubble(252, 78, 5);
  if (alt.has('bubbles')) { bubble(306, 62, 11); bubble(330, 88, 7); }
}

function drawGlasshouse(g, alt) {
  sky(g, '#bfe6d8', '#fdf3d8');
  circle(g, 492, 62, 27, '#ffd166');
  cloud(g, 110, 56, 0.85);
  cloud(g, 330, 40, 0.65);
  // Glass dome frame behind the plants.
  g.strokeStyle = 'rgba(70,120,110,0.55)';
  g.lineWidth = 5;
  g.beginPath(); g.arc(280, 356, 252, Math.PI, 0); g.stroke();
  g.beginPath(); g.arc(280, 356, 196, Math.PI, 0); g.stroke();
  for (const a of [0.25, 0.55, 0.85, 1.15, 1.45, 1.75, 2.05, 2.35, 2.65, 2.9]) {
    line(g, 280 + Math.cos(a) * 252, 356 - Math.sin(a) * 252,
      280 + Math.cos(a) * 60, 356 - Math.sin(a) * 60, 'rgba(70,120,110,0.35)', 3);
  }
  rect(g, 0, 348, W, 72, '#8a6a4a');
  rect(g, 0, 348, W, 10, '#6f5439');
  for (let x = 20; x < W; x += 64) line(g, x, 358, x - 14, 420, 'rgba(0,0,0,0.18)', 4);
  // Big monstera leaves either side.
  const leaf = (x, y, s, rot, color) => {
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(-34, -30, -30, -78, 0, -96);
    g.bezierCurveTo(30, -78, 34, -30, 0, 0);
    g.fill();
    g.strokeStyle = 'rgba(20,70,45,0.5)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, -4); g.lineTo(0, -90); g.stroke();
    g.restore();
  };
  leaf(70, 352, 1.25, -0.35, '#2e8b57');
  leaf(112, 354, 1.0, 0.18, '#3da76a');
  leaf(492, 352, 1.2, 0.38, '#2e8b57');
  leaf(452, 354, 0.95, -0.15, '#57b98a');
  // Central fountain basin.
  ellipse(g, 280, 352, 86, 20, '#7fb3c8');
  ellipse(g, 280, 346, 86, 19, '#a8d4e6');
  rect(g, 270, 292, 20, 52, '#6b93a8');
  ellipse(g, 280, 292, 34, 10, '#8fbcd2');
  g.strokeStyle = 'rgba(120,190,225,0.9)'; g.lineWidth = 4; g.lineCap = 'round';
  for (const dx of [-44, -22, 0, 22, 44]) {
    g.beginPath();
    g.moveTo(280, 282);
    g.quadraticCurveTo(280 + dx * 0.7, 252, 280 + dx * 1.55, 338);
    g.stroke();
  }
  circle(g, 280, 272, 9, '#8fbcd2');
  // Frog on the basin rim.
  const frogX = 214, frogY = 338;
  ellipse(g, frogX, frogY, 17, 12, '#57b96a');
  circle(g, frogX - 8, frogY - 11, 6, '#57b96a');
  circle(g, frogX + 8, frogY - 11, 6, '#57b96a');
  circle(g, frogX - 8, frogY - 12, 2.6, '#17301f');
  circle(g, frogX + 8, frogY - 12, 2.6, '#17301f');
  if (alt.has('frog')) {
    poly(g, [[frogX - 9, frogY - 16], [frogX - 9, frogY - 27], [frogX - 3, frogY - 20],
      [frogX, frogY - 29], [frogX + 4, frogY - 20], [frogX + 9, frogY - 27], [frogX + 9, frogY - 16]], '#ffd166');
  }
  // Potted plants on the bench.
  const pot = (x, y, s, potColor, bloom) => {
    poly(g, [[x - 20 * s, y], [x + 20 * s, y], [x + 14 * s, y + 30 * s], [x - 14 * s, y + 30 * s]], potColor);
    rect(g, x - 22 * s, y - 7 * s, 44 * s, 9 * s, potColor);
    leaf(x, y - 4 * s, 0.55 * s, -0.4, '#3da76a');
    leaf(x, y - 4 * s, 0.6 * s, 0.35, '#2e8b57');
    flower(g, x - 12 * s, y - 34 * s, 0.85 * s, bloom);
    flower(g, x + 13 * s, y - 28 * s, 0.75 * s, bloom);
  };
  pot(150, 318, 1.0, '#c2553b', '#e86a92');
  pot(412, 318, 1.0, alt.has('pot') ? '#4a7fb5' : '#c2553b', '#f2a541');
  pot(64, 372, 0.8, '#8a5a8e', '#ffd166');
  pot(500, 372, 0.8, '#3d8b84', '#e86a92');
  // Hanging baskets from the dome.
  for (const [x, y] of [[170, 128], [392, 118]]) {
    line(g, x, y - 66, x, y, 'rgba(90,70,50,0.8)', 3);
    poly(g, [[x - 26, y], [x + 26, y], [x + 15, y + 24], [x - 15, y + 24]], '#a06a3a');
    circle(g, x - 14, y - 6, 13, '#3da76a');
    circle(g, x + 12, y - 8, 14, '#57b98a');
    circle(g, x, y - 14, 13, '#2e8b57');
    flower(g, x - 16, y + 8, 0.6, '#e86a92');
    flower(g, x + 18, y + 10, 0.6, '#ffd166');
  }
  // Butterfly and bee.
  const bf = (x, y, wing) => {
    ellipse(g, x - 13, y - 6, 14, 9, wing, -0.6);
    ellipse(g, x + 13, y - 6, 14, 9, wing, 0.6);
    ellipse(g, x - 10, y + 8, 10, 7, wing, 0.5);
    ellipse(g, x + 10, y + 8, 10, 7, wing, -0.5);
    ellipse(g, x, y, 4, 13, '#33302e');
    line(g, x, y - 12, x - 9, y - 22, '#33302e', 2.5);
    line(g, x, y - 12, x + 9, y - 22, '#33302e', 2.5);
  };
  bf(150, 196, alt.has('butterfly') ? '#4cc9f0' : '#f4845f');
  if (!alt.has('bee')) {
    ellipse(g, 428, 208, 13, 10, '#ffd166');
    line(g, 424, 199, 424, 217, '#33302e', 4);
    line(g, 433, 200, 433, 216, '#33302e', 4);
    ellipse(g, 424, 194, 10, 5, 'rgba(220,240,255,0.85)', -0.5);
    circle(g, 439, 205, 2, '#33302e');
  }
  // Watering can by the fountain.
  const canColor = alt.has('can') ? '#e4572e' : '#4a7fb5';
  roundRect(g, 330, 372, 44, 30, 6, canColor);
  line(g, 374, 380, 402, 362, canColor, 8);
  circle(g, 406, 360, 7, canColor);
  g.strokeStyle = canColor; g.lineWidth = 5;
  g.beginPath(); g.arc(352, 372, 15, Math.PI, 0); g.stroke();
  // Extra sunflower that only blooms on the right.
  if (alt.has('sunflower')) {
    line(g, 96, 348, 96, 282, '#2e7d5b', 5);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ellipse(g, 96 + Math.cos(a) * 17, 268 + Math.sin(a) * 17, 10, 5.5, '#ffd166', a);
    }
    circle(g, 96, 268, 12, '#7a4a21');
  } else {
    line(g, 96, 348, 96, 300, '#2e7d5b', 5);
    ellipse(g, 96, 292, 9, 13, '#57b98a');
  }
  // Signpost naming the house.
  line(g, 280, 420, 280, 392, '#6f5439', 6);
  roundRect(g, 222, 386, 116, 26, 6, '#fdf6e3');
  text(g, 'GLASSHOUSE', 280, 400, 15, '#46685a');
}

export const DAY_SCENES = [
  {
    id: 'alpine', name: 'Alpine Station', sub: 'The 9:40 to the pass',
    par: 75, draw: drawAlpine,
    diffs: [
      { id: 'clock', x: 460, y: 156, r: 34, label: 'station clock' },
      { id: 'flag', x: 266, y: 160, r: 30, label: 'engine pennant' },
      { id: 'bird', x: 112, y: 214, r: 32, label: 'bird on the sign' },
      { id: 'suitcase', x: 319, y: 352, r: 38, label: 'big suitcase' },
      { id: 'lamp', x: 352, y: 280, r: 32, label: 'platform lamp' },
      { id: 'window', x: 419, y: 218, r: 34, label: 'lit window' },
      { id: 'snowcap', x: 292, y: 110, r: 40, label: 'snowcap' },
    ],
  },
  {
    id: 'reef', name: 'Coral Reef', sub: 'Low tide, clear water',
    par: 90, draw: drawReef,
    diffs: [
      { id: 'clown', x: 150, y: 138, r: 42, label: 'clownfish stripes' },
      { id: 'turtle', x: 408, y: 110, r: 46, label: 'turtle shell' },
      { id: 'starfish', x: 92, y: 392, r: 32, label: 'starfish' },
      { id: 'pearl', x: 488, y: 388, r: 36, label: 'pearl shell' },
      { id: 'chest', x: 394, y: 356, r: 46, label: 'treasure chest' },
      { id: 'anemone', x: 222, y: 356, r: 36, label: 'anemone' },
      { id: 'bubbles', x: 314, y: 74, r: 38, label: 'extra bubbles' },
    ],
  },
  {
    id: 'glasshouse', name: 'The Glasshouse', sub: 'Sunday among the leaves',
    par: 100, draw: drawGlasshouse,
    diffs: [
      { id: 'butterfly', x: 150, y: 196, r: 36, label: 'butterfly wings' },
      { id: 'bee', x: 428, y: 206, r: 32, label: 'the bee' },
      { id: 'frog', x: 214, y: 330, r: 34, label: 'frog prince' },
      { id: 'pot', x: 412, y: 330, r: 38, label: 'flowerpot' },
      { id: 'can', x: 362, y: 380, r: 42, label: 'watering can' },
      { id: 'sunflower', x: 96, y: 276, r: 40, label: 'sunflower' },
      { id: 'basket', x: 392, y: 118, r: 40, label: 'hanging basket' },
    ],
  },
];

// The basket difference is a colour swap painted over the right basket.
const glass = DAY_SCENES[2];
const baseDraw = glass.draw;
glass.draw = (g, alt) => {
  baseDraw(g, alt);
  if (alt.has('basket')) {
    flower(g, 376, 128, 0.85, '#4cc9f0');
    flower(g, 410, 130, 0.85, '#4cc9f0');
  }
};

export { rng };
