(() => {
  const section = document.getElementById('experience');
  if (!section) return;

  const timeline = section.querySelector('#internshipTimeline');
  const indicators = section.querySelector('#internshipIndicators');
  const progress = section.querySelector('#internshipProgress');
  const detailPanel = section.querySelector('#internshipDetailPanel');
  const previousButton = section.querySelector('#internshipPrevious');
  const nextButton = section.querySelector('#internshipNext');
  const sourceEntries = Array.from(section.querySelectorAll('#experienceSourceList .experience-entry'));

  if (!timeline || !indicators || !progress || !detailPanel || !previousButton || !nextButton || !sourceEntries.length) {
    console.error('The Education & Experience section could not initialize its internship timeline.');
    return;
  }

  const monthNumbers = {
    Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6,
    Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12
  };

  const companyIconShapes = {
    sprintm: [
      { tag: 'path', attrs: { d: 'M14 4c2-1 4-1 6-1 0 2 0 4-1 6l-7 7-4-4 6-8Z' } },
      { tag: 'path', attrs: { d: 'm8 12-4 1-1 6 6-1 1-4' } },
      { tag: 'circle', attrs: { cx: '15', cy: '6', r: '1' } }
    ],
    pantech: [
      { tag: 'path', attrs: { d: 'm12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z' } },
      { tag: 'path', attrs: { d: 'm19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z' } }
    ],
    nexbyte: [
      { tag: 'path', attrs: { d: 'm8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12' } }
    ],
    itqhub: [
      { tag: 'path', attrs: { d: 'm6 6 6 6 6-6M6 18l6-6 6 6M6 6v12m12-12v12' } },
      { tag: 'circle', attrs: { cx: '6', cy: '6', r: '2' } },
      { tag: 'circle', attrs: { cx: '18', cy: '6', r: '2' } },
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '2' } },
      { tag: 'circle', attrs: { cx: '6', cy: '18', r: '2' } },
      { tag: 'circle', attrs: { cx: '18', cy: '18', r: '2' } }
    ],
    zaalima: [
      { tag: 'path', attrs: { d: 'm3 9 4-3 4 1 2-1 8 4-2 4-4-2-3 3a2 2 0 0 1-3-1l-3 1-3-3V9Z' } },
      { tag: 'path', attrs: { d: 'm7 13 3 3m1-5 4 3m1-4 3 2' } }
    ],
    company: [
      { tag: 'path', attrs: { d: 'M4 21V5l8-3 8 3v16M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4' } }
    ]
  };

  function companyKey(company) {
    const name = company.toLowerCase();
    if (name.includes('sprintm')) return 'sprintm';
    if (name.includes('pantech')) return 'pantech';
    if (name.includes('nexbyte')) return 'nexbyte';
    if (name.includes('itq hub')) return 'itqhub';
    if (name.includes('zaalima')) return 'zaalima';
    return 'company';
  }

  function createCompanyMark(entry, className) {
    const namespace = 'http://www.w3.org/2000/svg';
    const mark = document.createElement('span');
    const svg = document.createElementNS(namespace, 'svg');
    mark.className = className;
    mark.dataset.company = entry.companyKey;
    mark.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    companyIconShapes[entry.companyKey].forEach((shape) => {
      const element = document.createElementNS(namespace, shape.tag);
      Object.entries(shape.attrs).forEach(([attribute, value]) => element.setAttribute(attribute, value));
      svg.append(element);
    });
    mark.append(svg);
    return mark;
  }

  const entries = sourceEntries.map((element, sourceIndex) => {
    const getText = (selector) => {
      const match = element.querySelector(selector);
      return match ? match.textContent.trim() : '';
    };
    const period = getText('.experience-period');
    const start = period.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})\b/);

    return {
      element,
      sourceIndex,
      type: element.dataset.roleType,
      company: getText('.experience-company-name'),
      role: getText('.experience-role-title'),
      period,
      displayPeriod: period.replace(/^Offer period\s*[·-]\s*/, ''),
      companyKey: companyKey(getText('.experience-company-name')),
      startOrder: start ? Number(start[2]) * 12 + monthNumbers[start[1]] : Number.MAX_SAFE_INTEGER,
      technologies: Array.from(element.querySelectorAll('.experience-tech'), (technology) => technology.textContent.trim())
    };
  }).sort((first, second) => first.startOrder - second.startOrder || first.sourceIndex - second.sourceIndex);

  const timelineButtons = [];
  const indicatorButtons = [];
  const numberFormat = (value, decimals) => Number(value).toFixed(decimals);
  let activeIndex = 0;

  function createTimelineButton(entry, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'internship-step';
    button.id = `internship-step-${index + 1}`;
    button.dataset.entryType = entry.type;
    button.dataset.company = entry.companyKey;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', 'internshipDetailPanel');
    button.setAttribute('aria-label', `${entry.company}, ${entry.role}, ${entry.period}`);
    button.setAttribute('aria-selected', 'false');
    button.tabIndex = -1;

    const mark = createCompanyMark(entry, 'internship-step-mark');

    const copy = document.createElement('span');
    copy.className = 'internship-step-copy';

    const name = document.createElement('span');
    name.className = 'internship-step-name';
    name.textContent = entry.company;

    const period = document.createElement('span');
    period.className = 'internship-step-period';
    period.textContent = entry.displayPeriod;

    copy.append(name, period);
    button.append(mark, copy);
    button.addEventListener('click', () => setActive(index));
    return button;
  }

  function createIndicator(entry, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'internship-indicator';
    button.dataset.entryType = entry.type;
    button.dataset.company = entry.companyKey;
    button.setAttribute('aria-label', `Show ${entry.company}`);
    button.setAttribute('aria-controls', 'internshipDetailPanel');
    button.addEventListener('click', () => setActive(index));
    return button;
  }

  function appendCalendarIcon(parent) {
    const namespace = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.7');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const rect = document.createElementNS(namespace, 'rect');
    rect.setAttribute('x', '3');
    rect.setAttribute('y', '5');
    rect.setAttribute('width', '18');
    rect.setAttribute('height', '16');
    rect.setAttribute('rx', '2');

    const lines = document.createElementNS(namespace, 'path');
    lines.setAttribute('d', 'M16 3v4M8 3v4M3 10h18');
    svg.append(rect, lines);
    parent.append(svg);
  }

  function renderDetail(entry, index) {
    detailPanel.replaceChildren();
    detailPanel.dataset.entryType = entry.type;
    detailPanel.dataset.company = entry.companyKey;
    detailPanel.setAttribute('aria-labelledby', timelineButtons[index].id);
    detailPanel.setAttribute('aria-label', `${entry.company} experience details`);

    const identity = document.createElement('div');
    identity.className = 'internship-detail-identity';

    const mark = createCompanyMark(entry, 'internship-detail-mark');

    const copy = document.createElement('div');
    copy.className = 'internship-detail-copy';

    const type = document.createElement('span');
    type.className = 'internship-detail-type';
    type.textContent = entry.type === 'offer' ? 'Internship offer · not employment' : 'Internship experience';

    const company = document.createElement('h4');
    company.textContent = entry.company;

    const role = document.createElement('p');
    role.className = 'internship-detail-role';
    role.textContent = entry.type === 'offer' ? entry.role.replace(/\s*·\s*not employment/i, '') : entry.role;

    copy.append(type, company, role);
    identity.append(mark, copy);

    const period = document.createElement('div');
    period.className = 'internship-detail-period';
    appendCalendarIcon(period);
    const periodText = document.createElement('span');
    periodText.textContent = entry.period;
    period.append(periodText);
    detailPanel.append(identity, period);

    if (entry.technologies.length) {
      const technologyList = document.createElement('div');
      technologyList.className = 'internship-technologies';
      const label = document.createElement('span');
      label.className = 'internship-technologies-label';
      label.textContent = 'Technologies listed';
      technologyList.append(label);

      entry.technologies.forEach((technology) => {
        const badge = document.createElement('span');
        badge.className = 'internship-tech';
        badge.textContent = technology;
        technologyList.append(badge);
      });
      detailPanel.append(technologyList);
    }
  }

  function setActive(index, options) {
    const settings = options || {};
    activeIndex = (index + entries.length) % entries.length;
    timelineButtons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === activeIndex;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      indicatorButtons[buttonIndex].setAttribute('aria-current', selected ? 'step' : 'false');
    });

    const percentage = entries.length > 1 ? (activeIndex / (entries.length - 1)) * 100 : 100;
    progress.style.width = `${percentage}%`;
    progress.style.setProperty('--journey-progress', `${percentage}%`);

    if (settings.focus) timelineButtons[activeIndex].focus();
    if (settings.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      detailPanel.classList.add('is-changing');
      window.requestAnimationFrame(() => {
        renderDetail(entries[activeIndex], activeIndex);
        window.requestAnimationFrame(() => detailPanel.classList.remove('is-changing'));
      });
    } else {
      renderDetail(entries[activeIndex], activeIndex);
    }
  }

  entries.forEach((entry, index) => {
    const timelineButton = createTimelineButton(entry, index);
    const indicator = createIndicator(entry, index);
    timeline.append(timelineButton);
    indicators.append(indicator);
    timelineButtons.push(timelineButton);
    indicatorButtons.push(indicator);
  });

  function updateOrientation() {
    timeline.setAttribute('aria-orientation', window.matchMedia('(max-width: 620px)').matches ? 'vertical' : 'horizontal');
  }

  updateOrientation();
  window.addEventListener('resize', updateOrientation, { passive: true });
  timeline.addEventListener('keydown', (event) => {
    const focusedButton = event.target.closest('.internship-step');
    if (!focusedButton) return;

    let nextIndex = activeIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex += 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex -= 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = entries.length - 1;
    else return;

    event.preventDefault();
    setActive(nextIndex, { focus: true, animate: true });
  });

  previousButton.addEventListener('click', () => setActive(activeIndex - 1, { animate: true }));
  nextButton.addEventListener('click', () => setActive(activeIndex + 1, { animate: true }));

  const currentEntry = entries.findIndex((entry) => entry.company.startsWith('NexByte'));
  setActive(currentEntry >= 0 ? currentEntry : 0);
  section.classList.add('is-interactive');

  const courseButtons = Array.from(section.querySelectorAll('.academic-course-badge'));
  const courseSelection = section.querySelector('.coursework-selection');
  courseButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const wasSelected = button.getAttribute('aria-pressed') === 'true';
      courseButtons.forEach((courseButton) => courseButton.setAttribute('aria-pressed', 'false'));
      if (wasSelected) {
        courseSelection.textContent = 'No topic selected';
        return;
      }

      button.setAttribute('aria-pressed', 'true');
      courseSelection.textContent = `Highlighted topic: ${button.textContent.trim()}`;
    });
  });

  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    section.querySelectorAll('[data-count-target]').forEach((counter) => {
      const target = Number(counter.dataset.countTarget);
      const decimals = Number(counter.dataset.countDecimals || 0);
      const suffix = counter.dataset.countSuffix || '';
      if (!Number.isFinite(target)) {
        console.error('An Education & Experience counter has an invalid target.');
        return;
      }

      const update = (value) => {
        counter.textContent = `${numberFormat(value, decimals)}${suffix}`;
      };
      if (reduceMotion) {
        update(target);
        return;
      }

      const startTime = performance.now();
      const duration = 900;
      const tick = (now) => {
        const progressValue = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        update(target * eased);
        if (progressValue < 1) window.requestAnimationFrame(tick);
        else update(target);
      };
      window.requestAnimationFrame(tick);
    });
  }

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((observedEntries) => {
      if (!observedEntries.some((observedEntry) => observedEntry.isIntersecting)) return;
      section.classList.add('is-in-view');
      animateCounters();
      sectionObserver.disconnect();
    }, { threshold: 0.08 });
    sectionObserver.observe(section);
  } else {
    section.classList.add('is-in-view');
    animateCounters();
  }
})();
