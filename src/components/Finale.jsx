import { useEffect } from "react";
import { config } from "../config.js";
import { burst, firework, startRain, stopRain, clearAll } from "../confetti.js";
import { sfx, startMusic, toggleMusic, useAudio } from "../audio.js";
import Balloons from "./Balloons.jsx";

export function FinaleButton({ onPress }) {
  return (
    <section id="finale" className="sec finale-sec">
      <h2 className="h2">One more thing...</h2>
      <button className="btn big danger" onClick={onPress}>{config.finaleButton}</button>
    </section>
  );
}

export function Celebration({ onClose, onReplay }) {
  const { music } = useAudio();
  useEffect(() => {
    sfx("boom"); startMusic(); startRain();
    burst({ count: 300 });
    const f = setInterval(() => { firework(); sfx("pop"); }, 900);
    return () => { clearInterval(f); stopRain(); clearAll(); };
  }, []);
  return (
    <div className="celebrate" role="dialog" aria-label="Birthday celebration">
      <Balloons count={22} />
      <div className="cel-inner">
        <div className="cake">🎂</div>
        <h2 className="mega small"><span className="neon">{config.finaleTitle}</span><span>{config.sisterName}!</span></h2>
        <p className="lead">{config.finaleSub}</p>
        <div className="row">
          <button className="btn" onClick={toggleMusic}>{music ? "⏸ Music off" : "▶ Music on"}</button>
          <button className="btn ghost" onClick={() => burst({ count: 250 })}>More confetti</button>
          <button className="btn ghost" onClick={onReplay}>↺ Replay everything</button>
          <button className="btn ghost" onClick={onClose}>Back to site</button>
        </div>
      </div>
    </div>
  );
}
