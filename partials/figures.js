// The 3D figures. A page is pictures until one is worth moving: the figure at the top when it comes near
// the screen, a small one when somebody points at it or tabs to it. Only then is the viewer fetched
// (go-img/exercises/3d/figure.js, 47 KB; it comes from the app, see README). Not on a metered connection.
(function () {
  var asked = false;
  function load(img) {
    if (asked || !img) return;
    asked = true;
    var s = document.createElement('script');
    s.src = img.src.replace(/exercises\/.*$/, 'exercises/3d/figure.js?v=ebb036bf');
    document.head.append(s);
  }
  var big = document.querySelector('[data-figure]');
  var saves = navigator.connection && navigator.connection.saveData;
  if (big && !saves && window.IntersectionObserver) {
    var watch = new IntersectionObserver(function (seen) {
      if (!seen.some(function (e) { return e.isIntersecting; })) return;
      watch.disconnect();
      load(big.querySelector('img'));
    }, { rootMargin: '200px' });
    // after the page itself: the picture is already there to look at
    if (document.readyState === 'complete') watch.observe(big);
    else addEventListener('load', function () { watch.observe(big); });
  }
  if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  function point(e) {
    var a = e.target.closest && e.target.closest('a');
    load(a && a.querySelector('img[data-move]'));
  }
  document.addEventListener('pointerover', point);
  document.addEventListener('focusin', point);
})();
