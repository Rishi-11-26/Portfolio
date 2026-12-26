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
