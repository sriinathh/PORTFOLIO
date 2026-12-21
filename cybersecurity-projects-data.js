/**
 * Runtime Cybersecurity & Ethical Hacking Projects Data (15 Projects)
 * -------------------------------------------------------------------
 * Loaded directly by index.html (mirrors `src/data/cybersecurityProjects.ts`).
 * Projects 01-12 have verified GitHub repositories; LogSentry, CloudFence,
 * and APIShield are planned/in-development concepts with no invented URLs.
 */
window.CYBERSECURITY_DATA = {
  projects: [
    {
      id: "vulnexa",
      number: "01",
      name: "VULNEXA",
      subtitle: "Python Dependency Intelligence & Vulnerability Manager",
      github: "https://github.com/sriinathh/VULNEXA",
      status: "Completed",
      category: "Vulnerability Assessment",
      focusAreas: ["Vulnerability Assessment", "Kali Linux", "Security Automation"],
      filters: ["Kali Linux", "Security Automation"],
      featured: true,
      iconTheme: "blue",
      iconKey: "shield-bug",
      iconUrl: "https://api.iconify.design/solar/shield-warning-bold-duotone.svg?color=%23ffffff",
      description:
        "Go-based dependency vulnerability scanner and remediation engine supporting pyproject.toml, poetry.lock, uv.lock, and requirements files with OSV.dev advisories, CVSS v3.0/v3.1 scoring, offline caching, and HTML/JSON/CSV/TXT reports.",
      technologies: ["Go", "OSV.dev", "CVSS v3.1", "PyPI API", "Kali Linux", "TUI"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/vulnexa_nx46lr.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/vulnexa_nx46lr.png"
      ],
      updatedAt: "2026-12-20"
    },
    {
      id: "phishguard-ai",
      number: "02",
      name: "PhishGuard-AI",
      subtitle: "AI Anti-Phishing Simulation & Awareness Platform",
      github: "https://github.com/sriinathh/PhishGuard-AI",
      status: "Completed",
      category: "AI Security",
      focusAreas: ["AI Security", "Security Automation", "CTF / Labs"],
      filters: ["AI Security", "Web Security", "Security Automation"],
      featured: true,
      iconTheme: "purple",
      iconKey: "mail-shield",
      iconUrl: "https://api.iconify.design/solar/shield-user-bold-duotone.svg?color=%23ffffff",
      description:
        "Authorized phishing awareness training workspace built with React 18, TypeScript, and Django 5.2. Generates labeled fictional training simulations via Groq, Mistral, OpenRouter, or offline fallback with BLEU/ROUGE quality scoring and trainer review.",
      technologies: ["React 18", "TypeScript", "Django 5.2", "Python", "DRF", "Recharts"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/80ae3693-17dc-4eb8-bbff-4a630403e2ed_tstud5.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/80ae3693-17dc-4eb8-bbff-4a630403e2ed_tstud5.png"
      ],
      updatedAt: "2026-12-20"
    },
    {
      id: "sentrix",
      number: "03",
      name: "SENTRIX",
      subtitle: "Security & Network Tracking Intelligence (v4.0)",
      github: "https://github.com/sriinathh/SENTRIX",
      status: "Completed",
      category: "Penetration Testing",
      focusAreas: ["Penetration Testing", "Kali Linux", "Network Security", "Vulnerability Assessment"],
      filters: ["Kali Linux", "Penetration Testing", "Network Security"],
      iconTheme: "red",
      iconKey: "radar",
      iconUrl: "https://api.iconify.design/solar/target-bold-duotone.svg?color=%23ffffff",
      description:
        "Modular Python CLI toolkit for authorized reconnaissance, OSINT metadata gathering, IP/phone intelligence, DNS/WHOIS/TLS/HTTP header inspection, and structured reporting across Windows 11, Kali Linux, and Ubuntu.",
      technologies: ["Python", "OSINT", "DNS / WHOIS", "TLS / HTTP", "Kali Linux", "Shell"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/sentrix_ejyp1g.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/sentrix_ejyp1g.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "netscope-netanalyzer",
      number: "04",
      name: "NetScope-netanalyzer",
      subtitle: "Network Traffic Intelligence & PCAP Analysis Platform",
      github: "https://github.com/sriinathh/NetScope-netanalyer",
      status: "Completed",
      category: "Network Security",
      focusAreas: ["Network Security", "Kali Linux", "Vulnerability Assessment", "Security Automation"],
      filters: ["Network Security", "Kali Linux", "Security Automation"],
      iconTheme: "cyan",
      iconKey: "network",
      iconUrl: "https://api.iconify.design/solar/radar-2-bold-duotone.svg?color=%23ffffff",
      description:
        "Offline PCAP intelligence and deep protocol dissection suite (25+ labels) with explainable rule-based detection, 13 Matplotlib charts, Rich CLI, multi-format reports, and an 11-page FastAPI + React/TypeScript dashboard.",
      technologies: ["Python", "FastAPI", "React 18", "TypeScript", "PCAP", "Tailwind CSS", "C++"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763639/netscope1_cfzvs5.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763639/netscope1_cfzvs5.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "protectra",
      number: "05",
      name: "PROTECTRA",
      subtitle: "Personal Protection & Security Risk Assessment",
      github: "https://github.com/sriinathh/PROTECTRA",
      status: "Completed",
      category: "Web Security",
      focusAreas: ["Vulnerability Assessment", "CTF / Labs"],
      filters: ["Web Security", "Security Automation"],
      iconTheme: "emerald",
      iconKey: "check-shield",
      iconUrl: "https://api.iconify.design/solar/shield-check-bold-duotone.svg?color=%23ffffff",
      description:
        "Private-first browser self-assessment spanning 12 security domains with search, priority filtering, localStorage persistence, Chart.js visualizations, and JSON report export, powered by Qwik City, YAML validation, and Docker/NGINX.",
      technologies: ["Qwik City", "TypeScript", "Tailwind CSS", "Chart.js", "Python", "Docker", "NGINX"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/protectra_xpxbtl.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/protectra_xpxbtl.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "portvanta",
      number: "06",
      name: "PORTVANTA",
      subtitle: "Asynchronous Network Port Intelligence (v2.0)",
      github: "https://github.com/sriinathh/PORTVANTA",
      status: "Completed",
      category: "Network Security",
      focusAreas: ["Network Security", "Penetration Testing", "Kali Linux", "Vulnerability Assessment"],
      filters: ["Network Security", "Penetration Testing", "Kali Linux"],
      iconTheme: "indigo",
      iconKey: "ports",
      iconUrl: "https://api.iconify.design/solar/server-path-bold-duotone.svg?color=%23ffffff",
      description:
        "High-concurrency asynchronous TCP connect scanner engineered in C++20 and Boost.Asio for authorized recon, observed vs. inferred service fingerprinting, bounded banner collection, latency telemetry, and IPv4/IPv6 reporting.",
      technologies: ["C++20", "Boost.Asio", "CMake", "TCP/IP", "IPv4 / IPv6", "HTML Reports"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/portvanta_dubprq.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/portvanta_dubprq.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "noctryx",
      number: "07",
      name: "NOCTRYX",
      subtitle: "Multi-Format Steganography & Encryption Engine",
      github: "https://github.com/sriinathh/NOCTRYX",
      status: "Completed",
      category: "Security Automation",
      focusAreas: ["Security Automation", "CTF / Labs", "Kali Linux"],
      filters: ["Security Automation", "Kali Linux"],
      iconTheme: "violet",
      iconKey: "layers-lock",
      iconUrl: "https://api.iconify.design/solar/lock-password-bold-duotone.svg?color=%23ffffff",
      description:
        "Go steganography and encryption engine compressing payloads inside Argon2id + ChaCha20-Poly1305 / AES-256-GCM envelopes across images, audio, PDFs, QR codes, and UTF-8 text via Cobra CLI and Bubble Tea TUI.",
      technologies: ["Go", "Argon2id", "ChaCha20-Poly1305", "AES-256-GCM", "Cobra CLI", "Bubble Tea"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/noctryx_yoqglf.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763637/noctryx_yoqglf.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "headerguard",
      number: "08",
      name: "HeaderGuard",
      subtitle: "HTTP Security Headers & TLS Posture Analyzer",
      github: "https://github.com/sriinathh/HeaderGuard",
      status: "Completed",
      category: "Web Security",
      focusAreas: ["Vulnerability Assessment", "Security Automation"],
      filters: ["Web Security", "Security Automation"],
      iconTheme: "sky",
      iconKey: "globe-lock",
      iconUrl: "https://api.iconify.design/solar/global-bold-duotone.svg?color=%23ffffff",
      description:
        "Defensive web security analyzer evaluating 12 HTTP security headers, deep CSP directives, context-aware HSTS, TLS certificates, cookie flags, and HTTPS redirects with SSRF-hardened scanning, SQLite history, and CI/CD CLI output.",
      technologies: ["Python", "Rich TUI", "CSP / HSTS", "TLS Audit", "SQLite", "CI/CD CLI"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763638/headerguard_uoxsz5.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763638/headerguard_uoxsz5.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "hashscope",
      number: "09",
      name: "HashScope",
      subtitle: "Advanced Hash Intelligence & Analysis Toolkit",
      github: "https://github.com/sriinathh/HashScope",
      status: "Completed",
      category: "Vulnerability Assessment",
      focusAreas: ["Vulnerability Assessment", "Kali Linux", "CTF / Labs"],
      filters: ["Kali Linux", "Security Automation"],
      iconTheme: "teal",
      iconKey: "hash",
      iconUrl: "https://api.iconify.design/solar/hashtag-square-bold-duotone.svg?color=%23ffffff",
      description:
        "Local CLI toolkit for ranking hash formats, computing streaming file digests (MD5, SHA-1/256/384/512, SHA3-256), estimating Shannon entropy, running batch checks, verifying integrity, and exporting structured reports.",
      technologies: ["Python", "SHA-256 / SHA-3", "Entropy", "SQLite", "pytest", "uv"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763639/hashscope_crjxxl.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763639/hashscope_crjxxl.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "vaultx",
      number: "10",
      name: "VAULTX",
      subtitle: "Authenticated Encrypted CLI Password Manager",
      github: "https://github.com/sriinathh/VAULTX",
      status: "Completed",
      category: "Security Automation",
      focusAreas: ["Security Automation", "CTF / Labs", "Kali Linux"],
      filters: ["Security Automation", "Kali Linux"],
      iconTheme: "amber",
      iconKey: "vault",
      iconUrl: "https://api.iconify.design/solar/safe-square-bold-duotone.svg?color=%23ffffff",
      description:
        "Local-first Python password manager and secure notes vault protected by Argon2id key derivation and AES-256-GCM authenticated encryption, featuring password history, local strength auditing, encrypted backups, and a Rich dashboard.",
      technologies: ["Python", "Typer / Rich", "Argon2id", "AES-256-GCM", "cryptography", "pytest"],
      screenshots: [],
      updatedAt: "2026-12-19"
    },
    {
      id: "tracenet-sherlock",
      number: "11",
      name: "TraceNet-Sherlock",
      subtitle: "OSINT Terminal UI & Username Recon Toolkit",
      github: "https://github.com/sriinathh/TraceNet-Sherlock",
      status: "Completed",
      category: "Penetration Testing",
      focusAreas: ["Penetration Testing", "Kali Linux", "CTF / Labs", "Network Security"],
      filters: ["Penetration Testing", "Kali Linux", "Network Security"],
      iconTheme: "slate",
      iconKey: "search-user",
      iconUrl: "https://api.iconify.design/solar/user-id-bold-duotone.svg?color=%23ffffff",
      description:
        "Reconnaissance CLI built on the open-source Sherlock engine to inspect 480+ platforms with email-to-username auto-pivot, smart variants, auto-categorization, Rich progress heatmaps, local history, and multi-format reports.",
      technologies: ["Python", "Sherlock", "Rich TUI", "OSINT", "Docker", "PowerShell"],
      thumbnail:
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763639/sherlok-tracenet_pbonje.png",
      screenshots: [
        "https://res.cloudinary.com/dfeyi8eom/image/upload/v1797763639/sherlok-tracenet_pbonje.png"
      ],
      updatedAt: "2026-12-19"
    },
    {
      id: "social-phish",
      number: "12",
      name: "Social-Phish",
      subtitle: "Social Engineering Awareness Research Framework",
      github: "https://github.com/sriinathh/Social-Phish",
      status: "Completed",
      category: "Penetration Testing",
      focusAreas: ["Penetration Testing", "Kali Linux", "CTF / Labs"],
      filters: ["Kali Linux", "Penetration Testing"],
      iconTheme: "red",
      iconKey: "terminal",
      iconUrl: "https://api.iconify.design/solar/code-square-bold-duotone.svg?color=%23ffffff",
      description:
        "An educational cybersecurity research framework demonstrating social engineering awareness concepts and security risks within controlled lab environments.",
      technologies: ["Bash", "PHP", "Linux", "cURL", "Kali Linux"],
      features: [
        "Terminal-driven interface",
        "Security awareness simulations",
        "Multi-service simulation catalog",
        "Local testing environment",
        "Defensive security recommendations"
      ],
      screenshots: [],
      updatedAt: "2026-12-21"
    },
    {
      id: "cybershield-ai",
      number: "13",
      name: "CyberShield AI",
      subtitle: "Browser Security Guardian & Threat Intelligence",
      github: "https://github.com/sriinathh/CYBERSHIELD-AI-Browser-Security-Guardian",
      status: "Completed",
      category: "AI Security",
      focusAreas: ["AI Security", "Security Automation", "Vulnerability Assessment"],
      filters: ["AI Security", "Web Security", "Security Automation"],
      featured: true,
      iconTheme: "cyan",
      iconKey: "shield",
      iconUrl: "https://api.iconify.design/solar/shield-star-bold-duotone.svg?color=%23ffffff",
      description:
        "Autonomous browser security guardian combining 18 heuristic signals, Logistic Regression & Random Forest risk scoring, Gemini Security Copilot, WebSocket telemetry, and a Chrome Manifest V3 interceptor.",
      technologies: ["TypeScript", "React 19", "Node.js", "Manifest V3", "ML", "WebSocket"],
      screenshots: [],
      updatedAt: "2026-10-11"
    },
    {
      id: "cybershield-soc",
      number: "14",
      name: "CyberShield SOC",
      subtitle: "Real-Time SOC Monitoring & Incident Dashboard",
      github: "https://github.com/sriinathh/cyber-dashboard",
      status: "Completed",
      category: "Network Security",
      focusAreas: ["Network Security", "Security Automation", "Vulnerability Assessment"],
      filters: ["Network Security", "Security Automation"],
      iconTheme: "indigo",
      iconKey: "activity",
      iconUrl: "https://api.iconify.design/solar/graph-up-bold-duotone.svg?color=%23ffffff",
      description:
        "Security Operations Center (SOC) dashboard centralizing real-time security monitoring, suspicious activity visualization, system log analysis, and streamlined incident investigation.",
      technologies: ["JavaScript", "SOC", "Log Analysis", "Incident Response", "Analytics"],
      screenshots: [],
      updatedAt: "2026-12-03"
    },
    {
      id: "deepfake-detector",
      number: "15",
      name: "DeepFake Detector",
      subtitle: "AI Deepfake Detection (CNN + Transformer)",
      github: "https://github.com/sriinathh/DeepFakeDetector",
      status: "Completed",
      category: "AI Security",
      focusAreas: ["AI Security", "Security Automation"],
      filters: ["AI Security", "Web Security"],
      iconTheme: "violet",
      iconKey: "radar",
      iconUrl: "https://api.iconify.design/solar/eye-scan-bold-duotone.svg?color=%23ffffff",
      description:
        "AI-powered deepfake detection platform leveraging CNN + Transformer architectures, engineered with Python 3.11+, PyTorch 2.4+, FastAPI, and React 18 / TypeScript.",
      technologies: ["Python", "PyTorch", "FastAPI", "React 18", "TypeScript", "CNN / ViT"],
      screenshots: [],
      updatedAt: "2026-09-29"
    },
    {
      id: "logsentry",
      number: "16",
      name: "LogSentry",
      subtitle: "Proposed Log Ingestion & Anomaly Alerting Engine",
      github: null,
      status: "In Development",
      category: "Security Automation",
      focusAreas: ["Security Automation", "Network Security", "Vulnerability Assessment"],
      filters: ["Security Automation", "Network Security"],
      iconTheme: "blue",
      iconKey: "layers",
      iconUrl: "https://api.iconify.design/solar/document-text-bold-duotone.svg?color=%23ffffff",
      description:
        "In-development security automation concept focused on structured Linux/container log parsing, rule-based anomaly flagging, and clean audit summaries for local lab environments.",
      technologies: ["Python", "Linux", "Docker", "Syslog"],
      screenshots: [],
      updatedAt: "In Development"
    },
    {
      id: "cloudfence",
      number: "17",
      name: "CloudFence",
      subtitle: "Proposed Cloud Posture & IAM Baseline Auditor",
      github: null,
      status: "Planned",
      category: "Cloud Security",
      focusAreas: ["Security Automation", "Vulnerability Assessment"],
      filters: ["Cloud Security", "Security Automation"],
      iconTheme: "cyan",
      iconKey: "globe",
      iconUrl: "https://api.iconify.design/solar/cloud-check-bold-duotone.svg?color=%23ffffff",
      description:
        "Planned cloud security utility designed to check IAM least-privilege policies, storage access posture, and containerized baseline configurations in authorized sandbox accounts.",
      technologies: ["Python", "Docker", "IAM", "Cloud Security"],
      screenshots: [],
      updatedAt: "Planned"
    },
    {
      id: "apishield",
      number: "18",
      name: "APIShield",
      subtitle: "Proposed API Security Posture & Auth Checklist Suite",
      github: null,
      status: "Planned",
      category: "Web Security",
      focusAreas: ["Vulnerability Assessment", "Security Automation"],
      filters: ["Web Security", "Security Automation"],
      iconTheme: "indigo",
      iconKey: "shield",
      iconUrl: "https://api.iconify.design/solar/shield-network-bold-duotone.svg?color=%23ffffff",
      description:
        "Planned API security testing toolkit targeting OWASP API Top 10 posture checks, JWT/auth boundary verification, and rate-limit configuration auditing in local FastAPI labs.",
      technologies: ["Python", "FastAPI", "OWASP API", "Docker"],
      screenshots: [],
      updatedAt: "Planned"
    }
  ],

  focusAreas: [
    { id: "Kali Linux", label: "Kali Linux", icon: "terminal" },
    { id: "Penetration Testing", label: "Penetration Testing", icon: "target" },
    { id: "Vulnerability Assessment", label: "Vulnerability Assessment", icon: "bug" },
    { id: "Network Security", label: "Network Security", icon: "network" },
    { id: "Security Automation", label: "Security Automation", icon: "cog" },
    { id: "AI Security", label: "AI Security", icon: "brain" },
    { id: "CTF / Labs", label: "CTF / Labs", icon: "trophy" }
  ],

  filterTabs: [
    { id: "All Projects", label: "All Projects", icon: "layers" },
    { id: "Kali Linux", label: "Kali Linux", icon: "terminal" },
    { id: "Penetration Testing", label: "Penetration Testing", icon: "target" },
    { id: "Web Security", label: "Web Security", icon: "globe" },
    { id: "AI Security", label: "AI Security", icon: "brain" },
    { id: "Network Security", label: "Network Security", icon: "network" },
    { id: "Security Automation", label: "Security Automation", icon: "cog" },
    { id: "Cloud Security", label: "Cloud Security", icon: "cloud" }
  ],

  toolFamiliarity: [
    { name: "Kali Linux", role: "Primary Lab OS", level: 92, tone: "blue" },
    { name: "Nmap", role: "Port & Service Recon", level: 88, tone: "cyan" },
    { name: "Burp Suite", role: "Web App Testing", level: 84, tone: "purple" },
    { name: "Wireshark", role: "Packet Inspection", level: 82, tone: "emerald" },
    { name: "OWASP ZAP", role: "Automated Web Audits", level: 78, tone: "amber" },
    { name: "Docker", role: "Isolated Lab Containers", level: 80, tone: "indigo" }
  ],

  labEnvironments: [
    "Kali Linux",
    "Ubuntu Linux",
    "Windows 11 Lab",
    "Docker Containers"
  ],

  recentActivity: [
    {
      project: "Social-Phish",
      summary: "Added educational awareness research framework",
      date: "Dec 21, 2026",
      tag: "Awareness",
      url: "https://github.com/sriinathh/Social-Phish"
    },
    {
      project: "VULNEXA",
      summary: "Dependency intelligence updates pushed",
      date: "Dec 20, 2026",
      tag: "Go CLI",
      url: "https://github.com/sriinathh/VULNEXA"
    },
    {
      project: "PhishGuard-AI",
      summary: "AI phishing awareness platform added",
      date: "Dec 20, 2026",
      tag: "AI Sec",
      url: "https://github.com/sriinathh/PhishGuard-AI"
    },
    {
      project: "NOCTRYX",
      summary: "Steganography & crypto engine updated",
      date: "Dec 19, 2026",
      tag: "Crypto",
      url: "https://github.com/sriinathh/NOCTRYX"
    },
    {
      project: "CyberShield SOC",
      summary: "Published real-time SOC monitoring dashboard",
      date: "Dec 03, 2026",
      tag: "SOC",
      url: "https://github.com/sriinathh/cyber-dashboard"
    },
    {
      project: "LogSentry · CloudFence · APIShield",
      summary: "Added to upcoming security roadmap",
      date: "Planned",
      tag: "Roadmap",
      url: null
    }
  ]
};
