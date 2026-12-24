/**
 * Portfolio Configuration — Personal details, live presence, tech stack, PC build, and projects.
 */
window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Rafay",
    handle: "rayxvyy",
    role: "Full-Stack Developer & Website Builder",
    location: "Karachi, Pakistan · Remote",
    avatar: "./assets/avatar.png",
    resumeUrl: "./assets/Abdul_Rafay_Resume.pdf",
    bioTypewriter: "Full-Stack Developer, Website Builder & IT Specialist — crafting fast websites, apps, and reliable systems.",
    domain: "rayxvyy.is-a.dev",
    email: "abdulrafay437@gmail.com",
    phone: "+1 (571) 249-3010",
    phoneHref: "tel:+15712493010",
    discordUsername: "bratva8",
    // Live Discord, Spotify Now Playing, and PlayStation Rich Presence via Lanyard
    discordUserId: "696012699594784788",
    steamUsername: "Breaking Bhund",
    steamId: "",
    psnUsername: "H__BRATVA",
    spotifyUsername: "rayxvy",
  },

  // Optional: Cloudflare Worker URL for live Steam, PlayStation, Spotify, Discord & cached GitHub API.
  workerUrl: "https://rayxvyy-portfolio-api.rayxvyy.workers.dev",

  githubUsername: "rayxvyy",

  localPlayer: {
    title: "Night Shift (Ambient)",
    artist: "Web Audio Synth · Lo-Fi",
    audioFile: "./assets/audio.mp3",
  },

  about: {
    paragraphs: [
      "I'm <strong>Abdul Rafay</strong> (<strong>@rayxvyy</strong>), a <strong>Full-Stack Developer</strong>, <strong>Website Builder</strong>, and <strong>IT Specialist</strong> based in Karachi, Pakistan. I design and ship fast, responsive websites, full-stack web apps, and practical developer tools.",
      "On the web side, I build everything from custom-coded <strong>HTML, CSS, JavaScript, TypeScript, and Python</strong> applications to conversion-ready <strong>Elementor</strong> sites and clean <strong>Figma</strong> interfaces — focusing on speed, sharp UI, and maintainability.",
      "Beyond the browser, I build native apps like <strong>WrtPulse</strong> (SwiftUI control center for OpenWrt routers), daily-drive a <strong>Tri-Boot workstation</strong> (Windows 11, Kali Linux &amp; macOS Tahoe Hackintosh), and manage <strong>MikroTik</strong>, <strong>Azure</strong>, and CRM infrastructure."
    ],
    focus: [
      { name: "Full-Stack Development", level: "Python · TypeScript · JS · APIs", percent: 94 },
      { name: "Website Building & UI", level: "HTML · CSS · Elementor · Figma", percent: 96 },
      { name: "Native & Systems Dev", level: "Swift · Kotlin · C++ · Linux/Bash", percent: 88 },
      { name: "IT, Cloud & Networking", level: "MikroTik · Azure · Zendesk · Jira", percent: 95 },
    ],
  },

  socials: [
    { name: "GitHub", url: "https://github.com/rayxvyy", icon: "github", color: "#ffffff" },
    { name: "Email", url: "mailto:abdulrafay437@gmail.com", icon: "mail", color: "#b066ff" },
    { name: "Resume PDF", url: "./assets/Abdul_Rafay_Resume.pdf", icon: "file", download: true, color: "#00e5ff" },
    { name: "WrtPulse", url: "https://github.com/rayxvyy/WrtPulse", icon: "router", color: "#e040fb" },
    { name: "Archive v1", url: "https://rayxvyy.github.io", icon: "globe", color: "#38bdf8" },
    { name: "Call / SMS", url: "tel:+15712493010", icon: "phone", color: "#c084fc" },
  ],

  techStack: [
    {
      group: "LANGUAGES",
      items: [
        { name: "Python", icon: "python" },
        { name: "TypeScript", icon: "typescript" },
        { name: "HTML", icon: "html" },
        { name: "CSS", icon: "css" },
        { name: "JavaScript", icon: "javascript" },
        { name: "C++", icon: "cpp" },
        { name: "Swift", icon: "swift" },
        { name: "Kotlin", icon: "kotlin" },
      ],
    },
    {
      group: "TOOLS",
      items: [
        { name: "GitHub", icon: "github" },
        { name: "Git", icon: "git" },
        { name: "Zed", icon: "zed" },
        { name: "Ruff", icon: "ruff" },
        { name: "Jira", icon: "jira" },
        { name: "CRM", icon: "crm" },
        { name: "Zendesk", icon: "zendesk" },
        { name: "Figma", icon: "figma" },
      ],
    },
    {
      group: "PLATFORMS",
      items: [
        { name: "MikroTik", icon: "mikrotik" },
        { name: "Bash", icon: "bash" },
        { name: "Elementor", icon: "elementor" },
        { name: "Azure", icon: "azure" },
        { name: "Linux", icon: "linux" },
      ],
    },
  ],

  pcBuild: [
    {
      part: "CPU",
      name: "AMD Ryzen 5 5600X",
      detail: "6-Core / 12-Thread desktop processor powering builds, VMs, and gaming.",
      tags: ["6C / 12T", "4.6 GHZ", "AM4"],
    },
    {
      part: "GPU",
      name: "AMD Radeon RX 9800",
      detail: "High-performance Radeon graphics card for gaming, UI design, and multi-OS acceleration.",
      tags: ["RADEON", "GAMING", "MULTI-OS"],
    },
    {
      part: "Motherboard",
      name: "ASUS ROG Strix B550-F Gaming WiFi II",
      detail: "Feature-packed AM4 board with WiFi 6E, 2.5G LAN, and PCIe 4.0 support.",
      tags: ["B550", "WIFI 6E", "2.5G LAN"],
    },
    {
      part: "Primary Storage",
      name: "WD_BLACK SN850 1TB",
      detail: "PCIe Gen4 NVMe SSD for fast OS boots, dev environments, and active projects.",
      tags: ["1TB", "NVME GEN4", "OS DRIVE"],
    },
    {
      part: "Secondary Storage",
      name: "Seagate 2TB HDD",
      detail: "High-capacity mass storage for game libraries, backups, ISOs, and media archives.",
      tags: ["2TB", "HDD", "ARCHIVE"],
    },
  ],

  triBoot: [
    {
      os: "Windows 11",
      role: "Primary · Gaming & Daily",
      detail: "Main daily driver for Steam gaming, Adobe/Figma workflows, and Microsoft 365.",
      tags: ["WIN 11", "GAMING", "DAILY"],
    },
    {
      os: "Kali Linux",
      role: "Security, Networking & Dev",
      detail: "Linux environment for Bash scripting, MikroTik/OpenWrt networking, and security tooling.",
      tags: ["KALI", "LINUX", "BASH"],
    },
    {
      os: "macOS Tahoe (Hackintosh)",
      role: "Apple Dev & SwiftUI",
      detail: "Custom OpenCore Hackintosh build used for Xcode, SwiftUI (WrtPulse), and macOS testing.",
      tags: ["MACOS TAHOE", "HACKINTOSH", "SWIFTUI"],
    },
  ],

  featuredProjects: [
    {
      repo: "WrtPulse",
      name: "WrtPulse",
      status: "active",
      description: "Native SwiftUI Control Center for OpenWrt 25.12 routers over LAN & Tailscale with live telemetry and device management.",
      language: "Swift",
      url: "https://github.com/rayxvyy/WrtPulse",
    },
    {
      repo: "portfolio",
      name: "rayxvyy.is-a.dev",
      status: "current",
      description: "Neon glassmorphic bento portfolio built from scratch with vanilla HTML, CSS, and JavaScript with live GitHub feeds and a Web Audio visualizer.",
      language: "JavaScript",
      url: "https://github.com/rayxvyy/portfolio",
    },
    {
      repo: "rayxvyy.github.io",
      name: "Portfolio v1",
      status: "archive",
      description: "Minimal editorial portfolio built in pure HTML and CSS with zero external dependencies.",
      language: "CSS",
      url: "https://github.com/rayxvyy/rayxvyy.github.io",
    },
    {
      repo: "rayxvyy",
      name: "GitHub Profile",
      status: "active",
      description: "Dynamic light/dark SVG GitHub profile README showcasing activity, streak, and stack for @rayxvyy.",
      language: "SVG",
      url: "https://github.com/rayxvyy/rayxvyy",
    },
  ],

  experience: [
    {
      role: "Full-Stack Developer & Website Builder",
      org: "Freelance · Remote",
      period: "2023 — Present",
      summary: "Designing and building custom full-stack web apps, Elementor business sites, Figma-to-code frontends, and native utility apps.",
      tags: ["FULL-STACK", "WEBSITES", "ELEMENTOR", "FIGMA"],
    },
    {
      role: "IT Manager",
      org: "Private Company · Karachi",
      period: "Oct 2024 — Present",
      summary: "Sole technology lead for a 10–15 person office: Linux/Windows/macOS systems, MikroTik networks, Azure/accounts, CRM, and daily ops.",
      tags: ["MIKROTIK", "AZURE", "CRM", "LINUX"],
    },
    {
      role: "Owner",
      org: "Mobile Phone Shop · Karachi",
      period: "Aug 2022 — Jul 2024",
      summary: "Ran an independent retail business handling client advisory, sales, inventory systems, and device troubleshooting.",
      tags: ["RETAIL", "OPERATIONS", "CLIENT SUPPORT"],
    },
  ],

  capabilities: [
    {
      title: "Full-Stack Web Development",
      detail: "End-to-end web applications, REST APIs, and responsive frontends written in TypeScript, JavaScript, Python, HTML, and CSS.",
      tags: ["PYTHON", "TYPESCRIPT", "JS", "APIS"],
    },
    {
      title: "Website Building & UI Design",
      detail: "Fast, modern business sites, landing pages, and portfolios built with custom code, Elementor, and Figma prototypes.",
      tags: ["ELEMENTOR", "FIGMA", "HTML/CSS", "SEO"],
    },
    {
      title: "Native & Systems Engineering",
      detail: "Native Apple/Android apps in Swift and Kotlin, C++ utilities, and automated Linux/Bash workflows.",
      tags: ["SWIFT", "KOTLIN", "C++", "BASH"],
    },
    {
      title: "Cloud, Networks & IT Operations",
      detail: "MikroTik & OpenWrt routing, Azure administration, and structured ticket/CRM workflows in Jira and Zendesk.",
      tags: ["MIKROTIK", "AZURE", "ZENDESK", "JIRA"],
    },
  ],

  faq: [
    {
      q: "Are you available for full-stack, website building, or remote IT roles?",
      a: "Yes! I'm open to freelance website builds, full-stack development projects, and remote full-time or part-time IT/support roles across time zones.",
    },
    {
      q: "What languages, tools, and platforms do you work with?",
      a: "I build with Python, TypeScript, JavaScript, HTML, CSS, C++, Swift, and Kotlin, using Git, GitHub, Zed, Ruff, Figma, Jira, Zendesk, CRM, MikroTik, Bash, Elementor, Azure, and Linux.",
    },
    {
      q: "What OS and hardware do you run?",
      a: "I daily-drive a Tri-Boot workstation running Windows 11, Kali Linux, and macOS Tahoe (Hackintosh) on an AMD Ryzen 5 5600X, Radeon RX 9800, ASUS ROG Strix B550-F Gaming WiFi II, WD_BLACK SN850 1TB NVMe, and 2TB Seagate HDD.",
    },
    {
      q: "Can you build a complete website from scratch or with Elementor?",
      a: "Both. I build custom-coded responsive sites (HTML/CSS/JS/TypeScript) when maximum speed and control matter, and clean Elementor builds when clients want easy visual editing.",
    },
    {
      q: "Can I see your resume or get in touch directly?",
      a: "You can download my PDF resume directly from the Profile or Connect cards, or copy abdulrafay437@gmail.com in the Get in Touch section.",
    },
    {
      q: "What is Privacy Mode?",
      a: "Double-clicking the footer copyright text toggles local Privacy Mode, hiding live external status details on demand.",
    },
  ],
};
