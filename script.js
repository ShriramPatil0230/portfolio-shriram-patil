document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.body;
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const dlBtn = document.getElementById('download-resume');
  const form = document.getElementById('contact-form');
  const cfName = document.getElementById('cf-name');
  const cfEmail = document.getElementById('cf-email');
  const cfMessage = document.getElementById('cf-message');
  const cfSubmit = document.getElementById('cf-submit');
  const formSuccess = document.getElementById('form-success');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const savedTheme = localStorage.getItem('sp-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('sp-theme', nextTheme);
  });

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks?.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  navLinks?.querySelectorAll('a').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      hamburger?.setAttribute('aria-label', 'Open menu');
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!hamburger?.contains(target) && !navLinks?.contains(target)) {
      hamburger?.classList.remove('open');
      navLinks?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      hamburger?.setAttribute('aria-label', 'Open menu');
    }
  });

  const setActiveNav = () => {
    const currentScroll = window.scrollY + 120;
    let currentId = sections[0]?.id || '';

    sections.forEach((section) => {
      if (currentScroll >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navAnchors.forEach((anchor) => {
      anchor.classList.toggle('active', anchor.getAttribute('href') === `#${currentId}`);
    });
  };

  const handleNavbar = () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 20);
    setActiveNav();
  };

  window.addEventListener('scroll', handleNavbar, { passive: true });
  handleNavbar();

  const revealItems = document.querySelectorAll('[data-aos]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -50px 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('revealed'));
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((button) => {
        button.classList.remove('active');
        button.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const { filter } = btn.dataset;
      projectCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        if (show) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  dlBtn?.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = 'https://drive.google.com/file/d/1ELnlAKxWYuBCez5Q8TVk3y07oSIMIhbd/view?usp=drive_link';
    link.download = 'https://drive.google.com/file/d/1ELnlAKxWYuBCez5Q8TVk3y07oSIMIhbd/view?usp=drive_link';
    document.body.appendChild(link);
    link.click();
    link.remove();
  });

  const showError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorId);
    errorEl.textContent = message;
  };

  const clearError = (input, errorId) => {
    const errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    input.classList.remove('error');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    errorEl.textContent = '';
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  cfName?.addEventListener('blur', () => {
    if (cfName.value.trim()) clearError(cfName, 'cf-name-error');
    else showError(cfName, 'cf-name-error', 'Name is required.');
  });

  cfEmail?.addEventListener('blur', () => {
    const value = cfEmail.value.trim();
    if (!value) showError(cfEmail, 'cf-email-error', 'Email is required.');
    else if (!isValidEmail(value)) showError(cfEmail, 'cf-email-error', 'Enter a valid email address.');
    else clearError(cfEmail, 'cf-email-error');
  });

  cfMessage?.addEventListener('blur', () => {
    if (cfMessage.value.trim().length >= 10) clearError(cfMessage, 'cf-message-error');
    else showError(cfMessage, 'cf-message-error', 'Message must be at least 10 characters.');
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    let valid = true;

    if (!cfName?.value.trim()) {
      showError(cfName, 'cf-name-error', 'Name is required.');
      valid = false;
    } else {
      clearError(cfName, 'cf-name-error');
    }

    const emailValue = cfEmail?.value.trim() || '';
    if (!emailValue) {
      showError(cfEmail, 'cf-email-error', 'Email is required.');
      valid = false;
    } else if (!isValidEmail(emailValue)) {
      showError(cfEmail, 'cf-email-error', 'Enter a valid email address.');
      valid = false;
    } else {
      clearError(cfEmail, 'cf-email-error');
    }

    const messageValue = cfMessage?.value.trim() || '';
    if (messageValue.length < 10) {
      showError(cfMessage, 'cf-message-error', 'Message must be at least 10 characters.');
      valid = false;
    } else {
      clearError(cfMessage, 'cf-message-error');
    }

    if (!valid) {
      form.querySelector('.error')?.focus();
      return;
    }

    if (cfSubmit) {
      cfSubmit.disabled = true;
      cfSubmit.textContent = 'Sending...';
    }

    window.setTimeout(() => {
      form.reset();
      formSuccess?.removeAttribute('hidden');
      formSuccess?.focus();
      if (cfSubmit) {
        cfSubmit.disabled = false;
        cfSubmit.textContent = 'Send Message';
      }
      window.setTimeout(() => formSuccess?.setAttribute('hidden', ''), 4000);
    }, 900);
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  const tiltElements = document.querySelectorAll('[data-tilt]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    tiltElements.forEach((element) => {
      const maxRotate = 10;

      const resetTilt = () => {
        element.style.transform = '';
      };

      element.addEventListener('pointermove', (event) => {
        const rect = element.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * maxRotate * 2;
        const rotateX = (0.5 - py) * maxRotate * 2;
        element.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        if (element.hasAttribute('data-tilt-glow')) {
          element.classList.add('tilt-glow');
        }
      });

      element.addEventListener('pointerleave', () => {
        resetTilt();
        element.classList.remove('tilt-glow');
      });

      element.addEventListener('pointercancel', () => {
        resetTilt();
        element.classList.remove('tilt-glow');
      });
    });
  }
});
