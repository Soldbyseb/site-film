/* Scroll-driven house film: normal page scrolling moves the camera; the four sections rest on a live scene.
   Nothing listens to the wheel or touch, so the page always scrolls normally. Loaded by theme.js (FILM5 switch). */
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
    var LIVE = window.SRF_LIVE || 'https://site-film.pages.dev/v6/', BASE = window.SRF_BASE || 'https://site-film.pages.dev/v7/';
    var track = $('srf-track'), stage = $('srf-stage'), bar = $('srf-load'), note = $('srf-note');
    if (!track || !stage) return;
    var secs = [1, 2, 3, 4].map(function (n) { return $('srf-say' + n); }), LABELS = ['Welcome', 'Buying', 'Selling', 'Areas'];
    var reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var phone = innerWidth / innerHeight < 0.8, LAST = 3;
    var STOPS = [0, 113, 283, 480];                    /* film frame at each section */
    var PACE = !!window.SRF_PACE;                      /* calmer pace (PACE switch in theme.js): longer travel and a camera speed limit */
    var REST = PACE ? [0.45, 0.8, 0.8, 0.8] : [0.3, 0.55, 0.55, 0.45], MOVE = PACE ? [1.9, 2.2, 2.3] : [1.15, 1.3, 1.35]; /* scroll length in screens: resting on a section, travelling between */
    var from = [], to = [], y = 0;
    REST.forEach(function (r, i) { from[i] = y; to[i] = y += r; y += MOVE[i] || 0; });
    var TOTAL = y;

    if (!d.querySelector('link[data-film]')) {
      var l = d.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-film', ''); l.href = 'https://site-film.pages.dev/site/film.css'; d.head.appendChild(l);
    }
    /* phones: no scroll-driven film at all. Four full-screen live scenes, stacked, on completely normal scrolling */
    if (phone) {
      var PB = window.SRF_PHONE || 'https://site-film.pages.dev/v8/';
      root.classList.add('live', 'stack');
      ['srf-poster', 'srf-film', 'srf-reel', 'srf-shade', 'srf-top', 'srf-load'].forEach(function (n) { var e = $(n); if (e) e.remove(); });
      var panels = secs.map(function (s, i) {
        var p = d.createElement('div'), im = d.createElement('img'), v = d.createElement('video');
        p.className = 'srf-panel'; im.src = PB + 'p' + i + '.jpg';
        im.alt = ['Digital rendering of a modern home lit up at dusk above a village, seen from the air', 'Front entry of the rendered home at dusk', 'Living room of the rendered home with a fire burning', 'Pool terrace of the rendered home with fire bowls lit'][i];
        v.muted = v.defaultMuted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'none'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
        v.src = PB + 'p' + i + '.mp4'; v.addEventListener('playing', function () { v.classList.add('on'); });
        p.appendChild(im); p.appendChild(v); if (s) p.appendChild(s); stage.appendChild(p); return p;
      });
      if (note) panels[0].appendChild(note);
      function run(p, on) { var v = p.querySelector('video'); if (on) { var q = v.play(); if (q) q.catch(function () {}); } else v.pause(); }
      var seen = [];
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var i = panels.indexOf(e.target); seen[i] = e.isIntersecting; run(e.target, e.isIntersecting && !d.hidden);
          if (e.intersectionRatio > 0.3 && secs[i]) secs[i].classList.add('on');
        });
      }, { threshold: [0, 0.31] });
      panels.forEach(function (p) { io.observe(p); });
      d.addEventListener('visibilitychange', function () { panels.forEach(function (p, i) { run(p, !!seen[i] && !d.hidden); }); });
      return;
    }
    function size(el, n) { el.style.setProperty('height', n * 100 + 'vh', 'important'); el.style.setProperty('height', n * 100 + 'lvh', 'important'); }
    size(stage, 1); size(track, 1 + TOTAL);
    /* BoldTrail's wrapper hides overflow, which stops the film from staying in place while you scroll */
    for (var up = root.parentElement; up && up !== d.body; up = up.parentElement) {
      var o = getComputedStyle(up);
      if (/hidden|auto|scroll/.test(o.overflowX + o.overflowY)) { up.style.setProperty('overflow', 'visible', 'important'); up.style.setProperty('overflow', 'clip visible', 'important'); }
    }
    root.classList.add('live');
    ['srf-poster', 'srf-film', 'srf-reel'].forEach(function (n) { var e = $(n); if (e) e.remove(); });
    if (note) stage.appendChild(note);

    /* one camera holds every layer: still, film frames, live scenes */
    var cam = d.createElement('div'); cam.id = 'srf-cam'; stage.insertBefore(cam, stage.firstChild);
    function layer(tag, cls) { var e = d.createElement(tag); e.className = 'srf-layer ' + cls; cam.appendChild(e); return e; }
    var still = layer('img', 'srf-still on'); still.alt = 'Digital rendering of a modern home lit up at dusk above a village, seen from the air'; still.src = LIVE + 'stop0.jpg';
    var cv = layer('canvas', 'srf-frames'); cv.width = phone ? 720 : 1600; cv.height = 900;
    var ctx = cv.getContext('2d', { alpha: false });
    var idles = [0, 1, 2, 3].map(function () {
      var v = layer('video', 'srf-idle'); v.muted = v.defaultMuted = v.loop = v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto'; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); return v;
    });

    var textOn = -1, near = 0;
    function showText(i) { if (textOn === i) return; textOn = i; secs.forEach(function (s, n) { if (s) { s.classList.toggle('on', n === i); s.inert = n !== i; } }); }
    var nav = d.createElement('nav'); nav.id = 'srf-steps'; nav.setAttribute('aria-label', 'Film sections');
    var btns = secs.map(function (s, i) {
      var b = d.createElement('button'), h = s && s.querySelector('h1,h2');
      b.type = 'button'; b.textContent = LABELS[i]; b.setAttribute('aria-label', 'Go to ' + (i + 1) + ': ' + (h ? h.textContent.replace(/\s+/g, ' ').trim() : LABELS[i]));
      b.addEventListener('click', function () {
        var top = track.getBoundingClientRect().top + scrollY, unit = (track.offsetHeight - stage.offsetHeight) / TOTAL;
        scrollTo({ top: i ? top + (from[i] + to[i]) / 2 * unit : top, behavior: reduced ? 'auto' : 'smooth' });
      });
      nav.appendChild(b); return b;
    });
    stage.appendChild(nav);

    /* ---------- film frames: packed pictures, decoded a little ahead of the scroll ---------- */
    var blobs = {}, keys = [], bmp = {}, busyN = 0, shown = -1, dirn = 1;
    function nearest(list, f) { var lo = 0, hi = list.length - 1; while (lo < hi) { var m = (lo + hi) >> 1; if (list[m] < f) lo = m + 1; else hi = m; } return lo && f - list[lo - 1] < list[lo] - f ? lo - 1 : lo; }
    function decode(k) {
      if (bmp[k] || busyN > 5) return; bmp[k] = 1; busyN++;
      createImageBitmap(blobs[k]).then(function (b) { busyN--; bmp[k] = b; }, function () { busyN--; delete bmp[k]; });
    }
    function draw(f) {
      if (!keys.length) return;
      var c = nearest(keys, f), i, k;
      decode(keys[c]);
      for (i = 1; i <= 10; i++) { k = keys[c + i * dirn]; if (k !== undefined) decode(k); if (i < 4 && (k = keys[c - i * dirn]) !== undefined) decode(k); }
      var best = -1, bd = 1e9;
      for (k in bmp) { k = +k; var dist = Math.abs(k - f); if (dist > (phone ? 60 : 40)) { if (bmp[k] !== 1) { bmp[k].close(); delete bmp[k]; } continue; } if (bmp[k] !== 1 && dist < bd) { bd = dist; best = k; } }
      if (best < 0) return;
      var lo = Math.floor(f), mix = 0, a = bmp[best], b = null;
      var i0 = nearest(keys, f); if (keys[i0] > f) i0--; var k0 = keys[i0], k1 = keys[i0 + 1];
      if (k1 - k0 <= 2 && bmp[k0] && bmp[k0] !== 1 && bmp[k1] && bmp[k1] !== 1) { a = bmp[k0]; b = bmp[k1]; mix = (f - k0) / (k1 - k0); }
      var sig = b ? k0 + mix : best; if (Math.abs(sig - shown) < 0.004) return; shown = sig;
      ctx.globalAlpha = 1; ctx.drawImage(a, 0, 0, cv.width, cv.height);
      if (b && mix > 0.01) { ctx.globalAlpha = mix; ctx.drawImage(b, 0, 0, cv.width, cv.height); }
      cv.classList.add('on');
    }

    /* ---------- scroll position -> film frame ---------- */
    function soft(t) { return 0.35 * t + 0.65 * t * t * (3 - 2 * t); }
    function where() {
      var s = Math.max(0, Math.min(TOTAL, -track.getBoundingClientRect().top / Math.max(1, track.offsetHeight - stage.offsetHeight) * TOTAL));
      for (var i = 0; i <= LAST; i++) {
        if (s <= to[i]) return { f: STOPS[i], stop: i, sec: i, say: i };
        if (i < LAST && s < from[i + 1]) { var t = (s - to[i]) / MOVE[i]; return { f: STOPS[i] + (STOPS[i + 1] - STOPS[i]) * soft(t), stop: -1, sec: t < 0.5 ? i : i + 1, say: t < 0.14 ? i : t > 0.8 ? i + 1 : -1 }; }
      }
      return { f: STOPS[LAST], stop: LAST, sec: LAST, say: LAST };
    }
    var cur = where().f, last = 0, onscreen = true, lit = -1;
    function light(i) { /* live scene (fire, water, lights) while resting on a section */
      if (i === lit) return; lit = i;
      idles.forEach(function (v, n) {
        if (n === i && v.readyState >= 2) { var p = v.play(); if (p) p.then(function () { if (lit === n) v.classList.add('on'); }, function () {}); }
        else { v.classList.remove('on'); setTimeout(function () { if (lit !== n) v.pause(); }, 350); }
      });
    }
    function tick(now) {
      requestAnimationFrame(tick);
      if (!onscreen || d.hidden) { last = now; return; }
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var w = where();
      if (reduced) { cur = STOPS[w.sec]; } else {
        var gap = w.f - cur; if (Math.abs(gap) > 0.4) dirn = gap > 0 ? 1 : -1;
        var step = gap * (1 - Math.exp(-dt * (PACE ? 6 : 11)));
        if (PACE) { var cap = 85 * dt; step = Math.max(-cap, Math.min(cap, step)); } /* film frames per second, however hard the swipe */
        cur += step; if (Math.abs(w.f - cur) < 0.03) cur = w.f;
        var t = now / 1000, k = 1.034 + 0.02 * Math.sin(t * 0.37 - 1.2);
        cam.style.transform = 'translate3d(' + (0.55 * Math.sin(t * 0.29)).toFixed(4) + '%,' + (0.45 * Math.sin(t * 0.23 + 1)).toFixed(4) + '%,0) scale(' + k.toFixed(5) + ')';
      }
      draw(cur);
      light(!reduced && w.stop >= 0 && Math.abs(cur - STOPS[w.stop]) < 0.6 && idles[w.stop].readyState >= 2 ? w.stop : -1);
      if (PACE && !reduced) { /* words and menu follow the camera, not the finger */
        for (var g = 0; g < LAST - 1 && cur >= STOPS[g + 1]; g++);
        var u = (cur - STOPS[g]) / (STOPS[g + 1] - STOPS[g]);
        w.say = u < 0.084 ? g : u > 0.862 ? g + 1 : -1; w.sec = u < 0.5 ? g : g + 1;
      }
      showText(w.say);
      if (near !== w.sec || !btns[0].dataset.r) { btns[0].dataset.r = 1; near = w.sec; btns.forEach(function (b, i) { if (i === near) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
    }
    requestAnimationFrame(tick);
    window.__srf = { get frame() { return cur; }, get shown() { return shown; }, get want() { return where().f; }, get lit() { return lit; }, get say() { return textOn; }, get have() { return keys.length; }, all: false };

    if (window.IntersectionObserver) new IntersectionObserver(function (es) { onscreen = es[es.length - 1].isIntersecting; if (!onscreen) light(-1); }, { threshold: 0 }).observe(stage);
    d.addEventListener('touchend', function () { if (lit >= 0 && idles[lit].paused) { lit = -1; } }, { passive: true }); /* low power mode: a tap allows playback */

    /* ---------- loading: picture, live opening scene, then the film coarse to fine ---------- */
    function live(i) {
      return fetch(LIVE + 'idle' + i + (phone ? '_m' : '') + '.mp4').then(function (r) { if (!r.ok) throw r; return r.blob(); }).then(function (b) {
        return new Promise(function (ok) { idles[i].addEventListener('loadeddata', ok, { once: true }); idles[i].addEventListener('error', ok, { once: true }); idles[i].src = URL.createObjectURL(b); idles[i].load(); });
      }).catch(function () {});
    }
    function pack(n, list) {
      return fetch(BASE + (phone ? 'm' : 'd') + n + '.bin').then(function (r) { if (!r.ok) throw r; return r.arrayBuffer(); }).then(function (buf) {
        var o = 0; list.forEach(function (e) { blobs[e[0]] = new Blob([buf.slice(o, o + e[1])], { type: 'image/webp' }); o += e[1]; });
        keys = Object.keys(blobs).map(Number).sort(function (a, b) { return a - b; });
        if (bar) bar.style.transform = 'scaleX(' + (n + 1) / 4 + ')';
      });
    }
    var first = live(0);
    fetch(BASE + 'index.json').then(function (r) { return r.json(); }).then(function (ix) {
      var L = ix[phone ? 'm' : 'd'];
      return first.then(function () { return pack(0, L[0]); }).then(function () { live(1).then(function () { return live(2); }).then(function () { return live(3); }); return L.slice(1).reduce(function (p, x, i) { return p.then(function () { return pack(i + 1, x); }); }, Promise.resolve()); });
    }).then(function () { window.__srf.all = true; if (bar) bar.style.opacity = '0'; }).catch(function () { if (bar) bar.style.opacity = '0'; });
  }
})();
