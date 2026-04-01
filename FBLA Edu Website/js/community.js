/**
 * TERRA – Community: study group join / leave (localStorage)
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'terra-study-group-ids';

  var GROUPS = [
    { id: 'sg-map', title: 'Map skills & coordinates', desc: 'Practice latitude, longitude, and map reading with peers before quizzes.', meets: 'Wednesdays · 4:00 PM' },
    { id: 'sg-earth', title: 'Earth, seasons & time zones', desc: 'Unit 2 study hall: rotation, hemispheres, and time zone problems.', meets: 'Thursdays · 3:30 PM' },
    { id: 'sg-continents', title: 'Continents & landforms', desc: 'Review the seven continents, oceans, and major landforms together.', meets: 'Saturdays · 10:00 AM' },
    { id: 'sg-exam', title: 'Midterm prep (Units 1–3)', desc: 'Mixed review sessions leading up to exams. Open to all levels.', meets: 'Sundays · 2:00 PM' }
  ];

  function getJoinedIds() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function setJoinedIds(ids) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (_) {}
  }

  function isJoined(groupId) {
    return getJoinedIds().indexOf(groupId) !== -1;
  }

  function joinGroup(groupId) {
    var ids = getJoinedIds();
    if (ids.indexOf(groupId) === -1) {
      ids.push(groupId);
      setJoinedIds(ids);
    }
  }

  function leaveGroup(groupId) {
    var ids = getJoinedIds().filter(function (id) { return id !== groupId; });
    setJoinedIds(ids);
  }

  function escapeHtml(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function render() {
    var root = document.getElementById('terra-study-groups');
    if (!root) return;

    var html = '';
    GROUPS.forEach(function (g) {
      var joined = isJoined(g.id);
      html += '<div class="card study-group-card" data-group-id="' + escapeHtml(g.id) + '">';
      html += '<h3 class="mt-0">' + escapeHtml(g.title) + '</h3>';
      html += '<p class="meta">' + escapeHtml(g.meets) + '</p>';
      html += '<p>' + escapeHtml(g.desc) + '</p>';
      if (joined) {
        html += '<p class="signup-confirmation mt-0">You are signed up for this group. Meeting times match sessions on the <a href="schedule.html">Schedule</a> when available.</p>';
        html += '<button type="button" class="btn btn-secondary study-group-leave-btn" data-group-id="' + escapeHtml(g.id) + '">Leave group</button>';
      } else {
        html += '<button type="button" class="btn btn-primary study-group-join-btn" data-group-id="' + escapeHtml(g.id) + '">Join group</button>';
      }
      html += '</div>';
    });
    root.innerHTML = html;

    root.querySelectorAll('.study-group-join-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        joinGroup(btn.getAttribute('data-group-id'));
        render();
      });
    });
    root.querySelectorAll('.study-group-leave-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        leaveGroup(btn.getAttribute('data-group-id'));
        render();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
