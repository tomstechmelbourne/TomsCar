(function() {
  "use strict";
  const SKY = {
    day: ["#3F86C9", "#7FB5E0", "#B9D6EC"],
    dawn: ["#5B6FA3", "#E8A48A", "#F6CFA6"],
    dusk: ["#3D5A8A", "#C9827A", "#F2B27A"],
    night: ["#060D22", "#13234A", "#26386A"]
  };
  const HILL = { day: ["#8FB0C9", "#6E95AF"], dawn: ["#9A8AA6", "#7B6C8C"], dusk: ["#8E7C95", "#6D5E78"], night: ["#1C2A48", "#121D36"] };
  const seeded = (n) => {
    let s = n;
    return () => (s = s * 16807 % 2147483647) / 2147483647;
  };
  const mix = (a, b, t) => {
    const p = (c) => [1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16));
    const A = p(a), B = p(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
  };
  const state = {};
  function prep(cv) {
    const st = state[cv.id] || (state[cv.id] = {});
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, window.__tcHiRes ? 2 : 1.5);
    const w = Math.max(60, Math.round(r.width * dpr)), h = Math.max(30, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
      st.init = false;
    }
    if (!st.init) {
      const R = seeded(cv.id.length * 131 + 7), K = Math.max(0.18, w / 1280);
      st.K = K;
      st.far = Array.from({ length: 4 }, () => ({ x: R() * w, y: h * (0.08 + R() * 0.22), s: (0.4 + R() * 0.25) * K, v: 6e-3 + R() * 4e-3 }));
      st.near = Array.from({ length: 3 }, (_, i) => ({ x: (i + R() * 0.6) * w / 3, y: h * (0.3 + R() * 0.18), s: (0.85 + R() * 0.3) * K, v: 0.014 + R() * 8e-3 }));
      st.drops = Array.from({ length: Math.round(w * h / 7e3) + 14 }, () => ({ x: R() * w, y: R() * h, l: (6 + R() * 10) * dpr, v: (0.35 + R() * 0.35) * dpr }));
      st.stars = Array.from({ length: Math.round(w * h / 9e3) + 18 }, () => ({ x: R() * w, y: R() * h * 0.6, r: (0.5 + R()) * dpr, p: R() * 6 }));
      st.init = true;
      st.dpr = dpr;
    }
    return st;
  }
  function cloud(g, x, y, s, a, tint, shadow) {
    g.save();
    g.globalAlpha = a;
    g.fillStyle = tint;
    if (shadow) {
      g.shadowColor = "rgba(30,50,80,0.25)";
      g.shadowBlur = 30 * s;
      g.shadowOffsetY = 12 * s;
    }
    g.beginPath();
    [[0, 0, 46], [48, -22, 58], [108, -6, 50], [150, 10, 36], [70, 12, 48]].forEach(([dx, dy, r]) => {
      g.moveTo(x + dx * s + r * s, y + dy * s);
      g.arc(x + dx * s, y + dy * s, r * s, 0, 6.2832);
    });
    g.fill();
    g.restore();
  }
  function hill(g, w, h, y, amp, col, seed) {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) g.lineTo(x, y + Math.sin(x / (w / 7.5) + seed) * amp + Math.sin(x / (w / 21) + seed * 2) * amp * 0.35);
    g.lineTo(w, h);
    g.fill();
  }
  function drawSam(cv, ws, dt, t) {
    const g = cv.getContext("2d"), st = prep(cv), w = cv.width, h = cv.height, K = Math.max(0.35, st.K * 2.4);
    const tod = ws.tod || "day", kind = ws.kind || "clear", driz = kind === "drizzle", wet = kind === "rain" || kind === "storm" || driz;
    g.clearRect(0, 0, w, h);
    const key = kind + tod + (ws.wind ? "w" : "");
    if (st.key !== key) {
      st.key = key;
      st.fadeAt = t;
    }
    cv.style.opacity = ws.drive ? 1 : Math.min(1, Math.max(0, (t - st.fadeAt) / 1500)).toFixed(2);
    if (tod !== "night" && !wet && kind !== "fog" && kind !== "cloudy") {
      const sx = w * 0.06, sy = -h * 0.2, sg = g.createRadialGradient(sx, sy, 0, sx, sy, h * 2.2);
      sg.addColorStop(0, "rgba(255,240,190,0.55)");
      sg.addColorStop(0.35, "rgba(255,230,160,0.18)");
      sg.addColorStop(1, "rgba(255,230,160,0)");
      g.fillStyle = sg;
      g.fillRect(0, 0, w, h);
      g.save();
      g.globalAlpha = 0.1 + 0.05 * Math.sin(t * 8e-4);
      g.fillStyle = "#FFF6D8";
      g.translate(sx, sy);
      g.rotate(t * 4e-5);
      for (let k = 0; k < 7; k++) {
        g.rotate(Math.PI / 7);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(h * 2.4, -h * 0.12);
        g.lineTo(h * 2.4, h * 0.12);
        g.fill();
      }
      g.restore();
    }
    if (tod === "night" && !wet) for (const s2 of st.stars) {
      g.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(t * 6e-4 + s2.p));
      g.fillStyle = "#fff";
      g.fillRect(s2.x, s2.y * 1.5, s2.r, s2.r);
    }
    g.globalAlpha = 1;
    const wf = ws.wind ? 3.2 : 1, many = kind === "cloudy" || wet || kind === "fog";
    const move = (arr) => {
      for (const o of arr) {
        o.x += o.v * wf * dt * st.dpr * (w / 1280 + 0.3) * 1.6;
        if (o.x - 200 * o.s * K > w) o.x = -180 * o.s * K;
      }
    };
    if (dt) {
      move(st.far);
      move(st.near);
    }
    const ca = tod === "night" ? 0.09 : wet ? 0.15 : many ? 0.17 : 0.11;
    st.far.slice(0, many ? 4 : 2).forEach((o) => cloud(g, o.x, h * 0.3 + o.y % (h * 0.25), o.s * K * 0.45, ca, "#FFFFFF", false));
    if (many) for (const o of st.near) cloud(g, o.x, h * 0.72, o.s * K * 0.5, ca * 1.1, wet ? "#E7EDF3" : "#FFFFFF", false);
    if (kind === "fog") {
      const fg = g.createLinearGradient(0, 0, 0, h);
      fg.addColorStop(0, "rgba(235,240,244,0.05)");
      fg.addColorStop(1, "rgba(235,240,244,0.45)");
      g.fillStyle = fg;
      g.fillRect(0, 0, w, h);
    }
    if (ws.wind) {
      if (!st.leaves) {
        const R = seeded(77);
        st.leaves = Array.from({ length: 7 }, () => ({ x: R() * w, y: h * (0.3 + R() * 0.6), a: R() * 6, v: 0.25 + R() * 0.25 }));
      }
      g.fillStyle = tod === "night" ? "rgba(150,180,130,0.6)" : "rgba(150,210,100,0.85)";
      for (const l of st.leaves) {
        if (dt) {
          l.x += l.v * dt * st.dpr;
          l.y += Math.sin(t * 3e-3 + l.a) * 0.4 * st.dpr;
          l.a += 0.05;
          if (l.x > w + 20) l.x = -20;
          if (l.y > h) l.y = h * 0.3;
          if (l.y < 0) l.y = h * 0.6;
        }
        g.save();
        g.translate(l.x, l.y);
        g.rotate(l.a);
        g.beginPath();
        g.ellipse(0, 0, 4.5 * st.dpr, 2 * st.dpr, 0, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }
    if (wet) {
      g.strokeStyle = driz ? "rgba(225,238,250,0.35)" : "rgba(225,238,250,0.55)";
      g.lineWidth = (driz ? 0.9 : 1.3) * st.dpr;
      g.beginPath();
      const sl = ws.wind ? 0.55 : 0.15, vf = driz ? 0.55 : 1, lf = driz ? 0.4 : 0.7;
      for (const d of st.drops) {
        if (dt) {
          d.y += d.v * vf * dt;
          d.x -= d.v * dt * sl;
          if (d.y > h) {
            d.y = -d.l;
            d.x = Math.random() * w * 1.1;
          }
          if (d.x < -20) d.x = w + 10;
        }
        g.moveTo(d.x, d.y);
        g.lineTo(d.x - d.l * sl * lf, d.y + d.l * lf);
      }
      g.stroke();
      if (kind === "storm" && dt && Math.random() < 3e-3) {
        g.fillStyle = "rgba(240,244,255,0.45)";
        g.fillRect(0, 0, w, h);
      }
    }
    if (ws.calm) {
      g.fillStyle = "rgba(0,0,0,0.08)";
      g.fillRect(0, 0, w, h);
    }
  }
  function draw(cv, ws, dt, t) {
    if (!cv || !cv.isConnected) return;
    if (cv.dataset && cv.dataset.sam) {
      drawSam(cv, ws, dt, t);
      return;
    }
    const g = cv.getContext("2d"), st = prep(cv), w = cv.width, h = cv.height, K = st.K;
    const tod = ws.tod || "day", kind = ws.kind || "clear";
    const driz = kind === "drizzle", wet = kind === "rain" || kind === "storm" || driz, grey = wet || kind === "cloudy" || kind === "fog";
    let c = SKY[tod] || SKY.day;
    if (grey) {
      const nt = tod === "night";
      const m = nt ? wet ? "#0B111B" : "#141E2E" : wet ? "#56687A" : kind === "fog" ? "#AAB5BC" : "#8A9AA8";
      const f = wet ? 0.6 : 0.4;
      c = c.map((x) => mix(x, m, f));
    }
    const G = g.createLinearGradient(0, 0, 0, h);
    G.addColorStop(0, c[0]);
    G.addColorStop(0.6, c[1]);
    G.addColorStop(1, c[2]);
    g.fillStyle = G;
    g.fillRect(0, 0, w, h);
    if (tod === "night" && !wet) {
      for (const s of st.stars) {
        g.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t * 5e-4 + s.p));
        g.fillStyle = "#fff";
        g.fillRect(s.x, s.y, s.r, s.r);
      }
      g.globalAlpha = 1;
      const M0 = window.TCMoon, LL = window.__skyLL || [-37.74, 144.73], now = Date.now(), big = cv.id === "idlesky";
      if (M0 && M0.pos && big && !window.__skyLite) {
        const age = M0.age(now), lit = (1 - Math.cos(2 * Math.PI * age / 29.530588853)) / 2;
        if (lit < 0.6) {
          g.save();
          g.translate(w * 0.82, h * 0.05);
          g.rotate(-0.5);
          const mw = g.createLinearGradient(-w * 0.12, 0, w * 0.12, 0);
          mw.addColorStop(0, "rgba(200,210,255,0)");
          mw.addColorStop(0.5, "rgba(210,215,255," + (0.1 * (1 - lit)).toFixed(3) + ")");
          mw.addColorStop(1, "rgba(200,210,255,0)");
          g.fillStyle = mw;
          g.fillRect(-w * 0.12, -h * 0.2, w * 0.24, h * 1.3);
          g.restore();
        }
        const ac = M0.star(12.44, -60.5, now, LL[0], LL[1]);
        if (ac.alt > 4) {
          const cx = w * 0.84, cy = h * 0.66 - ac.alt / 60 * h * 0.5, sc = h / 720 * 3.2, rot = (ac.pa + 180) * Math.PI / 180;
          g.save();
          g.translate(cx, cy);
          g.rotate(rot);
          M0.crux.forEach((c2) => {
            const dx = -(c2[0] - 12.44) * 15 * Math.cos(60.5 * Math.PI / 180) * sc * 4, dy = -(c2[1] + 60.5) * sc * 4;
            const r = c2[2] * (h / 720);
            const gl = g.createRadialGradient(dx, dy, 0, dx, dy, r * 3.2);
            gl.addColorStop(0, "rgba(255,255,255,0.95)");
            gl.addColorStop(0.3, "rgba(220,230,255,0.45)");
            gl.addColorStop(1, "rgba(220,230,255,0)");
            g.fillStyle = gl;
            g.beginPath();
            g.arc(dx, dy, r * 3.2, 0, Math.PI * 2);
            g.fill();
          });
          g.restore();
        }
        const sh = M0.meteorNight(now);
        if (sh && (/* @__PURE__ */ new Date()).getHours() < 5 || sh && (/* @__PURE__ */ new Date()).getHours() >= 23) {
          st.met = st.met || null;
          if (!st.met && Math.random() < 4e-3) st.met = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.3, a: 1 };
          if (st.met) {
            const m = st.met;
            g.strokeStyle = "rgba(255,255,255," + m.a.toFixed(2) + ")";
            g.lineWidth = 1.6;
            g.beginPath();
            g.moveTo(m.x, m.y);
            g.lineTo(m.x - 70 * K, m.y - 28 * K);
            g.stroke();
            m.x += 14 * K;
            m.y += 5.6 * K;
            m.a -= 0.06;
            if (m.a <= 0) st.met = null;
          }
        }
      }
      if (!(window.__skyNoMoon && cv.id === "idlesky")) {
        let mr = 24 * K + 5, mx = w * 0.18, my = h * 0.24, low = false, mp = null;
        if (big && M0 && M0.pos) {
          mp = M0.pos(now, LL[0], LL[1]);
          if (mp.alt > -1) {
            const s2 = (mp.az + 180) % 360 - 180;
            mx = w * Math.max(0.06, Math.min(0.94, 0.5 + s2 / 200));
            my = h * 0.72 - Math.max(0, mp.alt) / 75 * h * 0.62;
            low = mp.alt < 12;
            if (low) mr *= 1 + (12 - Math.max(0, mp.alt)) / 30;
          } else mr = 0;
        }
        if (!mr) {
        } else if (M0 && M0.ready()) {
          const hr = Math.floor(now / 18e5), ecl = M0.eclipseNext && M0.eclipseNext(now), inEcl = ecl && Math.abs(ecl.t - now) < 75 * 6e4 && ecl.kind === "total", key = hr + ":" + Math.round(mr) + (inEcl ? "r" : "");
          if (!st.moonImg || st.moonKey !== key) {
            st.moonKey = key;
            const im = new Image();
            im.src = M0.url(Math.round(mr * 2.6), M0.age(now) / 29.530588853, { halo: true, red: inEcl });
            st.moonImg = im;
          }
          if (st.moonImg.complete && st.moonImg.naturalWidth) {
            g.drawImage(st.moonImg, mx - mr * 1.3, my - mr * 1.3, mr * 2.6, mr * 2.6);
            if (low) {
              g.save();
              g.globalCompositeOperation = "source-atop";
              const og = g.createRadialGradient(mx, my, 0, mx, my, mr * 1.1);
              og.addColorStop(0, "rgba(255,150,60,0.32)");
              og.addColorStop(1, "rgba(255,120,40,0.0)");
              g.fillStyle = og;
              g.fillRect(mx - mr * 1.3, my - mr * 1.3, mr * 2.6, mr * 2.6);
              g.restore();
            }
          }
          st.moonAt = { x: mx / st.dpr, y: my / st.dpr, r: mr * 1.3 / st.dpr };
          window.__skyMoonAt = big ? st.moonAt : window.__skyMoonAt;
        } else if (window.tcMoonDraw) window.tcMoonDraw(g, mx, my, mr, now);
        const lu = window.__lunarNow;
        if (big && lu && lu[1] === 8 && lu[0] >= 13 && lu[0] <= 16) {
          st.lant = st.lant || Array.from({ length: 7 }, (_, i) => ({ x: (0.15 + i * 0.12) * w, y: h * (0.5 + Math.random() * 0.4), v: 0.15 + Math.random() * 0.2, p: Math.random() * 6 }));
          st.lant.forEach((L) => {
            L.y -= L.v * (dt || 0) * st.dpr;
            if (L.y < -40) L.y = h * 0.9;
            const x = L.x + Math.sin(t / 1500 + L.p) * 8, y = L.y, r = 13 * K;
            const lg = g.createRadialGradient(x, y, 0, x, y, r * 2.4);
            lg.addColorStop(0, "rgba(255,190,90,0.55)");
            lg.addColorStop(1, "rgba(255,150,60,0)");
            g.fillStyle = lg;
            g.beginPath();
            g.arc(x, y, r * 2.4, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = "#E8452C";
            g.beginPath();
            for (let k = 0; k < 10; k++) {
              const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r;
              g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
            }
            g.closePath();
            g.fill();
            g.fillStyle = "#FFD36B";
            g.beginPath();
            g.arc(x, y, r * 0.28, 0, Math.PI * 2);
            g.fill();
          });
        }
      }
    } else if (!wet && kind !== "fog") {
      const sx = tod === "dusk" ? w * 0.82 : tod === "dawn" ? w * 0.18 : w * 0.8, sy = tod === "day" ? h * 0.16 : h * 0.62;
      const sg = g.createRadialGradient(sx, sy, 0, sx, sy, Math.max(w, h) * 0.28);
      sg.addColorStop(0, "rgba(255,246,210,0.9)");
      sg.addColorStop(0.25, "rgba(255,226,150,0.35)");
      sg.addColorStop(1, "rgba(255,226,150,0)");
      g.fillStyle = sg;
      g.fillRect(0, 0, w, h);
    }
    const cl = tod === "night" ? "#55648A" : grey ? "#E4E9EE" : "#FFFFFF";
    const wf = ws.wind ? 3.2 : 1;
    const move = (arr) => {
      for (const o of arr) {
        o.x += o.v * wf * dt * st.dpr * (w / 1280 + 0.3);
        if (o.x - 200 * o.s > w) o.x = -180 * o.s;
      }
    };
    if (dt) {
      move(st.far);
      move(st.near);
    }
    for (const o of st.far) cloud(g, o.x, o.y, o.s, tod === "night" ? 0.35 : 0.55, cl, false);
    hill(g, w, h, h * 0.72, 26 * K * 2, HILL[tod][0], 1);
    for (const o of st.near) cloud(g, o.x, o.y, o.s, tod === "night" ? 0.5 : 0.93, cl, true);
    hill(g, w, h, h * 0.84, 20 * K * 2, HILL[tod][1], 3);
    if (kind === "fog") {
      const fg = g.createLinearGradient(0, h * 0.4, 0, h);
      fg.addColorStop(0, "rgba(225,230,234,0)");
      fg.addColorStop(1, "rgba(225,230,234,0.7)");
      g.fillStyle = fg;
      g.fillRect(0, 0, w, h);
    }
    if (ws.wind && dt !== void 0) {
      if (!st.leaves) {
        const R = seeded(77);
        st.leaves = Array.from({ length: 7 }, () => ({ x: R() * w, y: h * (0.3 + R() * 0.6), a: R() * 6, v: 0.25 + R() * 0.25 }));
      }
      g.fillStyle = tod === "night" ? "rgba(120,140,110,0.7)" : "rgba(120,150,70,0.85)";
      for (const l of st.leaves) {
        if (dt) {
          l.x += l.v * dt * st.dpr;
          l.y += Math.sin(t * 3e-3 + l.a) * 0.6 * st.dpr;
          l.a += 0.05;
          if (l.x > w + 20) {
            l.x = -20;
          }
        }
        g.save();
        g.translate(l.x, l.y);
        g.rotate(l.a);
        g.beginPath();
        g.ellipse(0, 0, 5 * st.dpr * (K * 2 + 0.5), 2.2 * st.dpr * (K * 2 + 0.5), 0, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }
    if (wet) {
      g.strokeStyle = driz ? "rgba(210,230,245,0.35)" : "rgba(200,225,245,0.55)";
      g.lineWidth = (driz ? 0.9 : 1.4) * st.dpr;
      g.beginPath();
      const sl = ws.wind ? 0.55 : 0.15, lf = driz ? 0.45 : 1, vf = driz ? 0.55 : 1;
      for (const d of st.drops) {
        if (dt) {
          d.y += d.v * vf * dt;
          d.x -= d.v * dt * sl;
          if (d.y > h) {
            d.y = -d.l;
            d.x = Math.random() * w * 1.1;
          }
          if (d.x < -20) d.x = w + 10;
        }
        g.moveTo(d.x, d.y);
        g.lineTo(d.x - d.l * lf * sl, d.y + d.l * lf);
      }
      g.stroke();
      if (kind === "storm" && dt && Math.random() < 2e-3) {
        g.fillStyle = "rgba(235,240,255,0.35)";
        g.fillRect(0, 0, w, h);
      }
    }
    if (ws.calm) {
      g.fillStyle = "rgba(0,0,0,0.12)";
      g.fillRect(0, 0, w, h);
    }
  }
  let last = 0, lastSig = "";
  function loop(ts) {
    requestAnimationFrame(loop);
    const ws = window.__wxState;
    if (!ws) return;
    const frozen = !!ws.drive;
    const sig = JSON.stringify(ws) + (window.__idleOn ? 1 : 0);
    if (frozen && sig === lastSig) return;
    const gap = ts - last;
    if (!frozen && gap < 33) return;
    lastSig = sig;
    last = ts;
    const dt = frozen ? 0 : Math.min(80, gap) * (ws.calm ? 0.5 : 1);
    if (window.__idleOn) {
      const ic = document.getElementById("idlesky");
      if (ic && ic.style.display !== "none") draw(ic, ws, dt, ts);
      return;
    }
    if (!document.body.classList.contains("tcwx3d")) draw(document.getElementById("wxmini"), ws, dt, ts);
    draw(document.getElementById("phsky"), ws, dt, ts);
    draw(document.getElementById("bootsky"), ws, dt, ts);
  }
  requestAnimationFrame(loop);
})();
