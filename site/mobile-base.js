/* Base for phones: height without the browser bars, no zoom, nothing selected by a long press. In <head>, without defer. */
(function () {
  'use strict';
  if (window.MobileBase) return;
  var root = document.documentElement;
  var vv = window.visualViewport;
  var touch = window.matchMedia('(pointer: coarse)');
  var w0 = 0, h0 = 0, stage = 0, turned = Date.now(), timer = 0, own = false, lastPointer = '';
  var TEXT = 'textarea,[contenteditable]:not([contenteditable="false"]),input:not([type=button]):not([type=submit])' +
    ':not([type=reset]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]):not([type=image])';
  var MEDIA = 'img,picture,svg,video,canvas';
  function elementOf(t) { return t && t.nodeType === 3 ? t.parentElement : t; }
  function inside(t, sel) { t = elementOf(t); return !!(t && t.closest && t.closest(sel)); }
  function px(name, v) { root.style.setProperty(name, Math.round(v * 100) / 100 + 'px'); }
  function editing() { var a = document.activeElement; return !!(a && a.matches && a.matches(TEXT)); }
  function zoomed() { return !!vv && vv.scale > 1.01; }
  function measure() {
    if (zoomed()) return false;
    var w = window.innerWidth, h = window.innerHeight, now = Date.now(), changed = false;
    if (w0 && w !== w0) turned = now;
    if (!editing() || w !== w0) {
      changed = w !== w0 || h !== h0;
      if (w !== w0 || !touch.matches || Math.abs(h - stage) > 120 || (window.scrollY < 40 && now - turned < 3000)) {
        stage = h; px('--stage-h', h);
      }
      w0 = w; h0 = h; px('--app-h', h);
    }
    var seen = vv ? vv.height : h;
    var kb = editing() ? Math.max(0, h0 - seen) : 0;
    if (kb < 80) kb = 0;
    px('--vv-h', kb ? seen : h0);
    px('--vv-top', kb && vv ? vv.offsetTop : 0);
    px('--kb', kb);
    root.classList.toggle('kb-open', kb > 0);
    return changed;
  }
  function announce() { own = true; window.dispatchEvent(new Event('resize')); own = false; }
  function home() {
    if (Date.now() - turned < 3000 && (window.scrollX || window.scrollY) && getComputedStyle(root).overflowY === 'hidden') window.scrollTo(0, 0);
  }
  function follow(e) {
    if (own) return;
    var type = e ? e.type : '';
    if (type === 'orientationchange') turned = Date.now();
    var changed = measure();
    if (type === 'zoom' || (changed && type !== 'resize')) announce();
    clearInterval(timer);
    var n = 0;
    timer = setInterval(function () {
      if (measure()) announce();
      home();
      if (++n > 16) clearInterval(timer);
    }, 120);
  }
  measure();
  ['resize', 'orientationchange', 'pageshow'].forEach(function (n) { window.addEventListener(n, follow); });
  ['focusin', 'focusout'].forEach(function (n) { document.addEventListener(n, follow); });
  document.addEventListener('visibilitychange', function (e) { if (!document.hidden) follow(e); });
  if (vv) {
    vv.addEventListener('scroll', measure);
    vv.addEventListener('resize', function () {
      var was = root.classList.contains('mb-zoomed'), is = zoomed();
      root.classList.toggle('mb-zoomed', is);
      if (was && !is) follow({ type: 'zoom' }); else measure();
    });
  }
  ['gesturestart', 'gesturechange'].forEach(function (n) {
    document.addEventListener(n, function (e) { if (!zoomed()) e.preventDefault(); }, { passive: false });
  });
  document.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; root.classList.remove('mb-keys'); }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' || (/^Arrow/.test(e.key) && !inside(e.target, TEXT))) root.classList.add('mb-keys');
  }, true);
  document.addEventListener('contextmenu', function (e) {
    if (inside(e.target, MEDIA)) { e.preventDefault(); return; }
    if (inside(e.target, TEXT) || inside(e.target, '.selectable')) return;
    if ((e.pointerType || lastPointer) === 'touch') e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (inside(e.target, '[draggable="true"]')) return;
    if (inside(e.target, MEDIA) || !(inside(e.target, TEXT) || inside(e.target, '.selectable'))) e.preventDefault();
  });
  document.addEventListener('selectstart', function (e) {
    if (!inside(e.target, TEXT) && !inside(e.target, '.selectable')) e.preventDefault();
  });
  window.MobileBase = {
    measure: measure,
    phone: window.matchMedia('(max-width: 899px), (max-height: 519.98px) and (pointer: coarse)'),
    guard: function (el, ms) {
      var old = el.style.pointerEvents;
      el.style.pointerEvents = 'none';
      setTimeout(function () { el.style.pointerEvents = old; }, ms || 350);
    }
  };
})();
