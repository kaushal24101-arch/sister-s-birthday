import { useEffect, useState } from "react";
import { config } from "./config.js";
import { startMusic, stopMusic, toggleMute, useAudio, sfx } from "./audio.js";
import { clearAll } from "./confetti.js";
import Loading from "./components/Loading.jsx";
import Countdown from "./components/Countdown.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Awards from "./components/Awards.jsx";
import Gallery from "./components/Gallery.jsx";
import Memes from "./components/Memes.jsx";
import Gift from "./components/Gift.jsx";
import Letter from "./components/Letter.jsx";
import { FinaleButton, Celebration } from "./components/Finale.jsx";
import Dock from "./components/Dock.jsx";

export default function App() {
  const [stage, setStage] = useState("loading"); // loading | countdown | main
  const [run, setRun] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [photos, setPhotos] = useState(() =>
    config.photos.map((p, i) => ({ id: `cfg${i}`, src: p.src, caption: p.caption })));
  const { muted } = useAudio();

  useEffect(() => {
    document.body.style.overflow = stage === "main" && !celebrate ? "" : "hidden";
  }, [stage, celebrate]);

  const enter = () => { startMusic(); sfx("pop"); setStage("countdown"); };
  const replay = () => {
    clearAll(); stopMusic(); setCelebrate(false); setStage("loading"); setRun((r) => r + 1);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <header className="topbar">
        <b className="logo">Sister.exe</b>
        <div className="row">
          <button className="chip" onClick={toggleMute} aria-pressed={muted}>{muted ? "🔇 Unmute" : "🔊 Mute"}</button>
          <button className="chip" onClick={replay}>↺ Replay</button>
        </div>
      </header>

      {stage === "loading" && <Loading key={run} onEnter={enter} />}
      {stage === "countdown" && <Countdown onDone={() => setStage("main")} />}
      {stage === "main" && (
        <main key={run}>
          <Hero /><Stats /><Awards />
          <Gallery photos={photos} setPhotos={setPhotos} />
          <Memes /><Gift /><Letter />
          <FinaleButton onPress={() => setCelebrate(true)} />
          <footer className="foot">Made with love, sarcasm and zero budget.</footer>
          <Dock />
        </main>
      )}
      {celebrate && <Celebration onClose={() => setCelebrate(false)} onReplay={replay} />}
    </>
  );
}
