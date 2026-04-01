/**
 * TERRA – Search results (client-side): lessons, units, pages
 */
(function () {
  'use strict';

  var PAGES = [
    { title: 'Home', url: 'index.html', type: 'page' },
    { title: 'Learn', url: 'learn.html', type: 'page' },
    { title: 'Schedule', url: 'schedule.html', type: 'page' },
    { title: 'Dashboard', url: 'dashboard.html', type: 'page' },
    { title: 'Community', url: 'community.html', type: 'page' },
    { title: 'Profile', url: 'profile.html', type: 'page' }
  ];

  var UNIT_NAMES = {
    1: 'Geography Basics & Map Skills',
    2: 'Earth & Space',
    3: 'Continents & Oceans',
    4: 'Physical Geography',
    5: 'Climate & Weather',
    6: 'Human & Environmental Geography'
  };

  var LESSONS = [];
  for (var u = 1; u <= 6; u++) {
    var names = [
      ['What is geography?', 'Physical vs human geography', 'Types of maps', 'Cardinal & intermediate directions', 'Map symbols and legends', 'Latitude and longitude'],
      ['Shape of the Earth', 'Rotation and revolution', 'Day and night', 'Seasons', 'Hemispheres', 'Time zones'],
      ['The 7 continents', 'The 5 oceans', 'Location of continents', 'Major landforms by continent', 'Climate differences', 'Major countries overview'],
      ['Mountains, plains, and plateaus', 'Deserts and rainforests', 'Rivers, lakes, and oceans', 'Volcanoes and earthquakes', 'Weathering and erosion', 'The water cycle'],
      ['Weather vs climate', 'Climate zones', 'Factors affecting climate', 'Extreme weather events', 'Natural disasters', 'Climate and human activity'],
      ['Population and settlements', 'Culture and language', 'Cities vs rural areas', 'Resources and trade', 'Human impact on Earth', 'Conservation and sustainability']
    ][u - 1];
    for (var l = 1; l <= 6; l++) {
      LESSONS.push({ title: names[l - 1], unit: u, lesson: l, unitName: UNIT_NAMES[u], url: 'lesson.html?u=' + u + '&l=' + l });
    }
  }

  function getQuery() {
    var params = new URLSearchParams(window.location.search);
    return (params.get('q') || '').trim().toLowerCase();
  }

  function run() {
    var q = getQuery();
    var displayEl = document.getElementById('search-query-display');
    var resultsEl = document.getElementById('search-results');
    var inputEl = document.getElementById('terra-search-input');
    if (inputEl && q) inputEl.value = q;

    if (displayEl) displayEl.textContent = q ? ('Results for: ' + q) : 'Type something in the search bar above to find lessons and pages.';

    if (!resultsEl) return;

    if (!q) {
      resultsEl.innerHTML = '<p>Try searching for “maps”, “continents”, “climate”, or a lesson name.</p>';
      return;
    }

    var hits = [];
    PAGES.forEach(function (p) {
      if (p.title.toLowerCase().indexOf(q) !== -1) hits.push({ title: p.title, url: p.url, type: 'Page' });
    });
    LESSONS.forEach(function (l) {
      if (l.title.toLowerCase().indexOf(q) !== -1 || l.unitName.toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: l.title, url: l.url, type: 'Lesson', unit: l.unitName });
      }
    });
    Object.keys(UNIT_NAMES).forEach(function (u) {
      var name = UNIT_NAMES[u];
      if (name.toLowerCase().indexOf(q) !== -1 && !hits.some(function (h) { return h.type === 'Lesson' && h.unit === name; })) {
        hits.push({ title: 'Unit ' + u + ': ' + name, url: 'learn.html#unit' + u, type: 'Unit' });
      }
    });

    if (hits.length === 0) {
      resultsEl.innerHTML = '<div class="card"><p>No results found. Try different keywords like “map”, “earth”, or “continents”.</p></div>';
      return;
    }

    var html = '<ul class="search-results-list">';
    hits.slice(0, 30).forEach(function (h) {
      html += '<li class="search-result-item"><a href="' + h.url + '">' + escapeHtml(h.title) + '</a>' + (h.type ? ' <span class="search-result-type">' + h.type + '</span>' : '') + '</li>';
    });
    html += '</ul>';
    resultsEl.innerHTML = html;
  }

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
