/* Public site unique-visitor counter.
 * Counts one visit per browser (localStorage) with the Abacus counting API and
 * renders a compact, site-styled pill. Never runs on localhost, previews,
 * automated browsers or module-hosted pages. */
(function () {
  'use strict';
  if (window.__cavianVisitorsLoaded) return;
  window.__cavianVisitorsLoaded = true;

  var PUBLIC_HOST = 'nikscave.github.io';
  var API_BASE = 'https://abacus.jasoncameron.dev';
  var NAMESPACE = 'nikscave.github.io';
  var KEY = 'mycavian';
  var SEEN_KEY = 'cavian.visitorSeen.v2';
  var EYE = '<span class="vc-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/></svg></span>';

  var state = { count: null, loading: null, failed: false };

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

  function requestCount(mode) {
    var url = API_BASE + '/' + mode + '/' + encodeURIComponent(NAMESPACE) + '/' + encodeURIComponent(KEY);
    return fetch(url, { cache: 'no-store', headers: { Accept: 'application/json' } }).then(function (res) {
      if (!res.ok) {
        var err = new Error('Counter HTTP ' + res.status);
        err.status = res.status;
        throw err;
      }
      return res.json();
    }).then(function (data) {
      var value = data && data.value;
      if (typeof value !== 'number' || !isFinite(value)) throw new Error('Invalid counter response');
      return value;
    });
  }

  function loadCount() {
    if (state.loading) return state.loading;
    var canStore = storageAvailable();
    var seen = canStore && readSeen();
    var shouldHit = canStore && !seen;
    state.loading = requestCount(shouldHit ? 'hit' : 'get').then(function (value) {
      if (shouldHit) markSeen();
      state.count = value;
      state.failed = false;
      return value;
    }).catch(function (err) {
      if (err && err.status === 404 && !shouldHit) {
        return requestCount('hit').then(function (value) {
          state.count = value;
          state.failed = false;
          return value;
        });
      }
      state.failed = true;
      throw err;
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
