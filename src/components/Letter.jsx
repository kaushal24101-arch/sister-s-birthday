import { useEffect, useState } from "react";
import { config } from "../config.js";
import { burst } from "../confetti.js";
import { sfx } from "../audio.js";

const FULL = config.letter.join("\n\n");

export default function Letter() {
  const [open, setOpen] = useState(false);
  const [n, setN] = useState(0);
  const done = n >= FULL.length;
  useEffect(() => {
    if (!open || done) return;
    const t = setInterval(() => setN((v) => Math.min(FULL.length, v + 2)), 28);
    return () => clearInterval(t);
  }, [open, done]);
  useEffect(() => { if (open && done) burst({ x: 0.5, y: 0.7, count: 80 }); }, [done]); // eslint-disable-line
  const start = () => { setOpen(true); setN(0); sfx("win"); };
  return (
    <section id="letter" className="sec">
      <h2 className="h2">Okay, seriously now</h2>
      {!open ? (
        <>
          <p className="sub">One last thing, no jokes (mostly).</p>
          <button className="btn big pulse" onClick={start}>💌 Open the letter</button>
        </>
      ) : (
        <article className="card letter pop-in">
          <h3>{config.letterTitle}</h3>
          <p className="typed">{FULL.slice(0, n)}{!done && <i className="caret" />}</p>
          {done && <p className="sign pop-in">{config.letterSignoff}<br /><span>- {config.fromName}</span></p>}
          <div className="row">
            {!done && <button className="btn small ghost" onClick={() => setN(FULL.length)}>Skip typing</button>}
            {done && <button className="btn small ghost" onClick={start}>Read again</button>}
          </div>
        </article>
      )}
    </section>
  );
}
