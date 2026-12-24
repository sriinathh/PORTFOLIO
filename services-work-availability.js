(function () {
  'use strict';

  const config = window.portfolioWorkAvailabilityConfig || {};
  const statusLabels = {
    available: 'Available for Freelance Projects',
    limited: 'Limited Availability',
    unavailable: 'Currently Unavailable'
  };
  const workModes = ['Remote', 'Hybrid', 'On-site'];
  const engagementTypes = ['Freelance', 'Contract', 'Internship', 'Part-time', 'Full-time'];
  const serviceItems = [
    {
      id: 'full-stack',
      title: 'Full Stack Development',
      description: 'End-to-end web applications, from polished interfaces to reliable server-side systems.',
      details: 'Build and connect complete MERN stack applications, including responsive frontends, backend services, API integrations, and maintainable application architecture.',
      technologies: ['MERN Stack', 'React', 'Node.js', 'Express'],
      icon: 'M12 3 2.5 8.2 12 13.4l9.5-5.2L12 3Zm-7.5 9.1L12 16.3l7.5-4.2M4.5 16.1 12 20.3l7.5-4.2',
      category: 'Full Stack Development'
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Solutions',
      description: 'Security-focused tools and resilient applications grounded in defensive, ethical security practice.',
      details: 'Build security-minded web tools and application features informed by OWASP guidance, vulnerability analysis, and the security projects in this portfolio.',
      technologies: ['OWASP', 'Nmap', 'Burp Suite', 'Web Security'],
      icon: 'M12 3 19 6v5c0 4.7-3 7.8-7 10-4-2.2-7-5.3-7-10V6l7-3Zm-3 9 2 2 4-4',
      category: 'Cybersecurity Solutions'
    },
    {
      id: 'ai',
      title: 'AI Integration',
      description: 'Useful AI-powered features integrated into applications and workflows.',
      details: 'Prototype and integrate AI features with APIs and frameworks such as OpenAI, Gemini, LangChain, and Python, with attention to practical user needs.',
      technologies: ['OpenAI', 'Gemini', 'LangChain', 'Python'],
      icon: 'M12 3v3m0 12v3M3 12h3m12 0h3M5.64 5.64l2.12 2.12m8.48 8.48 2.12 2.12m0-12.72-2.12 2.12m-8.48 8.48-2.12 2.12M15 9l-6 6m0-6 6 6',
      category: 'AI Integration'
    },
    {
      id: 'mobile',
      title: 'Mobile App Development',
      description: 'Cross-platform mobile experiences for iOS and Android.',
      details: 'Develop mobile applications with React Native and Expo, focusing on consistent user flows, responsive layouts, and maintainable shared code.',
      technologies: ['React Native', 'Expo', 'Android', 'Cross-platform'],
      icon: 'M7 2.8h10a1.8 1.8 0 0 1 1.8 1.8v14.8a1.8 1.8 0 0 1-1.8 1.8H7a1.8 1.8 0 0 1-1.8-1.8V4.6A1.8 1.8 0 0 1 7 2.8Zm-1.8 14.5h13.6m-7 1.4h.2',
      category: 'Mobile App Development'
    },
    {
      id: 'devops',
      title: 'Cloud & DevOps',
      description: 'Deployment workflows and cloud foundations for reliable releases.',
      details: 'Containerize applications, configure CI/CD workflows, and support deployment and hosting on platforms such as AWS using Docker and project-appropriate tooling.',
      technologies: ['Docker', 'AWS', 'CI/CD', 'Deployment'],
      icon: 'M7 18h10a4 4 0 0 0 .4-8A5.5 5.5 0 0 0 7 8.5a4.75 4.75 0 0 0 0 9.5Zm5-7v7m-3-3 3 3 3-3',
      category: 'Cloud & DevOps'
    },
    {
      id: 'data-analytics',
      title: 'Data & Analytics',
      description: 'Turn structured data into useful insights, database-backed tools, and clear dashboards.',
      details: 'Create data-centric features and analytics dashboards using Python, SQL, and PostgreSQL, drawing on existing data and analytics work in this portfolio.',
      technologies: ['Python', 'SQL', 'PostgreSQL', 'Analytics'],
      icon: 'M4 19V9m5 10V5m5 14v-7m5 7V3M2 19h20',
      category: 'Data & Analytics'
    }
  ];

  const serviceGrid = document.getElementById('swServicesGrid');
  if (!serviceGrid) return;

  function makeIcon(pathData, className) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.6');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    if (className) svg.setAttribute('class', className);
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);
    svg.appendChild(path);
    return svg;
  }

  function renderChips(container, values) {
    container.replaceChildren();
    values.forEach((value) => {
      const chip = document.createElement('span');
      chip.className = 'sw-chip';
      chip.textContent = value;
      container.appendChild(chip);
    });
  }

  function renderEngagementAvailability(container, selectedTypes) {
    const items = [
      ['Freelance', 'Freelance Projects', 'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18'],
      ['Internship', 'Internship', 'M2 10 12 4l10 6-10 6-10-6Zm3 2v5c4 3 10 3 14 0v-5'],
      ['Part-time', 'Part-time', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5v4l3 2'],
      ['Full-time', 'Full-time (2027 Batch)', 'M4 21V5l8-3 8 3v16M9 9h1m4 0h1m-6 4h1m4 0h1m-5 8v-4h2v4']
    ];
    if (selectedTypes.includes('Contract')) {
      items.push(['Contract', 'Contract', 'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18']);
    }

    container.replaceChildren();
    items.forEach(([type, label, iconPath]) => {
      const row = document.createElement('div');
      row.className = 'sw-availability-type';
      const icon = document.createElement('span');
      icon.className = 'sw-availability-type-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.appendChild(makeIcon(iconPath));
      const name = document.createElement('span');
      name.className = 'sw-availability-type-name';
      name.textContent = label;
      const status = document.createElement('strong');
      const isConfigured = selectedTypes.includes(type);
      status.dataset.state = isConfigured ? 'configured' : 'not-configured';
      status.textContent = isConfigured ? 'Listed' : 'Not specified';
      row.append(icon, name, status);
      container.appendChild(row);
    });
  }

  function renderServices() {
    serviceItems.forEach((service) => {
      const card = document.createElement('article');
      card.className = 'sw-service-card';
      card.dataset.serviceId = service.id;

      const icon = document.createElement('div');
      icon.className = 'sw-service-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.appendChild(makeIcon(service.icon));

      const title = document.createElement('h4');
      title.textContent = service.title;

      const description = document.createElement('p');
      description.textContent = service.description;

      const chips = document.createElement('div');
      chips.className = 'sw-chip-list';
      chips.setAttribute('aria-label', service.title + ' technologies');
      service.technologies.forEach((technology) => {
        const chip = document.createElement('span');
        chip.className = 'sw-chip';
        chip.textContent = technology;
        chips.appendChild(chip);
      });

      const actions = document.createElement('div');
      actions.className = 'sw-service-actions';
      const detailsButton = document.createElement('button');
      detailsButton.type = 'button';
      detailsButton.className = 'sw-service-details';
      detailsButton.dataset.serviceDetails = service.id;
      detailsButton.textContent = 'View Details';
      const contactLink = document.createElement('a');
      contactLink.className = 'sw-text-link';
      contactLink.href = '#project-inquiry';
      contactLink.dataset.inquiryService = service.id;
      contactLink.textContent = 'Contact';
      actions.append(detailsButton, contactLink);
      card.append(icon, title, description, chips, actions);
      serviceGrid.appendChild(card);
    });
  }

  function renderAvailability() {
    const selectedStatus = statusLabels[config.currentStatus] ? config.currentStatus : null;
    const statusNode = document.getElementById('swCurrentStatus');
    const indicator = document.getElementById('swStatusIndicator');
    statusNode.textContent = selectedStatus ? statusLabels[selectedStatus] : 'Not specified';
    statusNode.dataset.state = selectedStatus || 'not-configured';
    indicator.dataset.state = selectedStatus || 'not-configured';

    const selectedModes = Array.isArray(config.workModes)
      ? workModes.filter((mode) => config.workModes.includes(mode))
      : [];
    const selectedEngagements = Array.isArray(config.engagementTypes)
      ? engagementTypes.filter((type) => config.engagementTypes.includes(type))
      : [];
    renderChips(document.getElementById('swWorkModes'), selectedModes);
    renderEngagementAvailability(document.getElementById('swEngagementAvailability'), selectedEngagements);

    const urgentConfig = config.urgentProjects || {};
    const urgentStatus = urgentConfig.accepting === true
      ? 'Currently accepting urgent project inquiries.'
      : urgentConfig.accepting === false
        ? 'Not accepting urgent projects at this time.'
        : 'Urgent project availability has not been specified.';
    const urgentStatusNode = document.getElementById('swUrgentStatus');
    urgentStatusNode.textContent = urgentStatus;
    urgentStatusNode.dataset.state = urgentConfig.accepting === true
      ? 'accepting'
      : urgentConfig.accepting === false
        ? 'unavailable'
        : 'not-configured';
    document.getElementById('swResponseTime').textContent =
      typeof urgentConfig.responseTime === 'string' && urgentConfig.responseTime.trim()
        ? urgentConfig.responseTime.trim()
        : 'Not specified';
  }

  function setupServiceDialog() {
    const dialog = document.getElementById('swServiceDialog');
    const title = document.getElementById('swDialogTitle');
    const description = document.getElementById('swDialogDescription');
    const icon = document.getElementById('swDialogIcon');
    const tech = document.getElementById('swDialogTech');
    const closeButton = document.getElementById('swDialogClose');
    const contactLink = document.getElementById('swDialogContact');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    serviceGrid.addEventListener('click', (event) => {
      const button = event.target.closest('[data-service-details]');
      if (!button) return;
      const service = serviceItems.find((item) => item.id === button.dataset.serviceDetails);
      if (!service) return;
      title.textContent = service.title;
      description.textContent = service.details;
      icon.replaceChildren(makeIcon(service.icon));
      renderChips(tech, service.technologies);
      contactLink.dataset.inquiryService = service.id;
      dialog.showModal();
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  function setupInquiryPrefill() {
    const categorySelect = document.getElementById('swInquiryCategory');
    const titleInput = document.getElementById('swInquiryTitle');
    const inquiry = document.getElementById('project-inquiry');
    document.addEventListener('click', (event) => {
      const link = event.target.closest('[data-inquiry-service]');
      if (!link) return;
      const service = serviceItems.find((item) => item.id === link.dataset.inquiryService);
      if (service) {
        categorySelect.value = service.category;
        titleInput.value = 'Project inquiry: ' + service.title;
      }
      if (inquiry) inquiry.open = true;
      if (link.closest('dialog')) {
        const dialog = link.closest('dialog');
        if (typeof dialog.close === 'function') dialog.close();
      }
    });

    document.querySelectorAll('.sw-urgent-card a[href="#project-inquiry"]').forEach((link) => {
      link.addEventListener('click', () => {
        if (inquiry) inquiry.open = true;
        categorySelect.value = '';
        titleInput.value = '';
      });
    });
  }

  function todayAtMidnight() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function dateValue(date) {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');
  }

  function setupCalendar() {
    const monthLabel = document.getElementById('swCalendarMonth');
    const daysContainer = document.getElementById('swCalendarDays');
    const selectedLabel = document.getElementById('swSelectedDate');
    const timeInput = document.getElementById('swMeetingTime');
    const meetingForm = document.getElementById('swMeetingForm');
    const status = document.getElementById('swMeetingStatus');
    const submitButton = meetingForm.querySelector('button[type="submit"]');
    const submitLabel = submitButton.textContent.trim();
    const today = todayAtMidnight();
    let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    let selectedDate = null;

    function renderCalendar() {
      const year = visibleMonth.getFullYear();
      const month = visibleMonth.getMonth();
      const firstDay = new Date(year, month, 1).getDay();
      const numberOfDays = new Date(year, month + 1, 0).getDate();
      monthLabel.textContent = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(visibleMonth);
      daysContainer.replaceChildren();
      for (let blank = 0; blank < firstDay; blank += 1) {
        const empty = document.createElement('span');
        empty.className = 'sw-calendar-empty';
        empty.setAttribute('aria-hidden', 'true');
        daysContainer.appendChild(empty);
      }
      for (let day = 1; day <= numberOfDays; day += 1) {
        const date = new Date(year, month, day);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'sw-calendar-day';
        button.textContent = String(day);
        button.setAttribute('aria-label', new Intl.DateTimeFormat(undefined, {
          dateStyle: 'full'
        }).format(date));
        button.disabled = date < today;
        if (date.getTime() === today.getTime()) button.classList.add('is-today');
        button.setAttribute('aria-pressed', String(Boolean(selectedDate && dateValue(selectedDate) === dateValue(date))));
        button.addEventListener('click', () => {
          selectedDate = date;
          selectedLabel.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
          status.textContent = '';
          status.removeAttribute('data-state');
          renderCalendar();
        });
        daysContainer.appendChild(button);
      }
    }

    document.getElementById('swPrevMonth').addEventListener('click', () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
      renderCalendar();
    });
    document.getElementById('swNextMonth').addEventListener('click', () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
      renderCalendar();
    });
    document.getElementById('swInquiryDeadline').min = dateValue(today);
    renderCalendar();

    meetingForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.textContent = '';
      status.removeAttribute('data-state');
      if (!meetingForm.checkValidity()) {
        meetingForm.reportValidity();
        return;
      }
      if (!selectedDate) {
        status.textContent = 'Choose a preferred meeting date first.';
        status.dataset.state = 'error';
        document.getElementById('swCalendarDays').querySelector('.sw-calendar-day:not(:disabled)')?.focus();
        return;
      }
      if (selectedDate < todayAtMidnight()) {
        status.textContent = 'Past dates cannot be selected. Choose a future date.';
        status.dataset.state = 'error';
        return;
      }
      if (!timeInput.value) {
        timeInput.focus();
        return;
      }

      const email = document.getElementById('swMeetingEmail').value.trim();
      const purpose = document.getElementById('swMeetingPurpose').value.trim();
      const meetingType = document.getElementById('swMeetingType').value;
      const dateLabel = new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(selectedDate);
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time';
      const payload = {
        name: document.getElementById('swMeetingName').value.trim(),
        contact: email,
        email,
        subject: 'Meeting request: ' + dateValue(selectedDate),
        message: [
          'Meeting request (not a confirmed booking).',
          'Preferred date: ' + dateLabel,
          'Preferred time: ' + timeInput.value,
          'Time zone: ' + timeZone,
          'Meeting type: ' + meetingType,
          'Purpose: ' + purpose
        ].join('\n')
      };

      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';
      setFormStatus(status, 'Sending your meeting request to the contact service...', 'pending');
      try {
        await sendContactRequest(payload);
        meetingForm.reset();
        selectedDate = null;
        selectedLabel.textContent = 'Select a date';
        renderCalendar();
        setFormStatus(status, 'Your meeting request was accepted by the contact service. This is not a confirmed booking; availability will be confirmed separately.', 'success');
      } catch (error) {
        setFormStatus(status, error.message || 'The meeting request could not be submitted. Please try again.', 'error');
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = submitLabel;
      }
    });
  }

  function apiBaseUrl() {
    if (window.location.origin.includes('vercel.app')) return 'https://srinath-potharaju.onrender.com';
    return window.location.origin.startsWith('http') ? window.location.origin : 'http://localhost:5000';
  }

  async function sendContactRequest(payload) {
    const response = await fetch(apiBaseUrl() + '/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    let result;
    try {
      result = await response.json();
    } catch (error) {
      throw new Error('The contact service returned an unreadable response.');
    }
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'The contact service rejected the request.');
    }
  }

  function setFormStatus(status, message, state) {
    status.textContent = message;
    status.dataset.state = state;
  }

  function setupLeadForm(formId, statusId, submitLabel, makePayload) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    const submitButton = form.querySelector('button[type="submit"]');
    const defaultLabel = submitButton.textContent.trim();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.textContent = '';
      status.removeAttribute('data-state');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const payload = makePayload(new FormData(form));
      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';
      setFormStatus(status, 'Sending your request to the existing contact service...', 'pending');
      try {
        await sendContactRequest(payload);
        form.reset();
        setFormStatus(status, 'Your request was accepted by the contact service. Email delivery depends on the backend mail configuration.', 'success');
      } catch (error) {
        setFormStatus(status, error.message || 'The request could not be submitted. Please try again.', 'error');
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = submitLabel || defaultLabel;
      }
    });
  }

  function setupCollaborationForm() {
    const toggle = document.getElementById('swToggleCollab');
    const dialog = document.getElementById('swCollabDialog');
    const closeButton = document.getElementById('swCloseCollabDialog');
    if (!toggle || !dialog || !closeButton || typeof dialog.showModal !== 'function') return;

    const restoreTrigger = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    };
    const closeDialog = () => {
      if (!dialog.open) return;
      dialog.close();
      restoreTrigger();
    };

    toggle.addEventListener('click', () => {
      if (dialog.open) return;
      toggle.setAttribute('aria-expanded', 'true');
      dialog.showModal();
      const firstInput = dialog.querySelector('input');
      if (firstInput) firstInput.focus();
    });
    closeButton.addEventListener('click', closeDialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      closeDialog();
    });
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeDialog();
    });
    dialog.addEventListener('close', restoreTrigger);

    setupLeadForm('swCollabForm', 'swCollabStatus', 'Send Request', (formData) => {
      const value = (name) => String(formData.get(name) || '').trim();
      const email = value('email');
      return {
        name: value('name'),
        contact: email,
        email,
        subject: 'Collaboration request: ' + value('category'),
        message: [
          'Skills: ' + value('skills'),
          'GitHub profile: ' + (value('github') || 'Not provided'),
          'Project category: ' + value('category'),
          'Project idea: ' + value('idea'),
          'Message: ' + value('message')
        ].join('\n')
      };
    });
  }

  function setupInquiryForm() {
    const methodSelect = document.getElementById('swPreferredContact');
    const phoneField = document.getElementById('swPhoneField');
    const phoneInput = phoneField.querySelector('input');
    const form = document.getElementById('swInquiryForm');
    const syncPhoneRequirement = () => {
      const needsPhone = methodSelect.value === 'Phone';
      phoneField.hidden = !needsPhone;
      phoneInput.required = needsPhone;
    };
    methodSelect.addEventListener('change', syncPhoneRequirement);
    form.addEventListener('reset', () => window.setTimeout(syncPhoneRequirement, 0));

    setupLeadForm('swInquiryForm', 'swInquiryStatus', 'Submit Project Inquiry', (formData) => {
      const value = (name) => String(formData.get(name) || '').trim();
      const email = value('email');
      const title = value('title');
      return {
        name: value('name'),
        contact: email,
        email,
        company: value('company'),
        subject: 'Project inquiry: ' + title,
        message: [
          'Project title: ' + title,
          'Project category: ' + value('category'),
          'Project description: ' + value('description'),
          'Expected budget: ' + value('budget'),
          'Expected deadline: ' + value('deadline'),
          'Preferred contact method: ' + value('preferredContact'),
          'Phone: ' + (value('phone') || 'Not provided')
        ].join('\n')
      };
    });
  }

  renderServices();
  renderAvailability();
  setupServiceDialog();
  setupInquiryPrefill();
  setupCalendar();
  setupCollaborationForm();
  setupInquiryForm();
})();
