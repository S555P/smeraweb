/**
 * TERRA – Community: threads and replies in localStorage
 */
window.TERRA_COMMUNITY = (function () {
  var KEY = 'terra-community';
  var KEY_SUBMISSIONS = 'terra-lesson-submissions';

  function getStorage() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : { threads: [], nextId: 1 };
    } catch (_) {
      return { threads: [], nextId: 1 };
    }
  }

  function setStorage(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (_) {}
  }

  var seedThreads = [
    { id: 'thread-1', unit: 1, title: 'What\'s the difference between latitude and longitude?', posts: [
      { author: 'Student', text: 'I get confused between latitude and longitude. Can someone explain in simple terms?', date: '2025-02-01T10:00:00Z', upvotes: 0 },
      { author: 'PeerHelper', text: 'Latitude runs east–west and measures how far north or south you are from the Equator. Longitude runs north–south and measures how far east or west you are from the Prime Meridian. Think of latitude as the horizontal lines and longitude as the vertical ones on a globe!', date: '2025-02-01T11:30:00Z', upvotes: 12 }
    ]},
    { id: 'thread-2', unit: 2, title: 'Why do we have different time zones?', posts: [
      { author: 'Student', text: 'Why can\'t we just have one time for the whole world?', date: '2025-02-02T09:00:00Z', upvotes: 0 },
      { author: 'PeerHelper', text: 'Because Earth rotates! When it\'s noon where the Sun is directly overhead, it\'s night on the other side. So we split the world into 24 time zones (one per hour of rotation) so that noon is roughly when the Sun is highest in the sky where you live.', date: '2025-02-02T10:15:00Z', upvotes: 8 }
    ]},
    { id: 'thread-3', unit: 3, title: 'How do I remember all 7 continents?', posts: [
      { author: 'Student', text: 'Any tricks to remember the 7 continents?', date: '2025-02-03T14:00:00Z', upvotes: 0 },
      { author: 'PeerHelper', text: 'Try: "Never Eat Soggy Waffles" for North America, Europe, South America, Africa, Asia, Australia, Antarctica. Or by size: Asia, Africa, North America, South America, Antarctica, Europe, Australia. Pick what works for you!', date: '2025-02-03T14:45:00Z', upvotes: 15 }
    ]}
  ];

  function ensureSeed() {
    var data = getStorage();
    if (data.threads.length === 0) {
      data.threads = seedThreads;
      data.nextId = 4;
      setStorage(data);
    }
    return data;
  }

  function getThreadsByUnit(unit) {
    var data = ensureSeed();
    return data.threads.filter(function (t) { return t.unit === parseInt(unit, 10); });
  }

  function getAllThreads() {
    return ensureSeed().threads;
  }

  function getThread(id) {
    var data = ensureSeed();
    for (var i = 0; i < data.threads.length; i++) {
      if (data.threads[i].id === id) return data.threads[i];
    }
    return null;
  }

  function addPost(threadId, author, text) {
    var data = ensureSeed();
    for (var i = 0; i < data.threads.length; i++) {
      if (data.threads[i].id === threadId) {
        if (!data.threads[i].posts) data.threads[i].posts = [];
        data.threads[i].posts.push({
          author: author || 'Student',
          text: text,
          date: new Date().toISOString(),
          upvotes: 0
        });
        setStorage(data);
        return true;
      }
    }
    return false;
  }

  function deletePost(threadId, postIndex) {
    var data = ensureSeed();
    for (var i = 0; i < data.threads.length; i++) {
      if (data.threads[i].id === threadId && data.threads[i].posts && data.threads[i].posts[postIndex]) {
        data.threads[i].posts.splice(postIndex, 1);
        setStorage(data);
        return true;
      }
    }
    return false;
  }

  var REPORTS_KEY = 'terra-thread-reports';
  function getReports() {
    try {
      var raw = localStorage.getItem(REPORTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
  }
  function reportPost(threadId, postIndex, reason) {
    var list = getReports();
    list.push({ threadId: threadId, postIndex: postIndex, reason: reason || 'inappropriate or inaccurate', date: new Date().toISOString() });
    try {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(list));
      return true;
    } catch (_) { return false; }
  }

  function getSubmissions() {
    try {
      var raw = localStorage.getItem(KEY_SUBMISSIONS);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function addSubmission(filename) {
    var list = getSubmissions();
    list.push({ name: filename, date: new Date().toISOString() });
    localStorage.setItem(KEY_SUBMISSIONS, JSON.stringify(list));
  }

  return {
    getThreadsByUnit: getThreadsByUnit,
    getAllThreads: getAllThreads,
    getThread: getThread,
    addPost: addPost,
    deletePost: deletePost,
    reportPost: reportPost,
    getSubmissions: getSubmissions,
    addSubmission: addSubmission,
    unitName: function (u) {
      var names = { 1: 'Map Skills', 2: 'Earth & Space', 3: 'Continents & Oceans', 4: 'Physical Geography', 5: 'Climate & Weather', 6: 'Human & Environmental' };
      return names[u] || 'Unit ' + u;
    }
  };
})();
