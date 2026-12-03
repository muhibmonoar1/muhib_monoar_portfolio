/* Smoothness: pause every looping animation that is off screen.
   The project tiles run ~60 looping animations; only the ones you can see
   need to move. Uses a data attribute so React never overwrites it. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var root = document.getElementById('root');
  if (!root) return;
  var sel = '.card, .browser, .tc-marquee, .case-visual';
  var seen = new WeakSet();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.removeAttribute('data-off');
      else e.target.setAttribute('data-off', '');
    });
  }, { rootMargin: '120px 0px' });
  function scan() {
    root.querySelectorAll(sel).forEach(function (el) {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
  }
  var queued = 0;
  new MutationObserver(function () {
    if (!queued) queued = requestAnimationFrame(function () { queued = 0; scan(); });
  }).observe(root, { childList: true, subtree: true });
  scan();
})();
