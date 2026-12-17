/* Tom's Car 0.9.38:
   #475 six more round-button sets · #476 "Độ đậm nền các thanh" really changes every bar (40–100 %), the words stay solid
   #477 six glossy / glass bar colours · #488 four raised styles for the three top bars
   (the second half of this file: #481 no idle screen in Cài Đặt, #483 drag the music panel, #484 two-line category row, #486 orange group titles, #482 resolution line) */
(function () {
  var Q = 'html:not(#q1):not(#q2) body:not(#q3):not(#q4):not(#q5):not(#q6):not(#q7):not(#q8):not(#q9)';
  var B = function (cls) { return Q.replace('body:', 'body.' + cls + ':'); };
  var css = '';
  var ui = function () { return window.__ui; };

  /* ---------- #476 / #477 bar colours drawn with the opacity Tom sets (--bxop 0.40–1.00); text keeps full strength ---------- */
  var mix = function (c, a) { return 'color-mix(in srgb,' + c + ' calc(var(--bxop,1) * ' + (a == null ? 100 : a) + '%),transparent)'; };
  var grad = function (deg, stops, a) { return 'linear-gradient(' + deg + 'deg,' + stops.map(function (s) { return mix(s[0], a) + ' ' + s[1] + '%'; }).join(',') + ')'; };
  var COL = {
    blue: grad(180, [['#3F86E6', 0], ['#2A75D8', 48], ['#1A58B0', 100]]),
    hl: grad(100, [['#7C84C4', 0], ['#709A8E', 100]], 97),
    tim: grad(180, [['#7A7EB0', 0], ['#555A8C', 100]]),
    ngoc: grad(180, [['#6FAEAA', 0], ['#4A8389', 100]]),
    g1: grad(180, [['#5FE3D6', 0], ['#1BA9A0', 46], ['#0E7F79', 54], ['#16968E', 100]]),
    g3: grad(180, [['#7FB8FF', 0], ['#2F7BEA', 45], ['#1458C9', 55], ['#2569DA', 100]]),
    g4: grad(180, [['#5A6470', 0], ['#2A3038', 46], ['#14181D', 54], ['#2B3139', 100]]),
    g6: grad(180, [['#B48BFF', 0], ['#7A4FE0', 45], ['#5A32C2', 55], ['#6C43D6', 100]]),
    g7: grad(180, [['#8EE39A', 0], ['#2FAE4B', 46], ['#1C8A36', 54], ['#27A043', 100]]),
    k1: grad(180, [['#3C424A', 0], ['#121418', 100]], 84),
    k2: grad(180, [['#3A3D42', 0], ['#0B0C0E', 52], ['#1A1C1F', 100]]),
    k3: grad(180, [['#2C6FA8', 0], ['#0D3B66', 52], ['#082A4A', 100]]),
    k4: grad(180, [['#A23A4A', 0], ['#6B1424', 52], ['#4A0C18', 100]]),
    k5: grad(180, [['#5F7A55', 0], ['#34492F', 52], ['#253522', 100]]),
    k6: grad(180, [['#5C468C', 0], ['#261A46', 100]], 86)
  };
  var GLASS = { k1: 1, k6: 1, hl: 1 };
  /* #477: the contrast of the white words on a bar colour, at an opacity, over a day map (dimmed when see-through) or a night map — worst stop of the gradient */
  window.tcBarContrast = function (key, op, night) { var str = COL[key] || ''; var a = /\* ([0-9.]+)%/.exec(str); a = (a ? +a[1] / 100 : 1) * op;
    var hex = str.match(/#[0-9A-Fa-f]{6}/g) || []; var bg = night ? '#1B2733' : (op < 0.95 ? '#6F6D6A' : '#E9E5DE');
    var lum = function (h) { var c = [1, 3, 5].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    var mixH = function (c) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(c.substr(i, 2), 16) * a + parseInt(bg.substr(i, 2), 16) * (1 - a)).toString(16)).slice(-2); }).join(''); };
    var worst = 99; hex.forEach(function (h) { var L1 = 1, L2 = lum(mixH(h)); var r = (L1 + 0.05) / (L2 + 0.05); if (r < worst) worst = r; }); return Math.round(worst * 10) / 10; };
  var BARS = ['#tcdevpill.rdp:not(.rds-txt):not(.rds-sign)', '.gobox', '.nvtop', '.nvb', '.arrdone', '#tcbar.jbpill', '[role="menu"]:not(.arrmenu)', '.etarow > .pnl', '.etarow > button', '.tlengT', '.tlbatV', '.pnl[data-hzcover="1"]'];
  Object.keys(COL).forEach(function (k) {
    var b = B('bc-' + k);
    var sel = BARS.map(function (x) { return b + ' ' + x; }).concat([b + ':not(.tc36wx) .samwx', b + '.tbs-b .tabrow .tab3:not([aria-pressed="true"]) .tbic', b + '.tbs-c .tabrow .tab3:not([aria-pressed="true"])']).join(',');
    css += sel + '{background:' + COL[k] + '!important;color:#FFFFFF!important;text-shadow:0 1px 3px rgba(0,0,0,.6)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -4px 8px rgba(0,0,0,.22),0 8px 18px rgba(0,0,0,.3)!important;border:0!important;' +
      (GLASS[k] ? '-webkit-backdrop-filter:blur(10px) saturate(1.2)!important;backdrop-filter:blur(10px) saturate(1.2)!important}' : '-webkit-backdrop-filter:none!important;backdrop-filter:none!important}');
  });
  /* low opacity: the words get a dark halo so they stay easy to read over the map */
  css += B('bx38lo') + ' :is(' + BARS.join(',') + ') :is(span,b,small,div,button){text-shadow:0 0 4px rgba(0,0,0,.85),0 1px 2px rgba(0,0,0,.9)!important}';
  /* 0.9.38 (#477): see-through bars over a light day map: what shows through is blurred and dimmed, so white words keep a contrast of 4.5 or more (CI measures it) */
  css += B('bx38dim') + ' :is(' + BARS.join(',') + ',.samwx){-webkit-backdrop-filter:blur(8px) brightness(.48) saturate(1.1)!important;backdrop-filter:blur(8px) brightness(.48) saturate(1.1)!important}';

  /* ---------- #475 six more round-button sets ---------- */
  var RB = function (k) { return B('ico-' + k) + ' .glr:not([aria-label^="Tốc độ"]):not(.spsam)'; };
  var ICO = {
    pl: ['radial-gradient(circle at 35% 28%,rgba(255,255,255,.95),rgba(200,230,255,.38) 45%,rgba(120,170,220,.38))', '#0D3550', 'inset 0 0 0 1.5px rgba(255,255,255,.9),0 5px 12px rgba(30,60,90,.38)', 1],
    gs: ['radial-gradient(circle at 38% 30%,#FFFFFF,#F1EEE8 55%,#D9D4CB)', '#2F3A40', '0 5px 12px rgba(60,50,40,.38),inset 0 -3px 6px rgba(0,0,0,.08),inset 0 2px 0 #fff', 0],
    vc: ['linear-gradient(160deg,#FFF3D6,#E3C58E 45%,#B8955A 75%,#E9D3A4)', '#3B2A0C', '0 5px 12px rgba(80,60,20,.42),inset 0 1px 0 #fff', 0],
    cg: ['linear-gradient(180deg,#FDFDFD 0%,#C9D0D6 45%,#7D8790 50%,#DFE4E8 100%)', '#101418', '0 5px 12px rgba(0,0,0,.42),inset 0 0 0 1px #fff', 0],
    nx: ['#0C1620', '#9FF2FF', 'inset 0 0 0 2px #3FE0FF,0 0 12px rgba(63,224,255,.7)', 0],
    tm: ['var(--bar37,linear-gradient(180deg,#5D9CF0,#2A75D8 50%,#1A58B0))', '#FFFFFF', 'inset 0 1px 0 rgba(255,255,255,.6),inset 0 -3px 6px rgba(0,0,0,.2),0 5px 12px rgba(10,40,90,.45)', 0]
  };
  Object.keys(ICO).forEach(function (k) { var v = ICO[k], s = RB(k);
    css += s + '{background:' + v[0] + '!important;color:' + v[1] + '!important;box-shadow:' + v[2] + '!important;' + (v[3] ? '-webkit-backdrop-filter:blur(10px)!important;backdrop-filter:blur(10px)!important' : '-webkit-backdrop-filter:none!important;backdrop-filter:none!important') + '}';
    css += s + ' svg{color:' + v[1] + ';stroke:currentColor;filter:none}' + s + ' svg [stroke]:not([stroke="none"]){stroke:' + v[1] + '!important}' + s + ' svg [fill]:not([fill="none"]){fill:' + v[1] + '!important}'; });
  /* Gốm Sứ keeps a colour per job, like the demo */
  css += RB('gs') + '[aria-label^="Thoát"] svg [stroke]:not([stroke="none"]){stroke:#C0392B!important}' + RB('gs') + '[aria-label^="Về vị trí"] svg [stroke]:not([stroke="none"]){stroke:#1F6FB5!important}';

  /* ---------- #488 the three top bars as raised blocks ---------- */
  var TOP = ['.samwx', '#tcdevpill.rdp:not(.rds-sign)', '.gobox'];
  var RAISE = 'inset 0 2px 0 rgba(255,255,255,.5),inset 0 -4px 0 rgba(0,0,0,.28),0 5px 0 rgba(0,0,0,.30),0 12px 20px rgba(0,0,0,.32)';
  var T = function (cls, i) { return B('tb38-' + cls) + ' #ui ' + TOP[i]; };
  var ALL = function (cls) { return TOP.map(function (x, i) { return T(cls, i); }).join(','); };
  css += ALL('card') + '{border-radius:18px!important;box-shadow:' + RAISE + ',inset 0 0 0 1px rgba(255,255,255,.35)!important}';
  css += ALL('strip') + '{box-shadow:' + RAISE + '!important}';
  css += T('strip', 0) + '{border-radius:999px 8px 8px 999px!important}' + T('strip', 1) + '{border-radius:8px!important}' + T('strip', 2) + '{border-radius:8px 999px 999px 8px!important}';
  css += ALL('chrome') + '{box-shadow:0 0 0 3px #DFE4E8,0 0 0 4.5px #7D8790,inset 0 2px 0 rgba(255,255,255,.5),inset 0 -4px 0 rgba(0,0,0,.25),0 7px 0 rgba(0,0,0,.25),0 14px 22px rgba(0,0,0,.32)!important}';
  /* Hai tầng: the clock bar already shows the date + lunar date and the road bar the suburb / heading, so the second line goes under "Đi đâu?" */
  css += ALL('two') + '{border-radius:18px!important;box-shadow:' + RAISE + '!important}';
  css += T('two', 2) + '::after{content:var(--t38c,"")!important;position:absolute!important;left:44px!important;right:120px!important;top:auto!important;bottom:5px!important;height:auto!important;width:auto!important;background:none!important;box-shadow:none!important;border:0!important;opacity:1!important;transform:none!important;font-size:11px;line-height:13px;font-weight:600;color:#FFD08A;text-shadow:0 1px 2px rgba(0,0,0,.7);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;z-index:2}';
  css += T('two', 2) + ' input{padding-bottom:10px!important}';

  var q = function (s) { return JSON.stringify(String(s || '')); };
  var paint = function () {
    var b = document.body; if (!b) return; var u = ui(); var C = (u && u.state && u.state.set) || {};
    var op = parseFloat(b.style.getPropertyValue('--bxop')) || 1; b.classList.toggle('bx38lo', op < 0.72);
    var night = /\btod-(night|dusk)\b/.test(b.className); b.classList.toggle('bx38dim', op < 0.95 && !night);
    if (C.topBox !== 'two') return;
    var top = null; try { (window.NAV && NAV.habList ? NAV.habList() : []).forEach(function (h) { if (h.name && (!top || h.n > top.n)) top = h; }); } catch (e) {}
    var c = top ? 'Hay tới: ' + top.name : 'Bấm để tìm chỗ muốn đi';
    b.style.setProperty('--t38c', q(c));
  };
  setInterval(paint, 1500); setTimeout(paint, 600);

  /* ---- #481: no idle screen while Cài Đặt or an editing panel is open; the idle-style preview is a small window ---- */
  window.__tcEditOpen = function () {
    if (document.body.classList.contains('arranging')) return true;
    var q = document.querySelectorAll('[role="dialog"], #tcmpv, .tc36sh, .v36sheet');
    for (var i = 0; i < q.length; i++) { var r = q[i].getBoundingClientRect(); if (r.width > 40 && r.height > 40 && q[i].id !== 'tcidleL') return true; }
    return false; };
  css += 'body.idle38pv #tcidleL{inset:auto!important;right:18px!important;bottom:18px!important;width:min(42vw,560px)!important;height:calc(min(42vw,560px) * 0.5625)!important;border-radius:18px;pointer-events:none;box-shadow:0 18px 50px rgba(0,0,0,.55),0 0 0 2px rgba(251,176,64,.9)}' +
    'body.idle38pv #tcidleL .tap{display:none}';
  var pvWas = document.body.classList.contains('idle38pv');
  setInterval(function () { var u = window.__ui, on = !!(u && u.state && u.state.pvIdle && u.state.scr === 'settings');
    if (on !== pvWas) { pvWas = on; document.body.classList.toggle('idle38pv', on); setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }, 30); } }, 150);

  /* ---- #482: 2K / 4K screens ---- */
  var resInfo = function () { var d = window.devicePixelRatio || 1, w = Math.round((screen.width || innerWidth) * d), h = Math.round((screen.height || innerHeight) * d), L = Math.max(w, h), S2 = Math.min(w, h);
    var name = L >= 3800 ? '4K' : L >= 2500 ? '2K' : L >= 1900 ? 'Full HD' : 'HD'; return { w: L, h: S2, name: name, dpr: d }; };
  var applyRes = function () { var r = resInfo(); window.__tcHiRes = r.w >= 2400; document.body.classList.toggle('res2k', r.w >= 2400 && r.w < 3800); document.body.classList.toggle('res4k', r.w >= 3800); };
  applyRes(); window.addEventListener('resize', applyRes);
  window.tcResLine = function () { var r = resInfo(); return r.w + ' × ' + r.h + ' · ' + r.name + (window.__tcHiRes ? ' · đang vẽ nét cao' : ''); };

  /* ---- #486: group titles in the station list are an orange strip with a station count ---- */
  css += Q + ' #tcmp .mprow[data-hdr="1"]{background:#FBB040!important;border-radius:10px!important;padding:7px 12px!important;margin-top:6px;min-height:0!important;box-shadow:0 2px 6px rgba(0,0,0,.25)}' +
    Q + ' #tcmp .mprow[data-hdr="1"] .mptile{display:none!important}' +
    Q + ' #tcmp .mprow[data-hdr="1"] button{color:#2A1A00!important;cursor:default}' +
    Q + ' #tcmp .mprow[data-hdr="1"] button > span:first-child{color:#2A1A00!important;font-size:14px!important;letter-spacing:.4px}' +
    Q + ' #tcmp .mprow[data-hdr="1"] button > span + span{display:none!important}';

  /* ---- #484: no orange ‹ › arrows; parked → the tab row wraps onto 2 lines, driving → 1 line that slides ---- */
  var QP = Q.replace('body:', 'body:not(.drv38):');
  css += '#tc33ar{display:none!important}' +
    QP + ' #tcmp .mptabs{flex-wrap:wrap!important;overflow:visible!important;-webkit-mask-image:none!important;mask-image:none!important;row-gap:4px!important;height:auto!important;max-height:none!important}' +
    QP + ' #tcmp .mptabs > *{flex-shrink:0}' +
    QP + ' #tcmp .mptab{padding:0 7px!important}' +
    QP.replace('body:', 'body.tabs38s:') + ' #tcmp .mptab{padding:0 5px!important;font-size:12px!important;letter-spacing:-.1px}';
  /* still more than 2 lines (narrow screen) → a little tighter, so it fits on 2 */
  setInterval(function () { var r = document.querySelector('#tcmp .mptabs'), b = document.body; if (!r || !r.offsetParent || b.classList.contains('drv38')) return;
    var tops = {}; Array.prototype.forEach.call(r.children, function (c) { if (c.offsetParent) tops[Math.round(c.offsetTop / 8)] = 1; }); var n = Object.keys(tops).length;
    if (n > 2 && !b.classList.contains('tabs38s')) b.classList.add('tabs38s'); else if (n <= 1 && b.classList.contains('tabs38s')) b.classList.remove('tabs38s'); }, 600);
  setInterval(function () { var L = window.__lastLive, d = !!(L && (L.speed || 0) >= 8) || !!(window.NAV && window.NAV.st && window.NAV.st.active);
    if (document.body.classList.contains('drv38') !== d) document.body.classList.toggle('drv38', d); }, 1000);

  /* ---- #483: drag the music / radio / podcast panel anywhere by its ⠿ handle; kept inside the screen; remembered per screen
     (DeX, Fold8 inside, Fold8 outside); double-tap the handle → back to where it normally sits ---- */
  var scrKey = function () { return 'tc-p38-' + Math.round(innerWidth / 40) + 'x' + Math.round(innerHeight / 40); };
  var pos = { x: 0, y: 0 };
  var loadPos = function () { try { var o = JSON.parse(localStorage.getItem(scrKey()) || 'null'); pos = o && isFinite(o.x) ? o : { x: 0, y: 0 }; } catch (e) { pos = { x: 0, y: 0 }; } };
  var savePos = function () { try { if (pos.x || pos.y) localStorage.setItem(scrKey(), JSON.stringify(pos)); else localStorage.removeItem(scrKey()); } catch (e) {} };
  var setVars = function () { var b = document.body.style; b.setProperty('--p38x', pos.x + 'px'); b.setProperty('--p38y', pos.y + 'px'); };
  loadPos(); setVars(); window.addEventListener('resize', function () { loadPos(); setVars(); });
  css += Q + ' #tcmp{translate:var(--p38x,0px) var(--p38y,0px)}' +
    Q + ' #tcmp .p38h{flex-shrink:0;width:64px;height:26px;border-radius:13px;background:rgba(255,255,255,.14);color:#E8F1F6;font:700 15px/26px sans-serif;text-align:center;cursor:grab;touch-action:none;user-select:none;letter-spacing:1px}' +
    Q + ' #tcmp .p38h:hover{background:rgba(251,176,64,.35)}' + Q + ' #tcmp .p38h.on{cursor:grabbing;background:rgba(251,176,64,.7);color:#2A1A00}' +
    Q.replace('body:', 'body.tc35touch:') + ' #tcmp .p38h{width:72px;height:34px;border-radius:17px;line-height:34px}';
  var panel = function () { var p = document.getElementById('tcmp'); return p && p.offsetParent ? p : null; };
  var k = function () { return window.__stageScale || 1; };
  /* keep the whole panel on screen: limit the offset so its box stays inside the window */
  var clamp = function () { var p = panel(); if (!p) return; var r = p.getBoundingClientRect(), s = k(), m = 6, dx = 0, dy = 0;
    if (r.left < m) dx = m - r.left; else if (r.right > innerWidth - m) dx = innerWidth - m - r.right;
    if (r.top < m) dy = m - r.top; else if (r.bottom > innerHeight - m) dy = innerHeight - m - r.bottom;
    if (dx || dy) { pos.x = Math.round(pos.x + dx / s); pos.y = Math.round(pos.y + dy / s); setVars(); } };
  var drag = null, lastTap = 0, hd = null;
  var reset = function () { pos = { x: 0, y: 0 }; setVars(); savePos(); };
  document.addEventListener('pointerdown', function (e) { var h = e.target && e.target.closest && e.target.closest('#tcmp .p38h'); if (!h) return;
    e.preventDefault(); e.stopPropagation(); var now = Date.now();
    if (now - lastTap < 350) { reset(); lastTap = 0; return; } lastTap = now;
    hd = h; drag = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }; h.classList.add('on'); try { h.setPointerCapture(e.pointerId); } catch (er) {} }, true);
  document.addEventListener('pointermove', function (e) { if (!drag) return; var s = k(); pos.x = Math.round(drag.px + (e.clientX - drag.x) / s); pos.y = Math.round(drag.py + (e.clientY - drag.y) / s); setVars(); clamp(); }, true);
  var end = function () { if (!drag) return; drag = null; if (hd) hd.classList.remove('on'); clamp(); savePos(); };
  document.addEventListener('pointerup', end, true); document.addEventListener('pointercancel', end, true);
  document.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('#tcmp .p38h')) { e.stopPropagation(); e.preventDefault(); } }, true);
  setInterval(function () { if (!drag) clamp(); }, 300);
  window.tcPanelPos = function () { return { x: pos.x, y: pos.y, key: scrKey() }; };

  /* ---- #487: a station logo that arrives later goes straight into the list (no waiting for the next refresh) ---- */
  var logoQ = {}, logoT = 0;
  window.tcLogo = function (j) { try { var o = typeof j === 'string' ? JSON.parse(j) : j; if (!o || !o.n || !o.img) return; logoQ[o.n] = o.img; } catch (e) { return; }
    clearTimeout(logoT); logoT = setTimeout(function () { var u = window.__ui; if (!u || !u.state) return; var L = u.state.musL || {}, out = {}, hit = false;
      Object.keys(L).forEach(function (kk) { var a = L[kk]; if (Array.isArray(a) && a.some(function (r) { return r && logoQ[r.n] && r.img !== logoQ[r.n]; })) { hit = true; out[kk] = a.map(function (r) { return r && logoQ[r.n] ? Object.assign({}, r, { img: logoQ[r.n] }) : r; }); } else out[kk] = a; });
      logoQ = {}; if (hit) u.setState({ musL: out }); }, 500); };

  /* =================================== MAP (#489 #490 #495 #497) =================================== */
  var cfg = function (k, d) { var u = window.__ui, S = u && u.state && u.state.set; return S && S[k] !== undefined ? S[k] : d; };
  var LSg = function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var LSs = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var toast = function (t) { var u = window.__ui; try { if (u && u.toast) u.toast(t); } catch (e) {} };
  var isApp = function () { return !!(window.TCNative && window.TCNative.call); };

  /* ---- #497: how new the map data is (shown in Cài Đặt › Bản Đồ) ---- */
  var dmy = function (s) { var m = /^(\d{4})-?(\d{2})-?(\d{2})/.exec(String(s || '')); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; };
  var TJ = { tiles: null, at: 0 };
  var tileJson = function () { if (TJ.tiles && Date.now() - TJ.at < 6 * 3600e3) return Promise.resolve(TJ.tiles);
    return fetch('https://tiles.openfreemap.org/planet').then(function (r) { return r.json(); }).then(function (j) { var t = j && j.tiles && j.tiles[0]; if (!t) throw new Error('tilejson');
      TJ.tiles = t; TJ.at = Date.now(); var m = /planet\/(\d{8})/.exec(t); if (m) LSs('tc-mapdate-ofm', m[1]); return t; }); };
  setTimeout(function () { tileJson().catch(function () {}); }, 20000);
  window.tcMapDates = function () { var a = dmy(LSg('tc-mapdate-ofm', '')), b = dmy(LSg('tc-mapdate-osrm', ''));
    return 'Bản đồ ' + (a || 'chưa rõ') + ' · Tìm đường ' + (b || 'chưa rõ'); };

  /* ---- #497: "Báo bản đồ sai" → kept with the time, the place and the route, sent along with Gửi Nhật Ký cho Claude ---- */
  window.tcMapBadN = function () { return LSg('tc-mapbad', []).length; };
  window.tcMapBad = function (note) { var L = window.__lastLive || {}, N = window.NAV, S = N && N.st, R = S && S.route;
    var it = { t: new Date().toISOString(), lat: L.lat != null ? +(+L.lat).toFixed(5) : null, lon: L.lon != null ? +(+L.lon).toFixed(5) : null, place: L.place && (L.place.suburb || L.place.name) || '',
      dest: S && S.dest ? (S.dest.name || '') : '', src: R ? (R.src || '') : '', km: R ? Math.round(R.dist / 100) / 10 : null, note: note || '' };
    var a = LSg('tc-mapbad', []); a.push(it); if (a.length > 60) a = a.slice(-60); LSs('tc-mapbad', a);
    try { N && N.logEvt && N.logEvt('map-wrong', it.lat + ',' + it.lon + ' ' + it.dest); } catch (e) {}
    toast('Đã ghi chỗ bản đồ sai' + (it.place ? ' (' + it.place + ')' : '') + ' — gửi kèm khi bấm Gửi Nhật Ký cho Claude'); try { window.__ui.forceUpdate && window.__ui.forceUpdate(); } catch (e) {} };

  /* ---- #489: map pieces along a long route are fetched ahead; the phone keeps them (MapCache.kt), so the map still shows with no signal ---- */
  var lon2x = function (lon, z) { return Math.floor((lon + 180) / 360 * Math.pow(2, z)); };
  var lat2y = function (lat, z) { var r = lat * Math.PI / 180; return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * Math.pow(2, z)); };
  var dkm = function (a, b) { var x = (b[1] - a[1]) * 111.32 * Math.cos(a[0] * Math.PI / 180), y = (b[0] - a[0]) * 110.57; return Math.sqrt(x * x + y * y); };
  var vecList = function (pts) { var set = {}, smp = [pts[0]], acc = 0;
    for (var i = 1; i < pts.length; i++) { acc += dkm(pts[i - 1], pts[i]); if (acc > 1.2) { smp.push(pts[i]); acc = 0; } } smp.push(pts[pts.length - 1]);
    for (var z = 8; z <= 14; z++) smp.forEach(function (p) { var x = lon2x(p[1], z), y = lat2y(p[0], z), r = z === 14 ? 1 : 0; for (var a2 = -r; a2 <= r; a2++) for (var b2 = -r; b2 <= r; b2++) set[z + '/' + (x + a2) + '/' + (y + b2)] = 1; });
    return Object.keys(set); };
  var PF = { key: '', busy: false, done: 0, total: 0 };
  window.tcVecPrefetch = function (pts, key) { if (PF.busy || !pts || pts.length < 2) return Promise.resolve(null); PF.busy = true; PF.key = key || ''; var t0 = Date.now();
    return tileJson().then(function (tpl) { var ks = vecList(pts); PF.done = 0; PF.total = ks.length; var i = 0, bad = 0;
      return new Promise(function (res) { var run = function () { if (i >= ks.length) return; var k = ks[i++].split('/');
          fetch(tpl.replace('{z}', k[0]).replace('{x}', k[1]).replace('{y}', k[2])).then(function (r) { if (!r.ok) bad++; return r.arrayBuffer(); }).catch(function () { bad++; })
            .then(function () { PF.done++; if (PF.done >= PF.total) res({ total: PF.total, bad: bad, s: Math.round((Date.now() - t0) / 1000) }); else run(); }); };
        for (var c = 0; c < 4; c++) run(); if (!ks.length) res({ total: 0, bad: 0 }); }); })
      .then(function (r) { PF.busy = false; try { window.NAV && window.NAV.logEvt && window.NAV.logEvt('offline-map', r ? r.total + ' pieces, ' + r.bad + ' failed' : ''); } catch (e) {} return r; })
      .catch(function () { PF.busy = false; return null; }); };
  window.tcVecStatus = function () { return PF.busy ? 'Đang tải bản đồ dọc đường ' + Math.round(PF.done / Math.max(1, PF.total) * 100) + '%' : ''; };
  /* the Road Trip button and the Adelaide corridor (NAV.prefetch) now keep the vector map too */
  var wrapPf = setInterval(function () { var N = window.NAV; if (!N || !N.prefetch || N.prefetch.__v38) return; var old = N.prefetch;
    N.prefetch = function (pts, onProg) { return old(pts, onProg).then(function (r) { if (isApp()) window.tcVecPrefetch(pts, 'rt'); return r; }); }; N.prefetch.__v38 = 1; clearInterval(wrapPf); }, 1000);
  setInterval(function () { var N = window.NAV, S = N && N.st, R = S && S.route; if (!R || !R.pts || !isApp()) return;
    var mode = cfg('offAuto', 'wifi'); if (mode === 'off' || R.dist < 40000 || PF.busy || PF.key === R.id) return;
    var cn = navigator.connection; if (navigator.onLine === false) return; if (mode === 'wifi' && !(cn && (cn.type === 'wifi' || cn.type === 'ethernet'))) return;
    window.tcVecPrefetch(R.pts, R.id); }, 15000);

  /* ---- #490: the cheapest station for Tom's fuel along the whole route, with how far off the road it is ---- */
  window.tcFuelRoute = function (R) { var N = window.NAV; if (!N || !N.fuelList || cfg('fuelRoute', true) === false) return null; R = R || (N.st && N.st.route); if (!R || !R.pts) return null;
    var t = (N.cfg && N.cfg.fuelType) || 'U91', L = N.fuelList() || [], best = null, cnt = 0;
    var ck = (R.id || '') + ':' + t + ':' + L.length; if (FR.k === ck) return FR.v;
    var la0 = 90, la1 = -90, lo0 = 180, lo1 = -180; R.pts.forEach(function (p) { if (p[0] < la0) la0 = p[0]; if (p[0] > la1) la1 = p[0]; if (p[1] < lo0) lo0 = p[1]; if (p[1] > lo1) lo1 = p[1]; });
    L.forEach(function (s) { var p = s[3] && s[3][t]; if (p == null || s[0] < la0 - 0.03 || s[0] > la1 + 0.03 || s[1] < lo0 - 0.04 || s[1] > lo1 + 0.04) return; var o = N.nearLine ? N.nearLine(R.pts, [s[0], s[1]], 2000) : null; if (!o) return; cnt++;
      var cost = p + o.d / 1000 * 2 * 1.2;   /* a detour counts: about 1.2 c/L per km there and back */
      if (!best || cost < best.cost) best = { cost: cost, p: p, name: s[2], lat: s[0], lon: s[1], off: Math.round(o.d / 100) / 10, km: Math.round(o.along / 1000) }; });
    FR.k = ck; FR.v = best ? Object.assign(best, { type: t, n: cnt }) : null; return FR.v; };
  var FR = { k: '', v: null };

  /* ---- #495: text the arrival time (SMS) to the people Tom picked; optional re-send when 15 minutes late ---- */
  var ETA = { key: '', eta: 0, sentAt: 0, lateSent: false };
  var hm = function (ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
  var etaNow = function () { var N = window.NAV, S = N && N.st, R = S && S.route; if (!S || !S.active || !R) return null; var rem = S.remainDur != null ? S.remainDur : (R.dur * ((S.remain || R.dist) / Math.max(1, R.dist)));
    return { at: Date.now() + rem * 1000, km: Math.round((S.remain || R.dist) / 100) / 10, dest: (S.dest && S.dest.name) || 'nơi tới' }; };
  var sendEta = function (late) { var to = cfg('etaTo', []) || [], e = etaNow(); if (!to.length) { window.tcEtaPick(); return false; } if (!e) { toast('Chưa chỉ đường nên chưa biết giờ tới'); return false; }
    var txt = (late ? 'Tom bị trễ một chút: ' : 'Tom đang trên đường tới ') + e.dest + ', dự kiến tới lúc ' + hm(e.at) + ' (còn ' + String(e.km).replace('.', ',') + ' km). — Tom\'s Car';
    to.forEach(function (x) { try { window.TCNative.call('reply', JSON.stringify({ key: 'sms:' + x.num, text: txt })); } catch (er) {} });
    ETA.key = (window.NAV.st.route || {}).id || ''; ETA.eta = e.at; ETA.sentAt = Date.now(); if (!late) ETA.lateSent = false;
    toast('📩 Đã nhắn giờ tới ' + hm(e.at) + ' cho ' + to.map(function (x) { return x.n; }).join(', ')); return true; };
  window.tcEtaSend = function () { return sendEta(false); };
  setInterval(function () { if (!ETA.sentAt || ETA.lateSent || !cfg('etaLate', false)) return; var N = window.NAV, S = N && N.st; if (!S || !S.active) { ETA.sentAt = 0; return; }
    var e = etaNow(); if (e && e.at - ETA.eta > 15 * 60000) { ETA.lateSent = true; sendEta(true); } }, 30000);
  /* the 📩 button, next to the turn panel while navigating */
  var eb = document.createElement('button'); eb.id = 'tc38eta'; eb.type = 'button'; eb.textContent = '📩'; eb.setAttribute('aria-label', 'Nhắn giờ tới bằng SMS'); eb.title = 'Nhắn giờ tới bằng SMS';
  eb.onclick = function (e) { e.stopPropagation(); sendEta(false); }; document.body.appendChild(eb);
  css += '#tc38eta{position:fixed;z-index:60;display:none;width:44px;height:44px;border-radius:22px;border:0;background:rgba(13,44,64,.92);font-size:21px;box-shadow:0 4px 14px rgba(0,0,0,.4);cursor:pointer}body.tc35touch #tc38eta{width:50px;height:50px;border-radius:25px}';
  setInterval(function () { var N = window.NAV, on = !!(N && N.st && N.st.active && cfg('etaTo', []).length && isApp()), tg = on && document.querySelector('#ui #tcspp');
    if (!on || !tg || !tg.offsetParent) { eb.style.display = 'none'; return; } var r = tg.getBoundingClientRect(), sz = eb.offsetWidth || 44; eb.style.display = 'block';
    eb.style.left = Math.round(r.left + r.width / 2 - sz / 2) + 'px'; eb.style.top = Math.round(r.top - sz - 12) + 'px'; }, 700);
  /* picking the people: a small sheet (name + number), kept in Cài Đặt */
  window.tcEtaPick = function () { var old = document.getElementById('tc38ep'); if (old) old.remove(); var to = (cfg('etaTo', []) || []).slice();
    var w = document.createElement('div'); w.id = 'tc38ep'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Người nhận giờ tới');
    var draw = function () { w.innerHTML = '<div class="b"><div class="h">📩 Người nhận giờ tới</div><div class="s">Chỉ những người Tom ghi ở đây mới nhận được tin</div>' +
      to.map(function (x, i) { return '<div class="r"><span>' + x.n.replace(/</g, '&lt;') + ' · ' + x.num.replace(/</g, '&lt;') + '</span><button data-del="' + i + '" aria-label="Bỏ">✕</button></div>'; }).join('') +
      '<div class="r"><input id="tc38en" placeholder="Tên (VD: Vợ)" maxlength="30"><input id="tc38eu" placeholder="Số điện thoại" inputmode="tel" maxlength="20"><button id="tc38ea">＋ Thêm</button></div>' +
      '<div class="f"><button id="tc38ex">Xong</button></div></div>'; };
    try { var ff = getComputedStyle(document.querySelector('#ui') || document.body).fontFamily; w.style.fontFamily = ff; } catch (e) {}
    draw(); document.body.appendChild(w);
    w.addEventListener('click', function (e) { var t = e.target; if (t === w || t.id === 'tc38ex') { w.remove(); return; }
      if (t.dataset && t.dataset.del != null) { to.splice(+t.dataset.del, 1); window.__ui.setS('etaTo', to.slice()); draw(); return; }
      if (t.id === 'tc38ea') { var n = (document.getElementById('tc38en').value || '').trim(), num = (document.getElementById('tc38eu').value || '').replace(/[^0-9+]/g, '');
        if (!n || num.length < 8) { toast('Nhập tên và số điện thoại'); return; } to.push({ n: n, num: num }); window.__ui.setS('etaTo', to.slice()); draw(); } }); };
  css += '#tc38ep{position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center}' +
    '#tc38ep .b{width:min(560px,92vw);background:#0D2C40;color:#E8F1F6;border-radius:18px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,.6);font-family:inherit}#tc38ep input,#tc38ep button{font-family:inherit}' +
    '#tc38ep .h{font-size:20px;font-weight:800;color:#FBB040}#tc38ep .s{font-size:13px;opacity:.8;margin:4px 0 12px}' +
    '#tc38ep .r{display:flex;gap:8px;align-items:center;margin:8px 0}#tc38ep .r span{flex:1;font-size:16px;min-width:0;overflow-wrap:anywhere}' +
    '#tc38ep input{flex:1;min-width:0;height:44px;border-radius:10px;border:1px solid #1E4A63;background:#071A26;color:#fff;padding:0 10px;font-size:15px}' +
    '#tc38ep button{min-height:44px;min-width:44px;border:0;border-radius:10px;background:#1E4A63;color:#fff;font-size:15px;font-weight:700;padding:0 12px;cursor:pointer}' +
    '#tc38ep #tc38ea,#tc38ep #tc38ex{background:#FBB040;color:#2A1A00}#tc38ep .f{display:flex;justify-content:flex-end;margin-top:12px}';

  var st = document.createElement('style'); st.id = 'tc-v38'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
