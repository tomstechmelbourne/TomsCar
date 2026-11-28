/* Tom's Car — weather effects over every idle-screen style (0.9.20, #229).
   Rain = tiny falling drops + drops sitting on the glass · drizzle = fine mist drops · storm = rain + a soft flash
   · wind = a few leaves · fog = slow drifting haze · clear day = soft sun rays · clear night = twinkling stars.
   Colours follow the style (amber on the old car radio, orange on nixie, earth on the dot painting…).
   Setting: Mọi kiểu / Chỉ 3D / Tắt. Weak phone, phone hot or low battery → lighter (fewer drops, 15 fps). */
(function () {
  const TINT = { lcd: [255, 190, 110], nixie: [255, 170, 90], abo: [240, 205, 150], bloc: [255, 236, 210], tet: [255, 220, 170], flag: [235, 240, 255], jerseym: [255, 240, 180], jerseyw: [255, 240, 180] };
  let cv = null, g = null, raf = 0, last = 0, P = [], G = [], L = [], S = [], kind = '', tod = '', style = '', flash = 0, lite = false;
  const W = () => (cv ? cv.width : 1280), H = () => (cv ? cv.height : 720);
  const col = (a) => { const t = TINT[style] || [205, 228, 255]; return 'rgba(' + t[0] + ',' + t[1] + ',' + t[2] + ',' + a + ')'; };
  const seed = () => {
    P = []; G = []; L = []; S = [];
    const n = lite ? 0.4 : 1, w = W(), h = H();
    if (kind === 'rain' || kind === 'storm') for (let i = 0; i < 230 * n; i++) P.push({ x: Math.random() * w, y: Math.random() * h, v: 9 + Math.random() * 7, l: 7 + Math.random() * 9 });
    if (kind === 'drizzle') for (let i = 0; i < 120 * n; i++) P.push({ x: Math.random() * w, y: Math.random() * h, v: 3 + Math.random() * 2, l: 2 + Math.random() * 3 });
    if (kind === 'rain' || kind === 'storm' || kind === 'drizzle') for (let i = 0; i < (kind === 'drizzle' ? 22 : 34) * n; i++) G.push({ x: Math.random() * w, y: Math.random() * h * 0.9, r: 1.5 + Math.random() * (kind === 'drizzle' ? 2 : 4), s: Math.random() < 0.25 ? 0.25 + Math.random() * 0.6 : 0, a: 0, life: Math.random() * 400 });
    if (kind === 'wind') for (let i = 0; i < 9 * n + 2; i++) L.push({ x: Math.random() * w, y: Math.random() * h, vx: 2 + Math.random() * 2.5, ph: Math.random() * 6, r: Math.random() * 6 });
    if (tod === 'night' && (kind === 'clear' || kind === 'cloudy' || kind === 'wind')) for (let i = 0; i < 90 * n; i++) S.push({ x: Math.random() * w, y: Math.random() * h * 0.7, r: Math.random() * 1.4 + 0.3, ph: Math.random() * 6 });
  };
  const leaf = (x, y, rot, a) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(196,140,60,' + a + ')'; g.beginPath(); g.ellipse(0, 0, 9, 4, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(120,80,30,' + a + ')'; g.lineWidth = 1; g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.stroke(); g.restore(); };
  const frame = (t) => {
    raf = requestAnimationFrame(frame);
    if (lite && t - last < 66) return; if (!lite && t - last < 33) return;
    const dt = Math.min(3, (t - last) / 33 || 1); last = t; const w = W(), h = H(); g.clearRect(0, 0, w, h);
    // sun rays on a clear day
    if (kind === 'clear' && tod !== 'night') { const k = 0.5 + 0.5 * Math.sin(t / 3000); g.save(); g.translate(w * 0.86, -40); g.rotate(t / 60000);
      for (let i = 0; i < 9; i++) { g.rotate(Math.PI / 9); const gr = g.createLinearGradient(0, 0, 0, h * 0.9); gr.addColorStop(0, 'rgba(255,236,180,' + (0.10 + 0.05 * k) + ')'); gr.addColorStop(1, 'rgba(255,236,180,0)');
        g.fillStyle = gr; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.lineTo(60, h * 0.9); g.lineTo(-60, h * 0.9); g.closePath(); g.fill(); } g.restore(); }
    // stars
    S.forEach((s) => { const a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t / 900 + s.ph)); g.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, Math.PI * 2); g.fill(); });
    // falling rain / drizzle
    if (P.length) { g.strokeStyle = col(kind === 'drizzle' ? 0.4 : 0.62); g.lineWidth = kind === 'drizzle' ? 1.1 : 1.6; g.beginPath();
      P.forEach((p) => { p.y += p.v * dt; p.x -= p.v * 0.18 * dt; if (p.y > h) { p.y = -p.l; p.x = Math.random() * w; } if (p.x < 0) p.x += w; g.moveTo(p.x, p.y); g.lineTo(p.x + p.l * 0.18, p.y - p.l); }); g.stroke(); }
    // drops on the glass: appear, grow a little, some slide down, then fade
    G.forEach((d) => { d.life += dt; if (d.life > 420) { d.life = 0; d.x = Math.random() * w; d.y = Math.random() * h * 0.8; d.a = 0; d.s = Math.random() < 0.25 ? 0.25 + Math.random() * 0.6 : 0; }
      d.a = Math.min(1, d.life / 40) * (d.life > 360 ? Math.max(0, (420 - d.life) / 60) : 1); if (d.s) d.y += d.s * dt;
      const gr = g.createRadialGradient(d.x - d.r * 0.3, d.y - d.r * 0.3, 0, d.x, d.y, d.r); gr.addColorStop(0, col(0.55 * d.a)); gr.addColorStop(0.7, col(0.18 * d.a)); gr.addColorStop(1, col(0));
      g.fillStyle = gr; g.beginPath(); g.arc(d.x, d.y, d.r, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,' + (0.6 * d.a).toFixed(3) + ')'; g.beginPath(); g.arc(d.x - d.r * 0.35, d.y - d.r * 0.35, Math.max(0.6, d.r * 0.22), 0, Math.PI * 2); g.fill(); });
    // a soft flash now and then in a storm
    if (kind === 'storm') { if (flash <= 0 && Math.random() < 0.0025 * dt) flash = 1; if (flash > 0) { g.fillStyle = 'rgba(235,240,255,' + (0.22 * flash).toFixed(3) + ')'; g.fillRect(0, 0, w, h); flash -= 0.06 * dt; } }
    // leaves in the wind
    L.forEach((l) => { l.x += l.vx * dt; l.y += Math.sin(t / 700 + l.ph) * 0.8 * dt; l.r += 0.05 * dt; if (l.x > w + 20) { l.x = -20; l.y = Math.random() * h; } leaf(l.x, l.y, l.r, 0.75); });
    // fog: two slow bands of haze
    if (kind === 'fog') for (let i = 0; i < 2; i++) { const y = h * (0.45 + i * 0.25), off = ((t / (60 + i * 30)) % w); const gr = g.createLinearGradient(0, y - 80, 0, y + 80);
      gr.addColorStop(0, 'rgba(225,230,234,0)'); gr.addColorStop(0.5, 'rgba(225,230,234,' + (0.22 - i * 0.06) + ')'); gr.addColorStop(1, 'rgba(225,230,234,0)'); g.fillStyle = gr; g.fillRect(-off, y - 80, w * 2, 160); }
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; if (cv) { cv.remove(); cv = null; g = null; } };
  // called by the app on each idle paint: o = { on, style, kind, tod, lite }
  window.TCWxFx = (o) => {
    const host = document.getElementById('tcidleL');
    if (!o || !o.on || !host) { stop(); return; }
    if (!cv || cv.parentNode !== host) { stop(); cv = document.createElement('canvas'); cv.id = 'idlefx'; cv.setAttribute('aria-hidden', 'true');
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3'; const tap = host.querySelector('.tap'); host.insertBefore(cv, tap || null); g = cv.getContext('2d'); kind = ''; }
    const w = Math.round(host.clientWidth || innerWidth), h = Math.round(host.clientHeight || innerHeight); let re = false;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; re = true; }
    if (o.kind !== kind || o.tod !== tod || o.style !== style || !!o.lite !== lite || re) { kind = o.kind || 'clear'; tod = o.tod || 'day'; style = o.style || ''; lite = !!o.lite; seed(); }
    if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  };
})();
