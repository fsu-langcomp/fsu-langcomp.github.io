/* The waves: three bundles of lines behind the masthead, as on the pages of the talk
   "What Is Left to Write?" (same construction, colours set in style.css for light mode).
   Periodic over 1920 units, drawn twice as wide, drifted by a composited transform; each bundle
   drifts at its own pace (the classes in drift: are timed in style.css).
   Decorative only: aria-hidden, and still when the visitor prefers reduced motion. */
(function () {
  var SVGNS = 'http://www.w3.org/2000/svg';
  var host = document.createElement('div');
  host.className = 'waves';
  host.setAttribute('aria-hidden', 'true');
  var bundles = [
    { cls: 'ba', cy: 650, amp: 185, k1: 1, k2: 3, b: 30, n: 16, dphi: 0.095, ph0: 0.4, drift: 'fast', op0: 0.16, op1: 0.62 },
    { cls: 'bb', cy: 420, amp: 225, k1: 1, k2: 2, b: 44, n: 14, dphi: 0.085, ph0: 2.2, drift: 'slow rev', op0: 0.14, op1: 0.5 },
    { cls: 'bc', cy: 790, amp: 130, k1: 2, k2: 3, b: 22, n: 12, dphi: 0.12, ph0: 4.1, drift: 'slower', op0: 0.12, op1: 0.46 }
  ];
  bundles.forEach(function (B) {
    var drift = document.createElement('div');
    drift.className = ('drift ' + B.drift).trim();
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 3840 1080');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('class', B.cls);
    for (var i = 0; i < B.n; i++) {
      var phi = B.ph0 + i * B.dphi, A = B.amp * (1 - i * 0.02), off = (i - B.n / 2) * 3.2, d = '';
      for (var x = 0; x <= 3840; x += 16) {
        var t = 2 * Math.PI * x / 1920;
        var yv = B.cy + off + A * Math.sin(B.k1 * t + phi) + B.b * Math.sin(B.k2 * t + phi * 1.7);
        d += (x ? 'L' : 'M') + x + ' ' + yv.toFixed(1);
      }
      var p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('stroke-opacity', (B.op0 + (B.op1 - B.op0) * Math.sin(Math.PI * (i + 0.5) / B.n)).toFixed(2));
      svg.appendChild(p);
    }
    drift.appendChild(svg);
    host.appendChild(drift);
  });
  // Inside the masthead, so that the band sits behind the header only, not behind the menu.
  var band = document.querySelector('.masthead') || document.body;
  band.insertBefore(host, band.firstChild);
})();
