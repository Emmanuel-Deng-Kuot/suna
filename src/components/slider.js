/**
 * slider.js
 * Controls:
 *  1. Hero section dot-pagination slider
 *  2. Collection section prev/next carousel
 *  3. Testimonials slider
 *  4. Inspiration side-dots slider
 */

(function () {
    'use strict';
  
    // ── 1. Hero Dots ─────────────────────────────────────────────────────────
    function initHeroDots() {
      const dots = document.querySelectorAll('.hero .dots span');
      if (!dots.length) return;
  
      let current = 0;
      let autoPlayTimer;
  
      function goTo(index) {
        dots[current].classList.remove('active');
        current = (index + dots.length) % dots.length;
        dots[current].classList.add('active');
      }
  
      function startAutoPlay() {
        autoPlayTimer = setInterval(() => {
          goTo(current + 1);
        }, 4000);
      }
  
      function stopAutoPlay() {
        clearInterval(autoPlayTimer);
      }
  
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
          stopAutoPlay();
          goTo(i);
          startAutoPlay();
        });
      });
  
      startAutoPlay();
    }
  
    // ── 2. Collection Carousel ───────────────────────────────────────────────
    function initCollectionCarousel() {
      const prevBtn = document.querySelector('.collection .prev');
      const nextBtn = document.querySelector('.collection .next');
      const cards   = document.querySelector('.collection-cards');
      if (!prevBtn || !nextBtn || !cards) return;
  
      const cardWidth = () => {
        const card = cards.querySelector('.set-card');
        if (!card) return 320;
        const style = window.getComputedStyle(card);
        return card.offsetWidth + parseInt(style.marginRight || 0, 10) + 24;
      };
  
      nextBtn.addEventListener('click', () => {
        cards.scrollBy({ left: cardWidth(), behavior: 'smooth' });
      });
  
      prevBtn.addEventListener('click', () => {
        cards.scrollBy({ left: -cardWidth(), behavior: 'smooth' });
      });
    }
  
    // ── 3. Testimonials Slider ───────────────────────────────────────────────
    function initTestimonialsSlider() {
      const slider = document.querySelector('.testimonials-slider');
      if (!slider) return;
  
      let startX = 0;
      let isDragging = false;
  
      slider.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX - slider.scrollLeft;
        slider.style.cursor = 'grabbing';
      });
  
      slider.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        slider.scrollLeft = e.pageX - startX;
      });
  
      ['mouseup', 'mouseleave'].forEach((evt) => {
        slider.addEventListener(evt, () => {
          isDragging = false;
          slider.style.cursor = 'grab';
        });
      });
  
      // Touch support
      let touchStartX = 0;
      slider.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
      }, { passive: true });
  
      slider.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          slider.scrollBy({ left: diff > 0 ? 320 : -320, behavior: 'smooth' });
        }
      }, { passive: true });
    }
  
    // ── 4. Inspiration Side-Dots ─────────────────────────────────────────────
    function initInspirationDots() {
      const dots = document.querySelectorAll('.inspiration-wrapper .side-dots span');
      if (!dots.length) return;
  
      let current = 0;
  
      function goTo(index) {
        dots[current].classList.remove('active');
        current = (index + dots.length) % dots.length;
        dots[current].classList.add('active');
      }
  
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => goTo(i));
      });
  
      setInterval(() => goTo(current + 1), 3500);
    }
  
    // ── Init ─────────────────────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', () => {
      initHeroDots();
      initCollectionCarousel();
      initTestimonialsSlider();
      initInspirationDots();
    });
  })();