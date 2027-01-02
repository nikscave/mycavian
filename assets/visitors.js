/* Public site unique-visitor counter.
 * Counts one visit per browser (localStorage) with the Abacus counting API and
 * renders a compact, site-styled pill. Uses JSONP first (no CORS dependency,
 * more reliable in Firefox privacy modes), then a timed fetch fallback.
 * Never runs on localhost, previews, automated browsers or module-hosted pages. */
(function () {
  'use strict';
  if (window.__cavianVisitorsLoaded) return;
  window.__cavianVisitorsLoaded = true;

  var PUBLIC_HOST = 'nikscave.github.io';
  var API_BASE = 'https://abacus.jasoncameron.dev';
  var NAMESPACE = 'nikscave.github.io';
  var KEY = 'mycavian';
  var SEEN_KEY = 'cavian.visitorSeen.v2';
  var JSONP_TIMEOUT = 3500;
  var FETCH_TIMEOUT = 4000;
  var EYE = '<span class="vc-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/></svg></span>';

  var state = { count: null, loading: null, failed: false };
  var callbackSeq = 0;

  function allowed() {
    if (location.hostname !== PUBLIC_HOST) return false;
    if (navigator.webdriver) return false;
    if (window.CavianHost) return false;
    return true;
  }

  function storageAvailable() {
    try {
      localStorage.setItem('cavian.visitorProbe', '1');
      localStorage.removeItem('cavian.visitorProbe');
      return true;
    } catch (e) {
      return false;
    }
  }

  function readSeen() {
    try { return localStorage.getItem(SEEN_KEY) === '1'; } catch (e) { return false; }
  }

  function markSeen() {
    try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
  }

  function endpoint(mode) {
    return API_BASE + '/' + mode + '/' + encodeURIComponent(NAMESPACE) + '/' + encodeURIComponent(KEY);
  }

  function parseCount(data) {
    var value = data && data.value;
    if (typeof value !== 'number' || !isFinite(value)) throw new Error('Invalid counter response');
    return value;
  }

  function requestJsonp(mode) {
    return new Promise(function (resolve, reject) {
      var cbName = '__cavianVisitorsCb' + Date.now() + '_' + (++callbackSeq);
      var script = document.createElement('script');
      var done = false;
      var timer = setTimeout(function () { finish(new Error('Counter timeout')); }, JSONP_TIMEOUT);

      function cleanup() {
        clearTimeout(timer);
        try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
        if (script.parentNode) script.parentNode.removeChild(script);
      }
      function finish(err, value) {
        if (done) return;
        done = true;
        cleanup();
        if (err) reject(err); else resolve(value);
      }

      window[cbName] = function (data) {
        try { finish(null, parseCount(data)); }
        catch (err) { finish(err); }
      };
      script.onerror = function () { finish(new Error('Counter network error')); };
      script.async = true;
      script.src = endpoint(mode) + '?callback=' + encodeURIComponent(cbName) + '&_=' + Date.now();
      document.head.appendChild(script);
    });
  }

  function requestFetch(mode) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var controller = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (controller) { try { controller.abort(); } catch (e) {} }
        finish(new Error('Counter timeout'));
      }, FETCH_TIMEOUT);
      function finish(err, value) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (err) reject(err); else resolve(value);
      }
      try {
        var opts = { cache: 'no-store', headers: { Accept: 'application/json' } };
        if (controller) opts.signal = controller.signal;
        fetch(endpoint(mode), opts).then(function (res) {
          if (!res.ok) {
            var err = new Error('Counter HTTP ' + res.status);
            err.status = res.status;
            throw err;
          }
          return res.json();
        }).then(function (data) {
          finish(null, parseCount(data));
        }).catch(function (err) {
          finish(err);
        });
      } catch (err) {
        finish(err);
      }
    });
  }

  function requestCount(mode) {
    return requestJsonp(mode).catch(function () { return requestFetch(mode); });
  }

  function loadCount() {
    if (state.loading) return state.loading;
    state.loading = new Promise(function (resolve, reject) {
      try {
        var canStore = storageAvailable();
        var seen = canStore && readSeen();
        var shouldHit = canStore && !seen;
        requestCount(shouldHit ? 'hit' : 'get').then(function (value) {
          if (shouldHit) markSeen();
          state.count = value;
          state.failed = false;
          resolve(value);
        }).catch(function (err) {
          if (err && err.status === 404 && !shouldHit) {
            return requestCount('hit').then(function (value) {
              state.count = value;
              state.failed = false;
              resolve(value);
            });
          }
          state.failed = true;
          reject(err);
        });
      } catch (err) {
        state.failed = true;
        reject(err);
      }
    });
    return state.loading;
  }

  function setNode(node, value, failed) {
    var count = node.querySelector('.vc-count');
    if (!count) return;
    if (failed) {
      count.textContent = '—';
      node.classList.add('failed');
      node.classList.remove('loaded');
      node.setAttribute('aria-label', 'Unique visitors unavailable');
      return;
    }
    var formatted = Number(value).toLocaleString('en-US');
    count.textContent = formatted;
    node.classList.remove('failed');
    node.classList.add('loaded');
    node.setAttribute('aria-label', 'Unique visitors: ' + formatted);
  }

  function mountNode(node) {
    if (node.dataset.visitorMounted === '1') return;
    node.dataset.visitorMounted = '1';
    node.innerHTML = EYE + '<span class="vc-label">Unique visitors</span><span class="vc-count">…</span>';
    node.classList.add('mounted');
    if (state.count !== null) {
      setNode(node, state.count, false);
      return;
    }
    if (state.failed) {
      setNode(node, null, true);
      return;
    }
    loadCount().then(function (value) {
      setNode(node, value, false);
    }).catch(function () {
      setNode(node, null, true);
    });
  }

  function mount(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll('[data-visitor-counter]');
    if (!nodes.length || !allowed()) return;
    for (var i = 0; i < nodes.length; i++) mountNode(nodes[i]);
  }

  window.CavianVisitors = { mount: mount, pageId: NAMESPACE + '/' + KEY };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(document); });
  else mount(document);
})();
