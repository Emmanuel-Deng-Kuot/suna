/**
 * animations.js - Fixed with proper lazy loading and event listeners
 */

(function () {
  'use strict';

  // ── 1. Scroll Reveal with better performance ─────────────────────────────
  function initScrollReveal() {
    const REVEAL_CLASS = 'reveal';
    const VISIBLE_CLASS = 'reveal-visible';

    const targets = [
      '.categories .card',
      '.product-card',
      '.set-card',
      '.story-card',
      '.material-card',
      '.feature-items',
      '.testimonial-card',
      '.design-item',
      '.offer-content',
      '.home-section .grid .card',
      '.faq-item',
      '.inspiration-card',
    ].join(', ');

    const elements = document.querySelectorAll(targets);
    if (!elements.length) return;

    // Use a single observer instance
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(VISIBLE_CLASS);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    elements.forEach((el, i) => {
      el.classList.add(REVEAL_CLASS);
      observer.observe(el);
    });
  }

  // ── 2. Lazy Loading Images ──────────────────────────────────────────────
  function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback
      images.forEach(img => img.classList.add('loaded'));
    }
  }

  // ── 3. FAQ Accordion (improved) ─────────────────────────────────────────
  function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
      const checkbox = item.querySelector('input[type="checkbox"]');
      const answer = item.querySelector('.faq-answer');
      if (!checkbox || !answer) return;

      // Initialize state
      answer.style.maxHeight = checkbox.checked ? answer.scrollHeight + 'px' : '0px';
      answer.style.overflow = 'hidden';
      answer.style.transition = 'max-height 0.35s ease';

      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
          answer.style.maxHeight = '0px';
        }
      });
    });
  }

  // ── 4. Product Card Interactions (fixed) ────────────────────────────────
  function initProductCards() {
    // Add to Cart with better feedback
    document.querySelectorAll('.cart, .buy-btn').forEach((btn) => {
      // Remove existing listeners to avoid duplicates
      btn.removeEventListener('click', handleAddToCart);
      btn.addEventListener('click', handleAddToCart);
    });

    function handleAddToCart(e) {
      const btn = e.currentTarget;
      const originalText = btn.textContent;
      btn.textContent = '✓ Added!';
      btn.style.backgroundColor = '#4CAF50';
      btn.disabled = true;
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
        btn.disabled = false;
      }, 1500);
      
      // Dispatch custom event for cart tracking
      const productCard = btn.closest('.product-card, .set-card');
      if (productCard) {
        const productName = productCard.querySelector('h3, h4')?.textContent || 'Product';
        const productPrice = productCard.querySelector('.price')?.textContent || '';
        console.log(`[Cart] Added: ${productName} - ${productPrice}`);
      }
    }

    // Quick View with custom event
    document.querySelectorAll('.quick').forEach((btn) => {
      btn.removeEventListener('click', handleQuickView);
      btn.addEventListener('click', handleQuickView);
    });

    function handleQuickView(e) {
      const btn = e.currentTarget;
      const card = btn.closest('.product-card, .set-card');
      if (card) {
        const name = card.querySelector('h3, h4')?.textContent || 'Product';
        const price = card.querySelector('.price')?.textContent || '';
        console.log(`[Quick View] ${name} - ${price}`);
        alert(`Quick View: ${name}\n${price}`);
      }
    }

    // Variant image swap
    document.querySelectorAll('.variants img').forEach((variant) => {
      variant.removeEventListener('click', handleVariantClick);
      variant.addEventListener('click', handleVariantClick);
      variant.style.cursor = 'pointer';
    });

    function handleVariantClick(e) {
      const variant = e.currentTarget;
      const card = variant.closest('.product-card, .set-card');
      const mainImg = card?.querySelector('.product-image img, .set-image img');
      if (mainImg && variant.src) {
        mainImg.src = variant.src;
        // Remove selected class from siblings
        variant.parentElement.querySelectorAll('img').forEach(img => {
          img.classList.remove('selected');
        });
        variant.classList.add('selected');
      }
    }
  }

  // ── 5. Wishlist Toggle (fixed) ──────────────────────────────────────────
  function initWishlist() {
    const likeEl = document.querySelector('.inspiration-wrapper .like');
    if (!likeEl) return;

    let count = parseInt(likeEl.textContent.match(/\d+/)?.[0] || '5');
    let liked = false;

    likeEl.style.cursor = 'pointer';
    likeEl.removeEventListener('click', handleWishlistClick);
    likeEl.addEventListener('click', handleWishlistClick);

    function handleWishlistClick() {
      liked = !liked;
      count += liked ? 1 : -1;
      likeEl.innerHTML = `${liked ? '♥' : '♡'} ${count}`;
      likeEl.style.color = liked ? '#DC412D' : '';
    }
  }

  // ── 6. Subscribe Forms (fixed) ──────────────────────────────────────────
  function initSubscribeForms() {
    document.querySelectorAll('.subscribe-box').forEach((box) => {
      const input = box.querySelector('input[type="email"]');
      const btn = box.querySelector('button');
      if (!input || !btn) return;

      btn.removeEventListener('click', handleSubscribe);
      btn.addEventListener('click', handleSubscribe);

      function handleSubscribe() {
        const email = input.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email || !emailRegex.test(email)) {
          input.classList.add('error');
          input.style.border = '1px solid red';
          setTimeout(() => {
            input.classList.remove('error');
            input.style.border = '';
          }, 2000);
          return;
        }
        
        console.log(`[Subscribe] Email: ${email}`);
        const originalText = btn.textContent;
        btn.textContent = '✓ Subscribed!';
        btn.disabled = true;
        input.value = '';
        
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      }

      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') btn.click();
      });
    });
  }

  // ── 7. Initialize everything ────────────────────────────────────────────
  function init() {
    initScrollReveal();
    initLazyLoading();
    initFAQ();
    initProductCards();
    initWishlist();
    initSubscribeForms();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();