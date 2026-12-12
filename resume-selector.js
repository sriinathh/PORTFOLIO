(() => {
  const dialog = document.getElementById('resumePickerDialog');
  const options = document.getElementById('resumeOptions');
  const status = document.getElementById('resumeDialogStatus');
  const closeButton = dialog?.querySelector('[data-resume-dialog-close]');
  if (!dialog || !options || !status || !closeButton) return;

  let resumes = null;
  let lastFocusedElement = null;

  function renderResumes(items) {
    options.replaceChildren();
    items.forEach((resume) => {
      const card = document.createElement('article');
      card.className = 'resume-option';

      const info = document.createElement('div');
      info.className = 'resume-option-info';

      const title = document.createElement('strong');
      title.textContent = resume.title;

      const fileName = document.createElement('span');
      fileName.textContent = `PDF · ${resume.filename}`;
      info.append(title, fileName);

      const actions = document.createElement('div');
      actions.className = 'resume-option-actions';

      const viewLink = document.createElement('a');
      viewLink.href = `/api/resumes/${encodeURIComponent(resume.id)}`;
      viewLink.target = '_blank';
      viewLink.rel = 'noopener';
      viewLink.textContent = 'View';
      viewLink.setAttribute('aria-label', `View ${resume.title} resume in a new tab`);

      const downloadLink = document.createElement('a');
      downloadLink.href = `${viewLink.href}?download=1`;
      downloadLink.textContent = 'Download';
      downloadLink.setAttribute('aria-label', `Download ${resume.title} resume`);

      actions.append(viewLink, downloadLink);
      card.append(info, actions);
      options.append(card);
    });
  }

  async function loadResumes() {
    if (resumes) {
      status.textContent = '';
      return;
    }

    status.textContent = 'Loading available resumes...';
    try {
      const response = await fetch('/api/resumes');
      if (!response.ok) throw new Error(`Resume list request failed (${response.status}).`);

      const data = await response.json();
      if (!data.success || !Array.isArray(data.resumes)) {
        throw new Error('The resume list response was invalid.');
      }

      resumes = data.resumes;
      renderResumes(resumes);
      status.textContent = resumes.length ? '' : 'No resumes are available right now.';
    } catch (error) {
      console.error('Could not load resumes:', error);
      status.textContent = 'Could not load resumes. Please try again.';
      resumes = null;
    }
  }

  document.querySelectorAll('[data-resume-picker]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      lastFocusedElement = trigger.closest('#mobileMenu')
        ? document.getElementById('mobileBtn')
        : trigger;
      if (typeof window.closeMobile === 'function') window.closeMobile();
      dialog.showModal();
      closeButton.focus();
      loadResumes();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
  });
})();
