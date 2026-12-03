import { useMemo } from "react";
const COLORS = ["#ff2e9a", "#7c3aed", "#ff6bc1", "#b794ff", "#ffd23f"];

export default function Balloons({ count = 12 }) {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: Math.random() * 94, dur: 9 + Math.random() * 8, delay: -Math.random() * 14,
    size: 38 + Math.random() * 26, color: COLORS[i % COLORS.length],
  })), [count]);
  return (
    <div className="balloons" aria-hidden="true">
      {items.map((b, i) => (
        <span key={i} className="balloon" style={{
          left: `${b.left}%`, width: b.size, height: b.size * 1.25, background: b.color,
          animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s`,
        }} />
      ))}
    </div>
  );
}
