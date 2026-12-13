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
  const VIVID = ["#FF3B6B", "#E040FB", "#7C4DFF", "#448AFF", "#18FFFF", "#FFAB40"];
  const PASTEL = ["#FFD1DC", "#B388FF", "#80D8FF", "#FFFFFF", "#FFE0B2", "#B9F6CA"];
  let lvS = new Array(16).fill(0.3);
  function levels(play, calm) {
    const B = window.__beat, fresh = B && !calm && Date.now() - B.at < 600;
    const out = new Array(16);
    for (let i = 0; i < 16; i++) {
      let v;
      if (fresh) {
        const f = i / 15 * 7, a = Math.floor(f), b = Math.min(7, a + 1);
        v = (B.lv[a] * (1 - (f - a)) + B.lv[b] * (f - a)) / 99;
      } else v = play ? 0.32 + 0.26 * Math.sin(t0 * (1.1 + i * 0.07) + i * 1.7) * Math.cos(t0 * 0.6 + i * 0.4) : 0.12;
      lvS[i] = lvS[i] + (Math.max(0, Math.min(1, v)) - lvS[i]) * (fresh ? 0.55 : 0.2);
      out[i] = lvS[i];
    }
    return out;
  }
  function jbWave(g, st, w, h0, dpr, play, calm) {
    const h = h0 * 0.56;
    g.save();
    g.translate(0, h0 - h);
    try {
      jbDraw(g, st, w, h, dpr, play, calm);
    } finally {
      g.restore();
    }
  }
  function jbDraw(g, st, w, h, dpr, play, calm) {
    const lv = levels(play, calm), n = lv.length, time = t0, pal = VIVID;
    const level = (fx, shift) => {
      let a = 0;
      for (let b = 0; b < 5; b++) {
        const c = (b * 0.21 + 0.08 + shift * 0.05 + time * 0.03 * (1 + shift % 3)) % 1.05;
        const d = (fx - c) / 0.11;
        a += lv[(b * 4 + shift * 3) % n] * Math.exp(-d * d);
      }
      return Math.min(1, a);
    };
    const hg = (cs, as) => {
      const gr = g.createLinearGradient(0, 0, w, 0);
      cs.forEach((c, i) => gr.addColorStop(i / Math.max(1, cs.length - 1), col(c, as[i] != null ? as[i] : 1)));
      return gr;
    };
    if (st === 70) {
      for (let li = 4; li >= 0; li--) {
        g.beginPath();
        g.moveTo(0, h);
        for (let k = 0; k <= 60; k++) {
          const fx = k / 60;
          g.lineTo(fx * w, h * 0.92 - h * 0.75 * level(fx, li) * (0.6 + 0.4 * Math.sin(fx * Math.PI)));
        }
        g.lineTo(w, h);
        g.closePath();
        g.fillStyle = hg([pal[li], pal[li + 1]], [0.55, 0.45]);
        g.fill();
      }
    } else if (st === 71) {
      for (let li = 0; li < 5; li++) for (let k = 0; k <= 44; k++) {
        const fx = k / 44, v = level(fx, li + 2), top = h * (0.15 + 0.25 * Math.sin(fx * 5 + time * 0.6 + li)), len = h * (0.25 + 0.55 * v);
        const gr = g.createLinearGradient(0, top, 0, top + len);
        gr.addColorStop(0, col(pal[li], 0));
        gr.addColorStop(0.5, col(pal[li], 0.35 + 0.3 * v));
        gr.addColorStop(1, col(pal[(li + 1) % 6], 0));
        g.strokeStyle = gr;
        g.lineWidth = w / 44 * 1.2;
        g.beginPath();
        g.moveTo(fx * w, top);
        g.lineTo(fx * w, top + len);
        g.stroke();
      }
    } else if (st === 72) {
      const mid = h / 2;
      g.lineCap = "round";
      for (let li = 0; li < 4; li++) {
        const br = hg([pal[li], pal[li + 1], pal[li + 2]], []);
        [-1, 1].forEach((sg) => {
          g.beginPath();
          for (let k = 0; k <= 80; k++) {
            const fx = k / 80, a = h * 0.45 * level(fx, li) * Math.sin(fx * Math.PI), y = mid + sg * a;
            k ? g.lineTo(fx * w, y) : g.moveTo(fx * w, y);
          }
          g.strokeStyle = br;
          g.globalAlpha = 0.25;
          g.lineWidth = 6 * dpr;
          g.stroke();
          g.globalAlpha = 1;
          g.lineWidth = 1.6 * dpr;
          g.stroke();
        });
      }
    } else if (st === 73) {
      const bars = 28, bw = w / bars;
      for (let k = 0; k < bars; k++) {
        const v = Math.max(0.04, Math.min(1, lv[k % n])), bh = h * 0.9 * v, x = k * bw + bw * 0.18, y = h / 2 - bh / 2;
        const gr = g.createLinearGradient(0, y, 0, y + bh);
        gr.addColorStop(0, pal[Math.floor(k / 5) % 6]);
        gr.addColorStop(0.5, pal[(Math.floor(k / 5) + 1) % 6]);
        gr.addColorStop(1, pal[(Math.floor(k / 5) + 2) % 6]);
        g.fillStyle = gr;
        const rw = bw * 0.64, rr = Math.min(rw / 2, bh / 2);
        g.beginPath();
        if (g.roundRect) g.roundRect(x, y, rw, bh, rr);
        else g.rect(x, y, rw, bh);
        g.fill();
      }
    } else if (st === 74) {
      for (let k = 0; k < 18; k++) {
        const fx = (k + 0.5) / 18, v = lv[k * 4 % n], bounce = Math.abs(Math.sin(time * 2.2 + k * 0.7)), r = Math.min(w / 18, h) * (0.18 + 0.3 * v), y = h * 0.85 - h * 0.6 * v * bounce, c = pal[k % 6];
        const gr = g.createRadialGradient(fx * w, y, 0, fx * w, y, r * 2.6);
        gr.addColorStop(0, col(c, 0.6));
        gr.addColorStop(1, col(c, 0));
        g.fillStyle = gr;
        g.beginPath();
        g.arc(fx * w, y, r * 2.6, 0, 7);
        g.fill();
        g.fillStyle = c;
        g.beginPath();
        g.arc(fx * w, y, r, 0, 7);
        g.fill();
      }
    } else if (st === 76 || st === 77) {
      const pc = st === 76 ? VIVID : PASTEL, ribbons = st === 77 ? 3 : 5, pts = 70;
      for (let li = 0; li < ribbons; li++) {
        const ys = [], th = [];
        for (let k = 0; k <= pts; k++) {
          const fx = k / pts, twist = st === 77 ? Math.sin(fx * 6 + time * 1.4 + li * 2) : 1;
          ys[k] = h * (0.5 + 0.28 * Math.sin(fx * (2.2 + li * 0.4) + time * (0.5 + li * 0.12) + li)) - h * 0.25 * level(fx, li);
          th[k] = h * (0.05 + 0.12 * level(fx, li + 1)) * twist;
        }
        g.beginPath();
        for (let k = 0; k <= pts; k++) {
          const x = w * k / pts;
          k ? g.lineTo(x, ys[k] - th[k]) : g.moveTo(x, ys[k] - th[k]);
        }
        for (let k = pts; k >= 0; k--) g.lineTo(w * k / pts, ys[k] + th[k]);
        g.closePath();
        g.fillStyle = hg([pc[li % 6], pc[(li + 1) % 6], pc[(li + 2) % 6]], [0.5, 0.6, 0.45]);
        g.fill();
        g.beginPath();
        for (let k = 0; k <= pts; k++) {
          const x = w * k / pts;
          k ? g.lineTo(x, ys[k] - th[k]) : g.moveTo(x, ys[k] - th[k]);
        }
        g.strokeStyle = col("#FFFFFF", 0.3);
        g.lineWidth = 1 * dpr;
        g.stroke();
      }
    } else {
      g.lineCap = "round";
      for (let li = 0; li < 6; li++) {
        g.beginPath();
        for (let k = 0; k <= 90; k++) {
          const fx = k / 90, y = h / 2 + Math.sin(fx * (6 + li) + time * (1.2 + li * 0.25)) * h * 0.38 * (0.2 + level(fx, li));
          k ? g.lineTo(fx * w, y) : g.moveTo(fx * w, y);
        }
        g.strokeStyle = pal[li];
        g.globalAlpha = 0.22;
        g.lineWidth = 6 * dpr;
        g.stroke();
        g.globalAlpha = 1;
        g.lineWidth = 1.5 * dpr;
        g.stroke();
      }
    }
  }
  window.tcBeat = (s) => {
    try {
      const lv = String(s).split(",").map(Number);
      if (lv.length === 8) window.__beat = { lv, at: Date.now() };
    } catch (e) {
    }
  };
  setInterval(() => {
    const B = window.__beat, bar = document.getElementById("tcbar");
    if (!bar) return;
    const calm = bar.classList.contains("calm");
    const fresh = B && !calm && Date.now() - B.at < 600, avg = fresh ? B.lv.reduce((a, b) => a + b, 0) / 8 / 99 : null;
    bar.querySelectorAll(".jbwave,.jbaur").forEach((e) => {
      e.style.transformOrigin = "50% 100%";
      e.style.transition = "transform .12s";
      e.style.transform = avg == null ? "" : "scaleY(" + (0.55 + avg * 1.1).toFixed(2) + ")";
    });
  }, 100);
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
    } else if (k && k.charAt(0) === "x" && window.__mpfx2) {
      try {
        window.__mpfx2(g, k, w, h, dpr, play, calm, t0, levels(play, calm), c1, c2, cx, cy, cR);
      } catch (e) {
      }
    } else if (k && k.charAt(0) === "j") {
      jbWave(g, +k.slice(1), w, h, dpr, play, calm);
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
