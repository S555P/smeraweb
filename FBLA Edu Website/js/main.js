/**
 * TERRA – Main script
 * Nav toggle, unit accordions, quizzes, lesson progress (localStorage), sign-up buttons
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'terra-lesson-progress';
  const EVENTS_KEY = 'terra-signed-events';

  function getStoredProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function setStoredProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function getSignedEvents() {
    try {
      const raw = localStorage.getItem(EVENTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function addSignedEvent(id) {
    const list = getSignedEvents();
    if (list.includes(id)) return;
    list.push(id);
    localStorage.setItem(EVENTS_KEY, JSON.stringify(list));
  }

  function removeSignedEvent(id) {
    const list = getSignedEvents().filter(function (x) { return x !== id; });
    localStorage.setItem(EVENTS_KEY, JSON.stringify(list));
  }

  // ----- Nav toggle (mobile) -----
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open);
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // ----- Unit accordions -----
  document.querySelectorAll('.unit-header').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const content = document.getElementById(btn.getAttribute('aria-controls'));
      if (!content) return;
      const isOpen = content.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen);
      const toggle = btn.querySelector('.unit-toggle');
      if (toggle) toggle.textContent = isOpen ? '▲' : '▼';
    });
  });

  // ----- Lesson checkboxes: load and save -----
  document.querySelectorAll('input[type="checkbox"][data-unit][data-lesson]').forEach(function (cb) {
    const unit = cb.getAttribute('data-unit');
    const lesson = cb.getAttribute('data-lesson');
    const key = 'u' + unit + '-l' + lesson;
    const progress = getStoredProgress();
    if (progress[key]) cb.checked = true;

    cb.addEventListener('change', function () {
      const progress = getStoredProgress();
      progress[key] = cb.checked;
      setStoredProgress(progress);
    });
  });

  // ----- Quizzes -----
  document.querySelectorAll('.quiz-block').forEach(function (block) {
    const options = block.querySelectorAll('.quiz-option');
    const feedback = block.querySelector('.quiz-feedback');
    if (!feedback) return;

    options.forEach(function (opt) {
      opt.addEventListener('click', function () {
        if (block.dataset.quizDone === 'true') return;
        options.forEach(function (o) {
          o.classList.remove('selected', 'correct', 'incorrect');
        });
        opt.classList.add('selected');
        const correct = opt.getAttribute('data-correct') === 'true';
        opt.classList.add(correct ? 'correct' : 'incorrect');
        if (correct) {
          feedback.textContent = 'Correct!';
          feedback.hidden = false;
        } else {
          const right = block.querySelector('.quiz-option[data-correct="true"]');
          if (right) right.classList.add('correct');
          feedback.textContent = 'Not quite. The correct answer is highlighted.';
          feedback.hidden = false;
        }
        block.dataset.quizDone = 'true';
      });
    });
  });

  // ----- Sign-up / Unsign buttons (schedule) -----
  document.querySelectorAll('.sign-up-btn').forEach(function (btn) {
    const eventId = btn.getAttribute('data-event');
    const signupLabel = btn.getAttribute('data-signup-label') || 'Sign up';
    const signed = getSignedEvents();
    function updateButton() {
      const isSigned = getSignedEvents().includes(eventId);
      if (isSigned) {
        btn.textContent = 'Signed up';
        btn.classList.add('signed');
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-signed');
        var unsign = btn.nextElementSibling;
        if (unsign && unsign.classList.contains('unsign-btn')) {
          unsign.style.display = 'inline-block';
        }
      } else {
        btn.textContent = signupLabel;
        btn.classList.remove('signed', 'btn-signed');
        btn.classList.add('btn-primary');
        var u = btn.nextElementSibling;
        if (u && u.classList.contains('unsign-btn')) {
          u.style.display = 'none';
        }
      }
    }
    if (signed.includes(eventId)) {
      btn.textContent = 'Signed up';
      btn.classList.add('signed', 'btn-signed');
      btn.classList.remove('btn-primary');
    }
    btn.addEventListener('click', function () {
      if (btn.classList.contains('signed')) return;
      addSignedEvent(eventId);
      updateButton();
    });
    var unsignBtn = document.createElement('button');
    unsignBtn.type = 'button';
    unsignBtn.className = 'btn btn-secondary unsign-btn';
    unsignBtn.textContent = 'Unsign';
    unsignBtn.style.display = signed.includes(eventId) ? 'inline-block' : 'none';
    unsignBtn.addEventListener('click', function () {
      removeSignedEvent(eventId);
      updateButton();
    });
    btn.parentNode.insertBefore(unsignBtn, btn.nextSibling);
    updateButton();
  });
})();
