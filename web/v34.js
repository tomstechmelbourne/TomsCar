/* Tom's Car 0.9.34 — looks:
   #394 the round "Tìm nhanh" button under the magnifier tab and its row of quick buttons;
   #398 road name + lane arrows inside the turn panel at the top (the big green board is gone), and 4 panel looks
   besides the default one (Gương Chrome Bạc, Kính 3D Trong, Khối 3D Xanh Biển Đường, Gương Khói Đen) — every look
   keeps dark text on light glass or white text on a dark layer, so the text never washes out on a bright map. */
(function () {
  var Q = 'html:not(#q1):not(#q2) body:not(#q3):not(#q4):not(#q5):not(#q6)';
  var P = ' :is(.nvtop,.nvb)';
  var css = '';
  /* lane row + road name chip (all looks) */
  css += '.nvrn{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1px 8px;border-radius:6px;background:#14542E;box-shadow:inset 0 0 0 2px #FFFFFF,0 1px 3px rgba(0,0,0,.4);color:#FFFFFF;font-size:15px;font-weight:800;line-height:1.35;text-shadow:none}';
  css += '.nvln{display:flex;align-items:center;gap:4px;margin-top:5px;min-width:0;white-space:nowrap}';
  css += '.nvll{flex-shrink:0;font-size:12px;font-weight:800;letter-spacing:.3px;margin-right:3px}';
  css += '.nvlh{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:13px;font-weight:800;margin-left:4px}';
  css += '.nvlk{flex-shrink:0;width:32px;height:26px;border-radius:7px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.2);color:rgba(255,255,255,.8)}';
  css += '.nvlk.on{background:#FFFFFF;color:#14542E;box-shadow:0 1px 3px rgba(0,0,0,.3)}';
  css += '.nvlk svg{display:block}';
  /* panel layout with the lane row: text block at the top, icon stays left */
  css += Q + ' .nvtop.nvlane,' + Q + ' .nvtop.nvroad{align-items:flex-start!important;padding-top:10px!important;border-radius:28px!important}';
  css += Q + ' .nvtop.nvlane .nvbic,' + Q + ' .nvtop.nvroad .nvbic{margin-top:2px}';
  css += Q + ' .nvtop:is(.nvlane,.nvroad) .nvbar{bottom:6px!important}';
  css += Q + ' .nvtop.nvlane .nvln{margin-left:-64px}';   /* the lane row starts under the turn icon, so it has room for 4–6 lanes and the hint */
  /* default look: text shadow so white text stays clear on the light bar colours */
  css += Q + '.nvk-def' + P + '{text-shadow:0 1px 3px rgba(0,0,0,.6),0 0 1px rgba(0,0,0,.6)}';
  var look = function (k, day, night) {
    [[day, ''], [night, '.sam-night']].forEach(function (v) { var t = v[0], n = v[1];
      css += Q + '.nvk-' + k + n + P + ',' + Q + '.nvk-' + k + n + ' .nvtopthen{background:' + t.bg + '!important;box-shadow:' + t.sh + '!important;color:' + t.c + '!important;text-shadow:' + t.ts + '!important;' + (t.bf ? 'backdrop-filter:' + t.bf + '!important;-webkit-backdrop-filter:' + t.bf + '!important;' : '') + 'border:0!important}';
      css += Q + '.nvk-' + k + n + P + ' .nvtx :is(.tnum,.nvins,.nvll,.nvlh){color:inherit!important}';
      if (t.dark) {
        css += Q + '.nvk-' + k + n + P + ' .nvlk{background:rgba(0,0,0,.14);color:rgba(0,0,0,.5)}';
        css += Q + '.nvk-' + k + n + P + ' .nvlk.on{background:' + t.c + ';color:#FFFFFF}';
        css += Q + '.nvk-' + k + n + P + ' .nvbar{background:rgba(0,0,0,.2)!important}';
        css += Q + '.nvk-' + k + n + P + ' .nvbar > span{background:' + t.c + '!important}';
        css += Q + '.nvk-' + k + n + ' .nvtopthen svg path{stroke:' + t.c + '!important}';
      }
    });
  };
  look('chrome',
    { bg: 'linear-gradient(180deg,#FBFCFD 0%,#D3DAE0 42%,#9BA6AF 52%,#E4E9ED 100%)', sh: 'inset 0 0 0 2px rgba(255,255,255,.95),inset 0 -3px 6px rgba(0,0,0,.25),0 0 0 1.5px #7D8892,0 10px 20px rgba(0,0,0,.35)', c: '#10181E', ts: '0 1px 0 rgba(255,255,255,.8)', dark: true },
    { bg: 'linear-gradient(180deg,#C9D1D8 0%,#9AA5AE 45%,#6E7983 53%,#AEB8C0 100%)', sh: 'inset 0 0 0 2px rgba(255,255,255,.6),0 0 0 1.5px #59636C,0 10px 20px rgba(0,0,0,.5)', c: '#0B1116', ts: '0 1px 0 rgba(255,255,255,.5)', dark: true });
  look('glass',
    { bg: 'linear-gradient(150deg,rgba(24,36,52,.80),rgba(16,24,36,.86))', bf: 'blur(10px) saturate(1.2)', sh: 'inset 0 1.5px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.35),0 12px 24px rgba(0,0,0,.35)', c: '#FFFFFF', ts: '0 2px 4px rgba(0,0,0,.7)' },
    { bg: 'linear-gradient(150deg,rgba(52,66,84,.70),rgba(26,36,50,.78))', bf: 'blur(10px)', sh: 'inset 0 1.5px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.25),0 12px 24px rgba(0,0,0,.5)', c: '#FFFFFF', ts: '0 2px 4px rgba(0,0,0,.8)' });
  look('green',
    { bg: 'linear-gradient(180deg,#1E7A45,#11552E)', sh: 'inset 0 0 0 3px #FFFFFF,inset 0 6px 10px rgba(255,255,255,.18),inset 0 -8px 14px rgba(0,0,0,.3),0 12px 22px rgba(0,0,0,.35)', c: '#FFFFFF', ts: '0 2px 3px rgba(0,0,0,.5)' },
    { bg: 'linear-gradient(180deg,#155A33,#0B3A20)', sh: 'inset 0 0 0 3px #D9E6DD,inset 0 -8px 14px rgba(0,0,0,.35),0 12px 22px rgba(0,0,0,.5)', c: '#FFFFFF', ts: '0 2px 3px rgba(0,0,0,.6)' });
  look('smoke',
    { bg: 'linear-gradient(180deg,#3A4048 0%,#15181C 50%,#0B0D10 51%,#24282E 100%)', sh: 'inset 0 1.5px 0 rgba(255,255,255,.45),inset 0 0 0 1px rgba(255,255,255,.18),0 12px 22px rgba(0,0,0,.4)', c: '#FFFFFF', ts: '0 1px 2px rgba(0,0,0,.8)' },
    { bg: 'linear-gradient(180deg,#2A2F36 0%,#0E1013 50%,#060708 51%,#1A1D22 100%)', sh: 'inset 0 1.5px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.14),0 12px 22px rgba(0,0,0,.6)', c: '#FFFFFF', ts: '0 1px 2px rgba(0,0,0,.9)' });
  /* on the green look the road chip gets a darker green so it still shows */
  css += Q + '.nvk-green' + P + ' .nvrn{background:#0B3A20}';
  /* #394: the "Tìm nhanh" button; the open row of quick buttons sits in one line beside it */
  css += '#tcnavchips{flex-wrap:nowrap!important}';
  css += '#tcnavchips .qnbtn{color:#FFFFFF}';
  css += '#tcnavchips .qnbtn[aria-expanded="true"]{box-shadow:0 0 0 2px #FBB040,0 4px 10px rgba(0,0,0,.35)!important}';
  css += '#tcnavchips .qnbtn ~ .navchip{animation:tcqn .22s ease-out both}';
  css += '@keyframes tcqn{from{opacity:0;transform:translateX(-14px) scale(.85)}to{opacity:1;transform:none}}';
  css += 'body.fx-lite #tcnavchips .qnbtn ~ .navchip{animation:none}';
  /* the taller panel (with lanes) would reach down to the round-button column on the right: then it stops left of the column
     (written as a style rule, the app redraws the panel every second) */
  var pnCss = document.createElement('style'); pnCss.id = 'tc34pn'; document.head.appendChild(pnCss);
  setInterval(function () {
    var el = document.querySelector('#ui .nvtop:is(.nvlane,.nvroad)'), col = document.querySelector('#ui [data-fly="r"]'), rule = '';
    if (el && col && col.offsetParent) { var k = window.__stageScale || 1, w0 = parseFloat(el.style.width) || 0, a = el.getBoundingClientRect(), b = col.getBoundingClientRect(), top0 = a.top, bot = top0 + (parseFloat(el.style.height) || a.height / k) * k;
      if (w0 && b.top < bot + 6 * k && b.bottom > top0) { var cw = Math.round(b.width / k); rule = '#ui .nvtop:is(.nvlane,.nvroad){right:' + (20 + cw + 12) + 'px!important;width:' + Math.round(w0 - cw - 12) + 'px!important}'; } }
    if (pnCss.textContent !== rule) pnCss.textContent = rule;
  }, 400);
  var st = document.createElement('style'); st.id = 'tcv34'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
})();
