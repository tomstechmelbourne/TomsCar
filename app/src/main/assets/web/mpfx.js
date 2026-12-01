(function() {
  "use strict";
  let t0 = 0, last = 0, drops = null, rings = [];
  const col = (c, a) => {
    c = String(c || "#FFFFFF").trim();
    let r = 255, g = 255, b = 255;
    if (c[0] === "#" && c.length >= 7) {
      const n = parseInt(c.slice(1, 7), 16);
      r = n >> 16;
      g = n >> 8 & 255;
      b = n & 255;
    } else {
      const m = c.match(/[\d.]+/g);
      if (m && m.length >= 3) {
        r = +m[0];
        g = +m[1];
        b = +m[2];
      }
    }
    return "rgba(" + r + "," + g + "," + b + "," + a + ")";
  };
  function frame(now) {
    requestAnimationFrame(frame);
    const cv = document.getElementById("mpfx");
    if (!cv || !cv.offsetParent) return;
    const bar = document.getElementById("tcbar");
    const calm = bar && bar.classList.contains("calm") || document.body.classList.contains("fx-lite");
    const play = cv.getAttribute("data-play") === "1";
    const step = calm ? 1e3 / 12 : 1e3 / 24;
    if (now - last < step && play) return;
    if (!play && last && now - last < 1e3) return;
    last = now;
    const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = Math.max(40, Math.round(r.width * dpr)), h = Math.max(20, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
      drops = null;
    }
    const g = cv.getContext("2d");
    g.clearRect(0, 0, w, h);
    if (play) t0 += (calm ? 0.5 : 1) * step / 1e3;
    const k = cv.getAttribute("data-k"), c1 = cv.getAttribute("data-c1"), c2 = cv.getAttribute("data-c2");
    const cov = bar && bar.querySelector(".jbcov"), br = bar ? bar.getBoundingClientRect() : r, cr = cov ? cov.getBoundingClientRect() : null;
    const cx = cr ? (cr.left + cr.width / 2 - r.left) * dpr : h / 2, cy = cr ? (cr.top + cr.height / 2 - r.top) * dpr : h / 2, cR = cr ? cr.width / 2 * dpr : h * 0.35;
    if (k === "layers") {
      [[0.3, 1, c1, 0.3], [0.22, 1.6, c2, 0.38], [0.16, 2.3, c1, 0.5]].forEach(([amp, sp, c, a], i) => {
        const base = h * (0.62 + i * 0.1), A = h * amp * 0.5;
        const gr = g.createLinearGradient(0, base - A, 0, h);
        gr.addColorStop(0, col(c, a));
        gr.addColorStop(1, col(c, 0.04));
        g.beginPath();
        g.moveTo(0, h);
        for (let x = 0; x <= w; x += 8) g.lineTo(x, base - A * Math.sin(x / w * Math.PI * (2 + i) + t0 * sp + i));
        g.lineTo(w, h);
        g.closePath();
        g.fillStyle = gr;
        g.fill();
        g.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y = base - A * Math.sin(x / w * Math.PI * (2 + i) + t0 * sp + i);
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.strokeStyle = col("#FFFFFF", 0.25 + i * 0.1);
        g.lineWidth = dpr;
        g.stroke();
      });
    } else if (k === "ripple") {
      if (play && (!rings.length || t0 - rings[rings.length - 1] > 0.7)) rings.push(t0);
      rings = rings.filter((s) => t0 - s < 3.2);
      (rings.length ? rings : [t0 - 1]).forEach((s) => {
        const p = (t0 - s) / 3.2, rr = cR + p * w * 0.55;
        g.beginPath();
        g.arc(cx, cy, rr, 0, Math.PI * 2);
        g.strokeStyle = col(p < 0.5 ? c2 : c1, 0.55 * (1 - p));
        g.lineWidth = 2.2 * dpr;
        g.stroke();
      });
    } else if (k === "radial") {
      const n = 36;
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2, v = 0.35 + 0.65 * Math.abs(Math.sin(t0 * 2.1 + i * 0.9) * Math.cos(t0 * 1.3 + i * 0.37)), len = (play ? v : 0.25) * cR * 0.55 + 2 * dpr;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * (cR + 3 * dpr), cy + Math.sin(a) * (cR + 3 * dpr));
        g.lineTo(cx + Math.cos(a) * (cR + 3 * dpr + len), cy + Math.sin(a) * (cR + 3 * dpr + len));
        g.strokeStyle = col(i % 2 ? c1 : c2, 0.85);
        g.lineWidth = 2.4 * dpr;
        g.lineCap = "round";
        g.stroke();
      }
      const gr = g.createLinearGradient(0, h, 0, h * 0.55);
      gr.addColorStop(0, col(c1, 0.25));
      gr.addColorStop(1, col(c1, 0));
      g.fillStyle = gr;
      g.fillRect(0, h * 0.55, w, h * 0.45);
    } else if (k === "rain") {
      const N = calm ? 26 : 46;
      if (!drops) {
        drops = [];
        for (let i = 0; i < N; i++) drops.push({ x: Math.random() * w, y: Math.random() * h, v: 0.5 + Math.random() * 0.8, l: 4 + Math.random() * 7 });
      }
      drops.forEach((d, i) => {
        if (play) {
          d.y += d.v * h * step / 1e3 * 1.4;
          d.x -= d.v * 2 * dpr * step / 40;
        }
        if (d.y > h + d.l * dpr) {
          d.y = -d.l * dpr;
          d.x = Math.random() * w;
        }
        if (d.x < 0) d.x += w;
        g.beginPath();
        g.moveTo(d.x, d.y);
        g.lineTo(d.x + 1.5 * dpr, d.y - d.l * dpr);
        g.strokeStyle = col(i % 3 ? c2 : c1, 0.55);
        g.lineWidth = 1.3 * dpr;
        g.stroke();
        if (d.y > h - 4 * dpr && play) {
          g.beginPath();
          g.arc(d.x, h - 2 * dpr, 2.5 * dpr, Math.PI, 0);
          g.strokeStyle = col(c1, 0.35);
          g.stroke();
        }
      });
    }
  }
  requestAnimationFrame(frame);
})();
