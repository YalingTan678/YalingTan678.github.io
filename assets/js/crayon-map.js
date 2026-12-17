/* Research map, colored in by hand. Each circle is one long crayon scribble plus a loose
   outline, after the rainbow crayon strokes in the homepage illustration. The scribbles draw
   themselves when the map scrolls into view and then keep a slight hand-drawn tremble.
   The SVG on top keeps all labels, links and clicks; the page calls map.set(circles). */
window.CrayonMap = function (canvas, svg, VW, VH) {
  "use strict";
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2), PAD = 40;
  var ctx = canvas.getContext("2d"), k = 1, grain = null;
  var marks = {}, hot = null, running = false, raf = 0, last = 0, clock = 0, shown = -1;

  // Repeatable noise, so a stroke only changes when its seed does.
  function rnd(n) { var v = Math.sin(n * 127.1) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; }

  function size() {
    var w = canvas.getBoundingClientRect().width;
    if (!w) return;
    k = w * DPR / (VW + PAD * 2);
    canvas.width = Math.round((VW + PAD * 2) * k); canvas.height = Math.round((VH + PAD * 2) * k);
    // Paper showing through the wax: small specks rubbed out of the color.
    var g = document.createElement("canvas"); g.width = g.height = 128;
    var gc = g.getContext("2d");
    for (var i = 0; i < 2600; i++) {
      gc.fillStyle = "rgba(0,0,0," + (0.12 + 0.26 * Math.abs(rnd(i + 0.3))).toFixed(2) + ")";
      gc.fillRect(64 + 64 * rnd(i), 64 + 64 * rnd(i + 5000), 1.6, 1.1);
    }
    grain = ctx.createPattern(g, "repeat");
  }

  // The stroke changes crayon on its way across: three neighboring rainbow colors per circle.
  function blend(m) {
    var g = ctx.createLinearGradient(0, -m.r, 0, m.r);
    m.c.forEach(function (c, i) { g.addColorStop(0.12 + 0.38 * i, c); });
    return g;
  }

  // Back and forth across the circle, as a hand colors it in.
  function scribble(m, angle, gap, width, alpha, seed, part) {
    var r = m.r, n = Math.floor(2 * r / gap), end = n * part;
    ctx.save();
    ctx.translate(m.x, m.y); ctx.rotate(angle);
    ctx.beginPath();
    for (var i = 1; i < end; i++) {
      var u = -r + i * gap, half = Math.sqrt(Math.max(0, r * r - u * u)), side = i % 2 ? 1 : -1;
      var x = side * (half + 7 * rnd(seed + i)), y = u + 3 * rnd(seed + i + 400);
      if (i === 1) ctx.moveTo(x, y);
      else ctx.quadraticCurveTo(10 * rnd(seed + i + 900), u - gap / 2 + 7 * rnd(i + angle * 50), x, y);
    }
    ctx.lineWidth = width; ctx.globalAlpha = alpha * m.w; ctx.strokeStyle = blend(m);
    ctx.stroke();
    ctx.restore();
  }

  // A loose outline that overshoots its own start, as a quick circle does.
  function outline(m, seed, part) {
    ctx.beginPath();
    for (var a = 0; a <= 6.9 * part; a += 0.07) {
      var r = m.r + 4 + 4 * Math.sin(a * 2 + seed) + a * 0.8;
      ctx.lineTo(m.x + r * Math.cos(a - 2), m.y + r * Math.sin(a - 2));
    }
    ctx.lineWidth = 4; ctx.globalAlpha = 0.9 * m.w; ctx.strokeStyle = m.c[1];
    ctx.stroke();
  }

  function paint() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(k, 0, 0, k, PAD * k, PAD * k);
    ctx.lineCap = ctx.lineJoin = "round";
    Object.keys(marks).forEach(function (id, i) {
      var m = marks[id], tremble = still ? 0 : Math.floor(clock * 5 + i / 3) % 3, seed = i * 70 + tremble * 0.0006;
      var p = Math.max(0, Math.min(1, m.p)), tilt = [-0.7, 0.75, 0.1][i % 3];
      ctx.globalCompositeOperation = "source-over";   // where circles meet, one crayon sits on the other
      outline(m, i * 2 + tremble * 0.25, Math.min(1, p * 2));
      scribble(m, tilt, 12, 12.5, 0.8, seed, Math.max(0, Math.min(1, p * 1.6 - 0.2)));
      ctx.globalCompositeOperation = "multiply";      // going over the same spot twice deepens it
      scribble(m, tilt + 0.5, 19, 9, hot === id ? 0.75 : 0.42, seed + 33, Math.max(0, p * 2 - 1));
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "destination-out"; ctx.globalAlpha = 1; ctx.fillStyle = grain;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function step(now) {
    var dt = Math.min(0.05, (now - last) / 1000), busy = false; last = now;
    if (!svg.classList.contains("rmap-wait")) {
      clock += dt;
      var go = 1 - Math.exp(-dt * 6);
      Object.keys(marks).forEach(function (id) {
        var m = marks[id];
        ["x", "y", "r", "w"].forEach(function (q) {
          if (Math.abs(m.to[q] - m[q]) > 0.01) { m[q] += (m.to[q] - m[q]) * go; busy = true; }
        });
        if (m.p < 1) { m.p += dt / 1.5; busy = true; }
        if (!m.to.w && m.w < 0.03) delete marks[id];
      });
    }
    // At rest, redraw only when the tremble changes.
    var beat = Math.floor(clock * 15);
    if (busy || beat !== shown) { shown = beat; paint(); }
    if (running) raf = requestAnimationFrame(step);
  }

  size();
  var timer;
  window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(function () { size(); paint(); }, 150); });
  if (!still) new IntersectionObserver(function (e) {
    var seen = e[e.length - 1].isIntersecting;
    if (seen && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(step); }
    if (!seen) { running = false; cancelAnimationFrame(raf); }
  }).observe(canvas);

  return {
    // circles: { id: {x, y, r, c: [three colors], w: strength 0 to 1} }
    set: function (next) {
      hot = null;
      Object.keys(marks).forEach(function (id) {
        var m = marks[id];
        if (!next[id]) { if (still) delete marks[id]; else m.to = { x: m.x, y: m.y, r: m.r, w: 0 }; }
      });
      Object.keys(next).forEach(function (id, i) {
        var n = next[id], m = marks[id] || (marks[id] = { x: n.x, y: n.y, r: n.r, w: n.w, p: -0.25 * i });
        m.c = n.c; m.to = n;
        if (still) { m.x = n.x; m.y = n.y; m.r = n.r; m.w = n.w; m.p = 1; }
      });
      if (still) paint();
    },
    hover: function (id) { hot = id; if (still) paint(); }
  };
};
