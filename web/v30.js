/* Tom's Car 0.9.30 (#334 #335 #340 #341 #345 #346) — new looks Tom picked from the demos (08/12/2026).
   Speed panel:   A1 Kính trong suốt · A2 Gương viền chrome · A3 Khối 3D nổi One UI · A4 Kính + vòng tốc độ (body.spk-*)
   Speed number:  B1 Số gương chrome · B2 Số trong suốt viền trắng · B3 Số One UI bóng dài · B4 Số kính khắc nổi (body.sps-*)
   Call / message banner: C1 Kính trong suốt · C2 Gương viền chrome · C3 Khối 3D nổi One UI · C4 Đậm chống nắng (no white backgrounds)
   Idle screen:   6 flip clocks (classic, airport board = the existing 'flap', glass, neon, colour by the hour, wood) with
                  seconds and a soft flip sound, and one "Widget kính" screen (day/week/year dots, glass clock, weather, calendar).
   Round buttons: glass icon sets (body.ico-gl light glass, body.ico-gd dark glass).
   Music settings: a live preview of the music bar at the top of Cài Đặt › Nhạc (#340).
   Everything is drawn by Tom's Car; no art copied from other apps. */
(function () {
  const CSS = `
/* ---------- A1–A4 speed panels (#334) ---------- */
body.spk-gl:not(#x):not(#y):not(#z) #tcspp .spsam,body.spk-ring:not(#x):not(#y):not(#z) #tcspp .spsam{background:rgba(18,36,54,.30)!important;-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.62),inset 0 2px 0 rgba(255,255,255,.55),0 10px 22px rgba(0,0,0,.30)!important;text-shadow:0 1px 3px rgba(0,0,0,.65)}
body.spk-chr:not(#x):not(#y):not(#z) #tcspp .spsam{background:radial-gradient(circle at 50% 30%,#2E3F50,#16222E 60%,#0B131B)!important;box-shadow:0 0 0 3px #F2F5F7,0 0 0 5px #8C98A2,0 0 0 7px #DCE3E8,0 0 0 8px #5E6A73,inset 0 3px 8px rgba(255,255,255,.18),inset 0 -6px 12px rgba(0,0,0,.5),0 12px 24px rgba(0,0,0,.45)!important}
body.spk-o3d:not(#x):not(#y):not(#z) #tcspp .spsam{background:radial-gradient(circle at 42% 22%,#7FB6FF 0%,#3D8BF0 32%,#1F64C8 70%,#123F86 100%)!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.7),inset 0 -9px 14px rgba(6,30,80,.55),inset 0 0 0 2px rgba(255,255,255,.18),0 4px 0 #0E3672,0 16px 26px rgba(8,30,60,.45)!important;transform:translateY(-2px)}
body:is(.spk-gl,.spk-chr,.spk-o3d,.spk-ring):not(#x):not(#y):not(#z) #tcspp .spsam.spst-orange{background:radial-gradient(circle at 50% 30%,#FFB547,#E07A00 70%)!important}
body:is(.spk-gl,.spk-chr,.spk-o3d,.spk-ring):not(#x):not(#y):not(#z) #tcspp .spsam.spst-red{background:radial-gradient(circle at 50% 30%,#FF5A55,#C4161C 70%)!important}
#tcspp .spring{position:absolute;inset:-9px;width:calc(100% + 18px);height:calc(100% + 18px);pointer-events:none;overflow:visible}
/* ---------- B1–B4 speed numbers (#335) ---------- */
body.sps-chrome #tcspp .spv{background:linear-gradient(180deg,#FFFFFF 0%,#E9EEF2 30%,#7E8B96 50%,#F7FAFC 58%,#AEB9C2 80%,#FFFFFF 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 1px 0 rgba(0,0,0,.55)) drop-shadow(0 3px 4px rgba(0,0,0,.45))}
body.sps-clear #tcspp .spv{color:rgba(255,255,255,.08)!important;-webkit-text-stroke:2.2px #FFFFFF;text-shadow:0 0 8px rgba(255,255,255,.45),0 2px 6px rgba(0,0,0,.35)!important}
body.sps-oneuil #tcspp .spv{color:#FFFFFF!important;text-shadow:1px 1px 0 rgba(0,30,80,.32),2px 2px 0 rgba(0,30,80,.28),3px 3px 0 rgba(0,30,80,.24),4px 4px 0 rgba(0,30,80,.2),5px 5px 0 rgba(0,30,80,.16),6px 6px 0 rgba(0,30,80,.12),7px 7px 0 rgba(0,30,80,.08),8px 8px 0 rgba(0,30,80,.05)!important}
body.sps-etch #tcspp .spv{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(214,234,255,.75) 48%,rgba(160,200,245,.7) 52%,rgba(255,255,255,.92));-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(-1px -1px 0 rgba(255,255,255,.7)) drop-shadow(1px 2px 0 rgba(0,25,60,.55)) drop-shadow(0 4px 5px rgba(0,0,0,.3))}
/* ---------- C1–C4 call and message banners (#341) ---------- */
.cbx{position:absolute;left:50%;transform:translateX(-50%);top:10px;width:640px;z-index:26;display:flex;align-items:center;gap:14px;padding:10px 10px 10px 12px;border-radius:999px;box-sizing:border-box}
.cbx .cbav{width:56px;height:56px;border-radius:28px;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800;flex-shrink:0}
.cbx .cbnm{font-size:21px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cbx .cbsb{font-size:14px;font-weight:600}
.cbx button{width:64px;height:64px;border-radius:32px;border:0;color:#FFFFFF;font-size:25px;cursor:pointer;flex-shrink:0}
.cbx .cbno{background:radial-gradient(circle at 50% 30%,#FF6B66,#D7261E 70%);box-shadow:inset 0 2px 0 rgba(255,255,255,.45),0 6px 12px rgba(0,0,0,.35)}
.cbx .cbok{background:radial-gradient(circle at 50% 30%,#5BE07F,#1F9E46 70%);box-shadow:inset 0 2px 0 rgba(255,255,255,.45),0 6px 12px rgba(0,0,0,.35)}
.cbx-c1{background:rgba(14,30,46,.66);-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(24px) saturate(1.4);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6),inset 0 2px 0 rgba(255,255,255,.5),0 14px 30px rgba(0,0,0,.35);color:#FFFFFF;text-shadow:0 1px 3px rgba(0,0,0,.7)}
.cbx-c1 .cbav{background:rgba(255,255,255,.22);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6)}
.cbx-c1 .cbsb{color:#DDEBFA}
.cbx-c2{background:linear-gradient(180deg,#2A3846,#121B24);box-shadow:0 0 0 3px #F2F5F7,0 0 0 5px #8C98A2,0 0 0 7px #DCE3E8,0 0 0 8px #5E6A73,0 16px 30px rgba(0,0,0,.5);color:#FFFFFF}
.cbx-c2 .cbav{background:linear-gradient(180deg,#F4F7F9,#8E9AA4);color:#1B2733}
.cbx-c2 .cbsb{color:#C9D3DB}
.cbx-c3{background:linear-gradient(180deg,#4D93F0 0%,#2A75D8 50%,#1A58B0 100%);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),inset 0 -6px 12px rgba(8,40,90,.4),0 5px 0 #0F3A78,0 18px 30px rgba(8,30,60,.45);color:#FFFFFF}
.cbx-c3 .cbav{background:radial-gradient(circle at 50% 30%,#FFD27A,#F2981C);color:#2A1A00;box-shadow:inset 0 2px 0 rgba(255,255,255,.6)}
.cbx-c3 .cbsb{color:#DCEBFF}
.cbx-c4{background:#000000;border:4px solid #FFD400;box-shadow:0 14px 30px rgba(0,0,0,.6);color:#FFD400;padding:12px}
.cbx-c4 .cbnm{font-size:25px;font-weight:900;color:#FFD400}
.cbx-c4 .cbsb{color:#FFFFFF;font-size:15px;font-weight:800}
.cbx-c4 .cbav{background:#FFD400;color:#000000;font-size:21px}
.cbx-c4 button{width:72px;height:72px;border-radius:36px;font-size:28px}
body:not(#x):not(#y):not(#z) .nmb.nmb-c1{background:rgba(14,30,46,.66)!important;-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6),0 14px 30px rgba(0,0,0,.35)!important;text-shadow:0 1px 3px rgba(0,0,0,.7)}
body:not(#x):not(#y):not(#z) .nmb.nmb-c2{background:linear-gradient(180deg,#2A3846,#121B24)!important;box-shadow:0 0 0 3px #F2F5F7,0 0 0 5px #8C98A2,0 0 0 7px #DCE3E8,0 16px 30px rgba(0,0,0,.5)!important}
body:not(#x):not(#y):not(#z) .nmb.nmb-c3{background:linear-gradient(180deg,#4D93F0,#2A75D8 50%,#1A58B0)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 5px 0 #0F3A78,0 18px 30px rgba(8,30,60,.45)!important}
body:not(#x):not(#y):not(#z) .nmb.nmb-c4{background:#000000!important;border:4px solid #FFD400;color:#FFD400}
body:not(#x):not(#y):not(#z) .nmb.nmb-c4 span{color:#FFD400}
body:not(#x):not(#y):not(#z) .nmb.nmb-c4 .btn{background:#1A1A1A!important;color:#FFD400!important;box-shadow:inset 0 0 0 2px #FFD400!important}
/* ---------- glass icon sets for the round buttons (#346-5) ---------- */
body.ico-gl:not(#x):not(#y):not(#z) .glr:not([aria-label^="Tốc độ"]):not(.spsam){background:rgba(255,255,255,.30)!important;-webkit-backdrop-filter:blur(12px) saturate(1.4);backdrop-filter:blur(12px) saturate(1.4);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.75),inset 0 2px 0 rgba(255,255,255,.8),0 8px 18px rgba(0,20,40,.25)!important;color:#0E88AA!important}
body.ico-gd:not(#x):not(#y):not(#z) .glr:not([aria-label^="Tốc độ"]):not(.spsam){background:rgba(10,18,30,.55)!important;-webkit-backdrop-filter:blur(12px) saturate(1.3);backdrop-filter:blur(12px) saturate(1.3);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22),inset 0 1.5px 0 rgba(255,255,255,.25),0 8px 18px rgba(0,0,0,.4)!important;color:#5FD4F0!important}
body.ico-gl:not(#x):not(#y):not(#z) .glr[aria-label^="Cài Đặt"]:not(.spsam):not(.x0){color:#E08A00!important}
body.ico-gl:not(#x):not(#y):not(#z) .glr[aria-label^="Thoát"]:not(.spsam):not(.x0){color:#E0444B!important}
body.ico-gl:not(#x):not(#y):not(#z) .glr[aria-label^="Ẩn app"]:not(.spsam):not(.x0){color:#2F7FE0!important}
body.ico-gd:not(#x):not(#y):not(#z) .glr[aria-label^="Cài Đặt"]:not(.spsam):not(.x0){color:#FFB547!important}
body.ico-gd:not(#x):not(#y):not(#z) .glr[aria-label^="Thoát"]:not(.spsam):not(.x0){color:#FF7A7F!important}
body.ico-gd:not(#x):not(#y):not(#z) .glr[aria-label^="Ẩn app"]:not(.spsam):not(.x0){color:#6FB4FF!important}
body:is(.ico-gl,.ico-gd):not(#x):not(#y):not(#z) .glr svg{filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}
body.ico-gl:not(#x):not(#y):not(#z) .glr svg[stroke="#CFF6FF"]{stroke:#0E88AA}
/* ---------- #340: live music bar preview at the top of Cài Đặt › Nhạc ---------- */
#tcmpv{position:sticky;top:-22px;z-index:6;margin:-22px -30px 14px;padding:14px 30px 12px;background:inherit;display:flex;flex-direction:column;align-items:center;gap:6px}
body.sb-sam #tcmpv,body.sb-light #tcmpv{background:linear-gradient(180deg,rgba(232,240,248,.97),rgba(232,240,248,.92))}
body.sb-dark #tcmpv,body.sb-navy #tcmpv{background:linear-gradient(180deg,rgba(14,26,38,.97),rgba(14,26,38,.92))}
#tcmpv .mpvl{font-size:12px;font-weight:700;letter-spacing:.5px;opacity:.75}
#tcmpv .mpvb{position:relative;pointer-events:none}
`;
  const st = document.createElement('style'); st.id = 'tc-v30'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);

  /* ================= #340: music bar preview inside Cài Đặt › Nhạc ================= */
  /* the template draws the same bar inside #tcmpv (the real bar is not on the page while Cài Đặt is open); here it only shrinks to fit */
  setInterval(() => { const host = document.getElementById('tcmpv'); if (!host) return; const box = host.querySelector('.mpvb'), bar = box && box.querySelector('#tcbar'); if (!bar) return;
    const w = bar.offsetWidth || 1, h = bar.offsetHeight || 1, avail = Math.max(200, host.clientWidth - 60), k = Math.min(1, avail / w);
    const tf = k < 0.999 ? 'scale(' + k.toFixed(3) + ')' : ''; if (box.style.transform !== tf) { box.style.transform = tf; box.style.transformOrigin = '50% 0'; }
    const mh = Math.round(h * k) + 'px'; if (box.style.marginBottom !== (k < 0.999 ? Math.round(h * k - h) + 'px' : '0px')) box.style.marginBottom = k < 0.999 ? Math.round(h * k - h) + 'px' : '0px'; void mh; }, 400);

  /* 0.9.31 (#349): the direction pill in the top row wears exactly the road pill's look (day, night, every style) */
  const nvSt = document.createElement('style'); document.head.appendChild(nvSt);
  setInterval(() => { const src = document.getElementById('tcdevpill'); if (!src || !document.querySelector('.nvtop')) return; const c = getComputedStyle(src);
    const css = 'html:not(#a) body:not(#a):not(#b):not(#c):not(#d) :is(.nvtop,.nvtopthen){background:' + (c.backgroundImage !== 'none' ? c.backgroundImage : c.backgroundColor) + '!important;box-shadow:' + c.boxShadow + '!important;color:' + c.color + '!important}';
    if (nvSt.textContent !== css) nvSt.textContent = css; }, 500);

  /* ================= flip sound (#345) — a short soft click made here, no sound file ================= */
  let AC = null;
  window.tcFlipSnd = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime;
    [0, 0.045].forEach((dt, i) => { const len = Math.floor(AC.sampleRate * 0.03), buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0);
      for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 4);
      const s = AC.createBufferSource(); s.buffer = buf; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = i ? 1800 : 2600; f.Q.value = 1.2;
      const g = AC.createGain(); g.gain.value = i ? 0.10 : 0.16; s.connect(f); f.connect(g); g.connect(AC.destination); s.start(t + dt); }); } catch (e) {} };

  /* ================= idle faces (#345 flip clocks, #346 glass widgets) ================= */
  const S = window.__TCIdleS, esc = window.__TCIdleEsc, ic = window.__TCIdleIc, BG = window.__TCIdleBG;
  if (!S || !esc) return;
  const FONT = { thin: ['Overpass', 200], bold: ['Overpass', 900], round: ['Nunito', 800], classic: ['serif', 700] };
  const fnt = (d) => { const f = FONT[d.font] || FONT.bold; return "font-family:'" + f[0] + "'," + (f[0] === 'serif' ? 'Georgia,serif' : 'sans-serif') + ';font-weight:' + f[1]; };
  const ICSS = `
#tcidle .fz{position:absolute;left:0;right:0;top:0;bottom:0}
#tcidle .fz .frow{position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center;align-items:flex-end;gap:14px}
#tcidle .fz .fd{position:relative;width:150px;height:214px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:178px;line-height:1;overflow:hidden}
#tcidle .fz .fd>span{display:block;width:100%;text-align:center}
#tcidle .fz .fd:after{content:'';position:absolute;left:0;right:0;top:50%;height:3px;margin-top:-1.5px;z-index:3}
#tcidle .fz .fd .fp{position:absolute;left:0;right:0;top:0;height:50%;overflow:hidden;transform-origin:50% 100%;z-index:2;animation:tcflip .6s ease-in forwards;border-radius:18px 18px 0 0}
#tcidle .fz .fd .fp>span{position:absolute;left:0;right:0;top:0;height:200%;display:flex;align-items:center;justify-content:center}
#tcidle .fz .fcol{font-size:120px;line-height:1;align-self:center;margin:0 4px;opacity:.85}
#tcidle .fz .fsec{display:flex;gap:6px;margin-left:12px;align-self:flex-end}
#tcidle .fz .fsec .fd{width:62px;height:88px;font-size:72px;border-radius:10px}
#tcidle .fz .fsec .fd .fp{border-radius:10px 10px 0 0}
#tcidle .fz .fdate{position:absolute;left:0;right:0;top:372px;text-align:center;font-size:40px;font-weight:700;letter-spacing:.5px}
#tcidle .fz .fwx{position:absolute;left:0;right:0;top:432px;display:flex;justify-content:center;align-items:center;gap:16px;font-size:28px;font-weight:600}
#tcidle .fz .fpl{position:absolute;left:0;right:0;top:506px;text-align:center;font-size:44px;font-weight:800}
#tcidle .fz .fsub{position:absolute;left:0;right:0;top:568px;text-align:center;font-size:22px;opacity:.85}
#tcidle .fz-classic{background:#16191C}
#tcidle .fz-classic .fd{background:linear-gradient(#2A2D31 0 50%,#202326 50%);color:#F4F4F4;box-shadow:0 12px 26px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.08)}
#tcidle .fz-classic .fd:after{background:#0B0C0E}
#tcidle .fz-classic .fd .fp{background:#2A2D31}
#tcidle .fz-classic{color:#E6E9EC}
#tcidle .fz-glass .fd{background:rgba(var(--gt,255,255,255),.20);-webkit-backdrop-filter:blur(16px) saturate(1.35);backdrop-filter:blur(16px) saturate(1.35);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.5),inset 0 2px 0 rgba(255,255,255,.6),0 14px 30px rgba(0,0,0,.25);color:#FFFFFF;text-shadow:0 2px 8px rgba(0,0,0,.3)}
#tcidle .fz-glass .fd:after{background:rgba(255,255,255,.35);height:2px}
#tcidle .fz-glass .fd .fp{background:rgba(var(--gt,255,255,255),.25)}
#tcidle .fz-glass{color:#FFFFFF;text-shadow:0 2px 10px rgba(0,0,0,.45)}
#tcidle .fz-neon{background:#05070D;color:#BFF8FF}
#tcidle .fz-neon .fd{background:rgba(0,229,255,.05);box-shadow:0 0 0 2px #00E5FF,0 0 18px #00E5FF,inset 0 0 18px rgba(0,229,255,.35);color:#C8FAFF;text-shadow:0 0 12px #00E5FF,0 0 26px #00E5FF}
#tcidle .fz-neon .fd:after{background:#00E5FF;opacity:.55;height:2px;box-shadow:0 0 8px #00E5FF}
#tcidle .fz-neon .fd .fp{background:#06121A}
#tcidle .fz-neon .fcol{text-shadow:0 0 12px #00E5FF}
#tcidle .fz-neon .fdate{color:#FF4FD8;text-shadow:0 0 12px #FF4FD8}
#tcidle .fz-neon .fwx,#tcidle .fz-neon .fsub{color:#9FE9F5}
#tcidle .fz-neon .fpl{color:#BFF8FF;text-shadow:0 0 14px #00E5FF}
#tcidle .fz-grad{background:#141821;color:#FFFFFF}
#tcidle .fz-grad .fd{background:linear-gradient(160deg,var(--g1),var(--g2));color:#FFFFFF;box-shadow:0 14px 28px var(--gs),inset 0 1px 0 rgba(255,255,255,.35);text-shadow:0 2px 6px rgba(0,0,0,.18)}
#tcidle .fz-grad .fd:after{background:rgba(0,0,0,.22)}
#tcidle .fz-grad .fd .fp{background:linear-gradient(160deg,var(--g1),var(--g2))}
#tcidle .fz-wood{background:radial-gradient(ellipse at 50% 30%,#3A2819,#21160E 75%);color:#F2E1BC}
#tcidle .fz-wood .fd{background:repeating-linear-gradient(95deg,#7A4B2A 0 9px,#6D4224 9px 14px,#83532F 14px 24px);color:#F6E7C8;box-shadow:0 12px 26px rgba(0,0,0,.6),inset 0 0 0 4px #5A361D;text-shadow:0 2px 2px rgba(0,0,0,.45)}
#tcidle .fz-wood .fd:after{background:#3A2313}
#tcidle .fz-wood .fd .fp{background:repeating-linear-gradient(95deg,#7A4B2A 0 9px,#6D4224 9px 14px,#83532F 14px 24px)}
#tcidle .fz-wood .fdate,#tcidle .fz-wood .fpl{font-family:Georgia,serif}
/* glass widgets */
#tcidle .gwz{position:absolute;inset:0;color:#FFFFFF;text-shadow:0 1px 4px rgba(0,0,0,.35)}
#tcidle .gw{position:absolute;box-sizing:border-box;border-radius:32px;background:rgba(var(--gt,255,255,255),.18);-webkit-backdrop-filter:blur(20px) saturate(1.4);backdrop-filter:blur(20px) saturate(1.4);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.45),inset 0 2px 0 rgba(255,255,255,.55),0 16px 34px rgba(0,0,0,.22);padding:22px 24px}
#tcidle .gwt{position:absolute;left:46px;top:30px;line-height:.92;text-shadow:0 4px 18px rgba(0,0,0,.35)}
#tcidle .gwt .gtm{font-size:150px;letter-spacing:2px;line-height:1}
#tcidle .gwt .gdt{font-size:34px;font-weight:700;margin-top:10px}
#tcidle .gwt .gpl{font-size:26px;font-weight:600;opacity:.9;margin-top:8px}
#tcidle .gdots{display:grid;grid-template-columns:repeat(12,16px);gap:7px;margin-top:12px}
#tcidle .gdots i{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.25);display:block}
#tcidle .gdots i.on{background:#FFFFFF}
#tcidle .gdots i.now{background:#FBB040;box-shadow:0 0 10px #FBB040}
#tcidle .gbar{height:9px;border-radius:5px;background:rgba(255,255,255,.25);overflow:hidden;margin-top:6px}
#tcidle .gbar b{display:block;height:100%;border-radius:5px;background:#FFFFFF}
#tcidle .gpr{display:flex;justify-content:space-between;font-size:17px;font-weight:700;margin-top:14px}
`;
  const ist = document.createElement('style'); ist.textContent = ICSS; document.head.appendChild(ist);
  /* flip digits: the new digit, and while it changes the old top half falls over it */
  const fds = (s, flip, prev) => String(s).split('').map((c, i) => '<div class="fd"><span>' + esc(c) + '</span>' + (flip && prev && prev[i] !== c && prev[i] != null ? '<div class="fp"><span>' + esc(prev[i]) + '</span></div>' : '') + '</div>').join('');
  const P2 = (n) => String(n).padStart(2, '0');
  window.__tcSecHtml = (sec, prev) => fds(P2(sec), prev != null && prev !== sec, prev != null ? P2(prev) : null);
  const gradOf = (h) => h >= 5 && h < 11 ? ['#FFB347', '#FF5F6D', 'rgba(255,95,109,.35)'] : h >= 11 && h < 17 ? ['#4FC3F7', '#1565C0', 'rgba(21,101,192,.4)'] : ['#9575CD', '#4A148C', 'rgba(74,20,140,.45)'];
  const flipFace = (k) => (d, f) => {
    const g = k === 'grad' ? gradOf(+d.H24) : null;
    const sty = fnt(d) + (g ? ';--g1:' + g[0] + ';--g2:' + g[1] + ';--gs:' + g[2] : '');
    const secs = d.fsec ? '<div class="fsec" id="tcfsec">' + fds(P2(d.sec || 0), false, null) + '</div>' : '';
    return '<div class="fz fz-' + k + '" style="' + sty + '">' +
      '<div class="frow"><div style="display:flex;gap:12px">' + fds(d.H, f.h, f.pH) + '</div><div class="fcol">:</div><div style="display:flex;gap:12px">' + fds(d.M, f.m, f.pM) + '</div>' + secs + '</div>' +
      '<div class="fdate">' + esc(d.date) + '</div>' +
      '<div class="fwx">' + ic(d.code, 52) + '<span>' + esc(d.temp) + '</span><span style="opacity:.85">' + esc(d.desc) + '</span>' + (d.hilo ? '<span style="opacity:.75;font-size:22px">' + esc(d.hilo) + '</span>' : '') + '</div>' +
      (d.place ? '<div class="fpl" style="' + fnt(d) + '">' + esc(d.place) + '</div>' : '') +
      (d.sub || d.appt ? '<div class="fsub">' + esc([d.sub, d.appt ? (d.lang === 'en' ? 'Appointment ' : 'Hẹn ') + d.appt : ''].filter(Boolean).join(' · ')) + '</div>' : '') + '</div>';
  };
  S.fclassic = flipFace('classic'); S.fglass = flipFace('glass'); S.fneon = flipFace('neon'); S.fgrad = flipFace('grad'); S.fwood = flipFace('wood');
  BG.fclassic = '#16191C'; BG.fneon = '#05070D'; BG.fgrad = '#141821'; BG.fwood = '#21160E';
  window.__tcFlipKinds = ['fclassic', 'fglass', 'fneon', 'fgrad', 'fwood', 'flap'];

  /* ---- #346: "Widget kính" idle screen ---- */
  const dayPct = (d) => ((+d.H24) * 60 + (+d.M)) / 1440;
  const weekPct = (d) => { const n = new Date(); const dw = (n.getDay() + 6) % 7; return (dw + dayPct(d)) / 7; };
  const yearPct = () => { const n = new Date(), a = new Date(n.getFullYear(), 0, 1), b = new Date(n.getFullYear() + 1, 0, 1); return (n - a) / (b - a); };
  S.gwid = (d) => {
    const EN = d.lang === 'en', rt = window.__rtProg;
    const pct = rt ? rt.pct / 100 : dayPct(d), on = Math.floor(pct * 48);
    const dots = Array.from({ length: 48 }, (_, i) => '<i class="' + (i < on ? 'on' : i === on ? 'now' : '') + '"></i>').join('');
    const wp = Math.round(weekPct(d) * 100), yp = Math.round(yearPct() * 100);
    const w1 = '<div class="gw" style="left:36px;top:338px;width:318px;height:290px"><div style="font-size:19px;font-weight:800">' + (rt ? (EN ? 'Trip · ' : 'Chuyến đi · ') + rt.pct + '%' : (EN ? 'Today · ' : 'Hôm nay · ') + Math.round(pct * 100) + '%') + '</div><div class="gdots">' + dots + '</div>' +
      (rt ? '<div class="gpr"><span>' + (EN ? 'Left' : 'Còn lại') + '</span><span>' + esc(rt.left) + ' km</span></div>' : '<div class="gpr"><span>' + (EN ? 'Week' : 'Tuần') + '</span><span>' + wp + '%</span></div><div class="gbar"><b style="width:' + wp + '%"></b></div><div class="gpr"><span>' + (EN ? 'Year' : 'Năm') + '</span><span>' + yp + '%</span></div><div class="gbar"><b style="width:' + yp + '%"></b></div>') + '</div>';
    const hA = ((+d.H24 % 12) + (+d.M) / 60) * 30, mA = (+d.M) * 6;
    let tk = ''; for (let i = 0; i < 12; i++) tk += '<line x1="100" y1="14" x2="100" y2="' + (i % 3 ? 23 : 30) + '" stroke="rgba(255,255,255,.9)" stroke-width="' + (i % 3 ? 2.2 : 4.5) + '" stroke-linecap="round" transform="rotate(' + (i * 30) + ' 100 100)"/>';
    const w2 = '<div class="gw" style="left:374px;top:338px;width:276px;height:290px;display:flex;align-items:center;justify-content:center"><svg width="236" height="236" viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.6)" stroke-width="2"/>' + tk +
      '<line x1="100" y1="100" x2="100" y2="48" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" transform="rotate(' + hA.toFixed(1) + ' 100 100)"/><line x1="100" y1="100" x2="100" y2="26" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" transform="rotate(' + mA + ' 100 100)"/><circle cx="100" cy="100" r="6" fill="#FBB040"/></svg></div>';
    const nd = (d.days || []).slice(1, 5);
    const w3 = '<div class="gw" style="left:670px;top:338px;width:340px;height:290px"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:19px;font-weight:700">' + esc(d.place || (EN ? 'Here' : 'Chỗ đậu xe')) + '</div><div style="font-size:84px;font-weight:300;line-height:1;margin-top:4px">' + esc(d.temp) + '</div></div>' + ic(d.code, 86) + '</div>' +
      '<div style="font-size:17px;margin-top:6px">' + esc(d.desc) + (d.hilo ? ' · ' + esc(d.hilo) : '') + '</div>' +
      '<div style="display:flex;justify-content:space-between;margin-top:14px">' + nd.map((x) => '<div style="text-align:center;font-size:14px;font-weight:700">' + esc(x.n) + '<div>' + ic(x.code, 34) + '</div><div style="font-size:15px">' + esc(x.hi) + '°</div></div>').join('') + '</div></div>';
    const DOW = EN ? ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'] : ['CHÚA NHẬT', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU', 'THỨ BẢY'];
    const n = new Date(), MON = EN ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : null;
    const w4 = '<div class="gw" style="left:1030px;top:338px;width:214px;height:290px;text-align:center"><div style="font-size:19px;font-weight:800;color:#FFD9BF">' + DOW[n.getDay()] + '</div><div style="font-size:112px;line-height:1;margin-top:8px;' + fnt(d) + '">' + P2(n.getDate()) + '</div><div style="font-size:19px;font-weight:700;margin-top:6px">' + (EN ? MON[n.getMonth()] : 'Tháng ' + (n.getMonth() + 1)) + ', ' + n.getFullYear() + '</div>' + (d.lunarShort ? '<div style="font-size:15px;opacity:.85;margin-top:8px">' + esc(d.lunarShort) + '</div>' : '') + '</div>';
    const top = '<div class="gwt" style="' + fnt(d) + '"><div class="gtm">' + esc(d.H) + ':' + esc(d.M) + '</div><div class="gdt">' + esc(d.date) + (d.place ? ' · ' + esc(d.place) : '') + '</div>' + (d.sub ? '<div class="gpl">' + esc(d.sub) + '</div>' : '') + (d.appt ? '<div class="gpl">' + (EN ? 'Appointment ' : 'Hẹn ') + esc(d.appt) + '</div>' : '') + '</div>';
    return '<div class="gwz">' + top + w1 + w2 + w3 + w4 + '</div>';
  };

  /* ---- #346-6: the glass takes the colour of the wallpaper (place photo, or the sky by the hour) ---- */
  const TCACHE = {}; let tintUrl = '';
  const hourTint = () => { const h = new Date().getHours(); return h >= 5 && h < 10 ? '255,200,160' : h >= 10 && h < 17 ? '180,215,255' : h >= 17 && h < 20 ? '255,170,130' : '140,150,230'; };
  const photoTint = (u) => { if (TCACHE[u] !== undefined) return TCACHE[u]; TCACHE[u] = null;
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 8, 8); const p = x.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0;
        for (let i = 0; i < p.length; i += 4) { r += p[i]; g += p[i + 1]; b += p[i + 2]; } const n = p.length / 4, mix = (v) => Math.round(v / n * 0.55 + 255 * 0.45);
        TCACHE[u] = mix(r) + ',' + mix(g) + ',' + mix(b); } catch (e) { TCACHE[u] = ''; } };
    im.onerror = () => { TCACHE[u] = ''; }; im.src = u; return null; };
  setInterval(() => { const L = document.getElementById('tcidleL'); if (!L) return; const on = window.__tcGlassTint !== false;
    let t = '255,255,255';
    if (on) { const ph = L.querySelector('.phw .ph'); const m = ph && /url\(["']?([^"')]+)/.exec(ph.style.backgroundImage || ''); tintUrl = m ? m[1] : '';
      t = (tintUrl && photoTint(tintUrl)) || hourTint(); }
    if (L.style.getPropertyValue('--gt') !== t) L.style.setProperty('--gt', t); }, 1000);
})();
