/**
 * TERRA – Dashboard: read lesson progress from localStorage and update stats/badges
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'terra-lesson-progress';
  const LESSONS_PER_UNIT = 6;
  const TOTAL_UNITS = 6;
  const TOTAL_LESSONS = TOTAL_UNITS * LESSONS_PER_UNIT;

  function getStoredProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function countCompletedByUnit(progress) {
    const byUnit = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    Object.keys(progress).forEach(function (key) {
      if (!progress[key]) return;
      const m = key.match(/^u(\d+)-l\d+$/);
      if (m) {
        const u = parseInt(m[1], 10);
        if (u >= 1 && u <= 6) byUnit[u]++;
      }
    });
    return byUnit;
  }

  function run() {
    const progress = getStoredProgress();
    const byUnit = countCompletedByUnit(progress);
    let totalCompleted = 0;
    let unitsComplete = 0;
    for (let u = 1; u <= TOTAL_UNITS; u++) {
      totalCompleted += byUnit[u];
      if (byUnit[u] >= LESSONS_PER_UNIT) unitsComplete++;
    }
    const percent = TOTAL_LESSONS ? Math.round((totalCompleted / TOTAL_LESSONS) * 100) : 0;

    // Stats
    const statCompleted = document.getElementById('stat-completed');
    const statTotal = document.getElementById('stat-total');
    const statPercent = document.getElementById('stat-percent');
    const statUnits = document.getElementById('stat-units');
    if (statCompleted) statCompleted.textContent = totalCompleted;
    if (statTotal) statTotal.textContent = TOTAL_LESSONS;
    if (statPercent) statPercent.textContent = percent + '%';
    if (statUnits) statUnits.textContent = unitsComplete;

    // Unit progress bars and text
    for (let u = 1; u <= TOTAL_UNITS; u++) {
      const n = byUnit[u];
      const pct = Math.min(100, Math.round((n / LESSONS_PER_UNIT) * 100));
      const bar = document.getElementById('progress-unit' + u);
      const text = document.getElementById('unit' + u + '-text');
      if (bar) {
        bar.style.width = pct + '%';
        bar.setAttribute('aria-valuenow', pct);
      }
      if (text) text.textContent = n + ' of ' + LESSONS_PER_UNIT + ' lessons complete';
    }

    // Badges
    const badgeStart = document.getElementById('badge-start');
    const badgeU1 = document.getElementById('badge-u1');
    const badgeU3 = document.getElementById('badge-u3');
    const badgeAll = document.getElementById('badge-all');
    const badgeTutor = document.getElementById('badge-tutor');

    if (badgeStart) {
      if (totalCompleted >= 1) badgeStart.classList.add('earned');
      else badgeStart.classList.remove('earned');
    }
    if (badgeU1) {
      if (byUnit[1] >= LESSONS_PER_UNIT) badgeU1.classList.add('earned');
      else badgeU1.classList.remove('earned');
    }
    if (badgeU3) {
      const done = [1, 2, 3].every(function (u) { return byUnit[u] >= LESSONS_PER_UNIT; });
      if (done) badgeU3.classList.add('earned');
      else badgeU3.classList.remove('earned');
    }
    if (badgeAll) {
      if (unitsComplete >= TOTAL_UNITS) badgeAll.classList.add('earned');
      else badgeAll.classList.remove('earned');
    }
    if (badgeTutor) {
      try {
        const raw = localStorage.getItem('terra-schedule-signups');
        const signups = raw ? JSON.parse(raw) : {};
        const studyRaw = localStorage.getItem('terra-study-group-ids');
        const studyJoined = studyRaw ? JSON.parse(studyRaw) : [];
        const hasSchedule = signups && typeof signups === 'object' && Object.keys(signups).length > 0;
        const hasStudy = Array.isArray(studyJoined) && studyJoined.length > 0;
        if (hasSchedule || hasStudy) badgeTutor.classList.add('earned');
        else badgeTutor.classList.remove('earned');
      } catch (_) {
        badgeTutor.classList.remove('earned');
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
