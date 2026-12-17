/* Tom's Car 0.9.26 (#303/#304) — one look for the whole app.
   Two themes only: Samsung 3D (default, the rounder version Tom picked) and Samsung (flat). Day = blue bars, white
   boxes, dark text; night = navy bars, dark-grey boxes, white text — never black. The old look choices (Kiểu giao diện
   scenes, Giao diện màn hình chính, the 6 top-row looks, box / Cài Đặt backgrounds, night colours, music skins, road
   bar colours) are gone: tcLock26 turns any old value into the theme's own, so everything follows one theme. */
(function () {
  const ROAD_SHAPES = ['blue', 'txt', 'tbold', 'sign'];   /* 0.9.33 (#377): five text-only looks; 'Kèm bảng tốc độ' gone */   // 0.9.27 (#311): no "Dính liền thanh giờ"
  // the values the removed settings are held at — applied before every paint
  window.tcLock26 = function (C) {
    C = C || {}; const th = 'sam3d', L = {};   // 0.9.27 (#306): one look only — Samsung 3D, blue-grey boxes
    L.uiTheme = th; L.dkMode = 'grey';
    L.fx3d = 'modern'; L.topLook = th === 'sam3d' ? 'oneui3d' : 'flat'; L.topLookSep = false;
    L.boxBg = 'daynight'; L.setBg = 'auto26'; L.topNight = 'navy'; L.topDrive = 'pill';
    L.mpSkin = 'auto'; L.spAuto = false; L.rdFx = 'lane'; L.homeMap = true; L.edge = false; L.rainFx = false;
    if (['tgold', 'temb', 'tline', 'tsilv'].indexOf(C.roadPill) >= 0) L.roadPill = 'txt';   /* 0.9.35 (#403): 4 text looks removed → Chỉ có chữ */
    else if (ROAD_SHAPES.indexOf(C.roadPill) < 0) L.roadPill = 'blue';
    /* 0.9.35: #407 always day (no night look), #412 Độ sáng gone → always Dịu Mắt, #415 Bright map gone, #414 no ring round the speed,
       #413 one "Kiểu tốc độ" (the number follows the panel), #409 old tab look gone, #410 Hoàng Hôn Mờ gone */
    L.dayNight = 'day'; L.bright = 'calm';
    if (C.topFx === true || C.topFx == null) L.topFx = '3d'; else if (C.topFx === false) L.topFx = 'off';   /* #411 */
    if (C.mapStyle === 'bright') L.mapStyle = 'auto';
    L.spRing = false;
    if (C.tabStyle !== 'c') L.tabStyle = 'b';
    if (C.barCol === 'hh') L.barCol = 'blue';
    /* 0.9.36: #449 two light bar colours gone, #439/#447 three speed looks gone, #440 Mẫu A only, #444–#446 music looks trimmed, #450 tabs stand in a column over the mic */
    if (C.barCol === 'g2' || C.barCol === 'g5') L.barCol = 'blue';
    if (['sam', 'ring', 'off'].indexOf(C.spPanel) < 0) L.spPanel = 'sam';
    L.layPreset = 'mauA';
    if (['silk', 'layers', 'ripple', 'radial', 'sea', 'aurora', 'j70', 'j71', 'j75', 'j76', 'x20', 'off'].indexOf(C.mpWave) < 0) L.mpWave = 'silk';
    if (['flat', 'vinyl', 'cd'].indexOf(C.mpCov3) < 0) L.mpCov3 = 'flat';
    if (['off', 'glow', 'ring', 'vinyl', 'plasma'].indexOf(C.tdot) < 0) L.tdot = 'off';
    if (['fwood', 'sony', 't3', 'd3', 'g3m3', 'e1', 'e3', 'e4', 'e6', 'e8'].indexOf(C.idleLayout) >= 0) L.idleLayout = 'htc';   /* 0.9.38 (#478) */
    if (['sam', 'gl', 'gd', 'kl', 'pl', 'gs', 'vc', 'cg', 'nx', 'tm'].indexOf(C.icoSet) < 0) L.icoSet = 'gd';
    L.tabsV = true;
    L.nvPanel = 'def';   /* #451: the turn panel follows Màu các thanh */
    // 0.9.27 (#310): the clock faces Tom removed fall back to 3D
    if (['analog', 'minimal', 'xiaomi', 'jerseym', 'jerseyw', 'w3win', 'w3globe', 'w3city', 'w3num', 'w3isle', 'w3house', 'w3card', 'dash', 'lcd', 'e5', 'e7'].indexOf(C.idleLayout) >= 0) L.idleLayout = '3d';   /* 0.9.34 (#400): hologram and neon globes removed */   /* 0.9.30 (#333): Táp-lô xe and LCD xe cổ removed too */
    /* 0.9.30 (#334–#338): the choices Tom removed fall back to the ones he kept */
    L.spStyle = ({ sam: 'oneui3d', gl: 'glass3d', chr: 'chrome', o3d: 'oneuil', ring: 'gauge3d', off: 'clear' })[L.spPanel || C.spPanel] || 'oneui3d';
    L.mapEngine = 'gl'; L.mapIcons = 'blue';
    if (C.viVoice != null && ['doan', 'son', 'triet', ''].indexOf(C.viVoice) < 0) L.viVoice = '';
    if (C.idle3d !== 'retro') L.idle3d = 'modern';
    if (C.mapStyle === 'light' || C.mapStyle === 'dark') L.mapStyle = 'auto';
    L.wmStyle = 'wo'; L.wmPos = 'tl'; L.wmDrive = 'small';
    // #304-1: Độ sáng — Tự động / Nắng / Dịu Mắt (was 4 switches)
    const br = 'calm';
    if (br === 'sun') { L.sunOn = true; L.sunAuto = true; L.calm = false; L.autoDim = false; }
    else if (br === 'calm') { L.sunOn = false; L.sunAuto = false; L.calm = true; L.autoDim = true; }
    else { L.sunOn = false; L.sunAuto = true; L.calm = true; L.autoDim = true; }
    // #304-8: Nền màn hình chờ — Hình địa danh / Trời động / Không
    const ib = C.idleBg || 'sky'; L.idlePhoto = ib === 'photo'; L.idleWxBg = ib === 'sky' || ib === 'photo';
    // #304-9: Nghiêng bản đồ — Tự động / Luôn nghiêng / Không
    const tl = C.tilt || 'auto'; L.mapTilt = tl !== 'off'; L.autoPitch = tl === 'auto';
    // #304-10: one wave choice (Tắt included)
    L.vizOn = C.mpWave !== 'off';
    // #304-11: one list per language
    const vv = L.viVoice != null ? L.viVoice : C.viVoice; if (vv != null) { if (vv === 'doan' || vv === 'son' || vv === 'triet') { L.vnVoice = vv; L.ttsVoice = ''; } else if (String(vv).indexOf('tts:') === 0) { L.vnVoice = ''; L.ttsVoice = String(vv).slice(4); } else { L.vnVoice = ''; L.ttsVoice = ''; } }
    const ev = C.enV; if (ev != null) { if (ev === 'piper') { L.enVoice = 'piper'; L.enVoiceName = ''; } else if (String(ev).indexOf('a:') === 0) { L.enVoice = 'android'; L.enVoiceName = String(ev).slice(2); } else { L.enVoice = 'android'; L.enVoiceName = ''; } }
    // #304-13: Nhạc chào — Tắt or a tune; always plays even on Rung / Im Lặng as before
    L.chimeOn = C.chime !== 'off'; L.chimeSilent = true;
    // #304-14: Nhật ký + Ghi chuyến đi = one switch
    L.driveRec = C.tripLog !== false;
    // #304-15: no strip at the edge (floating button + Ẩn button stay)
    L.strip = 'off';
    return Object.assign({}, C, L);
  };
  // the stored values follow too (other parts of the app read them directly) — once, then on every theme change
  window.tcMigr26 = function () { const u = window.__ui; if (!u || !u.state || !u.state.set) { setTimeout(window.tcMigr26, 400); return; }
    const C = u.state.set;
    if (!C.migr26) {   // first start of 0.9.26: everyone moves to Samsung 3D; old choices fold into the new ones
      u.setS('uiTheme', 'sam3d');
      u.setS('bright', C.sunOn ? 'sun' : (C.sunAuto === false && C.calm) ? 'calm' : 'auto');
      u.setS('idleBg', C.idlePhoto ? 'photo' : C.idleWxBg === false ? 'off' : 'sky');
      u.setS('tilt', C.mapTilt === false ? 'off' : C.autoPitch === false ? 'on' : 'auto');
      if (C.vizOn === false) u.setS('mpWave', 'off');
      u.setS('viVoice', C.vnVoice === 'doan' || C.vnVoice === 'son' ? C.vnVoice : C.ttsVoice ? 'tts:' + C.ttsVoice : '');
      u.setS('enV', C.enVoice === 'piper' ? 'piper' : C.enVoiceName ? 'a:' + C.enVoiceName : 'android');
      if (C.chimeOn === false) u.setS('chime', 'off');
      if (C.tripLog === false && C.driveRec) u.setS('tripLog', true);
      u.setS('wmOn', true); u.setS('dkMode', C.dkMode || 'auto'); u.setS('uiScale', 0);
      u.setS('migr26', 1); }
    const L = window.tcLock26(u.state.set); Object.keys(L).forEach((k) => { if (JSON.stringify(u.state.set[k]) !== JSON.stringify(L[k])) u.setS(k, L[k]); }); };
  setTimeout(window.tcMigr26, 1300);

  // ---- Samsung 3D look: the rounder version Tom chose (07/12/2026) ----
  const CSS = `
body.tl-ck-oneui3d:not(#x):not(#y) :is(.samwx,#tcdevpill.rdp:not(.rds-sign):not(.rds-txt)){background:linear-gradient(180deg,#3F86E6 0%,#2A75D8 48%,#1A58B0 100%)!important;border-radius:999px!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.55),inset 0 -5px 10px rgba(8,40,90,.35),0 2px 3px rgba(8,30,60,.25),0 12px 26px rgba(8,30,60,.32)!important}
body.tl-ck-oneui3d.sam-night:not(#x):not(#y) :is(.samwx,#tcdevpill.rdp:not(.rds-sign):not(.rds-txt)){background:linear-gradient(180deg,#24527F 0%,#163B62 50%,#0F2C4B 100%)!important;box-shadow:inset 0 1.5px 0 rgba(160,205,255,.45),inset 0 -5px 10px rgba(0,0,0,.35),0 0 0 1px rgba(120,180,240,.25),0 12px 26px rgba(0,0,0,.45)!important}
body.tl-ck-oneui3d:not(#x):not(#y) .pnl.glb.gobox{background:linear-gradient(180deg,#FFFFFF,#EEF3F8)!important;border-radius:999px!important;box-shadow:inset 0 1.5px 0 #FFFFFF,inset 0 -4px 8px rgba(20,50,90,.10),0 0 0 1px rgba(20,50,90,.10),0 12px 26px rgba(8,30,60,.28)!important}
body.tl-ck-oneui3d:is(.sam-night,.dk-forced):not(#x):not(#y) .pnl.glb.gobox{background:linear-gradient(180deg,#3A434B,#2A3138)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22),0 0 0 1px rgba(255,255,255,.10),0 12px 26px rgba(0,0,0,.45)!important}
body.tl-ck-oneui3d:not(#x):not(#y) .pnl.glb.gobox .btn-o{clip-path:none!important;border-radius:999px!important;background:linear-gradient(180deg,#FFC766,#F2981C)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.6),inset 0 -3px 6px rgba(150,70,0,.3),0 4px 10px rgba(150,70,0,.35)!important}
body.tl-ck-oneui3d:not(#x):not(#y) :is(.tab3,#tcchiprow button,#tcchiprow .pill,.chipmore){background:linear-gradient(180deg,#3F86E6,#2A75D8 50%,#1A58B0)!important;border-radius:999px!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.55),inset 0 -3px 6px rgba(8,40,90,.35),0 6px 14px rgba(8,30,60,.30)!important;color:#fff!important}
body.tl-ck-oneui3d:not(#x):not(#y) .tab3[aria-pressed="true"]{background:linear-gradient(180deg,#1D5BB0,#16467F)!important;box-shadow:inset 0 3px 6px rgba(0,0,0,.35),0 0 0 2px rgba(255,255,255,.85),0 4px 10px rgba(8,30,60,.3)!important}
body.tl-ck-oneui3d:not(#x):not(#y) .glr{border-radius:50%!important;background:radial-gradient(circle at 50% 30%,#4A8DE8,#2A75D8 55%,#1C5DB4)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.6),inset 0 -4px 8px rgba(8,40,90,.4),0 6px 14px rgba(8,30,60,.35)!important;color:#fff!important}
body.tl-ck-oneui3d.sam-night:not(#x):not(#y) :is(.tab3,#tcchiprow button,#tcchiprow .pill,.chipmore,.glr){background:linear-gradient(180deg,#2B5C8E,#173E66)!important;box-shadow:inset 0 1.5px 0 rgba(160,205,255,.45),inset 0 -3px 6px rgba(0,0,0,.35),0 6px 14px rgba(0,0,0,.45)!important}
body.tl-ck-oneui3d.sam-night:not(#x):not(#y) .tab3[aria-pressed="true"]{background:linear-gradient(180deg,#123257,#0C2340)!important;box-shadow:inset 0 3px 6px rgba(0,0,0,.45),0 0 0 2px rgba(160,205,255,.8)!important}
body.tl-ck-oneui3d:not(#x):not(#y) .glr svg{filter:drop-shadow(0 1px 1px rgba(0,0,0,.35));transform:scale(1.08)}
body.tl-ck-oneui3d:not(#x):not(#y) #tcspp .spsam{background:radial-gradient(circle at 50% 28%,#4A8DE8,#2A75D8 55%,#1A56A8)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.55),inset 0 -6px 12px rgba(8,40,90,.4),0 10px 22px rgba(8,30,60,.38)!important}
body.tl-ck-oneui3d:not(#x):not(#y) #tcbar.sk-sam{background:linear-gradient(180deg,#3F86E6,#2A75D8 50%,#1A58B0)!important;border-radius:999px!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.55),inset 0 -5px 10px rgba(8,40,90,.35),0 12px 26px rgba(8,30,60,.32)!important}
body.tl-ck-oneui3d.sam-night:not(#x):not(#y) #tcbar.sk-sam,body.tl-ck-oneui3d.sam-night:not(#x):not(#y) #tcspp .spsam{background:linear-gradient(180deg,#24527F,#0F2C4B)!important}
body:not(#x):not(#y) #tcchiprow{background:transparent!important;box-shadow:none!important;border:0!important}
/* menus, dialogs and Cài Đặt rows: rounder in Samsung 3D, a soft lift */
body.tl-ck-oneui3d:not(#x) :is([role="dialog"],[role="menu"]){border-radius:24px!important}
body.tl-ck-oneui3d:not(#x) .setscr .pnl{border-radius:20px!important}
/* 0.9.27 (#308): one-line song / station name that scrolls when it is too long (Now Bar style) */
.mqwrap{display:block;overflow:hidden;white-space:nowrap}
.mq{display:inline-block}
.mq.run{animation:mqk var(--mqt,10s) linear infinite;padding-right:40px}
@keyframes mqk{0%,12%{transform:translateX(0)}88%,100%{transform:translateX(var(--mqd,0px))}}
body.fx-moving .mq.run{animation-duration:calc(var(--mqt,10s) * 1.6)}
@media (prefers-reduced-motion:reduce){.mq.run{animation:none}}
/* Road Trip fuel panel (#302): readable small text by day */
body.bx-light:not(#x) .rtfuel .ft{color:#2E5C80!important}
body.bx-light:not(#x) .rtfuel{background:rgba(31,95,174,.08)!important}
/* the TOM'S CAR word on the clock bar can be switched off (#304-5) */
body.wm-off .samwm{display:none!important}
`;
  setInterval(() => { document.querySelectorAll('.mq').forEach((m) => { const w = m.parentElement; if (!w) return; const over = m.scrollWidth - (m.classList.contains('run') ? 40 : 0) - w.clientWidth;
    if (over > 4) { if (!m.classList.contains('run') || m.dataset.o !== String(over)) { m.dataset.o = String(over); m.style.setProperty('--mqd', -(over + 40) + 'px'); m.style.setProperty('--mqt', Math.max(6, (over + 40) / 30) + 's'); m.classList.add('run'); } }
    else if (m.classList.contains('run')) { m.classList.remove('run'); } }); }, 1500);
  const st = document.createElement('style'); st.id = 'tc-theme26'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);
})();
