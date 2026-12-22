// audio.js — procedural WebAudio: soft plucked strings, clicks, chimes.
// No files, no network. Starts only after the player's first gesture.

let ctx = null;
let master = null;
let musicTimer = null;
let step = 0;

// A slow morning arpeggio in C major pentatonic, plucked like a kitchen lute.
const MELODY = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0,
                523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25];

export function ensureAudio() {
  if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return true;
}

function pluck(freq, when, dur, vol, type = "triangle") {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(vol, when + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(gain).connect(master);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

export function startMusic() {
  if (!ensureAudio() || musicTimer) return;
  const tick = () => {
    if (!ctx) return;
    const t = ctx.currentTime + 0.05;
    pluck(MELODY[step % MELODY.length], t, 1.6, 0.055);
    if (step % 4 === 0) pluck(MELODY[step % MELODY.length] / 2, t, 2.4, 0.04, "sine");
    step += 1;
  };
  tick();
  musicTimer = setInterval(tick, 1150);
}

export function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
}

export const musicOn = () => musicTimer !== null;

export function sfx(name) {
  if (!ctx) return;
  const t = ctx.currentTime + 0.01;
  if (name === "click") pluck(880, t, 0.12, 0.05, "sine");
  else if (name === "take") { pluck(659.25, t, 0.3, 0.09); pluck(987.77, t + 0.09, 0.4, 0.09); }
  else if (name === "clue") { pluck(783.99, t, 0.35, 0.07); pluck(1174.66, t + 0.11, 0.45, 0.06); }
  else if (name === "unlock") [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => pluck(f, t + i * 0.11, 0.7, 0.1));
  else if (name === "deny") pluck(196, t, 0.25, 0.07, "sine");
  else if (name === "key") pluck(1318.5, t, 0.1, 0.045, "square");
  else if (name === "dial") pluck(440 + Math.random() * 220, t, 0.14, 0.06);
  else if (name === "escape") [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98]
    .forEach((f, i) => pluck(f, t + i * 0.16, 1.1, 0.11));
}
