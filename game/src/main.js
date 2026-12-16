// main.js — logika Cermin Musim: state permainan, input mouse & keyboard,
// marker perbedaan, timer, hint, skor combo, dan layar menang/kalah.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { playFound, playWrong, playHint, playWin, playLose, playTick, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('canvas-a');
const canvasB = $('canvas-b');
const ctxA = canvasA.getContext('2d');
const ctxB = canvasB.getContext('2d');

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  combo: 1,
  hintsLeft: 3,
  timeLeft: SCENES[0].time,
  playing: true,
  paused: false,
  finishedScenes: new Set(),
  wrongMarks: [],        // {x, y, panel, until}
  hintMark: null,        // {x, y, until}
  lastFoundAt: 0,
  crosshair: { x: PANEL_W / 2, y: PANEL_H / 2, panel: 'a', visible: false },
  shakeUntil: 0,
  shotMode: false,
};

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().diffs.length - state.found.size;

// ---------- HUD ----------
function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  $('scene-name').textContent = `Scene ${state.sceneIndex + 1} · ${scene().name}`;
  $('counter').textContent = remaining();
  $('found-text').textContent = `${state.found.size} dari ${scene().diffs.length} ketemu`;
  $('timer').textContent = formatTime(state.timeLeft);
  $('timer').classList.toggle('low', state.timeLeft <= 20 && state.playing);
  $('timebar-fill').style.width = `${Math.max(0, (state.timeLeft / scene().time) * 100)}%`;
  $('score').textContent = state.score;
  $('combo').textContent = `combo ×${state.combo}`;
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('hint-btn').disabled = state.hintsLeft <= 0 || !state.playing;
  $('pause-btn').textContent = state.paused ? '▶ Lanjut' : '⏸ Jeda';
  const dots = $('dots');
  dots.innerHTML = '';
  scene().diffs.forEach((d) => {
    const dot = document.createElement('i');
    if (state.found.has(d.id)) dot.className = 'found';
    dot.title = state.found.has(d.id) ? d.label : 'belum ketemu';
    dots.appendChild(dot);
  });
  document.querySelectorAll('#scene-tabs button').forEach((btn, i) => {
    btn.classList.toggle('active', i === state.sceneIndex);
    btn.classList.toggle('done', state.finishedScenes.has(i));
    btn.textContent = `${state.finishedScenes.has(i) ? '✓ ' : ''}${i + 1}. ${SCENES[i].name.split(' ')[0]}`;
  });
}

let toastTimer = null;
function toast(text, bad = false) {
  const el = $('toast');
  el.textContent = text;
  el.className = bad ? 'bad' : '';
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 1900);
}

// ---------- gambar panel + marker ----------
function drawMarker(c, d, now) {
  const pulse = 1 + Math.sin(now / 240) * 0.05;
  const r = Math.max(20, d.r * 0.82) * pulse;
  c.save();
  c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(20,60,50,0.85)'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
  c.strokeStyle = '#5ee0c0'; c.lineWidth = 3.4; c.stroke();
  // centang kecil di tepi lingkaran
  const cx = d.x + r * 0.72, cy = d.y - r * 0.72;
  c.beginPath(); c.arc(cx, cy, 10, 0, Math.PI * 2);
  c.fillStyle = '#5ee0c0'; c.fill();
  c.strokeStyle = '#04302a'; c.lineWidth = 2.6; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(cx - 4.4, cy + 0.4); c.lineTo(cx - 1.2, cy + 3.8); c.lineTo(cx + 4.8, cy - 3.6); c.stroke();
  c.restore();
}

