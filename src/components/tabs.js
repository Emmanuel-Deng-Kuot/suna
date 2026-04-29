/**
 * tabs.js
 * Handles the Best Seller / New Arrivals / Hot Items tab switching
 * in the .best-seller section.
 *
 * Since the products are static in the HTML, the tab system manages:
 *  - Active tab highlighting
 *  - Filtering product cards by a data-tab attribute (if present),
 *    or showing all cards when no filter is applied (graceful fallback).
 */

(function () {
    'use strict';
  
    function initTabs() {
      const tabList    = document.querySelector('.best-seller .tabs');
      const tabItems   = document.querySelectorAll('.best-seller .tabs span');
      const productsRow = document.querySelector('.best-seller .products-row');
      if (!tabList || !tabItems.length || !productsRow) return;
  
      // Map tab labels to data-tab attribute values
      const tabMap = {
        'Best Seller'  : 'best-seller',
        'New Arrivals' : 'new-arrivals',
        'Hot Items'    : 'hot-items',
      };
  
      function activateTab(tabEl) {
        tabItems.forEach((t) => t.classList.remove('active'));
        tabEl.classList.add('active');
  
        const label = tabEl.textContent.trim();
        const key   = tabMap[label];
  
        filterProducts(key);
      }
  
      function filterProducts(key) {
        const cards = productsRow.querySelectorAll('.product-card');
  
        cards.forEach((card) => {
          const cardTab = card.dataset.tab;
  
          // If no data-tab attributes exist at all, show everything
          const hasTabData = [...cards].some((c) => c.dataset.tab);
          if (!hasTabData) {
            card.style.display = '';
            return;
          }
  
          if (!cardTab || cardTab === key) {
            card.style.display = '';
            card.classList.add('tab-visible');
            card.classList.remove('tab-hidden');
          } else {
            card.style.display = 'none';
            card.classList.add('tab-hidden');
            card.classList.remove('tab-visible');
          }
        });
      }
  
      tabItems.forEach((tab) => {
        tab.addEventListener('click', () => activateTab(tab));
      });
  
      // Set first tab active on load
      if (tabItems[0]) {
        tabItems[0].classList.add('active');
        filterProducts(tabMap[tabItems[0].textContent.trim()]);
      }
    }
  
    document.addEventListener('DOMContentLoaded', initTabs);
  })();