# Rafay (`@rayxvyy`) — Portfolio

Dark glassmorphic bento portfolio inspired by [piotrunius.dev](https://piotrunius.dev/), styled in Rafay's signature **Ink (`#0b0c0e`) + Safety Orange (`#ff6534`) + Warm Paper (`#f4f5f1`)** palette from [rayxvyy.github.io](https://rayxvyy.github.io).

- **100% Vanilla HTML, CSS & JavaScript** (zero build step, zero frameworks)
- **Live GitHub Activity, Starred Repos & Commits** (works out of the box via GitHub Public API, or edge-cached via the included Cloudflare Worker)
- **Live Spotify & Discord Status** (via Cloudflare Worker or Lanyard)
- **Built-in Web Audio API Equalizer** with ambient lo-fi synth (or drop your own `assets/audio.mp3`)
- **Single-file configuration** (`config.js`) + PWA Service Worker (`sw.js`)

---

## Free Hosting Setup (Cloudflare Pages + Cloudflare Worker + `is-a.dev`)

### 1. Deploy the Frontend on Cloudflare Pages (Free)
1. Go to **[Cloudflare Dashboard](https://dash.cloudflare.com/) → Workers & Pages → Create → Pages → Connect to Git**.
2. Select your `rayxvyy/portfolio` repository.
3. Build settings:
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/`
4. Click **Save and Deploy**. Cloudflare gives you a live URL like `https://rayxvyy-portfolio.pages.dev`.

### 2. Deploy the Live API on Cloudflare Workers (Free — 100k req/day)
```bash
cd worker
npx wrangler login
npx wrangler deploy
```
Optional secrets for higher rate limits & Spotify Now Playing:
```bash
npx wrangler secret put GITHUB_TOKEN
npx wrangler secret put SPOTIFY_CLIENT_ID
npx wrangler secret put SPOTIFY_CLIENT_SECRET
npx wrangler secret put SPOTIFY_REFRESH_TOKEN
```
Then paste your deployed Worker URL into `config.js`:
```js
workerUrl: "https://rayxvyy-portfolio-api.<your-subdomain>.workers.dev",
```

### 3. Claim `rayxvyy.is-a.dev` (Free)
1. Fork **[is-a-dev/register](https://github.com/is-a-dev/register)**.
2. Copy `is-a-dev/rayxvyy.json` from this repo into `domains/rayxvyy.json` in your fork (make sure `"CNAME"` matches your exact `*.pages.dev` URL from Step 1).
3. Open a Pull Request to `is-a-dev/register`.
4. In **Cloudflare Pages → Custom domains**, add `rayxvyy.is-a.dev` so Cloudflare issues free HTTPS SSL automatically.

---

## License

MIT License © 2026 Rafay (`@rayxvyy`)
