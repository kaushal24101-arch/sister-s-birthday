import { useEffect, useState } from "react";
import { config } from "../config.js";
import { sfx } from "../audio.js";

export default function Loading({ onEnter }) {
  const lines = config.loadingLines;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= lines.length) return;
    const t = setTimeout(() => {
      setN((v) => v + 1);
      sfx(lines[n].tone === "fail" ? "fail" : "tick");
    }, n === 0 ? 500 : 800);
    return () => clearTimeout(t);
  }, [n, lines]);
  const done = n >= lines.length;
  return (
    <main className="loading">
      <div className="term">
        <div className="term-bar"><i /><i /><i /><b>Sister.exe</b></div>
        <div className="term-body">
          {lines.slice(0, n).map((l) => (
            <p key={l.label} className="tl">
              <span>{l.label}</span><span className="dots" />
              <strong className={`tone-${l.tone}`}>{l.status}</strong>
            </p>
          ))}
          {!done && <p className="tl cursor">working</p>}
        </div>
        <div className="progress"><div style={{ width: `${(n / lines.length) * 100}%` }} /></div>
        {done && <button className="btn big pulse" onClick={onEnter}>TAP TO ENTER</button>}
      </div>
    </main>
  );
}
