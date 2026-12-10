# Abdul Rafay (`@rayxvyy`) — Portfolio

My personal portfolio site built from scratch with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build step. Designed around a dark bento layout using my **Ink (`#0b0c0e`) + Safety Orange (`#ff6534`) + Warm Paper (`#f4f5f1`)** palette.

- **Live Preview:** [rayxvyy.github.io/portfolio](https://rayxvyy.github.io/portfolio/)
- **Custom Domain:** `rayxvyy.is-a.dev`

---

## Features

- **Zero dependencies** — pure HTML, CSS, and JS with a single configuration file ([`config.js`](config.js))
- **Live GitHub Activity** — pulls repositories, starred repos, and recent commits via the GitHub Public API (with optional edge caching via the included Cloudflare Worker)
- **Live Discord & Spotify Status** — optional presence integration via Lanyard or the Worker API
- **Built-in Audio Player & Visualizer** — Web Audio API equalizer with an ambient synth fallback (or drop your own `assets/audio.mp3`)
- **Offline Support & Privacy Mode** — PWA service worker ([`sw.js`](sw.js)) and a local Privacy Mode toggle (double-click the footer copyright text)

---

## Project Structure

```text
.
├── index.html                 # Main page markup
├── 404.html                   # Custom 404 page
├── styles.css                 # Layout, theme tokens, and animations
├── config.js                  # Personal profile, links, skills, experience, and FAQ
├── app.js                     # Rendering, GitHub/Discord/Spotify feeds, audio visualizer
├── manifest.json              # Web app manifest
├── sw.js                      # Service worker for offline caching
├── assets/
│   ├── avatar.png
│   └── Abdul_Rafay_Resume.pdf
├── worker/                    # Optional Cloudflare Worker API proxy
│   ├── index.js
│   └── wrangler.toml
└── is-a-dev/
    └── rayxvyy.json           # DNS record config for rayxvyy.is-a.dev
```

---

## Local Development

Since there is no build step, open `index.html` directly or serve the folder with any static server:

```bash
python3 -m http.server 8080
```

---

## Deployment

- **Frontend:** Deployed automatically with **GitHub Pages** from the `main` branch (`/`).
- **Optional Worker API:** Deploy [`worker/`](worker/) with `npx wrangler deploy` and set `workerUrl` in [`config.js`](config.js) if you want higher GitHub API rate limits or Spotify Now Playing.

---

## License

This project is licensed under the [MIT License](LICENSE) — © 2026 Abdul Rafay (`@rayxvyy`).
