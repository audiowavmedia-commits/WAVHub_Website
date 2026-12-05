/* WAVSite Analytics conversion tracking (sends events to Umami).
   - "lead" {form}: a contact / quote / demo / support form was submitted successfully
   - "signup" {form}: a newsletter sign-up succeeded
   - "contact-click" {type}: tap on a phone, email, WhatsApp, Messenger or Viber link
   - "outbound" {url}: click on a link to another website
   Only the form's name, the link type/domain and the page path are sent; nothing typed into forms. */
(function () {
  var queue = [];
  function send(name, data) {
    data = data || {};
    data.page = location.pathname;
    if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data);
    else queue.push([name, data]);
  }
  var tries = 0;
  var flush = setInterval(function () {
    if (window.umami && typeof window.umami.track === 'function') {
      while (queue.length) { var q = queue.shift(); window.umami.track(q[0], q[1]); }
    }
    if (++tries > 60) clearInterval(flush);
  }, 1000);

  var LEAD = /\/api\/(contact(\/[\w-]+)?|chilcare-support|quote[\w-]*|inquir[\w-]*|demo[\w-]*)\/?(\?|$)/i;
  var SIGNUP = /\/api\/(subscribers|subscribe|newsletter)\/?(\?|$)/i;
  var origFetch = window.fetch;
  if (origFetch) {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var p = origFetch.apply(this, arguments);
      if (method === 'POST') {
        var path = url.replace(/^https?:\/\/[^/]+/i, '').split('?')[0];
        var kind = LEAD.test(path) ? 'lead' : SIGNUP.test(path) ? 'signup' : null;
        if (kind) {
          var form = path.replace(/\/+$/, '').split('/').pop() || 'form';
          if (kind === 'signup') form = 'newsletter';
          p.then(function (res) { if (res && res.ok) send(kind, { form: form }); }).catch(function () {});
        }
      }
      return p;
    };
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var type = /^tel:/i.test(href) ? 'phone'
      : /^mailto:/i.test(href) ? 'email'
      : /(wa\.me|whatsapp\.com)/i.test(href) ? 'whatsapp'
      : /(m\.me\/|messenger\.com)/i.test(href) ? 'messenger'
      : /^viber:|viber\.com/i.test(href) ? 'viber'
      : null;
    if (type) { send('contact-click', { type: type }); return; }
    if (a.host && a.host !== location.host && /^https?:$/.test(a.protocol)) send('outbound', { url: a.host.replace(/^www\./, '') });
  }, true);
})();
