// Tom's Car 0.9.19 (#208) — opening effects in 3D (the 0.9.18 sets — headlight, gauge, kangaroo, koala… — are gone).
//  glass: the panels come from behind the screen, tilted, and land in their places; a light sweeps over the glass
//  logo:  the TOM'S CAR word turns half a turn as a metal block, then shrinks into the corner as the screen appears
//  sky:   the live sky (time of day + weather) fills the screen, then the camera comes down onto the map at the car
// 0.9.37 (#474): + earth, particles, shatter, tiles, sign, garage, letters, season.
// About 1.5 s, a tap anywhere skips, no sounds. Nothing here touches the app's state: the overlay is a plain <div>.
(function () {
  'use strict';
  let cur = null;
  const css = `
.tcb{position:fixed;inset:0;z-index:9000;overflow:hidden;font-family:Bahnschrift,'Barlow Semi Condensed','Chakra Petch',sans-serif;color:#fff;-webkit-user-select:none;user-select:none;touch-action:none;perspective:900px}
.tcb .bg{position:absolute;inset:0;transition:opacity .5s ease}
.tcb .sweep{position:absolute;inset:-20% -40%;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.0) 44%,rgba(255,255,255,.28) 50%,rgba(255,255,255,0) 56%,transparent 60%);transform:translateX(-70%);animation:tcbSweep 1s ease-in-out .55s forwards;pointer-events:none}
.tcb .lg{position:absolute;left:50%;top:46%;transform-style:preserve-3d;white-space:nowrap;font-weight:700;font-size:min(13vw,104px);letter-spacing:3px;line-height:1}
.tcb .lg .f{display:block;background:linear-gradient(180deg,#ffffff 0%,#d9e3ea 38%,#7d8f9c 52%,#c5d2db 70%,#f4f8fa 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55))}
.tcb .lg .f b{font-weight:700;background:linear-gradient(180deg,#ffe2a8 0%,#fbb040 45%,#a86208 55%,#f6c46e 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.tcb .lg .x{position:absolute;inset:0;transform:translateZ(-14px);color:#0b2534;opacity:.9}
.tcb .lg.spin{animation:tcbSpin .9s cubic-bezier(.3,.7,.3,1) both}
.tcb .lg.go{transition:transform .55s cubic-bezier(.5,0,.3,1),opacity .55s ease,left .55s,top .55s;left:8%;top:5%;transform:translate(-50%,-50%) scale(.22);opacity:0}
.tcb .sl{position:absolute;left:50%;top:calc(46% + min(8vw,64px));transform:translateX(-50%);font-size:min(2.6vw,18px);color:#CFE6EE;opacity:0;animation:tcbIn .4s ease .5s forwards;white-space:nowrap;font-family:'Chakra Petch',sans-serif}
.tcb canvas{position:absolute;inset:0;width:100%;height:100%}
.tcb .cam{position:absolute;inset:0;transition:transform 1s cubic-bezier(.55,0,.4,1),opacity .9s ease}
.tcb .cam.down{transform:scale(2.6) translateY(18%);opacity:0}
.tcb .tl{display:flex;flex-direction:column;align-items:center;gap:2px;white-space:nowrap}
.tcb .tl img{width:min(34vw,270px);height:auto;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}
.tcb .tl .tw{font-weight:700;font-size:min(9vw,70px);letter-spacing:2px;line-height:1;text-shadow:0 3px 0 rgba(0,0,0,.35),0 8px 18px rgba(0,0,0,.45)}
.tcb .tl .t1{color:#48B0C8}.tcb .tl .t2{color:#FBB040}
.tcb .tl .ts{font-size:min(2.4vw,17px);color:#CFE6EE;margin-top:6px;letter-spacing:.5px}
.tcb .stage3{position:absolute;inset:0;perspective:1100px;display:flex;align-items:center;justify-content:center}
.tcb .card{position:relative;width:min(70vw,560px);height:min(42vw,330px);transform-style:preserve-3d;animation:tcbFlip 1.25s cubic-bezier(.3,.7,.25,1) both}
.tcb .card .fc{position:absolute;inset:0;border-radius:28px;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:linear-gradient(160deg,#2F7FE0,#123A6B);box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 30px 60px rgba(0,0,0,.45)}
.tcb .card .bk{transform:rotateY(180deg);background:linear-gradient(160deg,#0D2C40,#1E4A63)}
@keyframes tcbFlip{0%{transform:rotateY(180deg) rotateX(14deg) scale(.6);opacity:0}25%{opacity:1}75%{transform:rotateY(0) rotateX(0) scale(1)}100%{transform:rotateY(0) scale(1)}}
.tcb .cube{position:relative;width:min(44vw,340px);height:min(44vw,340px);transform-style:preserve-3d;animation:tcbCube 1.3s cubic-bezier(.45,.05,.3,1) both}
.tcb .cube .fc{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;border-radius:22px;background:linear-gradient(160deg,#2F7FE0,#123A6B);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
.tcb .cube .fc .tl img{width:min(30vw,230px)}.tcb .cube .fc .tl .tw{font-size:min(6vw,48px)}
@keyframes tcbCube{0%{transform:translateZ(-400px) rotateX(-30deg) rotateY(-180deg);opacity:0}20%{opacity:1}100%{transform:translateZ(0) rotateX(0) rotateY(0);opacity:1}}
.tcb .door{position:absolute;top:0;bottom:0;width:50%;overflow:hidden;background:linear-gradient(160deg,#2F7FE0,#123A6B);transition:transform 1s cubic-bezier(.6,0,.25,1)}
.tcb .door.l{left:0;transform-origin:0 50%;box-shadow:inset -2px 0 0 rgba(255,255,255,.35)}.tcb .door.r{right:0;transform-origin:100% 50%;box-shadow:inset 2px 0 0 rgba(255,255,255,.35)}
.tcb .door .in{position:absolute;top:0;bottom:0;width:200%;display:flex;align-items:center;justify-content:center}
.tcb .door.l .in{left:0}.tcb .door.r .in{right:0}
.tcb.open .door.l{transform:perspective(1200px) rotateY(105deg)}.tcb.open .door.r{transform:perspective(1200px) rotateY(-105deg)}
.tcb .ring{position:absolute;left:50%;top:50%;width:80vmin;height:80vmin;margin:-40vmin 0 0 -40vmin;border-radius:50%;border:6px solid rgba(72,176,200,.55);box-shadow:0 0 24px rgba(72,176,200,.5),inset 0 0 24px rgba(251,176,64,.25);animation:tcbRing 1.1s cubic-bezier(.5,0,.8,.6) both}
@keyframes tcbRing{0%{transform:scale(.02);opacity:0}25%{opacity:1}100%{transform:scale(2.6);opacity:0}}
.tcb .tun{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.05);opacity:0;animation:tcbOut .9s cubic-bezier(.2,.8,.2,1) .55s forwards}
@keyframes tcbOut{to{transform:translate(-50%,-50%) scale(1);opacity:1}}
.tcb .road{position:absolute;left:0;right:0;top:62%;height:4px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.7) 0 40px,transparent 40px 90px);animation:tcbRoad .5s linear infinite}
@keyframes tcbRoad{to{background-position:-90px 0}}
.tcb .sp{position:absolute;height:3px;border-radius:2px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8));animation:tcbSp .6s linear infinite}
@keyframes tcbSp{from{transform:translateX(60vw)}to{transform:translateX(-80vw)}}
.tcb .car{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);animation:tcbCar 1.5s cubic-bezier(.2,.9,.25,1) both}
@keyframes tcbCar{0%{transform:translate(-190vw,-50%) skewX(-12deg)}55%{transform:translate(-50%,-50%) skewX(4deg)}70%{transform:translate(-50%,-50%) skewX(0)}100%{transform:translate(-50%,-50%)}}
.tcb .car.go{animation:none;transition:transform .45s cubic-bezier(.6,0,.9,.4),opacity .45s;transform:translate(120vw,-50%) skewX(-10deg);opacity:0}
@keyframes tcbIn{to{opacity:1}}
@keyframes tcbSweep{to{transform:translateX(70%)}}
@keyframes tcbSpin{0%{transform:translate(-50%,-50%) rotateY(-180deg) rotateX(12deg) scale(.7);opacity:0}30%{opacity:1}100%{transform:translate(-50%,-50%) rotateY(0) rotateX(0) scale(1);opacity:1}}
/* 0.9.37 (#474): eight more openings */
.tcb .earth{position:absolute;left:50%;top:50%;width:min(46vmin,380px);height:min(46vmin,380px);margin:calc(min(46vmin,380px) / -2) 0 0 calc(min(46vmin,380px) / -2);border-radius:50%;background:#123 url(earth-day.jpg) 0 50% / 200% 100%;box-shadow:inset -26px -18px 60px rgba(0,0,0,.85),inset 10px 8px 30px rgba(255,255,255,.18),0 0 50px rgba(90,170,255,.55);animation:tcbEarth 1.45s cubic-bezier(.6,0,.4,1) both}
@keyframes tcbEarth{0%{background-position:-10% 50%;transform:scale(.35);opacity:0}15%{opacity:1}60%{background-position:-78% 62%;transform:scale(1)}100%{background-position:-80% 64%;transform:scale(9);opacity:0}}
.tcb .stars{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff,transparent),radial-gradient(1px 1px at 70% 30%,#fff,transparent),radial-gradient(1.2px 1.2px at 40% 80%,#cfe,transparent),radial-gradient(1px 1px at 85% 70%,#fff,transparent),radial-gradient(1.4px 1.4px at 25% 60%,#fff,transparent),radial-gradient(1px 1px at 55% 12%,#fff,transparent);background-color:#020814}
.tcb .pin{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#FBB040;box-shadow:0 0 0 6px rgba(251,176,64,.35),0 0 20px #FBB040;opacity:0;animation:tcbIn .3s ease .7s forwards}
.tcb .shard{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,#1A4A6A,#0D2C40 72%);transition:transform .75s cubic-bezier(.2,.8,.25,1),opacity .4s}
.tcb .flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 46%,rgba(255,255,255,.75),rgba(255,255,255,0) 55%);opacity:0}
.tcb .flash.on{animation:tcbFlash .5s ease-out}
@keyframes tcbFlash{0%{opacity:0}30%{opacity:1}100%{opacity:0}}
.tcb .tile{position:absolute;background:radial-gradient(ellipse at 50% 40%,#1A4A6A,#0D2C40 72%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06);transition:transform .45s cubic-bezier(.5,0,.3,1),opacity .45s;backface-visibility:hidden}
.tcb .over{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;transition:opacity .35s}
.tcb .sign{position:absolute;left:50%;top:14%;transform-origin:50% 0;transform-style:preserve-3d;animation:tcbSign 1s cubic-bezier(.3,1.5,.5,1) both}
.tcb .sign .bd{position:relative;padding:22px 40px 18px;border-radius:16px;background:linear-gradient(180deg,#0E7A47,#06633A);box-shadow:inset 0 0 0 5px #fff,inset 0 0 0 9px #06633A,0 18px 40px rgba(0,0,0,.55)}
.tcb .sign .bd .tl .tw{color:#fff;text-shadow:none}.tcb .sign .bd .tl .t1,.tcb .sign .bd .tl .t2{color:#fff}.tcb .sign .bd .tl .ts{color:#E6FFF0}
.tcb .sign .pole{position:absolute;top:100%;width:12px;height:60vh;background:linear-gradient(90deg,#8a959e,#e6ecf0,#8a959e)}
.tcb .sign .pole.a{left:22%}.tcb .sign .pole.b{right:22%}
@keyframes tcbSign{0%{transform:translateX(-50%) translateY(-90vh) rotateX(-70deg)}70%{transform:translateX(-50%) translateY(0) rotateX(8deg)}100%{transform:translateX(-50%) translateY(0) rotateX(0)}}
.tcb .sign.go{animation:none;transition:transform .55s cubic-bezier(.5,0,.3,1),opacity .55s;transform:translateX(-50%) rotateY(90deg);opacity:0}
.tcb .gdoor{position:absolute;left:0;right:0;top:0;height:100%;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(180deg,#B9C3CA 0 6px,#8E9AA3 6px 8px,#D5DCE1 8px 38px,#7E8A93 38px 42px);transition:transform .95s cubic-bezier(.55,0,.35,1)}
.tcb .gdoor .plate{padding:14px 26px;border-radius:14px;background:rgba(13,44,64,.92);box-shadow:0 6px 18px rgba(0,0,0,.4)}
.tcb .glow{position:absolute;left:0;right:0;bottom:0;height:0;background:linear-gradient(0deg,rgba(255,224,160,.9),rgba(255,224,160,0));transition:height .95s cubic-bezier(.55,0,.35,1)}
.tcb.up .gdoor{transform:translateY(-102%)}.tcb.up .glow{height:60%}
.tcb .word{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);display:flex;gap:2px;perspective:900px;font-weight:700;font-size:min(13vw,104px);letter-spacing:2px;line-height:1}
.tcb .word i{font-style:normal;display:inline-block;text-shadow:0 4px 0 rgba(0,0,0,.35),0 10px 22px rgba(0,0,0,.5);animation:tcbLet .7s cubic-bezier(.2,.9,.25,1) both}
.tcb .word i.c1{color:#48B0C8}.tcb .word i.c2{color:#FBB040}.tcb .word i.sp{width:.5em}
@keyframes tcbLet{0%{transform:translateZ(-900px) rotateX(70deg) rotateY(-40deg);opacity:0}40%{opacity:1}100%{transform:none;opacity:1}}
.tcb .word.go{transition:transform .5s cubic-bezier(.5,0,.3,1),opacity .5s,left .5s,top .5s;left:8%;top:5%;transform:translate(-50%,-50%) scale(.22);opacity:0}
body.tcfly-hold [data-fly]{opacity:0!important}
body.tcfly3 [data-fly]{animation:tcbLand .75s cubic-bezier(.2,.8,.2,1) both;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
body.tcfly3 [data-fly="tr"],body.tcfly3 [data-fly="r"]{animation-delay:.08s}
body.tcfly3 [data-fly="bl"]{animation-delay:.16s}
body.tcfly3 [data-fly="br"]{animation-delay:.22s}
@keyframes tcbLand{from{transform:perspective(800px) translate3d(0,0,-380px) rotateX(28deg);opacity:0}60%{opacity:1}to{transform:none;opacity:1}}
body.tcfly [data-fly]{animation:tcbFade .5s ease both}
@keyframes tcbFade{from{opacity:0}to{opacity:1}}
`;
  const addCss = () => { if (document.getElementById('tcbcss')) return; const s = document.createElement('style'); s.id = 'tcbcss'; s.textContent = css; document.head.appendChild(s); };
  const el = (tag, cls, html, st) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (st) e.style.cssText = st; return e; };
  let weak = null; const isWeak = () => { if (weak != null) return weak; weak = false;
    try { if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) weak = true; const c = document.createElement('canvas'), g = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!g) weak = true; else { const x = g.getExtension('WEBGL_debug_renderer_info'); const r = x ? String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)) : ''; if (/swiftshader|llvmpipe|software/i.test(r)) weak = true; const lose = g.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); } } catch (e) { weak = true; }
    return weak; };
  const land = (soft) => { document.body.classList.remove('tcfly-hold'); const c = soft || isWeak() ? 'tcfly' : 'tcfly3'; document.body.classList.add(c); setTimeout(() => document.body.classList.remove(c), 1300); };
  const finish = (root, done) => { if (!cur || cur.root !== root) return; cur = null; clearTimeout(root.__safe); document.body.classList.remove('tcfly-hold'); try { root.remove(); } catch (e) {} if (done) try { done(); } catch (e) {} };
  const end = (root, done, ms) => setTimeout(() => { root.style.transition = 'opacity .35s'; root.style.opacity = '0'; setTimeout(() => finish(root, done), 360); }, ms);

  const glass = (root, done) => {
    const bg = el('div', 'bg', '', 'background:radial-gradient(ellipse at 50% 40%,rgba(14,40,58,.78),rgba(3,17,28,.94))');   // no backdrop blur: too heavy while panels move in 3D
    root.appendChild(bg); root.appendChild(el('div', 'sweep'));
    document.body.classList.add('tcfly-hold');
    setTimeout(() => { land(false); bg.style.opacity = '0'; }, 120);
    end(root, done, 1350);
  };
  const logo = (root, done, o) => {
    const bg = el('div', 'bg', '', 'background:radial-gradient(ellipse at 50% 45%,#123a52,#03111C 70%)');
    const lg = el('div', 'lg spin', '<span class="x">TOM\'S CAR</span><span class="f">TOM\'S <b>CAR</b></span>');
    root.appendChild(bg); root.appendChild(lg); root.appendChild(el('div', 'sl', o.lang === 'en' ? 'Focus On One Thing And Do It Well' : 'Focus On One Thing And Do It Well'));
    document.body.classList.add('tcfly-hold');
    setTimeout(() => { lg.classList.remove('spin'); lg.style.transform = 'translate(-50%,-50%)'; void lg.offsetWidth; lg.classList.add('go'); bg.style.opacity = '0'; root.querySelector('.sl').style.opacity = '0'; land(false); }, 950);
    end(root, done, 1600);
  };
  const sky = (root, done, o) => {
    const cam = el('div', 'cam'); const cv = el('canvas'); cv.id = 'bootsky'; cam.appendChild(cv);
    root.appendChild(el('div', 'bg', '', 'background:#0a1830')); root.appendChild(cam);
    document.body.classList.add('tcfly-hold');
    // the map glides only once it has finished loading (0.9.18 lesson: moving it while loading froze an emulator)
    setTimeout(() => { cam.classList.add('down'); root.firstChild.style.opacity = '0'; if (o.mapFly && window.NAV && window.NAV.introFly) { try { window.NAV.introFly(1200); } catch (e) {} } }, 650);
    setTimeout(() => land(false), 1150);
    end(root, done, 1700);
  };

  // 0.9.25 (#286): five more 3D openings — every one shows the real Tom's Car logo (the swoosh car + TOM'S CAR, same as the app icon)
  const LOGO_SRC = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%228%2016%20292%2076%22%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M12%2074%20C60%2046%20104%2022%20160%2020%20C204%2018%20232%2030%20262%2054%20C236%2036%20206%2028%20162%2030%20C110%2032%2066%2052%2012%2074%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M96%2058%20C120%2040%20150%2034%20178%2034%20C204%2034%20222%2042%20236%2054%20C214%2048%20190%2046%20166%2046%20C140%2046%20118%2050%2096%2058%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M176%2058%20C214%2054%20256%2056%20290%2064%20C296%2066%20296%2071%20290%2071%20C254%2063%20216%2060%20176%2058%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M296%2076%20C292%2082%20286%2086%20276%2088%20C282%2084%20288%2080%20296%2076%20Z%20M200%2086%20C176%2090%20150%2090%20128%2087%20C150%2087%20176%2087%20200%2086%20Z%20M54%2086%20C40%2086%2026%2082%2016%2076%20C28%2080%2040%2083%2054%2086%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M58%2086%20C62%2070%2076%2062%2092%2062%20C108%2062%20120%2072%20124%2086%20C116%2076%20106%2070%2092%2070%20C78%2070%2066%2076%2058%2086%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M206%2086%20C210%2070%20224%2062%20240%2062%20C256%2062%20268%2072%20272%2086%20C264%2076%20254%2070%20240%2070%20C226%2070%20214%2076%20206%2086%20Z%22/%3E%3Cpath%20fill%3D%22%23FFE9A8%22%20d%3D%22M281%2063%20L291%2066%20L282%2067%20Z%22/%3E%3C/svg%3E';
  const logoHtml = (sl) => '<div class="tl"><img src="' + LOGO_SRC + '" alt=""><div class="tw"><span class="t1">TOM\'S</span> <span class="t2">CAR</span></div>' + (sl ? '<div class="ts">Focus On One Thing And Do It Well</div>' : '') + '</div>';
  const navyBg = () => el('div', 'bg', '', 'background:radial-gradient(ellipse at 50% 40%,#1A4A6A,#0D2C40 72%)');
  const flip = (root, done) => {
    const bg = navyBg(), st = el('div', 'stage3'), card = el('div', 'card', '<div class="fc">' + logoHtml(true) + '</div><div class="fc bk"></div>');
    st.appendChild(card); root.appendChild(bg); root.appendChild(st); document.body.classList.add('tcfly-hold');
    setTimeout(() => { card.style.transition = 'transform .5s cubic-bezier(.5,0,.3,1),opacity .5s'; card.style.animation = 'none'; card.style.transform = 'translateZ(-600px) rotateX(35deg)'; card.style.opacity = '0'; bg.style.opacity = '0'; land(false); }, 1250);
    end(root, done, 1750);
  };
  const cube = (root, done) => {
    const bg = navyBg(), st = el('div', 'stage3'), d = 'min(22vw,170px)', cb = el('div', 'cube');
    [['rotateY(0)', true], ['rotateY(90deg)', false], ['rotateY(180deg)', true], ['rotateY(-90deg)', false], ['rotateX(90deg)', false], ['rotateX(-90deg)', false]].forEach(([r, lg]) => cb.appendChild(el('div', 'fc', lg ? logoHtml(false) : '', 'transform:' + r + ' translateZ(' + d + ')')));
    st.appendChild(cb); root.appendChild(bg); root.appendChild(st); document.body.classList.add('tcfly-hold');
    setTimeout(() => { cb.style.animation = 'none'; cb.style.transition = 'transform .5s cubic-bezier(.5,0,.3,1),opacity .5s'; cb.style.transform = 'translateZ(-700px) rotateY(90deg)'; cb.style.opacity = '0'; bg.style.opacity = '0'; land(false); }, 1300);
    end(root, done, 1800);
  };
  const doors = (root, done) => {
    const L = el('div', 'door l', '<div class="in">' + logoHtml(true) + '</div>'), R = el('div', 'door r', '<div class="in">' + logoHtml(true) + '</div>');
    root.appendChild(L); root.appendChild(R); document.body.classList.add('tcfly-hold');
    setTimeout(() => { root.classList.add('open'); }, 750);
    setTimeout(() => land(false), 950);
    end(root, done, 1750);
  };
  const tunnel = (root, done) => {
    root.appendChild(navyBg());
    for (let i = 0; i < 6; i++) root.appendChild(el('div', 'ring', '', 'animation-delay:' + (i * 0.12) + 's'));
    const t = el('div', 'tun', logoHtml(true)); root.appendChild(t); document.body.classList.add('tcfly-hold');
    setTimeout(() => { t.style.transition = 'transform .45s cubic-bezier(.5,0,.8,.4),opacity .45s'; t.style.animation = 'none'; t.style.transform = 'translate(-50%,-50%) scale(3)'; t.style.opacity = '0'; root.firstChild.style.opacity = '0'; land(false); }, 1450);
    end(root, done, 1900);
  };
  const drive = (root, done) => {
    root.appendChild(navyBg()); root.appendChild(el('div', 'road'));
    for (let i = 0; i < 8; i++) root.appendChild(el('div', 'sp', '', 'top:' + (20 + i * 8) + '%;left:' + (i * 13 % 60) + '%;width:' + (60 + i * 17 % 80) + 'px;animation-delay:' + (i * 0.07) + 's'));
    const c = el('div', 'car', logoHtml(true)); root.appendChild(c); document.body.classList.add('tcfly-hold');
    setTimeout(() => { c.classList.add('go'); root.firstChild.style.opacity = '0'; land(false); }, 1500);
    end(root, done, 1950);
  };

  // ---------- 0.9.37 (#474): eight more openings, ~1.5 s each, a tap skips, no sound ----------
  /* 1. the Earth turns, the camera flies down to Australia and onto the car */
  const earth = (root, done, o) => {
    root.appendChild(el('div', 'stars')); const e = el('div', 'earth'); root.appendChild(e); root.appendChild(el('div', 'pin')); document.body.classList.add('tcfly-hold');
    setTimeout(() => { root.firstChild.style.transition = 'opacity .5s'; root.firstChild.style.opacity = '0'; if (o.mapFly && window.NAV && window.NAV.introFly) { try { window.NAV.introFly(1000); } catch (x) {} } land(false); }, 1250);
    end(root, done, 1700);
  };
  /* 2. thousands of points of light come together into TOM'S CAR, then scatter into the screen */
  const particles = (root, done) => {
    root.appendChild(navyBg()); const cv = el('canvas'); root.appendChild(cv); document.body.classList.add('tcfly-hold');
    const W = cv.width = Math.round(innerWidth * Math.min(2, devicePixelRatio || 1)), H = cv.height = Math.round(innerHeight * Math.min(2, devicePixelRatio || 1)), g = cv.getContext('2d');
    const off = document.createElement('canvas'); off.width = W; off.height = H; const o2 = off.getContext('2d'); const fs = Math.min(W * 0.13, H * 0.2);
    o2.font = '700 ' + fs + 'px Bahnschrift, "Barlow Semi Condensed", sans-serif'; o2.textAlign = 'center'; o2.textBaseline = 'middle';
    const wT = o2.measureText("TOM'S ").width, wC = o2.measureText('CAR').width, x0 = W / 2 - (wT + wC) / 2;
    o2.textAlign = 'left'; o2.fillStyle = '#48B0C8'; o2.fillText("TOM'S ", x0, H * 0.46); o2.fillStyle = '#FBB040'; o2.fillText('CAR', x0 + wT, H * 0.46);
    const img = o2.getImageData(0, 0, W, H).data, pts = [], step = Math.max(3, Math.round(fs / (isWeak() ? 14 : 26)));
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) { const i = (y * W + x) * 4; if (img[i + 3] > 128) pts.push([x, y, 'rgb(' + img[i] + ',' + img[i + 1] + ',' + img[i + 2] + ')']); }
    const P = pts.map((p) => ({ tx: p[0], ty: p[1], c: p[2], x: Math.random() * W, y: Math.random() * H, z: Math.random(), d: Math.random() * 0.25 }));
    const t0 = performance.now(), r = Math.max(1.2, step * 0.42);
    const fr = (now) => { if (!root.isConnected) return; const t = (now - t0) / 1000; g.clearRect(0, 0, W, H);
      P.forEach((p) => { let k = Math.min(1, Math.max(0, (t - p.d) / 0.85)); k = 1 - Math.pow(1 - k, 3); let x = p.x + (p.tx - p.x) * k, y = p.y + (p.ty - p.y) * k, a = 1;
        if (t > 1.15) { const s = (t - 1.15) / 0.45; x += (p.tx - W / 2) * s * (0.6 + p.z); y += (p.ty - H / 2) * s * (0.6 + p.z); a = Math.max(0, 1 - s); }
        g.globalAlpha = a * (0.6 + 0.4 * p.z); g.fillStyle = p.c; g.fillRect(x - r / 2, y - r / 2, r, r); });
      if (t < 1.7) requestAnimationFrame(fr); };
    requestAnimationFrame(fr);
    setTimeout(() => { root.firstChild.style.opacity = '0'; land(false); }, 1150);
    end(root, done, 1650);
  };
  /* 3. broken glass running backwards: the pieces fly in from every side and close into the screen, a flash when it is whole */
  const shatter = (root, done) => {
    document.body.classList.add('tcfly-hold');
    const cuts = [], N = isWeak() ? 10 : 18, cx = 50, cy = 46;
    for (let i = 0; i < N; i++) { const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, R = 150;
      cuts.push(cx + '% ' + cy + '%, ' + (cx + Math.cos(a0) * R) + '% ' + (cy + Math.sin(a0) * R) + '%, ' + (cx + Math.cos(a1) * R) + '% ' + (cy + Math.sin(a1) * R) + '%'); }
    const pieces = cuts.map((c, i) => { const p = el('div', 'shard', logoHtml(true), 'clip-path:polygon(' + c + ');-webkit-clip-path:polygon(' + c + ');opacity:0');
      const a = (i + 0.5) / N * Math.PI * 2; p.style.transform = 'translate3d(' + Math.round(Math.cos(a) * 70) + 'vw,' + Math.round(Math.sin(a) * 70) + 'vh,' + (-300 - (i % 3) * 200) + 'px) rotateX(' + ((i * 47) % 140 - 70) + 'deg) rotateZ(' + ((i * 73) % 180 - 90) + 'deg)';
      root.appendChild(p); return p; });
    const fl = el('div', 'flash'); root.appendChild(fl);
    requestAnimationFrame(() => requestAnimationFrame(() => pieces.forEach((p, i) => { p.style.transitionDelay = (i % 6) * 0.03 + 's'; p.style.opacity = '1'; p.style.transform = 'none'; })));
    setTimeout(() => fl.classList.add('on'), 850);
    setTimeout(() => { pieces.forEach((p) => { p.style.transitionDelay = '0s'; p.style.opacity = '0'; }); land(false); }, 1250);
    end(root, done, 1650);
  };
  /* 4. the screen is a grid of tiles that flip over in a wave from left to right */
  const tiles = (root, done) => {
    document.body.classList.add('tcfly-hold');
    const C = 8, Rr = 5, T = [];
    for (let r = 0; r < Rr; r++) for (let c = 0; c < C; c++) { const t = el('div', 'tile', '', 'left:' + (c * 100 / C) + '%;top:' + (r * 100 / Rr) + '%;width:' + (100 / C + 0.1) + '%;height:' + (100 / Rr + 0.1) + '%'); root.appendChild(t); T.push([t, c, r]); }
    const ov = el('div', 'over', logoHtml(true)); root.appendChild(ov);
    setTimeout(() => { ov.style.opacity = '0'; land(false); T.forEach(([t, c, r]) => { t.style.transitionDelay = (c * 0.06 + r * 0.03) + 's'; t.style.transform = 'perspective(700px) rotateY(-95deg)'; t.style.opacity = '0'; }); }, 750);
    end(root, done, 1750);
  };
  /* 5. a green Australian road sign swings down on its two posts, then turns away to open the screen */
  const sign = (root, done) => {
    root.appendChild(el('div', 'bg', '', 'background:linear-gradient(180deg,#7EC3F0 0%,#BFE3F7 55%,#9BAF8C 56%,#6F8A5E 100%)'));
    const sg = el('div', 'sign', '<div class="bd">' + logoHtml(true) + '<span class="pole a"></span><span class="pole b"></span></div>'); root.appendChild(sg); document.body.classList.add('tcfly-hold');
    setTimeout(() => { sg.classList.add('go'); root.firstChild.style.opacity = '0'; land(false); }, 1150);
    end(root, done, 1700);
  };
  /* 6. a metal roller door rolls up, the light comes in under it */
  const garage = (root, done) => {
    root.appendChild(el('div', 'bg', '', 'background:#0b0f13')); root.appendChild(el('div', 'glow'));
    root.appendChild(el('div', 'gdoor', '<div class="plate">' + logoHtml(true) + '</div>')); document.body.classList.add('tcfly-hold');
    setTimeout(() => { root.classList.add('up'); }, 450);
    setTimeout(() => { root.firstChild.style.opacity = '0'; land(false); }, 1050);
    end(root, done, 1650);
  };
  /* 7. T-O-M-'-S C-A-R fly in one by one from far away, line up, then shrink into the corner */
  const letters = (root, done) => {
    const bg = navyBg(); root.appendChild(bg);
    const w = el('div', 'word', "TOM'S CAR".split('').map((ch, i) => ch === ' ' ? '<i class="sp"></i>' : '<i class="' + (i < 5 ? 'c1' : 'c2') + '" style="animation-delay:' + (i * 0.07) + 's">' + ch + '</i>').join(''));
    root.appendChild(w); document.body.classList.add('tcfly-hold');
    setTimeout(() => { w.classList.add('go'); bg.style.opacity = '0'; land(false); }, 1150);
    end(root, done, 1650);
  };
  /* 8. by the date: snow falling in 3D near Christmas, fireworks and yellow apricot blossoms (hoa mai) near Tết; other days one of the others */
  const TET = { 2027: [1, 6], 2028: [0, 26], 2029: [1, 13], 2030: [1, 3], 2031: [0, 23], 2032: [1, 11] };
  const seasonOf = (d) => { const m = d.getMonth(), day = d.getDate(); if ((m === 11 && day >= 10) || (m === 0 && day <= 6)) return 'xmas';
    const t = TET[d.getFullYear()]; if (t) { const td = new Date(d.getFullYear(), t[0], t[1]), diff = (d - td) / 86400000; if (diff >= -10 && diff <= 7) return 'tet'; } return ''; };
  const season = (root, done, o) => {
    const kind = o.season || seasonOf(new Date());
    if (!kind) { const OTH = ['earth', 'particles', 'shatter', 'tiles', 'sign', 'garage', 'letters', 'doors', 'cube']; const k = OTH[Math.floor(Math.random() * OTH.length)]; return ({ earth, particles, shatter, tiles, sign, garage, letters, doors, cube })[k](root, done, o); }
    root.appendChild(el('div', 'bg', '', kind === 'xmas' ? 'background:radial-gradient(ellipse at 50% 30%,#1C4E7A,#071A2E 75%)' : 'background:radial-gradient(ellipse at 50% 30%,#5A0F12,#1A0306 75%)'));
    const cv = el('canvas'); root.appendChild(cv); const lg = el('div', 'tun', logoHtml(true) + (kind === 'tet' ? '<div class="ts" style="text-align:center;color:#FFD66B;font-size:min(3vw,22px);margin-top:4px">Chúc Mừng Năm Mới</div>' : '<div class="ts" style="text-align:center;color:#E6F4FF;font-size:min(3vw,22px);margin-top:4px">Merry Christmas</div>'));
    root.appendChild(lg); document.body.classList.add('tcfly-hold');
    const k2 = Math.min(2, devicePixelRatio || 1), W = cv.width = Math.round(innerWidth * k2), H = cv.height = Math.round(innerHeight * k2), g = cv.getContext('2d'), t0 = performance.now(), weak2 = isWeak();
    const flakes = Array.from({ length: weak2 ? 90 : 220 }, () => ({ x: Math.random() * W, y: Math.random() * H - H, z: 0.3 + Math.random() * 0.7, w: Math.random() * 6.28 }));
    const bursts = [[0.22, 0.3, 0.15], [0.72, 0.25, 0.35], [0.5, 0.18, 0.6], [0.35, 0.36, 0.85]].map(([x, y, at]) => ({ x: x * W, y: y * H, at, c: ['#FFD66B', '#FF5A5A', '#7CF3FF', '#FFFFFF'][Math.floor(Math.random() * 4)], n: weak2 ? 24 : 48 }));
    const mai = Array.from({ length: weak2 ? 10 : 22 }, (_, i) => ({ x: (i % 2 ? W - 1 : 0) + (i % 2 ? -1 : 1) * Math.random() * W * 0.22, y: H * (0.1 + Math.random() * 0.8), r: (8 + Math.random() * 10) * k2, a: Math.random() * 6.28 }));
    const flower = (x, y, r, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#FFD21F'; for (let i = 0; i < 5; i++) { g.rotate(Math.PI * 2 / 5); g.beginPath(); g.ellipse(0, -r * 0.55, r * 0.38, r * 0.55, 0, 0, Math.PI * 2); g.fill(); } g.fillStyle = '#C8501B'; g.beginPath(); g.arc(0, 0, r * 0.22, 0, Math.PI * 2); g.fill(); g.restore(); };
    const fr = (now) => { if (!root.isConnected) return; const t = (now - t0) / 1000; g.clearRect(0, 0, W, H);
      if (kind === 'xmas') { g.fillStyle = '#fff'; flakes.forEach((f) => { f.y += (2 + 5 * f.z) * k2; f.x += Math.sin(t * 2 + f.w) * 0.8 * k2; if (f.y > H) f.y -= H; g.globalAlpha = 0.4 + 0.6 * f.z; g.beginPath(); g.arc(f.x, f.y, (1 + 3 * f.z) * k2, 0, Math.PI * 2); g.fill(); }); }
      else { bursts.forEach((b) => { const s = t - b.at; if (s < 0 || s > 0.9) return; g.fillStyle = b.c; for (let i = 0; i < b.n; i++) { const a = i / b.n * Math.PI * 2, d = s * 260 * k2 * (1 - s * 0.35); g.globalAlpha = Math.max(0, 1 - s / 0.9); g.beginPath(); g.arc(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d + s * s * 60 * k2, 2.4 * k2, 0, Math.PI * 2); g.fill(); } });
        g.globalAlpha = 1; mai.forEach((m) => flower(m.x, m.y + Math.sin(t * 1.5 + m.a) * 4 * k2, m.r, m.a + t * 0.3)); }
      g.globalAlpha = 1; if (t < 1.8) requestAnimationFrame(fr); };
    requestAnimationFrame(fr);
    setTimeout(() => { lg.style.transition = 'transform .45s cubic-bezier(.5,0,.8,.4),opacity .45s'; lg.style.animation = 'none'; lg.style.transform = 'translate(-50%,-50%) scale(2.6)'; lg.style.opacity = '0'; root.firstChild.style.opacity = '0'; land(false); }, 1300);
    end(root, done, 1800);
  };
  window.TCBoot = {
    playing: () => !!cur,
    weak: () => isWeak(),
    skip: () => { if (!cur) return; const c = cur; c.root.style.transition = 'opacity .2s'; c.root.style.opacity = '0'; land(true); setTimeout(() => finish(c.root, c.done), 220); },
    // o: { kind: 'glass'|'logo'|'sky'|'random', mapFly, lang }
    play(o, done) {
      if (cur) this.skip(); addCss(); o = o || {};
      const ALL = ['glass', 'logo', 'sky', 'flip', 'cube', 'doors', 'tunnel', 'drive', 'earth', 'particles', 'shatter', 'tiles', 'sign', 'garage', 'letters', 'season'];
      let k = o.kind || 'glass'; if (k === 'random') k = ALL[Math.floor(Math.random() * ALL.length)]; if (ALL.indexOf(k) < 0) k = 'glass';
      if (isWeak() && k === 'sky') k = 'logo';   // a full-screen animated sky + map glide is too much for software drawing
      const root = el('div', 'tcb'); document.body.appendChild(root); cur = { root, done };
      root.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); window.TCBoot.skip(); }, true);
      root.__safe = setTimeout(() => { if (cur && cur.root === root) { land(true); finish(root, done); } }, 3800);   // never stuck
      try { ({ logo, sky, glass, flip, cube, doors, tunnel, drive, earth, particles, shatter, tiles, sign, garage, letters, season })[k](root, done, o); } catch (e) { land(true); finish(root, done); }
      return k;
    }
  };
})();