function drawPanel(c, changed, panel, now) {
  c.clearRect(0, 0, PANEL_W, PANEL_H);
  scene().draw(c, (id) => changed.has(id));
  for (const d of scene().diffs) {
    if (state.found.has(d.id)) drawMarker(c, d, now);
  }
  if (state.hintMark && now < state.hintMark.until) {
    const t = Math.max(0, Math.min(1, (state.hintMark.until - now) / 2600));
    const r = 30 + Math.sin(now / 180) * 6;
    c.save();
    c.beginPath(); c.arc(state.hintMark.x, state.hintMark.y, r, 0, Math.PI * 2);
    c.strokeStyle = `rgba(255,184,77,${0.35 + t * 0.6})`; c.lineWidth = 4;
    c.setLineDash([8, 6]); c.stroke();
    c.restore();
  }
  for (const w of state.wrongMarks) {
    if (w.panel !== panel || now > w.until) continue;
    const a = (w.until - now) / 700;
    c.save();
    c.strokeStyle = `rgba(255,80,80,${a})`; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(w.x - 11, w.y - 11); c.lineTo(w.x + 11, w.y + 11);
    c.moveTo(w.x + 11, w.y - 11); c.lineTo(w.x - 11, w.y + 11);
    c.stroke();
    c.restore();
  }
  if (state.crosshair.visible && state.crosshair.panel === panel) {
    const { x, y } = state.crosshair;
    c.save();
    c.strokeStyle = '#ffb84d'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(x, y, 17, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(x - 26, y); c.lineTo(x - 9, y); c.moveTo(x + 9, y); c.lineTo(x + 26, y);
    c.moveTo(x, y - 26); c.lineTo(x, y - 9); c.moveTo(x, y + 9); c.lineTo(x, y + 26);
    c.stroke();
    c.restore();
  }
  if (state.paused && state.playing) {
    c.fillStyle = 'rgba(20,14,34,0.62)';
    c.fillRect(0, 0, PANEL_W, PANEL_H);
    c.fillStyle = '#fdf6e9'; c.font = 'bold 34px system-ui, sans-serif'; c.textAlign = 'center';
    c.fillText('⏸ JEDA', PANEL_W / 2, PANEL_H / 2);
  }
}

function render(now) {
  const all = new Set(scene().diffs.map((d) => d.id));
  drawPanel(ctxA, new Set(), 'a', now);
  drawPanel(ctxB, all, 'b', now);
}

// ---------- alur permainan ----------
function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.hintsLeft = 3;
  state.timeLeft = scene().time;
  state.playing = true;
  state.paused = false;
  state.combo = 1;
  state.wrongMarks = [];
  state.hintMark = null;
  if (!keepScore) { state.score = 0; state.finishedScenes = new Set(); }
  $('overlay').hidden = true;
  refreshHud();
}

function showOverlay(title, text, mainLabel) {
  $('overlay-title').textContent = title;
  $('overlay-text').textContent = text;
  $('overlay-main').textContent = mainLabel;
  $('overlay').hidden = false;
}

function winScene() {
  state.playing = false;
  state.finishedScenes.add(state.sceneIndex);
  const bonus = Math.ceil(state.timeLeft) * 5;
  state.score += bonus;
  const last = state.sceneIndex === SCENES.length - 1;
  playWin(last);
  refreshHud();
  if (last) {
    showOverlay('🏆 Tamat! Semua scene bersih',
      `Empat scene, ${SCENES.reduce((n, s) => n + s.diffs.length, 0)} perbedaan, semuanya ketemu.\nBonus waktu +${bonus} · Skor akhir ${state.score}`,
      'Main lagi dari awal');
  } else {
    showOverlay('🎉 Scene selesai!',
      `Semua ${scene().diffs.length} perbedaan ketemu.\nBonus waktu +${bonus} · Skor ${state.score}\nScene berikutnya lebih rapat bedanya…`,
      `Scene ${state.sceneIndex + 2}: ${SCENES[state.sceneIndex + 1].name} →`);
  }
}

function loseScene() {
  state.playing = false;
  playLose();
  refreshHud();
  showOverlay('⏰ Waktu habis!',
    `Masih ada ${remaining()} perbedaan yang bersembunyi di ${scene().name}.\nSkor sementara ${state.score} — coba lagi, matamu sudah hafal separuh scene.`,
    'Coba scene ini lagi');
}

function guess(x, y, panel) {
  if (!state.playing || state.paused) return;
  const hit = scene().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= Math.max(24, d.r));
  if (hit) {
    state.found.add(hit.id);
    const gained = 100 * state.combo;
    state.score += gained;
    playFound(state.combo);
    toast(`✓ ${hit.label}  +${gained}`);
    state.combo = Math.min(8, state.combo + 1);
    state.lastFoundAt = performance.now();
    if (state.hintMark && Math.hypot(state.hintMark.x - hit.x, state.hintMark.y - hit.y) < 4) state.hintMark = null;
    refreshHud();
    if (remaining() === 0) winScene();
  } else {
    state.combo = 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x, y, panel, until: performance.now() + 700 });
    playWrong();
    toast('✗ Bukan di situ — −5 detik', true);
    refreshHud();
    if (state.timeLeft <= 0) loseScene();
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const left = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  const d = left[Math.floor(Math.random() * left.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintMark = { x: d.x, y: d.y, until: performance.now() + 2600 };
  playHint();
  toast('💡 Lingkaran putus-putus menandai satu perbedaan (−50)');
  refreshHud();
}

// ---------- input ----------
function panelPoint(canvas, event) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - r.left) * (PANEL_W / r.width),
    y: (event.clientY - r.top) * (PANEL_H / r.height),
  };
}
canvasA.addEventListener('click', (e) => { const p = panelPoint(canvasA, e); guess(p.x, p.y, 'a'); });
canvasB.addEventListener('click', (e) => { const p = panelPoint(canvasB, e); guess(p.x, p.y, 'b'); });

