/**
 * TERRA – Unit mastery test: 20 questions per unit, show results on submit
 */
(function () {
  'use strict';

  function getParam(name) {
    var q = window.location.search.slice(1).split('&');
    for (var i = 0; i < q.length; i++) {
      var parts = q[i].split('=');
      if (decodeURIComponent(parts[0]) === name) return parts[1] ? decodeURIComponent(parts[1]) : '';
    }
    return '';
  }

  function run() {
    var unit = parseInt(getParam('unit'), 10);
    if (!unit || unit < 1 || unit > 6 || !window.TERRA_UNIT_TESTS) {
      document.getElementById('unit-test-title').textContent = 'Unit not found';
      document.getElementById('unit-test-subtitle').textContent = 'Please choose a unit from the curriculum.';
      document.getElementById('unit-test-intro').innerHTML = '<p><a href="learn.html" class="btn btn-primary">Back to curriculum</a></p>';
      return;
    }

    var unitName = window.TERRA_UNIT_TESTS.getUnitName(unit);
    var questions = window.TERRA_UNIT_TESTS.getQuestions(unit);
    if (!questions.length) {
      document.getElementById('unit-test-title').textContent = 'No questions available';
      document.getElementById('unit-test-intro').innerHTML = '<p><a href="learn.html" class="btn btn-primary">Back to curriculum</a></p>';
      return;
    }

    document.getElementById('unit-test-title').textContent = 'Unit ' + unit + ' Mastery Test';
    document.getElementById('unit-test-subtitle').textContent = unitName + ' – 20 questions';

    var intro = document.getElementById('unit-test-intro');
    var form = document.getElementById('unit-test-form');
    var results = document.getElementById('unit-test-results');
    var container = document.getElementById('unit-test-questions');

    document.getElementById('start-unit-test-btn').addEventListener('click', function () {
      intro.hidden = true;
      form.hidden = false;
    });

    questions.forEach(function (q, index) {
      var fieldset = document.createElement('div');
      fieldset.className = 'unit-test-question card';
      var label = document.createElement('p');
      label.className = 'unit-test-q-label';
      label.textContent = (index + 1) + '. ' + q.question;
      fieldset.appendChild(label);
      var name = 'q' + index;
      q.options.forEach(function (opt, oIndex) {
        var wrap = document.createElement('label');
        wrap.className = 'unit-test-option';
        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = name;
        radio.value = oIndex.toString();
        radio.required = true;
        wrap.appendChild(radio);
        wrap.appendChild(document.createTextNode(' ' + opt));
        fieldset.appendChild(wrap);
      });
      container.appendChild(fieldset);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var correct = 0;
      var formData = new FormData(form);
      questions.forEach(function (q, index) {
        var val = formData.get('q' + index);
        if (val !== null && parseInt(val, 10) === q.correctIndex) correct++;
      });
      var pct = Math.round((correct / questions.length) * 100);
      document.getElementById('unit-test-score').textContent = 'You got ' + correct + ' out of ' + questions.length + ' correct (' + pct + '%).';
      document.getElementById('unit-test-message').textContent = pct >= 80 ? 'Great job! You’ve mastered this unit.' : 'Review the lessons and try again when you’re ready.';
      form.hidden = true;
      intro.hidden = true;
      results.hidden = false;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
