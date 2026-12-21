/**
 * Security Intelligence Lab — Verified Datasets & Interactive Content
 * --------------------------------------------------------------------
 * All project counts, timelines, and tool mappings reference real portfolio
 * data. Simulated tools (Network Explorer, Scan Simulator, Sample Threat Map)
 * are explicitly labelled as simulations/sample data.
 */
window.CYBERSECURITY_LAB_DATA = {
  cves: [
    {
      id: "CVE-2024-3094",
      title: "XZ Utils Backdoor (liblzma)",
      severity: "CRITICAL",
      score: "10.0",
      published: "2024-03-29",
      summary:
        "Malicious code inserted into upstream XZ Utils tarballs (5.6.0 & 5.6.1) targeting OpenSSH authentication via systemd liblzma hooks.",
      advisory: "https://nvd.nist.gov/vuln/detail/CVE-2024-3094",
      relatedProject: "VULNEXA"
    },
    {
      id: "CVE-2024-6387",
      title: "OpenSSH regreSSHion RCE",
      severity: "HIGH",
      score: "8.1",
      published: "2024-07-01",
      summary:
        "Signal handler race condition in OpenSSH's server (sshd) on glibc-based Linux systems allowing unauthenticated remote code execution.",
      advisory: "https://nvd.nist.gov/vuln/detail/CVE-2024-6387",
      relatedProject: "PORTVANTA"
    },
    {
      id: "CVE-2023-44487",
      title: "HTTP/2 Rapid Reset DoS",
      severity: "HIGH",
      score: "7.5",
      published: "2023-10-10",
      summary:
        "HTTP/2 protocol flaw enabling denial-of-service by rapidly opening and cancelling streams (RST_STREAM) before server resources are released.",
      advisory: "https://nvd.nist.gov/vuln/detail/CVE-2023-44487",
      relatedProject: "HeaderGuard"
    },
    {
      id: "CVE-2021-44228",
      title: "Apache Log4j2 JNDI Injection (Log4Shell)",
      severity: "CRITICAL",
      score: "10.0",
      published: "2021-12-10",
      summary:
        "JNDI features in Apache Log4j2 fail to protect against attacker-controlled LDAP/RMI endpoints when message lookup substitution is enabled.",
      advisory: "https://nvd.nist.gov/vuln/detail/CVE-2021-44228",
      relatedProject: "LogSentry"
    }
  ],

  mitre: [
    {
      id: "T1595",
      tactic: "Reconnaissance",
      name: "Active Scanning",
      description:
        "Adversaries or authorized pentesters probe infrastructure via TCP/IP port sweeps and banner grabs to map exposed services.",
      projects: ["PORTVANTA", "SENTRIX"]
    },
    {
      id: "T1593",
      tactic: "Reconnaissance",
      name: "Search Open Websites/Domains",
      description:
        "Gathering publicly available OSINT metadata, usernames, and domain records across open platforms without touching target servers.",
      projects: ["TraceNet-Sherlock", "SENTRIX"]
    },
    {
      id: "T1566",
      tactic: "Initial Access",
      name: "Phishing",
      description:
        "Deceptive emails or messages crafted to manipulate users. Defensive training and AI scenario review reduce organizational click-through risk.",
      projects: ["PhishGuard-AI", "Social-Phish"]
    },
    {
      id: "T1040",
      tactic: "Discovery",
      name: "Network Sniffing",
      description:
        "Inspecting packet captures (PCAP) to identify unencrypted traffic, anomalous flows, and protocol misuse on authorized segments.",
      projects: ["NetScope-netanalyzer"]
    },
    {
      id: "T1027",
      tactic: "Defense Evasion",
      name: "Obfuscated Files or Information",
      description:
        "Embedding encrypted payloads inside carrier media (images, audio, PDFs) using authenticated cryptography and steganography.",
      projects: ["NOCTRYX"]
    },
    {
      id: "T1555",
      tactic: "Credential Access",
      name: "Credentials from Password Stores",
      description:
        "Securing local credentials using Argon2id key derivation and AES-256-GCM authenticated encryption mitigates unauthorized extraction.",
      projects: ["VAULTX", "HashScope"]
    },
    {
      id: "T1190",
      tactic: "Initial Access",
      name: "Exploit Public-Facing Application",
      description:
        "Hardening HTTP headers, CSP, HSTS, TLS posture, and dependency versions reduces the attack surface of exposed web services.",
      projects: ["HeaderGuard", "VULNEXA", "APIShield"]
    }
  ],

  labTools: [
    {
      name: "Kali Linux",
      role: "Primary Pentesting OS",
      purpose:
        "Core Debian-based security distribution used to run authorized reconnaissance, network auditing, and Python/Go CLI toolkits."
    },
    {
      name: "Docker",
      role: "Isolated Lab Containers",
      purpose:
        "Spins up reproducible, isolated web app targets and static NGINX/FastAPI environments (used in PROTECTRA and TraceNet-Sherlock)."
    },
    {
      name: "VirtualBox",
      role: "Virtualized Testbeds",
      purpose:
        "Hosts segmented Kali Linux, Ubuntu, and Windows 11 virtual machines for safe offline packet capture and port scanning labs."
    },
    {
      name: "Nmap",
      role: "Port & Service Discovery",
      purpose:
        "Network mapper for host discovery, OS/service version detection, and benchmarking custom scanners like PORTVANTA."
    },
    {
      name: "Burp Suite",
      role: "Web Proxy & Testing",
      purpose:
        "Intercepting HTTP/HTTPS proxy used to inspect request headers, cookies, CSRF tokens, and OWASP Top 10 web vulnerabilities."
    },
    {
      name: "Wireshark",
      role: "Deep Packet Inspection",
      purpose:
        "Protocol analyzer used alongside NetScope-netanalyzer to inspect PCAP captures, DNS queries, and TCP stream anomalies."
    },
    {
      name: "OWASP ZAP",
      role: "Automated Web Auditing",
      purpose:
        "Open-source DAST scanner used to baseline web app security headers, TLS posture, and passive vulnerability rules."
    },
    {
      name: "Python",
      role: "Security Automation",
      purpose:
        "Primary scripting and backend language powering SENTRIX, NetScope, HeaderGuard, HashScope, VAULTX, and TraceNet-Sherlock."
    }
  ],

  networkNodes: [
    {
      id: "fw",
      label: "Perimeter Firewall",
      ip: "10.0.0.1",
      role: "Edge Packet Filter",
      status: "Active",
      x: 80,
      y: 115,
      details: "Filters inbound traffic, enforces strict port rules (80/443), and blocks unauthorized lateral probes."
    },
    {
      id: "web",
      label: "Web App Node",
      ip: "10.0.1.14",
      role: "React + FastAPI Target",
      status: "Hardened",
      x: 215,
      y: 52,
      details: "Audited with HeaderGuard for CSP, HSTS, and cookie flags; dependencies scanned via VULNEXA."
    },
    {
      id: "api",
      label: "API Gateway",
      ip: "10.0.1.22",
      role: "REST & Auth Boundary",
      status: "Monitored",
      x: 215,
      y: 175,
      details: "Enforces JWT validation and rate limits; planned target for APIShield OWASP API Top 10 checks."
    },
    {
      id: "kali",
      label: "Kali Lab Host",
      ip: "10.0.2.50",
      role: "Authorized Scanner",
      status: "Authorized",
      x: 365,
      y: 52,
      details: "Runs SENTRIX, PORTVANTA, and TraceNet-Sherlock inside an isolated VirtualBox/Docker lab subnet."
    },
    {
      id: "ids",
      label: "NetScope Sensor",
      ip: "10.0.2.80",
      role: "PCAP & Log Collector",
      status: "Listening",
      x: 365,
      y: 175,
      details: "Captures mirrored lab traffic for NetScope-netanalyzer dissection and upcoming LogSentry alerting."
    },
    {
      id: "vault",
      label: "Encrypted Vault",
      ip: "10.0.3.10",
      role: "Argon2id + AES-GCM",
      status: "Locked",
      x: 495,
      y: 115,
      details: "Isolated credential & artifact store protected by VAULTX and NOCTRYX cryptographic envelopes."
    }
  ],

  networkLinks: [
    ["fw", "web"],
    ["fw", "api"],
    ["web", "kali"],
    ["api", "ids"],
    ["web", "ids"],
    ["kali", "vault"],
    ["ids", "vault"]
  ],

  threatMarkers: [
    {
      id: "us-east",
      region: "North America (Sample)",
      x: 135,
      y: 95,
      type: "Credential Stuffing Wave",
      severity: "High",
      mitigation: "Mitigated via Argon2id + MFA & VAULTX password hygiene."
    },
    {
      id: "eu-west",
      region: "Western Europe (Sample)",
      x: 270,
      y: 78,
      type: "Automated Port Sweep",
      severity: "Medium",
      mitigation: "Detected by NetScope PCAP rules and strict firewalling."
    },
    {
      id: "in-hyd",
      region: "South Asia Lab (Sample)",
      x: 382,
      y: 122,
      type: "Phishing Simulation Exercise",
      severity: "Low",
      mitigation: "Evaluated with PhishGuard-AI trainer review & Social-Phish awareness."
    },
    {
      id: "ap-east",
      region: "East Asia (Sample)",
      x: 445,
      y: 96,
      type: "Outdated PyPI Dependency",
      severity: "High",
      mitigation: "Flagged by VULNEXA OSV.dev batch advisory scanner."
    }
  ],

  timeline: [
    {
      date: "Dec 21, 2026",
      title: "Social-Phish & Security Roadmap",
      detail: "Added Social-Phish educational framework and planned LogSentry, CloudFence & APIShield concepts.",
      badge: "Latest"
    },
    {
      date: "Dec 20, 2026",
      title: "VULNEXA & PhishGuard-AI",
      detail: "Pushed Go dependency vulnerability scanner v2.0 and Django/React AI phishing simulation platform.",
      badge: "Completed"
    },
    {
      date: "Dec 19, 2026",
      title: "Core Security Suite Release",
      detail: "Published SENTRIX, NetScope-netanalyzer, PROTECTRA, PORTVANTA, NOCTRYX, HeaderGuard, HashScope, VAULTX & TraceNet-Sherlock.",
      badge: "9 Tools"
    },
    {
      date: "Feb 2026 – Jul 2026",
      title: "Full Stack Developer Intern · ITQ HUB",
      detail: "Engineered React.js, Node.js, Express.js, Flask & MongoDB workflows and REST API integrations.",
      badge: "Experience"
    },
    {
      date: "2023 – 2027",
      title: "B.Tech CSE · MLR Institute of Technology",
      detail: "Core coursework in Computer Networks, Operating Systems, DBMS, and Cryptography & Network Security.",
      badge: "Education"
    }
  ],

  ctfPuzzles: [
    {
      id: "ctf-1",
      title: "Base64 Recon Token",
      category: "Encoding",
      points: 20,
      prompt: "Decode this Base64 string to find the lab flag: Q1lCRVJfS0FMSQ==",
      hint: "Base64 decodes ASCII bytes (starts with CYBER_).",
      answer: "CYBER_KALI"
    },
    {
      id: "ctf-2",
      title: "Default SSH Port",
      category: "Network",
      points: 15,
      prompt: "Which standard TCP port number does OpenSSH listen on by default?",
      hint: "It is a two-digit port below 25.",
      answer: "22"
    },
    {
      id: "ctf-3",
      title: "Strict Transport Header",
      category: "Web Security",
      points: 20,
      prompt: "Which 4-letter HTTP response header acronym enforces HTTPS-only browser connections?",
      hint: "Stands for HTTP Strict Transport Security.",
      answer: "HSTS"
    },
    {
      id: "ctf-4",
      title: "SHA-256 Digest Length",
      category: "Cryptography",
      points: 25,
      prompt: "How many hexadecimal characters are in a standard SHA-256 hash?",
      hint: "256 bits / 4 bits per hex character.",
      answer: "64"
    }
  ]
};
