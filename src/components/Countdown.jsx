import { useEffect, useState } from "react";
import { burst } from "../confetti.js";
import { sfx } from "../audio.js";

export default function Countdown({ onDone }) {
  const [n, setN] = useState(3);
  useEffect(() => {
    sfx("tick");
    if (n > 0) { const t = setTimeout(() => { setN(n - 1); sfx(n > 1 ? "tick" : "boom"); }, 850); return () => clearTimeout(t); }
    burst({ x: 0.5, y: 0.5, count: 220 });
    burst({ x: 0.1, y: 0.8, count: 100 });
    burst({ x: 0.9, y: 0.8, count: 100 });
    sfx("win");
    const t = setTimeout(onDone, 900);
    return () => clearTimeout(t);
  }, [n]); // eslint-disable-line
  return (
    <div className="countdown">
      <div key={n} className={n ? "cd-num" : "cd-boom"}>{n || "SURPRISE!"}</div>
    </div>
  );
}
