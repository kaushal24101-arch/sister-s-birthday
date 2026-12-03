import { useState } from "react";
import { config } from "../config.js";
import { pick } from "../hooks.js";
import { sfx } from "../audio.js";
import { burst } from "../confetti.js";
import { Meme } from "./Hero.jsx";

export default function Memes() {
  const [cur, setCur] = useState(null);
  const [count, setCount] = useState(0);
  const press = (b) => {
    const text = pick(b.lines, cur?.bottom);
    setCur({ top: b.label.toUpperCase(), bottom: text.toUpperCase(), emoji: b.emoji, n: (cur?.n ?? 0) + 1 });
    setCount((c) => c + 1);
    sfx(b.label === "Say sorry" ? "sad" : "pop");
    if (count + 1 === 10) { burst({ count: 200 }); sfx("boom"); }
  };
  return (
    <section id="memes" className="sec">
      <h2 className="h2">Meme Control Panel</h2>
      <p className="sub">Press a button. Accept the consequences.</p>
      <div className="meme-btns">
        {config.memeButtons.map((b) => (
          <button key={b.label} className="btn" onClick={() => press(b)}>{b.emoji} {b.label}</button>
        ))}
      </div>
      <div className="meme-stage" aria-live="polite">
        {cur ? <div key={cur.n} className="pop-in"><Meme {...cur} /></div> : <p className="note">Waiting for you to press something dangerous...</p>}
      </div>
      <p className="note">Cringe meter: {count} {count >= 10 && "- OVERLOADED 🚨"}</p>
    </section>
  );
}
