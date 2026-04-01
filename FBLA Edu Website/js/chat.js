/**
 * TERRA – Persistent AI chat widget (bottom-right, doesn’t disappear)
 */
(function () {
  'use strict';

  var container = document.getElementById('terra-chat-widget');
  if (!container) return;

  var replies = {
    hello: ['Hi! How can I help you with geography today?', 'Hey! Ask me about maps, continents, or any lesson.'],
    help: ['You can search for lessons at the top, or go to Learn to browse units. Need a specific topic?', 'Try the Learn page for all 6 units, or use the search bar to find a lesson.'],
    map: ['Maps are in Unit 1: Geography Basics & Map Skills. Check out types of maps, directions, and latitude/longitude!', 'Head to Learn → Unit 1 for map skills and coordinates.'],
    continent: ['The 7 continents and 5 oceans are in Unit 3. Open Learn and expand Unit 3 to see all lessons.', 'Unit 3: Continents & Oceans has everything about land and water regions.'],
    climate: ['Climate and weather are in Unit 5. You’ll find weather vs climate, climate zones, and more.', 'Check Unit 5: Climate & Weather on the Learn page.'],
    geography: ['TERRA has 6 units: map skills, Earth & space, continents & oceans, physical geography, climate, and human geography. Start on the Learn page!', 'Browse the Learn page to see all geography units and lessons.'],
    lesson: ['Use the search bar or go to Learn to find lessons. Each lesson has slides, a video, a summary, and a quiz.', 'Open Learn and click any lesson link to go to that lesson page.'],
    default: ['I’m your TERRA study buddy! Try asking about maps, continents, climate, or “help” for tips.', 'Ask me about geography topics or type “help” to get started.']
  };

  function getReply(text) {
    var t = (text || '').toLowerCase().trim();
    if (/hello|hi|hey/.test(t)) return replies.hello[Math.floor(Math.random() * replies.hello.length)];
    if (/help|how|what can you/.test(t)) return replies.help[Math.floor(Math.random() * replies.help.length)];
    if (/map|latitude|longitude|direction/.test(t)) return replies.map[Math.floor(Math.random() * replies.map.length)];
    if (/continent|ocean/.test(t)) return replies.continent[Math.floor(Math.random() * replies.continent.length)];
    if (/climate|weather/.test(t)) return replies.climate[Math.floor(Math.random() * replies.climate.length)];
    if (/geography|unit|learn/.test(t)) return replies.geography[Math.floor(Math.random() * replies.geography.length)];
    if (/lesson|quiz|video/.test(t)) return replies.lesson[Math.floor(Math.random() * replies.lesson.length)];
    return replies.default[Math.floor(Math.random() * replies.default.length)];
  }

  var html = '<div class="chat-widget">';
  html += '<button type="button" class="chat-widget-toggle" aria-label="Open chat" aria-expanded="false">💬</button>';
  html += '<div class="chat-widget-panel" hidden>';
  html += '<div class="chat-widget-header"><span>TERRA helper</span><button type="button" class="chat-widget-close" aria-label="Close chat">&times;</button></div>';
  html += '<div class="chat-widget-messages"></div>';
  html += '<form class="chat-widget-form">';
  html += '<input type="text" class="chat-widget-input" placeholder="Ask about geography..." maxlength="200" aria-label="Message">';
  html += '<button type="submit" class="chat-widget-send">Send</button>';
  html += '</form>';
  html += '</div>';
  html += '</div>';
  container.innerHTML = html;

  var toggle = container.querySelector('.chat-widget-toggle');
  var panel = container.querySelector('.chat-widget-panel');
  var closeBtn = container.querySelector('.chat-widget-close');
  var messages = container.querySelector('.chat-widget-messages');
  var form = container.querySelector('.chat-widget-form');
  var input = container.querySelector('.chat-widget-input');

  function openChat() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close chat');
    input.focus();
  }

  function closeChat() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open chat');
  }

  function addMessage(text, isBot) {
    var div = document.createElement('div');
    div.className = 'chat-msg ' + (isBot ? 'chat-msg-bot' : 'chat-msg-user');
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  toggle.addEventListener('click', function () {
    if (panel.hidden) openChat();
    else closeChat();
  });
  closeBtn.addEventListener('click', closeChat);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = (input.value || '').trim();
    if (!text) return;
    addMessage(text, false);
    input.value = '';
    var reply = getReply(text);
    setTimeout(function () {
      addMessage(reply, true);
    }, 400);
  });

  addMessage('Hi! I’m your TERRA helper. Ask me about geography, lessons, or type “help” for tips.', true);
})();
