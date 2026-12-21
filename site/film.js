/* Scroll-stepped video hero: one swipe / notch / key = one move between four stops.
   The film is always played natively, never scrubbed and never frozen: the live scene keeps running under every move. Loaded by theme.js (FILM5 switch). */
(function () {
  'use strict';
  if (window.__srfInit) return;
  window.__srfInit = true;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  function init() {
    var d = document, root = d.querySelector('#srf');
    if (!root) return;
    /* fresh copy of the hero, so older code still holding the original elements can't touch this one */
    var copy = root.cloneNode(true);
    copy.querySelectorAll('.srf-say').forEach(function (s) { s.removeAttribute('style'); });
    copy.querySelectorAll('video').forEach(function (v) { v.removeAttribute('src'); v.innerHTML = ''; });
    root.querySelectorAll('video').forEach(function (v) { v.pause(); });
    root.parentNode.replaceChild(copy, root); root = copy;
    /* BoldTrail page setup: film first, its own banner (search bar) restyled below it by the widget's body.srf-on rules */
    var cover = d.querySelector('.content > .cover');
    if (cover && root.nextElementSibling !== cover) cover.parentNode.insertBefore(root, cover);
    d.body.classList.add('srf-on');
    /* slide up under the see-through header so the film starts at the very top */
    function pull() {
      root.style.setProperty('margin-top', '0px', 'important');
      var y = Math.round(root.getBoundingClientRect().top + window.scrollY);
      if (y > 0 && y < 400) root.style.setProperty('margin-top', -y + 'px', 'important');
    }
    pull(); addEventListener('load', pull); addEventListener('resize', pull);
    function $(id) { return d.getElementById(id); }
    var BASE = window.SRF_BASE || 'https://site-film.pages.dev/v6/';
    var track = $('srf-track'), stage = $('srf-stage'), bar = $('srf-load'), note = $('srf-note');
    if (!track || !stage) return;
    var secs = [1, 2, 3, 4].map(function (n) { return $('srf-say' + n); });
    var LABELS = ['Welcome', 'Buying', 'Selling', 'Areas'];
    var reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var phone = innerWidth / innerHeight < 0.8, LAST = 3;
    var idx = 0, queued = 0, busy = false, state = 'idle', seg = null, ready = false, blocked = false, onscreen = true, textOn = -1, token = 0;
    window.__srf = {
      get idx() { return idx; }, get busy() { return busy; }, get state() { return state; },
      get ready() { return ready; }, get blocked() { return blocked; }
    };

    /* ---------- layout ---------- */
    if (!d.querySelector('link[data-film]')) {
      var l = d.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-film', '');
      l.href = window.SRF_CSS || 'https://site-film.pages.dev/site/film.css'; d.head.appendChild(l);
    }
    [track, stage].forEach(function (el) {
      el.style.setProperty('height', '100vh', 'important');
      el.style.setProperty('height', '100svh', 'important');
    });
    d.documentElement.style.overscrollBehaviorY = 'none';
    root.classList.add('live');
    ['srf-poster', 'srf-film', 'srf-reel'].forEach(function (n) { var e = $(n); if (e) e.remove(); });
    if (note) stage.appendChild(note);

    /* one camera holds every layer, so they always line up */
    var cam = d.createElement('div'); cam.id = 'srf-cam'; stage.insertBefore(cam, stage.firstChild);
    function layer(tag, cls) { var e = d.createElement(tag); e.className = 'srf-layer ' + cls; cam.appendChild(e); return e; }
    function vid(cls) {
      var v = layer('video', cls); v.muted = v.defaultMuted = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto'; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
      return v;
    }
    var stills = [0, 1, 2, 3].map(function (i) { var im = layer('img', 'srf-still'); im.alt = i ? '' : 'Digital rendering of a modern home lit up at dusk above a village, seen from the air'; im.src = BASE + 'stop' + i + '.jpg'; return im; });
    var idles = [0, 1, 2, 3].map(function () { var v = vid('srf-idle'); v.loop = true; return v; });
    var F = vid('srf-move'), R = vid('srf-move'), cutImg = layer('img', 'srf-cut'); cutImg.alt = '';

    /* the camera never stops: a slow drift runs all the time, through moves and stops alike */
    function drift(now) {
      requestAnimationFrame(drift);
      if (!onscreen || d.hidden) return;
      var t = now / 1000, k = 1.034 + 0.02 * Math.sin(t * 0.37 - 1.2);
      cam.style.transform = 'translate3d(' + (0.55 * Math.sin(t * 0.29)).toFixed(4) + '%,' + (0.45 * Math.sin(t * 0.23 + 1)).toFixed(4) + '%,0) scale(' + k.toFixed(5) + ')';
    }
    if (!reduced) requestAnimationFrame(drift);

    /* ---------- text and section links ---------- */
    function showText(i) {
      if (textOn === i) return;
      textOn = i;
      secs.forEach(function (s, n) { if (s) { s.classList.toggle('on', n === i); s.inert = n !== i; } });
    }
    var nav = d.createElement('nav'); nav.id = 'srf-steps'; nav.setAttribute('aria-label', 'Film sections');
    var btns = secs.map(function (s, i) {
      var b = d.createElement('button'), h = s && s.querySelector('h1,h2');
      b.type = 'button'; b.innerHTML = '<span></span>'; b.firstChild.textContent = LABELS[i];
      b.setAttribute('aria-label', 'Go to ' + (i + 1) + ': ' + (h ? h.textContent.replace(/\s+/g, ' ').trim() : LABELS[i]));
      b.addEventListener('click', function () { jump(i); });
      nav.appendChild(b); return b;
    });
    stage.appendChild(nav);
    function paint() { btns.forEach(function (b, i) { if (i === idx) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }

    /* ---------- playback ---------- */
    function loaded(v) { return !!v.src && v.readyState >= 2; }
    function start(v) { var p = v.play(); if (p) p.catch(function (e) { if (e && e.name === 'NotAllowedError') blocked = true; }); return p || Promise.resolve(); }
    function scene(i) { /* what sits under the moves */
      stills.forEach(function (im, n) { im.classList.toggle('on', n === i); });
      idles.forEach(function (v, n) {
        var on = n === i && loaded(v);
        v.classList.toggle('on', on);
        if (on && !blocked && !reduced) { if (onscreen && !d.hidden) start(v); } else v.pause();
      });
    }
    function segOf(from, to) { return to > from ? seg.fwd[from] : seg.rev[LAST - from]; }
    function near(v, t) { return Math.abs(v.currentTime - t) < 0.03; }
    function park(v, t) { if (loaded(v) && v.paused && !near(v, t)) v.currentTime = t + 0.002; }
    /* have both directions waiting on the exact frame we are standing on */
    function prep() {
      if (!seg) return;
      if (idx < LAST) park(F, seg.fwd[idx][0]);
      if (idx > 0) park(R, seg.rev[LAST - idx][0]);
    }
    function arrive() { busy = false; state = 'idle'; showText(idx); if (queued) { var q = queued > 0 ? 1 : -1; queued -= q; step1(q); } }
    function go(to) {
      var from = idx, v = to > from ? F : R;
      idx = to; busy = true; showText(-1); paint();
      if (seg && loaded(v) && !blocked && !reduced && Math.abs(to - from) === 1) move(v, segOf(from, to), to);
      else cut(to);
    }
    function move(v, s, to) {
      var tk = ++token, under = false, leaving = false;
      state = 'trans';
      (v === F ? R : F).classList.remove('on');
      if (!near(v, s[0]) && v.paused) v.currentTime = s[0] + 0.002;
      v.playbackRate = 1;
      function roll() {
        if (tk !== token) return;
        start(v).then(function () {
          if (tk !== token) return;
          v.classList.add('on');
          requestAnimationFrame(tick);
        }, function () { if (tk === token) cut(to); });
      }
      if (v.seeking) v.addEventListener('seeked', roll, { once: true }); else roll();
      function tick() {
        if (tk !== token) return;
        var t = v.currentTime, p = (t - s[0]) / (s[1] - s[0]), left = (s[1] - t) / v.playbackRate;
        if (blocked) { cut(to); return; }
        if (!onscreen || d.hidden) { v.pause(); scene(to); v.classList.remove('on'); prepSoon(v); arrive(); return; }
        if (!under && p > 0.3) { under = true; scene(to); }
        if (p > 0.5 && !queued) showText(to);
        v.playbackRate = queued ? (p > 0.45 ? 3 : 1.9) : 1;
        if (queued && t >= s[1] - 0.02) { /* fast swipes: run straight into the next move */
          var q = queued > 0 ? 1 : -1, next = to + q; queued -= q;
          if ((q > 0) === (v === F) && next >= 0 && next <= LAST) { idx = next; paint(); showText(-1); move(v, segOf(to, next), next); return; }
          v.pause(); v.classList.remove('on'); prep(); queued += q; arrive(); return;
        }
        if (!queued && !leaving && left < 0.45) { leaving = true; v.classList.remove('on'); } /* live scene fades in while the move is still settling */
        if (queued && leaving) { leaving = false; v.classList.add('on'); }
        if (t >= s[1] - 0.02 || v.ended) { v.pause(); prepSoon(v); arrive(); return; }
        requestAnimationFrame(tick);
      }
    }
    function prepSoon() { setTimeout(function () { if (!busy) prep(); }, 60); }
    /* dots, reduced motion, or film still loading: a soft dissolve between live scenes */
    function cut(to) {
      var tk = ++token; state = 'fade';
      cutImg.src = stills[to].src;
      var go1 = function () {
        if (tk !== token) return;
        cutImg.classList.add('on');
        setTimeout(function () { if (tk === token) showText(to); }, 250);
        setTimeout(function () {
          if (tk !== token) return;
          F.pause(); R.pause(); F.classList.remove('on'); R.classList.remove('on');
          scene(to); cutImg.classList.remove('on'); arrive(); prepSoon();
        }, 620);
      };
      if (cutImg.decode) cutImg.decode().then(go1, go1); else go1();
    }
    function step1(q) { if (idx + q >= 0 && idx + q <= LAST) go(idx + q); }
    function step(dir) {
      if (!busy) { if (idx + dir >= 0 && idx + dir <= LAST) go(idx + dir); return; }
      var t = idx + queued + dir;
      if (t < 0 || t > LAST) return;
      queued += dir;
    }
    function jump(i) {
      if (i === idx) return;
      queued = 0;
      if (!busy && Math.abs(i - idx) === 1) { step(i - idx); return; }
      idx = i; busy = true; showText(-1); paint(); cut(i);
    }

    /* ---------- loading: picture, then the first live scene, then the moves ---------- */
    function get(name, p) {
      return fetch(BASE + name + (phone ? '_m' : '') + '.mp4').then(function (r) {
        if (!r.ok) throw r;
        var total = +r.headers.get('content-length');
        if (!p || !r.body || !total) return r.blob();
        var rd = r.body.getReader(), parts = [], got = 0;
        return rd.read().then(function pump(x) {
          if (x.done) return new Blob(parts, { type: 'video/mp4' });
          parts.push(x.value); got += x.value.length; if (bar) bar.style.transform = 'scaleX(' + Math.min(1, got / total) + ')';
          return rd.read().then(pump);
        });
      });
    }
    function put(v, blob) {
      return new Promise(function (ok) {
        v.addEventListener('loadeddata', ok, { once: true }); v.addEventListener('error', ok, { once: true });
        v.src = URL.createObjectURL(blob); v.load();
      });
    }
    function idle(i) { return get('idle' + i).then(function (b) { return put(idles[i], b); }).then(function () { if (idx === i && state !== 'trans') scene(i); }); }
    function hideBar() { if (bar) { bar.style.opacity = '0'; } }
    function load() {
      if (reduced) { hideBar(); ready = true; return; }
      var json = fetch(BASE + 'film.json').then(function (r) { return r.json(); });
      idle(0).catch(function () {}).then(function () { return Promise.all([json, get('fwd', true), idle(1).catch(function () {})]); })
        .then(function (r) { return put(F, r[1]).then(function () { seg = r[0]; prep(); ready = true; hideBar(); }); })
        .then(function () { return idle(2).catch(function () {}); }).then(function () { return Promise.all([get('rev').then(function (b) { return put(R, b); }), idle(3)]); })
        .then(function () { if (!busy) prep(); window.__srf.all = true; }).catch(hideBar);
    }
    function retry() { if (!blocked) return; var v = idles[idx]; if (!loaded(v)) return; var p = v.play(); if (p) p.then(function () { blocked = false; scene(idx); }, function () {}); }
    d.addEventListener('touchend', retry, true); d.addEventListener('click', retry, true);

    /* ---------- visibility ---------- */
    function wake() {
      if (!onscreen || d.hidden) { idles.forEach(function (v) { v.pause(); }); if (!busy) { F.pause(); R.pause(); } }
      else if (state !== 'trans') scene(idx);
    }
    d.addEventListener('visibilitychange', wake);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { onscreen = es[es.length - 1].isIntersecting; wake(); }, { threshold: 0.01 }).observe(stage);

    /* ---------- input ---------- */
    function atTop() { return window.scrollY <= 2; }
    function can(dir) { var t = idx + queued + dir; return t >= 0 && t <= LAST; }
    /* a move we own in this direction (stop-to-stop, or cancelling a queued one) */
    function ours(dir) { return can(dir); }

    var g = null;
    addEventListener('wheel', function (e) {
      if (e.ctrlKey) return;
      var k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
      var dx = e.deltaX * k, dy = e.deltaY * k;
      if (!dy || Math.abs(dx) > Math.abs(dy)) return;
      var v = Math.abs(dy), dir = dy > 0 ? 1 : -1, now = e.timeStamp, top = atTop();
      var fresh = !g || now - g.last > 140 || (dir !== g.dir && v > 4);
      var rate = g ? v / Math.max(8, now - g.last) : 0;
      if (!fresh && dir === g.dir && now - g.t0 >= 260) {
        /* a new swipe on top of the last one's momentum: two events well above the recent floor.
           The floor skips the first swipe's own ramp. Rate (delta per ms) is checked too, because a busy
           browser merges wheel events, which doubles a delta without any new swipe. */
        var h = g.hist, prev = h[h.length - 1];
        var old = h.slice(-9, -1).filter(function (x) { return x.t >= g.t0 + 180; });
        if (old.length >= 3) {
          var base = Math.min.apply(null, old.map(function (x) { return x.v; }));
          var pace = old.map(function (x) { return x.r; }).sort(function (m, n) { return m - n; })[old.length >> 1];
          fresh = v > 1.7 * base && prev.v > 1.7 * base && v > base + 8 && prev.v > base + 8 &&
            rate > 1.5 * pace && prev.r > 1.5 * pace;
        }
      }
      if (fresh) g = { t0: now, dir: dir, acc: 0, done: false, hist: [],
        mode: !top ? 'arrive' : ours(dir) ? 'step' : busy ? 'swallow' : 'free' };
      g.last = now;
      g.hist.push({ t: now, v: v, r: rate || v / 16 });
      if (g.hist.length > 12) g.hist.shift();
      if (dir === g.dir) g.acc += v;
      if (g.mode === 'free' || !top) return;
      if (g.mode === 'arrive' && !ours(dir) && !busy) return;
      if (e.cancelable) e.preventDefault();
      if (g.mode === 'step' && !g.done && dir === g.dir && g.acc >= 4) { g.done = true; step(dir); }
    }, { passive: false, capture: true });

    var touch = null;
    addEventListener('touchstart', function (e) {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, top: atTop(), mode: null, done: false } : null;
    }, { passive: true, capture: true });
    addEventListener('touchmove', function (e) {
      if (!touch || e.touches.length !== 1) { touch = null; return; }
      var dx = e.touches[0].clientX - touch.x, dy = touch.y - e.touches[0].clientY;
      if (!touch.mode) {
        if (!dx && !dy) return;
        touch.dir = dy > 0 ? 1 : -1;
        touch.mode = touch.top && atTop() && Math.abs(dy) >= Math.abs(dx) && (ours(touch.dir) || busy) ? 'step' : 'native';
      }
      if (touch.mode === 'native') return;
      if (e.cancelable) e.preventDefault();
      if (!touch.done && dy * touch.dir > 24) { touch.done = true; step(touch.dir); }
    }, { passive: false, capture: true });

    addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var el = e.target, tag = el && el.tagName, space = e.key === ' ' || e.key === 'Spacebar';
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tag))) return;
      if (space && /^(BUTTON|SUMMARY)$/.test(tag)) return;
      var dir = e.key === 'ArrowDown' || e.key === 'PageDown' || (space && !e.shiftKey) ? 1 :
                e.key === 'ArrowUp' || e.key === 'PageUp' || (space && e.shiftKey) ? -1 : 0;
      if (!dir || !atTop() || !(ours(dir) || busy)) return;
      e.preventDefault();
      if (e.repeat && busy) return;
      step(dir);
    }, true);

    showText(0); paint(); scene(0);
    load();
  }
})();
