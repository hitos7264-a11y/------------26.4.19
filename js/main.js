/* ===================================================================
   アメリカの貧困家庭の真実 - Main JavaScript
   テーマ切替 / ドロワーナビ / バック・トゥ・トップ / 演出
   =================================================================== */

(function () {
  'use strict';

  /* ========== THEME TOGGLE ========== */
  const THEME_KEY = 'poverty-truth-theme';
  const root = document.documentElement;

  function getSavedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function saveTheme(theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }
  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    // Update meta theme-color for mobile browser chrome
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0c0a09' : '#fafaf9');
    }
  }

  // Initial theme
  const initial = getSavedTheme() || (systemPrefersDark() ? 'dark' : 'light');
  applyTheme(initial);

  // Theme toggle button
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-action="toggle-theme"]');
    if (!btn) return;
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  });

  /* ========== DRAWER NAVIGATION ========== */
  const drawer = document.querySelector('.nav-drawer');
  const backdrop = document.querySelector('.nav-backdrop');

  function openDrawer() {
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-action="open-drawer"]')) { openDrawer(); return; }
    if (e.target.closest('[data-action="close-drawer"]')) { closeDrawer(); return; }
    if (e.target.classList && e.target.classList.contains('nav-backdrop')) { closeDrawer(); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ========== BACK TO TOP ========== */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    const onScroll = function () {
      if (window.scrollY > 400) backToTop.classList.add('visible');
      else backToTop.classList.remove('visible');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========== ACTIVE NAV LINK (based on path) ========== */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function (link) {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href && href === currentPath) link.classList.add('active');
  });

  /* ========== NUMBER COUNT-UP ANIMATION ========== */
  function animateCountUp(el) {
    const target = parseFloat(el.getAttribute('data-count-to'));
    if (isNaN(target)) return;
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = parseInt(el.getAttribute('data-duration') || '1400', 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const start = 0;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      const formatted = decimals > 0
        ? current.toFixed(decimals)
        : Math.round(current).toLocaleString('en-US');
      el.textContent = prefix + formatted + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCountUp(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('[data-count-to]').forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll('[data-count-to]').forEach(animateCountUp);
  }

  /* ========== FADE-IN ON SCROLL ========== */
  if ('IntersectionObserver' in window) {
    const fadeIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-fade-in]').forEach(function (el) {
      fadeIO.observe(el);
    });
  }

  /* ========== SMOOTH SCROLL FOR LOCAL ANCHORS ========== */
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    closeDrawer();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ========== CURRENT YEAR ========== */
  const yearEl = document.querySelector('[data-current-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
