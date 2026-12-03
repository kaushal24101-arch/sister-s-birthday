import { useRef } from "react";
import { config } from "../config.js";
import { pick } from "../hooks.js";
import { sfx } from "../audio.js";

export default function Gallery({ photos, setPhotos }) {
  const input = useRef(null);
  const onFiles = (e) => {
    const files = [...e.target.files].filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    setPhotos((p) => [...p, ...files.map((f) => ({
      id: crypto.randomUUID?.() ?? String(Math.random()), src: URL.createObjectURL(f), caption: pick(config.captionPool),
    }))]);
    e.target.value = "";
    sfx("win");
  };
  const edit = (id, caption) => setPhotos((p) => p.map((x) => (x.id === id ? { ...x, caption } : x)));
  const reroll = (id) => { edit(id, pick(config.captionPool)); sfx("pop"); };
  const remove = (id) => { setPhotos((p) => p.filter((x) => x.id !== id)); sfx("tick"); };

  return (
    <section id="gallery" className="sec">
      <h2 className="h2">Embarrassing Evidence</h2>
      <p className="sub">Upload photos from your phone or laptop. They stay on this device only.</p>
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={onFiles} aria-label="Upload photos" />
      <button className="btn" onClick={() => input.current.click()}>Upload photos 📸</button>
      <div className="gallery">
        {photos.length === 0 && (
          <button className="card empty" onClick={() => input.current.click()}>
            <span>🕵️</span><b>No evidence yet.</b>Tap to upload her worst photos.
          </button>
        )}
        {photos.map((p, i) => (
          <figure key={p.id} className="card photo" style={{ "--r": `${[-2, 1.5, -1, 2][i % 4]}deg` }}>
            <img src={p.src} alt={p.caption} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <figcaption>
              <input value={p.caption} onChange={(e) => edit(p.id, e.target.value)} aria-label="Photo caption" />
              <div className="row">
                <button className="btn small ghost" onClick={() => reroll(p.id)}>🎲 New caption</button>
                <button className="btn small ghost" onClick={() => remove(p.id)}>Delete</button>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
