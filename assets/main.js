// Interactions: header, mobile menu, scroll reveal, 3D tilt cards, icons
(function () {
  var doc = document.documentElement, body = document.body;
  if (document.querySelector('.hero--video, .hero--image')) body.classList.add('has-media-hero');

  // Icons
  function icons() { if (window.lucide) window.lucide.createIcons(); }
  icons(); window.addEventListener('load', icons);

  // Header shadow on scroll
  var header = document.querySelector('.header');
  function onScroll() { header && header.classList.toggle('is-scrolled', window.scrollY > 30); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { body.classList.remove('nav-open'); toggle.setAttribute('aria-expanded', false); });
    });
  }

  // Scroll reveal
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('is-in'); }); }

  // 3D tilt (sirf mouse wale devices par)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        card.style.transitionDelay = '0ms';
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg) translateY(-6px)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  // Video autoplay fallback
  var v = document.querySelector('.hero video');
  if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
