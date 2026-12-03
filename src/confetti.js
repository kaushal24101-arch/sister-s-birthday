// Tiny canvas confetti + fireworks. No dependencies.
const COLORS = ["#ff2e9a", "#ff6bc1", "#7c3aed", "#b794ff", "#ffd23f", "#ffffff", "#2ee6d6"];
let canvas, c, parts = [], raf = 0, rain = false;
const reduce = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function ensure() {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.appendChild(canvas);
  c = canvas.getContext("2d");
  const fit = () => { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; };
  fit(); addEventListener("resize", fit);
}
const rnd = (a, b) => a + Math.random() * (b - a);

function loop() {
  cancelAnimationFrame(raf);
  const dpr = devicePixelRatio;
  c.clearRect(0, 0, canvas.width, canvas.height);
  if (rain && parts.length < 220) {
    for (let i = 0; i < 4; i++) parts.push(mk(rnd(0, innerWidth), -10, rnd(-1, 1), rnd(2, 5), "rect"));
  }
  parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 30);
  for (const p of parts) {
    p.vy += p.g; p.vx *= p.drag; p.vy *= p.drag;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
    c.save();
    c.translate(p.x * dpr, p.y * dpr); c.rotate(p.rot);
    c.globalAlpha = Math.min(1, p.life / 25);
    c.fillStyle = p.color;
    const s = p.size * dpr;
    if (p.shape === "spark" || p.shape === "dot") { c.beginPath(); c.arc(0, 0, s / 2, 0, 7); c.fill(); }
    else c.fillRect(-s / 2, -s / 4, s, s / 2);
    c.restore();
  }
  if (parts.length || rain) raf = requestAnimationFrame(loop);
}
function mk(x, y, vx, vy, shape, color) {
  return { x, y, vx, vy, shape, color: color || COLORS[(Math.random() * COLORS.length) | 0],
    size: rnd(6, 12), rot: rnd(0, 6), vr: rnd(-0.3, 0.3), g: 0.12, drag: 0.99, life: rnd(120, 220) };
}
export function burst({ x = 0.5, y = 0.5, count = 140 } = {}) {
  ensure();
  const n = reduce() ? Math.floor(count / 4) : count;
  for (let i = 0; i < n; i++) {
    const a = rnd(0, Math.PI * 2), v = rnd(3, 13);
    parts.push(mk(x * innerWidth, y * innerHeight, Math.cos(a) * v, Math.sin(a) * v - 4, "rect"));
  }
  loop();
}
export function firework(x = Math.random(), y = rnd(0.15, 0.5)) {
  ensure();
  const color = COLORS[(Math.random() * 5) | 0];
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, v = rnd(3, 7);
    const p = mk(x * innerWidth, y * innerHeight, Math.cos(a) * v, Math.sin(a) * v, "spark", color);
    p.size = rnd(3, 6); p.g = 0.06; p.drag = 0.97; p.life = rnd(50, 90);
    parts.push(p);
  }
  loop();
}
export function startRain() { ensure(); if (!reduce()) { rain = true; loop(); } }
export function stopRain() { rain = false; }
export function clearAll() { rain = false; parts = []; if (c) c.clearRect(0, 0, canvas.width, canvas.height); }
