# rayxvyy — Portfolio

My personal portfolio website built with plain HTML, CSS, and JavaScript. No frameworks, no bundler, just a dark neon violet/cyan glass layout that loads fast and pulls live data from my accounts.

- **Live:** https://rayxvyy.github.io/portfolio/
- **Domain:** `rayxvyy.is-a.dev`

## What's in here

- **Live status cards:** Discord, Spotify Now Playing, PlayStation, and Steam presence (using Lanyard + an optional Cloudflare Worker in [`worker/`](worker/)).
- **Live GitHub feed:** Automatically pulls my public repos, starred repos, recent commits, and stats.
- **Built-in audio player:** Web Audio API equalizer with a lo-fi ambient synth fallback (or drop an MP3 at `assets/audio.mp3`).
- **Tech stack, projects & setup:** My languages/tools/platforms, featured repos, PC build specs, and tri-boot OS setup (Windows 11, Kali Linux, macOS Tahoe Hackintosh).
- **Single config file:** All personal details, links, specs, and FAQ items live in [`config.js`](config.js).
- **Offline cache & privacy mode:** Includes a network-first service worker ([`sw.js`](sw.js)) and a local privacy toggle (double-click the footer copyright text).

## Running locally

No install or build step needed. Just start any static server in this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Hosting

- Hosted on **GitHub Pages** directly from the `main` branch (`/`).
- If you want to use the optional API proxy in [`worker/`](worker/) (for Steam API or higher GitHub rate limits), deploy it with `npx wrangler deploy` and paste the URL into `workerUrl` inside [`config.js`](config.js).

## License

[MIT](LICENSE) © 2026 Abdul Rafay (`@rayxvyy`)
