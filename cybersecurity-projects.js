/* ============================================================================
   CYBERSECURITY & ETHICAL HACKING PROJECTS — INTERACTIVE CONTROLLER
   ============================================================================ */
(() => {
  const DATA = window.CYBERSECURITY_DATA;
  const SECTION = document.getElementById("cybersecurity-projects");
  if (!DATA || !SECTION) return;

  const ICONS = {
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
    bug: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="8" height="14" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/><path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/><path d="m10 4 1 2"/><path d="m14 4-1 2"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>`,
    cog: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4a2 2 0 0 1-2-2V5h4"/><path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><path d="M12 16v4"/><path d="M8 20h8"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    brain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2z"/></svg>`,
    network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4"/><path d="M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.86-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    flask: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3.5L14 8V2"/><line x1="8.5" y1="2" x2="15.5" y2="2"/><line x1="7" y1="15" x2="17" y2="15"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"/></svg>`,
    activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    "shield-bug": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="2.5"/><path d="M12 13.5V16"/><path d="m9.5 9 1.1 1"/><path d="m14.5 9-1.1 1"/></svg>`,
    "mail-shield": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="8" y="9" width="8" height="6" rx="1"/><path d="m8 10 4 2.5L16 10"/></svg>`,
    radar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 17 7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
    "check-shield": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    ports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h2v2H7zM11 9h2v2h-2zM15 9h2v2h-2zM7 14h10"/></svg>`,
    "layers-lock": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.4" fill="currentColor"/></svg>`,
    "globe-lock": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13 13 0 0 1 0 18"/><path d="M12 3a13 13 0 0 0 0 18"/></svg>`,
    hash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>`,
    vault: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1M12 15v1M8 12h1M15 12h1"/></svg>`,
    "search-user": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><circle cx="11" cy="9.5" r="2"/><path d="M7.8 14.5a3.8 3.8 0 0 1 6.4 0"/></svg>`
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isRealScreenshotUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith("CLOUDINARY_IMAGE_URL")) return false;
    return /^https?:\/\//i.test(trimmed) || /^(\.\/|\/|assets\/|data:image\/)/i.test(trimmed);
  }

  // Dynamic portfolio totals are computed directly from the project data.
  const uniqueToolsSet = new Set();
  const uniqueCategoriesSet = new Set();
  const categoryCounts = new Map();
  const techCounts = new Map();
  let completedCount = 0;
  let inProgressCount = 0;

  DATA.projects.forEach((p) => {
    if (p.status === "Completed") completedCount += 1;
    else inProgressCount += 1;

    (p.technologies || []).forEach((t) => {
      uniqueToolsSet.add(t);
      techCounts.set(t, (techCounts.get(t) || 0) + 1);
    });
    if (p.category) {
      uniqueCategoriesSet.add(p.category);
      categoryCounts.set(p.category, (categoryCounts.get(p.category) || 0) + 1);
    }
  });

  const stats = {
    projects: DATA.projects.length,
    completed: completedCount,
    inProgress: inProgressCount,
    tools: uniqueToolsSet.size,
    labs: (DATA.labEnvironments || []).length,
    categories: uniqueCategoriesSet.size
  };

  // State
  const state = {
    activeFilter: "All Projects",
    activeFocusArea: null,
    searchQuery: ""
  };

  // Elements
  const focusListEl = document.getElementById("cyberFocusList");
  const filterTabsEl = document.getElementById("cyberFilterTabs");
  const searchInputEl = document.getElementById("cyberSearchInput");
  const searchClearEl = document.getElementById("cyberSearchClear");
  const searchKbdEl = document.getElementById("cyberSearchKbd");
  const resultsMetaEl = document.getElementById("cyberResultsMeta");
  const gridEl = document.getElementById("cyberProjectGrid");
  const metricsEl = document.getElementById("cyberMetricsGrid");
  const toolsListEl = document.getElementById("cyberToolsList");
  const activityListEl = document.getElementById("cyberActivityList");
  const highlightsEl = document.getElementById("cyberHighlightsStats");

  // Modal Elements
  const modalBackdrop = document.getElementById("cyberPreviewModal");
  const modalTitle = document.getElementById("cyberModalTitle");
  const modalSubtitle = document.getElementById("cyberModalSubtitle");
  const modalCounter = document.getElementById("cyberModalCounter");
  const modalStage = document.getElementById("cyberModalStage");
  const modalDots = document.getElementById("cyberModalDots");
  const modalCloseBtn = document.getElementById("cyberModalClose");
  const modalPrevBtn = document.getElementById("cyberModalPrev");
  const modalNextBtn = document.getElementById("cyberModalNext");
  const modalGithubLink = document.getElementById("cyberModalGithub");
  const modalDemoLink = document.getElementById("cyberModalDemo");

  let modalState = { project: null, index: 0 };

  function matchesFilterTab(project, filterId) {
    if (!filterId || filterId === "All Projects") return true;
    return (
      project.category === filterId ||
      (project.filters || []).includes(filterId) ||
      (project.focusAreas || []).includes(filterId)
    );
  }

  function matchesFocusArea(project, areaId) {
    if (!areaId || areaId === "All Projects") return true;
    return (
      (project.focusAreas || []).includes(areaId) ||
      (project.filters || []).includes(areaId) ||
      project.category === areaId
    );
  }

  function getFilteredProjects() {
    const q = state.searchQuery.trim().toLowerCase();
    return DATA.projects.filter((project) => {
      if (state.activeFocusArea && !matchesFocusArea(project, state.activeFocusArea)) {
        return false;
      }
      if (!state.activeFocusArea && !matchesFilterTab(project, state.activeFilter)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        project.name,
        project.subtitle,
        project.description,
        project.category,
        ...(project.technologies || []),
        ...(project.focusAreas || []),
        ...(project.filters || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderFocusSidebar() {
    if (!focusListEl) return;
    focusListEl.innerHTML = DATA.focusAreas
      .map((area) => {
        const count = DATA.projects.filter((p) => matchesFocusArea(p, area.id)).length;
        const active = state.activeFocusArea === area.id;
        return `
          <button
            type="button"
            class="cyber-focus-btn${active ? " is-active" : ""}"
            data-cyber-focus="${escapeHtml(area.id)}"
            aria-pressed="${active ? "true" : "false"}"
          >
            <span class="cyber-focus-btn-main">
              ${ICONS[area.icon] || ICONS.shield}
              <span class="cyber-focus-label">${escapeHtml(area.label)}</span>
            </span>
            <span class="cyber-focus-count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderFilterTabs() {
    if (!filterTabsEl) return;
    filterTabsEl.innerHTML = DATA.filterTabs
      .map((tab) => {
        const count = DATA.projects.filter((p) => matchesFilterTab(p, tab.id)).length;
        const active = !state.activeFocusArea && state.activeFilter === tab.id;
        return `
          <button
            type="button"
            class="cyber-filter-chip${active ? " is-active" : ""}"
            data-cyber-filter="${escapeHtml(tab.id)}"
            aria-pressed="${active ? "true" : "false"}"
          >
            ${ICONS[tab.icon] || ICONS.layers}
            <span>${escapeHtml(tab.label)}</span>
            <span class="cyber-chip-count">(${count})</span>
          </button>
        `;
      })
      .join("");
  }

  function renderProjectSquareThumb(project) {
    const iconSvg = ICONS[project.iconKey] || ICONS.shield;
    const theme = escapeHtml(project.iconTheme || "blue");
    const hasShot = Boolean(project.screenshots && project.screenshots.some(isRealScreenshotUrl));

    if (project.iconUrl) {
      return `
        <button
          type="button"
          class="cyber-card-square cyber-icon-${theme}"
          data-cyber-preview="${escapeHtml(project.id)}"
          aria-label="${hasShot ? `Preview screenshot for ${escapeHtml(project.name)}` : `Open preview placeholder for ${escapeHtml(project.name)}`}"
          title="${hasShot ? "Click to preview screenshot" : "Preview coming soon"}"
        >
          <img
            class="cyber-square-cdn-icon"
            src="${escapeHtml(project.iconUrl)}"
            alt=""
            loading="lazy"
            decoding="async"
          >
          ${hasShot ? `<span class="cyber-square-play" aria-hidden="true">${ICONS.play}</span>` : ""}
        </button>
      `;
    }

    return `
      <button
        type="button"
        class="cyber-card-square cyber-icon-${theme}"
        data-cyber-preview="${escapeHtml(project.id)}"
        aria-label="${hasShot ? `Preview screenshot for ${escapeHtml(project.name)}` : `Open preview placeholder for ${escapeHtml(project.name)}`}"
        title="${hasShot ? "Click to preview screenshot" : "Preview coming soon"}"
      >
        <span class="cyber-square-glyph" aria-hidden="true">${iconSvg}</span>
        ${hasShot ? `<span class="cyber-square-play" aria-hidden="true">${ICONS.play}</span>` : ""}
      </button>
    `;
  }

  function renderProjects() {
    if (!gridEl) return;
    const filtered = getFilteredProjects();
    const isFiltered = Boolean(
      state.activeFocusArea ||
        state.activeFilter !== "All Projects" ||
        state.searchQuery.trim()
    );

    if (resultsMetaEl) {
      const label = state.activeFocusArea
        ? `Focus Area: ${state.activeFocusArea}`
        : state.activeFilter;
      resultsMetaEl.innerHTML = `
        <span>Showing <strong>${filtered.length}</strong> of ${DATA.projects.length} projects &middot; ${escapeHtml(label)}</span>
        ${isFiltered ? `<button type="button" class="cyber-reset-btn" id="cyberResetFilters">Reset filters</button>` : ""}
      `;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="cyber-empty-state">
          ${ICONS.search}
          <h3>No matching security projects</h3>
          <p>Try clearing your search term or switching to a different focus area.</p>
          <button type="button" class="cyber-btn-demo" id="cyberEmptyReset">Show All ${DATA.projects.length} Projects</button>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered
      .map((project, idx) => {
        const hasGithub = Boolean(project.github && /^https?:\/\//i.test(project.github));
        const hasLiveDemo = Boolean(project.liveDemo && /^https?:\/\//i.test(project.liveDemo));
        const shotCount = (project.screenshots || []).length;
        const delay = Math.min(idx * 35, 320);
        const visibleTech = (project.technologies || []).slice(0, 4);
        const statusSlug = (project.status || "Completed").toLowerCase().replace(/\s+/g, "-");
        return `
          <article class="cyber-card${project.featured ? " is-featured" : ""}" style="transition-delay:${delay}ms">
            ${project.featured ? `<span class="cyber-featured-ribbon">${ICONS.star.replace("<svg ", '<svg width="10" height="10" ')} Featured</span>` : ""}

            <div class="cyber-card-main">
              ${renderProjectSquareThumb(project)}

              <div class="cyber-card-body">
                <div class="cyber-card-title-row">
                  <div class="cyber-card-titles">
                    <div class="cyber-card-heading-line">
                      <span class="cyber-card-idx">#${escapeHtml(project.number)}</span>
                      <h3 class="cyber-card-title">${escapeHtml(project.name)}</h3>
                      <span class="cyber-status-pill cyber-status-${escapeHtml(statusSlug)}">${
                        project.status === "Completed"
                          ? "LIVE"
                          : project.status === "In Development"
                            ? "IN DEV"
                            : "PLANNED"
                      }</span>
                    </div>
                    <p class="cyber-card-subtitle">${escapeHtml(project.subtitle)}</p>
                  </div>
                  ${
                    hasGithub
                      ? `<a class="cyber-ext-link" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.name)} repository on GitHub" title="Open repository">${ICONS.external}</a>`
                      : ""
                  }
                </div>

                <p class="cyber-card-desc">${escapeHtml(project.description)}</p>

                <div class="cyber-tech-list" aria-label="Technologies used">
                  ${visibleTech
                    .map((tech) => `<span class="cyber-tech-badge">${escapeHtml(tech)}</span>`)
                    .join("")}
                </div>
              </div>
            </div>

            <div class="cyber-card-actions">
              ${
                hasGithub
                  ? `<a class="cyber-btn-github" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer">
                      ${ICONS.github}
                      <span>GitHub</span>
                    </a>`
                  : `<span class="cyber-btn-planned" aria-label="${escapeHtml(project.status)} project — repository not yet published">
                      ${ICONS.cog}
                      <span>${escapeHtml(project.status)} &middot; Repo Pending</span>
                    </span>`
              }
              ${
                hasLiveDemo
                  ? `<a class="cyber-btn-demo" href="${escapeHtml(project.liveDemo)}" target="_blank" rel="noopener noreferrer">
                      ${ICONS.external}
                      <span>Live Demo</span>
                    </a>`
                  : ""
              }
              <button
                type="button"
                class="cyber-btn-preview"
                data-cyber-preview="${escapeHtml(project.id)}"
                aria-label="Preview ${escapeHtml(project.name)}${shotCount ? ` (${shotCount} ${shotCount === 1 ? "image" : "images"})` : " (overview)"}"
                title="Preview project"
              >
                ${ICONS.play}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    // Attach graceful image error fallback on compact square thumbnails
    gridEl.querySelectorAll(".cyber-card-square img").forEach((img) => {
      img.addEventListener("error", () => {
        const btn = img.closest(".cyber-card-square");
        if (!btn) return;
        const pid = btn.getAttribute("data-cyber-preview");
        const project = DATA.projects.find((p) => p.id === pid);
        const iconSvg = ICONS[(project && project.iconKey) || "shield"] || ICONS.shield;
        btn.innerHTML = `<span class="cyber-square-glyph" aria-hidden="true">${iconSvg}</span>`;
      });
    });

    requestAnimationFrame(() => {
      gridEl.querySelectorAll(".cyber-card").forEach((card) => {
        card.classList.add("is-revealed");
      });
    });
  }

  function renderDashboard() {
    if (metricsEl) {
      metricsEl.innerHTML = `
        <div class="cyber-metric-card">
          ${ICONS.layers}
          <strong class="cyber-metric-value" data-cyber-count="${stats.projects}">0</strong>
          <span class="cyber-metric-label">Projects</span>
        </div>
        <div class="cyber-metric-card">
          ${ICONS.shield}
          <strong class="cyber-metric-value" data-cyber-count="${stats.completed}">0</strong>
          <span class="cyber-metric-label">Completed</span>
        </div>
        <div class="cyber-metric-card">
          ${ICONS.target}
          <strong class="cyber-metric-value" data-cyber-count="${stats.inProgress}">0</strong>
          <span class="cyber-metric-label">In Dev / Plan</span>
        </div>
        <div class="cyber-metric-card">
          ${ICONS.bolt}
          <strong class="cyber-metric-value" data-cyber-count="${stats.categories}">0</strong>
          <span class="cyber-metric-label">Categories</span>
        </div>
      `;
    }

    if (toolsListEl) {
      toolsListEl.innerHTML = (DATA.toolFamiliarity || [])
        .map(
          (tool) => `
          <div class="cyber-tool-row">
            <div class="cyber-tool-meta">
              <strong>${escapeHtml(tool.name)}</strong>
              <span>${tool.level}%</span>
            </div>
            <div class="cyber-tool-track" role="progressbar" aria-label="${escapeHtml(tool.name)} familiarity: ${tool.level}%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${tool.level}">
              <div class="cyber-tool-fill cyber-tone-${escapeHtml(tool.tone || "blue")}" data-cyber-fill="${tool.level}"></div>
            </div>
          </div>
        `
        )
        .join("");
    }

    if (activityListEl) {
      activityListEl.innerHTML = (DATA.recentActivity || [])
        .map((item) => {
          const inner = `
            <div class="cyber-activity-left">
              <span class="cyber-activity-dot" aria-hidden="true"></span>
              <div class="cyber-activity-copy">
                <strong>${escapeHtml(item.project)}</strong>
                <span>${escapeHtml(item.summary)}</span>
              </div>
            </div>
            <span class="cyber-activity-date">${escapeHtml(item.date)}</span>
          `;
          if (item.url && /^https?:\/\//i.test(item.url)) {
            return `<a class="cyber-activity-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
          }
          return `<div class="cyber-activity-item is-static">${inner}</div>`;
        })
        .join("");
    }

    if (highlightsEl) {
      const toolCount = (DATA.toolFamiliarity || []).length;
      highlightsEl.innerHTML = `
        <div class="cyber-highlight-stat">
          <span class="cyber-highlight-icon">${ICONS.code}</span>
          <div class="cyber-highlight-copy">
            <strong data-cyber-count="${stats.projects}">0</strong>
            <span>Total Projects</span>
          </div>
        </div>
        <div class="cyber-highlight-stat">
          <span class="cyber-highlight-icon">${ICONS.shield}</span>
          <div class="cyber-highlight-copy">
            <strong data-cyber-count="${stats.completed}">0</strong>
            <span>Completed Projects</span>
          </div>
        </div>
        <div class="cyber-highlight-stat">
          <span class="cyber-highlight-icon">${ICONS.cog}</span>
          <div class="cyber-highlight-copy">
            <strong data-cyber-count="${stats.inProgress}">0</strong>
            <span>Planned / In Dev</span>
          </div>
        </div>
        <div class="cyber-highlight-stat">
          <span class="cyber-highlight-icon">${ICONS.bolt}</span>
          <div class="cyber-highlight-copy">
            <strong data-cyber-count="${toolCount}">0</strong>
            <span>Tools Listed</span>
          </div>
        </div>
        <div class="cyber-highlight-stat">
          <span class="cyber-highlight-icon">${ICONS.flask}</span>
          <div class="cyber-highlight-copy">
            <strong data-cyber-count="${stats.labs}">0</strong>
            <span>Lab Environments</span>
          </div>
        </div>
      `;
    }
  }

  // Animated Counters & Progress Bars when scrolled into view
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let metricsAnimated = false;
  function animateMetrics() {
    if (metricsAnimated) return;
    metricsAnimated = true;

    SECTION.querySelectorAll("[data-cyber-fill]").forEach((bar) => {
      const pct = Number(bar.getAttribute("data-cyber-fill")) || 0;
      bar.style.width = `${pct}%`;
    });

    SECTION.querySelectorAll("[data-cyber-count]").forEach((el) => {
      const target = Number(el.getAttribute("data-cyber-count")) || 0;
      if (prefersReducedMotion) {
        el.textContent = String(target);
        return;
      }
      const duration = 900;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Animated Kali Linux terminal typing loop
  function startTerminalTyping() {
    const cmdEl = document.getElementById("cyberTermCmd");
    const linesEl = document.getElementById("cyberTermLines");
    const titleEl = document.getElementById("cyberTermTitle");
    if (!cmdEl || !linesEl) return;

    const commands = (DATA.projects || []).map((project) => {
      const slug = (project.name || "project")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      return {
        title: project.name,
        cmd: `${slug} --audit --portfolio`,
        steps: [
          "Reconnaissance",
          "Vulnerability Scan",
          "Exploitation",
          "Post Exploitation",
          "Reporting"
        ]
      };
    });

    if (!commands.length) return;

    if (prefersReducedMotion) {
      const first = commands[0];
      cmdEl.textContent = first.cmd;
      if (titleEl) titleEl.textContent = `srinath@kali: ~/${first.title}`;
      linesEl.innerHTML = first.steps
        .map((text) => `<li class="is-shown"><span class="cyber-term-check">&#10003;</span><span>${escapeHtml(text)}</span></li>`)
        .join("");
      return;
    }

    let cmdIdx = 0;
    let cancelled = false;

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function runLoop() {
      while (!cancelled) {
        const current = commands[cmdIdx % commands.length];
        cmdEl.textContent = "";
        if (titleEl) titleEl.textContent = `srinath@kali: ~/${current.title}`;
        linesEl.innerHTML = current.steps
          .map(
            (text) =>
              `<li><span class="cyber-term-check">&#10003;</span><span>${escapeHtml(text)}</span></li>`
          )
          .join("");

        for (let i = 0; i < current.cmd.length; i += 1) {
          if (cancelled) return;
          cmdEl.textContent += current.cmd[i];
          await sleep(34);
        }

        const listItems = Array.from(linesEl.querySelectorAll("li"));
        for (let i = 0; i < listItems.length; i += 1) {
          if (cancelled) return;
          listItems[i].classList.add("is-shown", "is-active");
          if (i > 0) listItems[i - 1].classList.remove("is-active");
          await sleep(520);
        }
        if (listItems.length) listItems[listItems.length - 1].classList.remove("is-active");
        await sleep(2400);
        cmdIdx += 1;
      }
    }

    runLoop();
    window.addEventListener("beforeunload", () => {
      cancelled = true;
    });
  }

  function initSecurityTools() {
    const terminalOutput = document.getElementById("cyberTerminalOutput");
    const terminalForm = document.getElementById("cyberTerminalForm");
    const terminalInput = document.getElementById("cyberTerminalInput");
    const demoButton = document.getElementById("cyberTerminalDemo");
    const examplesButton = document.getElementById("cyberTerminalExamples");
    const clearButton = document.getElementById("cyberTerminalClear");
    const commandHistory = [];
    let historyIndex = 0;

    const appendTerminal = (html) => {
      if (!terminalOutput) return;
      terminalOutput.insertAdjacentHTML("beforeend", html);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };

    const projectNames = DATA.projects.map((project) => project.name).join(", ");

    const terminalResponses = {
      help: "Available commands: help, about, projects, skills, tools, clear",
      about: "Srinath.dev cybersecurity lab - defensive tools, OSINT projects, and authorized Kali Linux practice.",
      projects: `Projects: ${projectNames}`,
      skills: "Python, Go, C++, JavaScript, TypeScript, FastAPI, React, Docker, Linux, OSINT, and security analysis.",
      tools: "Kali Linux, Nmap, Burp Suite, Wireshark, OWASP ZAP, Docker, OSV.dev.",
      whoami: "Srinath Potharaju - Full-Stack Developer and Cybersecurity Enthusiast.",
      date: new Date().toLocaleString()
    };

    const executeCommand = (rawCommand) => {
      const command = rawCommand.trim();
      if (!command) return;
      if (commandHistory[commandHistory.length - 1] !== command) commandHistory.push(command);
      historyIndex = commandHistory.length;
      appendTerminal(`<div><span class="cyber-console-prompt">srinath@kali</span><span class="cyber-console-dim">:</span><span class="cyber-console-path">~</span>$ <span class="cyber-console-command">${escapeHtml(command)}</span></div>`);

      const key = command.toLowerCase();
      if (key === "clear") {
        terminalOutput.innerHTML = '<div class="cyber-console-muted">Terminal cleared.</div>';
        return;
      }
      if (terminalResponses[key]) {
        appendTerminal(`<div>${escapeHtml(terminalResponses[key])}</div>`);
        return;
      }
      appendTerminal(`<div class="cyber-console-error">Command not found: ${escapeHtml(command)}. Type help.</div>`);
    };

    if (terminalForm) {
      terminalForm.addEventListener("submit", (event) => {
        event.preventDefault();
        executeCommand(terminalInput.value);
        terminalInput.value = "";
      });
    }

    if (terminalInput) {
      terminalInput.addEventListener("keydown", (event) => {
        if (event.key === "ArrowUp" && commandHistory.length) {
          event.preventDefault();
          historyIndex = Math.max(0, historyIndex - 1);
          terminalInput.value = commandHistory[historyIndex] || "";
        }
        if (event.key === "ArrowDown") {
          event.preventDefault();
          historyIndex = Math.min(commandHistory.length, historyIndex + 1);
          terminalInput.value = commandHistory[historyIndex] || "";
        }
      });
    }

    if (clearButton) {
      clearButton.addEventListener("click", () => {
        terminalOutput.innerHTML = '<div class="cyber-console-muted">Terminal cleared.</div>';
      });
    }

    if (examplesButton) {
      examplesButton.addEventListener("click", () => {
        appendTerminal('<div class="cyber-console-muted">Try: <span>help</span> | <span>about</span> | <span>projects</span> | <span>skills</span> | <span>tools</span></div>');
      });
    }

    if (demoButton) {
      demoButton.addEventListener("click", async () => {
        demoButton.disabled = true;
        const steps = ["help", "about", "projects"];
        for (const step of steps) {
          terminalInput.value = step;
          await new Promise((resolve) => setTimeout(resolve, 260));
          executeCommand(step);
          terminalInput.value = "";
          await new Promise((resolve) => setTimeout(resolve, 520));
        }
        demoButton.disabled = false;
      });
    }

    const assistantChat = document.getElementById("cyberAssistantChat");
    const assistantForm = document.getElementById("cyberAssistantForm");
    const assistantInput = document.getElementById("cyberAssistantInput");
    const assistantClear = document.getElementById("cyberAssistantClear");
    const suggestedQuestions = document.getElementById("cyberSuggestedQuestions");

    const assistantResponses = [
      {
        keys: ["vulnexa", "what is"],
        text: "VULNEXA is a Go-based dependency vulnerability scanner. It checks lockfiles and package manifests against OSV.dev advisories, calculates CVSS scores, and exports structured remediation reports."
      },
      {
        keys: ["osint"],
        text: "OSINT means Open-Source Intelligence: collecting and analyzing publicly available information for authorized investigation. SENTRIX and TraceNet-Sherlock demonstrate structured OSINT workflows."
      },
      {
        keys: ["kali", "linux setup"],
        text: "A Kali Linux lab should remain isolated and authorization-scoped. Use VirtualBox or VMware, enable snapshots, keep the host and guest patched, and verify every target has written permission."
      },
      {
        keys: ["owasp"],
        text: "OWASP Top 10 is a widely used web application risk awareness list. HeaderGuard and PROTECTRA relate to defensive headers, browser posture, TLS, and security controls."
      },
      {
        keys: ["best", "pentest tools", "tools"],
        text: "Strong starting tools include Kali Linux, Nmap, Burp Suite, OWASP ZAP, Wireshark, and Docker. Use them only in controlled labs or with explicit authorization."
      },
      {
        keys: ["explain", "projects"],
        text: `This portfolio includes ${DATA.projects.length} cybersecurity projects, from VULNEXA and SENTRIX to NetScope, HeaderGuard, NOCTRYX, CyberShield SOC, and more. Use the project filters to explore each area.`
      }
    ];

    const appendChat = (role, title, text) => {
      if (!assistantChat) return;
      assistantChat.insertAdjacentHTML("beforeend", `<div class="cyber-chat-message is-${role}"><strong>${escapeHtml(title)}</strong><p>${escapeHtml(text)}</p></div>`);
      assistantChat.scrollTop = assistantChat.scrollHeight;
    };

    const getAssistantResponse = (question) => {
      const lower = question.toLowerCase();
      const match = assistantResponses.find((item) => item.keys.some((key) => lower.includes(key)));
      if (match) return match.text;
      const project = DATA.projects.find((item) => lower.includes(item.name.toLowerCase()));
      if (project) return `${project.name} is ${project.subtitle.toLowerCase()}. ${project.description}`;
      return "I can help explain this portfolio's projects, Kali Linux, OSINT, OWASP, and common pentesting tools. For a project-specific answer, include the project name.";
    };

    const askAssistant = (question) => {
      const text = question.trim();
      if (!text) return;
      appendChat("user", "You", text);
      appendChat("assistant", "Assistant", "Thinking...");
      const messages = assistantChat.querySelectorAll(".cyber-chat-message");
      const typingMessage = messages[messages.length - 1];
      setTimeout(() => {
        if (typingMessage) typingMessage.remove();
        appendChat("assistant", "Assistant", getAssistantResponse(text));
      }, 650);
    };

    if (assistantForm) {
      assistantForm.addEventListener("submit", (event) => {
        event.preventDefault();
        askAssistant(assistantInput.value);
        assistantInput.value = "";
      });
    }

    if (suggestedQuestions) {
      suggestedQuestions.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;
        if (assistantInput) assistantInput.value = button.textContent.trim();
        askAssistant(button.textContent.trim());
      });
    }

    if (assistantClear) {
      assistantClear.addEventListener("click", () => {
        assistantChat.innerHTML = '<div class="cyber-chat-message is-assistant"><strong>Assistant</strong><p>Chat cleared. Ask me about my cybersecurity projects.</p></div>';
      });
    }
  }

  // Modal Preview Logic
  function formatCounter(index, total) {
    const cur = String(index + 1).padStart(2, "0");
    const max = String(total).padStart(2, "0");
    return `${cur} / ${max}`;
  }

  function renderPlaceholderSlide(project, index, total, reason) {
    const iconSvg = ICONS[project.iconKey] || ICONS.shield;
    const isEmpty = !project.screenshots || project.screenshots.length === 0;
    const featuresHtml =
      project.features && project.features.length
        ? `<ul class="cyber-placeholder-features">${project.features
            .map((f) => `<li>&#10003; ${escapeHtml(f)}</li>`)
            .join("")}</ul>`
        : "";
    return `
      <div class="cyber-modal-placeholder">
        <span class="cyber-placeholder-badge">${isEmpty ? escapeHtml(project.status || "Preview Pending") : `Preview ${formatCounter(index, total)}`} &middot; ${escapeHtml(project.category)}</span>
        <div class="cyber-placeholder-icon cyber-icon-${escapeHtml(project.iconTheme || "blue")}" aria-hidden="true">
          ${project.iconUrl ? `<img src="${escapeHtml(project.iconUrl)}" alt="" width="36" height="36" />` : iconSvg}
        </div>
        <h4>${escapeHtml(project.name)}</h4>
        <p>${escapeHtml(reason || project.subtitle)}</p>
        ${featuresHtml}
        <div class="cyber-tech-list" style="justify-content:center;">
          ${(project.technologies || [])
            .map((t) => `<span class="cyber-tech-badge">${escapeHtml(t)}</span>`)
            .join("")}
        </div>
        <span class="cyber-placeholder-hint">${
          project.github
            ? `Screenshot pending &mdash; add URL in cybersecurity-projects-data.js (${escapeHtml(project.id)}.screenshots)`
            : `${escapeHtml(project.status)} project &mdash; repository and screenshots will be added once published`
        }</span>
      </div>
    `;
  }

  function renderModalSlide() {
    const { project, index } = modalState;
    if (!project || !modalStage) return;

    const realShots = (project.screenshots || []).filter(isRealScreenshotUrl);
    const total = realShots.length;

    if (total === 0) {
      if (modalCounter) modalCounter.textContent = "00 / 00";
      if (modalPrevBtn) modalPrevBtn.disabled = true;
      if (modalNextBtn) modalNextBtn.disabled = true;
      modalStage.innerHTML = renderPlaceholderSlide(project, 0, 0, project.description);
      if (modalDots) modalDots.innerHTML = "";
      return;
    }

    const safeIndex = Math.min(Math.max(index, 0), total - 1);
    modalState.index = safeIndex;
    const url = realShots[safeIndex];

    if (modalCounter) modalCounter.textContent = formatCounter(safeIndex, total);
    if (modalPrevBtn) modalPrevBtn.disabled = total <= 1;
    if (modalNextBtn) modalNextBtn.disabled = total <= 1;

    const img = document.createElement("img");
    img.className = "cyber-modal-image";
    img.src = url;
    img.alt = `${project.name} screenshot ${safeIndex + 1} of ${total}`;
    img.addEventListener("error", () => {
      modalStage.innerHTML = renderPlaceholderSlide(
        project,
        safeIndex,
        total,
        "Screenshot could not be loaded. Verify the Cloudinary URL is publicly accessible."
      );
    });
    modalStage.innerHTML = "";
    modalStage.appendChild(img);

    if (modalDots) {
      modalDots.innerHTML =
        total > 1
          ? realShots
              .map(
                (_, i) =>
                  `<button type="button" class="cyber-modal-dot${i === safeIndex ? " is-active" : ""}" data-cyber-slide="${i}" aria-label="Go to slide ${i + 1}"></button>`
              )
              .join("")
          : "";
    }
  }

  function openModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project || !modalBackdrop) return;

    modalState = { project, index: 0 };
    if (modalTitle) modalTitle.textContent = project.name;
    if (modalSubtitle) modalSubtitle.textContent = project.subtitle;
    if (modalGithubLink) {
      const hasGithub = Boolean(project.github && /^https?:\/\//i.test(project.github));
      modalGithubLink.hidden = !hasGithub;
      if (hasGithub) modalGithubLink.href = project.github;
    }

    if (modalDemoLink) {
      const hasLiveDemo = Boolean(project.liveDemo && /^https?:\/\//i.test(project.liveDemo));
      modalDemoLink.hidden = !hasLiveDemo;
      if (hasLiveDemo) modalDemoLink.href = project.liveDemo;
    }

    renderModalSlide();
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains("is-open")) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalState = { project: null, index: 0 };
  }

  function stepModal(delta) {
    if (!modalState.project) return;
    const realShots = (modalState.project.screenshots || []).filter(isRealScreenshotUrl);
    const total = realShots.length;
    if (total <= 1) return;
    modalState.index = (modalState.index + delta + total) % total;
    renderModalSlide();
  }

  function resetAllFilters() {
    state.activeFilter = "All Projects";
    state.activeFocusArea = null;
    state.searchQuery = "";
    if (searchInputEl) searchInputEl.value = "";
    updateSearchAffordance();
    renderFocusSidebar();
    renderFilterTabs();
    renderProjects();
  }

  function updateSearchAffordance() {
    const hasText = Boolean(searchInputEl && searchInputEl.value.trim());
    if (searchClearEl) searchClearEl.hidden = !hasText;
    if (searchKbdEl) searchKbdEl.hidden = hasText;
  }

  // Event Delegation
  SECTION.addEventListener("click", (event) => {
    const summaryBtn = event.target.closest("[data-cyber-summary]");
    if (summaryBtn) {
      const areaId = summaryBtn.getAttribute("data-cyber-summary");
      state.activeFocusArea = areaId === "All Projects" ? null : areaId;
      if (state.activeFocusArea) state.activeFilter = "All Projects";
      renderFocusSidebar();
      renderFilterTabs();
      renderProjects();
      return;
    }

    const focusBtn = event.target.closest("[data-cyber-focus]");
    if (focusBtn) {
      const areaId = focusBtn.getAttribute("data-cyber-focus");
      state.activeFocusArea = state.activeFocusArea === areaId ? null : areaId;
      if (state.activeFocusArea) state.activeFilter = "All Projects";
      renderFocusSidebar();
      renderFilterTabs();
      renderProjects();
      return;
    }

    const filterBtn = event.target.closest("[data-cyber-filter]");
    if (filterBtn) {
      state.activeFocusArea = null;
      state.activeFilter = filterBtn.getAttribute("data-cyber-filter") || "All Projects";
      renderFocusSidebar();
      renderFilterTabs();
      renderProjects();
      return;
    }

    const previewBtn = event.target.closest("[data-cyber-preview]");
    if (previewBtn) {
      openModal(previewBtn.getAttribute("data-cyber-preview"));
      return;
    }

    if (event.target.closest("#cyberResetFilters") || event.target.closest("#cyberEmptyReset")) {
      resetAllFilters();
    }
  });

  const viewAllBtn = document.getElementById("cyberViewAll");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      resetAllFilters();
      document.getElementById("cyberProjectGrid")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (searchInputEl) {
    searchInputEl.addEventListener("input", () => {
      state.searchQuery = searchInputEl.value;
      updateSearchAffordance();
      renderProjects();
    });
  }

  if (searchClearEl) {
    searchClearEl.addEventListener("click", () => {
      state.searchQuery = "";
      if (searchInputEl) {
        searchInputEl.value = "";
        searchInputEl.focus();
      }
      updateSearchAffordance();
      renderProjects();
    });
  }

  // Keyboard shortcuts (Ctrl+K for search, Escape / Left / Right for modal)
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      if (searchInputEl) {
        const rect = SECTION.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          event.preventDefault();
          searchInputEl.focus();
          searchInputEl.select();
        }
      }
      return;
    }

    if (!modalBackdrop || !modalBackdrop.classList.contains("is-open")) return;
    if (event.key === "Escape") closeModal();
    else if (event.key === "ArrowLeft") stepModal(-1);
    else if (event.key === "ArrowRight") stepModal(1);
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => stepModal(-1));
  if (modalNextBtn) modalNextBtn.addEventListener("click", () => stepModal(1));

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }

  if (modalDots) {
    modalDots.addEventListener("click", (event) => {
      const dot = event.target.closest("[data-cyber-slide]");
      if (!dot || !modalState.project) return;
      modalState.index = Number(dot.getAttribute("data-cyber-slide")) || 0;
      renderModalSlide();
    });
  }

  // Mobile swipe navigation inside preview modal
  if (modalStage) {
    let touchStartX = 0;
    let touchStartY = 0;
    modalStage.addEventListener(
      "touchstart",
      (event) => {
        if (!event.changedTouches.length) return;
        touchStartX = event.changedTouches[0].screenX;
        touchStartY = event.changedTouches[0].screenY;
      },
      { passive: true }
    );
    modalStage.addEventListener(
      "touchend",
      (event) => {
        if (!event.changedTouches.length) return;
        const dx = event.changedTouches[0].screenX - touchStartX;
        const dy = event.changedTouches[0].screenY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          stepModal(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  // Lightweight cursor-tracking spotlight on project cards
  if (gridEl && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    gridEl.addEventListener("pointermove", (event) => {
      const card = event.target.closest(".cyber-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  }

  // Initial Render
  renderFocusSidebar();
  renderFilterTabs();
  renderProjects();
  renderDashboard();
  updateSearchAffordance();
  startTerminalTyping();
  initSecurityTools();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateMetrics();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(SECTION);
  } else {
    animateMetrics();
  }
})();
