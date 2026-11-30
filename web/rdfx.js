/* Tom's Car 0.9.24 (#272) — moving background for the "Đang chạy trên" bar (#rdfx).
 * Kinds (data-k): lane = dashed lane line, wind = light streaks, trees = trees by day / street lights at night,
 * type = by road type (freeway: fast double lane lines, other roads: slow lane line + trees).
 * Speed follows the car; parked = still. Low-power mode (body.fx-lite): fewer frames and fewer pieces.
 */
(function () {
  'use strict';
  const st = { off: 0, w: 0, h: 0, streaks: null, last: 0, sig: '' };
  const speed = () => { try { const L = (window.__ui && window.__ui.state && window.__ui.state.live) || {}; const v = L.gpsSpeed != null ? L.gpsSpeed : L.speed; return Math.max(0, +v || 0); } catch (e) { return 0; } };
  function prep(cv) {
    const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(40, Math.round(r.width * dpr)), h = Math.max(20, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; st.streaks = null; }
    st.w = w; st.h = h; st.dpr = dpr;
    if (!st.streaks) { st.streaks = Array.from({ length: 9 }, (_, i) => ({ x: Math.random() * w, y: h * (0.12 + 0.76 * ((i * 0.37) % 1)), l: (40 + Math.random() * 60) * dpr, k: 0.8 + Math.random() * 0.6 })); }
  }
  function lane(g, y, step, a, off) {
    const W = st.w, d = step / 2; g.fillStyle = 'rgba(255,255,255,' + a + ')';
    for (let x = -(off % step); x < W; x += step) g.fillRect(x, y, d, Math.max(2, 2.5 * st.dpr));
  }
  function trees(g, night, off) {
    const W = st.w, H = st.h, p = st.dpr, step = (night ? 90 : 70) * p;
    for (let x = -(off % step); x < W + step; x += step) {
      if (night) {
        g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(x + 9 * p, H - 22 * p, 2 * p, 22 * p);
        const gr = g.createRadialGradient(x + 10 * p, H - 24 * p, 0, x + 10 * p, H - 24 * p, 14 * p);
        gr.addColorStop(0, 'rgba(255,214,120,0.55)'); gr.addColorStop(0.35, 'rgba(255,214,120,0.18)'); gr.addColorStop(1, 'rgba(255,214,120,0)');
        g.fillStyle = gr; g.fillRect(x - 6 * p, H - 40 * p, 32 * p, 32 * p);
      } else {
        g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x + 14 * p, H - 11 * p, 2 * p, 11 * p);
        g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.arc(x + 15 * p, H - 14 * p, 7 * p, 0, 6.2832); g.fill();
      }
    }
  }
  function wind(g, dt, v, lite) {
    const W = st.w, n = Math.min(st.streaks.length, Math.round(2 + v / 15) - (lite ? 2 : 0));
    for (let i = 0; i < Math.max(1, n); i++) {
      const s = st.streaks[i]; s.x -= (0.12 + v * 0.012) * s.k * dt * st.dpr; if (s.x < -s.l) { s.x = W + Math.random() * 60; }
      const gr = g.createLinearGradient(s.x, 0, s.x + s.l, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.42)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(s.x, s.y, s.l, Math.max(1, 1.5 * st.dpr));
    }
  }
  function frame(ts) {
    requestAnimationFrame(frame);
    const cv = document.getElementById('rdfx'); if (!cv) return;
    const b = document.body, lite = b.classList.contains('fx-lite'), night = b.classList.contains('sam-night');
    const pill = cv.parentElement, fwy = !!(pill && pill.classList.contains('rdt-fwy'));
    const k = cv.dataset.k || 'lane', v = speed(), moving = v >= 3;
    const sig = k + night + fwy + cv.clientWidth + 'x' + cv.clientHeight;
    const gap = ts - st.last;
    if (!moving && sig === st.sig) return;                    // parked: draw once and stand still
    if (moving && gap < (lite ? 66 : 33)) return;             // ~30 fps (15 in low-power mode)
    const dt = st.last && moving ? Math.min(80, gap) : 0; st.last = ts; st.sig = sig;
    prep(cv); const g = cv.getContext('2d'); g.clearRect(0, 0, st.w, st.h);
    st.off += dt * (0.05 + v * 0.006) * st.dpr * (k === 'type' && !fwy ? 0.5 : 1) * (k === 'type' && fwy ? 1.6 : 1);
    const H = st.h, p = st.dpr;
    if (k === 'lane') lane(g, H - 5 * p, 44 * p, 0.32, st.off);
    else if (k === 'wind') wind(g, dt, v, lite);
    else if (k === 'trees') trees(g, night, st.off * 0.6);
    else if (k === 'type') { if (fwy) { lane(g, H - 5 * p, 44 * p, 0.34, st.off); lane(g, 4 * p, 44 * p, 0.2, st.off + 22 * p); } else { lane(g, H - 5 * p, 44 * p, 0.26, st.off); if (!lite) trees(g, night, st.off * 0.6); } }
  }
  requestAnimationFrame(frame);
})();
