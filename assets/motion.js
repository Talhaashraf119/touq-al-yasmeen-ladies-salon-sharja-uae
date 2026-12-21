// Phase 3: Premium motion (intro, split headline, magnetic buttons, spotlight, progress, parallax, counters, steps line)
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---- Intro: hide on load (max 2.2s, never block the page) ----
  var done = false;
  function ready() { if (done) return; done = true; doc.classList.remove('is-loading'); startHero(); }
  if (document.readyState === 'complete') setTimeout(ready, 250);
  else window.addEventListener('load', function () { setTimeout(ready, 250); });
  setTimeout(ready, 2200);

  // ---- Split headline into words ----
  document.querySelectorAll('.split-words').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function (w, i) {
      var o = document.createElement('span'); o.className = 'w';
      var n = document.createElement('span'); n.textContent = w; n.style.setProperty('--i', i);
      o.appendChild(n); el.appendChild(o);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  });
  function startHero() {
    document.querySelectorAll('.split-words').forEach(function (el) { el.classList.add('is-in'); });
  }
  if (reduce) startHero();

  // ---- Scroll: progress, header hide/show, parallax, steps line ----
  var bar = document.querySelector('.progress-bar');
  var header = document.querySelector('.header');
  var mobileCta = document.querySelector('.mobile-cta');
  var par = [].slice.call(document.querySelectorAll('.parallax'));
  var steps = [].slice.call(document.querySelectorAll('.steps'));
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY, max = doc.scrollHeight - window.innerHeight;
    if (bar) bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (header && !document.body.classList.contains('nav-open')) header.classList.toggle('is-hidden', y > 400 && y > lastY + 4);
    if (header && y < lastY - 4) header.classList.remove('is-hidden');
    if (mobileCta) mobileCta.classList.toggle('is-on', y > window.innerHeight * 0.6);
    if (!reduce) {
      par.forEach(function (el) {
        var r = el.getBoundingClientRect(), sp = parseFloat(el.dataset.speed || '0.08');
        el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - window.innerHeight / 2) * -sp).toFixed(1) + 'px,0) scale(1.06)';
      });
    }
    steps.forEach(function (s) {
      var r = s.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / (r.height || 1)));
      s.style.setProperty('--line', p.toFixed(3));
    });
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // ---- Counters (stats) ----
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && !reduce) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var raw = e.target.dataset.count, m = raw.match(/^([^\d]*)([\d.,]+)(.*)$/);
        if (!m) return;
        var end = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, t0 = performance.now();
        (function step(t) {
          var k = Math.min(1, (t - t0) / 1600), v = end * (1 - Math.pow(1 - k, 3));
          e.target.textContent = m[1] + v.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3];
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  if (!fine || reduce) return;

  // ---- Cursor glow ----
  var glow = document.querySelector('.cursor-glow');
  window.addEventListener('pointermove', function (e) {
    document.body.classList.add('has-pointer');
    if (glow) { glow.style.setProperty('--cx', e.clientX + 'px'); glow.style.setProperty('--cy', e.clientY + 'px'); }
  }, { passive: true });

  // ---- Magnetic buttons ----
  document.querySelectorAll('.magnetic').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px)';
    });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });

  // ---- Card spotlight ----
  document.querySelectorAll('.spotlight').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
