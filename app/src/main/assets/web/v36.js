(function() {
  var Q = "html:not(#q1):not(#q2) body:not(#q3):not(#q4):not(#q5):not(#q6):not(#q7)";
  var css = "";
  var ui = function() {
    return window.__ui;
  };
  var migr = function() {
    var u = ui();
    if (!u || !u.state || !u.state.set) {
      setTimeout(migr, 500);
      return;
    }
    try {
      if (!localStorage.getItem("tc-m36")) {
        u.setS("cmdExt", "app");
        u.setS("hotOn", false);
        u.setS("icoSet", "gd");
        u.setS("tdot", "off");
        u.setS("nvPanel", "def");
        u.setS("layPreset", "mauA");
        u.setS("layXY", {});
        u.setS("tabsV", true);
        if (u.state.set.topFx == null || u.state.set.topFx === true) u.setS("topFx", "3d");
        localStorage.setItem("tc-m36", "1");
        localStorage.removeItem("tc-new38seen");
      }
    } catch (e) {
    }
  };
  setTimeout(migr, 1500);
  var COL = {
    blue: "linear-gradient(180deg,#3F86E6 0%,#2A75D8 48%,#1A58B0 100%)",
    hl: "linear-gradient(100deg,rgba(124,132,196,.97),rgba(112,154,142,.97))",
    tim: "linear-gradient(180deg,#7A7EB0,#555A8C)",
    ngoc: "linear-gradient(180deg,#6FAEAA,#4A8389)",
    g1: "linear-gradient(180deg,#5FE3D6 0%,#1BA9A0 46%,#0E7F79 54%,#16968E 100%)",
    g3: "linear-gradient(180deg,#7FB8FF 0%,#2F7BEA 45%,#1458C9 55%,#2569DA 100%)",
    g4: "linear-gradient(180deg,#5A6470 0%,#2A3038 46%,#14181D 54%,#2B3139 100%)",
    g6: "linear-gradient(180deg,#B48BFF 0%,#7A4FE0 45%,#5A32C2 55%,#6C43D6 100%)",
    g7: "linear-gradient(180deg,#8EE39A 0%,#2FAE4B 46%,#1C8A36 54%,#27A043 100%)"
  };
  var BARS = ["#tcdevpill.rdp:not(.rds-txt):not(.rds-sign)", ".gobox", ".nvtop", ".nvb", ".arrdone", "#tcbar.jbpill", '[role="menu"]:not(.arrmenu)', ".etarow > .pnl", ".etarow > button", ".tlengT", ".tlbatV", '.pnl[data-hzcover="1"]'];
  Object.keys(COL).forEach(function(k) {
    var b = Q + ".bc-" + k;
    var sel = BARS.map(function(x) {
      return b + " " + x;
    }).concat([b + ":not(.tc36wx) .samwx", b + '.tbs-b .tabrow .tab3:not([aria-pressed="true"]) .tbic', b + '.tbs-c .tabrow .tab3:not([aria-pressed="true"])']).join(",");
    css += sel + "{background:" + COL[k] + "!important;color:#FFFFFF!important;text-shadow:0 1px 3px rgba(0,0,0,.55)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -4px 8px rgba(0,0,0,.22),0 8px 18px rgba(0,0,0,.3)!important;border:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}";
  });
  css += Q + ".tbs-b .tabrow .tab3{background:transparent!important;box-shadow:none!important}";
  var KL = Q + '.ico-kl .glr:not([aria-label^="T\u1ED1c \u0111\u1ED9"]):not(.spsam)';
  css += KL + "{background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.10) 0deg 4deg,rgba(0,0,0,.05) 4deg 8deg),radial-gradient(circle at 50% 35%,#F7F8FA,#C9CED5 55%,#9DA4AD)!important;color:#15191E!important;box-shadow:0 0 0 1.5px #2C3138,inset 0 2px 0 rgba(255,255,255,.9),inset 0 -3px 6px rgba(0,0,0,.25),0 6px 14px rgba(0,0,0,.35)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}";
  css += KL + " svg{color:#15191E;stroke:currentColor}";
  css += KL + ' svg [stroke]:not([stroke="none"]){stroke:#15191E!important}';
  css += KL + ' svg [fill]:not([fill="none"]){fill:#15191E!important}';
  css += Q + " #tcspp .spsam.spst-orange{box-shadow:0 0 0 5px #FF9F1A,0 0 16px rgba(255,159,26,.75),0 8px 18px rgba(0,0,0,.35)!important}";
  css += Q + " #tcspp .spsam.spst-red{box-shadow:0 0 0 6px #FF2D2D,0 0 22px rgba(255,45,45,.85),0 8px 18px rgba(0,0,0,.35)!important}";
  var NV = Q + " .nvtop:not(:has(.nvln))";
  css += NV + "{height:var(--n36h,72px)!important;min-height:0!important;padding:0 18px 0 10px!important;align-items:center!important;gap:10px!important}";
  css += NV + " .nvbic{width:44px!important;height:44px!important}";
  css += NV + " .nvtx{display:grid!important;grid-template-columns:auto minmax(0,1fr);column-gap:12px;row-gap:1px;align-items:baseline}";
  css += NV + " .nvd1{grid-column:1;grid-row:1}";
  css += NV + " .nvd1 .tnum{font-size:24px!important}";
  css += NV + " .nvins{grid-column:2;grid-row:1;font-size:16px!important}";
  css += NV + " .nvthen{grid-column:1 / span 2;grid-row:2;font-size:13px!important;margin:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}";
  css += NV + " .nvthen .nvthl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}";
  css += NV + " .nvbar{bottom:5px!important;height:3px!important}";
  css += Q + " .arrdone .btn{border-radius:999px!important}";
  css += Q + " .arrdone{left:var(--a36l)!important;right:auto!important;top:var(--a36t)!important;width:var(--a36w)!important;height:var(--a36h)!important;border-radius:999px!important}";
  var MB = Q + " #tcbar.jbpill";
  css += MB + " > .jbcov{flex-shrink:0;margin-right:4px}";
  css += MB + ' > div[style*="flex: 1"]{overflow:hidden!important;padding:0 2px;box-sizing:border-box}';
  css += MB + ' [aria-label="Ch\u1ECDn ngu\u1ED3n nghe"]{max-width:100%;justify-content:center;gap:4px!important;flex-wrap:nowrap;overflow:hidden}';
  css += MB + ' [aria-label="Ch\u1ECDn ngu\u1ED3n nghe"] button{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 6px!important;border-radius:9px!important}';
  css += MB + ' [aria-label="Ch\u1ECDn ngu\u1ED3n nghe"] button[aria-pressed="true"]{background:#FBB040!important;color:#2A1A00!important;text-decoration:none!important;text-shadow:none!important}';
  css += MB + ' [aria-label^="6 n\xFAt nh\u1EDB \u0111\xE0i"]{justify-content:center;max-width:100%;box-sizing:border-box}';
  css += MB + ' [aria-label^="6 n\xFAt nh\u1EDB \u0111\xE0i"] .jbpre{flex:1 1 0;max-width:30px;min-width:0}';
  css += Q + ".tc36wx .samwx{background:#4F8FE0!important}";
  css += Q + ".tc36wx .samwx .samic{display:none!important}";
  css += Q + ".tc36wx .samwx :is(.samL,.samR){position:relative;z-index:1;text-shadow:0 1px 3px rgba(0,0,0,.55),0 0 2px rgba(0,0,0,.35)!important}";
  css += Q + ".tc36wx .samwx :is(.samL,.samR) :is(span,b,small):not(.samcar){color:#FFFFFF!important;-webkit-text-fill-color:#FFFFFF}";
  css += Q + ".tc36wx .samwx{cursor:pointer;pointer-events:auto}";
  var CO = Q + ' #ui [data-fly="r"][data-zone]';
  css += Q + '.l36 #ui [data-fly="r"][data-zone]{top:var(--c36t)!important;gap:var(--c36g)!important;padding-top:var(--c36pt)!important;align-items:center!important;width:var(--c36w)!important}';
  css += Q + '.l36 #ui [data-fly="r"][data-zone] > .glr{width:var(--c36s)!important;height:var(--c36s)!important;margin:0!important;flex-shrink:0}';
  css += Q + '.l36 #ui [data-fly="r"][data-zone] > sc-if > .glr{width:var(--c36s)!important;height:var(--c36s)!important;margin:0!important}';
  css += Q + ".l36 #ui #tcspp{margin-top:0!important;transform:scale(var(--c36k))!important;transform-origin:top center!important;align-items:center!important}";
  css += Q + ".l36 #ui #tcchiprow{top:var(--q36t)!important;right:var(--q36r)!important;width:auto!important;flex-direction:row-reverse!important}";
  css += Q + ".l36 #ui #tcchiprow > .chipmore," + Q + ".l36 #ui #tcnavchips > .qnbtn{width:var(--c36s)!important;height:var(--c36s)!important}";
  css += Q + ".l36 #ui #tcchipall{top:var(--q36t)!important;right:var(--q36ar)!important}";
  css += Q + ".l36 #ui #tcnavchips{left:auto!important;right:var(--q36r)!important;top:var(--q36t)!important;flex-direction:row-reverse!important}";
  css += Q + ".l36 #ui .tabrow{left:var(--t36l)!important;top:var(--t36t)!important;gap:var(--t36g)!important;align-items:center!important;transform:scale(var(--t36k));transform-origin:bottom center}";
  css += Q + '.l36 #ui [data-fly="bl"]{left:var(--m36l)!important}';
  css += Q + ".l36 #ui .etarnd{left:var(--v36l)!important;bottom:var(--v36b)!important;align-items:center}";
  css += Q + '.l36 #ui [data-hzcover="1"]{left:var(--e36l)!important}';
  css += Q + ".l36.tc36tiles #ui :is(.tlengT,.tlbatV){visibility:hidden!important;pointer-events:none!important}";
  css += Q + ' #ui [data-fly="r"] .glr{display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important}';
  css += CO + " .glr svg{display:block}";
  var st = document.createElement("style");
  st.id = "tcv36";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  var vars = {}, axisK = 68;
  var setVar = function(k, v) {
    if (vars[k] === v) return;
    vars[k] = v;
    document.body.style.setProperty(k, v);
  };
  var R = function(e, o) {
    if (!e || !e.offsetParent) return null;
    var r = e.getBoundingClientRect(), k = window.__stageScale || 1;
    return { l: (r.left - o.left) / k, t: (r.top - o.top) / k, w: r.width / k, h: r.height / k, r: (r.right - o.left) / k, b: (r.bottom - o.top) / k };
  };
  var PO = function(e, o) {
    var p = e && e.offsetParent;
    if (!p) return { l: 0, t: 0, b: 0 };
    var r = p.getBoundingClientRect(), k = window.__stageScale || 1;
    return { l: (r.left - o.left) / k, t: (r.top - o.top) / k, b: (r.bottom - o.top) / k };
  };
  var lay = function() {
    var b = document.body, U = document.getElementById("ui");
    if (!b || !U) return;
    var u = ui(), arr = !!(window.tcArrangeOn && window.tcArrangeOn());
    if (!u || arr) {
      b.classList.remove("l36");
      return;
    }
    var o = U.getBoundingClientRect(), W = window.__stageW || 1280, H = window.__stageH || 720;
    var col = U.querySelector('[data-fly="r"][data-zone]');
    var top = [".samwx", "#tcdevpill", ".gobox"].map(function(s) {
      return R(U.querySelector(s), o);
    }).filter(function(r) {
      return r && r.t < 60;
    });
    var rowB = top.length ? Math.max.apply(null, top.map(function(r) {
      return r.b;
    })) : 126;
    var rd = R(U.querySelector("#tcdevpill"), o) || top[0];
    if (rd) setVar("--n36h", Math.round(rd.h) + "px");
    var arrE = U.querySelector(".arrdone"), aP = PO(arrE, o);
    if (rd) {
      var al = rd.r + 12;
      setVar("--a36l", Math.round(al - aP.l) + "px");
      setVar("--a36t", Math.round(rd.t - aP.t) + "px");
      setVar("--a36w", Math.round(W - 20 - al) + "px");
      setVar("--a36h", Math.round(rd.h) + "px");
    }
    if (!col) {
      b.classList.remove("l36");
      return;
    }
    b.classList.add("l36");
    var spp = document.getElementById("tcspp"), sppOn = !!(spp && spp.offsetParent && spp.offsetHeight > 10);
    var btns = [].slice.call(col.querySelectorAll(":scope > .glr, :scope > sc-if > .glr")).filter(function(e) {
      return e.offsetParent && e.offsetWidth > 0;
    });
    var quick = U.querySelector("#tcchiprow .chipmore") || U.querySelector("#tcnavchips .qnbtn");
    var nQ = quick && quick.offsetParent ? 1 : 0, n = btns.length + nQ;
    var touch = b.classList.contains("tc35touch"), S = touch ? 54 : 48, g = 16, kS = 1;
    var Hs = sppOn ? spp.offsetHeight : 0, Ws = sppOn ? spp.offsetWidth : S;
    var B = H - 22;
    var bar = R(U.querySelector("#tcbar"), o) || R(U.querySelector("#tcdisc"), o), mbar0 = R(U.querySelector("#tcbar"), o);
    if (bar && bar.r > W - 20 - Math.max(Ws, S) - 10) B = Math.min(B, bar.t - 14);
    var T0 = rowB + 74;
    var need = function() {
      return n * (S + g) + Hs * kS;
    };
    if (need() > B - T0) T0 = Math.max(rowB + 16, B - need());
    if (need() > B - T0) g = Math.max(6, Math.floor((B - T0 - n * S - Hs) / Math.max(1, n)));
    if (need() > B - T0) S = Math.max(40, Math.floor((B - T0 - n * g - Hs) / Math.max(1, n)));
    if (need() > B - T0 && Hs) kS = Math.max(0.55, (B - T0 - n * (S + g)) / Hs);
    var T = Math.round(B - need());
    if (T < rowB + 12) T = Math.round(rowB + 12);
    var cP = PO(col, o);
    setVar("--c36t", Math.round(T - cP.t) + "px");
    setVar("--c36g", g + "px");
    setVar("--c36s", S + "px");
    setVar("--c36k", kS.toFixed(3));
    setVar("--c36pt", (nQ ? S + g : 0) + "px");
    setVar("--c36w", Math.round(Math.max(Ws, S)) + "px");
    var qr = 20 + (Math.max(Ws, S) - S) / 2;
    var qE = U.querySelector("#tcchiprow") || U.querySelector("#tcnavchips"), qP = PO(qE, o);
    setVar("--q36t", Math.round(T - qP.t) + "px");
    setVar("--q36r", Math.round(qr) + "px");
    setVar("--q36ar", Math.round(qr + S + 10) + "px");
    var tr = U.querySelector(".tabrow"), mic = U.querySelector("#tcasb");
    var folded = b.classList.contains("tc35fold") || b.classList.contains("tabs-mini");
    if (tr && !folded) {
      var tw0 = Math.max.apply(null, [0].concat([].slice.call(tr.children).filter(function(e) {
        return e.offsetParent;
      }).map(function(e) {
        return e.offsetWidth;
      })));
      if (tw0) axisK = Math.max(68, Math.round(20 + tw0 / 2));
    }
    var axis = axisK;
    var micW = mic ? mic.offsetWidth || 66 : 66;
    var blE = U.querySelector('[data-fly="bl"]'), bP = PO(blE, o);
    setVar("--m36l", Math.round(axis - micW / 2 - bP.l) + "px");
    var vb = U.querySelector(".etarnd"), vbW = vb && vb.offsetParent ? vb.offsetWidth : 0;
    var micR = R(mic, o), micTop = micR ? micR.t : H - 88, micRight = axis + micW / 2;
    var vP = PO(vb, o);
    setVar("--v36l", Math.round(axis - (vbW || 46) / 2 - vP.l) + "px");
    setVar("--v36b", Math.round((vb ? vP.b : H) - micTop + 12) + "px");
    setVar("--e36l", Math.round(micRight + 12) + "px");
    if (blE && mbar0) {
      var blW = blE.offsetWidth, blRight = axis - micW / 2 + blW;
      b.classList.toggle("tc36tiles", mbar0.l < blRight + 4 && mbar0.t < micTop + 60);
    } else b.classList.remove("tc36tiles");
    var obst = micTop;
    if (vb && vb.offsetParent) {
      var vr = R(vb, o);
      if (vr) obst = Math.min(obst, vr.t);
    }
    if (tr) {
      var tabs = [].slice.call(tr.children).filter(function(e) {
        return e.offsetParent && e.offsetHeight > 0;
      });
      var tw = tabs.length ? Math.max.apply(null, tabs.map(function(e) {
        return e.offsetWidth;
      })) : 96;
      var th = tabs.length ? tabs.reduce(function(s, e) {
        return s + e.offsetHeight;
      }, 0) : 0, nt = tabs.length || 4;
      var tg = 12, tk = 1, bot = obst - 14, topMin = rowB + 16;
      if (bot - (th + (nt - 1) * tg) < topMin) tg = Math.max(6, Math.floor((bot - topMin - th) / Math.max(1, nt - 1)));
      var tot = th + (nt - 1) * tg;
      if (bot - tot < topMin && tot > 0) tk = Math.max(0.6, (bot - topMin) / tot);
      setVar("--t36g", tg + "px");
      setVar("--t36k", tk.toFixed(3));
      var tP = PO(tr, o);
      setVar("--t36t", Math.round(bot - tot - tP.t) + "px");
      setVar("--t36l", Math.round(axis - tw / 2 - tP.l) + "px");
    }
  };
  setInterval(lay, 300);
  window.addEventListener("resize", function() {
    setTimeout(lay, 60);
  });
  window.tc36lay = lay;
  var mtex = new Image();
  mtex.src = "moon.jpg";
  var W3 = { t: 0, last: 0, key: "", bg: null, cl: null, moon: null, moonKey: "" };
  var mk = function(a, b) {
    var c = document.createElement("canvas");
    c.width = Math.max(1, a);
    c.height = Math.max(1, b);
    return c;
  };
  var seed = function(n) {
    var s = n;
    return function() {
      s = s * 16807 % 2147483647;
      return s / 2147483647;
    };
  };
  var moonAge = function() {
    return (Date.now() - Date.UTC(2e3, 0, 6, 18, 14)) / 864e5 % 29.530588;
  };
  var southern = function() {
    var ws = window.__wxState || {};
    return (ws.lat != null ? ws.lat : -37.7) < 0;
  };
  var makeMoon = function(R0) {
    var S = Math.max(8, Math.round(R0 * 2)), c = mk(S, S), x = c.getContext("2d");
    if (!mtex.complete || !mtex.naturalWidth) return null;
    var tw = 256, th = 128, tc = mk(tw, th), tx = tc.getContext("2d");
    tx.drawImage(mtex, 0, 0, tw, th);
    var T = tx.getImageData(0, 0, tw, th).data, id = x.createImageData(S, S), d = id.data;
    var a = 2 * Math.PI * (moonAge() / 29.530588), sth = southern();
    for (var j = 0; j < S; j++) for (var i = 0; i < S; i++) {
      var nx = (i + 0.5) / S * 2 - 1, ny = (j + 0.5) / S * 2 - 1, r2 = nx * nx + ny * ny, p = (j * S + i) * 4;
      if (r2 > 1) {
        d[p + 3] = 0;
        continue;
      }
      var nz = Math.sqrt(1 - r2), lat = Math.asin(-ny), lon = Math.atan2(nx, nz);
      var u = Math.floor((lon / (2 * Math.PI) + 0.5) * tw) % tw, v = Math.min(th - 1, Math.max(0, Math.floor((0.5 - lat / Math.PI) * th)));
      if (sth) {
        u = tw - 1 - u;
        v = th - 1 - v;
      }
      var al = T[(v * tw + u) * 4] / 255, sx = sth ? -nx : nx;
      var lit = Math.min(1, Math.max(0, (sx * Math.sin(a) - nz * Math.cos(a)) * 5 + 0.5));
      var val = Math.min(255, 255 * (0.42 + 0.58 * al) * (0.18 + 0.9 * lit)), edge = Math.min(1, (1 - Math.sqrt(r2)) * S / 2);
      d[p] = val;
      d[p + 1] = val * 0.985;
      d[p + 2] = val * 0.93;
      d[p + 3] = 255 * edge * (0.1 + 0.9 * lit);
    }
    x.putImageData(id, 0, 0);
    return c;
  };
  var SKY = { dawn: ["#8FA6D6", "#E9B7B0", "#F6D3A8"], day: ["#4F8FE0", "#7FB2EE", "#BFDBF6"], dusk: ["#3D4C8C", "#B36E8E", "#F2A46B"], night: ["#0B1633", "#16295A", "#2A3F72"] };
  var rebuild = function(w, h, kind, T) {
    var k = h / 72, r = seed(11), b0 = mk(w, h), b = b0.getContext("2d"), s = (SKY[T] || SKY.day).slice();
    var dull = kind === "cloudy" || kind === "fog" || kind === "wind" && false;
    if (kind === "cloudy" || kind === "fog") s = T === "night" ? ["#1B2336", "#2A3448", "#3A475E"] : ["#7D93AE", "#A3B4C7", "#C9D3DD"];
    if (kind === "rain" || kind === "drizzle") s = T === "night" ? ["#151C2B", "#232D40", "#334058"] : ["#5F7186", "#7D8DA0", "#9AA8B7"];
    if (kind === "storm") s = ["#2A3140", "#3B4354", "#525B6C"];
    var gr = b.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, s[0]);
    gr.addColorStop(0.55, s[1]);
    gr.addColorStop(1, s[2]);
    b.fillStyle = gr;
    b.fillRect(0, 0, w, h);
    var clearish = kind === "clear" || kind === "night" || kind === "partly";
    if (T === "night" && kind !== "rain" && kind !== "storm") for (var i = 0; i < 60; i++) {
      b.fillStyle = "rgba(255,255,255," + (0.25 + r() * 0.6) * (clearish ? 1 : 0.45) + ")";
      b.beginPath();
      b.arc(r() * w, r() * h * 0.6, (0.35 + r() * 0.8) * k, 0, 6.283);
      b.fill();
    }
    var mx = w * 0.36, my = h * 0.27, mR = 9 * k;
    if (T === "night" && clearish) {
      var L = b.createRadialGradient(mx, my, mR * 0.8, mx, my, mR * 5);
      L.addColorStop(0, "rgba(210,222,255,.35)");
      L.addColorStop(1, "rgba(210,222,255,0)");
      b.fillStyle = L;
      b.fillRect(0, 0, w, h);
      var mkey = Math.round(mR) + ":" + Math.round(moonAge() * 4);
      if (W3.moonKey !== mkey) {
        W3.moon = makeMoon(mR);
        W3.moonKey = W3.moon ? mkey : "";
      }
      if (W3.moon) b.drawImage(W3.moon, mx - mR, my - mR);
    }
    if (T !== "night" && clearish) {
      var sx = w * 0.64, sy = h * 0.28, L2 = b.createRadialGradient(sx, sy, 0, sx, sy, h * 1.3), lc = T === "day" ? "255,250,225" : "255,215,170";
      L2.addColorStop(0, "rgba(" + lc + ",.5)");
      L2.addColorStop(1, "rgba(" + lc + ",0)");
      b.fillStyle = L2;
      b.fillRect(0, 0, w, h);
    }
    var hz = h * 0.66;
    b.fillStyle = T === "night" ? "rgba(28,42,74,.95)" : "rgba(92,120,160,.55)";
    b.beginPath();
    b.moveTo(0, hz);
    for (var x = 0; x <= w; x += w / 40) b.lineTo(x, hz - (Math.sin(x / w * 7) * 0.5 + 0.5) * h * 0.06 - (x < w * 0.35 ? h * 0.05 * Math.sin(x / w * 9) : 0));
    b.lineTo(w, hz + 2);
    b.lineTo(0, hz + 2);
    b.fill();
    var sea = b.createLinearGradient(0, hz, 0, h * 0.82), sc = T === "night" ? ["#16294F", "#203B66"] : T === "dusk" ? ["#8C7FA8", "#D9A483"] : clearish ? ["#5FA3D6", "#8FC7E6"] : ["#7F93A8", "#9DADBD"];
    sea.addColorStop(0, sc[0]);
    sea.addColorStop(1, sc[1]);
    b.fillStyle = sea;
    b.fillRect(0, hz, w, h * 0.18);
    if (T === "night" && clearish) {
      var rf = b.createLinearGradient(0, hz, 0, h * 0.82);
      rf.addColorStop(0, "rgba(230,236,255,.55)");
      rf.addColorStop(1, "rgba(230,236,255,0)");
      b.fillStyle = rf;
      for (var q = 0; q < 7; q++) {
        var ww = (12 - q) * 2.2 * k;
        b.fillRect(mx - ww / 2 + (r() - 0.5) * 4 * k, hz + 2 * k + q * 2 * k, ww, 1.1 * k);
      }
    }
    for (var i2 = 0; i2 < 40; i2++) {
      b.fillStyle = "rgba(255,255,255," + (0.05 + r() * 0.15) + ")";
      b.fillRect(r() * w, hz + r() * h * 0.15, (6 + r() * 22) * k, k);
    }
    var gy = h * 0.8, gg = b.createLinearGradient(0, gy - h * 0.08, 0, h), gc = T === "night" ? ["#1A3330", "#0E1E1B"] : T === "dusk" ? ["#6E7B4E", "#3F4F33"] : clearish ? ["#9CC48A", "#5E9A5B"] : ["#7E9C78", "#55755A"];
    gg.addColorStop(0, gc[0]);
    gg.addColorStop(1, gc[1]);
    b.fillStyle = gg;
    b.beginPath();
    b.moveTo(0, h);
    b.lineTo(0, gy + h * 0.04);
    b.bezierCurveTo(w * 0.25, gy - h * 0.06, w * 0.5, gy + h * 0.06, w * 0.75, gy - h * 0.02);
    b.bezierCurveTo(w * 0.88, gy - h * 0.06, w * 0.95, gy, w, gy - h * 0.03);
    b.lineTo(w, h);
    b.fill();
    for (var i3 = 0; i3 < 260; i3++) {
      var gx = r() * w, gyy = gy - h * 0.02 + r() * h * 0.22;
      b.strokeStyle = "rgba(" + (T === "night" ? "70,100,90" : "200,230,160") + "," + (0.12 + r() * 0.3) + ")";
      b.lineWidth = k;
      b.beginPath();
      b.moveTo(gx, gyy);
      b.lineTo(gx + (r() - 0.5) * 3 * k, gyy - (2 + r() * 4) * k);
      b.stroke();
    }
    var n = kind === "clear" || kind === "night" ? 4 : kind === "partly" ? 10 : kind === "fog" ? 8 : 20, c0 = mk(w * 2, h), c = c0.getContext("2d");
    try {
      c.filter = "blur(" + Math.max(2, Math.round(4 * k)) + "px)";
    } catch (e) {
    }
    var ccol = T === "night" ? "130,145,180" : kind === "storm" ? "120,128,142" : kind === "rain" || kind === "cloudy" || kind === "drizzle" ? "215,222,232" : T === "dusk" ? "255,215,205" : "255,255,255";
    for (var i4 = 0; i4 < n; i4++) {
      var cx = r() * w * 2, cy = h * (0.08 + r() * (clearish ? 0.25 : 0.45)), sw = (34 + r() * 70) * k * (clearish ? 0.8 : 1.2);
      for (var j2 = 0; j2 < 9; j2++) {
        var px = cx + (r() - 0.5) * sw * 1.6, py = cy + (r() - 0.5) * sw * 0.25, pr = sw * (0.18 + r() * 0.3), rg = c.createRadialGradient(px, py - pr * 0.3, 0, px, py, pr);
        rg.addColorStop(0, "rgba(" + ccol + "," + (T === "night" ? 0.4 : clearish ? 0.35 : 0.6) + ")");
        rg.addColorStop(1, "rgba(" + ccol + ",0)");
        c.fillStyle = rg;
        c.beginPath();
        c.ellipse(px, py, pr * 1.6, pr * 0.7, 0, 0, 6.283);
        c.fill();
      }
    }
    W3.bg = b0;
    W3.cl = c0;
  };
  var icon = function(g, x, y, R0, kind, T) {
    g.save();
    var night = T === "night" || kind === "night", clearish = kind === "clear" || kind === "night" || kind === "partly";
    if (night && clearish) {
      g.beginPath();
      g.arc(x, y, R0, 0, 6.283);
      g.clip();
      var mg = g.createLinearGradient(x - R0, y - R0, x + R0, y + R0);
      mg.addColorStop(0, "#FFE88A");
      mg.addColorStop(1, "#F5B83A");
      g.fillStyle = mg;
      g.beginPath();
      g.arc(x, y, R0, 0, 2 * Math.PI);
      g.moveTo(x + R0 * 0.55 + R0 * 0.88, y - R0 * 0.35);
      g.arc(x + R0 * 0.55, y - R0 * 0.35, R0 * 0.88, 0, 2 * Math.PI);
      g.fill("evenodd");
      g.restore();
      g.save();
    } else if (clearish) {
      var sg = g.createRadialGradient(x - R0 * 0.3, y - R0 * 0.35, R0 * 0.1, x, y, R0);
      sg.addColorStop(0, "#FFE58A");
      sg.addColorStop(0.75, "#FFCD4D");
      sg.addColorStop(1, "#F6B53A");
      g.fillStyle = sg;
      g.shadowColor = "rgba(255,190,60,.45)";
      g.shadowBlur = R0 * 0.5;
      g.beginPath();
      g.arc(x, y, R0, 0, 6.283);
      g.fill();
      g.shadowBlur = 0;
    }
    if (kind !== "clear" && kind !== "night") {
      var big = kind !== "partly", cx = big ? x : x - R0 * 0.25, cy = big ? y : y + R0 * 0.55, s = big ? R0 * 1.15 : R0 * 0.75;
      var cg = g.createLinearGradient(0, cy - s, 0, cy + s * 0.6);
      cg.addColorStop(0, kind === "storm" || kind === "rain" ? "#E8ECF2" : "#FFFFFF");
      cg.addColorStop(1, kind === "storm" || kind === "rain" ? "#AEB8C6" : "#DCE3EC");
      g.fillStyle = cg;
      g.shadowColor = "rgba(0,0,0,.2)";
      g.shadowBlur = s * 0.25;
      g.shadowOffsetY = s * 0.08;
      g.beginPath();
      g.arc(cx - s * 0.45, cy + s * 0.1, s * 0.42, 0, 6.283);
      g.arc(cx + s * 0.05, cy - s * 0.18, s * 0.58, 0, 6.283);
      g.arc(cx + s * 0.55, cy + s * 0.12, s * 0.4, 0, 6.283);
      g.rect(cx - s * 0.45, cy + s * 0.1, s, s * 0.42);
      g.fill();
      g.shadowBlur = 0;
      g.shadowOffsetY = 0;
      if (kind === "rain" || kind === "drizzle" || kind === "storm") {
        g.strokeStyle = "#5BA8F0";
        g.lineWidth = s * 0.12;
        g.lineCap = "round";
        for (var i = 0; i < 3; i++) {
          g.beginPath();
          g.moveTo(cx - s * 0.35 + i * s * 0.35, cy + s * 0.7);
          g.lineTo(cx - s * 0.45 + i * s * 0.35, cy + s * 0.95);
          g.stroke();
        }
      }
      if (kind === "storm") {
        g.fillStyle = "#FFC83D";
        g.beginPath();
        g.moveTo(cx + s * 0.1, cy + s * 0.5);
        g.lineTo(cx - s * 0.12, cy + s * 0.95);
        g.lineTo(cx + s * 0.05, cy + s * 0.95);
        g.lineTo(cx - s * 0.05, cy + s * 1.3);
        g.lineTo(cx + s * 0.28, cy + s * 0.8);
        g.lineTo(cx + s * 0.1, cy + s * 0.8);
        g.fill();
      }
      if (kind === "fog") {
        g.strokeStyle = "rgba(255,255,255,.9)";
        g.lineWidth = s * 0.1;
        g.lineCap = "round";
        [0, 1].forEach(function(i2) {
          g.beginPath();
          g.moveTo(cx - s * 0.5, cy + s * (0.75 + i2 * 0.22));
          g.lineTo(cx + s * 0.6, cy + s * (0.75 + i2 * 0.22));
          g.stroke();
        });
      }
    }
    g.restore();
  };
  window.tc36icon = icon;
  var drops = [];
  for (var di = 0; di < 70; di++) drops.push({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7 });
  var flash = 0;
  var kindNow = function(ws) {
    var k = ws.kind || "cloudy";
    if (k === "cloudy" && ws.wcode != null && ws.wcode <= 2) k = "partly";
    if (k === "snow") k = "cloudy";
    return k;
  };
  var frame = function(ts) {
    requestAnimationFrame(frame);
    var bd = document.body;
    if (!bd || !bd.classList.contains("tc36wx") || window.__idleOn) return;
    if (window.__tcHot && W3.last && ts - W3.last < 5e3) return;
    var cv = document.getElementById("wxmini");
    if (!cv || !cv.offsetParent) return;
    var ws = Object.assign({}, window.__wxState || {}, window.__wx36force || {}), drive = !!ws.drive, gap = ts - W3.last;
    if (gap < (drive ? 66 : 33)) return;
    W3.last = ts;
    W3.t += Math.min(80, gap) / 1e3 * (drive ? 0.35 : 1);
    var rr = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5), k0 = window.__stageScale || 1;
    var w = Math.max(60, Math.round(rr.width * dpr)), h = Math.max(30, Math.round(rr.height * dpr));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
    var kind = kindNow(ws), T = ws.tod === "night" || kind === "night" ? "night" : ws.tod || "day";
    var key = w + "x" + h + ":" + kind + ":" + T + ":" + (mtex.complete ? 1 : 0) + ":" + Math.round(moonAge() * 4);
    if (W3.key !== key || !W3.bg) {
      rebuild(w, h, kind, T);
      W3.key = key;
    }
    var g = cv.getContext("2d"), kk = h / 72;
    g.drawImage(W3.bg, 0, 0);
    var off = W3.t * 5 * kk % w;
    g.drawImage(W3.cl, -off, 0);
    g.drawImage(W3.cl, w * 2 - off, 0);
    if (kind === "rain" || kind === "drizzle" || kind === "storm") {
      g.lineCap = "round";
      var nd = kind === "drizzle" ? 35 : 70;
      for (var i = 0; i < nd; i++) {
        var d = drops[i];
        d.y += 0.025 * d.z * (kind === "storm" ? 1.6 : 1.1) * (drive ? 0.5 : 1);
        d.x += 3e-3 * d.z;
        if (d.y > 1) {
          d.y = -0.1;
          d.x = Math.random();
        }
        if (d.x > 1) d.x -= 1;
        g.strokeStyle = "rgba(230,240,255," + (0.2 + 0.5 * d.z) + ")";
        g.lineWidth = (0.6 + 1 * d.z) * kk;
        g.beginPath();
        g.moveTo(d.x * w, d.y * h);
        g.lineTo(d.x * w - 3 * kk, d.y * h - (6 + 10 * d.z) * kk);
        g.stroke();
      }
    }
    if (kind === "storm" && !drive) {
      if (Math.random() < 8e-3) flash = 1;
      if (flash > 0) {
        g.fillStyle = "rgba(240,244,255," + flash * 0.4 + ")";
        g.fillRect(0, 0, w, h);
        flash -= 0.1;
      }
    }
    if (kind === "fog") for (var f = 0; f < 3; f++) {
      var fx = ((W3.t * (0.02 + f * 0.01) + f * 0.31) % 1.6 - 0.3) * w, fy = h * (0.35 + f * 0.18), fg = g.createLinearGradient(fx - w * 0.5, 0, fx + w * 0.5, 0);
      fg.addColorStop(0, "rgba(225,232,240,0)");
      fg.addColorStop(0.5, "rgba(225,232,240," + (T === "night" ? 0.22 : 0.42) + ")");
      fg.addColorStop(1, "rgba(225,232,240,0)");
      g.fillStyle = fg;
      g.fillRect(fx - w * 0.5, fy - h * 0.12, w, h * 0.24);
    }
    if (kind === "wind") {
      g.lineCap = "round";
      for (var wi = 0; wi < 5; wi++) {
        var p = (W3.t * 0.35 + wi * 0.23) % 1.4 - 0.2, y = h * (0.15 + wi * 0.37 % 1 * 0.6);
        g.strokeStyle = "rgba(255,255,255," + 0.35 * Math.sin(Math.min(1, Math.max(0, p)) * Math.PI) + ")";
        g.lineWidth = 1.4 * kk;
        g.beginPath();
        g.moveTo(p * w, y);
        g.bezierCurveTo(p * w + 30 * kk, y - 5 * kk, p * w + 60 * kk, y + 5 * kk, p * w + 90 * kk, y);
        g.stroke();
      }
    }
    var sh = g.createLinearGradient(0, 0, w * 0.5, 0);
    sh.addColorStop(0, "rgba(0,15,40,.3)");
    sh.addColorStop(1, "rgba(0,15,40,0)");
    g.fillStyle = sh;
    g.fillRect(0, 0, w * 0.5, h);
    var sh2 = g.createLinearGradient(w, 0, w * 0.62, 0);
    sh2.addColorStop(0, "rgba(0,15,40,.3)");
    sh2.addColorStop(1, "rgba(0,15,40,0)");
    g.fillStyle = sh2;
    g.fillRect(w * 0.62, 0, w * 0.38, h);
    var bar = cv.parentNode, Lw = bar && bar.querySelector(".samL"), Rw = bar && bar.querySelector(".samR"), x0 = w * 0.5;
    if (Lw && Rw) {
      var lr = Lw.getBoundingClientRect(), rr2 = Rw.getBoundingClientRect();
      x0 = ((lr.right + rr2.left) / 2 - rr.left) * dpr;
    }
    icon(g, x0, h * 0.48, Math.min(h * 0.27, 17 * kk), kind, T);
  };
  requestAnimationFrame(frame);
  var pnl = null, pnlT = 0, downAt = 0, downXY = null;
  var closeP = function() {
    if (pnl) {
      pnl.remove();
      pnl = null;
    }
  };
  var wxIc = function(code) {
    return code === "clear" ? "clear" : code === "night" ? "night" : code === "rain" || code === "drizzle" ? "rain" : code === "storm" ? "storm" : code === "fog" ? "fog" : code === "partly" ? "partly" : "cloudy";
  };
  var openP = function(bar) {
    closeP();
    var u = ui(), LV = u && u.state && u.state.live || {}, WX = LV.wx || null;
    var rb = bar.getBoundingClientRect(), k = window.__stageScale || 1;
    pnl = document.createElement("div");
    pnl.id = "tc36fc";
    pnl.setAttribute("role", "dialog");
    pnl.setAttribute("aria-label", "D\u1EF1 b\xE1o theo gi\u1EDD");
    var W0 = Math.min(Math.round(window.innerWidth - rb.left - 20 * k), Math.round(560 * k)), H0 = Math.round(200 * k);
    pnl.style.cssText = "position:fixed;left:" + Math.round(rb.left) + "px;top:" + Math.round(rb.bottom + 10 * k) + "px;width:" + W0 + "px;height:" + H0 + "px;z-index:60;border-radius:" + Math.round(22 * k) + "px;overflow:hidden;box-shadow:0 12px 30px rgba(0,0,0,.45)";
    var c = document.createElement("canvas");
    c.style.cssText = "width:100%;height:100%;display:block";
    pnl.appendChild(c);
    var x = document.createElement("button");
    x.setAttribute("aria-label", "\u0110\xF3ng");
    x.textContent = "\u2715";
    x.style.cssText = "position:absolute;right:" + Math.round(10 * k) + "px;top:" + Math.round(8 * k) + "px;width:" + Math.round(40 * k) + "px;height:" + Math.round(36 * k) + "px;border:0;border-radius:" + Math.round(12 * k) + "px;background:rgba(0,0,0,.25);color:#fff;font-size:" + Math.round(17 * k) + "px;cursor:pointer";
    x.onclick = closeP;
    pnl.appendChild(x);
    document.body.appendChild(pnl);
    pnlT = Date.now();
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(W0 * dpr), h = Math.round(H0 * dpr);
    c.width = w;
    c.height = h;
    var f = c.getContext("2d"), q = h / 200, ws = window.__wxState || {}, T = ws.tod || "day";
    var pg = f.createLinearGradient(0, 0, 0, h);
    pg.addColorStop(0, T === "night" ? "#22345E" : "#6C9E86");
    pg.addColorStop(1, T === "night" ? "#1A2A4F" : "#5E8FB0");
    f.fillStyle = pg;
    f.fillRect(0, 0, w, h);
    f.fillStyle = "#fff";
    f.textBaseline = "middle";
    f.font = "700 " + 15 * q + "px 'Chakra Petch', sans-serif";
    var sum = "Ch\u01B0a c\xF3 d\u1EF1 b\xE1o \u2014 c\u1EA7n m\u1EA1ng";
    if (WX) {
      var hi = Math.round(WX.hi), lo = Math.round(WX.lo), fl = Math.round(WX.feels), y = WX.yday, dd = y && y.hi != null ? Math.round(WX.hi - y.hi) : null;
      sum = "Cao " + hi + "\xB0 \xB7 th\u1EA5p " + lo + "\xB0 \xB7 c\u1EA3m gi\xE1c " + fl + "\xB0" + (dd == null ? "" : dd > 0 ? " \xB7 \u1EA5m h\u01A1n h\xF4m qua " + dd + "\xB0" : dd < 0 ? " \xB7 m\xE1t h\u01A1n h\xF4m qua " + -dd + "\xB0" : " \xB7 b\u1EB1ng h\xF4m qua");
    }
    var maxW = w - 70 * q;
    while (f.measureText(sum).width > maxW && f.font) {
      var fs = parseFloat(f.font.split(" ")[1]) - 1;
      if (fs < 10 * q) break;
      f.font = "700 " + fs + "px 'Chakra Petch', sans-serif";
    }
    f.fillText(sum, 18 * q, 24 * q);
    f.fillStyle = "rgba(255,255,255,.25)";
    f.fillRect(18 * q, 44 * q, w - 36 * q, Math.max(1, q));
    var HR = WX && WX.hourly ? WX.hourly.slice(0, 9) : [];
    if (!HR.length) return;
    var n = HR.length, step = (w - 36 * q) / n, temps = HR.map(function(r) {
      return +r.temp;
    }), mn = Math.min.apply(null, temps) - 1, mx = Math.max.apply(null, temps) + 1;
    var pts = HR.map(function(r, i) {
      return [18 * q + step * (i + 0.5), 178 * q - (r.temp - mn) / Math.max(1, mx - mn) * 44 * q];
    });
    f.textAlign = "center";
    HR.forEach(function(r, i) {
      var xx = pts[i][0], hr = new Date(r.t).getHours();
      f.fillStyle = "rgba(255,255,255,.92)";
      f.font = "600 " + 12.5 * q + "px 'Chakra Petch', sans-serif";
      f.fillText((hr < 10 ? "0" : "") + hr + ":00", xx, 60 * q);
      icon(f, xx, 84 * q, 11 * q, wxIc(r.code), hr < 6 || hr >= 20 ? "night" : "day");
      f.font = "500 " + 11.5 * q + "px 'Chakra Petch', sans-serif";
      f.fillText("\u2602 " + (r.rain == null ? "\u2013" : r.rain + "%"), xx, 110 * q);
    });
    var lg = f.createLinearGradient(pts[0][0], 0, pts[n - 1][0], 0);
    lg.addColorStop(0, "#E6ECEF");
    lg.addColorStop(1, "#FFD54A");
    f.strokeStyle = lg;
    f.lineWidth = 2.4 * q;
    f.beginPath();
    pts.forEach(function(p, i) {
      if (i) f.lineTo(p[0], p[1]);
      else f.moveTo(p[0], p[1]);
    });
    f.stroke();
    pts.forEach(function(p, i) {
      f.fillStyle = "#fff";
      f.beginPath();
      f.arc(p[0], p[1], 3.5 * q, 0, 6.283);
      f.fill();
      f.font = "700 " + 13.5 * q + "px 'Chakra Petch', sans-serif";
      f.fillText(Math.round(HR[i].temp) + "\xB0", p[0], p[1] - 13 * q);
    });
  };
  window.tc36openFc = function() {
    var bar = document.querySelector("#ui .samwx");
    if (!bar) return;
    if (pnl) closeP();
    else openP(bar);
  };
  document.addEventListener("pointerdown", function(e) {
    var t = e.target;
    if (t && t.closest && t.closest(".samwx") && !t.closest("button") && document.body.classList.contains("tc36wx")) {
      downAt = Date.now();
      downXY = [e.clientX, e.clientY];
    } else if (pnl && !(t && t.closest && (t.closest("#tc36fc") || t.closest(".samwx")))) closeP();
  }, true);
  document.addEventListener("pointerup", function(e) {
    var t = e.target;
    if (!downAt) return;
    var quick = Date.now() - downAt < 400 && downXY && Math.abs(e.clientX - downXY[0]) < 12 && Math.abs(e.clientY - downXY[1]) < 12;
    downAt = 0;
    if (quick && t && t.closest && t.closest(".samwx") && !(window.tcArrangeOn && window.tcArrangeOn())) window.tc36openFc();
  }, true);
  setInterval(function() {
    if (pnl && Date.now() - pnlT > ((window.__wxState || {}).drive ? 8e3 : 2e4)) closeP();
  }, 1e3);
  var rainShown = 0, rainEl = null;
  setInterval(function() {
    var u = ui(), LV = u && u.state && u.state.live || {}, WX = LV.wx, bar = document.querySelector("#ui .samwx");
    if (!WX || !WX.m15 || !bar || !bar.offsetParent) return;
    var now = Date.now();
    if (now - rainShown < 60 * 6e4) return;
    if ((+WX.mm || 0) > 0.05) return;
    var hit = null;
    for (var i = 0; i < WX.m15.length; i++) {
      var m = WX.m15[i];
      if (m.t > now && m.t - now <= 120 * 6e4 && m.mm >= 0.2) {
        hit = m;
        break;
      }
    }
    if (!hit) return;
    rainShown = now;
    var mins = Math.max(5, Math.round((hit.t - now) / 6e4 / 5) * 5);
    if (rainEl) rainEl.remove();
    var rb = bar.getBoundingClientRect(), k = window.__stageScale || 1;
    rainEl = document.createElement("div");
    rainEl.id = "tc36rain";
    rainEl.setAttribute("role", "status");
    rainEl.textContent = "\u2614 Kho\u1EA3ng " + (mins >= 60 ? (Math.round(mins / 30) / 2).toString().replace(".", ",") + " gi\u1EDD" : mins + " ph\xFAt") + " n\u1EEFa m\u01B0a";
    rainEl.style.cssText = "position:fixed;left:" + Math.round(rb.left + 14 * k) + "px;top:" + Math.round(rb.bottom + 8 * k) + "px;z-index:55;padding:" + Math.round(6 * k) + "px " + Math.round(14 * k) + "px;border-radius:999px;background:rgba(10,30,60,.86);color:#fff;font:700 " + Math.round(15 * k) + "px sans-serif;box-shadow:0 6px 14px rgba(0,0,0,.35);pointer-events:none;white-space:nowrap";
    document.body.appendChild(rainEl);
    setTimeout(function() {
      if (rainEl) {
        rainEl.remove();
        rainEl = null;
      }
    }, 12e3);
  }, 6e4);
  window.tc36rainTest = function(mins) {
    rainShown = 0;
    var u = ui();
    if (u && u.state && u.state.live) {
      var L = u.state.live;
      L.wx = Object.assign({}, L.wx || {}, { mm: 0, m15: [{ t: Date.now() + (mins || 15) * 6e4, mm: 0.6 }] });
    }
  };
  window.tc36tomDefaults = function() {
    var u = ui();
    if (!u) return;
    var D = { barCol: "blue", icoSet: "gd", tdot: "off", spPanel: "sam", topFx: "3d", tabStyle: "b", tabFold: true, tabsV: true, mpWave: "silk", mpCov3: "flat", cmdExt: "app", hotOn: false, nvPanel: "def", layPreset: "mauA", layXY: {} };
    Object.keys(D).forEach(function(k) {
      u.setS(k, D[k]);
    });
    u.setState({ scr: "home" });
    setTimeout(function() {
      if (window.tcLayPreset) window.tcLayPreset("mauA", true);
    }, 400);
    if (u.toast) u.toast("\u0110\xE3 tr\u1EA3 v\u1EC1 \u0111\xFAng nh\u1EEFng g\xEC Tom \u0111\xE3 ch\u1ECDn");
  };
  var NEW = [
    'Giao Di\u1EC7n: 6 b\u1ED9 n\xFAt tr\xF2n m\u1EDBi (Pha L\xEA, G\u1ED1m S\u1EE9, V\xE0ng Champagne, Chrome, Neon, K\xEDnh theo m\xE0u) \xB7 6 m\xE0u thanh b\xF3ng k\xEDnh \xB7 thanh "\u0110\u1ED9 \u0111\u1EADm n\u1EC1n" ch\u1EA1y th\u1EADt',
    "3 thanh tr\xEAn c\xF9ng: 4 ki\u1EC3u kh\u1ED1i n\u1ED5i (Th\u1EBB k\xEDnh, D\u1EA3i li\u1EC1n, Vi\u1EC1n cr\xF4m, Hai t\u1EA7ng)",
    "M\xE0n h\xECnh ch\u1EDD: b\u1ECF 10 ki\u1EC3u \xB7 B\u1EA7u tr\u1EDDi theo gi\u1EDD 3D th\u1EADt (m\u1EB7t tr\u1EDDi, tr\u0103ng, m\xE2y theo th\u1EDDi ti\u1EBFt) \xB7 qu\u1EA3 \u0111\u1ECBa c\u1EA7u to, r\xF5 nh\u01B0 th\u1EADt \xB7 \u0111ang \u1EDF C\xE0i \u0110\u1EB7t th\xEC kh\xF4ng hi\u1EC7n",
    "B\u1EA3ng ch\u1ECDn nh\u1EA1c/\u0111\xE0i: k\xE9o n\xFAt \u283F\u283F \u0111\u1EC3 d\u1EDDi \u0111i \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c (b\u1EA5m 2 l\u1EA7n v\u1EC1 ch\u1ED7 c\u0169) \xB7 b\u1ECF m\u0169i t\xEAn cam \xB7 tab xu\u1ED1ng 2 h\xE0ng khi \u0111\u1EADu xe",
    "Radio: t\xE1ch Vi\u1EC7t Nam v\xE0 Vi\u1EC7t H\u1EA3i Ngo\u1EA1i (\xDAc, M\u1EF9, \u0111\xE0i qu\u1ED1c t\u1EBF) \xB7 ti\xEAu \u0111\u1EC1 nh\xF3m m\xE0u cam c\xF3 s\u1ED1 \u0111\xE0i \xB7 logo \u0111\xE0i c\xF3 s\u1EB5n trong app",
    "B\u1EA3n \u0111\u1ED3: t\u1EA3i s\u1EB5n b\u1EA3n \u0111\u1ED3 d\u1ECDc \u0111\u01B0\u1EDDng \u0111\u1EC3 m\u1EA5t s\xF3ng v\u1EABn th\u1EA5y \xB7 tr\u1EA1m r\u1EBB nh\u1EA5t d\u1ECDc c\u1EA3 tuy\u1EBFn \xB7 \u{1F4E9} nh\u1EAFn gi\u1EDD t\u1EDBi \xB7 ng\xE0y d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3 \xB7 B\xE1o b\u1EA3n \u0111\u1ED3 sai",
    "M\xE0n h\xECnh 2K / 4K: h\xECnh n\xE9t h\u01A1n, d\xF2ng \u0111\u1ED9 ph\xE2n gi\u1EA3i \u1EDF C\xE0i \u0110\u1EB7t \u203A Gi\u1EDBi Thi\u1EC7u"
  ];
  var newTry = function() {
    var u = ui();
    if (!u || !u.state || !u.state.set) {
      setTimeout(newTry, 1500);
      return;
    }
    try {
      if (localStorage.getItem("tc-new38seen") || !localStorage.getItem("tc-m36")) {
        if (!localStorage.getItem("tc-new38seen")) setTimeout(newTry, 3e3);
        return;
      }
    } catch (e) {
      return;
    }
    var ws = window.__wxState || {};
    if (/[?&]pv=/.test(location.search) || window.top !== window) return;
    if (ws.drive || window.__tcTourOn) {
      setTimeout(newTry, 15e3);
      return;
    }
    var d = document.createElement("div");
    d.id = "tc36new";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-label", "C\xF3 g\xEC m\u1EDBi \u1EDF 0.9.38");
    var k = window.__stageScale || 1;
    d.style.cssText = "position:fixed;inset:0;z-index:80;background:rgba(0,10,20,.55);display:flex;align-items:center;justify-content:center";
    var box = document.createElement("div");
    box.style.cssText = "width:" + Math.round(Math.min(640 * k, window.innerWidth - 40)) + "px;max-height:" + Math.round(window.innerHeight - 60) + "px;overflow:auto;box-sizing:border-box;padding:" + Math.round(20 * k) + "px " + Math.round(24 * k) + "px;border-radius:" + Math.round(22 * k) + "px;background:#0F2A3E;color:#EAF3F8;font-family:" + (document.getElementById("ui") && getComputedStyle(document.getElementById("ui")).fontFamily || "sans-serif").replace(/'/g, '"') + ";box-shadow:0 18px 40px rgba(0,0,0,.5)";
    var h = document.createElement("div");
    h.textContent = "C\xF3 g\xEC m\u1EDBi \u1EDF 0.9.38";
    h.style.cssText = "font-size:" + Math.round(22 * k) + "px;font-weight:800;margin-bottom:" + Math.round(10 * k) + "px;color:#FBB040";
    box.appendChild(h);
    NEW.forEach(function(t) {
      var p = document.createElement("div");
      p.textContent = "\u2022 " + t;
      p.style.cssText = "font-size:" + Math.round(15 * k) + "px;line-height:1.45;margin:" + Math.round(6 * k) + "px 0";
      box.appendChild(p);
    });
    var ok = document.createElement("button");
    ok.textContent = "\u0110\xF3ng";
    ok.style.fontFamily = "inherit";
    ok.style.cssText += ";margin-top:" + Math.round(14 * k) + "px;height:" + Math.round(46 * k) + "px;padding:0 " + Math.round(28 * k) + "px;border:0;border-radius:" + Math.round(14 * k) + "px;background:#FBB040;color:#2A1A00;font-size:" + Math.round(17 * k) + "px;font-weight:800;cursor:pointer";
    ok.onclick = function() {
      try {
        localStorage.setItem("tc-new38seen", "1");
      } catch (e) {
      }
      d.remove();
    };
    box.appendChild(ok);
    d.appendChild(box);
    document.body.appendChild(d);
  };
  setTimeout(newTry, 4e3);
})();
