/* Tom's Car 0.9.33 — looks and small helpers:
   #374 the "rồi … m" chip under the turn panel never covers the round buttons (power button);
   #376 the music panel sub-tabs scroll with the mouse: ‹ › arrows, wheel, drag, the lit tab slides into view;
   #377 five text-only road bar looks; #382 tab looks (old fixed, round + label, pill); #383 colours of the bars;
   #385 taller rows in the music panel; #389 3D covers, 3D bar looks, album cover flow, 3D page change;
   #390 12 effects for the time dot, season look on the music bar (Christmas / Tết), hold a row for a quick menu. */
(function () {
  var Q = 'html:not(#q1):not(#q2) body:not(#q3):not(#q4):not(#q5)';
  var COL = {
    hl: ['linear-gradient(100deg,rgba(124,132,196,.94),rgba(112,154,142,.94))', 'linear-gradient(100deg,rgba(62,68,118,.96),rgba(44,78,70,.96))'],
    tim: ['linear-gradient(180deg,#7A7EB0,#555A8C)', 'linear-gradient(180deg,#393C63,#282A45)'],
    ngoc: ['linear-gradient(180deg,#6FAEAA,#4A8389)', 'linear-gradient(180deg,#285254,#1B3A3D)'],
    hh: ['linear-gradient(100deg,#9C7AAE,#D49C88)', 'linear-gradient(100deg,#4A3456,#5E3F3B)']
  };
  var BARS = ['.ckp', '.samwx', '.wxp', '#tcdevpill.rdp:not(.rds-txt):not(.rds-sign)', '.nvtop', '.nvtopthen', '.gobox', '.tab3', '.glr', '#tcbar.jbpill', '[role="menu"]'];
  var css = '';
  Object.keys(COL).forEach(function (k) {
    var sel = function (night) { return BARS.map(function (b) { return Q + '.bc-' + k + (night ? '.sam-night' : '') + ' ' + b; }).join(','); };
    css += sel(false) + '{background:' + COL[k][0] + '!important;color:#FFFFFF!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 0 0 1px rgba(255,255,255,.18),0 8px 18px rgba(0,0,0,.28)!important}';
    css += sel(true) + '{background:' + COL[k][1] + '!important}';
    css += Q + '.bc-' + k + ' .tab3[aria-pressed="true"]{background:linear-gradient(180deg,#FFB64A,#E8901C)!important;color:#2A1A00!important}';
  });
  /* #377 text-only premium road bar looks */
  var RD = Q + ' #tcdevpill.rds-txt';
  css += RD + '.rdx-tbold .rdname{font-weight:900!important;font-size:22px!important;color:#FFFFFF!important;-webkit-text-stroke:1.2px #0B1A24;paint-order:stroke fill;text-shadow:0 3px 6px rgba(0,0,0,.55)!important}';
  css += RD + '.rdx-tgold .rdname{font-weight:900!important;font-size:21px!important;background:linear-gradient(180deg,#FFF3B8,#F2C14E 45%,#B5821E 55%,#F6D776);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6));text-shadow:none!important}';
  css += RD + '.rdx-temb .rdname{font-weight:900!important;font-size:21px!important;color:#E9F1F6!important;text-shadow:0 1px 0 #B9C7D1,0 2px 0 #9DAEBB,0 3px 0 #8296A5,0 4px 0 #6E8394,0 6px 8px rgba(0,0,0,.6)!important}';
  css += RD + '.rdx-tline .rdname{font-weight:900!important;font-size:21px!important;color:#FFFFFF!important;text-transform:uppercase;letter-spacing:1px;border-bottom:4px solid #FBB040;padding-bottom:2px;text-shadow:0 2px 4px rgba(0,0,0,.7)!important}';
  css += RD + '.rdx-tsilv .rdname{font-weight:900!important;font-size:21px!important;background:linear-gradient(180deg,#FFFFFF,#C9D3DA 45%,#7E8C97 52%,#E6ECF0);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 2px 2px rgba(0,0,0,.65));text-shadow:none!important}';
  css += RD + ':is(.rdx-tbold,.rdx-tgold,.rdx-temb,.rdx-tline,.rdx-tsilv) :is(.rdlbl,.rdsub){color:#FFFFFF!important;text-shadow:0 0 3px #0B1A24,0 1px 2px #0B1A24!important}';
  /* #382 tab looks — always centred, never spill out; the lit tab is orange */
  var TB = Q + ':not(.tabs-mini) .tabrow .tab3';
  css += TB + '{overflow:hidden!important;justify-content:center!important;align-items:center!important;text-align:center!important}';
  css += TB + ' .tbl{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;color:inherit}';
  css += TB + '[aria-pressed="true"]{background:linear-gradient(180deg,#FFB64A,#E8901C)!important;color:#2A1A00!important}';
  css += Q + '.tbs-old.tabs-v:not(.tabs-mini) .tabrow .tab3{width:70px!important;height:70px!important;border-radius:35px!important;flex-direction:column!important;gap:2px!important;padding:4px 3px!important;font-size:10.5px!important;font-weight:800!important;line-height:1.05!important;color:#FFFFFF;text-shadow:0 1px 2px rgba(0,0,0,.55)}';
  css += Q + '.tbs-old.tabs-v:not(.tabs-mini) .tabrow .tab3 .tbl{max-width:62px;letter-spacing:-.2px}';
  css += Q + '.tbs-old.tabs-v:not(.tabs-mini) .tabrow .tab3 .tbic{width:20px;height:20px;flex-shrink:0}';
  css += Q + '.tbs-old.tabs-v:not(.tabs-mini) section[aria-label="Workspace"]{left:102px!important}';
  /* B: round icon, label under it on a soft pill */
  css += Q + '.tbs-b:not(.tabs-mini) .tabrow .tab3{background:transparent!important;box-shadow:none!important;flex-direction:column!important;gap:5px!important;width:104px!important;height:auto!important;padding:0!important;border-radius:0!important;color:#FFFFFF!important}';
  css += Q + '.tbs-b:not(.tabs-mini) .tabrow .tab3 .tbic{width:30px;height:30px;padding:18px;border-radius:50%;background:linear-gradient(180deg,#4A8CE8,#2F6FD0);box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 6px 12px rgba(0,0,0,.3);color:#FFFFFF;flex-shrink:0}';
  css += Q + '.tbs-b:not(.tabs-mini) .tabrow .tab3[aria-pressed="true"]{background:transparent!important;color:#FFFFFF!important}';
  css += Q + '.tbs-b:not(.tabs-mini) .tabrow .tab3[aria-pressed="true"] .tbic{background:linear-gradient(180deg,#FFB64A,#E8901C);color:#2A1A00}';
  css += Q + '.tbs-b:not(.tabs-mini) .tabrow .tab3 .tbl{font-size:13px;font-weight:900;background:rgba(13,30,48,.8);padding:3px 10px;border-radius:10px;max-width:100px}';
  css += Q + '.tbs-b:not(.tabs-mini) .tabrow .tab3::before{display:none!important}';
  css += Q + '.tbs-b.tabs-v:not(.tabs-mini) section[aria-label="Workspace"]{left:136px!important}';
  /* 0.9.34: round + label tabs down the left side are a bit smaller, so the last label stays clear of the voice buttons while guiding */
  css += Q + '.tbs-b.tabs-v:not(.tabs-mini) .tabrow{gap:4px!important}';
  css += Q + '.tbs-b.tabs-v:not(.tabs-mini) .tabrow .tab3{gap:3px!important}';
  css += Q + '.tbs-b.tabs-v:not(.tabs-mini) .tabrow .tab3 .tbic{width:26px;height:26px;padding:14px}';
  css += Q + '.tbs-b.tabs-v:not(.tabs-mini) .tabrow .tab3 .tbl{font-size:12px;padding:2px 8px}';
  /* C: horizontal pill, icon left, label right */
  css += Q + '.tbs-c:not(.tabs-mini) .tabrow .tab3{flex-direction:row!important;justify-content:flex-start!important;gap:10px!important;width:178px!important;height:52px!important;padding:0 16px!important;border-radius:26px!important;font-size:16px!important;font-weight:900!important;color:#FFFFFF}';
  css += Q + '.tbs-c:not(.tabs-mini) .tabrow .tab3 .tbl{text-align:left}';
  css += Q + '.tbs-c:not(.tabs-mini) .tabrow .tab3 .tbic{width:22px;height:22px;flex-shrink:0}';
  css += Q + '.tbs-c.tabs-v:not(.tabs-mini) section[aria-label="Workspace"]{left:210px!important}';
  /* #385 a little taller rows */
  css += Q + ' #tcmp .mprow{min-height:46px;box-sizing:border-box}';
  css += Q + ' #tcmp .mprow button span:first-child{font-size:15px}';
  /* #376 arrows for the sub-tab row */
  css += '#tc33ar{position:fixed;z-index:99980;display:none;pointer-events:none}#tc33ar button{pointer-events:auto;position:absolute;top:0;width:30px;height:30px;border:0;border-radius:15px;background:rgba(251,176,64,.95);color:#2A1A00;font-size:18px;font-weight:900;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.4)}';
  css += Q + ' #tcmp .mptabs{cursor:grab}';
  /* #389 3D covers */
  var CV = Q + ' #tcbar .jbcov';
  css += Q + '.cv3-tilt #tcbar .jbcov{transform:perspective(220px) rotateY(-24deg) rotateX(8deg);border-radius:12px!important;box-shadow:6px 8px 12px rgba(0,0,0,.55)!important;transition:transform .4s}';
  css += Q + '.cv3-tilt #tcbar .jbcov>span,' + Q + '.cv3-tilt #tcbar .jbcov>svg{border-radius:12px!important}';
  css += Q + '.cv3-vinyl #tcbar .jbcov{border-radius:50%!important;background:repeating-radial-gradient(circle,#111 0 2px,#262626 2px 3px)!important;box-shadow:0 0 0 2px #000,4px 6px 10px rgba(0,0,0,.6)!important;transform:perspective(220px) rotateX(18deg)}';
  css += Q + '.cv3-vinyl #tcbar .jbcov>span{transform:scale(.46);animation:tc33spin 4s linear infinite}';
  css += Q + '.cv3-cd #tcbar .jbcov{border-radius:50%!important;background:conic-gradient(from 0deg,#D9E2EA,#F5D0F0,#C9F0F5,#F2F0C4,#D9E2EA)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.8),4px 6px 10px rgba(0,0,0,.5)!important;transform:perspective(220px) rotateX(16deg)}';
  css += Q + '.cv3-cd #tcbar .jbcov>span{transform:scale(.55);animation:tc33spin 3s linear infinite}';
  css += Q + '.cv3-cd #tcbar .jbcov::after{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:#C9D3DA;box-shadow:0 0 0 2px rgba(0,0,0,.25)}';
  css += Q + '.cv3-cass #tcbar .jbcov{width:74px!important;border-radius:6px!important;background:linear-gradient(180deg,#3A3F46,#1E2227)!important;box-shadow:inset 0 0 0 2px #575E66,4px 6px 10px rgba(0,0,0,.6)!important;transform:perspective(220px) rotateX(12deg)}';
  css += Q + '.cv3-cass #tcbar .jbcov>span,' + Q + '.cv3-cass #tcbar .jbcov>svg{width:62px!important;height:26px!important;border-radius:3px!important;margin:6px auto 0;display:block}';
  css += Q + '.cv3-cass #tcbar .jbcov::after{content:"";position:absolute;left:14px;right:14px;bottom:8px;height:16px;border-radius:8px;background:radial-gradient(circle at 12px 8px,#ddd 0 4px,transparent 5px),radial-gradient(circle at calc(100% - 12px) 8px,#ddd 0 4px,transparent 5px),#111}';
  css += '@keyframes tc33spin{to{transform:scale(var(--s,.5)) rotate(360deg)}}';
  css += Q + '.fx-moving #tcbar .jbcov>span{animation-duration:12s!important}';
  /* #389 3D bar looks */
  css += Q + ' #tcbar.mp3-g3d{background:linear-gradient(180deg,rgba(255,255,255,.32),rgba(255,255,255,.10))!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.7),inset 0 0 0 1.5px rgba(255,255,255,.45),inset 0 -6px 14px rgba(0,0,0,.16),0 14px 28px rgba(0,0,0,.30)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}';
  css += Q + '.fx-moving #tcbar.mp3-g3d{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(60,90,120,.92)!important}';
  css += Q + ' #tcbar.mp3-soft3d{background:linear-gradient(180deg,#5E9CEA,#3A78CC)!important;box-shadow:inset 0 6px 10px rgba(255,255,255,.35),inset 0 -10px 16px rgba(0,0,0,.28),0 16px 26px rgba(0,0,0,.32)!important}';
  css += Q + ' #tcbar.mp3-chrome3d{background:linear-gradient(180deg,#F4F7FA 0%,#C2CCD4 40%,#8D99A3 52%,#DCE3E8 100%)!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.9),inset 0 -3px 6px rgba(0,0,0,.25),0 12px 22px rgba(0,0,0,.35)!important}';
  css += Q + ' #tcbar.mp3-chrome3d :is(.mq,span,button){color:#1A252E!important;text-shadow:0 1px 0 rgba(255,255,255,.7)!important}';
  css += Q + ' #tcbar.mp3-amp3d{background:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 1px,rgba(0,0,0,.05) 1px 3px),linear-gradient(180deg,#3B2A1C,#1E140C)!important;box-shadow:inset 0 0 0 2px #C8A15A,inset 0 2px 0 rgba(255,230,170,.5),0 12px 22px rgba(0,0,0,.4)!important}';
  css += Q + ' #tcbar.mp3-amp3d :is(.mq,span){color:#FFD99A!important;text-shadow:0 0 8px rgba(255,170,60,.6)!important}';
  css += Q + ' #tcbar.mp3-amp3d .jbbtn{background:radial-gradient(circle at 40% 30%,#E9C987,#9A7230)!important;color:#2A1A00!important}';
  /* #390 time dot effects */
  var K = Q + ' #tcbar .jbknob', F = Q + ' #tcbar .jbfill';
  css += Q + ' #tcbar .jbtrk{overflow:visible!important}';
  css += Q + '.tdot-glow #tcbar .jbknob{box-shadow:0 0 6px 2px #FFF4C2,0 0 14px 4px rgba(251,176,64,.7);animation:tc33pulse 1.2s ease-in-out infinite}';
  css += '@keyframes tc33pulse{50%{box-shadow:0 0 10px 4px #FFF4C2,0 0 24px 8px rgba(251,176,64,.9)}}';
  css += Q + '.tdot-ring #tcbar .jbknob::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid #7CF3FF;animation:tc33ring 1.6s ease-out infinite}';
  css += '@keyframes tc33ring{from{transform:scale(1);opacity:.9}to{transform:scale(3.2);opacity:0}}';
  css += Q + '.tdot-spark #tcbar .jbknob{background:#FFFFFF!important;box-shadow:0 0 8px #FFFFFF,-10px 0 6px rgba(255,255,255,.6),-22px 0 6px rgba(255,255,255,.35),-36px 0 6px rgba(255,255,255,.15)}';
  css += Q + '.tdot-spark #tcbar .jbknob::after{content:"";position:absolute;left:-6px;top:-6px;width:24px;height:24px;background:radial-gradient(#fff 0 1px,transparent 2px) 2px 3px/8px 8px;animation:tc33tw 1.4s steps(2) infinite}';
  css += '@keyframes tc33tw{50%{opacity:.2}}';
  css += Q + '.tdot-vinyl #tcbar .jbknob{width:16px!important;height:16px!important;top:-6px!important;background:repeating-radial-gradient(circle,#111 0 1px,#333 1px 2px)!important;box-shadow:0 0 0 1px #000;animation:tc33spin2 1.2s linear infinite}';
  css += Q + '.tdot-vinyl #tcbar .jbknob::after{content:"";position:absolute;left:5px;top:5px;width:6px;height:6px;border-radius:50%;background:#FBB040}';
  css += '@keyframes tc33spin2{to{transform:rotate(360deg)}}';
  css += Q + '.tdot-theme #tcbar .jbknob{width:18px!important;height:18px!important;top:-7px!important;border-radius:0!important;background:#FFD54A!important;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);filter:drop-shadow(0 0 4px #FFE58A);animation:tc33spin2 6s linear infinite}';
  css += Q + '.tdot-theme.ssn-tet #tcbar .jbknob{background:radial-gradient(circle,#E8901C 0 3px,#FFD23A 3px)!important;clip-path:polygon(50% 0,65% 30%,98% 35%,72% 58%,80% 95%,50% 76%,20% 95%,28% 58%,2% 35%,35% 30%)}';
  css += Q + '.tdot-saber #tcbar .jbfill{background:#FFFFFF!important;box-shadow:0 0 4px 1px #9FE4FF,0 0 10px 3px #3FB4FF,0 0 18px 6px rgba(63,180,255,.5)}';
  css += Q + '.tdot-saber #tcbar .jbknob{background:#E8F7FF!important;box-shadow:0 0 10px 4px #3FB4FF}';
  css += Q + '.tdot-saber2 #tcbar .jbfill{background:#FFFFFF!important;box-shadow:0 0 4px 1px #FF9FB0,0 0 10px 3px #FF3F6A,0 0 18px 6px rgba(255,63,106,.5)}';
  css += Q + '.tdot-saber2 #tcbar .jbtrk{box-shadow:0 0 4px 1px #9FE4FF,0 0 10px 3px rgba(63,180,255,.6)}';
  css += Q + '.tdot-saber2 #tcbar .jbknob{background:#FFFFFF!important;box-shadow:0 0 10px 4px #C07CFF}';
  css += Q + '.tdot-rainbow #tcbar .jbfill{background:linear-gradient(90deg,#FF3B3B,#FF9F1C,#FFE14D,#4CD964,#3FB4FF,#5856D6,#C643FC)!important;background-size:200% 100%!important;animation:tc33rb 3s linear infinite;box-shadow:0 0 8px rgba(255,255,255,.5)}';
  css += '@keyframes tc33rb{to{background-position:200% 0}}';
  css += Q + '.tdot-shoot #tcbar .jbknob::after{content:"";position:absolute;left:10px;top:4px;width:40px;height:3px;border-radius:2px;background:linear-gradient(90deg,#7CF3FF,transparent);animation:tc33shoot 1s linear infinite}';
  css += '@keyframes tc33shoot{from{transform:translateX(0);opacity:1}to{transform:translateX(60px);opacity:0}}';
  css += Q + '.tdot-shoot #tcbar .jbknob{box-shadow:0 0 10px 3px #7CF3FF}';
  css += Q + '.tdot-plasma #tcbar .jbfill{background:linear-gradient(90deg,#7B2FF7,#C77DFF,#7B2FF7)!important;background-size:60px 100%!important;animation:tc33rb 1.6s linear infinite;box-shadow:0 0 8px 2px rgba(199,125,255,.7)}';
  css += Q + '.tdot-plasma #tcbar .jbknob{box-shadow:0 0 12px 5px #C77DFF;animation:tc33pulse2 .9s ease-in-out infinite}';
  css += '@keyframes tc33pulse2{50%{box-shadow:0 0 18px 7px #E0AAFF}}';
  css += Q + '.tdot-comet #tcbar .jbknob{box-shadow:0 0 8px 3px #FFE9A8}';
  css += Q + '.tdot-comet #tcbar .jbknob::before{content:"";position:absolute;right:8px;top:2px;width:56px;height:8px;border-radius:4px;background:linear-gradient(90deg,transparent,rgba(255,233,168,.9));filter:blur(1px)}';
  css += Q + '.tdot-stage #tcbar .jbknob{box-shadow:0 0 10px 3px #5FE3A1}';
  css += Q + '.tdot-stage #tcbar .jbknob::after{content:"";position:absolute;left:5px;bottom:6px;width:2px;height:60px;transform-origin:50% 100%;background:linear-gradient(0deg,#5FE3A1,transparent);box-shadow:-14px 6px 0 -1px rgba(95,227,161,.5),14px 6px 0 -1px rgba(95,227,161,.5);animation:tc33beam 2.4s ease-in-out infinite}';
  css += '@keyframes tc33beam{0%,100%{transform:rotate(-24deg)}50%{transform:rotate(24deg)}}';
  css += Q + '.fx-moving #tcbar :is(.jbknob,.jbfill),' + Q + '.fx-moving #tcbar .jbknob::after,' + Q + '.fx-moving #tcbar .jbknob::before{animation-duration:4s!important;filter:saturate(.7)}';
  css += Q + '.tdot-off #tcbar .jbknob{box-shadow:none!important}';
  /* #390 season overlay on the music bar */
  css += '#tc33ss{position:fixed;z-index:99970;pointer-events:none;display:none;border-radius:40px;overflow:hidden}';
  css += '#tc33ss.xmas{box-shadow:inset 0 0 0 2px rgba(255,80,80,.55),inset 0 0 14px rgba(80,220,120,.35)}';
  css += '#tc33ss.xmas::before{content:"";position:absolute;left:16px;right:16px;top:3px;height:7px;background:radial-gradient(circle,#FF4B4B 0 2.5px,transparent 3px) 0 0/26px 7px,radial-gradient(circle,#4CD964 0 2.5px,transparent 3px) 13px 0/26px 7px;animation:tc33tw 1.6s steps(2) infinite}';
  css += '#tc33ss.tet{box-shadow:inset 0 0 0 2px rgba(255,210,58,.7),inset 0 0 16px rgba(230,40,40,.35)}';
  css += '#tc33ss.tet::before{content:"";position:absolute;left:16px;right:16px;top:3px;height:8px;background:radial-gradient(circle,#FFD23A 0 3px,#E8901C 3px 4px,transparent 4.5px) 0 0/30px 8px}';
  css += '#tc33ss i{position:absolute;bottom:4px;width:16px;height:16px}';
  css += '#tc33ss.xmas i{background:#FFD54A;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}';
  css += '#tc33ss.tet i{background:radial-gradient(circle,#E8901C 0 2px,#FFD23A 2.5px);clip-path:polygon(50% 0,65% 30%,98% 35%,72% 58%,80% 95%,50% 76%,20% 95%,28% 58%,2% 35%,35% 30%)}';
  /* #390 quick menu */
  css += '#tc33qm{position:fixed;z-index:99995;background:#22384A;border-radius:14px;box-shadow:0 10px 28px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.15);padding:6px;display:flex;flex-direction:column;gap:4px;font-family:Nunito,sans-serif}';
  css += '#tc33qm button{border:0;border-radius:10px;background:transparent;color:#FFFFFF;font:800 15px Nunito,sans-serif;padding:10px 16px;text-align:left;cursor:pointer;white-space:nowrap}#tc33qm button:hover{background:rgba(255,255,255,.1)}';
  /* #389 album cover flow */
  css += Q + ' #tcmp .scrl.cflow{flex-direction:row!important;overflow-x:auto!important;overflow-y:hidden!important;align-items:center!important;gap:0!important;padding:10px 40% !important;perspective:900px;scrollbar-width:none}';
  css += Q + ' #tcmp .scrl.cflow::-webkit-scrollbar{display:none}';
  css += Q + ' #tcmp .scrl.cflow .mprow{flex-direction:column!important;width:150px!important;min-width:150px;height:210px!important;margin:0 -18px;padding:10px!important;border-radius:14px!important;background:linear-gradient(180deg,#2E3F52,#1C2733)!important;box-shadow:0 14px 24px rgba(0,0,0,.45)!important;transition:transform .25s;justify-content:flex-start!important}';
  css += Q + ' #tcmp .scrl.cflow .mprow>span:first-child{width:120px!important;height:120px!important;border-radius:8px!important;font-size:42px!important}';
  css += Q + ' #tcmp .scrl.cflow .mprow button{width:100%;text-align:center!important}';
  /* #389 page change in 3D */
  css += Q + '.pfx-flip #ui.tc33pg{animation:tc33flip .42s cubic-bezier(.2,.7,.3,1)}@keyframes tc33flip{from{transform:perspective(1600px) rotateY(-12deg) scale(.97);opacity:.4}to{transform:none;opacity:1}}';
  css += Q + '.pfx-cube #ui.tc33pg{animation:tc33cube .45s cubic-bezier(.2,.7,.3,1);transform-origin:0 50%}@keyframes tc33cube{from{transform:perspective(1600px) rotateY(-28deg) translateX(60px);opacity:.3}to{transform:none;opacity:1}}';
  var st = document.createElement('style'); st.id = 'tcv33'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var sc = function () { return window.__stageScale || 1; };
  /* #374 / #397: keep the then-chip left of the round-button column. Written as a style rule (not on the element),
     because the app redraws the chip every second and would put it back — that made it jump back and forth. */
  var chipCss = document.createElement('style'); chipCss.id = 'tc33chip'; document.head.appendChild(chipCss);
  setInterval(function () {
    var ch = document.querySelector('.nvtopthen'), col = document.querySelector('#ui [data-fly="r"]'), rule = '';
    if (ch && col && col.offsetParent) { var a = ch.getBoundingClientRect(), b = col.getBoundingClientRect(), k = sc();
      if (b.top < a.bottom + 4 && b.bottom > a.top - 4) { var cw = Math.round(b.width / k); rule = '#ui .nvtopthen{right:' + (20 + cw + 12) + 'px!important;max-width:calc(100% - ' + (cw + 260) + 'px)!important}'; } }
    if (chipCss.textContent !== rule) chipCss.textContent = rule;
  }, 400);
  /* #376: sub-tab row with a mouse */
  var ar = document.createElement('div'); ar.id = 'tc33ar'; ar.innerHTML = '<button aria-label="Tab trước">‹</button><button aria-label="Tab sau">›</button>'; document.body.appendChild(ar);
  var bL = ar.children[0], bR = ar.children[1];
  var row = function () { return document.querySelector('#tcmp .mptabs'); };
  bL.onclick = function (e) { e.stopPropagation(); var r = row(); if (r) r.scrollBy({ left: -160, behavior: 'smooth' }); };
  bR.onclick = function (e) { e.stopPropagation(); var r = row(); if (r) r.scrollBy({ left: 160, behavior: 'smooth' }); };
  var lastOn = '';
  setInterval(function () {
    var r = row(); if (!r || !r.offsetParent) { ar.style.display = 'none'; return; }
    var over = r.scrollWidth > r.clientWidth + 4; var b = r.getBoundingClientRect();
    if (over) { ar.style.display = 'block'; ar.style.left = (b.left - 2) + 'px'; ar.style.top = (b.top + (b.height - 30) / 2 - 3) + 'px'; ar.style.width = (b.width + 4) + 'px'; ar.style.height = '30px';
      bL.style.left = '0'; bR.style.right = '0'; bL.style.display = r.scrollLeft > 2 ? 'block' : 'none'; bR.style.display = r.scrollLeft + r.clientWidth < r.scrollWidth - 2 ? 'block' : 'none'; } else ar.style.display = 'none';
    var on = r.querySelector('[aria-pressed="true"]'); var key = on ? on.textContent : '';
    if (on && key !== lastOn) { lastOn = key; var ox = on.offsetLeft - (r.clientWidth - on.offsetWidth) / 2; r.scrollTo({ left: Math.max(0, ox), behavior: 'smooth' }); }
  }, 300);
  document.addEventListener('wheel', function (e) { var r = e.target && e.target.closest && e.target.closest('#tcmp .mptabs'); if (!r) return; if (r.scrollWidth <= r.clientWidth) return; r.scrollLeft += (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX); e.preventDefault(); }, { passive: false });
  var drag = null;
  document.addEventListener('pointerdown', function (e) { var r = e.target && e.target.closest && e.target.closest('#tcmp .mptabs, #tcmp .scrl.cflow'); if (!r || e.pointerType === 'touch') return; drag = { r: r, x: e.clientX, s: r.scrollLeft, moved: false }; }, true);
  document.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 6) drag.moved = true; if (drag.moved) drag.r.scrollLeft = drag.s - dx; }, true);
  document.addEventListener('pointerup', function () { if (drag && drag.moved) { var f = function (ev) { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', f, true); setTimeout(function () { document.removeEventListener('click', f, true); }, 60); } drag = null; }, true);
  /* #390: hold a row ~0.6 s for a quick menu (play / favourite / download) */
  var qm = null, hold = null;
  var closeQm = function () { if (qm) { qm.remove(); qm = null; } };
  document.addEventListener('pointerdown', function (e) { if (e.target && e.target.closest && e.target.closest('#tc33qm')) return; closeQm(); var rw = e.target && e.target.closest && e.target.closest('#tcmp .mprow'); if (!rw || (e.target.closest('button') && e.target.closest('button') !== rw.querySelector('button'))) return;
    var x = e.clientX, y = e.clientY; hold = { rw: rw, x: x, y: y, t: setTimeout(function () { hold.fired = true; var acts = []; var main = rw.querySelector('button');
      if (main) acts.push(['▶ Phát', function () { main.click(); }]);
      [].forEach.call(rw.querySelectorAll('button'), function (b) { if (b === main) return; var tx = (b.textContent || '').trim(); if (/^[★☆]$/.test(tx)) acts.push([tx === '★' ? '★ Bỏ Yêu Thích' : '☆ Thêm Yêu Thích', function () { b.click(); }]); else if (/Tải/.test(tx)) acts.push(['⬇ Tải tập này', function () { b.click(); }]); else if (tx === '🗑') acts.push(['🗑 Xoá', function () { b.click(); }]); });
      if (acts.length < 2) return; qm = document.createElement('div'); qm.id = 'tc33qm'; acts.forEach(function (a) { var b = document.createElement('button'); b.textContent = a[0]; b.onclick = function (ev) { ev.stopPropagation(); closeQm(); a[1](); }; qm.appendChild(b); });
      document.body.appendChild(qm); qm.style.left = Math.min(innerWidth - 220, x) + 'px'; qm.style.top = Math.min(innerHeight - qm.offsetHeight - 8, y) + 'px'; try { navigator.vibrate && navigator.vibrate(20); } catch (er) {} }, 600) };
  }, true);
  document.addEventListener('pointermove', function (e) { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 10) { clearTimeout(hold.t); hold = null; } }, true);
  document.addEventListener('pointerup', function () { if (hold) { clearTimeout(hold.t); if (hold.fired) { var f = function (ev) { if (ev.target.closest && ev.target.closest('#tc33qm')) return; ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', f, true); setTimeout(function () { document.removeEventListener('click', f, true); }, 80); } hold = null; } }, true);
  /* #390: season overlay that follows the music bar */
  var ss = document.createElement('div'); ss.id = 'tc33ss'; ss.innerHTML = '<i style="left:14px"></i><i style="right:14px"></i>'; document.body.appendChild(ss);
  setInterval(function () { var b = document.querySelector('#ui #tcbar'); var m = /ssn-(xmas|tet)/.exec(document.body.className);
    if (!b || !b.offsetParent || !m) { ss.style.display = 'none'; return; } var r = b.getBoundingClientRect(); ss.className = m[1]; ss.style.display = 'block'; ss.style.left = r.left + 'px'; ss.style.top = r.top + 'px'; ss.style.width = r.width + 'px'; ss.style.height = r.height + 'px'; }, 500);
  /* #389: album cover flow — Nhạc › Album, the list becomes a shelf of covers that turn as they slide */
  setInterval(function () { var ui = window.__ui; var on = ui && ui.state && ui.state.set && ui.state.set.albFlip !== false && ui.state.src === 'music' && ui.state.mpTab === 'albums' && !ui.state.musDrill && !(ui.state.mpQ || '').trim();
    var L = document.querySelector('#tcmp .scrl'); if (!L) return; L.classList.toggle('cflow', !!on); if (!on) { [].forEach.call(L.querySelectorAll('.mprow'), function (r) { if (r.style.transform) r.style.transform = ''; }); return; }
    var c = L.scrollLeft + L.clientWidth / 2; [].forEach.call(L.querySelectorAll('.mprow'), function (r) { var mid = r.offsetLeft + r.offsetWidth / 2, d = Math.max(-1, Math.min(1, (mid - c) / 260)); r.style.transform = 'rotateY(' + (-d * 55) + 'deg) translateZ(' + ((1 - Math.abs(d)) * 60) + 'px)'; r.style.zIndex = String(100 - Math.round(Math.abs(d) * 50)); }); }, 120);
  /* #389: 3D page change (not while driving) */
  var lastScr = null; setInterval(function () { var ui = window.__ui; if (!ui || !ui.state) return; var s = ui.state.scr; if (lastScr !== null && s !== lastScr && !document.body.classList.contains('fx-moving') && !/pfx-off/.test(document.body.className)) { var el = document.getElementById('ui'); if (el) { el.classList.remove('tc33pg'); void el.offsetWidth; el.classList.add('tc33pg'); setTimeout(function () { el.classList.remove('tc33pg'); }, 500); } } lastScr = s; }, 120);
})();
