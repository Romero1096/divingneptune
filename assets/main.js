(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var b = document.getElementById('menubtn'), m = document.getElementById('mnav');
  if (b) b.addEventListener('click', function () { var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  var h = document.querySelector('.site-header');
  function onScroll() {
    if (h) h.classList.toggle('scrolled', scrollY > 40);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (reduce) return;
  document.documentElement.classList.add('anim');

  // Letter-by-letter headline
  document.querySelectorAll('[data-split]').forEach(function (el) {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (word) {
            if (!word) return;
            if (/^\s+$/.test(word)) { f.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.style.display = 'inline-block'; w.style.whiteSpace = 'nowrap';
            word.split('').forEach(function (c) {
              var sp = document.createElement('span'); sp.className = 'ch'; sp.style.setProperty('--i', i++);
              sp.setAttribute('aria-hidden', 'true'); sp.textContent = c; w.appendChild(sp);
            });
            f.appendChild(w);
          });
          n.parentNode.replaceChild(f, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    })(el);
  });

  // Scroll reveal with light stagger
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(function (el, i) { el.style.setProperty('--rd', (i % 3) * 0.08 + 's'); io.observe(el); });

  // Count up
  var co = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      var end = +e.target.dataset.count, t0 = performance.now(), d = 1400;
      (function tick(t) {
        var k = Math.min(1, (t - t0) / d), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        e.target.textContent = v; if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = '0'; co.observe(el); });

  // Bubbles
  var bb = document.querySelector('.bubbles');
  if (bb) {
    for (var i = 0; i < 16; i++) {
      var s2 = document.createElement('span'), z = 6 + Math.random() * 18;
      s2.className = 'bubble';
      s2.style.cssText = 'left:' + (Math.random() * 100) + '%;width:' + z + 'px;height:' + z + 'px;animation-duration:' + (9 + Math.random() * 10) + 's;animation-delay:' + (Math.random() * 12) + 's;--dx:' + ((Math.random() * 80) - 40) + 'px';
      bb.appendChild(s2);
    }
  }
})();
// Close mobile menu after choosing a link
(function(){var m=document.getElementById('mnav'),b=document.getElementById('menubtn');if(!m)return;
m.addEventListener('click',function(e){if(e.target.closest('a')){m.classList.remove('open');b&&b.setAttribute('aria-expanded','false')}})})();
// The site has no mail server: the quote form opens a ready-made text message.
(function(){var f=document.querySelector('.quote-form');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();
var lines=['Quote request'];
[['Name','name'],['Phone','phone'],['Email','email'],['Location','location'],['Service','service'],['Details','message']].forEach(function(p){
var v=f.elements[p[1]].value.trim();if(v)lines.push(p[0]+': '+v)});
var s=document.getElementById('sent');if(s)s.hidden=false;
location.href='sms:+18179435456?&body='+encodeURIComponent(lines.join('\n'));});})();
