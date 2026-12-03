// Original chiptune loop + sound effects, synthesized live with WebAudio.
// No audio files, so there is nothing to license and nothing to break.
import { useSyncExternalStore } from "react";

let ctx = null, master = null, timer = null, step = 0, nextTime = 0;
let state = { muted: false, music: false };
const subs = new Set();
const set = (p) => { state = { ...state, ...p }; subs.forEach((f) => f()); };
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = state.muted ? 0 : 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, t, dur, type = "square", vol = 0.06) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}

function noise(t, dur, vol = 0.05, hp = 5000) {
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = ctx.createBufferSource(); s.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = hp;
  const g = ctx.createGain(); g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(master); s.start(t);
}

function kick(t) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(40, t + 0.14);
  g.gain.setValueAtTime(0.35, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.2);
}

// A minor feel: Am  F  C  G
const ROOTS = [45, 41, 48, 43];
const TRIAD = [[0, 3, 7], [0, 4, 7], [0, 4, 7], [0, 4, 7]];
const LEAD = [
  72, null, 76, null, 79, null, 76, 74, 72, null, null, null, 69, null, 72, null,
  72, null, 77, null, 81, null, 77, 76, 72, null, null, null, 77, null, 76, null,
  79, null, 76, null, 72, null, 76, 79, 84, null, 79, null, 76, null, null, null,
  74, null, 79, null, 83, null, 79, 74, 79, null, 76, null, 74, null, null, null,
];
const STEP = 60 / 126 / 4;

function schedule() {
  while (nextTime < ctx.currentTime + 0.15) {
    const bar = Math.floor(step / 16) % 4, i = step % 16;
    if (i % 4 === 0) kick(nextTime);
    if (i % 4 === 2) noise(nextTime, 0.04, 0.04);
    if (i % 2 === 0) tone(mtof(ROOTS[bar] + (i % 8 === 6 ? 12 : 0)), nextTime, STEP * 1.8, "triangle", 0.12);
    tone(mtof(ROOTS[bar] + 24 + TRIAD[bar][[0, 1, 2, 1][i % 4]]), nextTime, STEP * 0.8, "square", 0.025);
    const n = LEAD[step % 64];
    if (n) tone(mtof(n), nextTime, STEP * 1.6, "square", 0.045);
    nextTime += STEP; step++;
  }
}

export function startMusic() {
  if (!ensure() || timer) return;
  nextTime = ctx.currentTime + 0.05;
  timer = setInterval(schedule, 40);
  set({ music: true });
}
export function stopMusic() {
  if (timer) { clearInterval(timer); timer = null; }
  step = 0;
  set({ music: false });
}
export function toggleMusic() { state.music ? stopMusic() : startMusic(); }
export function toggleMute() {
  const muted = !state.muted;
  set({ muted });
  if (master) master.gain.setTargetAtTime(muted ? 0 : 0.5, ctx.currentTime, 0.02);
}

export function sfx(name) {
  if (state.muted || !ensure()) return;
  const t = ctx.currentTime;
  if (name === "pop") { tone(500, t, 0.08, "square", 0.08); tone(900, t + 0.05, 0.1, "square", 0.07); }
  else if (name === "tick") tone(1200, t, 0.04, "square", 0.04);
  else if (name === "fail") [400, 300, 200, 120].forEach((f, k) => tone(f, t + k * 0.12, 0.14, "sawtooth", 0.07));
  else if (name === "win") [523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, t + k * 0.08, 0.2, "square", 0.07));
  else if (name === "drum") for (let k = 0; k < 10; k++) noise(t + k * 0.1, 0.07, 0.12, 800);
  else if (name === "boom") { kick(t); noise(t, 0.5, 0.15, 400); }
  else if (name === "sad") [392, 370, 349, 330].forEach((f, k) => tone(f, t + k * 0.22, 0.3, "triangle", 0.1));
}

export function useAudio() {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state);
}
