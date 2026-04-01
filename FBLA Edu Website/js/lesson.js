/**
 * TERRA – Lesson page: load lesson by ?u=1&l=1, render slides, video, summary, 6-question quiz, mark complete
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'terra-lesson-progress';

  function getParams() {
    var params = {};
    var q = window.location.search.slice(1);
    if (!q) return params;
    q.split('&').forEach(function (pair) {
      var parts = pair.split('=');
      if (parts.length >= 2) params[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1]);
    });
    return params;
  }

  function getProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function setProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function getLesson(u, l) {
    if (!window.TERRA_LESSONS || !window.TERRA_LESSONS.lessons) return null;
    u = parseInt(u, 10);
    l = parseInt(l, 10);
    for (var i = 0; i < window.TERRA_LESSONS.lessons.length; i++) {
      var lesson = window.TERRA_LESSONS.lessons[i];
      if (lesson.unit === u && lesson.lesson === l) return lesson;
    }
    return null;
  }

  function render() {
    var params = getParams();
    var u = params.u || params.unit;
    var l = params.l || params.lesson;
    if (!u || !l) {
      document.getElementById('lesson-main').hidden = true;
      document.getElementById('lesson-error').hidden = false;
      return;
    }

    var data = getLesson(u, l);
    if (!data) {
      document.getElementById('lesson-main').hidden = true;
      document.getElementById('lesson-error').hidden = false;
      return;
    }

    document.getElementById('lesson-error').hidden = true;
    document.getElementById('lesson-main').hidden = false;

    document.title = data.title + ' – TERRA';
    document.getElementById('lesson-title').textContent = data.title;
    document.getElementById('lesson-meta').textContent = 'Unit ' + data.unit + ': ' + data.unitName;
    document.getElementById('breadcrumb-unit').textContent = 'Unit ' + data.unit;
    document.getElementById('breadcrumb-unit').href = 'learn.html#unit' + data.unit;
    document.getElementById('breadcrumb-title').textContent = data.title;

    // Slideshow
    var slideIframe = document.getElementById('slide-iframe');
    if (slideIframe) slideIframe.src = data.slideEmbed;

    // Related video links (per-lesson or per-unit; use full URL)
    var videoLinksEl = document.getElementById('lesson-video-links');
    if (videoLinksEl && window.TERRA_LESSONS && window.TERRA_LESSONS.getVideoLinks) {
      var links = window.TERRA_LESSONS.getVideoLinks(data.unit, data.lesson);
      videoLinksEl.innerHTML = '';
      links.forEach(function (v) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = v.url || ('https://www.youtube.com/watch?v=' + (v.id || ''));
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = v.title;
        li.appendChild(a);
        videoLinksEl.appendChild(li);
      });
    }

    // Summary
    document.getElementById('lesson-summary').textContent = data.summary;

    // Quiz (6 questions)
    var container = document.getElementById('quiz-container');
    container.innerHTML = '';
    data.quiz.forEach(function (q, qIndex) {
      var block = document.createElement('div');
      block.className = 'quiz-block lesson-quiz-block';
      block.setAttribute('data-quiz-index', qIndex);
      var h4 = document.createElement('h4');
      h4.textContent = (qIndex + 1) + '. ' + q.question;
      block.appendChild(h4);
      q.options.forEach(function (opt, oIndex) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.dataset.correct = (oIndex === q.correctIndex).toString();
        btn.dataset.optionIndex = oIndex.toString();
        block.appendChild(btn);
      });
      var feedback = document.createElement('p');
      feedback.className = 'quiz-feedback';
      feedback.setAttribute('aria-live', 'polite');
      feedback.hidden = true;
      block.appendChild(feedback);
      container.appendChild(block);
    });

    // Quiz click handlers
    var quizBlocks = container.querySelectorAll('.lesson-quiz-block');
    var totalCorrect = 0;
    var answered = 0;
    quizBlocks.forEach(function (block) {
      var options = block.querySelectorAll('.quiz-option');
      var feedback = block.querySelector('.quiz-feedback');
      var done = block.dataset.quizDone === 'true';
      options.forEach(function (opt) {
        opt.addEventListener('click', function () {
          if (block.dataset.quizDone === 'true') return;
          block.dataset.quizDone = 'true';
          options.forEach(function (o) {
            o.classList.remove('selected', 'correct', 'incorrect');
            o.disabled = true;
          });
          opt.classList.add('selected');
          var correct = opt.dataset.correct === 'true';
          if (correct) totalCorrect++;
          answered++;
          opt.classList.add(correct ? 'correct' : 'incorrect');
          block.querySelectorAll('.quiz-option').forEach(function (o) {
            if (o.dataset.correct === 'true') o.classList.add('correct');
          });
          feedback.textContent = correct ? 'Correct!' : 'Not quite. The correct answer is highlighted.';
          feedback.hidden = false;

          if (answered === data.quiz.length) {
            var resultEl = document.getElementById('quiz-result');
            resultEl.textContent = 'You got ' + totalCorrect + ' out of ' + data.quiz.length + ' correct.';
            resultEl.hidden = false;
          }
        });
      });
    });

    // Mark complete checkbox
    var key = 'u' + data.unit + '-l' + data.lesson;
    var progress = getProgress();
    var completeCb = document.getElementById('lesson-complete-cb');
    if (progress[key]) completeCb.checked = true;
    completeCb.addEventListener('change', function () {
      progress = getProgress();
      progress[key] = completeCb.checked;
      setProgress(progress);
    });

    // Next lesson link
    var next = getLesson(data.unit, data.lesson + 1) || (data.lesson === 6 && data.unit < 6 ? getLesson(data.unit + 1, 1) : null);
    var nextLink = document.getElementById('next-lesson-link');
    if (next) {
      nextLink.href = 'lesson.html?u=' + next.unit + '&l=' + next.lesson;
      nextLink.textContent = 'Next: ' + next.title;
      nextLink.style.display = 'inline-block';
    } else if (data.unit === 6 && data.lesson === 6) {
      nextLink.href = 'learn.html';
      nextLink.textContent = 'Back to curriculum';
      nextLink.classList.remove('btn-primary');
      nextLink.classList.add('btn-secondary');
      nextLink.style.display = 'inline-block';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
