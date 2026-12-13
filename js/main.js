/* ============================================================
   MAIN — Theme, navigation, and case studies
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Theme Toggle with Liquid Sweep Transition ---------- */
  const html = document.documentElement;
  const THEME_KEY = 'ukr-portfolio-theme';
  const themeStorage = {
    get() {
      try { return window.localStorage.getItem(THEME_KEY); } catch (_) { return null; }
    },
    set(value) {
      try { window.localStorage.setItem(THEME_KEY, value); } catch (_) { /* Storage may be disabled. */ }
    }
  };

  // Load saved theme or default to dark
  const savedTheme = themeStorage.get() || 'dark';
  html.setAttribute('data-theme', savedTheme);

  const sweepCircle = document.getElementById('themeSweepCircle');
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.addEventListener('click', event => {
      const toggle = document.getElementById('navMenuToggle');
      if (!toggle) return;
      if (event.target.closest('#navMenuToggle')) {
        const isOpen = navbar.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      } else if (event.target.closest('.nav-link')) {
        navbar.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !navbar.classList.contains('menu-open')) return;
      navbar.classList.remove('menu-open');
      const toggle = document.getElementById('navMenuToggle');
      toggle?.setAttribute('aria-expanded', 'false');
      toggle?.setAttribute('aria-label', 'Open navigation menu');
      toggle?.focus();
    });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.addEventListener('click', (event) => {
    if (!event.target.closest('#themeToggle')) return;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeStorage.set(next);
    window.dispatchEvent(new Event('theme-change'));
  });

  const contactForm = document.querySelector('.contact-form');
  const contactFeedback = contactForm?.querySelector('.contact-feedback');
  if (contactForm && contactFeedback) {
    let sending = false;
    window.submitPortfolioContact = async () => {
      if (sending) throw new Error('Message already sending');
      if (!contactForm.reportValidity()) {
        contactFeedback.textContent = 'Please complete the required fields before sending.';
        throw new Error('Invalid form');
      }
      sending = true;
      const fallback = contactForm.querySelector('[type="submit"]');
      if (fallback) fallback.disabled = true;
      contactFeedback.textContent = 'Sending your message…';
      try {
        const response = await fetch(contactForm.action, {
          method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          const detail = await response.json().catch(() => ({}));
          console.warn('Contact form rejected by Formspree', response.status, (detail.errors || []).map(item => item.code));
          const codes = (detail.errors || []).map(item => item.code);
          const unavailable = response.status === 404 || response.status === 410;
          const limited = response.status === 429;
          const message = codes.includes('TYPE_EMAIL') ? 'Please enter a valid email address, such as name@example.com.' :
            limited ? 'Too many messages were sent. Please wait a little and try again.' :
            unavailable ? 'The contact form is unavailable right now.' :
            'The contact form could not accept your message. Please try again.';
          throw new Error(message);
        }
        contactForm.reset();
        contactFeedback.textContent = 'Thanks! Your message has been sent.';
      } catch (error) {
        const reason = error instanceof TypeError ? 'Could not connect to the contact form. Check your connection and try again.' : error.message;
        contactFeedback.textContent = `${reason || 'Your message could not be sent.'} You can also email hello@utkarsh.ind.in.`;
        throw error;
      } finally {
        sending = false;
        if (fallback) fallback.disabled = false;
      }
    };
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      window.submitPortfolioContact().catch(() => {});
    });
  }

  /* ---------- Smooth Scroll (Lenis) ---------- */
  const smoothScroll = window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches;
  const lenis = smoothScroll && typeof window.Lenis === 'function' ? new window.Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    smoothTouch: false
  }) : null;

  // Expose Lenis globally so other components can access or control it
  if (lenis) window.lenis = lenis;

  // Sync Lenis with GSAP ScrollTrigger
  if (lenis && window.ScrollTrigger && window.gsap) {
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);
  }

  function updateCurrentSection() {
    const sectionLinks = [...document.querySelectorAll('.nav-link')].map(link => ({
      link,
      section: document.querySelector(link.getAttribute('href'))
    })).filter(item => item.section);
    const marker = window.innerHeight * 0.4;
    const current = sectionLinks.findLast(item => item.section.getBoundingClientRect().top <= marker);
    sectionLinks.forEach(({ link }) => {
      const active = link === current?.link;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', updateCurrentSection, { passive: true });
  window.addEventListener('resize', updateCurrentSection);
  updateCurrentSection();

  // Leave section links to the browser so the address bar, Back and focus work.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      if (window.gsap) {
        window.gsap.set('.reveal-char', { opacity: 1, y: '0%', rotateX: 0 });
      }
    });
  });

  // On phones, hide the floating menu while scrolling down so it does not cover controls.
  const mobileNav = document.querySelector('.nav-wrapper');
  const musicControls = document.querySelectorAll('.music-controls');
  const aboutSection = document.getElementById('about');
  let previousNavScroll = window.scrollY;
  let accumulatedNavDelta = 0;
  window.addEventListener('scroll', () => {
    if (!mobileNav) return;
    const current = Math.max(0, window.scrollY);
    const delta = current - previousNavScroll;
    previousNavScroll = current;
    if (!window.matchMedia('(max-width: 820px)').matches || current <= (aboutSection?.offsetTop ?? 0) + 120) {
      mobileNav.classList.remove('mobile-nav-hidden');
      accumulatedNavDelta = 0;
      return;
    }
    // Never let the fixed menu cover the music carousel's buttons.
    const overlapsControls = Array.from(musicControls).some(controls => {
      const box = controls.getBoundingClientRect();
      return box.bottom > 20 && box.top < 100;
    });
    if (overlapsControls && !mobileNav.querySelector('.navbar.menu-open')) {
      mobileNav.classList.add('mobile-nav-hidden');
      return;
    }
    accumulatedNavDelta = Math.sign(delta) === Math.sign(accumulatedNavDelta) ? accumulatedNavDelta + delta : delta;
    if (Math.abs(accumulatedNavDelta) < 16 || mobileNav.querySelector('.navbar.menu-open')) return;
    mobileNav.classList.toggle('mobile-nav-hidden', accumulatedNavDelta > 0);
    accumulatedNavDelta = 0;
  }, { passive: true });

  /* ---------- Scroll to Top Button ---------- */
  function updateScrollTop() {
    document.getElementById('scrollTopBtn')?.classList.toggle('visible', window.scrollY > 300);
  }
  window.addEventListener('scroll', updateScrollTop, { passive: true });
  window.addEventListener('glass-controls-ready', updateScrollTop);
  document.addEventListener('click', event => {
    if (!event.target.closest('#scrollTopBtn')) return;
    if (lenis) lenis.scrollTo(0, { duration: 1.5, ease: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    else window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });

  const projectDetailsData = {
    'satellite-crop': {
      title: "Satellite Crop Classification",
      category: "VIT Capstone Project",
      role: "VIT Capstone Project Contributor",
      stack: "Remote Sensing, Machine Learning, Google Earth Engine, Python",
      problem: "Traditional ground surveys for crop identification are slow, expensive, and fail to track regional agricultural trends under cloudy weather conditions.",
      strategy: "Built a remote-sensing analytics workflow that combines Sentinel-1 SAR (radar) and Sentinel-2 (optical) imagery on Google Earth Engine. Pre-processed datasets to filter cloud cover and trained Random Forest models to classify crop types.",
      impact: [
        "Combined Sentinel-1 radar and Sentinel-2 optical imagery in one workflow.",
        "Trained a Random Forest model to classify crop types."
      ],
      live: null,
      code: null
    },
    'cityflo-bi': {
      title: "CityFlo BI Dashboards",
      category: "Business Intelligence Dashboard",
      role: "Business Intelligence & Marketing Intern",
      stack: "Tableau, Python, PostgreSQL, BeautifulSoup, Selenium",
      problem: "Commuter route optimization and pricing changes were slow because data was scattered across third-party sources and required manual reporting.",
      strategy: "Created automated selenium-based scraping pipelines to extract location intelligence. Modeled databases in PostgreSQL to support Tableau geospatial heatmaps and pricing analytics.",
      impact: [
        "Automated parts of the data collection and reporting workflow.",
        "Built views the operations team could use to assess routes and pricing."
      ],
      live: null,
      code: null
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const caseStudyBtns = document.querySelectorAll('.btn-case-study');
  const modalWrapper = projectModal?.querySelector('.modal-wrapper');
  const modalBody = projectModal?.querySelector('.modal-container');

  if (projectModal && modalOverlay && modalCloseBtn && modalWrapper && caseStudyBtns.length > 0) {
    let modalTrigger = null;
    let closingModal = false;
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const closeModal = () => {
      if (closingModal || projectModal.getAttribute('aria-hidden') === 'true') return;
      closingModal = true;

      const finishClose = () => {
        projectModal.style.display = 'none';
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        const navWrapper = document.querySelector('.nav-wrapper');
        if (navWrapper) navWrapper.style.display = '';
        if (window.lenis) window.lenis.start();
        modalTrigger?.focus({ preventScroll: true });
        modalTrigger = null;
        closingModal = false;
      };

      if (window.gsap && !reducedMotion.matches) {
        window.gsap.killTweensOf([modalWrapper, modalOverlay]);
        window.gsap.to(modalWrapper, { y: 30, opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: finishClose });
        window.gsap.to(modalOverlay, { opacity: 0, duration: 0.2 });
      } else {
        finishClose();
      }
    };

    const trapModalFocus = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...modalWrapper.querySelectorAll(focusableSelector)].filter((element) => !element.hidden);
      if (focusable.length === 0) {
        event.preventDefault();
        modalWrapper.focus();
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
    };

    projectModal.addEventListener('keydown', trapModalFocus);

    // Open Modal
    caseStudyBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = btn.getAttribute('data-project');
        const data = projectDetailsData[projectId];
        if (!data) return;

        // Populate Modal Fields
        document.getElementById('modalTitle').innerText = data.title;
        document.getElementById('modalCategory').innerText = data.category;
        document.getElementById('modalRole').innerText = data.role;
        document.getElementById('modalStack').innerText = data.stack;
        document.getElementById('modalProblem').innerText = data.problem;
        document.getElementById('modalStrategy').innerText = data.strategy;

        const impactContainer = document.getElementById('modalImpact');
        impactContainer.innerHTML = '';
        data.impact.forEach(item => {
          const div = document.createElement('div');
          div.style.cssText = "padding:12px; background:var(--bg-subtle); border:1px solid var(--border-color); border-radius:8px;";
          div.innerHTML = `
            <div style="font-size:0.82rem; font-weight:600; color:var(--text-primary); line-height:1.4;">${item}</div>
          `;
          impactContainer.appendChild(div);
        });

        // Set Links
        const liveBtn = document.getElementById('modalLiveLink');
        const codeBtn = document.getElementById('modalCodeLink');

        if (data.live) {
          liveBtn.href = data.live;
          liveBtn.hidden = false;
        } else {
          liveBtn.removeAttribute('href');
          liveBtn.hidden = true;
        }

        if (data.code) {
          codeBtn.href = data.code;
          codeBtn.hidden = false;
        } else {
          codeBtn.removeAttribute('href');
          codeBtn.hidden = true;
        }

        // Initialize Lucide icons
        if (window.lucide) {
          window.lucide.createIcons({ node: projectModal });
        }

        // Show Modal
        projectModal.style.display = 'flex';
        if (modalBody) modalBody.scrollTop = 0;
        projectModal.setAttribute('aria-hidden', 'false');
        modalTrigger = btn;
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        const navWrapper = document.querySelector('.nav-wrapper');
        if (navWrapper) navWrapper.style.display = 'none';
        
        // Stop Lenis background scroll
        if (window.lenis) window.lenis.stop();

        // Animate elements
        if (window.gsap && !reducedMotion.matches) {
          window.gsap.fromTo(modalOverlay, { opacity: 0 }, { opacity: 1, duration: 0.3 });
          window.gsap.fromTo(modalWrapper, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, delay: 0.1, ease: 'power3.out' });
        } else {
          modalWrapper.style.removeProperty('transform');
          modalWrapper.style.removeProperty('opacity');
          modalOverlay.style.removeProperty('opacity');
        }
        modalCloseBtn.focus({ preventScroll: true });
      });
    });

    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
  }

  /* ---------- Mumbai Live Clock Widget ---------- */
  const clockEl = document.getElementById('mumbaiTime');
  if (clockEl) {
    const updateClock = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      clockEl.textContent = formatter.format(new Date());
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ---------- Command Palette Modal Interaction ---------- */
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdOverlay = document.getElementById('cmdOverlay');
  const cmdSearchInput = document.getElementById('cmdSearchInput');
  const cmdItems = document.querySelectorAll('.cmd-palette-item');

  if (cmdPalette && cmdSearchInput) {
    let activeIndex = 0;

    const showPalette = () => {
      // Clear input
      cmdSearchInput.value = '';
      cmdItems.forEach(item => item.style.display = 'flex');

      cmdPalette.style.display = 'flex';
      cmdPalette.classList.add('open');
      cmdPalette.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      const navWrapper = document.querySelector('.nav-wrapper');
      if (navWrapper) navWrapper.style.display = 'none';
      if (window.lenis) window.lenis.stop();
      
      setTimeout(() => cmdSearchInput.focus(), 50);
      activeIndex = 0;
      updateActiveItem();
    };

    const hidePalette = () => {
      cmdPalette.classList.remove('open');
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      const navWrapper = document.querySelector('.nav-wrapper');
      if (navWrapper) navWrapper.style.display = '';
      
      setTimeout(() => {
        cmdPalette.style.display = 'none';
        cmdPalette.setAttribute('aria-hidden', 'true');
        if (window.lenis) window.lenis.start();
      }, 300);
    };

    // Keyboard trigger: Cmd+K / Ctrl+K
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (projectModal?.getAttribute('aria-hidden') === 'false') return;
        e.preventDefault();
        if (cmdPalette.classList.contains('open')) {
          hidePalette();
        } else {
          showPalette();
        }
      }
    });

    if (cmdOverlay) cmdOverlay.addEventListener('click', hidePalette);

    // Escape closes palette
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cmdPalette.classList.contains('open')) {
        hidePalette();
      }
    });

    // Live filtering
    cmdSearchInput.addEventListener('input', () => {
      const val = cmdSearchInput.value.toLowerCase().trim();
      cmdItems.forEach(item => {
        const titleEl = item.querySelector('.cmd-palette-item-title');
        const text = titleEl ? titleEl.textContent.toLowerCase() : item.textContent.toLowerCase();
        if (text.includes(val)) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
      activeIndex = 0;
      updateActiveItem();
    });

    // Arrow keys + Enter navigation
    window.addEventListener('keydown', (e) => {
      if (!cmdPalette.classList.contains('open')) return;

      const visibleItems = Array.from(cmdItems).filter(item => item.style.display !== 'none');
      if (visibleItems.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % visibleItems.length;
        updateActiveItem();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
        updateActiveItem();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        visibleItems[activeIndex].click();
      }
    });

    const updateActiveItem = () => {
      const visibleItems = Array.from(cmdItems).filter(item => item.style.display !== 'none');
      cmdItems.forEach(item => item.classList.remove('active'));
      if (visibleItems[activeIndex]) {
        visibleItems[activeIndex].classList.add('active');
        visibleItems[activeIndex].scrollIntoView({ block: 'nearest' });
      }
    };

    // Click handler for item actions
    cmdItems.forEach(item => {
      item.addEventListener('click', () => {
        const action = item.getAttribute('data-action');
        const target = item.getAttribute('data-target');

        hidePalette();

        if (action === 'nav' && target) {
          const link = document.querySelector(`.nav-link[href="${target}"]`);
          if (link) link.click();
          else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'theme') {
          const themeToggle = document.getElementById('themeToggle');
          if (themeToggle) {
            setTimeout(() => themeToggle.click(), 350);
          }
        } else if (action === 'experience') {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Alt + number shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.altKey) {
        if (e.key >= '1' && e.key <= '5') {
          e.preventDefault();
          const navItems = Array.from(cmdItems).filter(item => item.getAttribute('data-action') === 'nav');
          const index = parseInt(e.key, 10) - 1;
          if (navItems[index]) navItems[index].click();
        } else if (e.key.toLowerCase() === 't') {
          e.preventDefault();
          const themeItem = Array.from(cmdItems).find(item => item.getAttribute('data-action') === 'theme');
          if (themeItem) themeItem.click();
        } else if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  /* ---------- Run Everything ---------- */
  window.initAnimations?.();
  window.lucide?.createIcons();

  /* ---------- Safety: Force-dismiss loader after 5s ---------- */
  setTimeout(() => {
    const loader = document.getElementById('pageLoader');
    if (loader && loader.style.display !== 'none') {
      loader.style.opacity = '0';
      loader.style.transition = 'opacity 0.4s ease';
      setTimeout(() => {
        loader.style.display = 'none';
        if (window.initAnimations) window.initAnimations();
      }, 400);
    }
  }, 2500);

})();
