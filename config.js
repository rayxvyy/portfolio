/**
 * Portfolio Configuration — Edit your personal details, links, and live API endpoints here.
 */
window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Rafay",
    handle: "rayxvyy",
    role: "IT & Customer Support Specialist",
    location: "Karachi, Pakistan · Remote",
    avatar: "./assets/avatar.png",
    resumeUrl: "./assets/Abdul_Rafay_Resume.pdf",
    bioTypewriter: "Remote IT & customer support specialist — keeping systems and people moving.",
    domain: "rayxvyy.is-a.dev",
    email: "abdulrafay437@gmail.com",
    phone: "+1 (571) 249-3010",
    phoneHref: "tel:+15712493010",
    discordUsername: "rayxvyy",
    // Optional: add your numeric Discord User ID after joining discord.gg/lanyard
    // to enable live Discord + Spotify Now Playing with zero backend secrets.
    discordUserId: "",
  },

  // Set this to your deployed Cloudflare Worker URL (e.g. "https://rayxvyy-api.your-subdomain.workers.dev")
  // While empty, the portfolio automatically falls back to GitHub's public API and Lanyard.
  workerUrl: "",

  githubUsername: "rayxvyy",

  localPlayer: {
    title: "Night Shift (Ambient)",
    artist: "Web Audio Synth · Lo-Fi",
    // Drop an MP3 at ./assets/audio.mp3 to play a custom track instead of the built-in ambient synth.
    audioFile: "./assets/audio.mp3",
  },

  about: {
    paragraphs: [
      "I'm <strong>Abdul Rafay</strong> (<strong>@rayxvyy</strong>), a remote <strong>IT support</strong> and <strong>customer support specialist</strong> based in Karachi, Pakistan. I handle the full technical day — hardware, software, networks, user accounts, and the person on the other side of the screen.",
      "Currently serving as the sole <strong>IT Manager</strong> for a 10–15 person office, I troubleshoot across <strong>Windows, macOS, Linux, iOS, and Android</strong> while keeping CRM workflows, networks, and daily operations running smoothly.",
      "Outside support desks, I build practical tools like <strong>WrtPulse</strong> (a native SwiftUI control center for OpenWrt routers over LAN &amp; Tailscale) and take on occasional web and graphic design projects."
    ],
    languages: [
      { name: "English", level: "Fluent · Remote Ready", percent: 95 },
      { name: "Urdu", level: "Native", percent: 100 },
      { name: "Cross-Platform IT", level: "Win · macOS · Linux · iOS · Android", percent: 94 },
      { name: "Help Desk & CRM", level: "Zendesk · Freshdesk · Jira · Slack", percent: 92 },
    ],
  },

  socials: [
    { name: "GitHub", url: "https://github.com/rayxvyy", icon: "github" },
    { name: "Email", url: "mailto:abdulrafay437@gmail.com", icon: "mail" },
    { name: "Resume PDF", url: "./assets/Abdul_Rafay_Resume.pdf", icon: "file", download: true },
    { name: "GitHub Pages", url: "https://rayxvyy.github.io", icon: "globe" },
    { name: "WrtPulse", url: "https://github.com/rayxvyy/WrtPulse", icon: "router" },
    { name: "Call / SMS", url: "tel:+15712493010", icon: "phone" },
  ],

  skills: [
    { name: "Windows", category: "OS", icon: "monitor" },
    { name: "macOS", category: "OS", icon: "laptop" },
    { name: "Linux", category: "OS", icon: "terminal" },
    { name: "iOS & Android", category: "Mobile", icon: "smartphone" },
    { name: "Zendesk", category: "Support", icon: "headset" },
    { name: "Freshdesk", category: "Support", icon: "ticket" },
    { name: "Jira", category: "Ops", icon: "layers" },
    { name: "Slack", category: "Comms", icon: "message" },
    { name: "Microsoft 365", category: "Cloud", icon: "cloud" },
    { name: "OpenWrt", category: "Network", icon: "router" },
    { name: "Tailscale", category: "VPN", icon: "shield" },
    { name: "SwiftUI", category: "Dev", icon: "code" },
    { name: "Python", category: "Scripting", icon: "braces" },
    { name: "HTML / CSS / JS", category: "Web", icon: "globe" },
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
      description: "Dark glassmorphic bento portfolio built with vanilla HTML, CSS, and JavaScript — hosted on Cloudflare Pages with a Cloudflare Worker API.",
      language: "JavaScript",
      url: "https://github.com/rayxvyy/portfolio",
    },
    {
      repo: "rayxvyy.github.io",
      name: "Control Desk v1",
      status: "archive",
      description: "Editorial technical-operations portfolio built in near-black ink, warm paper, and safety orange with zero dependencies.",
      language: "CSS",
      url: "https://github.com/rayxvyy/rayxvyy.github.io",
    },
    {
      repo: "rayxvyy",
      name: "Expressive Profile",
      status: "active",
      description: "Dynamic light/dark SVG GitHub profile README showcasing activity, streak, and stack for @rayxvyy.",
      language: "SVG",
      url: "https://github.com/rayxvyy/rayxvyy",
    },
  ],

  experience: [
    {
      role: "IT Manager",
      org: "Private Company · Karachi",
      period: "Oct 2024 — Present",
      summary: "Sole technology support for a 10–15 person office: OS troubleshooting, networks, accounts, CRM support, and daily ops.",
      tags: ["HELP DESK", "NETWORKS", "CRM", "ACCOUNTS"],
    },
    {
      role: "Owner",
      org: "Mobile Phone Shop · Karachi",
      period: "Aug 2022 — Jul 2024",
      summary: "Ran a self-employed retail business balancing sales, customer service, inventory, cash handling, and device advice.",
      tags: ["RETAIL", "DEVICE SUPPORT", "INVENTORY"],
    },
    {
      role: "Accountant",
      org: "Al Gafoor Builders · Karachi",
      period: "Jul 2020 — Jun 2022",
      summary: "Maintained revenue and expense records, tracked cash flow, and prepared monthly salary and expense reports.",
      tags: ["BOOKKEEPING", "REPORTING", "ACCURACY"],
    },
  ],

  capabilities: [
    {
      title: "Technical Support",
      detail: "Hardware, software, networks, accounts, and everyday troubleshooting across five major device ecosystems.",
      tags: ["WIN", "MACOS", "LINUX", "IOS", "ANDROID"],
    },
    {
      title: "Customer Support",
      detail: "Clear communication across chat, tickets, and email — keeping people informed from diagnosis to resolution.",
      tags: ["ZENDESK", "FRESHDESK", "JIRA", "SLACK"],
    },
    {
      title: "Operations & CRM",
      detail: "Accurate records, office systems, user onboarding, inventory tracking, and fast software deployment.",
      tags: ["M365", "CRM", "DOCUMENTATION"],
    },
    {
      title: "Creative & Web",
      detail: "Responsive website builds, technical writing, and clean logo/graphic design for independent businesses.",
      tags: ["WEB", "WRITING", "DESIGN"],
    },
  ],

  faq: [
    {
      q: "Are you available for remote full-time or part-time work?",
      a: "Yes! I am open to remote IT support, help desk, and customer support roles (full-time or part-time) across time zones.",
    },
    {
      q: "What platforms and tools do you work with daily?",
      a: "I support Windows, macOS, Linux, iOS, and Android, and work regularly with Zendesk, Freshdesk, Jira, Slack, Microsoft 365, OpenWrt, and Tailscale.",
    },
    {
      q: "How do you approach troubleshooting an issue?",
      a: "I follow a calm, structured model: Diagnose → Resolve → Document. That keeps users informed and prevents repeat incidents.",
    },
    {
      q: "How is this portfolio built and hosted?",
      a: "100% vanilla HTML, CSS, and JavaScript with zero frontend frameworks, hosted free on Cloudflare Pages with a Cloudflare Worker backend and an is-a.dev domain.",
    },
    {
      q: "Can I see your resume or get in touch directly?",
      a: "You can download my PDF resume directly from the Profile or Connect cards, or click the Email button below to copy abdulrafay437@gmail.com.",
    },
    {
      q: "What is Privacy Mode?",
      a: "Just like piotrunius.dev, double-clicking the footer copyright text toggles local Privacy Mode, hiding live external status details on demand.",
    },
  ],
};
