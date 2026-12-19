/* Fits the title to the width of the column. The stylesheet already sizes it closely
   (see h1 in style.css); this makes the fit exact for whatever font is on screen, and
   keeps it exact when the window is resized. Without JavaScript the stylesheet's size stands. */
(function () {
  var h = document.querySelector('h1');
  if (!h) return;
  var parts = h.querySelectorAll('span');
  if (!parts.length) return;
  function fit() {
    var left = Infinity, right = -Infinity;
    for (var i = 0; i < parts.length; i++) {
      var r = parts[i].getBoundingClientRect();
      if (r.left < left) left = r.left;
      if (r.right > right) right = r.right;
    }
    var text = right - left, room = h.clientWidth;
    if (!(text > 0) || !(room > 0)) return;
    var size = parseFloat(getComputedStyle(h).fontSize);
    h.style.fontSize = (size * room / text * 0.998).toFixed(2) + 'px';
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  addEventListener('load', fit);
  addEventListener('resize', fit);
})();
