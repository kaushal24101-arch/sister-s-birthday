import { useEffect, useState } from "react";
import { config } from "../config.js";
import { useInView } from "../hooks.js";
import { sfx } from "../audio.js";

function Counter({ to, run }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) { setV(0); return; }
    let raf, start;
    const tick = (t) => {
      start ??= t;
      const p = Math.min(1, (t - start) / 1600);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v.toLocaleString()}</>;
}

export default function Stats() {
  const [round, setRound] = useState(0);
  const [ref, seen] = useInView(round);
  return (
    <section id="stats" className="sec">
      <h2 className="h2">Official Sister Statistics</h2>
      <p className="sub">Peer-reviewed by absolutely nobody.</p>
      <div className="stats" ref={ref}>
        {config.stats.map((s) => (
          <article key={s.label} className="card stat">
            <h3>{s.label}</h3>
            <div className="big-val">
              {s.text ? (seen ? s.text : "...") : <><Counter to={s.value} run={seen} />{s.suffix}</>}
            </div>
            <div className="bar"><div style={{ width: seen ? `${s.bar}%` : "0%" }} /></div>
            <p className="note">{s.note}</p>
          </article>
        ))}
      </div>
      <button className="btn ghost" onClick={() => { setRound((r) => r + 1); sfx("pop"); }}>Run diagnostics again</button>
    </section>
  );
}
