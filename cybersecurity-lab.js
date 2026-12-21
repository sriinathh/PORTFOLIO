/* ============================================================================
   SECURITY INTELLIGENCE LAB — INTERACTIVE ENGINE
   ============================================================================ */
(() => {
  const LAB = window.CYBERSECURITY_LAB_DATA;
  const PROJECTS_DATA = window.CYBERSECURITY_DATA;
  const ROOT = document.getElementById("cyberLabRoot");
  if (!LAB || !PROJECTS_DATA || !ROOT) return;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --------------------------------------------------------------------------
     A. INTERACTIVE SECURITY TERMINAL
     -------------------------------------------------------------------------- */
  const termOut = document.getElementById("cyberLabConsoleOut");
  const termForm = document.getElementById("cyberLabConsoleForm");
  const termInput = document.getElementById("cyberLabConsoleInput");
  const termClear = document.getElementById("cyberLabConsoleClear");
  const termHistory = [];
  let termHistIdx = -1;

  function appendConsoleLine(text, cls) {
    if (!termOut) return;
    const div = document.createElement("div");
    div.className = `cyber-console-line${cls ? " " + cls : ""}`;
    div.textContent = text;
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  }

  function runTerminalCommand(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    termHistory.unshift(cmd);
    termHistIdx = -1;
    appendConsoleLine(`srinath@kali:~$ ${cmd}`, "is-cmd");

    const lower = cmd.toLowerCase();
    if (lower === "clear") {
      if (termOut) termOut.innerHTML = "";
      appendConsoleLine("Terminal cleared. Type 'help' for commands.", "is-muted");
      return;
    }

    if (lower === "help") {
      appendConsoleLine(
        "Available commands:\n  help      - Show this command list\n  about     - Engineer profile & education\n  projects  - List all 15 cybersecurity projects\n  skills    - Core languages & security domains\n  tools     - Primary lab tools\n  contact   - Email & GitHub links\n  clear     - Clear terminal output"
      );
      return;
    }

    if (lower === "about") {
      appendConsoleLine(
        "Srinath Potharaju — B.Tech CSE (MLR Institute of Technology, 2023-2027) & Full Stack / Cybersecurity Engineer.\nFocused on Kali Linux automation, vulnerability assessment, network analysis, and defensive web security."
      );
      return;
    }

    if (lower === "projects") {
      const list = PROJECTS_DATA.projects
        .map((p) => `  [${p.number}] ${p.name} (${p.status}) — ${p.category}`)
        .join("\n");
      appendConsoleLine(`Cybersecurity Projects (${PROJECTS_DATA.projects.length}):\n${list}`);
      return;
    }

    if (lower === "skills") {
      appendConsoleLine(
        "Security & Engineering Stack:\n  Languages : Python, Go, C++20, TypeScript, Bash, PHP, SQL\n  Security  : OWASP Top 10, CVSS v3.1, PCAP Dissection, OSINT, Argon2id/AES-GCM\n  Web/Cloud : React, Django, FastAPI, Docker, NGINX, AWS"
      );
      return;
    }

    if (lower === "tools") {
      appendConsoleLine(
        `Lab Environment Tools:\n  ${LAB.labTools.map((t) => `${t.name} (${t.role})`).join("\n  ")}`
      );
      return;
    }

    if (lower === "contact") {
      appendConsoleLine(
        "Email  : psrinath821@gmail.com\nGitHub : https://github.com/sriinathh\nSite   : https://www.srinathdev.codes/"
      );
      return;
    }

    appendConsoleLine(`Unknown command: '${cmd}'. Type 'help' to view available commands.`, "is-muted");
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(termInput.value);
      termInput.value = "";
    });
    termInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && termHistory.length) {
        e.preventDefault();
        termHistIdx = Math.min(termHistIdx + 1, termHistory.length - 1);
        termInput.value = termHistory[termHistIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        termHistIdx = Math.max(termHistIdx - 1, -1);
        termInput.value = termHistIdx >= 0 ? termHistory[termHistIdx] : "";
      }
    });
  }

  if (termClear) {
    termClear.addEventListener("click", () => runTerminalCommand("clear"));
  }

  ROOT.addEventListener("click", (e) => {
    const qBtn = e.target.closest("[data-term-cmd]");
    if (qBtn) {
      runTerminalCommand(qBtn.getAttribute("data-term-cmd") || "");
    }
  });

  /* --------------------------------------------------------------------------
     B. NETWORK EXPLORER (Interactive SVG Topology)
     -------------------------------------------------------------------------- */
  const netSvg = document.getElementById("cyberNetSvg");
  const netDetail = document.getElementById("cyberNetDetail");
  let activeNodeId = LAB.networkNodes[0].id;

  function renderNetwork() {
    if (!netSvg) return;
    const nodeMap = new Map(LAB.networkNodes.map((n) => [n.id, n]));

    // Enterprise VLAN Zone Bands
    const zones = `
      <rect x="18" y="14" width="124" height="196" rx="10" fill="rgba(22,119,232,0.04)" stroke="#cfe0fb" stroke-dasharray="3 3" />
      <text x="80" y="29" text-anchor="middle" font-size="7.5" font-weight="700" font-family="monospace" fill="#64748b">DMZ // EDGE</text>
      <rect x="152" y="14" width="126" height="196" rx="10" fill="rgba(14,165,233,0.04)" stroke="#cfe0fb" stroke-dasharray="3 3" />
      <text x="215" y="29" text-anchor="middle" font-size="7.5" font-weight="700" font-family="monospace" fill="#64748b">APP // TIER</text>
      <rect x="288" y="14" width="154" height="196" rx="10" fill="rgba(109,40,217,0.04)" stroke="#ddd6fe" stroke-dasharray="3 3" />
      <text x="365" y="29" text-anchor="middle" font-size="7.5" font-weight="700" font-family="monospace" fill="#64748b">SEC // LAB</text>
      <rect x="452" y="14" width="94" height="196" rx="10" fill="rgba(16,185,129,0.04)" stroke="#bbf7d0" stroke-dasharray="3 3" />
      <text x="499" y="29" text-anchor="middle" font-size="7.5" font-weight="700" font-family="monospace" fill="#64748b">VAULT</text>
    `;

    const lines = LAB.networkLinks
      .map(([a, b], idx) => {
        const na = nodeMap.get(a);
        const nb = nodeMap.get(b);
        if (!na || !nb) return "";
        const hi = a === activeNodeId || b === activeNodeId;
        const pathId = `cyberNetEdge-${idx}`;
        const d = `M ${na.x} ${na.y} L ${nb.x} ${nb.y}`;
        return `
          <path id="${pathId}" d="${d}" fill="none" stroke="${hi ? "#1677e8" : "#bfd5f6"}" stroke-width="${hi ? "2.2" : "1.4"}" stroke-dasharray="${hi ? "6 4" : "3 3"}" class="${hi ? "cyber-edge-flow" : ""}" />
          ${hi ? `<circle r="3" fill="#0ea5e9"><animateMotion dur="${1.6 + (idx % 3) * 0.35}s" repeatCount="indefinite"><mpath href="#${pathId}"/></animateMotion></circle>` : ""}
        `;
      })
      .join("");

    const nodes = LAB.networkNodes
      .map((n) => {
        const active = n.id === activeNodeId;
        const led = n.status === "Locked" ? "#6d28d9" : n.status === "Authorized" ? "#0ea5e9" : "#10b981";
        return `
          <g class="cyber-net-node" data-net-node="${esc(n.id)}" tabindex="0" role="button" aria-label="Inspect ${esc(n.label)}">
            ${active ? `<rect x="${n.x - 42}" y="${n.y - 25}" width="84" height="50" rx="11" fill="rgba(22,119,232,0.12)" stroke="#38bdf8" stroke-width="1" />` : ""}
            <rect x="${n.x - 37}" y="${n.y - 20}" width="74" height="40" rx="9" fill="${active ? "#0f172a" : "#ffffff"}" stroke="${active ? "#38bdf8" : "#93c5fd"}" stroke-width="${active ? "2" : "1.3"}" />
            <circle cx="${n.x - 27}" cy="${n.y - 9}" r="3" fill="${led}" />
            <text x="${n.x + 5}" y="${n.y - 6}" text-anchor="middle" font-size="8.2" font-weight="800" font-family="monospace" fill="${active ? "#38bdf8" : "#0f172a"}">${esc(n.id.toUpperCase())}</text>
            <text x="${n.x}" y="${n.y + 8}" text-anchor="middle" font-size="7.2" font-weight="600" font-family="monospace" fill="${active ? "#cbd5e1" : "#64748b"}">${esc(n.ip)}</text>
            <text x="${n.x}" y="${n.y + 32}" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">${esc(n.label)}</text>
          </g>
        `;
      })
      .join("");

    netSvg.innerHTML = zones + lines + nodes;

    const selected = nodeMap.get(activeNodeId);
    if (netDetail && selected) {
      netDetail.innerHTML = `
        <div class="cyber-net-detail-head">
          <strong>${esc(selected.label)} &middot; <code style="font-size:0.72rem;color:#1677e8;">${esc(selected.ip)}</code></strong>
          <span class="cyber-sim-tag">${esc(selected.status)}</span>
        </div>
        <div><strong>Role:</strong> ${esc(selected.role)}</div>
        <div>${esc(selected.details)}</div>
      `;
    }
  }

  if (netSvg) {
    netSvg.addEventListener("click", (e) => {
      const node = e.target.closest("[data-net-node]");
      if (!node) return;
      activeNodeId = node.getAttribute("data-net-node");
      renderNetwork();
    });
    netSvg.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const node = e.target.closest("[data-net-node]");
        if (!node) return;
        e.preventDefault();
        activeNodeId = node.getAttribute("data-net-node");
        renderNetwork();
      }
    });
  }
  renderNetwork();

  /* --------------------------------------------------------------------------
     C. SCAN SIMULATOR (Explicitly Labelled Simulation + Report Download)
     -------------------------------------------------------------------------- */
  const scanStartBtn = document.getElementById("cyberScanStart");
  const scanDownloadBtn = document.getElementById("cyberScanDownload");
  const scanBar = document.getElementById("cyberScanBar");
  const scanStatus = document.getElementById("cyberScanStatus");
  const scanResults = document.getElementById("cyberScanResults");
  let scanRunning = false;
  let lastSimReport = null;

  const SIM_FINDINGS = [
    {
      title: "Sample: Missing Content-Security-Policy Header",
      severity: "Medium",
      detail: "Simulated HeaderGuard check on demo target localhost:8080."
    },
    {
      title: "Sample: Outdated Python Package (demo-urllib < 2.2)",
      severity: "High",
      detail: "Simulated VULNEXA manifest audit finding."
    },
    {
      title: "Sample: Open Non-TLS Development Port (8080/tcp)",
      severity: "Low",
      detail: "Simulated PORTVANTA lab banner inspection."
    }
  ];

  if (scanStartBtn) {
    scanStartBtn.addEventListener("click", () => {
      if (scanRunning) return;
      scanRunning = true;
      scanStartBtn.disabled = true;
      if (scanDownloadBtn) scanDownloadBtn.disabled = true;
      if (scanResults) scanResults.innerHTML = "";
      if (scanBar) scanBar.style.width = "0%";

      let pct = 0;
      const stages = [
        "Initializing simulated lab check...",
        "Checking sample HTTP headers...",
        "Auditing mock dependency manifest...",
        "Generating simulated report..."
      ];

      const timer = setInterval(() => {
        pct += 25;
        if (scanBar) scanBar.style.width = `${pct}%`;
        if (scanStatus) {
          scanStatus.textContent = stages[Math.min(Math.floor(pct / 26), stages.length - 1)];
        }
        if (pct >= 100) {
          clearInterval(timer);
          scanRunning = false;
          scanStartBtn.disabled = false;
          if (scanDownloadBtn) scanDownloadBtn.disabled = false;
          if (scanStatus) scanStatus.textContent = "Simulation complete (3 sample findings — non-live).";
          lastSimReport = {
            notice: "SIMULATED LAB REPORT — NOT A LIVE VULNERABILITY SCAN",
            generatedAt: new Date().toISOString(),
            findings: SIM_FINDINGS
          };
          if (scanResults) {
            scanResults.innerHTML = SIM_FINDINGS.map(
              (f) => `
              <div class="cyber-finding-row">
                <div>
                  <strong>${esc(f.title)}</strong>
                  <div style="color:#64748b;font-size:0.68rem;">${esc(f.detail)}</div>
                </div>
                <span class="cyber-sev-badge cyber-sev-${f.severity.toLowerCase()}">${esc(f.severity)}</span>
              </div>
            `
            ).join("");
          }
        }
      }, 320);
    });
  }

  if (scanDownloadBtn) {
    scanDownloadBtn.addEventListener("click", () => {
      if (!lastSimReport) return;
      const blob = new Blob([JSON.stringify(lastSimReport, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "simulated-security-lab-report.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  /* --------------------------------------------------------------------------
     D. HASH INTELLIGENCE (Native Web Crypto SHA-256 / SHA-1 + Pure JS MD5)
     -------------------------------------------------------------------------- */
  const hashInput = document.getElementById("cyberHashInput");
  const hashVerifyInput = document.getElementById("cyberHashVerify");
  const hashVerifyStatus = document.getElementById("cyberHashVerifyStatus");
  const hashSha256El = document.getElementById("cyberHashSha256");
  const hashSha1El = document.getElementById("cyberHashSha1");
  const hashMd5El = document.getElementById("cyberHashMd5");

  // Compact RFC 1321 MD5 implementation (UTF-8 encoded)
  function md5(str) {
    const utf8 = new TextEncoder().encode(str);
    const words = [];
    for (let i = 0; i < utf8.length; i += 1) {
      words[i >> 2] |= utf8[i] << ((i % 4) * 8);
    }
    words[utf8.length >> 2] |= 0x80 << ((utf8.length % 4) * 8);
    const bitLen = utf8.length * 8;
    const len = (((utf8.length + 8) >> 6) + 1) * 16;
    while (words.length < len) words.push(0);
    words[len - 2] = bitLen >>> 0;
    words[len - 1] = Math.floor(bitLen / 0x100000000);

    const k = [];
    for (let i = 0; i < 64; i += 1) {
      k[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
    }
    const s = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
    ];

    let a0 = 0x67452301;
    let b0 = 0xefcdab89;
    let c0 = 0x98badcfe;
    let d0 = 0x10325476;

    for (let i = 0; i < len; i += 16) {
      let a = a0, b = b0, c = c0, d = d0;
      for (let j = 0; j < 64; j += 1) {
        let f, g;
        if (j < 16) { f = (b & c) | (~b & d); g = j; }
        else if (j < 32) { f = (d & b) | (~d & c); g = (5 * j + 1) % 16; }
        else if (j < 48) { f = b ^ c ^ d; g = (3 * j + 5) % 16; }
        else { f = c ^ (b | ~d); g = (7 * j) % 16; }
        const temp = d;
        d = c;
        c = b;
        const sum = (a + f + k[j] + (words[i + g] || 0)) >>> 0;
        b = (b + ((sum << s[j]) | (sum >>> (32 - s[j])))) >>> 0;
        a = temp;
      }
      a0 = (a0 + a) >>> 0;
      b0 = (b0 + b) >>> 0;
      c0 = (c0 + c) >>> 0;
      d0 = (d0 + d) >>> 0;
    }

    return [a0, b0, c0, d0]
      .map((n) =>
        [0, 8, 16, 24]
          .map((shift) => ((n >>> shift) & 0xff).toString(16).padStart(2, "0"))
          .join("")
      )
      .join("");
  }

  async function webCryptoDigest(alg, text) {
    if (!window.crypto || !window.crypto.subtle) return "Unavailable (HTTPS/localhost required)";
    const buf = await window.crypto.subtle.digest(alg, new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function verifyHashMatch() {
    if (!hashVerifyInput || !hashVerifyStatus) return;
    const expected = hashVerifyInput.value.trim().toLowerCase();
    if (!expected) {
      hashVerifyStatus.textContent = "";
      return;
    }
    const vals = [
      ["SHA-256", (hashSha256El?.textContent || "").toLowerCase()],
      ["SHA-1", (hashSha1El?.textContent || "").toLowerCase()],
      ["MD5", (hashMd5El?.textContent || "").toLowerCase()]
    ];
    const match = vals.find(([, v]) => v && v === expected);
    if (match) {
      hashVerifyStatus.style.color = "#047857";
      hashVerifyStatus.textContent = `Verified match: ${match[0]}`;
    } else {
      hashVerifyStatus.style.color = "#b91c1c";
      hashVerifyStatus.textContent = "No match against current SHA-256, SHA-1, or MD5.";
    }
  }

  function shannonEntropy(str) {
    if (!str) return 0;
    const freq = new Map();
    for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
    let h = 0;
    for (const count of freq.values()) {
      const p = count / str.length;
      h -= p * Math.log2(p);
    }
    return h;
  }

  async function updateHashes() {
    const val = hashInput ? hashInput.value : "";
    if (hashMd5El) hashMd5El.textContent = md5(val);
    const [s256, s1] = await Promise.all([
      webCryptoDigest("SHA-256", val),
      webCryptoDigest("SHA-1", val)
    ]);
    if (hashSha256El) hashSha256El.textContent = s256;
    if (hashSha1El) hashSha1El.textContent = s1;
    const metaEl = document.getElementById("cyberHashMeta");
    if (metaEl) {
      const bytes = new TextEncoder().encode(val).length;
      const entropy = shannonEntropy(val).toFixed(2);
      metaEl.innerHTML = `<span><strong>${bytes}</strong> bytes</span><span><strong>${val.length}</strong> chars</span><span>Entropy: <strong>${entropy}</strong> bits/char</span>`;
    }
    verifyHashMatch();
  }

  if (hashInput) {
    hashInput.addEventListener("input", updateHashes);
    updateHashes();
  }
  if (hashVerifyInput) hashVerifyInput.addEventListener("input", verifyHashMatch);

  ROOT.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-target]");
    if (!copyBtn) return;
    const target = document.getElementById(copyBtn.getAttribute("data-copy-target"));
    if (!target || !navigator.clipboard) return;
    navigator.clipboard.writeText(target.textContent || "").then(() => {
      const prev = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      setTimeout(() => { copyBtn.textContent = prev; }, 1200);
    });
  });

  /* --------------------------------------------------------------------------
     E. AI SECURITY ASSISTANT (Portfolio-Grounded + /api/chat Ready)
     -------------------------------------------------------------------------- */
  const chatBox = document.getElementById("cyberChatBox");
  const chatForm = document.getElementById("cyberChatForm");
  const chatInput = document.getElementById("cyberChatInput");

  function appendChatMsg(text, who) {
    if (!chatBox) return;
    const div = document.createElement("div");
    div.className = `cyber-chat-msg is-${who}`;
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function answerFromPortfolio(query) {
    const q = query.toLowerCase();
    const matchedProj = PROJECTS_DATA.projects.find(
      (p) => q.includes(p.name.toLowerCase()) || q.includes(p.id.toLowerCase())
    );
    if (matchedProj) {
      const feats = matchedProj.features ? ` Key features: ${matchedProj.features.join(", ")}.` : "";
      return `${matchedProj.name} (${matchedProj.status} · ${matchedProj.category}): ${matchedProj.description} Tech: ${matchedProj.technologies.join(", ")}.${feats}`;
    }
    if (q.includes("planned") || q.includes("development") || q.includes("roadmap")) {
      const upcoming = PROJECTS_DATA.projects.filter((p) => p.status !== "Completed");
      return `Upcoming / In-Development projects: ${upcoming.map((p) => `${p.name} (${p.status})`).join(", ")}.`;
    }
    if (q.includes("go") || q.includes("python") || q.includes("react")) {
      const langMatches = PROJECTS_DATA.projects.filter((p) =>
        p.technologies.some((t) => q.includes(t.toLowerCase()))
      );
      if (langMatches.length) {
        return `Matching projects: ${langMatches.map((p) => p.name).join(", ")}.`;
      }
    }
    return null;
  }

  async function handleChatQuery(question) {
    const q = question.trim();
    if (!q) return;
    appendChatMsg(q, "user");

    const localAnswer = answerFromPortfolio(q);
    if (localAnswer) {
      appendChatMsg(localAnswer, "bot");
      return;
    }

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: q }] })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.reply) {
          appendChatMsg(data.reply, "bot");
          return;
        }
      }
    } catch {
      // Fallback to local summary below
    }

    appendChatMsg(
      `I have ${PROJECTS_DATA.projects.length} cybersecurity projects (${PROJECTS_DATA.projects.filter((p) => p.status === "Completed").length} completed, ${PROJECTS_DATA.projects.filter((p) => p.status !== "Completed").length} planned/in-dev) spanning Kali Linux, Penetration Testing, Network Security, Web Security, AI Security, and Security Automation. Ask about any specific project name!`,
      "bot"
    );
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value;
      chatInput.value = "";
      handleChatQuery(text);
    });
  }

  ROOT.addEventListener("click", (e) => {
    const sug = e.target.closest("[data-chat-ask]");
    if (sug) handleChatQuery(sug.getAttribute("data-chat-ask") || "");
  });

  /* --------------------------------------------------------------------------
     5. ADDITIONAL PANELS (CVE Feed, MITRE ATT&CK, Project Analytics, Lab Env)
     -------------------------------------------------------------------------- */
  const cveListEl = document.getElementById("cyberCveList");
  const cveRefreshBtn = document.getElementById("cyberCveRefresh");
  const cveStatusEl = document.getElementById("cyberCveStatus");

  function renderCves(cves) {
    if (!cveListEl) return;
    cveListEl.innerHTML = cves
      .map(
        (c) => `
        <details class="cyber-accordion-item">
          <summary>
            <span>${esc(c.id)} &middot; ${esc(c.title)}</span>
            <span class="cyber-sev-badge cyber-sev-${c.severity.toLowerCase()}">${esc(c.severity)} ${esc(c.score)}</span>
          </summary>
          <div class="cyber-accordion-body">
            <div>${esc(c.summary)}</div>
            <div style="margin-top:4px;color:#64748b;">Published: ${esc(c.published)} &middot; Related: <strong>${esc(c.relatedProject)}</strong></div>
            <a class="cyber-advisory-link" href="${esc(c.advisory)}" target="_blank" rel="noopener noreferrer">NVD Advisory &rarr;</a>
          </div>
        </details>
      `
      )
      .join("");
  }
  renderCves(LAB.cves);

  if (cveRefreshBtn) {
    cveRefreshBtn.addEventListener("click", async () => {
      if (cveStatusEl) cveStatusEl.textContent = "Loading live NVD feed...";
      cveRefreshBtn.disabled = true;
      try {
        const res = await fetch("https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=4");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const items = (json.vulnerabilities || []).map((v) => {
          const cve = v.cve || {};
          const desc = (cve.descriptions || []).find((d) => d.lang === "en")?.value || "No summary provided.";
          const metric = cve.metrics?.cvssMetricV31?.[0]?.cvssData || {};
          return {
            id: cve.id || "CVE",
            title: "NVD Public Advisory",
            severity: metric.baseSeverity || "MEDIUM",
            score: String(metric.baseScore || "N/A"),
            published: (cve.published || "").slice(0, 10),
            summary: desc.slice(0, 220) + (desc.length > 220 ? "..." : ""),
            advisory: `https://nvd.nist.gov/vuln/detail/${cve.id}`,
            relatedProject: "VULNEXA"
          };
        });
        if (items.length) {
          renderCves(items);
          if (cveStatusEl) cveStatusEl.textContent = "Live NVD feed updated.";
        } else {
          throw new Error("Empty NVD response");
        }
      } catch (err) {
        renderCves(LAB.cves);
        if (cveStatusEl) cveStatusEl.textContent = `Showing verified cached CVEs (live NVD unreachable: ${err.message}).`;
      } finally {
        cveRefreshBtn.disabled = false;
      }
    });
  }

  // MITRE ATT&CK Explorer
  const mitreSearch = document.getElementById("cyberMitreSearch");
  const mitreList = document.getElementById("cyberMitreList");

  function renderMitre(filterText) {
    if (!mitreList) return;
    const q = (filterText || "").trim().toLowerCase();
    const items = LAB.mitre.filter((m) =>
      !q || `${m.id} ${m.tactic} ${m.name} ${m.description} ${m.projects.join(" ")}`.toLowerCase().includes(q)
    );
    mitreList.innerHTML = items.length
      ? items
          .map(
            (m) => `
          <details class="cyber-accordion-item">
            <summary>
              <span>${esc(m.id)} &middot; ${esc(m.name)}</span>
              <span class="cyber-sim-tag">${esc(m.tactic)}</span>
            </summary>
            <div class="cyber-accordion-body">
              <div>${esc(m.description)}</div>
              <div style="margin-top:5px;"><strong>Linked Projects:</strong> ${m.projects.map(esc).join(", ")}</div>
            </div>
          </details>
        `
          )
          .join("")
      : `<div style="font-size:0.74rem;color:#64748b;padding:8px;">No matching MITRE techniques.</div>`;
  }
  renderMitre("");
  if (mitreSearch) mitreSearch.addEventListener("input", () => renderMitre(mitreSearch.value));

  // Project Analytics (Dynamic from actual 15 projects)
  const analyticsBars = document.getElementById("cyberAnalyticsBars");
  let analyticsMode = "categories";

  function renderAnalytics() {
    if (!analyticsBars) return;
    const counts = new Map();
    if (analyticsMode === "categories") {
      PROJECTS_DATA.projects.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
    } else if (analyticsMode === "tech") {
      PROJECTS_DATA.projects.forEach((p) =>
        (p.technologies || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1))
      );
    } else {
      PROJECTS_DATA.projects.forEach((p) => counts.set(p.status, (counts.get(p.status) || 0) + 1));
    }

    const palette = ["#1677e8", "#0ea5e9", "#6d28d9", "#10b981", "#f59e0b", "#4f46e5", "#0284c7"];
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7);
    const total = Math.max(1, sorted.reduce((acc, s) => acc + s[1], 0));
    const maxVal = Math.max(1, ...sorted.map((s) => s[1]));

    // Compact SVG Donut Chart
    const r = 34;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    const slices = sorted
      .map(([, val], i) => {
        const dash = (val / total) * circ;
        const el = `<circle cx="44" cy="44" r="${r}" fill="none" stroke="${palette[i % palette.length]}" stroke-width="10" stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" />`;
        offset += dash;
        return el;
      })
      .join("");

    const donutHtml = `
      <div class="cyber-donut-wrap">
        <svg viewBox="0 0 88 88" class="cyber-donut-svg" aria-label="Distribution chart">
          <circle cx="44" cy="44" r="${r}" fill="none" stroke="#e2ecf9" stroke-width="10" />
          <g transform="rotate(-90 44 44)">${slices}</g>
          <text x="44" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${PROJECTS_DATA.projects.length}</text>
          <text x="44" y="54" text-anchor="middle" font-size="7" font-weight="700" font-family="monospace" fill="#64748b">TOTAL</text>
        </svg>
        <div class="cyber-donut-bars">
          ${sorted
            .map(
              ([label, val], i) => `
              <div class="cyber-ana-row">
                <span class="cyber-ana-label" title="${esc(label)}"><i style="background:${palette[i % palette.length]};"></i>${esc(label)}</span>
                <div class="cyber-ana-track">
                  <div class="cyber-ana-fill" style="width:${Math.round((val / maxVal) * 100)}%;background:${palette[i % palette.length]};"></div>
                </div>
                <span class="cyber-ana-val">${val}</span>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;
    analyticsBars.innerHTML = donutHtml;
  }
  renderAnalytics();

  ROOT.addEventListener("click", (e) => {
    const modeBtn = e.target.closest("[data-analytics-mode]");
    if (!modeBtn) return;
    analyticsMode = modeBtn.getAttribute("data-analytics-mode");
    ROOT.querySelectorAll("[data-analytics-mode]").forEach((b) =>
      b.classList.toggle("cyber-btn-sm--primary", b === modeBtn)
    );
    renderAnalytics();
  });

  // Lab Environment Clickable Tools
  const envPills = document.getElementById("cyberEnvPills");
  const envDetail = document.getElementById("cyberEnvDetail");
  let activeEnvTool = LAB.labTools[0].name;

  function renderLabEnv() {
    if (!envPills) return;
    envPills.innerHTML = LAB.labTools
      .map(
        (t) => `
        <button type="button" class="cyber-env-btn${t.name === activeEnvTool ? " is-active" : ""}" data-env-tool="${esc(t.name)}">
          ${esc(t.name)}
        </button>
      `
      )
      .join("");
    const current = LAB.labTools.find((t) => t.name === activeEnvTool);
    if (envDetail && current) {
      envDetail.innerHTML = `
        <div class="cyber-net-detail-head">
          <strong>${esc(current.name)}</strong>
          <span class="cyber-sim-tag">${esc(current.role)}</span>
        </div>
        <div>${esc(current.purpose)}</div>
      `;
    }
  }
  renderLabEnv();
  if (envPills) {
    envPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-env-tool]");
      if (!btn) return;
      activeEnvTool = btn.getAttribute("data-env-tool");
      renderLabEnv();
    });
  }

  /* --------------------------------------------------------------------------
     6. EXTRA DYNAMIC SECTIONS (Threat Map, Timeline, CTF Arena)
     -------------------------------------------------------------------------- */
  const mapSvg = document.getElementById("cyberThreatMapSvg");
  const mapDetail = document.getElementById("cyberThreatMapDetail");
  let activeMarkerId = LAB.threatMarkers[0].id;
  let mapSeverityFilter = "All";

  function renderThreatMap() {
    if (!mapSvg) return;
    const visibleMarkers = LAB.threatMarkers.filter(
      (m) => mapSeverityFilter === "All" || m.severity === mapSeverityFilter
    );
    const hub = { x: 382, y: 122 };

    // Equirectangular lat/lon graticule grid
    const grid = [];
    for (let x = 56; x < 560; x += 56) {
      grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="220" stroke="#dbeafe" stroke-width="0.7" />`);
    }
    for (let y = 44; y < 220; y += 44) {
      grid.push(`<line x1="0" y1="${y}" x2="560" y2="${y}" stroke="#dbeafe" stroke-width="0.7" />`);
    }

    // Sharp geo-polygonal world continents
    const continents = `
      <polygon points="48,42 128,34 176,56 164,88 134,104 118,124 98,118 82,92 54,78" fill="#dbeafe" stroke="#93c5fd" stroke-width="0.9"/>
      <polygon points="184,26 218,22 232,42 204,52 186,42" fill="#dbeafe" stroke="#93c5fd" stroke-width="0.9"/>
      <polygon points="122,126 154,126 184,148 172,184 148,204 134,196 130,158" fill="#dbeafe" stroke="#93c5fd" stroke-width="0.9"/>
      <polygon points="246,42 292,38 318,48 310,74 282,82 252,78 242,60" fill="#dbeafe" stroke="#93c5fd" stroke-width="0.9"/>
      <polygon points="248,88 296,86 328,112 316,158 294,186 272,172 260,134 244,112" fill="#dbeafe" stroke="#93c5fd" stroke-width="0.9"/>
      <polygon points="316,38 418,34 486,58 478,94 446,112 418,110 398,130 374,128 358,104 334,106 318,86" fill="#dbeafe" stroke="#93c5fd" stroke-width="0.9"/>
      <polygon points="424,144 476,142 492,168 474,188 438,184 422,166" fill="#dbeafe" stroke="#93c5fd" stroke-width="0.9"/>
    `;

    // Great-circle telemetry arcs converging on IN-HYD lab
    const arcs = visibleMarkers
      .map((m) => {
        if (m.id === "in-hyd") return "";
        const mx = (m.x + hub.x) / 2;
        const my = Math.min(m.y, hub.y) - 34;
        const stroke = m.severity === "High" ? "#ef4444" : m.severity === "Medium" ? "#f59e0b" : "#10b981";
        return `<path d="M ${m.x} ${m.y} Q ${mx} ${my} ${hub.x} ${hub.y}" fill="none" stroke="${stroke}" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="4 3" class="cyber-arc-flow" />`;
      })
      .join("");

    const markers = visibleMarkers
      .map((m) => {
        const active = m.id === activeMarkerId;
        const fill = m.severity === "High" ? "#ef4444" : m.severity === "Medium" ? "#f59e0b" : "#10b981";
        return `
          <g class="cyber-map-marker" data-map-marker="${esc(m.id)}" tabindex="0" role="button" aria-label="${esc(m.region)}">
            <circle cx="${m.x}" cy="${m.y}" r="${active ? 14 : 10}" fill="${fill}" fill-opacity="0.22" class="cyber-sonar" />
            <circle cx="${m.x}" cy="${m.y}" r="${active ? 6.5 : 5}" fill="${fill}" stroke="#ffffff" stroke-width="2" />
            ${active ? `<text x="${m.x}" y="${m.y - 12}" text-anchor="middle" font-size="7.2" font-weight="800" font-family="monospace" fill="#0f172a">${esc(m.id.toUpperCase())}</text>` : ""}
          </g>
        `;
      })
      .join("");

    mapSvg.innerHTML = grid.join("") + continents + arcs + markers;

    const current =
      visibleMarkers.find((m) => m.id === activeMarkerId) || visibleMarkers[0] || LAB.threatMarkers[0];
    if (mapDetail && current) {
      mapDetail.innerHTML = `
        <div class="cyber-net-detail-head">
          <strong>${esc(current.region)}</strong>
          <span class="cyber-sev-badge cyber-sev-${current.severity.toLowerCase()}">${esc(current.severity)}</span>
        </div>
        <div><strong>Sample Event:</strong> ${esc(current.type)}</div>
        <div>${esc(current.mitigation)}</div>
      `;
    }
  }
  renderThreatMap();
  ROOT.addEventListener("click", (e) => {
    const sevBtn = e.target.closest("[data-map-sev]");
    if (!sevBtn) return;
    mapSeverityFilter = sevBtn.getAttribute("data-map-sev");
    ROOT.querySelectorAll("[data-map-sev]").forEach((b) =>
      b.classList.toggle("cyber-btn-sm--primary", b === sevBtn)
    );
    renderThreatMap();
  });
  if (mapSvg) {
    mapSvg.addEventListener("click", (e) => {
      const m = e.target.closest("[data-map-marker]");
      if (!m) return;
      activeMarkerId = m.getAttribute("data-map-marker");
      renderThreatMap();
    });
  }

  // Timeline
  const timelineEl = document.getElementById("cyberTimelineList");
  if (timelineEl) {
    timelineEl.innerHTML = LAB.timeline
      .map(
        (t) => `
        <div class="cyber-tl-item">
          <div class="cyber-tl-top">
            <span class="cyber-tl-date">${esc(t.date)}</span>
            <span class="cyber-sim-tag">${esc(t.badge)}</span>
          </div>
          <strong>${esc(t.title)}</strong>
          <p>${esc(t.detail)}</p>
        </div>
      `
      )
      .join("");
  }

  // CTF Challenge Arena
  const ctfContainer = document.getElementById("cyberCtfContainer");
  const ctfScoreEl = document.getElementById("cyberCtfScore");
  const ctfBadgesEl = document.getElementById("cyberCtfBadges");
  const ctfResetBtn = document.getElementById("cyberCtfReset");
  const solvedIds = new Set();

  function renderCtf() {
    const totalPts = LAB.ctfPuzzles.reduce((acc, p) => acc + p.points, 0);
    const earnedPts = LAB.ctfPuzzles
      .filter((p) => solvedIds.has(p.id))
      .reduce((acc, p) => acc + p.points, 0);

    if (ctfScoreEl) ctfScoreEl.textContent = `${earnedPts} / ${totalPts} pts`;
    if (ctfBadgesEl) {
      ctfBadgesEl.innerHTML = `
        <span class="cyber-ctf-badge${solvedIds.size >= 1 ? " is-unlocked" : ""}">Recon Rookie (1+)</span>
        <span class="cyber-ctf-badge${solvedIds.size >= 2 ? " is-unlocked" : ""}">Header Hunter (2+)</span>
        <span class="cyber-ctf-badge${solvedIds.size === LAB.ctfPuzzles.length ? " is-unlocked" : ""}">Lab Champion (All)</span>
      `;
    }

    if (ctfContainer) {
      ctfContainer.innerHTML = LAB.ctfPuzzles
        .map((p) => {
          const solved = solvedIds.has(p.id);
          return `
            <div class="cyber-ctf-card">
              <div class="cyber-net-detail-head">
                <strong>${esc(p.title)} (${p.points} pts)</strong>
                <span class="cyber-sim-tag">${solved ? "Solved" : esc(p.category)}</span>
              </div>
              <div style="font-size:0.72rem;color:#334155;">${esc(p.prompt)}</div>
              ${
                solved
                  ? `<div style="font-size:0.71rem;font-weight:700;color:#047857;">&#10003; Verified Flag: ${esc(p.answer)}</div>`
                  : `<div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <input type="text" class="cyber-ctf-input" style="flex:1 1 160px;min-width:0;" data-ctf-input="${esc(p.id)}" placeholder="Enter answer..." aria-label="Answer for ${esc(p.title)}">
                      <button type="button" class="cyber-btn-sm cyber-btn-sm--primary" data-ctf-submit="${esc(p.id)}">Check</button>
                    </div>
                    <div style="font-size:0.66rem;color:#64748b;" data-ctf-msg="${esc(p.id)}">Hint: ${esc(p.hint)}</div>`
              }
            </div>
          `;
        })
        .join("");
    }
  }
  renderCtf();

  if (ctfContainer) {
    ctfContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ctf-submit]");
      if (!btn) return;
      const pid = btn.getAttribute("data-ctf-submit");
      const puzzle = LAB.ctfPuzzles.find((p) => p.id === pid);
      const input = ctfContainer.querySelector(`[data-ctf-input="${pid}"]`);
      const msg = ctfContainer.querySelector(`[data-ctf-msg="${pid}"]`);
      if (!puzzle || !input) return;
      if (input.value.trim().toUpperCase() === puzzle.answer.toUpperCase()) {
        solvedIds.add(pid);
        renderCtf();
      } else if (msg) {
        msg.style.color = "#b91c1c";
        msg.textContent = `Not quite — Hint: ${puzzle.hint}`;
      }
    });
  }

  if (ctfResetBtn) {
    ctfResetBtn.addEventListener("click", () => {
      solvedIds.clear();
      renderCtf();
    });
  }
})();
