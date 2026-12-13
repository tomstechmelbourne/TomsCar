(function() {
  "use strict";
  const H = (h, s, l, a) => "hsla(" + h % 360 + "," + s + "%," + l + "%," + a + ")";
  const parts = [];
  function beam(g, x1, y1, x2, y2, col, wd, glow) {
    g.save();
    g.globalCompositeOperation = "lighter";
    g.strokeStyle = col;
    g.lineCap = "round";
    g.lineWidth = wd * 4;
    g.globalAlpha = 0.18 * glow;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
    g.lineWidth = wd * 1.6;
    g.globalAlpha = 0.45 * glow;
    g.stroke();
    g.lineWidth = wd * 0.6;
    g.globalAlpha = 0.95 * glow;
    g.strokeStyle = "#FFFFFF";
    g.stroke();
    g.restore();
  }
  window.__mpfx2 = function(g, k, w, h, dpr, play, calm, t, lv, c1, c2, cx, cy, cR) {
    const n = +k.slice(1), night = document.body.classList.contains("sam-night"), glow = (calm ? 0.5 : 1) * (night ? 0.7 : 1), sp = play ? 1 : 0.15;
    const avg = lv.reduce((a, b) => a + b, 0) / lv.length;
    const T = t * sp + (play ? 0 : t * 0.05);
    if (n === 1) {
      const x = (Math.sin(T * 1.3) * 0.5 + 0.5) * w;
      beam(g, x, h, w * 0.5 + Math.sin(T * 0.7) * w * 0.2, -h * 0.4, H(190, 100, 60, 1), 2 * dpr, glow);
    } else if (n === 2) {
      for (let i = 0; i < 2; i++) {
        const x = (T * 0.35 + i * 0.5) % 1 * w;
        beam(g, x, h, x + (i ? -1 : 1) * w * 0.15, 0, i ? H(320, 100, 60, 1) : H(180, 100, 60, 1), 2 * dpr, glow);
      }
    } else if (n === 3) {
      for (let i = 0; i <= 8; i++) {
        const x = i / 8 * w + Math.sin(T + i) * 6 * dpr;
        beam(g, x, h, w / 2 + (x - w / 2) * 0.3, h * 0.15, H(150, 100, 55, 1), 1 * dpr, glow * (0.4 + lv[i % 16]));
      }
    } else if (n === 4) {
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + Math.sin(T * 0.8) * 0.5 + (i - 3) * 0.14;
        beam(g, 0, h, Math.cos(a + Math.PI / 4) * w * 1.2, h + Math.sin(a + Math.PI / 4) * w * 1.2 * 0.5 - h, H(200 + i * 20, 100, 60, 1), 1.4 * dpr, glow);
      }
    } else if (n === 5) {
      for (let i = 0; i < 5; i++) {
        const x0 = w * (0.1 + i * 0.2), a = Math.sin(T * 0.9 + i * 1.3) * 0.6;
        beam(g, x0, h, x0 + Math.sin(a) * h * 3, h - Math.cos(a) * h * 3, H(120, 100, 55, 1), 1.6 * dpr, glow * (0.5 + lv[i * 3]));
      }
    } else if (n === 6) {
      const o = Math.sin(T) * w * 0.25;
      beam(g, 0, 0, w, h, H(280, 100, 65, 1), 1.8 * dpr, glow);
      beam(g, 0, h, w, 0, H(30, 100, 60, 1), 1.8 * dpr, glow);
      beam(g, w / 2 + o, 0, w / 2 - o, h, H(190, 100, 60, 1), 1.4 * dpr, glow);
    } else if (n === 7) {
      for (let i = 0; i < 4; i++) {
        const r = (T * 0.4 + i / 4) % 1 * w * 0.6;
        g.save();
        g.globalCompositeOperation = "lighter";
        g.strokeStyle = H(180 + i * 40, 100, 60, (1 - r / (w * 0.6)) * glow);
        g.lineWidth = 2 * dpr;
        g.beginPath();
        g.ellipse(cx, cy, r, r * 0.45, 0, 0, Math.PI * 2);
        g.stroke();
        g.restore();
      }
    } else if (n === 8) {
      for (let i = 0; i < 7; i++) {
        const x = (i + 0.5) / 7 * w + Math.sin(T * 1.2 + i) * w * 0.04;
        beam(g, x, h, x + Math.sin(T * 0.6 + i) * w * 0.1, 0, H(i * 51, 100, 58, 1), 1.5 * dpr, glow * (0.5 + lv[i * 2 % 16] * 0.8));
      }
    } else if (n === 9) {
      const y = (Math.sin(T * 1.1) * 0.5 + 0.5) * h;
      beam(g, 0, y, w, y, H(330, 100, 62, 1), 1.8 * dpr, glow);
      beam(g, 0, h - y, w, h - y, H(190, 100, 62, 1), 1.2 * dpr, glow * 0.7);
    } else if (n === 10) {
      g.save();
      g.globalAlpha = glow;
      [1, -1].forEach((s) => {
        g.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const i = Math.floor(x / w * 15), y = h / 2 + s * (lv[i] * h * 0.42) * Math.abs(Math.sin(x / w * Math.PI * 3 + T));
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.strokeStyle = s > 0 ? c1 : c2;
        g.lineWidth = 2 * dpr;
        g.stroke();
      });
      g.restore();
    } else if (n === 11) {
      g.save();
      g.globalAlpha = 0.8 * glow;
      for (let i = 0; i < 16; i++) {
        const bw = w / 32, x = i * w / 16 + bw / 2, bh = lv[i] * h * 0.5 + 2 * dpr;
        g.fillStyle = H(200 + i * 9, 90, 62, 1);
        g.fillRect(x, h - bh, bw, bh);
        g.fillRect(x, 0, bw, bh * 0.6);
      }
      g.restore();
    } else if (n === 12) {
      for (let i = 0; i < 16; i++) {
        const x = (i + 0.5) * w / 16, y = h - 6 * dpr - lv[i] * h * 0.7;
        g.beginPath();
        g.arc(x, y, 3.2 * dpr, 0, Math.PI * 2);
        g.fillStyle = H(i * 22 + T * 30, 90, 65, glow);
        g.fill();
      }
    } else if (n === 13) {
      const b = 0.3 + avg * 0.9;
      [[0, 0], [w, 0], [0, h], [w, h]].forEach(([x, y], i) => {
        const r = h * (0.7 + b);
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, H(200 + i * 40, 100, 60, 0.55 * glow * b));
        gr.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = gr;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      });
    } else if (n === 14) {
      [[h * 0.5, h * 0.5], [w - h * 0.5, h * 0.5]].forEach(([x, y], j) => {
        for (let i = 0; i < 3; i++) {
          const r = (T * 0.6 + i / 3) % 1 * h * 0.9;
          g.beginPath();
          g.arc(x, y, r, 0, Math.PI * 2);
          g.strokeStyle = H(j ? 320 : 190, 100, 65, (1 - r / (h * 0.9)) * glow);
          g.lineWidth = 2 * dpr;
          g.stroke();
        }
      });
    } else if (n === 15) {
      const px = 6 * dpr;
      for (let i = 0; i < 16; i++) {
        const steps = Math.round(lv[i] * 6);
        for (let s = 0; s < steps; s++) {
          g.fillStyle = s > 4 ? H(0, 90, 60, glow) : s > 2 ? H(50, 95, 60, glow) : H(120, 80, 55, glow);
          g.fillRect(i * w / 16 + 2 * dpr, h - (s + 1) * (px + 2 * dpr), w / 16 - 4 * dpr, px);
        }
      }
    } else if (n === 16) {
      if (play && avg > 0.45 && Math.random() < 0.5) for (let i = 0; i < 4; i++) parts.push({ x: cx, y: cy, vx: (Math.random() - 0.3) * 6 * dpr, vy: (Math.random() - 0.5) * 4 * dpr, l: 1, c: Math.random() * 360 });
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.l -= 0.03;
        if (p.l <= 0 || parts.length > 160) {
          parts.splice(i, 1);
          continue;
        }
        g.beginPath();
        g.arc(p.x, p.y, 2.2 * dpr, 0, Math.PI * 2);
        g.fillStyle = H(p.c, 100, 65, p.l * glow);
        g.fill();
      }
    } else if (n === 17) {
      g.save();
      g.globalAlpha = 0.85 * glow;
      const gr = g.createLinearGradient(0, 0, w, 0);
      for (let i = 0; i <= 6; i++) gr.addColorStop(i / 6, H(i * 60 + T * 60, 100, 60, 1));
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(0, h);
      for (let x = 0; x <= w; x += 6) {
        const i = Math.floor(x / w * 15);
        g.lineTo(x, h - (0.15 + lv[i] * 0.55) * h * (0.6 + 0.4 * Math.sin(x / w * 9 + T * 2)));
      }
      g.lineTo(w, h);
      g.fill();
      g.restore();
    } else if (n === 18) {
      const cols = 16, bw = w / cols;
      for (let i = 0; i < cols; i++) {
        const x = i * bw, bh = (0.12 + lv[i] * 0.7) * h, d = bw * 0.35;
        g.fillStyle = H(210 + i * 6, 70, 30, glow);
        g.fillRect(x + d, h - bh - d, bw - d - 2, bh);
        g.fillStyle = H(210 + i * 6, 75, 55, glow);
        g.fillRect(x, h - bh, bw - d - 2, bh);
        g.fillStyle = H(210 + i * 6, 80, 72, glow);
        g.beginPath();
        g.moveTo(x, h - bh);
        g.lineTo(x + d, h - bh - d);
        g.lineTo(x + bw - 2, h - bh - d);
        g.lineTo(x + bw - d - 2, h - bh);
        g.fill();
        if (bh > h * 0.4) {
          g.fillStyle = "rgba(255,240,180," + 0.7 * glow + ")";
          for (let y = h - bh + 6 * dpr; y < h - 4 * dpr; y += 7 * dpr) g.fillRect(x + 3 * dpr, y, 3 * dpr, 3 * dpr);
        }
      }
    } else if (n === 19) {
      for (let r = 0; r < 7; r++) {
        const z = r / 7, yb = h * (0.35 + z * 0.65), amp = h * (0.08 + z * 0.22);
        g.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const i = Math.floor(x / w * 15), y = yb - amp * (lv[i] * 1.2) * (0.5 + 0.5 * Math.sin(x / w * 7 + T * 1.5 + r));
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.strokeStyle = H(260 - r * 18, 90, 45 + r * 5, (0.35 + z * 0.65) * glow);
        g.lineWidth = (1 + z * 1.5) * dpr;
        g.stroke();
      }
    } else if (n === 20) {
      const R = cR * (1.05 + avg * 0.35);
      const gr = g.createRadialGradient(cx - R * 0.35, cy - R * 0.35, R * 0.1, cx, cy, R * 1.25);
      gr.addColorStop(0, H(190, 100, 80, 0.75 * glow));
      gr.addColorStop(0.6, H(220, 90, 50, 0.35 * glow));
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.beginPath();
      g.arc(cx, cy, R * 1.25, 0, Math.PI * 2);
      g.fill();
      for (let i = 0; i < 32; i++) {
        const a = i / 32 * Math.PI * 2 + T * 0.3, L = (0.3 + lv[i % 16]) * cR * 0.8;
        g.strokeStyle = H(180 + i * 6, 95, 62, glow);
        g.lineWidth = 2.2 * dpr;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * R * 1.1, cy + Math.sin(a) * R * 1.1);
        g.lineTo(cx + Math.cos(a) * (R * 1.1 + L), cy + Math.sin(a) * (R * 1.1 + L));
        g.stroke();
      }
    }
  };
})();
