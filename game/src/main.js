// main.js — Postcard Pair game state: two panels, seven differences,
// streak scoring, hints, a magnifying lens, and keyboard play.

import { DAY_SCENES } from './scenes-day.js';
import { DUSK_SCENES } from './scenes-dusk.js';
import { playFound, playMiss, playHint, playComplete, playClick, setMuted, isMuted } from './sound.js';

const SCENES = [...DAY_SCENES, ...DUSK_SCENES];
const PANEL_W = 560;
const PANEL_H = 420;

const $ = (id) => document.getElementById(id);
const canvasL = $('canvas-left');
const canvasR = $('canvas-right');
const ctxL = canvasL.getContext('2d');
const ctxR = canvasR.getContext('2d');
const lens = $('lens');
const lensCtx = $('lens-canvas').getContext('2d');

const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  misses: 0,
  hintsLeft: 3,
  hintId: null,
  hintUntil: 0,
  startedAt: 0,
  elapsed: 0,
  penalty: 0,
  running: false,
  finished: false,
  cursor: { side: 'right', x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  flashes: [], // {x, y, side, kind, until}
  stars: loadStars(),
};

function loadStars() {
  try {
    return JSON.parse(localStorage.getItem('postcard-pair-stars') || '{}');
  } catch {
    return {};
  }
}

function saveStars() {
  try {
    localStorage.setItem('postcard-pair-stars', JSON.stringify(state.stars));
  } catch {
    // Private mode: stars simply do not persist.
  }
}

function scene() {
  return SCENES[state.level];
}

