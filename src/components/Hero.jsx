import { config } from "../config.js";
import { burst } from "../confetti.js";
import { sfx } from "../audio.js";
import Balloons from "./Balloons.jsx";

export function Meme({ emoji, top, bottom }) {
  return (
    <figure className="meme">
      <span className="meme-top">{top}</span>
      <span className="meme-emoji">{emoji}</span>
      <span className="meme-bot">{bottom}</span>
    </figure>
  );
}

export default function Hero() {
  const { sisterName, nickname, age, heroMemes } = config;
  return (
    <section id="top" className="sec hero">
      <Balloons count={14} />
      <h1 className="mega">
        <span>HAPPY</span><span>BIRTHDAY</span>
        <span className="neon glitch" data-t={sisterName}>{sisterName}</span>
      </h1>
      <p className="lead">Level {age} unlocked. Official title: <b>{nickname}</b>.</p>
      <div className="row">
        <button className="btn" onClick={() => { burst({ x: Math.random(), y: 0.6, count: 160 }); sfx("win"); }}>More confetti</button>
        <button className="btn ghost" onClick={() => document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" })}>Start the roast</button>
      </div>
      <div className="memes-row">
        {heroMemes.map((m, i) => <div key={i} className="tilt" style={{ "--r": `${[-4, 3, -2][i % 3]}deg` }}><Meme {...m} /></div>)}
      </div>
    </section>
  );
}
