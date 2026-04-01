/**
 * TERRA – Contact form: saves inquiries to localStorage and opens mailto.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'terra-contact-inquiries';

  function getStored() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveInquiry(entry) {
    var list = getStored();
    list.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function run() {
    var form = document.getElementById('terra-contact-form');
    var status = document.getElementById('contact-form-status');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('contact-name') || {}).value || '';
      var email = (document.getElementById('contact-email') || {}).value || '';
      var topic = (document.getElementById('contact-topic') || {}).value || '';
      var message = (document.getElementById('contact-message') || {}).value || '';

      name = name.trim();
      email = email.trim();
      message = message.trim();
      if (!name || !email || !message) {
        if (status) {
          status.textContent = 'Please fill in your name, email, and message.';
          status.hidden = false;
          status.classList.add('contact-status-error');
          status.classList.remove('contact-status-ok');
        }
        return;
      }

      saveInquiry({
        name: name,
        email: email,
        topic: topic || 'General',
        message: message,
        sentAt: new Date().toISOString()
      });

      if (status) {
        var subj = encodeURIComponent('[TERRA] ' + (topic || 'Contact') + ' from ' + name);
        var body = encodeURIComponent(message + '\n\n— ' + name + ' <' + email + '>');
        var mailHref = 'mailto:terra-learning@school.edu?subject=' + subj + '&body=' + body;
        var esc = function (s) {
          var d = document.createElement('div');
          d.textContent = s;
          return d.innerHTML;
        };
        status.innerHTML = 'Thanks — your message was saved on this device. We will get back to you at ' +
          esc(email) + '. <a href="' + mailHref + '">Open your email app to send a copy</a>.';
        status.hidden = false;
        status.classList.add('contact-status-ok');
        status.classList.remove('contact-status-error');
      }
      form.reset();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
