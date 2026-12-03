(() => {
  'use strict';

  const section = document.getElementById('achievements');
  const data = window.srinathMilestones;
  if (!section || !data) {
    console.error('Milestones UI could not start: its section or data configuration is missing.');
    return;
  }

  const byId = id => document.getElementById(id);
  const profile = data.profile;
  const styleStorageKey = 'srinath.milestones.presentation.v1';
  const validStyles = new Set(data.styles.map(style => style.id));
  const elements = {
    photo: byId('milestonesProfilePhoto'),
    name: byId('milestonesProfileName'),
    headline: byId('milestonesProfileHeadline'),
    location: byId('milestonesProfileLocation'),
    introduction: byId('milestonesProfileIntro'),
    profileActions: byId('milestonesProfileActions'),
    socialLinks: byId('milestonesSocialLinks'),
    stats: byId('milestonesStats'),
    filters: byId('milestonesFilters'),
    carouselViewport: byId('milestonesCarouselViewport'),
    carouselTrack: byId('milestonesCarouselTrack'),
    carouselStatus: byId('milestonesCarouselStatus'),
    pagination: byId('milestonesPagination'),
    certifications: byId('milestonesCertifications'),
    timeline: byId('milestonesTimeline'),
    styleOptions: byId('milestonesStyleOptions'),
    styleStatus: byId('milestonesStyleStatus'),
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

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makeLink = (href, label, className, external) => {
    const link = document.createElement('a');
    link.href = href;
    link.className = className;
    link.textContent = label;
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  };

  const renderProfile = () => {
    elements.photo.src = profile.photo;
    elements.photo.alt = profile.name;
    elements.name.textContent = profile.name;
    elements.headline.textContent = profile.headline;
    elements.location.textContent = profile.location;
    elements.introduction.textContent = profile.introduction;

    elements.profileActions.append(
      makeLink(profile.linkedin, 'View My LinkedIn ↗', 'milestones-linkedin-cta', true),
      makeLink(profile.resume, '↓  Download Resume', 'milestones-resume-cta', false),
      makeLink('#contact', '✉  Contact Me', 'milestones-contact-cta', false)
    );
    elements.profileActions.querySelector('.milestones-resume-cta').download = 'Resume.pdf';

    [
      { href: profile.linkedin, label: 'in', accessibleName: 'LinkedIn profile' },
      { href: profile.github, label: 'GH', accessibleName: 'GitHub profile' },
      { href: profile.email, label: '@', accessibleName: 'Email Srinath' }
    ].forEach(item => {
      const link = makeLink(item.href, item.label, '', item.href.startsWith('http'));
      link.setAttribute('aria-label', item.accessibleName);
      elements.socialLinks.appendChild(link);
    });
  };

  const renderStatistics = () => {
    data.statistics.forEach(stat => {
      const card = makeElement('article', 'milestones-stat-card');
      const icon = makeElement('span', 'milestones-stat-icon', stat.icon);
      const value = makeElement('span', 'milestones-stat-value', `0${stat.suffix}`);
      const label = makeElement('span', 'milestones-stat-label', stat.label);
      value.dataset.target = String(stat.value);
      value.dataset.suffix = stat.suffix;
      card.title = stat.note;
      card.setAttribute('aria-label', `${stat.value}${stat.suffix} ${stat.label}. ${stat.note}`);
      card.append(icon, value, label);
      elements.stats.appendChild(card);
    });
  };

  renderProfile();
  renderStatistics();

  let countersStarted = false;
  const startCounters = () => {
    if (countersStarted) return;
    countersStarted = true;
    const counters = Array.from(elements.stats.querySelectorAll('[data-target]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    counters.forEach(counter => {
      const target = Number(counter.dataset.target);
      const suffix = counter.dataset.suffix || '';
      if (reducedMotion || !Number.isFinite(target)) {
        counter.textContent = `${counter.dataset.target}${suffix}`;
        return;
      }
      const startedAt = performance.now();
      const duration = 850;
      const step = now => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    });
  };

  if ('IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        startCounters();
        statsObserver.disconnect();
      }
    }, { threshold: 0.18 });
    statsObserver.observe(elements.stats);
  } else {
    startCounters();
  }

  const categoryLabels = {
    hackathons: 'Hackathon',
    certifications: 'Certification',
    'open-source': 'Open Source',
    competitions: 'Competition',
    other: 'Other Honor'
  };
  const filterOptions = [
    { id: 'all', label: 'All Honors' },
    { id: 'hackathons', label: '🏆 Hackathons' },
    { id: 'certifications', label: '▣ Certifications' },
    { id: 'open-source', label: '⌘ Open Source' },
    { id: 'competitions', label: '☆ Competitions' },
    { id: 'other', label: '✦ Other Honors' }
  ];
  const credentialItems = data.certifications.map(credential => ({
    ...credential,
    type: 'credential',
    categoryLabel: categoryLabels[credential.category] || 'Credential',
    badge: credential.issuer,
    description: credential.previewFile || credential.verificationUrl
      ? 'Credential details are available to review.'
      : 'Credential title listed; certificate file and verification details are unavailable.',
    tags: [credential.issuer]
  }));
  const allItems = [...data.achievements, ...credentialItems];
  let activeFilter = 'all';
  let activeIndex = 0;
  let filteredItems = allItems.slice();
  let pointerStart = null;
  let previousFocus = null;

  const renderFilters = () => {
    filterOptions.forEach(filter => {
      const button = makeElement('button', '', filter.label);
      button.type = 'button';
      button.dataset.achievementFilter = filter.id;
      button.setAttribute('aria-pressed', String(filter.id === activeFilter));
      button.addEventListener('click', () => setFilter(filter.id));
      elements.filters.appendChild(button);
    });
    section.querySelector('[data-achievement-filter="all"].milestones-view-all')
      .addEventListener('click', () => setFilter('all'));
  };

  const getVisibleCount = () => {
    if (window.matchMedia('(max-width: 680px)').matches) return Math.min(1, filteredItems.length);
    if (window.matchMedia('(max-width: 1000px)').matches) return Math.min(2, filteredItems.length);
    return Math.min(3, filteredItems.length);
  };

  const createAchievementCard = item => {
    const tone = item.category === 'hackathons' ? 'gold'
      : item.category === 'certifications' || item.category === 'other' ? 'purple'
        : item.category === 'competitions' ? 'cyan' : 'green';
    const card = makeElement('article', 'milestones-achievement-card');
    card.dataset.tone = tone;

    const top = makeElement('div', 'milestones-achievement-top');
    top.append(
      makeElement('span', 'milestones-achievement-icon', item.icon || '✦'),
      makeElement('span', 'milestones-achievement-badge', item.badge || item.categoryLabel)
    );

    const title = makeElement('h4', '', item.title);
    const description = makeElement('p', '', item.description);
    const tags = makeElement('div', 'milestones-achievement-tags');
    (item.tags || [item.categoryLabel]).forEach(tag => tags.appendChild(makeElement('span', '', tag)));
    const details = makeElement('button', 'milestones-detail-button', 'View Details ↗');
    details.type = 'button';
    details.setAttribute('aria-label', `View details for ${item.title}`);
    details.addEventListener('click', () => openItemModal(item));

    card.append(top, title, description, tags, details);
    return card;
  };

  const renderPagination = visibleCount => {
    elements.pagination.replaceChildren();
    if (!filteredItems.length) return;
    const pageCount = Math.max(1, filteredItems.length - visibleCount + 1);
    for (let index = 0; index < pageCount; index += 1) {
      const dot = makeElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show achievement position ${index + 1}`);
      dot.setAttribute('aria-current', String(index === activeIndex));
      dot.addEventListener('click', () => {
        activeIndex = index;
        updateCarousel();
      });
      elements.pagination.appendChild(dot);
    }
  };

  const updateCarousel = () => {
    const track = elements.carouselTrack;
    const cards = Array.from(track.children);
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, filteredItems.length - visibleCount);
    activeIndex = Math.min(activeIndex, maxIndex);

    if (cards.length) {
      const gap = parseFloat(window.getComputedStyle(track).columnGap) || 10;
      const cardWidth = cards[0].getBoundingClientRect().width;
      track.style.transform = `translate3d(-${activeIndex * (cardWidth + gap)}px, 0, 0)`;
    } else {
      track.style.transform = 'translate3d(0, 0, 0)';
    }

    const previous = section.querySelector('[data-carousel-direction="-1"]');
    const next = section.querySelector('[data-carousel-direction="1"]');
    previous.disabled = activeIndex <= 0 || filteredItems.length <= visibleCount;
    next.disabled = activeIndex >= maxIndex || filteredItems.length <= visibleCount;
    elements.carouselStatus.textContent = filteredItems.length
      ? `Showing achievements ${activeIndex + 1}–${Math.min(activeIndex + visibleCount, filteredItems.length)} of ${filteredItems.length}.`
      : 'No achievements are available in this category.';
    renderPagination(visibleCount);
  };

  const renderCarousel = () => {
    const track = elements.carouselTrack;
    track.replaceChildren();
    filteredItems.forEach(item => track.appendChild(createAchievementCard(item)));
    const visibleCount = getVisibleCount();
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 10;
    const basis = `calc((100% - ${gap * Math.max(visibleCount - 1, 0)}px) / ${visibleCount})`;
    Array.from(track.children).forEach(card => { card.style.flexBasis = basis; });
    updateCarousel();
  };

  const setFilter = filter => {
    activeFilter = filter;
    activeIndex = 0;
    filteredItems = filter === 'all'
      ? allItems.slice()
      : allItems.filter(item => item.category === filter);
    elements.filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.achievementFilter === filter));
    });
    renderCarousel();
  };

  const moveCarousel = direction => {
    const maxIndex = Math.max(0, filteredItems.length - getVisibleCount());
    activeIndex = Math.max(0, Math.min(maxIndex, activeIndex + direction));
    updateCarousel();
  };

  renderFilters();
  renderCarousel();

  section.querySelectorAll('[data-carousel-direction]').forEach(button => {
    button.addEventListener('click', () => moveCarousel(Number(button.dataset.carouselDirection)));
  });

  elements.carouselViewport.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveCarousel(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveCarousel(1);
    }
  });

  elements.carouselViewport.addEventListener('pointerdown', event => {
    if (event.target.closest('button, a')) return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });

  elements.carouselViewport.addEventListener('pointerup', event => {
    if (!pointerStart) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) moveCarousel(dx < 0 ? 1 : -1);
  });

  elements.carouselViewport.addEventListener('pointercancel', () => {
    pointerStart = null;
  });

  const renderCertifications = () => {
    data.certifications.forEach(credential => {
      const item = makeElement('article', 'milestones-cert-item');
      const copy = makeElement('div', 'milestones-cert-copy');
      const title = makeElement('h4', '', credential.title);
      const issuer = makeElement('p', '', `${credential.issuer} · Issue date ${credential.issueDate || 'not provided'}`);
      const icon = makeElement('span', 'milestones-cert-icon', credential.icon || '✦');
      const status = makeElement('span', 'milestones-cert-status',
        credential.previewFile || credential.verificationUrl ? 'Credential file or verification available' : 'File / verification unavailable');
      const open = makeElement('button', 'milestones-cert-open', 'View');
      open.type = 'button';
      open.setAttribute('aria-label', `View certificate details for ${credential.title}`);
      open.addEventListener('click', () => openItemModal({ ...credential, type: 'credential' }));
      copy.append(title, issuer);
      item.append(icon, copy, open, status);
      elements.certifications.appendChild(item);
    });
  };

  const renderTimeline = () => {
    data.timeline.forEach((milestone, index) => {
      const item = makeElement('li', 'milestones-timeline-item');
      const year = makeElement('span', 'milestones-timeline-year', milestone.year);
      const dot = makeElement('span', 'milestones-timeline-dot');
      dot.setAttribute('aria-hidden', 'true');
      const card = makeElement('article', 'milestones-timeline-card');
      card.append(
        makeElement('span', 'milestones-timeline-icon', milestone.icon || '✦'),
        makeElement('h4', '', milestone.title),
        makeElement('p', '', milestone.description)
      );
      item.append(year, dot, card);
      item.style.transitionDelay = `${Math.min(index * 55, 220)}ms`;
      elements.timeline.appendChild(item);
    });
  };

  const setPresentation = (styleId, persist) => {
    if (!validStyles.has(styleId)) {
      console.error(`Unknown milestones presentation style: ${styleId}`);
      return;
    }
    section.dataset.presentation = styleId;
    elements.styleOptions.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.styleId === styleId));
    });
    const style = data.styles.find(candidate => candidate.id === styleId);
    elements.styleStatus.textContent = `${style.name} selected.`;
    renderCarousel();

    if (persist) {
      try {
        window.localStorage.setItem(styleStorageKey, styleId);
      } catch (error) {
        console.warn('Milestones style changed, but this browser could not save the preference.', error);
        elements.styleStatus.textContent = `${style.name} selected. This browser could not save the preference.`;
      }
    }
  };

  const renderStyleOptions = () => {
    data.styles.forEach(style => {
      const button = makeElement('button', 'milestones-style-option');
      button.type = 'button';
      button.dataset.styleId = style.id;
      button.setAttribute('aria-label', style.name);
      button.setAttribute('aria-pressed', 'false');
      const preview = makeElement('span', 'milestones-style-preview');
      preview.dataset.styleId = style.id;
      preview.setAttribute('aria-hidden', 'true');
      for (let index = 0; index < 3; index += 1) preview.appendChild(document.createElement('i'));
      button.append(preview, makeElement('span', 'milestones-style-label', style.name));
      button.addEventListener('click', () => setPresentation(style.id, true));
      elements.styleOptions.appendChild(button);
    });
  };

  const addModalFact = (label, value) => {
    const wrapper = makeElement('div');
    wrapper.append(makeElement('dt', '', label), makeElement('dd', '', value || 'Not provided'));
    elements.modalFacts.appendChild(wrapper);
  };

  const addModalAction = (label, href, download) => {
    if (!href) {
      const unavailable = makeElement('button', '', `${label} unavailable`);
      unavailable.type = 'button';
      unavailable.disabled = true;
      elements.modalActions.appendChild(unavailable);
      return;
    }
    const link = makeLink(href, label, '', !download);
    if (download) link.download = '';
    elements.modalActions.appendChild(link);
  };

  const renderPreview = item => {
    elements.modalPreview.replaceChildren();
    const file = item.previewFile || item.previewUrl;
    if (!file) {
      elements.modalPreview.appendChild(makeElement('p', '',
        item.type === 'credential'
          ? 'Certificate preview unavailable — no certificate file is present in the portfolio.'
          : 'No proof image or document is available in the project assets.'));
      return false;
    }

    if (/\.(png|jpe?g|webp|gif|svg)(?:[?#].*)?$/i.test(file)) {
      const image = makeElement('img');
      image.src = file;
      image.alt = `Preview of ${item.title}`;
      image.loading = 'lazy';
      elements.modalPreview.appendChild(image);
    } else {
      const frame = makeElement('iframe');
      frame.src = file;
      frame.title = `PDF preview of ${item.title}`;
      frame.loading = 'lazy';
      elements.modalPreview.appendChild(frame);
    }
    return true;
  };

  const openItemModal = item => {
    previousFocus = document.activeElement;
    elements.modalEyebrow.textContent = item.categoryLabel || item.issuer || 'Milestone';
    elements.modalTitle.textContent = item.title;
    elements.modalDescription.textContent = item.details || item.description || '';
    elements.modalFacts.replaceChildren();
    elements.modalActions.replaceChildren();
    const hasPreview = renderPreview(item);

    if (item.type === 'credential') {
      addModalFact('Issuing organization', item.issuer);
      addModalFact('Issue date', item.issueDate);
      addModalFact('Credential ID', item.credentialId);
      addModalFact('Verification', item.verificationUrl ? 'Available' : 'Not provided');
      elements.modalUnavailable.hidden = Boolean(hasPreview && item.verificationUrl);
      elements.modalUnavailable.textContent = hasPreview
        ? item.verificationUrl ? '' : 'No external verification link was provided.'
        : 'Certificate file and verification details were not available in the project assets.';
      addModalAction('Download certificate', item.downloadFile || item.previewFile, Boolean(item.downloadFile || item.previewFile));
      if (item.verificationUrl) {
        elements.modalActions.appendChild(makeLink(item.verificationUrl, 'Verify credential ↗', '', true));
      } else {
        addModalAction('Verification', null, false);
      }
    } else {
      addModalFact('Category', item.categoryLabel);
      addModalFact('Highlights', (item.tags || []).join(' · ') || 'Not provided');
      elements.modalUnavailable.hidden = hasPreview || Boolean(item.link);
      elements.modalUnavailable.textContent = hasPreview || item.link
        ? ''
        : 'No certificate file or external proof link is available for this milestone.';
      if (item.link) elements.modalActions.appendChild(makeLink(item.link, item.linkLabel || 'Open related project ↗', '', true));
    }

    elements.modal.hidden = false;
    document.body.classList.add('milestones-modal-open');
    elements.modal.querySelector('.milestones-modal-close').focus();
  };

  const closeModal = () => {
    if (elements.modal.hidden) return;
    elements.modal.hidden = true;
    document.body.classList.remove('milestones-modal-open');
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    previousFocus = null;
  };

  elements.modal.addEventListener('click', event => {
    if (event.target.closest('[data-modal-dismiss]') || event.target.closest('.milestones-modal-close')) closeModal();
  });

  elements.modal.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(elements.modalDialog.querySelectorAll('a[href], button:not(:disabled), iframe'))
      .filter(element => !element.hidden);
    if (!focusable.length) {
      event.preventDefault();
      elements.modalDialog.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  renderCertifications();
  renderTimeline();
  renderStyleOptions();

  let savedStyle = 'hero-cards';
  try {
    const storedStyle = window.localStorage.getItem(styleStorageKey);
    if (validStyles.has(storedStyle)) savedStyle = storedStyle;
    else if (storedStyle !== null) window.localStorage.removeItem(styleStorageKey);
  } catch (error) {
    console.warn('Milestones style preference could not be read from this browser.', error);
  }
  setPresentation(savedStyle, false);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(renderCarousel, 100);
  }, { passive: true });
})();
