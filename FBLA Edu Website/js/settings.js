/**
 * TERRA – Settings: save display name to localStorage
 */
(function () {
  'use strict';

  var CURRENT_USER_KEY = 'terra-community-username';

  function getCurrentUserName() {
    try {
      return localStorage.getItem(CURRENT_USER_KEY) || '';
    } catch (_) {
      return '';
    }
  }

  function setCurrentUserName(name) {
    try {
      localStorage.setItem(CURRENT_USER_KEY, name);
    } catch (_) {}
  }

  function run() {
    var form = document.getElementById('settings-form');
    var input = document.getElementById('settings-username');
    var statusEl = document.getElementById('settings-status');
    if (!form || !input) return;

    input.value = getCurrentUserName();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (input.value || '').trim();
      if (!name) {
        if (statusEl) {
          statusEl.style.display = 'block';
          statusEl.textContent = 'Please enter a name.';
          statusEl.style.color = '#8b2d2d';
          statusEl.classList.remove('signup-confirmation');
        }
        return;
      }

      setCurrentUserName(name);
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.textContent = 'Settings saved.';
        statusEl.style.color = 'var(--green-accent)';
        statusEl.classList.add('signup-confirmation');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();

