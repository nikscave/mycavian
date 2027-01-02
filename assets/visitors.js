/* Public site unique-visitor counter.
 * Counts one visit per browser (localStorage) on the public GitHub Pages site
 * via the visitor-badge.laobi.icu SVG counter, then uses query_only=true so
 * returning visits display the current total without inflating it.
 * Never runs on localhost, previews, automated browsers or module-hosted pages. */
(function () {
  'use strict';
  if (window.__cavianVisitorsLoaded) return;
  window.__cavianVisitorsLoaded = true;
  var PUBLIC_HOST = 'nikscave.github.io';
  var PAGE_ID = 'nikscave.mycavian';
  var SEEN_KEY = 'cavian.visitorSeen.v1';

  function allowed() {
    if (location.hostname !== PUBLIC_HOST) return false;
    if (navigator.webdriver) return false;
    if (window.CavianHost) return false;
    return true;
  }

  function mount(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll('[data-visitor-counter]');
    if (!nodes.length || !allowed()) return;
    var seen = false;
    var canStore = true;
    try {
      seen = localStorage.getItem(SEEN_KEY) === '1';
      localStorage.setItem('cavian.visitorSeen.probe', '1');
      localStorage.removeItem('cavian.visitorSeen.probe');
    } catch (e) {
      canStore = false;
    }
    var params = new URLSearchParams({
      page_id: PAGE_ID,
      left_text: 'UNIQUE VISITORS',
      left_color: '#14171a',
      right_color: '#4c6b16',
      radius: '999',
      height: '22'
    });
    if (seen || !canStore) params.set('query_only', 'true');
    var src = 'https://visitor-badge.laobi.icu/badge?' + params.toString();
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.dataset.visitorMounted === '1') continue;
      node.dataset.visitorMounted = '1';
      var img = document.createElement('img');
      img.alt = 'Unique visitors';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.src = src;
      (function (target, image) {
        image.addEventListener('load', function () {
          target.classList.add('loaded');
          if (!seen && canStore) {
            seen = true;
            try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
          }
        });
        image.addEventListener('error', function () {
          target.classList.add('failed');
          var fallback = document.createElement('span');
          fallback.className = 'visitor-fallback';
          fallback.textContent = 'visitors';
          target.appendChild(fallback);
        });
      })(node, img);
      node.appendChild(img);
    }
  }

  window.CavianVisitors = { mount: mount, pageId: PAGE_ID };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(document); });
  else mount(document);
})();
