/* Scroll-stepped video hero: one swipe / notch / key = one move between four stops.
   The film is always played natively, never scrubbed. Loaded by theme.js (FILM5 switch). */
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
    var BASE = window.SRF_BASE || 'https://site-film.pages.dev/v5/';
    var track = $('srf-track'), stage = $('srf-stage'), poster = $('srf-poster'), video = $('srf-film'),
        cv = $('srf-reel'), bar = $('srf-load');
    if (!track || !stage || !video || !cv) return;
    var ctx = cv.getContext('2d');
    var secs = [1, 2, 3, 4].map(function (n) { return $('srf-say' + n); });
    var reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var LAST = 3, FR = 1 / 60;

    var idx = 0, queued = 0, busy = false, state = 'idle';
    var seg = null, cur = null, ready = false, failed = false, blocked = false;
    var token = 0, onscreen = true, textOn = -1, fadeRaf = 0;

    window.__srf = {
      get idx() { return idx; }, get busy() { return busy; }, get state() { return state; },
      get ready() { return ready; }, get blocked() { return blocked; }
    };

    /* ---------- layout ---------- */
    [track, stage].forEach(function (el) {
      el.style.setProperty('height', '100vh', 'important');
      el.style.setProperty('height', '100svh', 'important');
    });
    d.documentElement.style.overscrollBehaviorY = 'none';
    root.classList.add('live');
    [poster, video, cv].forEach(function (el) { if (el) el.style.objectFit = 'cover'; });

    /* ---------- text and dots ---------- */
    function showText(i) {
      if (textOn === i) return;
      textOn = i;
      secs.forEach(function (s, n) {
        if (!s) return;
        var on = n === i;
        s.style.transition = on ? 'opacity .5s ease, visibility 0s' : 'opacity .25s ease, visibility 0s linear .25s';
        s.style.opacity = on ? '1' : '0';
        s.style.visibility = on ? 'visible' : 'hidden';
        s.style.pointerEvents = on ? 'auto' : 'none';
        s.inert = !on;
      });
    }
    var dots = d.createElement('div');
    dots.id = 'srf-dots';
    dots.style.cssText = 'position:absolute;right:4px;top:50%;transform:translateY(-50%);z-index:30;display:flex;flex-direction:column';
    var btns = secs.map(function (s, i) {
      var b = d.createElement('button'), h = s && s.querySelector('h1,h2'), dot = d.createElement('span');
      b.type = 'button';
      b.setAttribute('aria-label', 'Go to ' + (i + 1) + ': ' + (h ? h.textContent.replace(/\s+/g, ' ').trim() : 'section'));
      b.style.cssText = 'width:32px;height:32px;min-width:0;min-height:0;padding:0;margin:0;border:0;background:none;box-shadow:none;cursor:pointer;display:flex;align-items:center;justify-content:center';
      dot.style.cssText = 'display:block;width:7px;height:7px;border-radius:50%;box-shadow:0 0 3px rgba(0,0,0,.6);transition:background-color .25s';
      b.appendChild(dot);
      b.addEventListener('click', function () { jump(i); });
      dots.appendChild(b);
      return b;
    });
    stage.appendChild(dots);
    function paintDots() {
      btns.forEach(function (b, i) {
        b.firstChild.style.backgroundColor = i === idx ? '#c9a25a' : 'rgba(245,238,226,.6)';
        if (i === idx) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
    }

    /* ---------- still layer (canvas) ---------- */
    var stills = [0, 1, 2, 3].map(function (i) { var im = new Image(); im.src = BASE + 'stop' + i + '.jpg'; return im; });
    if (poster) poster.src = BASE + 'poster.jpg';
    var cvOn = false, cvImg = null;

    function sizeCanvas() {
      var r = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.round(stage.clientWidth * r), h = Math.round(stage.clientHeight * r);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; return true; }
      return false;
    }
    function draw(src, alpha) {
      var sw = src.videoWidth || src.naturalWidth, sh = src.videoHeight || src.naturalHeight;
      if (!sw || !sh) return false;
      var k = Math.max(cv.width / sw, cv.height / sh);
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.drawImage(src, (cv.width - sw * k) / 2, (cv.height - sh * k) / 2, sw * k, sh * k);
      ctx.globalAlpha = 1;
      return true;
    }
    function coverOn() { cv.style.transition = 'none'; cv.style.opacity = '1'; cvOn = true; }
    function coverOff() { cv.style.transition = 'opacity .3s linear'; cv.style.opacity = '0'; cvOn = false; cvImg = null; }
    /* freeze what is on screen now onto the canvas */
    function snapshot() {
      cancelAnimationFrame(fadeRaf);
      if (cvOn) return;
      sizeCanvas();
      ctx.clearRect(0, 0, cv.width, cv.height);
      var ok = video.classList.contains('on') && video.readyState >= 2 ? draw(video) : draw(stills[idx]) || (poster && draw(poster));
      if (ok) coverOn();
    }

    /* ---------- video ---------- */
    function usable() { return ready && !reduced && !failed && !blocked; }
    function range(name) { return { name: name, s: seg[name][0], e: seg[name][1] }; }
    function seek(t, cb) {
      var tk = token;
      video.onseeked = function () { video.onseeked = null; if (tk === token && cb) cb(); };
      video.currentTime = t + 0.004;
    }
    function play(cb) {
      if (!onscreen || d.hidden) { if (cb) cb(); return; }
      var tk = token, p = video.play();
      if (!p) { if (cb) cb(); return; }
      p.then(function () { if (tk === token && cb) requestAnimationFrame(function () { if (tk === token) cb(); }); },
        function (err) { if (err && err.name !== 'AbortError') block(); else if (tk === token && cb) cb(); });
    }
    function reveal() { video.classList.add('on'); coverOff(); }
    function startIdle() {
      token++;
      cur = range('idle' + idx);
      video.playbackRate = 1;
      seek(cur.s, function () { play(reveal); });
    }
    /* autoplay refused (iOS low power): stills until a tap allows it */
    function block() {
      if (blocked) return;
      blocked = true;
      video.classList.remove('on');
      crossfade(idx);
    }
    function retry() {
      if (!blocked || !ready || failed || reduced) return;
      var p = video.play();
      if (p) p.then(function () { if (blocked) { blocked = false; if (!busy) startIdle(); } }, function () {});
    }
    d.addEventListener('touchend', retry, true);
    d.addEventListener('click', retry, true);

    /* ---------- moves ---------- */
    function finish() {
      busy = false; state = 'idle'; video.playbackRate = 1;
      showText(idx);
      if (queued) { var q = queued; queued = 0; step(q); }
    }
    function go(to) {
      var from = idx;
      idx = to; busy = true;
      showText(-1); paintDots();
      if (usable() && Math.abs(to - from) === 1) transition(from, to);
      else crossfade(to);
    }
    function transition(from, to) {
      snapshot();
      token++;
      state = 'trans';
      cur = range((to > from ? 'fwd' : 'rev') + from + to);
      cur.rev = to < from;
      cur.started = false;
      video.playbackRate = 1;
      var c = cur;
      seek(c.s, function () {
        play(function () { c.started = true; video.playbackRate = queued ? 2 : 1; reveal(); });
      });
    }
    function crossfade(to) {
      snapshot();
      var tk = ++token, im = stills[to];
      busy = true; state = 'fade';
      if (!video.paused) video.pause();
      function run() {
        if (tk !== token) return;
        var t0 = null, was = cvOn;
        sizeCanvas();
        if (!was) { coverOn(); cv.style.opacity = '0'; cv.offsetWidth; cv.style.transition = 'opacity .4s linear'; cv.style.opacity = '1'; draw(im); }
        cancelAnimationFrame(fadeRaf);
        fadeRaf = requestAnimationFrame(function tick(now) {
          if (tk !== token) return;
          if (t0 === null) t0 = now;
          var k = (now - t0) / 400;
          if (was) draw(im, k >= 1 ? 1 : Math.min(1, 0.04 + k * k * 0.25));
          if (k > 0.5) showText(idx);
          if (k < 1) { fadeRaf = requestAnimationFrame(tick); return; }
          cvImg = im;
          if (poster) poster.src = im.src;
          if (usable()) { startIdle(); }
          finish();
        });
      }
      if (im.complete && im.naturalWidth) run();
      else {
        im.addEventListener('load', run, { once: true });
        im.addEventListener('error', function () { if (tk === token) finish(); }, { once: true });
        setTimeout(function () { if (tk === token && !im.naturalWidth) showText(idx); }, 300);
      }
    }
    function step(dir) {
      if (!busy) {
        if (idx + dir >= 0 && idx + dir <= LAST) go(idx + dir);
        return;
      }
      var t = idx + queued + dir;
      if (t < 0 || t > LAST) return;
      if (queued && dir !== queued) { queued = 0; video.playbackRate = 1; return; }
      if (queued) { /* queue already full: start the waiting move now so no swipe is lost */
        var q = queued; queued = 0; go(idx + q);
      }
      queued = dir;
      if (state === 'trans' && cur && cur.started) video.playbackRate = 2;
    }
    function jump(i) {
      if (i === idx) return;
      queued = 0;
      if (Math.abs(i - idx) === 1 && !busy) step(i - idx);
      else { idx = i; busy = true; showText(-1); paintDots(); crossfade(i); }
    }

    /* ---------- frame watcher ---------- */
    function watch() {
      requestAnimationFrame(watch);
      if (!usable() || !cur || video.seeking || !onscreen) return;
      var t = video.currentTime;
      if (state === 'trans') {
        if (!cur.started) return;
        if ((t - cur.s) / (cur.e - cur.s) >= 0.65 && !queued) showText(idx);
        if (cur.rev) {
          if (t >= cur.e - FR - 0.002 || video.ended) { snapshot(); startIdle(); finish(); }
        } else if (t >= cur.e - 0.002) { /* runs straight on into the next idle */
          cur = range('idle' + idx);
          finish();
        }
      } else if (state === 'idle' && cur && !cvOn) {
        if (t >= cur.e - 2 * FR || t < cur.s - 0.05 || video.ended) seek(cur.s, function () { if (video.paused) play(); });
      }
    }
    requestAnimationFrame(watch);

    /* ---------- loading ---------- */
    function progress(p) { if (bar) bar.style.transform = 'scaleX(' + p + ')'; }
    function fail() { failed = true; if (bar) bar.style.display = 'none'; video.classList.remove('on'); }
    function load() {
      if (reduced) { if (bar) bar.style.display = 'none'; return; }
      video.muted = true; video.defaultMuted = true; video.playsInline = true; video.loop = false; video.autoplay = false;
      video.setAttribute('muted', ''); video.setAttribute('playsinline', ''); video.preload = 'auto';
      var file = innerWidth / innerHeight < 0.8 ? 'm.mp4' : 'd.mp4';
      var json = fetch(BASE + 'film.json').then(function (r) { if (!r.ok) throw r; return r.json(); });
      var blob = fetch(BASE + file).then(function (r) {
        if (!r.ok) throw r;
        var total = +r.headers.get('content-length');
        if (!r.body || !total) return r.blob();
        var reader = r.body.getReader(), parts = [], got = 0;
        return reader.read().then(function pump(x) {
          if (x.done) return new Blob(parts, { type: 'video/mp4' });
          parts.push(x.value); got += x.value.length; progress(Math.min(1, got / total));
          return reader.read().then(pump);
        });
      });
      Promise.all([json, blob]).then(function (res) {
        seg = res[0].seg;
        video.addEventListener('error', function () { fail(); crossfade(idx); }, { once: true });
        video.addEventListener('loadeddata', function () {
          ready = true; progress(1);
          if (bar) setTimeout(function () { bar.style.display = 'none'; }, 300);
          if (!busy) startIdle();
        }, { once: true });
        video.src = URL.createObjectURL(res[1]);
        video.load();
      }).catch(fail);
    }

    /* ---------- visibility ---------- */
    function wake() {
      if (!onscreen || d.hidden) { video.pause(); return; }
      if (usable() && cur && video.paused) play(function () { if (state === 'trans') cur.started = true; reveal(); });
    }
    d.addEventListener('visibilitychange', wake);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      onscreen = es[es.length - 1].isIntersecting;
      wake();
    }, { threshold: 0.01 }).observe(stage);
    addEventListener('scroll', function () { dots.style.visibility = scrollY > innerHeight * 0.4 ? 'hidden' : 'visible'; }, { passive: true });
    addEventListener('resize', function () {
      if (cvOn && sizeCanvas()) draw(cvImg || stills[idx]);
    });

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

    showText(0);
    paintDots();
    load();
  }
})();
