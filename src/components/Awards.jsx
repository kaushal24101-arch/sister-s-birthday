import { useRef, useState } from "react";
import { config } from "../config.js";
import { burst } from "../confetti.js";
import { sfx } from "../audio.js";

export default function Awards() {
  const [st, setSt] = useState({}); // index -> "drum" | "open"
  const timers = useRef([]);
  const total = config.awards.length;
  const opened = Object.values(st).filter((v) => v === "open").length;

  const openEnv = (i, e) => {
    if (st[i]) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (r.left + r.width / 2) / innerWidth, y = (r.top + r.height / 2) / innerHeight;
    setSt((s) => ({ ...s, [i]: "drum" }));
    sfx("drum");
    timers.current.push(setTimeout(() => {
      setSt((s) => ({ ...s, [i]: "open" }));
      burst({ x, y, count: 90 }); sfx("win");
    }, 1100));
  };
  const reset = () => { timers.current.forEach(clearTimeout); timers.current = []; setSt({}); sfx("pop"); };

  return (
    <section id="awards" className="sec">
      <h2 className="h2">The Sister Awards</h2>
      <p className="sub">Tonight's nominees: you. Also you. And you.</p>
      <div className="awards">
        {config.awards.map((a, i) => (
          <article key={a.title} className={`card award ${st[i] || ""}`}>
            <div className="trophy">{st[i] === "open" ? "🏆" : a.emoji}</div>
            <h3>{a.title}</h3>
            {!st[i] && <button className="btn small" onClick={(e) => openEnv(i, e)}>Open envelope ✉️</button>}
            {st[i] === "drum" && <p className="drum">Drumroll...</p>}
            {st[i] === "open" && <p className="winner">And the winner is: <b>{config.awardWinner}</b></p>}
          </article>
        ))}
      </div>
      <p className="sub" aria-live="polite">
        {opened === total ? "Clean sweep. Your speech is due in 5 minutes (so, 2 hours)." : `${opened}/${total} trophies claimed`}
      </p>
      {opened > 0 && <button className="btn ghost" onClick={reset}>Reset ceremony</button>}
    </section>
  );
}
