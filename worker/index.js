/**
 * Unified Cloudflare Worker API for rayxvyy.is-a.dev
 *
 * Routes:
 *   GET /health  -> { ok: true }
 *   GET /github  -> Cached GitHub profile, repos, starred repos & recent push commits
 *   GET /discord -> Live Discord + Spotify presence via Lanyard (uses DISCORD_USER_ID var)
 *   GET /spotify -> Live Spotify Now Playing (uses SPOTIFY_* secrets if configured)
 */

function corsHeaders(env) {
  return {
    "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
  };
}

function jsonResponse(data, env, status = 200, maxAge = 60) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders(env),
      "Cache-Control": `public, max-age=${maxAge}`,
    },
  });
}

async function handleGitHub(env) {
  const user = env.GITHUB_USERNAME || "rayxvyy";
  const headers = {
    "User-Agent": "rayxvyy-portfolio-worker",
    Accept: "application/vnd.github+json",
  };
  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  const [profileRes, reposRes, starredRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${user}`, { headers }),
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, { headers }),
    fetch(`https://api.github.com/users/${user}/starred?per_page=10`, { headers }),
    fetch(`https://api.github.com/users/${user}/events/public?per_page=30`, { headers }),
  ]);

  const [profile, repos, starred, events] = await Promise.all([
    profileRes.json(),
    reposRes.json(),
    starredRes.json(),
    eventsRes.json(),
  ]);

  const recentCommits = [];
  if (Array.isArray(events)) {
    for (const ev of events) {
      if (ev.type === "PushEvent" && ev.payload?.commits) {
        for (const c of ev.payload.commits) {
          recentCommits.push({
            message: c.message?.split("\n")[0] || "Update",
            repo: ev.repo?.name || "",
            author: c.author?.name || user,
            date: ev.created_at,
            url: `https://github.com/${ev.repo?.name}/commit/${c.sha}`,
          });
        }
      }
    }
  }

  return jsonResponse(
    {
      summary: {
        repos: profile.public_repos ?? (Array.isArray(repos) ? repos.length : 0),
        events: recentCommits.length || (Array.isArray(events) ? events.length : 0),
        followers: profile.followers ?? 0,
        lastActive: Array.isArray(events) && events[0]?.created_at ? events[0].created_at : profile.updated_at,
      },
      repos: Array.isArray(repos)
        ? repos.map((r) => ({
            name: r.name,
            stars: r.stargazers_count,
            language: r.language,
            description: r.description,
            url: r.html_url,
          }))
        : [],
      starred: Array.isArray(starred)
        ? starred.map((r) => ({
            name: r.full_name,
            stars: r.stargazers_count,
            language: r.language,
            description: r.description,
            url: r.html_url,
          }))
        : [],
      recentCommits: recentCommits.slice(0, 10),
    },
    env,
    200,
    120
  );
}

async function handleDiscord(env) {
  if (!env.DISCORD_USER_ID) {
    return jsonResponse({ configured: false, discord_status: "offline" }, env, 200, 30);
  }
  const res = await fetch(`https://api.lanyard.rest/v1/users/${env.DISCORD_USER_ID}`);
  const body = await res.json();
  return jsonResponse(body, env, res.status, 15);
}

async function handleSpotify(env) {
  if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_CLIENT_SECRET || !env.SPOTIFY_REFRESH_TOKEN) {
    return jsonResponse({ isPlaying: false, configured: false }, env, 200, 30);
  }

  const basic = btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`);
  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: env.SPOTIFY_REFRESH_TOKEN,
    }),
  });

  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) {
    return jsonResponse({ isPlaying: false, error: "token_failed" }, env, 200, 15);
  }

  const nowRes = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });

  if (nowRes.status === 204 || nowRes.status > 400) {
    return jsonResponse({ isPlaying: false }, env, 200, 15);
  }

  const song = await nowRes.json();
  if (!song?.item) {
    return jsonResponse({ isPlaying: false }, env, 200, 15);
  }

  return jsonResponse(
    {
      isPlaying: Boolean(song.is_playing),
      title: song.item.name,
      artist: song.item.artists.map((a) => a.name).join(", "),
      album: song.item.album.name,
      albumArt: song.item.album.images?.[0]?.url || "",
      songUrl: song.item.external_urls?.spotify || "",
      progressMs: song.progress_ms || 0,
      durationMs: song.item.duration_ms || 0,
    },
    env,
    200,
    15
  );
}

async function handleSteam(env) {
  if (!env.STEAM_API_KEY || !env.STEAM_ID64) {
    return jsonResponse({ configured: false, status: "offline" }, env, 200, 30);
  }
  const url = `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${encodeURIComponent(env.STEAM_API_KEY)}&steamids=${encodeURIComponent(env.STEAM_ID64)}`;
  const res = await fetch(url);
  const data = await res.json();
  const p = data?.response?.players?.[0];
  if (!p) return jsonResponse({ configured: true, status: "offline" }, env, 200, 30);

  const states = ["offline", "online", "busy", "away", "snooze", "looking to trade", "looking to play"];
  return jsonResponse(
    {
      configured: true,
      name: p.personaname,
      avatar: p.avatarfull,
      status: states[p.personastate] || "offline",
      game: p.gameextrainfo || "",
      profileUrl: p.profileurl || "",
    },
    env,
    200,
    20
  );
}

async function handlePSN(env) {
  if (!env.PSN_USERNAME) {
    return jsonResponse({ configured: false, online: false }, env, 200, 30);
  }
  return jsonResponse(
    {
      configured: true,
      username: env.PSN_USERNAME,
      online: false,
      game: "",
      note: "Link PlayStation to Discord + Lanyard for real-time game Rich Presence.",
    },
    env,
    200,
    30
  );
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }

    const { pathname } = new URL(request.url);
    try {
      if (pathname === "/health") return jsonResponse({ ok: true }, env, 200, 10);
      if (pathname === "/github") return await handleGitHub(env);
      if (pathname === "/discord") return await handleDiscord(env);
      if (pathname === "/spotify") return await handleSpotify(env);
      if (pathname === "/steam") return await handleSteam(env);
      if (pathname === "/psn") return await handlePSN(env);
      return jsonResponse({ error: "Not found", routes: ["/health", "/github", "/discord", "/spotify", "/steam", "/psn"] }, env, 404, 10);
    } catch (err) {
      return jsonResponse({ error: err.message || "Internal error" }, env, 500, 5);
    }
  },
};
