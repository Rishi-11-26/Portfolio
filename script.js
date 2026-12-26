(() => {
  'use strict';

  const menuToggle = document.querySelector('#menuToggle');
  const primaryNav = document.querySelector('#primaryNav');
  const currentYear = document.querySelector('#currentYear');

  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  if (menuToggle && primaryNav) {
    const setMenu = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      primaryNav.classList.toggle('is-open', open);
    };

    menuToggle.addEventListener('click', () => {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 700) setMenu(false);
    });
  }

  // Click / tap / keyboard toggle for project screenshot color wake-up
  document.querySelectorAll('.project-visual[data-color-toggle]').forEach((visual) => {
    const entry = visual.closest('.project-entry');
    if (!entry) return;

    const toggleColor = () => {
      const active = entry.classList.toggle('is-color');
      visual.setAttribute('aria-pressed', String(active));
    };

    visual.addEventListener('click', toggleColor);
    visual.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleColor();
      }
    });
  });

  // Hero index floating color preview
  const heroIndex = document.querySelector('.hero-index');
  const heroPreview = document.querySelector('#heroPreview');
  const heroPreviewImg = document.querySelector('#heroPreviewImg');
  const heroPreviewLabel = document.querySelector('#heroPreviewLabel');

  if (heroIndex && heroPreview && heroPreviewImg && heroPreviewLabel) {
    const accentMap = {
      biopredict: 'var(--accent-biopredict)',
      seatsurge: 'var(--accent-seatsurge)',
      tsahaya: 'var(--accent-tsahaya)'
    };

    const showPreview = (link) => {
      const src = link.dataset.preview;
      const label = link.dataset.label || '';
      const project = link.dataset.project || '';
      if (src && heroPreviewImg.getAttribute('src') !== src) {
        heroPreviewImg.setAttribute('src', src);
      }
      heroPreviewLabel.textContent = label;
      heroPreview.style.setProperty('--preview-accent', accentMap[project] || 'var(--ink)');
      heroPreview.classList.add('is-visible');
    };

    const hidePreview = () => {
      heroPreview.classList.remove('is-visible');
    };

    heroIndex.querySelectorAll('.index-link').forEach((link) => {
      link.addEventListener('mouseenter', () => showPreview(link));
      link.addEventListener('focus', () => showPreview(link));
      link.addEventListener('blur', (event) => {
        if (!heroIndex.contains(event.relatedTarget)) hidePreview();
      });
    });

    heroIndex.addEventListener('mouseleave', hidePreview);
  }

  // Subtle tap/click toggle for availability status dot
  const availabilityRow = document.querySelector('.availability-row');
  if (availabilityRow) {
    const toggleAvailability = () => {
      availabilityRow.classList.toggle('is-active');
    };
    availabilityRow.addEventListener('click', toggleAvailability);
    availabilityRow.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleAvailability();
      }
    });
  }

  const form = document.querySelector('#contactForm');
  const status = document.querySelector('#formStatus');

  if (form && status) {
    const setStatus = (message, state) => {
      status.textContent = message;
      status.dataset.state = state || '';
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        setStatus('Please fill in all fields.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus('Please enter a valid email address.', 'error');
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      const originalLabel = submitButton.innerHTML;
      const formData = new FormData();
      formData.append('access_key', '18c8b651-bf8c-42b4-b0ef-6813e032d6e7');
      formData.append('name', name);
      formData.append('email', email);
      formData.append('message', message);

      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
      setStatus('', '');

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();
        if (response.status === 200) {
          setStatus('Message sent successfully!', 'success');
          form.reset();
        } else {
          setStatus(result.message || 'Something went wrong. Please try again.', 'error');
        }
      } catch (error) {
        setStatus('Network error. Please try again.', 'error');
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalLabel;
      }
    });
  }
})();