function remaining() {
  return scene().diffs.length - state.found.size;
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function currentTime() {
  if (shotMode) return state.elapsed;
  if (!state.running) return state.elapsed;
  return state.elapsed + (performance.now() - state.startedAt) / 1000 + state.penalty;
}

// ---------- drawing ----------

function drawMarker(g, diff, pulse) {
  const r = diff.r * 0.72 + pulse;
  g.save();
  g.strokeStyle = '#1f9d63';
  g.lineWidth = 5;
  g.shadowColor = 'rgba(255,255,255,0.9)';
  g.shadowBlur = 6;
  g.beginPath();
  g.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  g.stroke();
  g.shadowBlur = 0;
  g.fillStyle = '#1f9d63';
  g.beginPath();
  g.arc(diff.x + r * 0.72, diff.y - r * 0.72, 13, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#ffffff';
  g.lineWidth = 3.2;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  const cx = diff.x + r * 0.72;
  const cy = diff.y - r * 0.72;
  g.beginPath();
  g.moveTo(cx - 6, cy + 0.5);
  g.lineTo(cx - 1.5, cy + 5);
  g.lineTo(cx + 6.5, cy - 5);
  g.stroke();
  g.restore();
}

function drawHintRing(g, diff, now) {
  const t = (now % 900) / 900;
  g.save();
  g.strokeStyle = `rgba(224, 122, 26, ${1 - t * 0.75})`;
  g.lineWidth = 5;
  g.setLineDash([10, 8]);
  g.beginPath();
  g.arc(diff.x, diff.y, diff.r + 14 + t * 22, 0, Math.PI * 2);
  g.stroke();
  g.restore();
}

function drawCursor(g) {
  const { x, y } = state.cursor;
  g.save();
  g.strokeStyle = '#c2553b';
  g.lineWidth = 3.5;
  g.shadowColor = 'rgba(255,255,255,0.95)';
  g.shadowBlur = 5;
  g.beginPath();
  g.arc(x, y, 17, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(x - 26, y); g.lineTo(x - 10, y);
  g.moveTo(x + 10, y); g.lineTo(x + 26, y);
  g.moveTo(x, y - 26); g.lineTo(x, y - 10);
  g.moveTo(x, y + 10); g.lineTo(x, y + 26);
  g.stroke();
  g.restore();
}

function drawFlashes(g, side, now) {
  for (const f of state.flashes) {
    if (f.side !== side || now > f.until) continue;
    const t = 1 - (f.until - now) / 650;
    g.save();
    if (f.kind === 'miss') {
      g.strokeStyle = `rgba(199, 62, 62, ${1 - t})`;
      g.lineWidth = 5;
      g.lineCap = 'round';
      const r = 13;
      g.beginPath();
      g.moveTo(f.x - r, f.y - r); g.lineTo(f.x + r, f.y + r);
      g.moveTo(f.x + r, f.y - r); g.lineTo(f.x - r, f.y + r);
      g.stroke();
    } else {
      g.strokeStyle = `rgba(31, 157, 99, ${1 - t})`;
      g.lineWidth = 4;
      g.beginPath();
      g.arc(f.x, f.y, 18 + t * 42, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();
  }
}

function render(now = performance.now()) {
  const sc = scene();
  const alt = new Set(sc.diffs.map((d) => d.id));
  sc.draw(ctxL, new Set());
  sc.draw(ctxR, alt);
  for (const diff of sc.diffs) {
    if (!state.found.has(diff.id)) continue;
    const pulse = shotMode ? 0 : Math.sin(now / 420) * 1.6;
    drawMarker(ctxL, diff, pulse);
    drawMarker(ctxR, diff, pulse);
  }
  if (state.hintId && now < state.hintUntil) {
    const diff = sc.diffs.find((d) => d.id === state.hintId);
    if (diff && !state.found.has(diff.id)) {
      drawHintRing(ctxL, diff, now);
      drawHintRing(ctxR, diff, now);
    }
  }
  drawFlashes(ctxL, 'left', now);
  drawFlashes(ctxR, 'right', now);
  if (state.cursor.visible) {
    drawCursor(state.cursor.side === 'left' ? ctxL : ctxR);
  }
}

function frame(now) {
  render(now);
  if (state.running && !shotMode) {
    $('time-num').textContent = fmtTime(currentTime());
  }
  requestAnimationFrame(frame);
}

// ---------- HUD ----------

function refreshHud() {
  $('left-num').textContent = remaining();
  $('score-num').textContent = state.score;
  $('streak-num').textContent = `×${1 + Math.min(state.streak, 5)}`;
  $('time-num').textContent = fmtTime(currentTime());
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('btn-hint').disabled = state.hintsLeft <= 0 || state.finished;
  const progress = $('progress');
  progress.innerHTML = '';
  for (const diff of scene().diffs) {
    const dot = document.createElement('span');
    dot.className = 'dot' + (state.found.has(diff.id) ? ' found' : '');
    dot.textContent = '✓';
    progress.appendChild(dot);
  }
  const list = $('found-list');
  list.innerHTML = '';
  const foundDiffs = scene().diffs.filter((d) => state.found.has(d.id));
  if (foundDiffs.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'nothing yet — keep looking';
    list.appendChild(li);
  }
  for (const diff of foundDiffs) {
    const li = document.createElement('li');
    li.textContent = `✓ ${diff.label}`;
    list.appendChild(li);
  }
  document.querySelectorAll('.level-chip').forEach((chip, i) => {
    chip.classList.toggle('active', i === state.level);
    const stars = state.stars[SCENES[i].id] || 0;
    chip.querySelector('.chip-stars').textContent =
      stars ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
  });
}

function say(message) {
  $('message').textContent = message;
}

// ---------- game flow ----------

function startLevel(index) {
  state.level = index;
  state.found = new Set();
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.misses = 0;
  state.hintsLeft = 3;
  state.hintId = null;
  state.elapsed = 0;
  state.penalty = 0;
  state.finished = false;
  state.flashes = [];
  state.running = true;
  state.startedAt = performance.now();
  $('overlay').hidden = true;
  const sc = scene();
  $('name-left').textContent = `${sc.name} — ${sc.sub}`;
  $('name-right').textContent = `${sc.name} — ${sc.sub}`;
  say(`${sc.name}: seven differences hide between the postcards. Par ${fmtTime(sc.par)}.`);
  refreshHud();
  render();
}

function finishLevel() {
  state.finished = true;
  state.running = false;
  state.elapsed = currentTime();
  const sc = scene();
  const timeBonus = Math.max(0, Math.round((sc.par * 1.6 - state.elapsed) * 4));
  state.score += timeBonus;
  const stars = state.elapsed <= sc.par && state.misses <= 2 ? 3
    : state.elapsed <= sc.par * 1.5 ? 2 : 1;
  state.stars[sc.id] = Math.max(state.stars[sc.id] || 0, stars);
  saveStars();
  playComplete();
  $('overlay-title').textContent = `${sc.name} — all seven found`;
  $('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('overlay-detail').textContent =
    `${fmtTime(state.elapsed)} (par ${fmtTime(sc.par)}) · ${state.misses} wrong guess${state.misses === 1 ? '' : 'es'} · ` +
    `best streak ×${1 + Math.min(state.bestStreak, 5)} · score ${state.score}`;
  $('btn-next').textContent = state.level < SCENES.length - 1 ? 'Next postcard →' : 'Back to the first postcard ↺';
  if (!shotMode) $('overlay').hidden = false;
  say('Postcard complete. Every difference is ringed in green.');
  refreshHud();
}

function guess(side, x, y) {
  if (state.finished) return;
  const sc = scene();
  let best = null;
  let bestDist = Infinity;
  for (const diff of sc.diffs) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  const now = performance.now();
  if (best) {
    state.found.add(best.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 * (1 + Math.min(state.streak - 1, 5));
    state.score += gained;
    if (state.hintId === best.id) state.hintId = null;
    state.flashes.push({ x: best.x, y: best.y, side, kind: 'found', until: now + 650 });
    playFound(state.streak);
    if (remaining() === 0) {
      refreshHud();
      finishLevel();
      return;
    }
    say(`Found: ${best.label} (+${gained}). ${remaining()} still hiding.`);
  } else {
    state.misses += 1;
    state.streak = 0;
    state.penalty += 5;
    state.flashes.push({ x, y, side, kind: 'miss', until: now + 650 });
    playMiss();
    const panel = side === 'left' ? $('panel-left') : $('panel-right');
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    say(`Not there — +5 seconds. ${remaining()} still hiding.`);
  }
  refreshHud();
  render();
}

function useHint() {
  if (state.finished || state.hintsLeft <= 0) return;
  const unfound = scene().diffs.filter((d) => !state.found.has(d.id));
  if (unfound.length === 0) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 40);
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  playHint();
  say('The dashed ring pulses around one hiding place…');
  refreshHud();
}

// ---------- input ----------

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

for (const [canvas, side] of [[canvasL, 'left'], [canvasR, 'right']]) {
  canvas.addEventListener('click', (event) => {
    const p = panelPoint(canvas, event);
    state.cursor = { side, x: p.x, y: p.y, visible: false };
    guess(side, p.x, p.y);
  });
  canvas.addEventListener('mousemove', (event) => {
    const p = panelPoint(canvas, event);
    showLens(canvas, event, p);
  });
  canvas.addEventListener('mouseleave', () => {
    lens.hidden = true;
  });
}

function showLens(canvas, event, p) {
  if (shotMode) return;
  const stage = $('stage').getBoundingClientRect();
  const zoom = 2.1;
  const view = 150 / zoom;
  lensCtx.fillStyle = '#fff';
  lensCtx.fillRect(0, 0, 150, 150);
  lensCtx.drawImage(canvas, p.x - view / 2, p.y - view / 2, view, view, 0, 0, 150, 150);
  lensCtx.strokeStyle = 'rgba(194,85,59,0.85)';
  lensCtx.lineWidth = 2;
  lensCtx.beginPath();
  lensCtx.moveTo(75, 58); lensCtx.lineTo(75, 92);
  lensCtx.moveTo(58, 75); lensCtx.lineTo(92, 75);
  lensCtx.stroke();
  lens.style.left = `${event.clientX - stage.left - 77}px`;
  lens.style.top = `${event.clientY - stage.top - 170}px`;
  lens.hidden = false;
}

document.addEventListener('keydown', (event) => {
  const key = event.key;
  const step = event.shiftKey ? 26 : 11;
  const cur = state.cursor;
  if (key.startsWith('Arrow') || 'wasdWASD'.includes(key)) {
    event.preventDefault();
    cur.visible = true;
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
      if (cur.x <= step && cur.side === 'right') { cur.side = 'left'; cur.x = PANEL_W - step; }
      else cur.x = Math.max(6, cur.x - step);
    }
    if (key === 'ArrowRight' || key === 'd' || key === 'D') {
      if (cur.x >= PANEL_W - step && cur.side === 'left') { cur.side = 'right'; cur.x = step; }
      else cur.x = Math.min(PANEL_W - 6, cur.x + step);
    }
    if (key === 'ArrowUp' || key === 'w' || key === 'W') cur.y = Math.max(6, cur.y - step);
    if (key === 'ArrowDown' || key === 's' || key === 'S') cur.y = Math.min(PANEL_H - 6, cur.y + step);
    render();
  } else if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    cur.visible = true;
    guess(cur.side, cur.x, cur.y);
  } else if (key === 'h' || key === 'H') {
    useHint();
  } else if (key === 'r' || key === 'R') {
    startLevel(state.level);
  } else if (/^[1-6]$/.test(key)) {
    startLevel(Number(key) - 1);
  }
});

$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => { playClick(); startLevel(state.level); });
$('btn-replay').addEventListener('click', () => startLevel(state.level));
$('btn-next').addEventListener('click', () => startLevel((state.level + 1) % SCENES.length));
$('btn-sound').addEventListener('click', (event) => {
  setMuted(!isMuted());
  event.currentTarget.textContent = isMuted() ? 'Sound off' : 'Sound on';
  event.currentTarget.setAttribute('aria-pressed', String(isMuted()));
  if (!isMuted()) playClick();
});

// Level chips.
const levelsNav = $('levels');
SCENES.forEach((sc, i) => {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = 'level-chip';
  chip.innerHTML = `${i + 1}. ${sc.name}<span class="chip-stars"></span>`;
  chip.addEventListener('click', () => { playClick(); startLevel(i); });
  levelsNav.appendChild(chip);
});

// ---------- screenshot presets ----------
// ?shot=cover|reef|bakery|square poses a mid-game moment for screenshots:
// markers on the found differences, several still unfound, counter showing.
const SHOTS = {
  cover: { level: 0, found: ['clock', 'flag', 'suitcase'], time: 47, score: 600, streak: 3, hints: 3 },
  reef: { level: 1, found: ['clown', 'starfish'], time: 63, score: 300, streak: 2, hints: 2 },
  bakery: { level: 3, found: ['emblem', 'awning', 'croissant', 'chalk'], time: 81, score: 1000, streak: 4, hints: 3 },
  square: { level: 4, found: ['towerclock', 'duck', 'apples'], time: 96, score: 600, streak: 3, hints: 1 },
};

if (shotMode && SHOTS[shotMode]) {
  const preset = SHOTS[shotMode];
  startLevel(preset.level);
  state.found = new Set(preset.found);
  state.elapsed = preset.time;
  state.score = preset.score;
  state.streak = preset.streak;
  state.hintsLeft = preset.hints;
  state.running = false;
  say(`Found ${preset.found.length} of 7 — ${7 - preset.found.length} still hiding between the postcards.`);
  refreshHud();
  render();
} else {
  startLevel(0);
}

requestAnimationFrame(frame);
