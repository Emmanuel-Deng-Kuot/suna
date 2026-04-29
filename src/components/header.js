
(function () {
    'use strict';
  
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('.navbar li a');
    const sections = document.querySelectorAll('main > section[id]');
  
    // ── Sticky / shadow on scroll ────────────────────────────────────────────
    function onScroll() {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
  
      highlightActiveNav();
    }
  
    // ── Highlight nav link whose section is in view ──────────────────────────
    function highlightActiveNav() {
      if (!sections.length) return;
  
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });
  
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }
  
    // ── Smooth scroll for nav links that are anchor links ───────────────────
    function initSmoothScroll() {
      navLinks.forEach((link) => {
        link.addEventListener('click', function (e) {
          const href = this.getAttribute('href');
          if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
  
          // Set clicked link as active immediately
          navLinks.forEach((l) => l.classList.remove('active'));
          this.classList.add('active');
        });
      });
    }
  
    // ── Init ─────────────────────────────────────────────────────────────────
    function init() {
      window.addEventListener('scroll', onScroll, { passive: true });
      initSmoothScroll();
      onScroll(); // run once on load
    }
  
    document.addEventListener('DOMContentLoaded', init);
  })();