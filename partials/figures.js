// A drawing starts moving under the pointer: the still is 4 KB, the moving figure is fetched only
// when somebody points at it (or tabs to it). Not on touch, not for a reader who asked for less motion.
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  var over = null;
  function still() {
    if (over) over.src = over.dataset.still;
    over = null;
  }
  function move(e) {
    var a = e.target.closest && e.target.closest('a');
    var img = a && a.querySelector('img[src*="/exercises/t/"], img[data-still]');
    if (!img) return still();
    if (img === over) return;
    still();
    over = img;
    img.dataset.still = img.dataset.still || img.src;
    var svg = img.dataset.still.replace('/exercises/t/', '/exercises/').replace('.webp', '.svg');
    var ready = new Image();
    ready.onload = function () { if (over === img) img.src = svg; };
    ready.src = svg;
  }
  document.addEventListener('pointerover', move);
  document.addEventListener('focusin', move);
})();
