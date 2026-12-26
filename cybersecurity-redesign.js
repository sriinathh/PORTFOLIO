/* ============================================================================
   SRINATH.DEV — CYBERSECURITY DASHBOARD ENHANCEMENTS
   Powers:
   - Premium Animated Kali Linux Terminal cycling all 14 real projects
   - Hero 5 quick category chips -> synced with existing focus filters
   - Grid / List layout toggle + automatic 3+3+3+3+2 wide bottom row (#13 & #14)
   - LocalStorage star favorite bookmarks on cards
   - Kali Linux Lab card opens interactive console drawer
   Zero backend changes; zero mutation to window.CYBERSECURITY_DATA; zero <nav> tags.
   ============================================================================ */
(() => {
  'use strict';

  const section = document.getElementById('cybersecurity-projects');
  const data = window.CYBERSECURITY_DATA;
  if (!section || !data || !Array.isArray(data.projects)) return;

  const byId = id => document.getElementById(id);
  const esc = s => String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const cssEsc = v => (window.CSS && typeof window.CSS.escape === 'function')
    ? window.CSS.escape(v)
    : String(v).replace(/["\\]/g, '\\$&');

  const gridEl = byId('cyberProjectGrid');
  const STAR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>';

  // ==========================================================================
  // 1. PREMIUM ANIMATED KALI LINUX TERMINAL (CYCLES ALL 14 REAL PROJECTS)
  // ==========================================================================
  const screenEl = byId('csHeroTermScreen');
  const counterEl = byId('csHeroTermCounter');
  const pauseBtn = byId('csHeroTermPause');
  const nextBtn = byId('csHeroTermNext');

  const projects = data.projects;
  let projIdx = 0;
  let paused = false;
  let timerId = null;
  const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function pad2(n) { return String(n).padStart(2, '0'); }

  function renderTermStatic(p, idx) {
    if (!screenEl || !p) return;
    const stack = (p.technologies || []).slice(0, 4).join(' · ') || 'Security Tool';
    const cat = p.category || 'Cybersecurity';
    screenEl.innerHTML = [
      `<div class="cs-t-line"><span class="cs-t-prompt">srinath@kali</span>:<span class="cs-t-path">~</span>$ <span class="cs-t-cmd">./launch-security-workspace</span></div>`,
      `<div class="cs-t-line"><span class="cs-t-info">[+]</span> Initializing Kali Linux environment...</div>`,
      `<div class="cs-t-line"><span class="cs-t-ok">[&#10003;]</span> Security workspace ready (${projects.length} modules)</div>`,
      `<div class="cs-t-line"><span class="cs-t-info">[+]</span> Loading project: <span class="cs-t-proj">${esc(p.name)}</span></div>`,
      `<div class="cs-t-line"><span class="cs-t-ok">[&#10003;]</span> ${esc(cat)} module loaded</div>`,
      `<div class="cs-t-line"><span class="cs-t-dim">[#] Stack:</span> <span class="cs-t-cmd">${esc(stack)}</span></div>`,
      `<div class="cs-t-line"><span class="cs-t-prompt">srinath@kali</span>:<span class="cs-t-path">~/projects</span>$ <span class="cs-t-cursor" aria-hidden="true"></span></div>`
    ].join('');
    if (counterEl) counterEl.textContent = `${pad2(idx + 1)} / ${pad2(projects.length)}`;
  }

  function clearTimer() {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function runProjectSequence(idx) {
    clearTimer();
    const p = projects[idx];
    if (!screenEl || !p) return;
    if (counterEl) counterEl.textContent = `${pad2(idx + 1)} / ${pad2(projects.length)}`;

    if (reducedMotion) {
      renderTermStatic(p, idx);
      return;
    }

    const stack = (p.technologies || []).slice(0, 4).join(' · ') || 'Security Tool';
    const cat = p.category || 'Cybersecurity';
    const cmdText = './launch-security-workspace';
    const lines = [
      `<span class="cs-t-info">[+]</span> Initializing Kali Linux environment...`,
      `<span class="cs-t-ok">[&#10003;]</span> Security workspace ready (${projects.length} modules)`,
      `<span class="cs-t-info">[+]</span> Loading project: <span class="cs-t-proj">${esc(p.name)}</span>`,
      `<span class="cs-t-ok">[&#10003;]</span> ${esc(cat)} module loaded`,
      `<span class="cs-t-dim">[#] Stack:</span> <span class="cs-t-cmd">${esc(stack)}</span>`,
      `<span class="cs-t-prompt">srinath@kali</span>:<span class="cs-t-path">~/projects</span>$ <span class="cs-t-cursor" aria-hidden="true"></span>`
    ];

    screenEl.innerHTML = `<div class="cs-t-line"><span class="cs-t-prompt">srinath@kali</span>:<span class="cs-t-path">~</span>$ <span class="cs-t-cmd" id="csLiveCmd"></span><span class="cs-t-cursor" id="csLiveCur" aria-hidden="true"></span></div>`;
    const cmdEl = byId('csLiveCmd');
    const curEl = byId('csLiveCur');
    let charPos = 0;

    function typeCmd() {
      if (paused) return;
      if (charPos < cmdText.length && cmdEl) {
        cmdEl.textContent += cmdText[charPos++];
        timerId = setTimeout(typeCmd, 28);
      } else {
        if (curEl) curEl.style.display = 'none';
        let lineIdx = 0;
        const appendNext = () => {
          if (paused) return;
          if (lineIdx < lines.length) {
            const div = document.createElement('div');
            div.className = 'cs-t-line';
            div.innerHTML = lines[lineIdx++];
            screenEl.appendChild(div);
            timerId = setTimeout(appendNext, lineIdx === 3 ? 420 : 280);
          } else {
            timerId = setTimeout(() => {
              if (!paused) {
                projIdx = (projIdx + 1) % projects.length;
                runProjectSequence(projIdx);
              }
            }, 2200);
          }
        };
        timerId = setTimeout(appendNext, 220);
      }
    }

    timerId = setTimeout(typeCmd, 180);
  }

  if (screenEl && projects.length > 0) {
    // Immediate first frame so terminal never appears empty on load
    renderTermStatic(projects[0], 0);
    if (!reducedMotion) {
      timerId = setTimeout(() => runProjectSequence(0), 1200);
    }
  }

  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
    if (paused) clearTimer();
    else runProjectSequence(projIdx);
  });

  nextBtn?.addEventListener('click', () => {
    projIdx = (projIdx + 1) % projects.length;
    if (paused) renderTermStatic(projects[projIdx], projIdx);
    else runProjectSequence(projIdx);
  });

  // ==========================================================================
  // 2. HERO 5 QUICK CATEGORY CHIPS -> REUSE EXISTING FOCUS/FILTER BUTTONS
  // ==========================================================================
  section.querySelectorAll('[data-cs-hero-focus]').forEach(btn => {
    btn.addEventListener('click', () => {
      const fid = btn.dataset.csHeroFocus;
      const target = section.querySelector(`[data-cyber-focus="${cssEsc(fid)}"]`)
        || section.querySelector(`[data-cyber-filter="${cssEsc(fid)}"]`);
      if (target) {
        target.click();
        gridEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Kali Linux Lab card opens the interactive terminal drawer cleanly
  byId('csKaliLabCard')?.addEventListener('click', () => {
    const details = byId('csTermDrawer');
    if (details) {
      details.open = true;
      const input = byId('cyberTerminalInput');
      details.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (input) setTimeout(() => input.focus(), 260);
    }
  });

  // Quick command chips inside the Interactive Security Terminal
  section.querySelectorAll('[data-cs-cmd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.csCmd;
      const input = byId('cyberTerminalInput');
      const form = byId('cyberTerminalForm');
      if (!input || !form) return;
      input.value = cmd;
      if (typeof form.requestSubmit === 'function') form.requestSubmit();
      else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
  });

  // ==========================================================================
  // 3. GRID / LIST VIEW TOGGLE
  // ==========================================================================
  const viewBtns = Array.from(section.querySelectorAll('[data-cs-view]'));
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.csView;
      viewBtns.forEach(b => {
        const active = b.dataset.csView === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      gridEl?.classList.toggle('is-list-view', mode === 'list');
    });
  });

  // ==========================================================================
  // 4. AUTOMATIC 3+3+3+3+2 WIDE CARDS + FAVORITE STAR BOOKMARKS
  // ==========================================================================
  const FAV_KEY = 'srinathCyberFavs';
  let favs = new Set();
  try { favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')); } catch (e) {}

  function enhanceCards() {
    if (!gridEl) return;
    const cards = Array.from(gridEl.querySelectorAll('.cyber-card'));
    const useWideTail = cards.length === 14;

    cards.forEach((card, idx) => {
      card.classList.toggle('is-wide-card', useWideTail && idx >= 12);
      if (card.querySelector('.cs-fav-btn')) return;
      const preview = card.querySelector('[data-cyber-preview]');
      const pid = preview ? preview.getAttribute('data-cyber-preview') : '';
      if (!pid) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cs-fav-btn${favs.has(pid) ? ' is-saved' : ''}`;
      btn.setAttribute('aria-label', `${favs.has(pid) ? 'Remove bookmark for' : 'Bookmark'} ${pid}`);
      btn.setAttribute('aria-pressed', String(favs.has(pid)));
      btn.innerHTML = STAR_SVG;
      btn.addEventListener('click', () => {
        if (favs.has(pid)) favs.delete(pid); else favs.add(pid);
        try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch (e) {}
        const saved = favs.has(pid);
        btn.classList.toggle('is-saved', saved);
        btn.setAttribute('aria-pressed', String(saved));
      });
      card.appendChild(btn);
    });
  }

  enhanceCards();
  if (gridEl && 'MutationObserver' in window) {
    new MutationObserver(enhanceCards).observe(gridEl, { childList: true });
  }

  // ==========================================================================
  // 5. GUARANTEE DYNAMIC COUNTERS & TOOL BARS NEVER GET STUCK AT 0 ON MOBILE
  // ==========================================================================
  function syncDynamicMetrics() {
    section.querySelectorAll('[data-cyber-count]').forEach(el => {
      const target = el.getAttribute('data-cyber-count');
      if (target !== null && target !== '' && el.textContent.trim() === '0' && target !== '0') {
        el.textContent = target;
      }
    });
    section.querySelectorAll('[data-cyber-fill]').forEach(bar => {
      const pct = Number(bar.getAttribute('data-cyber-fill')) || 0;
      if (!bar.style.width || bar.style.width === '0%') {
        bar.style.width = `${pct}%`;
      }
    });
  }

  syncDynamicMetrics();
  setTimeout(syncDynamicMetrics, 400);
  setTimeout(syncDynamicMetrics, 1200);
  window.addEventListener('scroll', syncDynamicMetrics, { passive: true, once: true });
})();
