/**
 * dropdown.js
 * Handles:
 *  1. Category search dropdown (All Categories select + search input)
 *  2. Language selector (EN / ID) — stores choice in sessionStorage
 *  3. Currency selector (USD / IDR) — stores choice in sessionStorage
 *  4. Home-section tab list (Tailored for Tranquility, etc.)
 */

(function () {
    'use strict';
  
    // ── 1. Search input + category select focus behavior ─────────────────────
    function initSearchDropdown() {
      const wrapper    = document.querySelector('.search-wrapper');
      const input      = wrapper && wrapper.querySelector('input[type="text"]');
      const categoryEl = wrapper && wrapper.querySelector('select');
      if (!wrapper || !input) return;
  
      input.addEventListener('focus', () => {
        wrapper.classList.add('focused');
      });
  
      input.addEventListener('blur', () => {
        wrapper.classList.remove('focused');
      });
  
      // Press Enter to simulate search submission
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const query    = input.value.trim();
          const category = categoryEl ? categoryEl.value : 'All Categories';
          if (query) {
            console.info(`[Search] Query: "${query}" | Category: "${category}"`);
            // Replace with real search logic / routing as needed
          }
        }
      });
    }
  
    // ── 2. Language selector ──────────────────────────────────────────────────
    function initLanguageSelector() {
      const langSelect = document.querySelector('.select-language');
      if (!langSelect) return;
  
      const saved = sessionStorage.getItem('suna-lang');
      if (saved) {
        [...langSelect.options].forEach((opt) => {
          opt.selected = opt.value === saved;
        });
      }
  
      langSelect.addEventListener('change', () => {
        const chosen = langSelect.value;
        sessionStorage.setItem('suna-lang', chosen);
        console.info(`[Language] Switched to: ${chosen}`);
        // Hook into i18n system here if needed
      });
    }
  
    // ── 3. Currency selector ─────────────────────────────────────────────────
    function initCurrencySelector() {
      const currencySelect = document.querySelector('.select-usd');
      if (!currencySelect) return;
  
      const saved = sessionStorage.getItem('suna-currency');
      if (saved) {
        [...currencySelect.options].forEach((opt) => {
          opt.selected = opt.text === saved;
        });
      }
  
      currencySelect.addEventListener('change', () => {
        const chosen = currencySelect.options[currencySelect.selectedIndex].text;
        sessionStorage.setItem('suna-currency', chosen);
        console.info(`[Currency] Switched to: ${chosen}`);
        // Trigger price-update logic here if needed
      });
    }
  
    // ── 4. Home-section vertical tab list ───────────────────────────────────
    function initHomeSectionTabs() {
      const listItems = document.querySelectorAll('.home-section .left-content ul li');
      if (!listItems.length) return;
  
      listItems.forEach((item) => {
        item.addEventListener('click', () => {
          listItems.forEach((li) => li.classList.remove('active'));
          item.classList.add('active');
        });
      });
    }
  
    // ── Init ─────────────────────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', () => {
      initSearchDropdown();
      initLanguageSelector();
      initCurrencySelector();
      initHomeSectionTabs();
    });
  })();