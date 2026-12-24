(() => {
  "use strict";

  const CFG = window.PORTFOLIO_CONFIG;
  if (!CFG) return;

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let privacyMode = localStorage.getItem("portfolio_privacy") === "1";

  // ---------------------------------------------------------------------------
  // Icon Library (Crisp inline SVGs using the shared #accent-grad)
  // ---------------------------------------------------------------------------
  const ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    router: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    laptop: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    smartphone: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    headset: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    ticket: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    message: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    braces: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>`,
    python: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-3 0-4 1.2-4 3v2h4v1H6.5C4.5 8 3 9.5 3 12s1.5 4 3.5 4H8v-2.2C8 12.1 9.3 11 11 11h4c1.3 0 2.5-1 2.5-2.4V5c0-1.8-1.5-3-5.5-3Z"/><path d="M12 22c3 0 4-1.2 4-3v-2h-4v-1h5.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16v2.2c0 1.7-1.3 2.8-3 2.8H9c-1.3 0-2.5 1-2.5 2.4V19c0 1.8 1.5 3 5.5 3Z"/><circle cx="10" cy="5.5" r="0.7" fill="url(#accent-grad)"/><circle cx="14" cy="18.5" r="0.7" fill="url(#accent-grad)"/></svg>`,
    typescript: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 11h5M10 11v6M14.5 15.8c.4.8 1.2 1.2 2.2 1.2 1.2 0 2-.6 2-1.5 0-1-.8-1.4-2-1.7-1.1-.3-1.9-.6-1.9-1.5 0-.8.7-1.4 1.7-1.4.9 0 1.6.4 1.9 1"/></svg>`,
    html: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3l1.5 16L12 21l6.5-2L20 3H4Z"/><path d="M8.5 8h7l-.3 3H9l.3 3 2.7.8 2.7-.8.2-1.8"/></svg>`,
    css: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3l1.5 16L12 21l6.5-2L20 3H4Z"/><path d="M8 8h8l-.6 6-3.4 1-3.4-1-.2-2"/><path d="M8.5 11h7"/></svg>`,
    javascript: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10.5 10.5v4.8c0 1.1-.6 1.7-1.7 1.7-.7 0-1.3-.3-1.6-.9"/><path d="M14.2 15.8c.4.8 1.1 1.2 2.1 1.2 1.1 0 1.9-.6 1.9-1.5 0-.9-.7-1.3-1.8-1.6-1.1-.3-1.8-.6-1.8-1.5 0-.8.7-1.4 1.6-1.4.8 0 1.5.4 1.8 1"/></svg>`,
    cpp: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M11.5 9.2a3.3 3.3 0 1 0 0 5.6"/><path d="M14.5 12h3M16 10.5v3"/></svg>`,
    swift: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 17.5c-2.5 2-6.5 2.5-10.5.5C6.5 16.5 4.5 14 3.5 11.5c2 1.8 4.8 2.8 7.5 2.5C8.5 11.5 6.5 8.5 5.5 6c2.5 2 5.5 3.8 8.2 4.5-.8-2.2-2.2-4.5-4.2-6.5 4.2 2.2 7.5 6 8.5 10 .8.8 1.5 2 2 3.5Z"/></svg>`,
    kotlin: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="4 4 20 4 12 12 20 20 4 20 4 4"/><line x1="4" y1="20" x2="12" y2="12"/></svg>`,
    git: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M6 8.5V16a2 2 0 0 0 2 2h7.5M18 8.5v7"/></svg>`,
    zed: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h8l-8 8h8"/></svg>`,
    ruff: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 16V8h4a2.5 2.5 0 0 1 0 5H9m4 0 2.5 3"/></svg>`,
    jira: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 21 12l-9 9-9-9 9-9Z"/><path d="M12 8l4 4-4 4-4-4 4-4Z"/></svg>`,
    crm: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.2"/><path d="M16.5 14.5A4.5 4.5 0 0 1 21 19"/></svg>`,
    zendesk: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="4 6 11 6 4 14 4 6"/><path d="M4 18a3.5 3.5 0 0 1 7 0H4Z"/><path d="M13 6a3.5 3.5 0 0 0 7 0h-7Z"/><polygon points="20 18 13 18 20 10 20 18"/></svg>`,
    figma: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h3v6H9a3 3 0 0 1 0-6Z"/><path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z"/><path d="M9 9h3v6H9a3 3 0 0 1 0-6Z"/><circle cx="15" cy="12" r="3"/><path d="M9 15h3v3a3 3 0 1 1-3-3Z"/></svg>`,
    mikrotik: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7 12 2"/><path d="M8 15V9l4 3 4-3v6"/></svg>`,
    bash: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><polyline points="8 10 11 12.5 8 15"/><line x1="12.5" y1="15" x2="16" y2="15"/></svg>`,
    elementor: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="9" y1="8" x2="9" y2="16"/><line x1="12.5" y1="8.5" x2="16" y2="8.5"/><line x1="12.5" y1="12" x2="16" y2="12"/><line x1="12.5" y1="15.5" x2="16" y2="15.5"/></svg>`,
    azure: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4 5 18h5l3-6 2.5 4.5H9.5L8 19h11L13 4Z"/></svg>`,
    linux: `<svg viewBox="0 0 24 24" fill="none" stroke="url(#accent-grad)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-2.5 0-4 2-4 5 0 2.5-2 4.5-2 7.5 0 2.5 1.8 4.5 6 4.5s6-2 6-4.5c0-3-2-5-2-7.5 0-3-1.5-5-4-5Z"/><circle cx="10.2" cy="7.5" r="0.6" fill="url(#accent-grad)"/><circle cx="13.8" cy="7.5" r="0.6" fill="url(#accent-grad)"/><path d="M10.5 10.2c1 .8 2 .8 3 0"/></svg>`,
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatMs(ms) {
    const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  // ---------------------------------------------------------------------------
  // 1. Render Static Sections from Config
  // ---------------------------------------------------------------------------
  function renderStaticSections() {
    document.getElementById("year-num").textContent = new Date().getFullYear();

    // About paragraphs
    const aboutWrap = document.getElementById("about-paragraphs");
    aboutWrap.innerHTML = CFG.about.paragraphs.map((p) => `<p>${p}</p>`).join("");

    // Core Focus bars
    const focusItems = CFG.about.focus || CFG.about.languages || [];
    const langWrap = document.getElementById("language-bars");
    langWrap.innerHTML = focusItems
      .map(
        (l) => `
        <div class="lang-row">
          <div class="lang-row-head">
            <strong>${escapeHtml(l.name)}</strong>
            <span>${escapeHtml(l.level)}</span>
          </div>
          <div class="lang-track">
            <div class="lang-fill" data-percent="${l.percent}"></div>
          </div>
        </div>`
      )
      .join("");

    // Connect buttons (with per-platform neon hover color)
    const connectGrid = document.getElementById("connect-grid");
    connectGrid.innerHTML = CFG.socials
      .map((s) => {
        const isExternal = s.url.startsWith("http");
        const attrs = s.download
          ? `download`
          : isExternal
          ? `target="_blank" rel="noopener noreferrer"`
          : "";
        const styleAttr = s.color ? `style="--social-color:${escapeHtml(s.color)}"` : "";
        return `
          <a class="social-pill" href="${escapeHtml(s.url)}" ${attrs} ${styleAttr}>
            ${ICONS[s.icon] || ICONS.globe}
            <span>${escapeHtml(s.name)}</span>
          </a>`;
      })
      .join("");

    // Grouped Tech Stack (LANGUAGES / TOOLS / PLATFORMS)
    const skillsGrid = document.getElementById("skills-grid");
    if (Array.isArray(CFG.techStack)) {
      skillsGrid.innerHTML = CFG.techStack
        .map(
          (grp) => `
          <div class="tech-group">
            <h3 class="tech-group-label">${escapeHtml(grp.group)}</h3>
            <div class="tech-pill-row">
              ${grp.items
                .map(
                  (item) => `
                <span class="tech-pill">
                  ${ICONS[item.icon] || ICONS.code}
                  <span>${escapeHtml(item.name)}</span>
                </span>`
                )
                .join("")}
            </div>
          </div>`
        )
        .join("");
    }

    // Projects (initial render; enriched with live GitHub stars/languages once fetched)
    renderProjects(CFG.featuredProjects);

    // PC Hardware Specs
    const pcList = document.getElementById("pc-build-list");
    if (pcList && Array.isArray(CFG.pcBuild)) {
      pcList.innerHTML = CFG.pcBuild
        .map(
          (item) => `
          <a class="sub-card setup-item pc-spec-row" href="https://www.google.com/search?q=${encodeURIComponent(item.name)}" target="_blank" rel="noopener noreferrer">
            <div class="setup-item-head">
              <strong>${escapeHtml(item.name)}</strong>
              <span>${escapeHtml(item.part)}</span>
            </div>
            <p class="setup-desc">${escapeHtml(item.detail)}</p>
            <div class="spec-pills">
              ${item.tags.map((t) => `<span class="spec-pill">${escapeHtml(t)}</span>`).join("")}
            </div>
          </a>`
        )
        .join("");
    }

    // Tri-Boot Operating Systems
    const triList = document.getElementById("tri-boot-list");
    if (triList && Array.isArray(CFG.triBoot)) {
      triList.innerHTML = CFG.triBoot
        .map(
          (item) => `
          <article class="sub-card setup-item">
            <div class="setup-item-head">
              <strong>${escapeHtml(item.os)}</strong>
              <span>${escapeHtml(item.role)}</span>
            </div>
            <p class="setup-desc">${escapeHtml(item.detail)}</p>
            <div class="spec-pills">
              ${item.tags.map((t) => `<span class="spec-pill">${escapeHtml(t)}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    // Initial platform usernames
    if (CFG.profile.discordUsername) {
      const el = document.getElementById("discord-name");
      if (el) el.textContent = `@${CFG.profile.discordUsername}`;
    }
    if (CFG.profile.steamUsername) {
      const el = document.getElementById("steam-name");
      if (el) el.textContent = CFG.profile.steamUsername;
    }
    if (CFG.profile.psnUsername) {
      const el = document.getElementById("psn-name");
      if (el) el.textContent = CFG.profile.psnUsername;
    }
    if (CFG.profile.spotifyUsername) {
      const el = document.getElementById("spotify-tile-name");
      if (el) el.textContent = CFG.profile.spotifyUsername;
    }

    // Experience list
    const expList = document.getElementById("experience-list");
    expList.innerHTML = CFG.experience
      .map(
        (ex) => `
        <article class="sub-card setup-item">
          <div class="setup-item-head">
            <strong>${escapeHtml(ex.role)}</strong>
            <span>${escapeHtml(ex.period)}</span>
          </div>
          <div class="setup-org">${escapeHtml(ex.org)}</div>
          <p class="setup-desc">${escapeHtml(ex.summary)}</p>
          <div class="spec-pills">
            ${ex.tags.map((t) => `<span class="spec-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    // Capabilities list
    const capList = document.getElementById("capabilities-list");
    capList.innerHTML = CFG.capabilities
      .map(
        (cap) => `
        <article class="sub-card setup-item">
          <div class="setup-item-head">
            <strong>${escapeHtml(cap.title)}</strong>
          </div>
          <p class="setup-desc">${escapeHtml(cap.detail)}</p>
          <div class="spec-pills">
            ${cap.tags.map((t) => `<span class="spec-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    // FAQ accordion
    const faqList = document.getElementById("faq-list");
    faqList.innerHTML = CFG.faq
      .map(
        (item, idx) => `
        <div class="faq-item">
          <button class="faq-question" type="button" aria-expanded="false" aria-controls="faq-ans-${idx}">
            <span>${escapeHtml(item.q)}</span>
            <svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="faq-answer" id="faq-ans-${idx}">
            <p>${escapeHtml(item.a)}</p>
          </div>
        </div>`
      )
      .join("");
  }

  function renderProjects(list) {
    const grid = document.getElementById("projects-grid");
    grid.innerHTML = list
      .map(
        (p) => `
        <article class="sub-card project-card">
          <div class="project-head">
            <h3>${escapeHtml(p.name)}</h3>
            <span class="project-pill ${escapeHtml(p.status || "active")}">${escapeHtml(p.status || "active")}</span>
          </div>
          <p class="project-desc">${escapeHtml(p.description)}</p>
          <div class="project-foot">
            <span class="project-meta">${escapeHtml(p.language || "Code")}${typeof p.stars === "number" ? ` · ★ ${p.stars}` : ""}</span>
            <a class="cta-btn cta-btn-sm" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">View ↗</a>
          </div>
        </article>`
      )
      .join("");
  }

  // ---------------------------------------------------------------------------
  // 2. Typewriter Bio, Scroll Reveal, Card Pointer Glow & Count-Up Stats
  // ---------------------------------------------------------------------------
  function initTypewriter() {
    const el = document.getElementById("profile-bio");
    const text = CFG.profile.bioTypewriter;
    if (!el || !text) return;

    if (REDUCED_MOTION) {
      el.textContent = text;
      return;
    }

    el.innerHTML = `<span class="typed-text"></span><span class="typing-cursor" aria-hidden="true"></span>`;
    const target = el.querySelector(".typed-text");
    const cursor = el.querySelector(".typing-cursor");
    let i = 0;

    function tick() {
      if (i < text.length) {
        target.textContent += text.charAt(i++);
        setTimeout(tick, 24 + Math.random() * 34);
      } else {
        setTimeout(() => cursor?.remove(), 1200);
      }
    }
    setTimeout(tick, 250);
  }

  function initScrollReveal() {
    const nodes = document.querySelectorAll(".animate-fade-in, .animate-slide-up, .animate-slide-left, .animate-slide-right");
    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("in-view"));
      animateLangBars();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            if (entry.target.id === "about") animateLangBars();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    nodes.forEach((n) => observer.observe(n));
  }

  function animateLangBars() {
    document.querySelectorAll(".lang-fill").forEach((bar) => {
      const pct = bar.getAttribute("data-percent") || "0";
      bar.style.width = `${pct}%`;
    });
  }

  function initCardGlow() {
    if (REDUCED_MOTION) return;
    document.querySelectorAll(".glass-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function animateCounter(el, target) {
    if (!el) return;
    const end = Number(target) || 0;
    if (REDUCED_MOTION) {
      el.textContent = String(end);
      return;
    }
    const start = Number(el.textContent) || 0;
    const duration = 1100;
    const startTime = performance.now();

    function frame(now) {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - p) * (1 - p);
      el.textContent = String(Math.round(start + (end - start) * eased));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------------------
  // 3. Ambient Floating Ember Particle Canvas (Adaptive Performance)
  // ---------------------------------------------------------------------------
  function initParticles() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas || REDUCED_MOTION) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cores = navigator.hardwareConcurrency || 4;
    const count = window.innerWidth < 768 ? 22 : cores <= 4 ? 38 : 64;
    let width = 0;
    let height = 0;
    let rafId = null;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.35,
      alpha: 0.08 + Math.random() * 0.24,
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.shadowColor = "rgba(176, 102, 255, 0.7)";
        ctx.shadowBlur = 9;
        ctx.fillStyle = `rgba(176, 102, 255, ${Math.min(0.65, p.alpha * 1.45)})`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(draw);
    }

    draw();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Local Player + Web Audio API Real-Time Bar Equalizer
  // ---------------------------------------------------------------------------
  function initLocalPlayer() {
    const btn = document.getElementById("player-toggle");
    const label = document.getElementById("player-btn-label");
    const icon = document.getElementById("player-icon");
    const badge = document.getElementById("visualizer-badge");
    const canvas = document.getElementById("visualizer");
    const ctx = canvas?.getContext("2d");
    if (!btn || !canvas || !ctx) return;

    let audioCtx = null;
    let analyser = null;
    let masterGain = null;
    let synthInterval = null;
    let isPlaying = false;
    let rafId = null;
    let dataArray = null;

    // Warm Lo-Fi chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
    const CHORDS = [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 261.63],
      [130.81, 164.81, 196.0, 246.94],
    ];
    let chordIndex = 0;

    function drawIdleBars() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const bars = 28;
      const gap = 4;
      const barW = (w - gap * (bars + 1)) / bars;
      for (let i = 0; i < bars; i++) {
        const bh = 8 + Math.sin(i * 0.55) * 4 + 4;
        const x = gap + i * (barW + gap);
        ctx.fillStyle = "rgba(176, 102, 255, 0.3)";
        ctx.beginPath();
        ctx.roundRect(x, h - bh - 12, barW, bh, 4);
        ctx.fill();
      }
    }
    drawIdleBars();

    function playChord(freqs) {
      if (!audioCtx || !masterGain) return;
      const now = audioCtx.currentTime;
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();

        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(850 + idx * 180, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.055 / (idx * 0.35 + 1), now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.75);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 2.8);
      });
    }

    function renderVisualizer() {
      if (!isPlaying || !analyser || !dataArray) return;
      analyser.getByteFrequencyData(dataArray);

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const bars = 28;
      const gap = 4;
      const barW = (w - gap * (bars + 1)) / bars;

      const grad = ctx.createLinearGradient(0, h, 0, 14);
      grad.addColorStop(0, "#b066ff");
      grad.addColorStop(0.55, "#e040fb");
      grad.addColorStop(1, "#00e5ff");

      ctx.shadowColor = "rgba(176, 102, 255, 0.6)";
      ctx.shadowBlur = 11;

      for (let i = 0; i < bars; i++) {
        const val = dataArray[i * 2] || 0;
        const bh = Math.max(8, (val / 255) * (h - 28));
        const x = gap + i * (barW + gap);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, h - bh - 12, barW, bh, 4);
        ctx.fill();
      }
      rafId = requestAnimationFrame(renderVisualizer);
    }

    function startPlayer() {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;

      if (!audioCtx) {
        audioCtx = new AudioContextCtor();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.82;
        dataArray = new Uint8Array(analyser.frequencyBinCount);

        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.7;
        masterGain.connect(analyser);
        analyser.connect(audioCtx.destination);
      }

      if (audioCtx.state === "suspended") audioCtx.resume();
      isPlaying = true;
      btn.setAttribute("aria-pressed", "true");
      label.textContent = "Pause";
      icon.innerHTML = `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`;
      badge.textContent = "LIVE";
      badge.classList.add("playing");

      playChord(CHORDS[chordIndex % CHORDS.length]);
      chordIndex++;
      synthInterval = setInterval(() => {
        if (!isPlaying) return;
        playChord(CHORDS[chordIndex % CHORDS.length]);
        chordIndex++;
      }, 2600);

      renderVisualizer();
    }

    function stopPlayer() {
      isPlaying = false;
      clearInterval(synthInterval);
      synthInterval = null;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (audioCtx && audioCtx.state === "running") audioCtx.suspend();
      btn.setAttribute("aria-pressed", "false");
      label.textContent = "Play";
      icon.innerHTML = `<polygon points="6 4 20 12 6 20 6 4" />`;
      badge.textContent = "IDLE";
      badge.classList.remove("playing");
      drawIdleBars();
    }

    btn.addEventListener("click", () => (isPlaying ? stopPlayer() : startPlayer()));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && isPlaying) stopPlayer();
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Live Data: Cloudflare Worker Primary -> Public GitHub & Lanyard Fallback
  // ---------------------------------------------------------------------------
  async function fetchJson(url) {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function loadGitHubData() {
    const user = CFG.githubUsername;
    const worker = CFG.workerUrl ? CFG.workerUrl.replace(/\/+$/, "") : "";
    const sourceEl = document.getElementById("activity-source");

    if (privacyMode) {
      const ghLast = document.getElementById("github-last-active");
      const ghPill = document.getElementById("github-pill");
      if (ghLast) ghLast.textContent = "Privacy Mode enabled";
      if (ghPill) ghPill.textContent = "Hidden";
      document.getElementById("feed-starred").innerHTML = `<div class="feed-placeholder">Hidden in Privacy Mode.</div>`;
      document.getElementById("feed-commits").innerHTML = `<div class="feed-placeholder">Hidden in Privacy Mode.</div>`;
      return;
    }

    try {
      let data;
      if (worker) {
        data = await fetchJson(`${worker}/github`);
        sourceEl.textContent = "Powered by Cloudflare Worker · Cached at edge";
      } else {
        // Direct public GitHub API fallback (zero setup required!)
        const [profile, repos, starred, events] = await Promise.all([
          fetchJson(`https://api.github.com/users/${user}`),
          fetchJson(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`),
          fetchJson(`https://api.github.com/users/${user}/starred?per_page=8`),
          fetchJson(`https://api.github.com/users/${user}/events/public?per_page=30`),
        ]);

        const recentCommits = [];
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

        data = {
          summary: {
            repos: profile.public_repos ?? repos.length,
            events: recentCommits.length || events.length,
            followers: profile.followers ?? 0,
            lastActive: events[0]?.created_at || profile.updated_at,
          },
          repos: repos.map((r) => ({
            name: r.name,
            stars: r.stargazers_count,
            language: r.language,
            description: r.description,
            url: r.html_url,
          })),
          starred: starred.map((r) => ({
            name: r.full_name,
            stars: r.stargazers_count,
            language: r.language,
            description: r.description,
            url: r.html_url,
          })),
          recentCommits: recentCommits.slice(0, 10),
        };
        sourceEl.textContent = "Live via GitHub Public API (set workerUrl in config.js for Cloudflare Worker)";
      }

      // Stats count-up
      animateCounter(document.getElementById("stat-repos"), data.summary.repos);
      animateCounter(document.getElementById("stat-commits"), data.summary.events);
      animateCounter(document.getElementById("stat-followers"), data.summary.followers);

      // GitHub status tile
      const lastAct = data.summary.lastActive ? `Last push ${formatDate(data.summary.lastActive)}` : "Active on GitHub";
      const ghLastOk = document.getElementById("github-last-active");
      if (ghLastOk) ghLastOk.textContent = lastAct;

      // Enrich featured projects with live stars & languages
      if (Array.isArray(data.repos)) {
        const repoMap = new Map(data.repos.map((r) => [r.name.toLowerCase(), r]));
        const merged = CFG.featuredProjects.map((p) => {
          const live = repoMap.get(p.repo.toLowerCase());
          return live
            ? {
                ...p,
                stars: live.stars,
                language: live.language || p.language,
                description: p.description || live.description,
              }
            : p;
        });
        renderProjects(merged);
      }

      // Starred feed
      const starredEl = document.getElementById("feed-starred");
      if (data.starred && data.starred.length) {
        starredEl.innerHTML = data.starred
          .map(
            (r) => `
            <article class="sub-card feed-item">
              <div class="feed-item-head">
                <a class="feed-title" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name)}</a>
                <span class="feed-badge">★ ${r.stars ?? 0}</span>
              </div>
              <p class="feed-desc">${escapeHtml(r.description || "No description provided.")}</p>
              <div class="feed-meta">
                <span>${escapeHtml(r.language || "Repository")}</span>
              </div>
            </article>`
          )
          .join("");
      } else {
        starredEl.innerHTML = `<div class="feed-placeholder">No recently starred repositories yet.</div>`;
      }

      // Commits feed
      const commitsEl = document.getElementById("feed-commits");
      if (data.recentCommits && data.recentCommits.length) {
        commitsEl.innerHTML = data.recentCommits
          .map(
            (c) => `
            <article class="sub-card feed-item">
              <div class="feed-item-head">
                <a class="feed-title" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.message)}</a>
              </div>
              <div class="feed-meta">
                <span>${escapeHtml(c.repo)}</span>
                <span>·</span>
                <span>${escapeHtml(formatDate(c.date))}</span>
              </div>
            </article>`
          )
          .join("");
      } else {
        commitsEl.innerHTML = `<div class="feed-placeholder">No recent public push commits in the last 90 days.</div>`;
      }
    } catch (err) {
      sourceEl.textContent = "GitHub API rate-limited or offline — showing cached profile stats.";
      const ghLastErr = document.getElementById("github-last-active");
      if (ghLastErr) ghLastErr.textContent = "Offline / cached";
      const ghDot = document.getElementById("github-dot");
      const ghPill = document.getElementById("github-pill");
      if (ghDot) ghDot.className = "status-dot idle";
      if (ghPill) {
        ghPill.className = "status-pill idle";
        ghPill.textContent = "Cached";
      }
      animateCounter(document.getElementById("stat-repos"), 19);
      document.getElementById("feed-starred").innerHTML = `<div class="feed-placeholder">Starred repos load automatically when connected to GitHub or Cloudflare Worker.</div>`;
      document.getElementById("feed-commits").innerHTML = `<div class="feed-placeholder">Recent commits load automatically when connected to GitHub or Cloudflare Worker.</div>`;
    }
  }

  let spotifyTimer = null;

  function setStatusTile(prefix, { state = "idle", pillText = "Standby", detail = "" }) {
    const dot = document.getElementById(`${prefix}-dot`);
    const pill = document.getElementById(`${prefix}-pill`);
    const act = document.getElementById(`${prefix}-activity`);
    if (dot) dot.className = `status-dot ${state}`;
    if (pill) {
      pill.className = `status-pill ${state === "online" ? "online" : state === "offline" ? "offline" : "idle"}`;
      pill.textContent = pillText;
    }
    if (act && detail) act.textContent = detail;
  }

  function renderSpotifyPlaying(track) {
    const wrap = document.getElementById("spotify-content");
    if (!wrap) return;
    clearInterval(spotifyTimer);

    // Sync Spotify tile in Status card
    setStatusTile("spotify-tile", {
      state: "online",
      pillText: "Playing",
      detail: `${track.title} — ${track.artist}`,
    });

    let progress = track.progressMs || 0;
    const duration = track.durationMs || 1;

    wrap.innerHTML = `
      <div class="spotify-active">
        <div class="spotify-track-row">
          <img class="spotify-art" src="${escapeHtml(track.albumArt)}" alt="Album art" />
          <div class="spotify-track-info">
            <a class="spotify-track-title" href="${escapeHtml(track.songUrl || "#")}" target="_blank" rel="noopener noreferrer">${escapeHtml(track.title)}</a>
            <span class="spotify-track-artist">${escapeHtml(track.artist)}</span>
            <span class="spotify-track-album">${escapeHtml(track.album || "")}</span>
          </div>
        </div>
        <div class="spotify-progress-bar">
          <div class="spotify-progress-fill" id="spotify-fill"></div>
        </div>
        <div class="spotify-times">
          <span id="spotify-cur">${formatMs(progress)}</span>
          <span>${formatMs(duration)}</span>
        </div>
      </div>`;

    const fill = document.getElementById("spotify-fill");
    const cur = document.getElementById("spotify-cur");

    const updateBar = () => {
      const pct = Math.min(100, (progress / duration) * 100);
      if (fill) fill.style.width = `${pct}%`;
      if (cur) cur.textContent = formatMs(progress);
    };
    updateBar();

    spotifyTimer = setInterval(() => {
      progress = Math.min(duration, progress + 1000);
      updateBar();
    }, 1000);
  }

  function renderSpotifyLastPlayed(track) {
    const wrap = document.getElementById("spotify-content");
    if (!wrap) return;
    clearInterval(spotifyTimer);

    setStatusTile("spotify-tile", {
      state: "idle",
      pillText: "Last Played",
      detail: `${track.title} — ${track.artist}`,
    });

    const when = track.playedAt ? formatDate(track.playedAt) : "Recently";
    wrap.innerHTML = `
      <div class="spotify-active">
        <div class="spotify-track-row">
          <img class="spotify-art" src="${escapeHtml(track.albumArt)}" alt="Album art" />
          <div class="spotify-track-info">
            <span class="status-platform" style="margin-bottom:0.2rem">Last Played</span>
            <a class="spotify-track-title" href="${escapeHtml(track.songUrl || "#")}" target="_blank" rel="noopener noreferrer">${escapeHtml(track.title)}</a>
            <span class="spotify-track-artist">${escapeHtml(track.artist)}</span>
            <span class="spotify-track-album">${escapeHtml(track.album || "")}</span>
          </div>
        </div>
        <div class="spotify-times">
          <span>Played ${escapeHtml(when)}</span>
          <span>Spotify</span>
        </div>
      </div>`;
  }

  async function loadPresenceData() {
    if (privacyMode) return;
    const worker = CFG.workerUrl ? CFG.workerUrl.replace(/\/+$/, "") : "";
    const discordId = CFG.profile.discordUserId;

    // 1. Optional Worker Spotify endpoint
    if (worker) {
      try {
        const sp = await fetchJson(`${worker}/spotify`);
        if (sp && sp.isPlaying) renderSpotifyPlaying(sp);
        else if (sp && sp.isLastPlayed) renderSpotifyLastPlayed(sp);
      } catch {
        // Keep clean idle UI
      }

      // 2. Optional Worker Steam endpoint
      try {
        const st = await fetchJson(`${worker}/steam`);
        if (st && st.configured !== false) {
          if (st.game) {
            setStatusTile("steam", { state: "online", pillText: "In-Game", detail: `Playing ${st.game}` });
          } else {
            const online = st.status === "online" || st.status === "away" || st.status === "busy";
            setStatusTile("steam", {
              state: online ? "online" : "offline",
              pillText: (st.status || "offline").toUpperCase(),
              detail: online ? "Online on Steam" : "Offline",
            });
          }
        }
      } catch {
        // Keep standby state
      }

      // 3. Optional Worker PlayStation (PSN) endpoint
      try {
        const ps = await fetchJson(`${worker}/psn`);
        if (ps && ps.configured !== false) {
          setStatusTile("psn", {
            state: ps.online ? "online" : "offline",
            pillText: ps.game ? "In-Game" : ps.online ? "Online" : "Offline",
            detail: ps.game ? `Playing ${ps.game}` : ps.online ? "Online on PlayStation" : "Offline",
          });
        }
      } catch {
        // Keep standby state
      }
    }

    // 4. Discord + Spotify (+ PlayStation/Steam Rich Presence) via Worker or direct Lanyard
    const discordEndpoint = worker
      ? `${worker}/discord`
      : discordId
      ? `https://api.lanyard.rest/v1/users/${discordId}`
      : "";

    if (!discordEndpoint) return;

    try {
      const res = await fetchJson(discordEndpoint);
      const d = res?.data || res;
      if (!d) return;

      const status = d.discord_status || d.status || "offline";
      const activities = Array.isArray(d.activities) ? d.activities : [];
      const gameAct = activities.find((a) => a.type === 0);
      const customAct = activities.find((a) => a.type === 4);

      if (d.discord_user) {
        const u = d.discord_user;
        const nameEl = document.getElementById("discord-name");
        if (nameEl) nameEl.textContent = u.global_name || u.display_name || `@${u.username}`;
        if (u.avatar && u.id) {
          const box = document.getElementById("discord-avatar-box");
          if (box) {
            const ext = u.avatar.startsWith("a_") ? "gif" : "png";
            box.innerHTML = `<img src="https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${ext}?size=128" alt="${escapeHtml(u.username)}" class="status-thumb" />`;
          }
        }
      }

      const detailText = gameAct?.name
        ? `Playing ${gameAct.name}`
        : customAct?.state
        ? `@${d.discord_user?.username || CFG.profile.discordUsername} · ${customAct.state}`
        : `@${d.discord_user?.username || CFG.profile.discordUsername}`;

      setStatusTile("discord", {
        state: status,
        pillText: status.toUpperCase(),
        detail: detailText,
      });

      // Auto-sync PlayStation tile if PlayStation is linked to Discord Rich Presence
      const psnAct = activities.find(
        (a) => /playstation|ps4|ps5/i.test(a.platform || "") || /playstation/i.test(a.name || "")
      );
      if (psnAct) {
        setStatusTile("psn", {
          state: "online",
          pillText: "In-Game",
          detail: psnAct.details || psnAct.name || "Playing on PlayStation",
        });
      }

      if (d.listening_to_spotify && d.spotify) {
        const s = d.spotify;
        renderSpotifyPlaying({
          isPlaying: true,
          title: s.song,
          artist: s.artist,
          album: s.album,
          albumArt: s.album_art_url,
          songUrl: `https://open.spotify.com/track/${s.track_id}`,
          progressMs: Date.now() - s.timestamps.start,
          durationMs: s.timestamps.end - s.timestamps.start,
        });
      }
    } catch {
      // Keep graceful standby state
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Click-to-Copy, FAQ Accordion, Privacy Easter Egg & Service Worker
  // ---------------------------------------------------------------------------
  function initCopyButtons() {
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      const original = btn.textContent;
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          btn.textContent = "Copied!";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove("copied");
          }, 1500);
        } catch {
          btn.textContent = value;
        }
      });
    });
  }

  function initFAQ() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach((item) => {
      const btn = item.querySelector(".faq-question");
      const panel = item.querySelector(".faq-answer");
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        items.forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-answer").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
  }

  function initPrivacyToggle() {
    const footerText = document.getElementById("copyright-year");
    if (!footerText) return;
    footerText.addEventListener("dblclick", () => {
      privacyMode = !privacyMode;
      localStorage.setItem("portfolio_privacy", privacyMode ? "1" : "0");
      window.location.reload();
    });
  }

  function registerSW() {
    if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  // ---------------------------------------------------------------------------
  // Bootstrap
  // ---------------------------------------------------------------------------
  renderStaticSections();
  initTypewriter();
  initScrollReveal();
  initCardGlow();
  initParticles();
  initLocalPlayer();
  initCopyButtons();
  initFAQ();
  initPrivacyToggle();
  registerSW();
  loadGitHubData();
  loadPresenceData();
  setInterval(() => {
    if (!document.hidden) loadPresenceData();
  }, 30000);
})();
