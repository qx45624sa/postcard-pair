// sound.js — tiny WebAudio chimes, synthesized on the fly (no audio files).

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  if (muted) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const t0 = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(0, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  } catch {
    // Audio is decoration; never let it break a click.
  }
}

export function playFound(streak) {
  const base = 620 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.26, 'triangle', 0.1);
}

export function playMiss() {
  tone(190, 0, 0.2, 'triangle', 0.14);
  tone(150, 0.09, 0.26, 'triangle', 0.12);
}

export function playHint() {
  tone(880, 0, 0.14, 'sine', 0.1);
  tone(1174, 0.1, 0.2, 'sine', 0.09);
}

export function playComplete() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.15));
  tone(1318, 0.46, 0.5, 'sine', 0.13);
}

export function playClick() {
  tone(440, 0, 0.07, 'triangle', 0.06);
}
