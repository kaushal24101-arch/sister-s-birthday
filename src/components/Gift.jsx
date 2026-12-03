import { useEffect, useRef, useState } from "react";
import { config } from "../config.js";
import { burst } from "../confetti.js";
import { sfx } from "../audio.js";

export default function Gift() {
  const [stage, setStage] = useState(0); // 0 closed, 1 shaking, 2 fake, 3 real
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);
  const open = () => {
    if (stage) return;
    setStage(1); sfx("drum");
    t.current = setTimeout(() => { setStage(2); sfx("fail"); }, 1200);
  };
  const real = () => { setStage(3); burst({ count: 200 }); sfx("win"); };
  const reset = () => { clearTimeout(t.current); setStage(0); sfx("pop"); };
  const f = config.giftFake, r = config.giftReal;
  return (
    <section id="gift" className="sec">
      <h2 className="h2">Your Gift</h2>
      {stage < 2 && (
        <>
          <p className="sub">Tap the box. Lower your expectations first.</p>
          <button className={`gift ${stage === 1 ? "shake" : ""}`} onClick={open} aria-label="Open the gift box">
            <span className="lid" /><span className="boxbody" /><span className="ribbon" />
          </button>
        </>
      )}
      {stage === 2 && (
        <div className="card reveal pop-in">
          <div className="big-val broke">{f.big}</div>
          <div className="emoji-row">💸 🦗 🕸️ 🪙</div>
          {f.lines.map((l) => <p key={l}>{l}</p>)}
          <button className="btn" onClick={real}>{f.button}</button>
        </div>
      )}
      {stage === 3 && (
        <div className="card reveal sweet pop-in">
          <div className="big-val">{r.big} 💝</div>
          {r.lines.map((l) => <p key={l}>{l}</p>)}
          <button className="btn ghost" onClick={reset}>Close the box</button>
        </div>
      )}
    </section>
  );
}
