/* WAVSite Analytics tracking add-on (sends events to Umami). v2
   Conversions
   - "lead" {form}            successful contact / quote / demo / support form
   - "signup" {form}          successful newsletter sign-up
   - "contact-click" {type}   tap on a phone, email, WhatsApp, Messenger or Viber link
   - "outbound" {url}         click on a link to another website
   - "download" {file}        click on a PDF / document / archive link
   - "video-play" {video}     a video on the page started playing (not background autoplay)
   Quality and health
   - "engagement" {path, seconds, scroll}   active time and deepest scroll on each page
   - "vitals" {path, lcp, inp, cls, fcp, ttfb, device}   real-visitor page speed (first page of a visit)
   - "404" {path, from}       a visitor landed on a missing page
   - "js-error" {message, source}   a script error on the page
   Only page paths, link targets and form names are sent; nothing typed into forms.
   Open any page with ?wavsite-ignore=1 to stop counting this browser (?wavsite-ignore=0 to undo). */
(function () {
  try {
    var flag = new URLSearchParams(location.search).get('wavsite-ignore');
    if (flag === '1') localStorage.setItem('umami.disabled', '1');
    if (flag === '0') localStorage.removeItem('umami.disabled');
    if (flag === '1' || flag === '0') {
      var note = document.createElement('div');
      note.textContent = flag === '1' ? 'WAVSite Analytics: visits from this browser are no longer counted.' : 'WAVSite Analytics: visits from this browser are counted again.';
      note.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483647;background:#111;color:#fff;padding:10px 16px;border-radius:8px;font:14px system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3)';
      var add = function () { if (document.body) { document.body.appendChild(note); setTimeout(function () { note.remove(); }, 6000); } };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
    }
  } catch (e) { /* storage blocked */ }

  var queue = [];
  function ready() { return window.umami && typeof window.umami.track === 'function'; }
  function send(name, data) {
    data = data || {};
    if (!data.path) data.page = location.pathname;
    if (ready()) window.umami.track(name, data); else queue.push([name, data]);
  }
  var tries = 0;
  var flush = setInterval(function () {
    if (ready()) while (queue.length) { var q = queue.shift(); window.umami.track(q[0], q[1]); }
    if (++tries > 60) clearInterval(flush);
  }, 1000);

  // ---------- form conversions ----------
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
          var form = kind === 'signup' ? 'newsletter' : (path.replace(/\/+$/, '').split('/').pop() || 'form');
          p.then(function (res) { if (res && res.ok) send(kind, { form: form }); }).catch(function () {});
        }
      }
      return p;
    };
  }

  // ---------- clicks ----------
  var FILE = /\.(pdf|docx?|xlsx?|pptx?|csv|zip|rar|7z|txt|mp3|wav|apk|dmg|exe)(\?|#|$)/i;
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
    if (FILE.test(a.pathname || href) || a.hasAttribute('download')) {
      var file = (a.pathname || href).split('/').pop() || href;
      try { file = decodeURIComponent(file); } catch (x) { /* keep raw */ }
      send('download', { file: file.slice(0, 120) });
      return;
    }
    if (a.host && a.host !== location.host && /^https?:$/.test(a.protocol)) send('outbound', { url: a.host.replace(/^www\./, '') });
  }, true);

  var playedVideos = {};
  document.addEventListener('play', function (e) {
    var v = e.target;
    if (!v || v.tagName !== 'VIDEO') return;
    if (v.muted && v.autoplay) return; // background autoplay videos are not real plays
    var name = ((v.currentSrc || v.src || '').split('/').pop() || 'video').split('?')[0].slice(0, 120);
    if (playedVideos[location.pathname + name]) return;
    playedVideos[location.pathname + name] = 1;
    send('video-play', { video: name });
  }, true);

  // ---------- errors ----------
  var errorCount = 0;
  function reportError(message, source) {
    if (!message || /ResizeObserver loop|^Script error\.?$/i.test(String(message))) return;
    if (errorCount++ >= 3) return;
    send('js-error', { message: String(message).slice(0, 150), source: String(source || '').split('?')[0].split('/').pop().slice(0, 80) });
  }
  window.addEventListener('error', function (e) { if (e && e.message) reportError(e.message, e.filename); });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason;
    reportError(r && (r.message || String(r)), r && r.stack && (String(r.stack).match(/https?:\/\/[^\s)]+/) || [''])[0]);
  });

  // ---------- 404 ----------
  function check404() {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    var status = nav && nav.responseStatus;
    var looks404 = status === 404 || (!status && /(^|\W)(404|page not found)(\W|$)/i.test(document.title));
    if (looks404) send('404', { path: location.pathname.slice(0, 200), from: (document.referrer || '(direct)').replace(/^https?:\/\//, '').slice(0, 120) });
  }

  // ---------- engagement: active time + deepest scroll per page ----------
  var pagePath = location.pathname;
  var active = 0, lastTick = Date.now(), lastInput = Date.now(), maxScroll = 0, sent = false;
  function scrollPct() {
    var d = document.documentElement, b = document.body;
    var h = Math.max(d.scrollHeight, b ? b.scrollHeight : 0) - window.innerHeight;
    return h <= 0 ? 100 : Math.min(100, Math.round(((window.scrollY || d.scrollTop) / h) * 100));
  }
  function tick() {
    var now = Date.now();
    if (document.visibilityState === 'visible' && now - lastInput < 30000) active += Math.min(now - lastTick, 5000);
    lastTick = now;
    maxScroll = Math.max(maxScroll, scrollPct());
  }
  ['scroll', 'mousemove', 'keydown', 'touchstart', 'click'].forEach(function (ev) {
    window.addEventListener(ev, function () { lastInput = Date.now(); }, { passive: true });
  });
  setInterval(tick, 1000);
  function flushEngagement() {
    tick();
    if (sent) return;
    var seconds = Math.round(active / 1000);
    if (seconds >= 1) { sent = true; send('engagement', { path: pagePath, seconds: Math.min(seconds, 1800), scroll: maxScroll }); }
  }
  function newPage() {
    flushEngagement(); flushVitals();
    pagePath = location.pathname; active = 0; lastTick = Date.now(); lastInput = Date.now(); maxScroll = 0; sent = false;
  }
  var push = history.pushState;
  history.pushState = function () { var before = location.pathname; var r = push.apply(this, arguments); if (location.pathname !== before) newPage(); return r; };
  window.addEventListener('popstate', function () { if (location.pathname !== pagePath) newPage(); });

  // ---------- page speed: Core Web Vitals of the first page loaded ----------
  var vitals = { lcp: null, inp: null, cls: 0, fcp: null, ttfb: null }, vitalsSent = false, vitalsPath = location.pathname;
  function observe(type, fn, extra) {
    try { var o = new PerformanceObserver(function (l) { fn(l.getEntries()); }); var opts = { type: type, buffered: true }; for (var k in extra) opts[k] = extra[k]; o.observe(opts); } catch (e) { /* unsupported */ }
  }
  try { var navEntry = performance.getEntriesByType('navigation')[0]; if (navEntry) vitals.ttfb = Math.round(navEntry.responseStart); } catch (e) { /* ignore */ }
  observe('paint', function (es) { es.forEach(function (en) { if (en.name === 'first-contentful-paint') vitals.fcp = Math.round(en.startTime); }); });
  observe('largest-contentful-paint', function (es) { var last = es[es.length - 1]; if (last) vitals.lcp = Math.round(last.startTime); });
  observe('layout-shift', function (es) { es.forEach(function (en) { if (!en.hadRecentInput) vitals.cls += en.value; }); });
  observe('event', function (es) { es.forEach(function (en) { if (en.interactionId) vitals.inp = Math.max(vitals.inp || 0, Math.round(en.duration)); }); }, { durationThreshold: 40 });
  function flushVitals() {
    if (vitalsSent || (vitals.lcp == null && vitals.fcp == null)) return;
    vitalsSent = true;
    var data = { path: vitalsPath, cls: Math.round(vitals.cls * 1000) / 1000, device: window.innerWidth < 768 ? 'mobile' : 'desktop' };
    ['lcp', 'inp', 'fcp', 'ttfb'].forEach(function (k) { if (vitals[k] != null) data[k] = vitals[k]; });
    send('vitals', data);
  }

  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { flushEngagement(); flushVitals(); } });
  window.addEventListener('pagehide', function () { flushEngagement(); flushVitals(); });
  if (document.readyState === 'complete') check404(); else window.addEventListener('load', check404);
})();
