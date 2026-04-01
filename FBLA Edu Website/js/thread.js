(function () {
  'use strict';
  var CURRENT_USER_KEY = 'terra-community-username';

  function getParam(name) {
    var m = new URLSearchParams(window.location.search);
    return m.get(name) || '';
  }
  function getCurrentUserName() {
    try {
      return localStorage.getItem(CURRENT_USER_KEY) || '';
    } catch (_) { return ''; }
  }
  function setCurrentUserName(name) {
    try {
      if (name) localStorage.setItem(CURRENT_USER_KEY, name);
    } catch (_) {}
  }
  function escapeHtml(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }
  function formatDate(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }
  function run() {
    var id = getParam('id');
    if (!id || !window.TERRA_COMMUNITY) {
      document.getElementById('thread-title').textContent = 'Thread not found';
      document.getElementById('thread-posts').innerHTML = '<p><a href="community.html">Back to Community</a></p>';
      return;
    }
    var thread = window.TERRA_COMMUNITY.getThread(id);
    if (!thread) {
      document.getElementById('thread-title').textContent = 'Thread not found';
      document.getElementById('thread-posts').innerHTML = '<p><a href="community.html">Back to Community</a></p>';
      return;
    }
    document.getElementById('thread-title').textContent = thread.title;
    document.getElementById('thread-title-short').textContent = thread.title.length > 40 ? thread.title.slice(0, 40) + '…' : thread.title;
    document.getElementById('thread-meta').textContent = 'Unit ' + thread.unit + ': ' + window.TERRA_COMMUNITY.unitName(thread.unit);
    document.getElementById('thread-back').href = 'discussions.html?unit=' + thread.unit;
    var posts = thread.posts || [];
    var currentUser = getCurrentUserName();
    var html = '<div class="thread-posts-list">';
    posts.forEach(function (p, postIndex) {
      var isOwn = currentUser && p.author === currentUser;
      html += '<div class="thread-post card" data-post-index="' + postIndex + '">';
      html += '<p class="thread-post-author"><strong>' + escapeHtml(p.author) + '</strong> <span class="thread-post-date">' + formatDate(p.date) + '</span></p>';
      html += '<p class="thread-post-text">' + escapeHtml(p.text) + '</p>';
      if (p.upvotes !== undefined && p.upvotes > 0) html += '<p class="thread-post-upvotes">' + p.upvotes + ' upvote' + (p.upvotes !== 1 ? 's' : '') + '</p>';
      html += '<div class="thread-post-actions">';
      if (isOwn) {
        html += '<button type="button" class="thread-action-delete" data-thread-id="' + escapeHtml(id) + '" data-post-index="' + postIndex + '" aria-label="Delete your comment">Delete</button>';
      } else {
        html += '<button type="button" class="thread-action-report" data-thread-id="' + escapeHtml(id) + '" data-post-index="' + postIndex + '" aria-label="Report this comment">Report</button>';
      }
      html += '</div></div>';
    });
    html += '</div>';
    document.getElementById('thread-posts').innerHTML = html;

    document.getElementById('thread-posts').querySelectorAll('.thread-action-delete').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!confirm('Delete your comment? This cannot be undone.')) return;
        var tid = btn.getAttribute('data-thread-id');
        var idx = parseInt(btn.getAttribute('data-post-index'), 10);
        if (window.TERRA_COMMUNITY && window.TERRA_COMMUNITY.deletePost(tid, idx)) run();
      });
    });
    document.getElementById('thread-posts').querySelectorAll('.thread-action-report').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tid = btn.getAttribute('data-thread-id');
        var idx = parseInt(btn.getAttribute('data-post-index'), 10);
        var reason = prompt('Why are you reporting this comment? (e.g. inappropriate or inaccurate)');
        if (reason === null) return;
        if (window.TERRA_COMMUNITY && window.TERRA_COMMUNITY.reportPost(tid, idx, reason || 'inappropriate or inaccurate')) {
          alert('Thank you. Your report has been received. Moderators will review it.');
        }
      });
    });

    var authorInput = document.getElementById('reply-author');
    if (authorInput && getCurrentUserName()) authorInput.value = getCurrentUserName();

    var form = document.getElementById('thread-reply-form');
    if (form && !form.dataset.bound) {
      form.dataset.bound = 'true';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var author = (document.getElementById('reply-author').value || '').trim() || 'Student';
        var text = (document.getElementById('reply-text').value || '').trim();
        if (!text) return;
        setCurrentUserName(author);
        window.TERRA_COMMUNITY.addPost(id, author, text);
        document.getElementById('reply-text').value = '';
        run();
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
