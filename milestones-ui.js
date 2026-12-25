(() => {
  'use strict';

  const section = document.getElementById('achievements');
  const data = window.srinathMilestones;
  if (!section || !data) return;

  const byId = id => document.getElementById(id);
  const el = {
    stats: byId('milestonesStats'),
    featured: byId('milestonesFeatured'),
    filters: byId('milestonesFilters'),
    collection: byId('milestonesCollection'),
    collectionCount: byId('milestonesCollectionCount'),
    certs: byId('milestonesCertifications'),
    credentialCount: byId('milestonesCredentialCount'),
    timeline: byId('milestonesTimeline'),
    timelineProgress: byId('milestonesTimelineProgress'),
    bottomStrip: byId('milestonesBottomStats'),
    modal: byId('milestonesModal'),
    modalDialog: document.querySelector('.milestones-dialog'),
    modalPreview: byId('milestonesModalPreview'),
    modalEyebrow: byId('milestonesModalEyebrow'),
    modalTitle: byId('milestonesModalTitle'),
    modalDescription: byId('milestonesModalDescription'),
    modalFacts: byId('milestonesModalFacts'),
    modalUnavailable: byId('milestonesModalUnavailable'),
    modalActions: byId('milestonesModalActions')
  };

  const ICONS = {
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4a2 2 0 0 1-2-2V5h4"/><path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><path d="M12 16v4"/><path d="M8 20h8"/></svg>`,
    cert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="12" y2="12"/><circle cx="15" cy="17" r="3"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3.5 3 8.5 3 12 0v-5"/><path d="M22 9v6"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    idCard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M13 10h5m-5 4h3"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
  };

  const ORG_LOGOS = {
    mongodb: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#10b981" d="M12 2c-.6 3.5-5 6.8-5 11.4 0 3.7 2.4 6.5 4.4 7.7v1.8h1.2v-1.8c2-1.2 4.4-4 4.4-7.7C17 8.8 12.6 5.5 12 2z"/><path fill="#047857" d="M12 2v19.1c2-1.2 4.4-4 4.4-7.7C16.4 8.8 12.6 5.5 12 2z"/></svg>`,
    microsoft: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8.5" height="8.5" fill="#f25022"/><rect x="12.5" y="3" width="8.5" height="8.5" fill="#7fba00"/><rect x="3" y="12.5" width="8.5" height="8.5" fill="#00a4ef"/><rect x="12.5" y="12.5" width="8.5" height="8.5" fill="#ffb900"/></svg>`,
    tcs: `<svg viewBox="0 0 40 24" aria-hidden="true"><text x="20" y="17" text-anchor="middle" fill="#e879f9" font-family="Poppins, sans-serif" font-weight="800" font-size="14" letter-spacing="-0.5">tcs</text></svg>`,
    'bits-pilani': `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#1e3a8a" stroke="#f59e0b" stroke-width="1.5"/><path d="M7 15h10l-1-6-4-3-4 3-1 6z" fill="#fbbf24" opacity="0.9"/><circle cx="12" cy="12" r="2.2" fill="#1e3a8a"/></svg>`
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* 1. Statistics */
  if (el.stats) {
    el.stats.innerHTML = data.statistics
      .map(
        stat => `
        <article class="milestones-stat-card" title="${esc(stat.note)}">
          <span class="milestones-stat-icon" aria-hidden="true">${ICONS[stat.iconKey] || ICONS.trophy}</span>
          <div class="milestones-stat-copy">
            <span class="milestones-stat-value" data-target="${stat.value}" data-suffix="${esc(stat.suffix || '')}">0${esc(stat.suffix || '')}</span>
            <span class="milestones-stat-label">${esc(stat.label)}</span>
          </div>
        </article>
      `
      )
      .join('');
  }

  let countersStarted = false;
  const startCounters = () => {
    if (countersStarted || !el.stats) return;
    countersStarted = true;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.stats.querySelectorAll('[data-target]').forEach(node => {
      const target = Number(node.dataset.target);
      const suffix = node.dataset.suffix || '';
      if (reduced || !Number.isFinite(target)) {
        node.textContent = `${target}${suffix}`;
        return;
      }
      const start = performance.now();
      const step = now => {
        const p = Math.min((now - start) / 900, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        node.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };

  if ('IntersectionObserver' in window && el.stats) {
    const obs = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        startCounters();
        obs.disconnect();
      }
    }, { threshold: 0.16 });
    obs.observe(el.stats);
  } else {
    startCounters();
  }

  /* 2. Featured Achievement */
  const feat = data.featured;
  if (el.featured && feat) {
    const plaqueInner = feat.previewFile
      ? `<img src="${esc(feat.previewFile)}" alt="${esc(feat.fullTitle)} certificate" style="width:100%;height:100%;object-fit:cover;border-radius:6px;" loading="lazy">`
      : `<div class="ms-cert-plaque-inner">
          <div class="ms-cert-plaque-topline"><span>Achievement preview</span><span>${esc(feat.date)}</span></div>
          <span class="ms-cert-plaque-emblem" aria-hidden="true">${ICONS.trophy}</span>
          <div class="ms-cert-plaque-org">${esc(feat.issuer)}</div>
          <div class="ms-cert-plaque-title">National AI/ML Hackathon</div>
          <div class="ms-cert-plaque-rank"><strong>WINNER</strong><span>1st Place</span></div>
          <span class="ms-cert-plaque-note">Official certificate image unavailable</span>
        </div>`;

    el.featured.innerHTML = `
      <div class="ms-trophy-stage">
        <img class="ms-trophy-img" src="${esc(feat.trophyImage)}" alt="Golden hackathon trophy on obsidian pedestal" width="230" height="230" loading="lazy" decoding="async">
      </div>
      <div class="ms-featured-copy">
        <span class="ms-featured-badge">${ICONS.trophy.replace('<svg ', '<svg width="13" height="13" ')} ${esc(feat.eyebrow)}</span>
        <h3 class="ms-featured-title">${esc(feat.titleMain)}<br>${esc(feat.titleLine2)} <span>${esc(feat.titleAccent)}</span></h3>
        <p class="ms-featured-desc">${esc(feat.description)}</p>
        <div class="ms-meta-row">
          <span class="ms-meta-chip">${ICONS.calendar} ${esc(feat.date)}</span>
          <span class="ms-meta-chip">${ICONS.tag} ${esc(feat.categoryLabel)}</span>
          <span class="ms-meta-chip is-gold">${ICONS.crown} ${esc(feat.rankLabel)}</span>
        </div>
        <div class="ms-featured-actions">
          <button type="button" class="ms-btn-primary" id="msFeatDetails">View Details ${ICONS.arrowRight}</button>
          <button type="button" class="ms-btn-secondary" id="msFeatCert">View Certificate ${ICONS.external}</button>
        </div>
      </div>
      <div class="ms-cert-frame-wrap">
        <div class="ms-cert-plaque" id="msFeatPlaque" role="button" tabindex="0" aria-label="Open certificate details for ${esc(feat.fullTitle)}">
          ${plaqueInner}
        </div>
      </div>
    `;

    byId('msFeatDetails')?.addEventListener('click', () => openItemModal({
      type: 'achievement',
      title: feat.fullTitle,
      categoryLabel: feat.categoryLabel,
      details: feat.details,
      tags: feat.tags,
      previewFile: feat.previewFile
    }));

    const openFeatCert = () => openItemModal({
      type: 'credential',
      title: feat.fullTitle,
      issuer: feat.issuer,
      issueDate: feat.date,
      credentialId: feat.credentialId,
      verificationUrl: feat.verificationUrl,
      previewFile: feat.previewFile,
      downloadFile: feat.downloadFile,
      details: 'Hackathon Winner recognition (1st Place). No certificate file or verification link has been uploaded yet.'
    });

    byId('msFeatCert')?.addEventListener('click', openFeatCert);
    byId('msFeatPlaque')?.addEventListener('click', openFeatCert);
    byId('msFeatPlaque')?.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFeatCert(); }
    });
  }

  /* 3. Achievement Collection + Category Filters */
  const filterDefs = [
    { id: 'all', label: 'All' },
    { id: 'hackathons', label: 'Hackathons' },
    { id: 'competitions', label: 'Competitions' },
    { id: 'projects', label: 'Projects' },
    { id: 'other', label: 'Other Honors' }
  ];
  let activeFilter = 'all';
  let showAllAchievements = false;
  let achievementSearch = '';

  function renderCollection() {
    if (!el.collection) return;
    const query = achievementSearch.trim().toLowerCase();
    let list = activeFilter === 'all'
      ? [...data.achievements]
      : data.achievements.filter(a => a.category === activeFilter);

    if (query) {
      list = list.filter(item => `${item.title} ${item.description || ''} ${item.categoryLabel || ''} ${item.badge || ''}`.toLowerCase().includes(query));
    }

    if (el.showAll) {
      el.showAll.hidden = true;
    }
    if (el.collectionCount) {
      el.collectionCount.textContent = `${list.length} ${list.length === 1 ? 'achievement' : 'achievements'}`;
    }

    el.collection.innerHTML = list.length ? list
      .map(
        item => `
        <article class="ms-ach-card" data-tone="${esc(item.tone || 'purple')}" data-category="${esc(item.category)}">
          <div class="ms-ach-body">
            <div class="ms-ach-top">
              <span class="ms-ach-icon" data-tone="${esc(item.tone || 'purple')}" aria-hidden="true">${ICONS[item.iconKey] || ICONS.trophy}</span>
              <h4 class="ms-ach-title">${esc(item.title)}</h4>
            </div>
            <p class="ms-ach-desc">${esc(item.description)}</p>
          </div>
          <div class="ms-ach-footer">
            <span class="ms-ach-badge">${esc(item.date)} · ${esc(item.categoryLabel)}</span>
            <button type="button" class="ms-ach-arrow" data-open-ach="${esc(item.id)}" aria-label="View details for ${esc(item.title)}">${ICONS.arrowRight}</button>
          </div>
        </article>
      `
      )
      .join('')
      : '<p class="ms-ach-empty">No achievements match your search.</p>';
  }

  if (el.filters) {
    el.filters.innerHTML = `${filterDefs.map(
      f => `<button type="button" data-ms-filter="${esc(f.id)}" aria-pressed="${f.id === activeFilter}">${esc(f.label)}</button>`
    ).join('')}
      <label class="ms-ach-search">
        <span class="ms-ach-search-label">Search achievements</span>
        <input type="search" id="milestonesSearch" placeholder="Search achievements" autocomplete="off">
      </label>
      <button type="button" class="ms-show-all" id="milestonesShowAll" aria-expanded="false">View all achievements</button>`;
    el.search = byId('milestonesSearch');
    el.showAll = byId('milestonesShowAll');

    el.filters.addEventListener('click', e => {
      const btn = e.target.closest('[data-ms-filter]');
      if (btn) {
        activeFilter = btn.dataset.msFilter;
        showAllAchievements = false;
        el.filters.querySelectorAll('[data-ms-filter]').forEach(b => {
          b.setAttribute('aria-pressed', String(b.dataset.msFilter === activeFilter));
        });
        renderCollection();
        return;
      }
      if (e.target.closest('#milestonesShowAll')) {
        showAllAchievements = !showAllAchievements;
        renderCollection();
      }
    });

    el.search.addEventListener('input', () => {
      achievementSearch = el.search.value;
      renderCollection();
    });
  }

  el.collection?.addEventListener('click', e => {
    const btn = e.target.closest('[data-open-ach]');
    if (!btn) return;
    const found = data.achievements.find(a => a.id === btn.dataset.openAch);
    if (found) openItemModal(found);
  });

  renderCollection();

  /* 4. Certifications & Honors (rich issuer-accented cards) */
  if (el.certs) {
    el.certs.innerHTML = data.certifications
      .map(cred => {
        const kind = cred.category === 'certifications'
          ? 'Certification'
          : cred.category === 'competitions'
            ? 'Competition'
            : cred.category === 'hackathons'
              ? 'Hackathon'
              : 'Honor';
        const hasCertificate = Boolean(cred.previewFile || cred.downloadFile || cred.verificationUrl);
        const logoHtml = ORG_LOGOS[cred.orgKey] || ICONS.award;
        const thumbInner = cred.previewFile
          ? `<img src="${esc(cred.previewFile)}" alt="${esc(cred.title)} certificate preview" loading="lazy">`
          : `<div class="ms-cert-thumb-badge">${logoHtml}<span>${esc(kind)}</span></div>`;
        const dlControl = cred.downloadFile
          ? `<a class="ms-cert-dl" href="${esc(cred.downloadFile)}" download aria-label="Download ${esc(cred.title)} certificate" title="Download certificate">${ICONS.download}</a>`
          : `<button type="button" class="ms-cert-dl" disabled aria-label="Certificate file unavailable for ${esc(cred.title)}" title="Certificate file unavailable">${ICONS.download}</button>`;
        return `
        <article class="ms-cert-card" data-org="${esc(cred.orgKey)}" data-category="${esc(cred.category)}">
          <div class="ms-cert-top">
            <span class="ms-org-logo" aria-hidden="true">${logoHtml}</span>
            <span class="ms-cert-pill">${esc(kind)}</span>
          </div>
          <div class="ms-cert-info">
            <h4>${esc(cred.title)}</h4>
            <p>${esc(cred.issuer)}</p>
          </div>
          <div class="ms-cert-meta-line">
            <span>${esc(cred.issueDate || 'Date not listed')}</span>
            <span aria-hidden="true">·</span>
            <span>${cred.credentialId ? esc(`ID: ${cred.credentialId}`) : 'ID not listed'}</span>
          </div>
          <div class="ms-cert-actions">
            <button type="button" class="ms-cert-btn" data-open-cert="${esc(cred.id)}" aria-label="${hasCertificate ? 'View Certificate' : 'View Details'} for ${esc(cred.title)}">
              <span>${hasCertificate ? 'View Certificate' : 'View Details'}</span>
              ${hasCertificate ? ICONS.external : ICONS.arrowRight}
            </button>
            ${dlControl}
          </div>
        </article>
      `;
      })
      .join('');

    if (el.credentialCount) {
      const count = data.certifications.length;
      el.credentialCount.textContent = `${count} ${count === 1 ? 'record' : 'records'}`;
    }

    el.certs.addEventListener('click', e => {
      const btn = e.target.closest('[data-open-cert]');
      if (!btn) return;
      const found = data.certifications.find(c => c.id === btn.dataset.openCert);
      if (found) openItemModal({ ...found, type: 'credential' });
    });
  }

  /* 5. My Journey Timeline — sequential draw & activation with calendar year pills */
  if (el.timeline) {
    el.timeline.innerHTML = data.timeline
      .map(
        (m, idx) => `
        <li class="ms-tl-item${m.highlight ? ' is-highlight' : ''}" data-step="${idx}">
          <span class="ms-tl-node" aria-hidden="true">${ICONS[m.iconKey] || ICONS.award}</span>
          <div class="ms-tl-card">
            <h4>${esc(m.title)}</h4>
            <p>${esc(m.description)}</p>
            <span class="ms-tl-year">${ICONS.calendar}<span>${esc(m.year)}</span></span>
          </div>
        </li>
      `
      )
      .join('');

    const timelineWrap = el.timeline.closest('.milestones-timeline-wrap');
    const tlItems = Array.from(el.timeline.querySelectorAll('.ms-tl-item'));
    const reducedTl = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tlActivated = false;

    const activateTimeline = () => {
      if (tlActivated) return;
      tlActivated = true;
      timelineWrap?.classList.add('is-drawn');
      if (reducedTl) {
        tlItems.forEach(item => item.classList.add('is-active'));
        return;
      }
      tlItems.forEach((item, idx) => {
        setTimeout(() => item.classList.add('is-active'), 160 + idx * 240);
      });
    };

    if (reducedTl || !('IntersectionObserver' in window) || !timelineWrap) {
      activateTimeline();
    } else {
      const tlObserver = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) {
          activateTimeline();
          tlObserver.disconnect();
        }
      }, { threshold: 0.22 });
      tlObserver.observe(timelineWrap);
    }
  }

  /* 6. Bottom Achievement Summary Strip (verified data only) */
  if (el.bottomStrip) {
    const bottomLabels = ['Projects Built', 'Hackathon Recognition', 'Certifications Earned', 'DSA Problems Solved'];
    el.bottomStrip.innerHTML = data.statistics
      .map(
        (stat, idx) => `
        <div class="ms-bottom-item" title="${esc(stat.note)}">
          <span class="ms-bottom-icon" aria-hidden="true">${ICONS[stat.iconKey] || ICONS.trophy}</span>
          <div class="ms-bottom-copy">
            <strong>${esc(`${stat.value}${stat.suffix || ''}`)}</strong>
            <span>${esc(bottomLabels[idx] || stat.label)}</span>
          </div>
        </div>
      `
      )
      .join('');
  }

  /* 6. Accessible Details & Certificate Modal */
  let previousFocus = null;

  function openItemModal(item) {
    if (!el.modal) return;
    previousFocus = document.activeElement;
    el.modalEyebrow.textContent = item.categoryLabel || item.issuer || 'Milestone';
    el.modalTitle.textContent = item.title;
    el.modalDescription.textContent = item.details || item.description || '';
    el.modalFacts.replaceChildren();
    el.modalActions.replaceChildren();
    el.modalPreview.replaceChildren();

    const file = item.previewFile || item.previewUrl;
    if (file) {
      if (/\.(png|jpe?g|webp|gif|svg)(?:[?#].*)?$/i.test(file)) {
        const img = document.createElement('img');
        img.src = file;
        img.alt = `Preview of ${item.title}`;
        img.className = 'ms-modal-image';
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-pressed', 'false');
        img.setAttribute('aria-label', `Zoom certificate preview for ${item.title}`);
        el.modalPreview.appendChild(img);
      } else {
        const frame = document.createElement('iframe');
        frame.src = file;
        frame.title = `Certificate preview of ${item.title}`;
        el.modalPreview.appendChild(frame);
      }
    } else {
      el.modalPreview.textContent = item.type === 'credential'
        ? 'Certificate preview unavailable — add a real file URL in milestones-data.js to display it here.'
        : 'No proof image or document is attached yet.';
    }

    const addFact = (label, value) => {
      const wrap = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value || 'Not provided';
      wrap.append(dt, dd);
      el.modalFacts.appendChild(wrap);
    };

    if (item.type === 'credential') {
      addFact('Issuer', item.issuer);
      addFact('Issue Date', item.issueDate);
      addFact('Credential ID', item.credentialId);
      addFact('Verification', item.verificationUrl ? 'Available' : 'Not provided');
      el.modalUnavailable.hidden = Boolean(file || item.verificationUrl);
      el.modalUnavailable.textContent = 'Certificate URL / file is currently unavailable — no broken link is rendered.';

      if (item.downloadFile) {
        const download = document.createElement('a');
        download.href = item.downloadFile;
        download.download = '';
        download.textContent = 'Download Certificate';
        el.modalActions.appendChild(download);
      }

      if (item.verificationUrl) {
        const a = document.createElement('a');
        a.href = item.verificationUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'Verify Credential ↗';
        el.modalActions.appendChild(a);
      } else {
        const dis = document.createElement('button');
        dis.type = 'button';
        dis.disabled = true;
        dis.textContent = 'Certificate URL unavailable';
        el.modalActions.appendChild(dis);
      }
    } else {
      addFact('Category', item.categoryLabel);
      addFact('Date', item.date || 'Oct 2024');
      addFact('Highlights', (item.tags || []).join(' · '));
      el.modalUnavailable.hidden = true;
      if (item.link) {
        const a = document.createElement('a');
        a.href = item.link;
        if (item.link.startsWith('#')) {
          a.addEventListener('click', () => closeModal());
        } else {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.textContent = item.linkLabel || 'Open Project ↗';
        el.modalActions.appendChild(a);
      }
    }

    el.modal.hidden = false;
    document.body.classList.add('milestones-modal-open');
    el.modal.querySelector('.milestones-modal-close')?.focus();
  }

  function closeModal() {
    if (!el.modal || el.modal.hidden) return;
    el.modal.hidden = true;
    document.body.classList.remove('milestones-modal-open');
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    previousFocus = null;
  }

  el.modal?.addEventListener('click', e => {
    if (e.target.closest('[data-modal-dismiss]') || e.target.closest('.milestones-modal-close')) closeModal();
    const previewImage = e.target.closest('.ms-modal-image');
    if (previewImage) {
      previewImage.classList.toggle('is-zoomed');
      const zoomed = previewImage.classList.contains('is-zoomed');
      previewImage.setAttribute('aria-pressed', String(zoomed));
      previewImage.setAttribute('aria-label', `${zoomed ? 'Restore' : 'Zoom'} certificate preview`);
    }
  });

  el.modal?.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.ms-modal-image')) {
      e.preventDefault();
      e.target.classList.toggle('is-zoomed');
      const zoomed = e.target.classList.contains('is-zoomed');
      e.target.setAttribute('aria-pressed', String(zoomed));
      e.target.setAttribute('aria-label', `${zoomed ? 'Restore' : 'Zoom'} certificate preview`);
    }
  });

  document.addEventListener('keydown', e => {
    if (!el.modal || el.modal.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = [...el.modal.querySelectorAll(
        'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'
      )].filter(node => !node.hidden && node.getClientRects().length);
      if (!focusable.length) {
        e.preventDefault();
        el.modalDialog?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === el.modalDialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
