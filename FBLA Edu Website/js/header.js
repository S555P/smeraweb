/**
 * TERRA – Shared header: logo, search bar, nav (optional injection)
 * Pages include header HTML; this script enhances search and ensures logo appears.
 */
(function () {
  'use strict';

  var CURRENT_USER_KEY = 'terra-community-username';

  function getCurrentPage() {
    var path = window.location.pathname || '';
    var file = path.split('/').pop() || '';
    if (file === '' || path.endsWith('/')) file = 'index.html';
    return file || 'index.html';
  }

  function setActiveNav() {
    var current = getCurrentPage();
    document.querySelectorAll('.main-nav a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href === current || (current === '' && href === 'index.html')) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  }

  function initSearch() {
    var form = document.getElementById('terra-search-form');
    var input = document.getElementById('terra-search-input');
    if (!form || !input) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (input.value || '').trim();
      if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
    });
  }

  function ensureProfileMenu() {
    var container = document.querySelector('.container-header');
    if (!container) return null;

    var existing = container.querySelector('.profile-menu');
    if (existing) return existing;

    var menu = document.createElement('div');
    menu.className = 'profile-menu';
    menu.innerHTML = '' +
      '<button type="button" class="profile-menu-btn" aria-label="User menu" aria-haspopup="menu" aria-expanded="false">' +
      '  <span class="profile-menu-icon" aria-hidden="true">👤</span>' +
      '</button>' +
      '<div class="profile-menu-dropdown" role="menu" aria-label="User menu options">' +
      '  <a role="menuitem" href="settings.html" class="profile-menu-link">Settings</a>' +
      '  <button type="button" role="menuitem" class="profile-menu-signout">Sign out</button>' +
      '</div>';

    // Put it at the right edge of the header (after the main nav).
    var nav = container.querySelector('.main-nav');
    if (nav && nav.nextSibling) container.insertBefore(menu, nav.nextSibling);
    else container.appendChild(menu);

    return menu;
  }

  function initProfileMenu() {
    var menu = ensureProfileMenu();
    if (!menu) return;

    var btn = menu.querySelector('.profile-menu-btn');
    var dropdown = menu.querySelector('.profile-menu-dropdown');
    var signoutBtn = menu.querySelector('.profile-menu-signout');

    function setExpanded(expanded) {
      if (!btn) return;
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      menu.classList.toggle('is-open', !!expanded);
    }

    // Hover/focus uses CSS, but clicks help on touch devices.
    if (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = menu.classList.contains('is-open');
        setExpanded(!isOpen);
      });

      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          setExpanded(false);
          btn.blur();
        }
      });
    }

    if (signoutBtn) {
      signoutBtn.addEventListener('click', function () {
        try { localStorage.removeItem(CURRENT_USER_KEY); } catch (_) {}
        setExpanded(false);
        window.location.href = 'index.html';
      });
    }

    // Close when clicking elsewhere.
    document.addEventListener('click', function () {
      setExpanded(false);
    });

    // Keep expanded state in sync when leaving the menu via keyboard focus.
    if (dropdown) {
      dropdown.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setExpanded(false);
      });
    }

    // If user hovers, don't leave JS state "stuck open".
    menu.addEventListener('mouseenter', function () {
      // No-op: CSS handles hover.
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setActiveNav();
      initSearch();
      initProfileMenu();
    });
  } else {
    setActiveNav();
    initSearch();
    initProfileMenu();
  }
})();
