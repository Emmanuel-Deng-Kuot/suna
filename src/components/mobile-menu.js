/**
 * mobile-menu.js
 * Fixed version - properly injects hamburger button and handles responsive menu
 */

(function () {
  'use strict';

  const MOBILE_BP = 768;
  let hamburger = null;
  let overlay = null;

  function buildHamburger() {
    const btn = document.createElement('button');
    btn.className = 'hamburger';
    btn.setAttribute('aria-label', 'Toggle navigation');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = `
      <span></span>
      <span></span>
      <span></span>
    `;
    return btn;
  }

  function buildOverlay() {
    const overlayDiv = document.createElement('div');
    overlayDiv.className = 'nav-overlay';
    document.body.appendChild(overlayDiv);
    return overlayDiv;
  }

  function openMenu(navbar) {
    navbar.classList.add('open');
    if (overlay) overlay.classList.add('visible');
    if (hamburger) {
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeMenu(navbar) {
    navbar.classList.remove('open');
    if (overlay) overlay.classList.remove('visible');
    if (hamburger) {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  function toggleMenu(navbar) {
    if (navbar.classList.contains('open')) {
      closeMenu(navbar);
    } else {
      openMenu(navbar);
    }
  }

  function initMobileMenu() {
    const navbar = document.querySelector('.navbar');
    const topHeader = document.querySelector('.top-header');
    
    if (!navbar || !topHeader) {
      console.warn('Mobile menu: Required elements not found');
      return;
    }

    // Remove existing hamburger if any
    const existingHamburger = document.querySelector('.hamburger');
    if (existingHamburger) existingHamburger.remove();
    
    const existingOverlay = document.querySelector('.nav-overlay');
    if (existingOverlay) existingOverlay.remove();

    hamburger = buildHamburger();
    overlay = buildOverlay();
    
    // Insert hamburger before header-icons on mobile
    const headerIcons = document.querySelector('.header-icons');
    if (headerIcons && window.innerWidth <= MOBILE_BP) {
      topHeader.insertBefore(hamburger, headerIcons);
    } else {
      topHeader.appendChild(hamburger);
    }

    function handleClick() {
      toggleMenu(navbar);
    }

    hamburger.addEventListener('click', handleClick);
    overlay.addEventListener('click', () => closeMenu(navbar));

    // Close menu when nav link is clicked
    navbar.querySelectorAll('a, li').forEach((element) => {
      element.addEventListener('click', (e) => {
        if (window.innerWidth <= MOBILE_BP && !e.target.closest('.hamburger')) {
          closeMenu(navbar);
        }
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navbar.classList.contains('open')) {
        closeMenu(navbar);
      }
    });

    // Handle resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > MOBILE_BP) {
        closeMenu(navbar);
        if (hamburger) hamburger.style.display = 'none';
      } else {
        if (hamburger) hamburger.style.display = 'flex';
      }
    });

    // Trigger resize event to set initial state
    window.dispatchEvent(new Event('resize'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
  } else {
    initMobileMenu();
  }
})();