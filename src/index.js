// Videos load and play only while they are near the screen.
// Visitors who ask for reduced motion see the poster image instead.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var videos = document.querySelectorAll('video[data-src]');
  function start(v) {
    if (!v.getAttribute('src')) v.src = v.getAttribute('data-src');
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(videos, start);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) start(e.target); else e.target.pause();
    });
  }, { rootMargin: '200px' });
  Array.prototype.forEach.call(videos, function (v) { io.observe(v); });
})();