document.addEventListener('keydown', (e) => {
  const ch = state.crosshair;
  const step = e.shiftKey ? 26 : 12;
  if (e.key.startsWith('Arrow')) {
    ch.visible = true;
    if (e.key === 'ArrowLeft') ch.x -= step;
    if (e.key === 'ArrowRight') ch.x += step;
    if (e.key === 'ArrowUp') ch.y -= step;
    if (e.key === 'ArrowDown') ch.y += step;
    ch.x = Math.max(8, Math.min(PANEL_W - 8, ch.x));
    ch.y = Math.max(8, Math.min(PANEL_H - 8, ch.y));
    e.preventDefault();
  } else if (e.key === 'Enter' || e.key === ' ') {
    if (document.activeElement === canvasA || document.activeElement === canvasB || ch.visible) {
      ch.visible = true;
      guess(ch.x, ch.y, ch.panel);
      e.preventDefault();
    }
  } else if (e.key === 'Tab') {
    ch.panel = ch.panel === 'a' ? 'b' : 'a';
    ch.visible = true;
    (ch.panel === 'a' ? canvasA : canvasB).focus();
    e.preventDefault();
  } else if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'p' || e.key === 'P') togglePause();
  else if (e.key === 'm' || e.key === 'M') toggleSound();
  else if (e.key === 'r' || e.key === 'R') startScene(state.sceneIndex);
});

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  refreshHud();
}
function toggleSound() {
  setMuted(!isMuted());
  $('sound-btn').textContent = isMuted() ? '🔇 Bisu' : '🔊 Suara';
}

$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('sound-btn').addEventListener('click', toggleSound);
$('overlay-replay').addEventListener('click', () => startScene(state.sceneIndex));
$('overlay-main').addEventListener('click', () => {
  if (state.sceneIndex === SCENES.length - 1 && remaining() === 0) startScene(0, false);
  else if (remaining() === 0) startScene(state.sceneIndex + 1);
  else startScene(state.sceneIndex);
});

// tab scene
const tabs = $('scene-tabs');
SCENES.forEach((s, i) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.addEventListener('click', () => startScene(i));
  tabs.appendChild(btn);
});

// ---------- mode screenshot (?shot=...) ----------
// Keadaan tengah permainan yang tetap, supaya screenshot adalah render asli
// game ini: marker ketemu, beberapa belum ketemu, counter sisa terlihat.
function applyShotMode() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  const presets = {
    cover: { scene: 0, found: 4, score: 1450, combo: 4, time: 107, hints: 2 },
    bengkel: { scene: 1, found: 3, score: 2600, combo: 3, time: 84, hints: 2 },
    stasiun: { scene: 2, found: 5, score: 4100, combo: 5, time: 63, hints: 1, hint: true },
    dapur: { scene: 3, found: 4, score: 5600, combo: 4, time: 71, hints: 2 },
  };
  const p = presets[shot];
  if (!p) return false;
  state.shotMode = true;
  startScene(p.scene, false);
  state.finishedScenes = new Set(SCENES.map((_, i) => i).filter((i) => i < p.scene));
  scene().diffs.slice(0, p.found).forEach((d) => state.found.add(d.id));
  state.score = p.score;
  state.combo = p.combo;
  state.timeLeft = p.time;
  state.hintsLeft = p.hints;
  if (p.hint) {
    const next = scene().diffs[p.found];
    state.hintMark = { x: next.x, y: next.y, until: performance.now() + 60000 };
  }
  refreshHud();
  return true;
}

// ---------- loop utama ----------
let lastTickSecond = -1;
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused && !state.shotMode) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== lastTickSecond) {
      lastTickSecond = sec;
      if (sec <= 10 && sec > 0) playTick();
      refreshHud();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; refreshHud(); loseScene(); }
  }
  render(now);
  requestAnimationFrame(frame);
}

if (!applyShotMode()) startScene(0, false);
refreshHud();
requestAnimationFrame(frame);
