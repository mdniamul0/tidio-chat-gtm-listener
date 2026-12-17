/* Tidio Chat listener by MD Niamul - mdniamul.com */
/* Free basic version for the Tidio live chat and chatbot widget. Uses Tidio's
   own JavaScript API (tidioChatApi.on) and pushes one dataLayer event,
   tidio_chat, with chat_action: chat_started (once per session, your lead
   signal), prechat_submitted, chat_opened, visitor_message (with
   is_first_message) and agent_message (from_bot tells a bot reply from a
   person). Works whether GTM loads before or after Tidio. It never sends the
   visitor's name, email or message text. */
(function () {
  if (window.__mdnTidioListener) return; // tag fired twice: keep one copy
  window.__mdnTidioListener = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT = 'tidio_chat';
  var mem = {}, bound = false;
  function push(action, extra) {
    var d = { event: EVENT, chat_action: action, is_first_message: false, page_path: location.pathname };
    for (var k in extra) if (extra.hasOwnProperty(k)) d[k] = extra[k];
    window.dataLayer.push(d);
  }
  function once(key) { // once per browser session
    try { if (sessionStorage.getItem('mdn_tidio_' + key)) return false; sessionStorage.setItem('mdn_tidio_' + key, '1'); } catch (e) {}
    if (mem[key]) return false;
    mem[key] = 1;
    return true;
  }
  function bind() {
    var api = window.tidioChatApi;
    if (bound || !api || typeof api.on !== 'function') return;
    bound = true;
    api.on('conversationStart', function () { if (once('started')) push('chat_started', {}); });
    api.on('preFormFilled', function () { if (once('prechat')) push('prechat_submitted', {}); });
    api.on('open', function () { if (once('open_' + location.pathname)) push('chat_opened', {}); });
    api.on('messageFromVisitor', function (d) {
      if (d && d.type === 'satisfaction_survey_rating') return;
      push('visitor_message', { is_first_message: once('first_msg') });
    });
    api.on('messageFromOperator', function (d) { push('agent_message', { from_bot: !!(d && d.fromBot) }); });
  }

  if (window.tidioChatApi) bind();
  document.addEventListener('tidioChat-ready', bind);
  var tries = 0, t = setInterval(function () { bind(); if (bound || ++tries > 40) clearInterval(t); }, 500);
})();
