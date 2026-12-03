# Sister.exe - Birthday Surprise

React + Vite. No backend, no API keys. Music and sound effects are synthesized in the browser (original loop, nothing to license). Memes are built from CSS and emoji, so there are no image links to break.

## Run locally
Needs Node 18+.

```bash
npm install
npm run dev        # http://localhost:5173  (open on your phone via the "Network" URL it prints)
npm run build      # production build into dist/
npm run preview    # test the production build
```

## Customize
Edit **`src/config.js`** only: names, age, loading lines, stats, awards, meme responses, gift text, the letter, the finale.

Photos: upload them live on the page (kept in memory on that device only), or make them permanent: put files in `public/photos/` and list them in `config.photos`:
```js
photos: [{ src: "/photos/trip.jpg", caption: "Exhibit A" }]
```

## Deploy to Vercel
**Option A, dashboard:** push this folder to GitHub, then vercel.com > Add New > Project > import the repo. Vercel detects Vite (`npm run build`, output `dist`). Click Deploy.

**Option B, CLI:**
```bash
npm i -g vercel
vercel          # follow the prompts, then:
vercel --prod
```
Send her the link. Open it on your own phone first to check the sound works (browsers only allow audio after a tap, which is why the loading screen ends with "TAP TO ENTER").

## Controls
Mute/Unmute and Replay are always in the top bar. The finale has its own music on/off, more confetti, replay and back buttons.
