/* Lower half of the homepage (Scrollcraft pass, Dec 21 2026). Loaded by theme.js. Never touches the film (#srf).
   Laptops: review fills in word by word, towns travel sideways, the closing house lights up with the scroll.
   Phones and reduced motion: plain scrolling; the house lights itself once when it comes into view. */
(function () {
  function init() {
    var d = document, b = d.body, $ = function (q) { return d.querySelector(q); };
    if (b.classList.contains('lw') || !$('#srb-start')) return;
    var base = window.LW_BASE || 'https://site-film.pages.dev/v9/';
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width: 992px)').matches && !calm;
    b.classList.add('lw', wide ? 'lw-wide' : 'lw-plain');
    function el(cls, tag) { var e = d.createElement(tag || 'div'); e.className = cls; return e; }

    /* order: buy/sell, reviews, about, towns, newest posts, signup, the close. Listings rows and the town list are hidden in lower.css. */
    var rev = $('#srb-rev'), about = $('#about'), posts = $('#latest-blogs'), news = $('.srb-newsletter');
    var ps = d.querySelectorAll('#srb-start article p');
    if (ps[0]) ps[0].textContent = 'Think you can’t afford to buy yet? Ask me. We’ll start with your budget, your timing and what’s possible right now.';
    if (ps[1]) ps[1].textContent = 'Start with an online estimate, not an appraisal. Listing expired or didn’t sell? Let’s talk about what to change.';
    /* buyers: talking to him is the main step, searching is the second one. On phones it opens a text. */
    var buy = $('#srb-start article a.srf-btn'), askB = $('#srb-start article a.srf-txt');
    if (buy && askB) { buy.className = 'srf-txt'; askB.className = 'srf-btn'; askB.parentNode.insertBefore(askB, buy); }
    if (innerWidth < 768) [].forEach.call(d.querySelectorAll('#srb-start article a[href^="mailto:"]'), function (a, i) {
      a.href = 'sms:+19789948669?&body=' + encodeURIComponent(i ? 'Hi Sebastian, I have a question about selling my home.' : 'Hi Sebastian, I have a question about buying a home.'); });
    function note() { var n = $('.srb-note'); if (n) n.textContent = n.textContent.replace('Buy, sell and signup photos', 'Buy and sell photos'); }
    note(); setTimeout(note, 1500); addEventListener('load', note);
    if (about && rev) {
      rev.parentNode.insertBefore(about, rev.nextSibling);
      var h = about.querySelector('h1'), pic = h && getComputedStyle(h, '::after').backgroundImage;
      if (h && /url\(/.test(pic)) {
        var col = h.parentNode, face = el('lw-face'), bio = el('lw-bio');
        face.style.backgroundImage = pic; face.setAttribute('role', 'img'); face.setAttribute('aria-label', 'Sebastian Rivera');
        while (col.firstChild) bio.appendChild(col.firstChild);
        col.appendChild(face); col.appendChild(bio); col.classList.add('lw-about');
      }
    }
    if (posts && news) {
      news.parentNode.insertBefore(posts, news);
/* newest two at most, and nothing older than four months next to a fresh one */
      var shown = 0;
      [].forEach.call(posts.querySelectorAll('.container > .row > .col-lg-6'), function (p, i) {
        var m = /([A-Z][a-z]+ \d{1,2},? \d{4})/.exec((p.querySelector('.post-meta') || p).textContent), age = m ? (Date.now() - Date.parse(m[1])) / 864e5 : 0;
        if (i > 1 || (i === 1 && age > 120)) p.style.setProperty('display', 'none', 'important'); else shown++;
      });
      if (shown === 1) { posts.classList.add('lw-one'); var ph = posts.querySelector('h1'); if (ph) ph.textContent = 'From the blog'; }
      /* previews end on a full sentence */
      setTimeout(function () { [].forEach.call(posts.querySelectorAll('.post-content'), function (p) {
        if (p.querySelector('a,img')) return; var t = p.textContent.trim(), m = t.match(/^[\s\S]*[a-z%][.!?](?=\s|$)/); if (m && m[0].length > 60) p.textContent = m[0]; }); }, 1200);
    }
    [].forEach.call(d.querySelectorAll('.cover input'), function (i) { if (/^City, Area/.test(i.placeholder)) i.placeholder = 'Town, ZIP or MLS #'; });
    /* phones: the chat bubble steps aside while someone reads the reviews and About */
    if (innerWidth < 768 && rev) {
      var seen = [], co = new IntersectionObserver(function (es) { es.forEach(function (e) { seen = seen.filter(function (x) { return x !== e.target; }); if (e.isIntersecting) seen.push(e.target); }); b.classList.toggle('lw-nochat', seen.length > 0); }, { rootMargin: '-60% 0px 0px 0px' });
      co.observe(rev); if (about) co.observe(about);
    }

    /* sticky needs ancestors that don't hide overflow */
    if (wide) for (var up = $('#srb-start').parentElement; up && up !== b; up = up.parentElement) {
      var o = getComputedStyle(up);
      if (/hidden|auto|scroll/.test(o.overflowX + o.overflowY)) { up.style.setProperty('overflow', 'visible', 'important'); up.style.setProperty('overflow', 'clip visible', 'important'); }
    }

    /* 1. the first review, one word at a time */
    var q1 = $('#srb-rev .srb-q:not(.srb-q2) figure'), words = [], quote;
    if (q1) {
      quote = q1.parentNode; quote.classList.add('lw-quote');
      var bq = q1.querySelector('blockquote'), txt = bq.textContent.trim().split(/\s+/); bq.textContent = '';
      txt.forEach(function (w, i) { var s = el('lw-w', 'span'); s.textContent = w; bq.appendChild(s); if (i < txt.length - 1) bq.appendChild(d.createTextNode(' ')); words.push(s); });
    }

    /* 2. towns travel sideways */
    var towns = $('.kv-featured-areas-widget'), lane = towns && towns.querySelector('.kv-featured-areas-widget-inner'), pin, travel = 0;
    if (lane) {
      /* last tile: any other town, opens the search page */
      var go = $('#srb-start article a[href*="index.php"]') || $('#srb-start article a[href^="http"]') || $('#srb-start article a.srf-txt');
      if (go && !lane.querySelector('.lw-else')) {
        var more = d.createElement('a'); more.className = 'kv-featured-area lw-else'; more.href = go.href;
        more.innerHTML = '<span class="lw-else-t">Looking somewhere else?</span><span class="lw-else-s">Search all towns</span>'; lane.appendChild(more);
      }
      towns.classList.add('lw-towns'); pin = el('lw-pin');
      while (towns.firstChild) pin.appendChild(towns.firstChild); towns.appendChild(pin);
      if (wide) lane.addEventListener('focusin', function (e) {
        var t = e.target.closest('a'); if (!t || !t.matches(':focus-visible') || !travel) return;
        pin.scrollLeft = 0; scrollTo(0, towns.getBoundingClientRect().top + scrollY + Math.min(travel, Math.max(0, t.offsetLeft - 80)));
      });
    }

    /* 3. the close: the house from the film, dark, coming on one light at a time */
    var foot = $('#footer'), close, lamps = [], sky, say;
    if (foot) {
      close = el('lw-close', 'section'); close.setAttribute('aria-label', 'Contact Sebastian');
      var small = innerWidth < 768, sfx = small ? '_m.jpg' : '.jpg';
      /* x, y, radius as fractions of the full picture */
      var Z = [[.75, .86, .17], [.8, .54, .1], [.22, .55, .085], [.36, .54, .07], [.57, .46, .18]];
      var box = '<div class="lw-stage"><div class="lw-frame"><img class="lw-night" alt="Digital rendering of a modern home at night, its lights coming on" src="' + base + 'night' + sfx + '" loading="lazy" decoding="async">';
      Z.forEach(function (z, i) {
        var x = small ? (z[0] * 1920 - 430) / 960 : z[0], r = small ? z[2] * 2 : z[2];
        var m = 'radial-gradient(circle ' + (small ? 'calc(var(--fw)*' + r.toFixed(3) + ')' : 'calc(var(--fw)*' + r + ')') + ' at ' + (x * 100).toFixed(1) + '% ' + z[1] * 100 + '%,#000 45%,transparent 100%)';
        box += '<img class="lw-lamp" alt="" style="--i:' + i + ';-webkit-mask-image:' + m + ';mask-image:' + m + '" src="' + base + 'lit' + sfx + '" loading="lazy" decoding="async">';
      });
      box += '<img class="lw-lamp lw-all" alt="" style="--i:5" src="' + base + 'lit' + sfx + '" loading="lazy" decoding="async"></div><div class="lw-scrim"></div>' +
        '<div class="lw-say"><h2>When you’re ready, I’ll get the door</h2><p>Buying, selling, or just have a question. You’ll get me, not a call center.</p><a class="srf-btn" href="tel:+19789948669">Call (978) 994-8669</a></div>' +
        '<p class="lw-fine">Sebastian Rivera, The Coa Group at eXp Realty. House is a digital rendering.</p></div>';
      close.innerHTML = box; foot.parentNode.insertBefore(close, foot);
      lamps = [].slice.call(close.querySelectorAll('.lw-lamp')); say = close.querySelector('.lw-say');
    }

    /* one-time entrances, all sizes */
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('lw-in'); io.unobserve(e.target); } }); }, { threshold: .18 });
    [].forEach.call(d.querySelectorAll('#srb-start article, .lw-face, .lw-bio, .lw-quote figure:nth-child(2), .srb-q2 figure'), function (e) { e.classList.add('lw-up'); io.observe(e); });
    if (!wide && close) { var io2 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { close.classList.add('lw-lit'); io2.disconnect(); } }, { threshold: .4 }); io2.observe(close); }
    if (!wide) return;

    function measure() { travel = lane ? Math.max(0, lane.scrollWidth - pin.clientWidth) : 0; if (towns) towns.style.setProperty('height', innerHeight + travel + 'px', 'important'); }
    function prog(e, vh) { var r = e.getBoundingClientRect(); return Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh))); }
    var ease = function (t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, queued = false, lit = -1;
    function frame() {
      queued = false; var vh = innerHeight;
      if (quote) {
        var r = quote.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) { var n = Math.round(Math.max(0, Math.min(1, (vh * .82 - r.top) / (vh * .5))) * words.length); if (n !== lit) { lit = n; words.forEach(function (w, i) { w.classList.toggle('on', i < n); }); } }
      }
      if (towns) { var tr = towns.getBoundingClientRect(); if (tr.top < vh && tr.bottom > 0) lane.style.transform = 'translate3d(' + -Math.min(travel, Math.max(0, -tr.top)).toFixed(1) + 'px,0,0)'; }
      if (close) {
        var c = close.getBoundingClientRect();
        if (c.top < vh && c.bottom > 0) {
          var p = prog(close, vh);
          lamps.forEach(function (l, i) { l.style.opacity = i < 5 ? ease((p - .08 - i * .105) / .09).toFixed(3) : ease((p - .62) / .16).toFixed(3); });
          say.classList.toggle('on', p > .6);
        }
      }
    }
    function ask() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
    measure(); frame(); addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', function () { measure(); ask(); }); addEventListener('load', function () { measure(); ask(); });
    if (d.fonts) d.fonts.ready.then(function () { measure(); ask(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
