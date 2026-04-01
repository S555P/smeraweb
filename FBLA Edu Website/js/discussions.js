(function () {
  'use strict';
  function getParam(name) {
    var m = new URLSearchParams(window.location.search);
    return m.get(name) || '';
  }
  function run() {
    var unit = getParam('unit');
    if (!unit || !window.TERRA_COMMUNITY) {
      document.getElementById('discussions-title').textContent = 'Discussions';
      document.getElementById('discussions-list').innerHTML = '<p><a href="community.html">Choose a unit</a> from the Community page.</p>';
      return;
    }
    var threads = window.TERRA_COMMUNITY.getThreadsByUnit(unit);
    var unitName = window.TERRA_COMMUNITY.unitName(parseInt(unit, 10));
    document.getElementById('discussions-title').textContent = 'Unit ' + unit + ' Discussions';
    document.getElementById('discussions-subtitle').textContent = unitName;
    document.getElementById('breadcrumb-unit').textContent = 'Unit ' + unit + ': ' + unitName;
    var list = document.getElementById('discussions-list');
    if (threads.length === 0) {
      list.innerHTML = '<div class="card"><p>No threads yet for this unit. Start a conversation on the <a href="community.html">Community</a> page!</p></div>';
      return;
    }
    var html = '<ul class="event-list">';
    threads.forEach(function (t) {
      var postCount = (t.posts && t.posts.length) || 0;
      var topUpvotes = (t.posts && t.posts.length > 1) ? (t.posts[1].upvotes || 0) : 0;
      html += '<li class="event-item">';
      html += '<h4><a href="thread.html?id=' + encodeURIComponent(t.id) + '">' + escapeHtml(t.title) + '</a></h4>';
      html += '<p class="meta">' + postCount + ' reply/post' + (postCount !== 1 ? 's' : '') + (topUpvotes ? ' · ' + topUpvotes + ' upvotes on top answer' : '') + '</p>';
      html += '<a href="thread.html?id=' + encodeURIComponent(t.id) + '" class="btn btn-primary">View thread</a>';
      html += '</li>';
    });
    html += '</ul>';
    list.innerHTML = html;
  }
  function escapeHtml(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
