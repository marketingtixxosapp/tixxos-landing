/* TIXxOS "Liquid X" motion layer (v1 · 2026-12-14). Decorative only: every effect is optional,
   respects prefers-reduced-motion, and never changes page logic, content or navigation. */
(function(){
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var me = document.currentScript && document.currentScript.src || '';
  var BASE = me ? me.replace(/[^\/]*$/, '') : 'assets/brand/';
  function img(n){ return BASE + '3d/obj-' + n + '.webp'; }
  function q(s, r){ return (r || document).querySelector(s); }
  function qa(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* 1 · loader: soft orb while the page settles (max ~0.9 s, skipped on reduced motion) */
  if (!RM && !sessionStorage.getItem('tx_seen')) {
    var L = document.createElement('div'); L.className = 'tx-load'; L.setAttribute('aria-hidden', 'true'); L.innerHTML = '<i></i>';
    document.documentElement.appendChild(L);
    var kill = function(){ L.classList.add('done'); setTimeout(function(){ L.remove(); }, 600); };
    window.addEventListener('load', function(){ setTimeout(kill, 250); });
    setTimeout(kill, 1600);
    try { sessionStorage.setItem('tx_seen', '1'); } catch(e) {}
  }

  function ready(fn){ document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }
  ready(function(){
    /* 2 · sculptural objects around the hero phone (index only) */
    var stage = q('.hero .stage');
    if (stage) {
      /* v2 calm pass: one quiet object only (no X objects) */
      [['ticket', 'b', 'width:180px;right:-100px;bottom:-24px', 0.06]].forEach(function(o){
        var d = document.createElement('div'); d.className = 'tx-obj ' + o[1]; d.style.cssText = o[2]; d.setAttribute('aria-hidden', 'true');
        d.dataset.depth = o[3]; d.innerHTML = '<img alt="" src="' + img(o[0]) + '" loading="eager" decoding="async">';
        stage.appendChild(d);
      });
    }
    /* 3 · decorative object above selected section heads */
    var ICONS = {events:'pin', zones:'ticket', payments:'card', live:'live', door:'wristband', reservations:'calendar'};
    Object.keys(ICONS).forEach(function(id){
      var h = q('#' + id + ' .head'); if (!h || q('.tx-ico', h)) return;
      var i = document.createElement('span'); i.className = 'tx-ico'; i.setAttribute('aria-hidden', 'true');
      i.style.backgroundImage = 'url(' + img(ICONS[id]) + ')'; h.insertBefore(i, h.firstChild);
    });
    /* 4 · reveal on scroll */
    if (!RM && 'IntersectionObserver' in window) {
      var els = qa('.sec .head, .zr .head, .ec-wrap, .lcard, .vmap, .zpanel, .faq, .final, .socials');
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin: '0px 0px -8% 0px'});
      els.forEach(function(el){ el.classList.add('tx-rv'); io.observe(el); });
    }
    /* 5 · depth parallax for objects (scroll + pointer), rAF-throttled */
    var objs = qa('.tx-obj'); if (RM || !objs.length) return;
    var px = 0, py = 0, tick = false;
    function draw(){ tick = false; var sy = window.scrollY;
      objs.forEach(function(o){ var k = parseFloat(o.dataset.depth) || 0;
        o.style.transform = 'translate3d(' + (px * k * 60).toFixed(1) + 'px,' + (sy * k + py * k * 40).toFixed(1) + 'px,0) rotate(' + (sy * k * 0.05).toFixed(2) + 'deg)'; }); }
    function req(){ if (!tick) { tick = true; requestAnimationFrame(draw); } }
    window.addEventListener('scroll', req, {passive: true});
    window.addEventListener('pointermove', function(e){ px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; req(); }, {passive: true});
    draw();
  });
})();
