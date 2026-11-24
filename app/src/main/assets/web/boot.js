(function() {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  let cur = null;
  const css = `
.tcb{position:fixed;inset:0;z-index:9000;overflow:hidden;font-family:'Chakra Petch','Segoe UI',sans-serif;color:#fff;-webkit-user-select:none;user-select:none;touch-action:none}
.tcb.see{pointer-events:auto}
.tcb .bg{position:absolute;inset:0}
.tcb .fade{transition:opacity .45s ease}
.tcb .logo{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-family:Bahnschrift,'Barlow Semi Condensed',sans-serif;font-weight:700;font-size:min(12vw,96px);line-height:1;white-space:nowrap;letter-spacing:2px;opacity:0;animation:tcbIn .5s ease forwards}
.tcb .logo .a{color:#48B0C8}.tcb .logo .b{color:#FBB040}
.tcb .logo .sw{position:absolute;inset:-20% -10%;background:linear-gradient(100deg,transparent 35%,rgba(255,230,170,.0) 40%,rgba(255,236,190,.55) 50%,rgba(255,230,170,0) 60%,transparent 65%);transform:translateX(-120%);animation:tcbSweep .75s ease-in-out .1s forwards}
.tcb .slogan{position:absolute;left:50%;top:calc(44% + min(7vw,58px));transform:translateX(-50%);font-size:min(2.6vw,18px);color:#CFE6EE;opacity:0;animation:tcbIn .4s ease .3s forwards;white-space:nowrap}
.tcb .beam{position:absolute;left:50%;top:44%;width:140vw;height:60vh;transform:translate(-50%,-50%);background:radial-gradient(ellipse at 50% 50%,rgba(255,220,150,.22),transparent 60%);opacity:0;animation:tcbBeam .8s ease forwards}
.tcb .greet{position:absolute;left:50%;bottom:22%;transform:translateX(-50%);padding:12px 26px;border-radius:999px;background:rgba(3,17,28,.72);box-shadow:inset 0 0 0 1.5px rgba(251,176,64,.7),0 10px 30px rgba(0,0,0,.35);font-size:min(3.2vw,24px);font-weight:700;white-space:nowrap;opacity:0;animation:tcbGreet 2.2s ease forwards}
.tcb .greet small{display:block;text-align:center;font-size:.62em;font-weight:500;color:#CFE6EE;margin-top:2px}
@keyframes tcbIn{to{opacity:1}}
@keyframes tcbSweep{to{transform:translateX(120%)}}
@keyframes tcbBeam{0%{opacity:0}40%{opacity:1}100%{opacity:.35}}
@keyframes tcbGreet{0%{opacity:0;transform:translate(-50%,14px)}15%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0}}
@keyframes tcbFall{from{transform:translateY(-12vh) rotate(0)}to{transform:translateY(112vh) rotate(var(--r,240deg))}}
@keyframes tcbSway{0%,100%{margin-left:0}50%{margin-left:var(--s,24px)}}
@keyframes tcbFlip{0%{transform:translate(-50%,-50%) rotateY(0)}45%,100%{transform:translate(-50%,-50%) rotateY(180deg)}}
@keyframes tcbBird{from{transform:translateX(-18vw) translateY(0)}50%{transform:translateX(50vw) translateY(-3vh)}to{transform:translateX(118vw) translateY(1vh)}}
@keyframes tcbWing{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-.6)}}
@keyframes tcbWave{0%,100%{transform:rotate(0)}50%{transform:rotate(-28deg)}}
@keyframes tcbSun{from{transform:translate(-50%,0)}to{transform:translate(-50%,16vh)}}
@keyframes tcbTw{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes tcbClimb{0%,55%{transform:translateY(0)}100%{transform:translateY(-40vh)}}
body.tcfly-hold [data-fly]{opacity:0!important}
body.tcfly-hold.tcs-bl [data-fly="bl"]{opacity:1!important;animation:tcbFlyBL .45s ease-out both}
body.tcfly-hold.tcs-br [data-fly="br"]{opacity:1!important;animation:tcbFlyBR .45s ease-out both}
body.tcfly [data-fly="tl"]{animation:tcbFlyTL .6s cubic-bezier(.2,.8,.2,1) both}
body.tcfly [data-fly="tr"]{animation:tcbFlyTR .6s cubic-bezier(.2,.8,.2,1) both}
body.tcfly [data-fly="bl"]{animation:tcbFlyBL .6s cubic-bezier(.2,.8,.2,1) both}
body.tcfly [data-fly="br"]{animation:tcbFlyBR .6s cubic-bezier(.2,.8,.2,1) both}
body.tcfly [data-fly="r"]{animation:tcbFlyR .6s cubic-bezier(.2,.8,.2,1) .12s both}
@keyframes tcbFlyTL{from{transform:translate(-60px,-40px);opacity:0}to{transform:none;opacity:1}}
@keyframes tcbFlyTR{from{transform:translate(60px,-40px);opacity:0}to{transform:none;opacity:1}}
@keyframes tcbFlyBL{from{transform:translate(-60px,40px);opacity:0}to{transform:none;opacity:1}}
@keyframes tcbFlyBR{from{transform:translate(60px,40px);opacity:0}to{transform:none;opacity:1}}
@keyframes tcbFlyR{from{transform:translateX(70px);opacity:0}to{transform:none;opacity:1}}
`;
  const addCss = () => {
    if (document.getElementById("tcbcss")) return;
    const s = document.createElement("style");
    s.id = "tcbcss";
    s.textContent = css;
    document.head.appendChild(s);
  };
  const el = (tag, cls, html, st) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (st) e.style.cssText = st;
    return e;
  };
  const svg = (w, h, inner, st) => {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 " + w + " " + h);
    s.setAttribute("width", w);
    s.setAttribute("height", h);
    s.innerHTML = inner;
    if (st) s.style.cssText = st;
    return s;
  };
  let AC = null;
  const ac = () => {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      return AC;
    } catch (e) {
      return null;
    }
  };
  const nat = (name, vol) => {
    try {
      if (window.TCN && window.TCN.call) {
        window.TCN.call("chime", JSON.stringify({ name, vol: Math.round(70 * (vol || 1)), test: true }));
        return true;
      }
    } catch (e) {
    }
    return false;
  };
  const click = (vol) => {
    if (nat("boot_click", vol)) return;
    const a = ac();
    if (!a) return;
    const t = a.currentTime, n = a.createBufferSource(), b = a.createBuffer(1, a.sampleRate * 0.05, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 6);
    n.buffer = b;
    const g = a.createGain();
    g.gain.value = 0.5 * (vol || 1);
    const f = a.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 2400;
    n.connect(f);
    f.connect(g);
    g.connect(a.destination);
    n.start(t);
  };
  const laugh = (vol) => {
    if (nat("boot_kooka", vol)) return;
    const a = ac();
    if (!a) return;
    const t0 = a.currentTime;
    for (let i = 0; i < 14; i++) {
      const t = t0 + i * 0.11 + (i > 6 ? 0.15 : 0), o = a.createOscillator(), g = a.createGain();
      o.type = "sawtooth";
      const f = i % 2 ? 900 : 1350;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.62, t + 0.09);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(0.08 * (vol || 1), t + 0.012);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.1);
      const fl = a.createBiquadFilter();
      fl.type = "bandpass";
      fl.frequency.value = 1500;
      fl.Q.value = 2;
      o.connect(fl);
      fl.connect(g);
      g.connect(a.destination);
      o.start(t);
      o.stop(t + 0.12);
    }
  };
  const fly = () => {
    document.body.classList.remove("tcfly-hold", "tcs-bl", "tcs-br");
    if (window.__TEST_NOFLY) return;
    document.body.classList.add("tcfly");
    setTimeout(() => document.body.classList.remove("tcfly"), 1300);
  };
  const greetBox = (root, g) => {
    if (!g || !g.text) return;
    const b = el("div", "greet", g.text + (g.sub ? "<small>" + g.sub + "</small>" : ""));
    root.appendChild(b);
  };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rain = (root, n, mk, dur) => {
    for (let i = 0; i < n; i++) {
      const p = mk(i);
      p.style.position = "absolute";
      p.style.left = rnd(-2, 98) + "vw";
      p.style.top = "0";
      p.style.setProperty("--r", Math.round(rnd(-300, 300)) + "deg");
      p.style.setProperty("--s", Math.round(rnd(-40, 40)) + "px");
      p.style.animation = "tcbFall " + rnd(dur * 0.7, dur * 1.2).toFixed(2) + "s linear " + rnd(-0.4, dur * 0.6).toFixed(2) + "s both, tcbSway " + rnd(1.2, 2.4).toFixed(2) + "s ease-in-out infinite";
      root.appendChild(p);
    }
  };
  const mai = (sz) => svg(sz, sz, '<g transform="translate(' + sz / 2 + " " + sz / 2 + ')">' + [0, 72, 144, 216, 288].map((r) => '<ellipse cx="0" cy="' + -sz * 0.24 + '" rx="' + sz * 0.16 + '" ry="' + sz * 0.24 + '" fill="#FFD23F" transform="rotate(' + r + ')"/>').join("") + '<circle r="' + sz * 0.1 + '" fill="#E8901C"/></g>');
  const wattle = (sz) => {
    const s = el("span", "", "", "width:" + sz + "px;height:" + sz + "px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#FFF2A0,#F6C700 55%,#D9A600 75%,transparent 77%);box-shadow:0 0 8px rgba(255,214,0,.6)");
    return s;
  };
  const snow = (sz) => el("span", "", "", "width:" + sz + "px;height:" + sz + "px;border-radius:50%;background:#fff;opacity:.9;box-shadow:0 0 6px #fff");
  const poppy = (sz) => svg(sz, sz, '<g transform="translate(' + sz / 2 + " " + sz / 2 + ')">' + [0, 90, 180, 270].map((r) => '<ellipse cx="0" cy="' + -sz * 0.2 + '" rx="' + sz * 0.24 + '" ry="' + sz * 0.22 + '" fill="#D21F2B" transform="rotate(' + r + ')"/>').join("") + '<circle r="' + sz * 0.11 + '" fill="#1B1B1B"/></g>');
  function carSet(root, o, done) {
    root.appendChild(el("div", "bg fade", "", "background:radial-gradient(ellipse at 50% 45%,#0B2A3E,#020A12 72%)"));
    root.appendChild(el("div", "beam"));
    const lg = el("div", "logo", `<span class="a">TOM'S</span> <span class="b">CAR</span><span class="sw"></span>`);
    root.appendChild(lg);
    root.appendChild(el("div", "slogan", "Focus On One Thing And Do It Well"));
    if (o.mode === "short") {
      setTimeout(() => out(root, o, done, 0), 650);
      return;
    }
    setTimeout(() => {
      lg.style.transition = "transform .35s ease, opacity .35s";
      lg.style.transform = "translate(-50%,-50%) translateY(-24vh) scale(.55)";
      const sl = root.querySelector(".slogan");
      if (sl) {
        sl.style.animation = "none";
        sl.style.transition = "opacity .25s";
        sl.style.opacity = "0";
      }
      const g = svg(
        300,
        200,
        '<path d="M30 170 A120 120 0 1 1 270 170" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="14" stroke-linecap="round"/><path id="arc" d="M30 170 A120 120 0 1 1 270 170" fill="none" stroke="#FBB040" stroke-width="14" stroke-linecap="round" stroke-dasharray="0 600"/>' + Array.from({ length: 9 }, (_, i) => {
          const a = Math.PI * (1.25 - i * 1.5 / 8), x1 = 150 + Math.cos(a) * 98, y1 = 120 - Math.sin(a) * 98, x2 = 150 + Math.cos(a) * 84, y2 = 120 - Math.sin(a) * 84;
          return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#CFE6EE" stroke-width="3"/>';
        }).join("") + '<line id="nd" x1="150" y1="120" x2="150" y2="44" stroke="#FF5A3C" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="120" r="10" fill="#FBB040"/><g id="lamps" opacity="0"><circle cx="105" cy="168" r="6" fill="#E5484D"/><circle cx="130" cy="168" r="6" fill="#FBB040"/><circle cx="170" cy="168" r="6" fill="#48C8C0"/><circle cx="195" cy="168" r="6" fill="#7BD88F"/></g>',
        "position:absolute;left:50%;top:56%;transform:translate(-50%,-50%) scale(" + Math.min(1.2, window.innerHeight / 560).toFixed(2) + ");opacity:0;transition:opacity .2s"
      );
      root.appendChild(g);
      requestAnimationFrame(() => {
        g.style.opacity = "1";
      });
      if (o.sound) click(0.8);
      const nd = g.querySelector("#nd"), arc = g.querySelector("#arc"), lamps = g.querySelector("#lamps"), L = 420, t0 = performance.now(), D = 760;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / D), v = k < 0.5 ? Math.sin(k * Math.PI) : Math.sin(k * Math.PI);
        const ang = 225 - v * 270;
        nd.setAttribute("transform", "rotate(" + -(ang - 90) + " 150 120)");
        arc.setAttribute("stroke-dasharray", (v * L).toFixed(1) + " 600");
        lamps.setAttribute("opacity", k < 0.7 ? String(Math.round(k * 10) % 2) : "0");
        if (k < 1 && cur && cur.root === root) requestAnimationFrame(step);
        else {
          out(root, o, done, 1);
        }
      };
      requestAnimationFrame(step);
    }, 800);
  }
  const KANGA = '<path d="M14 64c6-2 10-8 12-16 2-9 8-16 17-18l6-12 4 1-3 12c6 1 10 5 11 11l10 4-2 4-9-2c-1 6-4 10-9 13l6 9h-6l-6-7c-6 1-11 0-15-2l-14 10-3-3 12-10c-4-3-6-7-6-11-5 7-10 12-15 13z" fill="#1E0F07"/>';
  function auSet(root, o, done, kind) {
    const night = (() => {
      const h = (/* @__PURE__ */ new Date()).getHours();
      return h >= 20 || h < 6;
    })();
    const sky = {
      kanga: "linear-gradient(180deg,#F59E4B,#C2452D 60%,#5A1E14)",
      koala: "linear-gradient(180deg,#9ED0E6,#E9F2D8)",
      bird: "linear-gradient(180deg,#7EC3E8,#D6EEF6)",
      sign: "radial-gradient(ellipse at 50% 50%,#2C3E2D,#0F1A10 75%)",
      wattle: "linear-gradient(180deg,#3E5A2C,#1E2E14)",
      outback: night ? "linear-gradient(180deg,#030915,#0A1A33 70%,#16243A)" : "linear-gradient(180deg,#2E1B4C,#E0603A 55%,#F6B34A 70%,#8A3A1C)"
    }[kind];
    const bg = el("div", "bg fade", "", "background:" + sky + ";opacity:.92");
    root.appendChild(bg);
    document.body.classList.add("tcfly-hold");
    const end = (ms) => setTimeout(() => out(root, o, done, 1), ms);
    if (kind === "kanga") {
      root.appendChild(el("div", "", "", "position:absolute;left:0;right:0;bottom:0;height:16vh;background:#6B2A16"));
      const k = svg(96, 96, KANGA, "position:absolute;left:-14vw;bottom:14vh;width:20vh;height:20vh");
      root.appendChild(k);
      const hops = [18, 50, 84], sides = ["bl", "", "br"];
      let i = 0;
      const hop = () => {
        if (i >= hops.length) {
          k.style.transform += " scaleX(-1)";
          setTimeout(() => {
            fly();
            end(500);
          }, 350);
          return;
        }
        k.animate([{ transform: k.style.transform || "none" }, { transform: "translate(" + hops[i] + "vw,-12vh) rotate(-10deg)" }, { transform: "translate(" + hops[i] + "vw,0)" }], { duration: 520, easing: "ease-in-out", fill: "forwards" });
        k.style.transform = "translate(" + hops[i] + "vw,0)";
        const sd = sides[i];
        if (sd) setTimeout(() => document.body.classList.add("tcs-" + sd), 420);
        i++;
        setTimeout(hop, 560);
      };
      setTimeout(hop, 200);
    } else if (kind === "koala") {
      const br = svg(
        420,
        220,
        '<path d="M0 40 C120 30 220 60 420 34" stroke="#6B4A2E" stroke-width="16" fill="none" stroke-linecap="round"/><g fill="#5E8C4A"><ellipse cx="80" cy="22" rx="30" ry="9" transform="rotate(-15 80 22)"/><ellipse cx="300" cy="22" rx="34" ry="10" transform="rotate(12 300 22)"/><ellipse cx="380" cy="56" rx="28" ry="8" transform="rotate(30 380 56)"/></g><g id="ko" transform="translate(180 48)"><ellipse cx="20" cy="70" rx="40" ry="48" fill="#8E9AA3"/><circle cx="20" cy="18" r="34" fill="#9AA6AF"/><circle cx="-12" cy="0" r="17" fill="#9AA6AF"/><circle cx="52" cy="0" r="17" fill="#9AA6AF"/><circle cx="-12" cy="0" r="9" fill="#E8DCD4"/><circle cx="52" cy="0" r="9" fill="#E8DCD4"/><ellipse cx="20" cy="26" rx="9" ry="12" fill="#2C2C2C"/><circle cx="6" cy="12" r="4" fill="#1B1B1B"/><circle cx="34" cy="12" r="4" fill="#1B1B1B"/><g id="paw" style="transform-origin:62px 54px;animation:tcbWave .5s ease-in-out 4"><ellipse cx="74" cy="40" rx="12" ry="20" fill="#8E9AA3" transform="rotate(-30 74 40)"/></g></g>',
        "position:absolute;left:4vw;top:4vh;width:min(60vw,560px);height:auto;animation:tcbClimb 2.6s ease-in .3s both"
      );
      root.appendChild(br);
      const bub = el("div", "", o.lang === "en" ? "G'day " + o.name + "!" : "G'day " + o.name + "! Ch\xE0o " + o.name + " nha", "position:absolute;left:calc(4vw + min(36vw,330px));top:20vh;padding:10px 18px;border-radius:18px;background:#fff;color:#2A1A00;font-weight:800;font-size:min(3vw,22px);box-shadow:0 6px 16px rgba(0,0,0,.25);opacity:0;animation:tcbIn .3s ease .5s forwards");
      root.appendChild(bub);
      setTimeout(() => {
        bub.style.transition = "opacity .3s";
        bub.style.opacity = "0";
        fly();
      }, 1900);
      end(2500);
    } else if (kind === "bird") {
      const b = svg(120, 70, '<ellipse cx="60" cy="40" rx="30" ry="16" fill="#8C6A4A"/><circle cx="88" cy="30" r="13" fill="#E9E0D0"/><path d="M98 30 l18 4 -18 4z" fill="#3A3A3A"/><circle cx="91" cy="27" r="2.6" fill="#1B1B1B"/><path d="M78 26 l8 6" stroke="#5A3A20" stroke-width="3"/><path d="M30 42 l-26 -4 6 10z" fill="#6B4A2E"/><g style="transform-origin:58px 36px;animation:tcbWing .22s ease-in-out infinite"><path d="M46 36 C40 10 70 6 74 34z" fill="#5C7FA3"/></g>', "position:absolute;left:0;top:16vh;width:24vh;height:auto;animation:tcbBird 2.3s ease-in-out both");
      root.appendChild(b);
      root.appendChild(el("div", "", "", "position:absolute;left:0;right:0;bottom:0;height:22vh;background:linear-gradient(180deg,#7FA35A,#4E6E34)"));
      if (o.sound) laugh(0.9);
      setTimeout(fly, 1500);
      end(2350);
    } else if (kind === "sign") {
      const s = el("div", "", "", "position:absolute;left:50%;top:48%;width:34vh;height:34vh;transform:translate(-50%,-50%);transform-style:preserve-3d;animation:tcbFlip 1.6s ease-in-out .5s both");
      const face = (back) => {
        const f = el("div", "", "", "position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;" + (back ? "transform:rotateY(180deg);" : ""));
        const d = el("div", "", "", "position:absolute;inset:12%;transform:rotate(45deg);background:#F6C700;border:1.2vh solid #111;border-radius:1.6vh;box-shadow:0 10px 30px rgba(0,0,0,.45)");
        f.appendChild(d);
        const c = el("div", "", back ? '<div style="font-weight:900;font-size:4.4vh;color:#111;line-height:1.1;text-align:center">WELCOME<br>' + o.name.toUpperCase() + "</div>" : "", "position:absolute;inset:0;display:flex;align-items:center;justify-content:center");
        if (!back) c.appendChild(svg(96, 96, KANGA, "width:16vh;height:16vh"));
        f.appendChild(c);
        return f;
      };
      s.appendChild(face(false));
      s.appendChild(face(true));
      root.appendChild(s);
      root.appendChild(el("div", "", "", "position:absolute;left:50%;top:calc(48% + 17vh);width:1.6vh;height:40vh;margin-left:-.8vh;background:linear-gradient(90deg,#8A8F94,#D0D5DA,#8A8F94)"));
      setTimeout(fly, 2e3);
      end(2600);
    } else if (kind === "wattle") {
      rain(root, 46, () => wattle(Math.round(rnd(10, 22))), 2.4);
      setTimeout(() => {
        bg.style.opacity = "0";
        fly();
      }, 900);
      end(2600);
    } else {
      if (night) {
        const st = [[50, 30, 1.25], [44, 46, 1.1], [57, 44, 1], [50, 60, 1.3], [54, 50, 0.6]];
        st.forEach(([x, y, k], i) => root.appendChild(el("span", "", "", "position:absolute;left:" + x + "vw;top:" + y + "vh;width:" + 10 * k + "px;height:" + 10 * k + "px;border-radius:50%;background:#fff;box-shadow:0 0 " + 14 * k + "px #CFE8FF;animation:tcbTw 1.2s ease-in-out " + i * 0.2 + "s infinite")));
        for (let i = 0; i < 60; i++) root.appendChild(el("span", "", "", "position:absolute;left:" + rnd(0, 100) + "vw;top:" + rnd(0, 70) + "vh;width:2px;height:2px;border-radius:1px;background:#fff;opacity:" + rnd(0.3, 0.8).toFixed(2)));
      } else root.appendChild(el("div", "", "", "position:absolute;left:50%;top:44vh;width:22vh;height:22vh;border-radius:50%;background:radial-gradient(circle,#FFE9A0,#FFB347 60%,rgba(255,140,60,0) 72%);animation:tcbSun 2.6s ease-in both"));
      root.appendChild(svg(1200, 200, '<path d="M0 120 C200 80 320 140 520 110 C720 80 860 130 1200 96 L1200 200 L0 200z" fill="' + (night ? "#0B1222" : "#7A2E16") + '"/><path d="M0 160 C240 130 420 170 700 150 C900 136 1040 160 1200 146 L1200 200 L0 200z" fill="' + (night ? "#060B16" : "#4A1A0C") + '"/><g fill="' + (night ? "#060B16" : "#3A140A") + '"><path d="M180 128 c-6-30 6-40 10-60 4 20 14 30 6 60z"/><path d="M930 120 c-4-22 4-30 8-44 3 14 10 22 4 44z"/></g>', "position:absolute;left:0;bottom:0;width:100vw;height:30vh"));
      setTimeout(() => {
        bg.style.opacity = "0";
        fly();
      }, 1500);
      end(2700);
    }
  }
  function holiday(root, o, done) {
    const k = o.holiday;
    root.appendChild(el("div", "bg fade", "", "background:" + (k === "xmas" ? "linear-gradient(180deg,#0B2244,#123A6B)" : k === "anzac" ? "linear-gradient(180deg,#1A1A1A,#3A1E1E)" : "radial-gradient(ellipse at 50% 40%,#B8161E,#5A0A0E 75%)") + ";opacity:.9"));
    const t = { tet: o.lang === "en" ? "Happy Lunar New Year" : "Ch\xFAc M\u1EEBng N\u0103m M\u1EDBi", xmas: o.lang === "en" ? "Merry Christmas" : "Gi\xE1ng Sinh An L\xE0nh", anzac: "Lest We Forget" }[k];
    root.appendChild(el("div", "logo", '<span style="color:' + (k === "tet" ? "#FFD23F" : "#FFFFFF") + ';font-size:.7em">' + t + "</span>"));
    if (k === "tet") rain(root, 34, () => mai(Math.round(rnd(18, 34))), 2.6);
    else if (k === "xmas") rain(root, 70, () => snow(Math.round(rnd(4, 10))), 3);
    else {
      const p = poppy(140);
      p.style.cssText = "position:absolute;left:50%;top:64%;transform:translate(-50%,-50%);opacity:0;animation:tcbIn .6s ease .2s forwards";
      root.appendChild(p);
    }
    setTimeout(() => out(root, o, done, 1), o.mode === "short" ? 900 : 2200);
  }
  function out(root, o, done, full) {
    if (!cur || cur.root !== root) return;
    const kids = root.querySelectorAll(".bg,.logo,.slogan,.beam,svg,div,span");
    root.style.transition = "opacity .45s ease";
    root.style.opacity = "0";
    root.style.pointerEvents = "none";
    if (full && o.mapFly && !window.__TEST_NOMAP && window.NAV && window.NAV.introFly) {
      try {
        window.NAV.introFly(1300);
      } catch (e) {
      }
    }
    if (!document.body.classList.contains("tcfly")) fly();
    setTimeout(() => {
      if (typeof o.greet === "function") {
        try {
          o.greet = o.greet();
        } catch (e) {
          o.greet = null;
        }
      }
      if (o.greet && o.greet.text) {
        const g = el("div", "tcb", "", "pointer-events:none;background:transparent");
        greetBox(g, o.greet);
        document.body.appendChild(g);
        setTimeout(() => g.remove(), 2400);
      }
    }, full ? 350 : 100);
    setTimeout(() => finish(root, done), 480);
  }
  function finish(root, done) {
    if (!cur || cur.root !== root) return;
    cur = null;
    document.body.classList.remove("tcfly-hold", "tcs-bl", "tcs-br");
    try {
      root.remove();
    } catch (e) {
    }
    try {
      done && done();
    } catch (e) {
    }
  }
  window.TCBoot = {
    playing: () => !!cur,
    skip: () => {
      if (!cur) return;
      const c = cur;
      c.root.style.transition = "opacity .2s";
      c.root.style.opacity = "0";
      fly();
      setTimeout(() => finish(c.root, c.done), 220);
    },
    // o: { set: 'car'|'au', kind (au), mode: 'full'|'short', holiday: 'tet'|'xmas'|'anzac'|'', greet: {text, sub}, sound, mapFly, name, lang }
    play(o, done) {
      if (cur) this.skip();
      addCss();
      o = o || {};
      o.name = o.name || "Tom";
      const root = el("div", "tcb see");
      document.body.appendChild(root);
      cur = { root, done };
      root.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.TCBoot.skip();
      }, true);
      try {
        if (o.holiday) holiday(root, o, done);
        else if (o.set === "au" && o.mode !== "short") auSet(root, o, done, o.kind || ["kanga", "koala", "bird", "sign", "wattle", "outback"][Math.floor(Math.random() * 6)]);
        else carSet(root, o, done);
      } catch (e) {
        finish(root, done);
      }
      setTimeout(() => {
        if (cur && cur.root === root) out(root, o, done, 0);
      }, 4200);
    }
  };
})();
