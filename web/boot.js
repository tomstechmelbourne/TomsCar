// Tom's Car 0.9.19 (#208) — opening effects in 3D (the 0.9.18 sets — headlight, gauge, kangaroo, koala… — are gone).
//  glass: the panels come from behind the screen, tilted, and land in their places; a light sweeps over the glass
//  logo:  the TOM'S CAR word turns half a turn as a metal block, then shrinks into the corner as the screen appears
//  sky:   the live sky (time of day + weather) fills the screen, then the camera comes down onto the map at the car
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
@keyframes tcbIn{to{opacity:1}}
@keyframes tcbSweep{to{transform:translateX(70%)}}
@keyframes tcbSpin{0%{transform:translate(-50%,-50%) rotateY(-180deg) rotateX(12deg) scale(.7);opacity:0}30%{opacity:1}100%{transform:translate(-50%,-50%) rotateY(0) rotateX(0) scale(1);opacity:1}}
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
  window.TCBoot = {
    playing: () => !!cur,
    weak: () => isWeak(),
    skip: () => { if (!cur) return; const c = cur; c.root.style.transition = 'opacity .2s'; c.root.style.opacity = '0'; land(true); setTimeout(() => finish(c.root, c.done), 220); },
    // o: { kind: 'glass'|'logo'|'sky'|'random', mapFly, lang }
    play(o, done) {
      if (cur) this.skip(); addCss(); o = o || {};
      let k = o.kind || 'glass'; if (k === 'random') k = ['glass', 'logo', 'sky'][Math.floor(Math.random() * 3)];
      if (isWeak() && k === 'sky') k = 'logo';   // a full-screen animated sky + map glide is too much for software drawing
      const root = el('div', 'tcb'); document.body.appendChild(root); cur = { root, done };
      root.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); window.TCBoot.skip(); }, true);
      root.__safe = setTimeout(() => { if (cur && cur.root === root) { land(true); finish(root, done); } }, 3500);   // never stuck
      try { (k === 'logo' ? logo : k === 'sky' ? sky : glass)(root, done, o); } catch (e) { land(true); finish(root, done); }
      return k;
    }
  };
})();
