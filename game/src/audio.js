// audio.js — semua suara Cermin Musim dibuat dengan WebAudio, tanpa file suara.
// Nada-nada pendek: bunyi "ketemu" naik, bunyi salah turun, fanfare kecil saat menang.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, startOffset, duration, type = 'sine', volume = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t0 = ac.currentTime + startOffset;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

// Bunyi ketemu: dua nada naik, makin tinggi seiring combo.
export function playFound(combo = 1) {
  const base = 660 + Math.min(combo, 8) * 45;
  tone(base, 0, 0.16, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.22, 'triangle', 0.18);
  tone(base * 2, 0.14, 0.26, 'sine', 0.1);
}

// Bunyi klik salah: dengung rendah singkat.
export function playWrong() {
  tone(196, 0, 0.2, 'sawtooth', 0.07);
  tone(147, 0.05, 0.24, 'sawtooth', 0.06);
}

// Bunyi hint: lonceng kecil bergetar.
export function playHint() {
  tone(1318, 0, 0.3, 'sine', 0.12);
  tone(1975, 0.09, 0.34, 'sine', 0.08);
}

// Fanfare menang scene / tamat.
export function playWin(big = false) {
  const notes = big ? [523, 659, 784, 1046, 784, 1046, 1318] : [523, 659, 784, 1046];
  notes.forEach((n, i) => tone(n, i * 0.11, 0.34, 'triangle', 0.18));
}

// Bunyi kalah (waktu habis).
export function playLose() {
  [392, 349, 311, 262].forEach((n, i) => tone(n, i * 0.16, 0.3, 'triangle', 0.14));
}

// Detik terakhir: tik jam.
export function playTick() {
  tone(1568, 0, 0.06, 'square', 0.045);
}
