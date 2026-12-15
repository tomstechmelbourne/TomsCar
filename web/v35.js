/* Tom's Car 0.9.35 — looks and small helpers:
   #409 tabs: smaller round tabs, they fold to small icons after 10 s without a touch; #427 more room between a tab label and the next tab;
   #410 seven glossy 3D bar colours (light ones with dark text, dark ones with white text and a shadow, never washed out);
   #425 the Christmas lights round the music bar are switched off once (0.9.33 saved them as "on");
   #404 the Australian road sign look as big as the two boxes beside it. */
(function () {
  var Q = 'html:not(#q1):not(#q2) body:not(#q3):not(#q4):not(#q5):not(#q6)';
  var css = '';

  /* ---------- #410 glossy bar colours ---------- */
  var G = {
    g1: ['linear-gradient(180deg,#5FE3D6 0%,#1BA9A0 46%,#0E7F79 54%,#16968E 100%)', '#0A5F5A', 0],
    g2: ['linear-gradient(180deg,#FFFFFF 0%,#EEF0F4 40%,#D3D8E0 52%,#F4F5F8 100%)', '#A9B2BE', 1],
    g3: ['linear-gradient(180deg,#7FB8FF 0%,#2F7BEA 45%,#1458C9 55%,#2569DA 100%)', '#0E3F94', 0],
    g4: ['linear-gradient(180deg,#5A6470 0%,#2A3038 46%,#14181D 54%,#2B3139 100%)', '#0B0D10', 0],
    g5: ['linear-gradient(180deg,#FFF6DD 0%,#F1D99A 42%,#D9B762 54%,#F3E2B0 100%)', '#B48E3A', 1],
    g6: ['linear-gradient(180deg,#B48BFF 0%,#7A4FE0 45%,#5A32C2 55%,#6C43D6 100%)', '#3C1F8C', 0],
    g7: ['linear-gradient(180deg,#8EE39A 0%,#2FAE4B 46%,#1C8A36 54%,#27A043 100%)', '#12602A', 0]
  };
  var BARS = ['.ckp', '#tcdevpill.rdp:not(.rds-txt):not(.rds-sign)', '.nvtop', '.gobox', '#tcbar.jbpill', '[role="menu"]'];
  Object.keys(G).forEach(function (k) {
    var g = G[k], light = g[2] === 1, ink = k === 'g2' ? '#16202A' : '#2A1C00';
    var sel = BARS.map(function (b) { return Q + '.bc-' + k + ' ' + b; }).join(',');
    sel += ',' + Q + '.bc-' + k + '.tbs-c .tab3:not([aria-pressed="true"])';
    css += sel + '{background:' + g[0] + '!important;color:' + (light ? ink : '#FFFFFF') + '!important;text-shadow:' + (light ? '0 1px 0 rgba(255,255,255,.75)' : '0 2px 3px rgba(0,0,0,.6)') + '!important;'
      + 'box-shadow:inset 0 2px 0 rgba(255,255,255,' + (light ? '1' : '.6') + '),inset 0 -4px 8px rgba(0,0,0,.22),0 0 0 1.5px ' + g[1] + ',0 10px 20px rgba(0,0,0,.3)!important;border:0!important}';
    if (light) {
      /* dark text on the light glossy colours — everything written inside the bars follows (icons in their own colours stay) */
      css += BARS.map(function (b) { return Q + '.bc-' + k + ' ' + b + ' :is(span,b,small,strong,em,div,label,input,p):not(.spsign):not(.spsign *):not(.samcar)'; }).join(',') + '{color:' + ink + '!important;text-shadow:0 1px 0 rgba(255,255,255,.7)!important;-webkit-text-fill-color:' + ink + '}';
      css += BARS.map(function (b) { return Q + '.bc-' + k + ' ' + b + ' input::placeholder'; }).join(',') + '{color:rgba(22,32,42,.7)!important;-webkit-text-fill-color:rgba(22,32,42,.7)}';
      css += BARS.map(function (b) { return Q + '.bc-' + k + ' ' + b + ' svg:not(.keepc)'; }).join(',') + '{color:' + ink + '}';
    }
    css += Q + '.bc-' + k + '.tbs-c .tab3[aria-pressed="true"]{background:linear-gradient(180deg,#FFB64A,#E8901C)!important;color:#2A1A00!important}';
  });

  /* ---------- #409 / #427 tabs ---------- */
  var TB = Q + '.tbs-b.tabs-v:not(.tabs-mini) .tabrow';
  css += TB + '{gap:12px!important}';
  css += TB + ' .tab3{gap:4px!important;width:96px!important}';
  css += TB + ' .tab3 .tbic{width:24px!important;height:24px!important;padding:11px!important}';
  css += TB + ' .tab3 .tbl{font-size:11.5px!important;padding:2px 7px!important;max-width:94px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
  css += Q + '.tbs-b:not(.tabs-mini) .tabrow{gap:12px!important}';
  /* folded: icons only, smaller, labels hidden; a touch unfolds */
  css += Q + '.tabfold.tc35fold .tabrow .tab3 .tbl{display:none!important}';
  css += Q + '.tabfold.tc35fold.tbs-b .tabrow .tab3{width:auto!important;gap:0!important}';
  css += Q + '.tabfold.tc35fold.tbs-b .tabrow .tab3 .tbic{width:20px!important;height:20px!important;padding:9px!important}';
  css += Q + '.tabfold.tc35fold.tbs-c .tabrow .tab3{width:auto!important;min-width:0!important;padding:9px!important;border-radius:50%!important;gap:0!important}';
  css += Q + '.tabfold.tc35fold .tabrow{gap:8px!important;transition:gap .25s}';
  css += Q + '.tabfold .tabrow .tab3 .tbic{transition:padding .25s,width .25s,height .25s}';

  /* ---------- #404 the Australian road sign as big as the boxes beside it ---------- */
  css += Q + ' #tcdevpill.rds-sign{padding:0!important;border-radius:16px!important;background:transparent!important;box-shadow:none!important}';
  css += Q + ' #tcdevpill.rds-sign .aussign{width:100%!important;max-width:none!important;height:100%!important;box-sizing:border-box;justify-content:center!important;gap:12px!important;padding:6px 18px!important;border-radius:14px!important;box-shadow:inset 0 0 0 3px #F4F4F4,inset 0 0 0 4.5px rgba(0,0,0,.35),0 8px 18px rgba(0,0,0,.3)!important;background:linear-gradient(180deg,#118048,#0B6E3A 55%,#085C30)!important}';
  css += Q + ' #tcdevpill.rds-sign .aussign > span:last-child{align-items:center;min-width:0;max-width:100%}';
  css += Q + ' #tcdevpill.rds-sign .aussign > span:last-child > span:first-child{font-size:clamp(17px,calc(var(--tcsignw,400px) / 13),30px)!important;font-weight:800!important;letter-spacing:.2px;max-width:100%}';
  css += Q + ' #tcdevpill.rds-sign .aussign .signsub{font-size:13px!important}';
  css += Q + ' #tcdevpill.rds-sign .aussign > span:first-child:not(:last-child){font-size:16px!important;padding:2px 8px!important}';

  /* ---------- #406 the "rồi …" line inside the turn panel ---------- */
  css += Q + ' .nvtop.nvth{align-items:flex-start!important;padding-top:10px!important;padding-bottom:16px!important;border-radius:28px!important}';
  css += Q + ' .nvtop.nvth .nvbic{margin-top:2px}';
  css += Q + ' .nvtop .nvthen{display:flex;align-items:center;gap:6px;margin:5px 0 0 -64px;padding-top:5px;border-top:1px solid rgba(255,255,255,.28);font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;min-width:0}';
  css += Q + ' .nvtop .nvthen .nvthl{overflow:hidden;text-overflow:ellipsis;min-width:0}';
  css += Q + ':is(.nvk-chrome) .nvtop .nvthen{border-top-color:rgba(0,0,0,.25)}';
  css += Q + ' .nvtop.nvth .nvbar{bottom:6px!important}';

  /* ---------- #411 the weather bar in 3D, following the real weather ---------- */
  css += Q + '.tcwx3d .samwx .samL,' + Q + '.tcwx3d .samwx .samR{text-shadow:0 2px 4px rgba(0,0,0,.75),0 0 2px rgba(0,0,0,.6)!important}';
  css += Q + '.tcwx3d .samwx :is(.samL,.samR) :is(span,b,small):not(.samcar){color:#FFFFFF!important;-webkit-text-fill-color:#FFFFFF}';
  css += Q + '.tcwx3d .samwx .samic{display:none!important}';
  var W3 = { t: 0, last: 0, cl: null };
  var rg = function (g, x, y, r, a, b, c) { var q = g.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); q.addColorStop(0, a); q.addColorStop(.6, b); q.addColorStop(1, c); return q; };
  var cloud = function (g, x, y, k, dark, al) {
    g.save(); g.globalAlpha = al == null ? 1 : al;
    var A = dark ? ['#9AA6B4', '#5D6876', '#38414C'] : ['#FFFFFF', '#E7EDF3', '#B3C1CE'];
    g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(x + 26 * k, y + 22 * k, 40 * k, 7 * k, 0, 0, 6.283); g.fill();
    [[0, 0, 18], [22, -9, 23], [46, 2, 16], [26, 6, 18]].forEach(function (c) { g.fillStyle = rg(g, x + c[0] * k, y + c[1] * k, c[2] * k, A[0], A[1], A[2]); g.beginPath(); g.arc(x + c[0] * k, y + c[1] * k, c[2] * k, 0, 6.283); g.fill(); });
    g.restore();
  };
  var sun = function (g, x, y, r, rot) {
    g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = 'rgba(255,196,26,.85)'; g.lineWidth = r * .16; g.lineCap = 'round';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; g.beginPath(); g.moveTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * 1.3); g.lineTo(Math.cos(a) * r * 1.7, Math.sin(a) * r * 1.7); g.stroke(); }
    g.restore();
    g.fillStyle = rg(g, x, y, r, '#FFFBD0', '#FFD23A', '#F08A00'); g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x - r * .35, y - r * .4, r * .35, r * .2, -.4, 0, 6.283); g.fill();
  };
  var draw3 = function (ts) {
    requestAnimationFrame(draw3);
    if (!document.body || !document.body.classList.contains('tcwx3d') || document.body.classList.contains('tc36wx') || window.__idleOn) return;   /* 0.9.36: v36.js draws the Samsung-style scene */
    if (window.__tcHot && W3.last && ts - W3.last < 5000) return;   /* hot phone: one frame every 5 s */
    var cv = document.getElementById('wxmini'), ws = window.__wxState || {}; if (!cv) return;
    var drive = !!ws.drive, gap = ts - W3.last; if (gap < (drive ? 66 : 33)) return; W3.last = ts;
    W3.t += Math.min(80, gap) * (drive ? 0.35 : 1);
    var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = Math.max(60, Math.round(r.width * dpr)), h = Math.max(30, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var g = cv.getContext('2d'), t = W3.t, k = h / 112;
    var kind = ws.kind || 'cloudy', night = ws.tod === 'night' || kind === 'night', part = kind === 'cloudy' && ws.wcode != null && ws.wcode <= 2;
    var wet = kind === 'rain' || kind === 'drizzle' || kind === 'storm', windy = !!ws.wind;
    var sky = kind === 'storm' ? ['#3A4352', '#232A35'] : wet ? ['#6F7F90', '#4A5868'] : kind === 'fog' ? ['#9AA6AE', '#C3CACF'] : night ? ['#14284A', '#0B1730'] : kind === 'cloudy' && !part ? ['#6F8FAE', '#4F6F8E'] : ws.tod === 'dawn' || ws.tod === 'dusk' ? ['#5B6FA3', '#E8A48A'] : ['#5DB6FF', '#2E86E8'];
    var bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, sky[0]); bg.addColorStop(1, sky[1]); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    var cx = w * 0.5, cy = h * 0.5;
    if (night && !wet && kind !== 'fog') {
      for (var i = 0; i < 26; i++) { var sx = ((i * 97) % 100) / 100 * w, sy = ((i * 37) % 90) / 100 * h; g.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t / 900 + i)); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sx, sy, (i % 3 ? 1.3 : 2.1) * dpr, 0, 6.283); g.fill(); }
      g.globalAlpha = 1; var my = cy + Math.sin(t / 2000) * 3 * k;
      g.fillStyle = rg(g, cx, my, 30 * k, '#FFFFF4', '#E9E6D3', '#B8B49E'); g.beginPath(); g.arc(cx, my, 30 * k, 0, 6.283); g.fill();
      g.fillStyle = 'rgba(160,155,130,.55)'; [[-9, -7, 5], [8, 9, 7], [10, -10, 3.5]].forEach(function (c) { g.beginPath(); g.arc(cx + c[0] * k, my + c[1] * k, c[2] * k, 0, 6.283); g.fill(); });
      if (kind === 'cloudy') cloud(g, cx - 10 * k + Math.sin(t / 4000) * 30 * k, cy + 12 * k, k * 0.9, false, 0.85);
    } else if (kind === 'clear') { sun(g, cx, cy, 30 * k, t / 3000); }
    else if (kind === 'cloudy') {
      if (part) sun(g, cx + 30 * k, cy - 10 * k, 24 * k, t / 3000);
      cloud(g, cx - 40 * k + Math.sin(t / 4500) * 30 * k, cy + 4 * k, k, false);
      if (!part) cloud(g, cx + 20 * k + Math.sin(t / 5200 + 1) * 34 * k, cy - 12 * k, k * 0.8, false, 0.9);
    } else if (kind === 'fog') {
      for (var f = 0; f < 4; f++) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(((t / 60 + f * 120) % (w + 200)) - 100, h * (0.3 + f * 0.17), 110 * k, 9 * k, 0, 0, 6.283); g.fill(); }
    }
    if (wet) {
      cloud(g, cx - 50 * k + Math.sin(t / 4800) * 20 * k, cy - 2 * k, k, true);
      cloud(g, cx + 10 * k + Math.sin(t / 5600 + 2) * 20 * k, cy - 6 * k, k * 0.9, true);
      g.strokeStyle = 'rgba(191,227,255,.85)'; g.lineWidth = 2.6 * k; g.lineCap = 'round'; var n = kind === 'drizzle' ? 14 : 26;
      for (var d = 0; d < n; d++) { var dx = ((d * 53) % 100) / 100 * w, sp = kind === 'drizzle' ? 0.06 : 0.12, dy = ((t * sp + d * 29) % (h + 40)) - 20; g.beginPath(); g.moveTo(dx - dy * 0.12, dy); g.lineTo(dx - dy * 0.12 - 4 * k, dy + (kind === 'drizzle' ? 9 : 15) * k); g.stroke(); }
      if (kind === 'storm') { var ph = (t % 4000) / 4000; if (ph > 0.86 && ph < 0.93) { g.fillStyle = 'rgba(233,242,255,' + (ph < 0.89 ? .55 : .2) + ')'; g.fillRect(0, 0, w, h); }
        g.fillStyle = '#FFE45A'; g.strokeStyle = '#FFF7B0'; g.lineWidth = 2; var bx = cx + 10 * k, by = cy + 2 * k; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx - 14 * k, by + 24 * k); g.lineTo(bx - 1 * k, by + 24 * k); g.lineTo(bx - 10 * k, by + 46 * k); g.lineTo(bx + 17 * k, by + 16 * k); g.lineTo(bx + 4 * k, by + 16 * k); g.lineTo(bx + 13 * k, by); g.closePath(); g.fill(); g.stroke(); }
    }
    if (windy) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineCap = 'round';
      for (var s2 = 0; s2 < 6; s2++) { var y0 = h * (0.15 + s2 * 0.14), x0 = w + 120 - ((t * 0.32 + s2 * 140) % (w + 260)); g.lineWidth = (s2 % 2 ? 2.2 : 3) * k; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 50 * k, y0 - 8 * k, x0 + 100 * k, y0); g.quadraticCurveTo(x0 + 150 * k, y0 + 8 * k, x0 + 200 * k, y0); g.stroke(); } }
    /* darker edges behind the words (temperature on the left, the clock on the right) so they stay readable */
    var e1 = g.createLinearGradient(0, 0, w, 0); e1.addColorStop(0, 'rgba(6,14,26,.42)'); e1.addColorStop(0.3, 'rgba(6,14,26,0)'); e1.addColorStop(0.7, 'rgba(6,14,26,0)'); e1.addColorStop(1, 'rgba(6,14,26,.42)'); g.fillStyle = e1; g.fillRect(0, 0, w, h);
    var gl = g.createLinearGradient(0, 0, 0, h * 0.3); gl.addColorStop(0, 'rgba(255,255,255,.28)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, h * 0.3);
  };
  requestAnimationFrame(draw3);
  /* ---------- #421 tidy screen while driving ---------- */
  css += Q + '.tc35gon :is(#tcchiprow,#tcnavchips,[aria-label="Phóng to"],[aria-label="Thu nhỏ"],[aria-label^="Kiểu bản đồ"],[aria-label^="Ẩn app xuống"],.tlengT,.tlbatV){display:none!important}';
  /* ---------- #424 the main-screen quick-search row is one round button ---------- */
  css += Q + ' #tcchiprow{height:46px!important;justify-content:flex-start!important}';
  css += Q + ' #tcchiprow > div:first-child{display:none!important}';
  css += Q + ' #tcchiprow .chipmore{color:#FFFFFF}';
  /* ---------- #430 Flex Mode (Fold half folded): map on the top half, buttons + music on the bottom half ---------- */
  css += Q + '.tc35flex [data-fly="r"][data-zone]{top:calc(var(--tcfy,360px) + 14px)!important}';
  css += Q + '.tc35flex .tabrow{top:calc(var(--tcfy,360px) + 14px)!important}';
  css += Q + '.tc35flex :is(#tcchiprow,#tcnavchips,.tlengT,.tlbatV){display:none!important}';
  css += Q + '.tc35flex::after{content:"";position:fixed;left:0;right:0;top:calc(var(--tcfyv,50vh) - 1px);height:2px;background:rgba(251,176,64,.35);pointer-events:none;z-index:50}';
  /* ---------- #432 hot phone: effects paused ---------- */
  css += Q + '.tc35hot *{animation-play-state:paused!important}';
  /* ---------- #431 touch screens (not DeX with a mouse): bigger buttons ---------- */
  css += Q + '.tc35touch [data-fly="r"][data-zone] > *{min-width:56px!important;min-height:56px!important}';
  css += Q + '.tc35touch #tcbar .jbbtn{min-width:48px!important;min-height:48px!important}';
  css += Q + '.tc35touch .qnbtn{width:54px!important;height:54px!important}';
  /* ---------- #428 the Fold's outside screen (low and wide): only what matters while driving ---------- */
  css += Q + '.tc35cover :is(#tcdevpill,.tabrow,#tcchiprow,#tcnavchips,.tlengT,.tlbatV,[aria-label="Phóng to"],[aria-label="Thu nhỏ"],[aria-label^="Kiểu bản đồ"],[aria-label^="Ẩn app xuống"]){display:none!important}';
  var st = document.createElement('style'); st.id = 'tcv35'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  /* tabs fold after 10 s without a touch on them */
  var foldT = 0;
  var arm = function () { document.body.classList.remove('tc35fold'); clearTimeout(foldT); foldT = setTimeout(function () { if (document.body.classList.contains('tabfold')) document.body.classList.add('tc35fold'); }, 10000); };
  document.addEventListener('pointerdown', function (e) { if (e.target && e.target.closest && e.target.closest('.tabrow')) arm(); }, true);
  var boot = setInterval(function () { if (document.body) { clearInterval(boot); arm(); } }, 300);

  /* #421: over 20 km/h the screen gets tidy; it comes back after 10 s parked (under 5 km/h) */
  var gon = false, slowAt = 0;
  setInterval(function () { var u = window.__ui; if (!u || !document.body) return; var C = u.state.set || {}, L = u.state.live || {}, v = +(L.speed || 0), now = Date.now();
    var want = C.driveCompact !== false && (v > 20 || (gon && (v >= 5 || now - slowAt < 10000)));
    if (v >= 5) slowAt = now;
    if (want !== gon) { gon = want; document.body.classList.toggle('tc35gon', gon); if (gon && u.state.mpOpen) u.setState({ mpOpen: false }); }
  }, 1000);

  /* #430: the phone says where the fold is (Flex Mode) */
  window.tcFold = function (j) { try { var o = typeof j === 'string' ? JSON.parse(j) : j, k = window.__stageScale || 1, b = document.body; if (!b) return;
    b.classList.toggle('tc35flex', !!o.half); if (o.half && o.y) { b.style.setProperty('--tcfy', Math.round(o.y / k) + 'px'); b.style.setProperty('--tcfyv', Math.round(o.y) + 'px'); } } catch (e) {} };
  /* #431 a phone screen touched by hand gets bigger buttons (DeX with a mouse keeps its size); #432 heat; #433 rotation lock */
  var hotOn = false, rotSent = null, hotToast = 0;
  setInterval(function () { var u = window.__ui; if (!u || !document.body) return; var C = u.state.set || {}, L = u.state.live || {};
    document.body.classList.toggle('tc35cover', innerHeight < 520 && innerWidth > innerHeight * 1.6);
    document.body.classList.toggle('tc35touch', !L.dex && !!window.TCNative && matchMedia('(pointer: coarse)').matches);
    var hot = C.heatSave !== false && ((L.heat || 0) >= 3 || (L.batTemp || 0) >= 44), cool = (L.heat || 0) <= 1 && (L.batTemp || 0) < 41;
    if (hot && !hotOn) { hotOn = true; window.__tcHot = true; document.body.classList.add('tc35hot'); if (Date.now() - hotToast > 600000) { hotToast = Date.now(); try { u.toast('Máy đang nóng' + (L.batTemp ? ' (' + Math.round(L.batTemp) + '°C)' : '') + ' — tạm tắt hiệu ứng cho máy mát lại'); } catch (e) {} } }
    else if (hotOn && cool) { hotOn = false; window.__tcHot = false; document.body.classList.remove('tc35hot'); }
    var rl = C.rotLock || 'auto'; if (rl !== rotSent && !window.__TCPV) { rotSent = rl; try { window.TCN && window.TCN.call('rotLock', rl); } catch (e) {} }
  }, 2000);

  /* #425: switch the season look off once (Tom can switch it on again in Cài Đặt › Nhạc) */
  var mig = setInterval(function () {
    var u = window.__ui; if (!u || !u.setS) return; clearInterval(mig);
    try { if (!localStorage.getItem('tc-m35')) { u.setS('seasonOn', false); if ((u.state.set || {}).barCol === 'hh') u.setS('barCol', 'blue'); localStorage.setItem('tc-m35', '1'); } } catch (e) {}
  }, 500);
})();
