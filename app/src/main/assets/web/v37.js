(function() {
  var Q = "html:not(#q1):not(#q2) body:not(#q3):not(#q4):not(#q5):not(#q6):not(#q7):not(#q8)";
  var css = "";
  var ui = function() {
    return window.__ui;
  };
  var MB = Q + " #tcbar.jbpill";
  css += MB + " .jbsrcb{flex:0 0 auto;height:19px;padding:0 10px;border:0;border-radius:10px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:800;line-height:19px;letter-spacing:.3px;white-space:nowrap;background:#FBB040!important;color:#2A1A00!important;text-shadow:none!important;box-shadow:0 1px 3px rgba(0,0,0,.35);margin:1px 0}";
  css += MB + ' [aria-label="Ch\u1ECDn ngu\u1ED3n nghe"]{display:none!important}';
  css += MB + " .mqwrap{max-width:100%}";
  css += MB + " .mq:not(.run){max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:top}";
  css += MB + " .mq.run{animation:none!important;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-right:0!important;vertical-align:top}";
  css += MB + ' [aria-label^="6 n\xFAt nh\u1EDB \u0111\xE0i"]{justify-content:center;gap:var(--p37g,3px)!important;flex-wrap:nowrap;max-width:100%}';
  css += MB + ' [aria-label^="6 n\xFAt nh\u1EDB \u0111\xE0i"] .jbpre{flex:0 0 var(--p37w,24px)!important;width:var(--p37w,24px)!important;max-width:none!important;min-width:0!important;padding:0!important;overflow:visible}';
  var RB = ' > div[style*="flex-shrink: 0"]';
  css += Q.replace("body:", "body.t37a:") + " #tcbar.jbpill{gap:7px!important}" + Q.replace("body:", "body.t37a:") + " #tcbar.jbpill" + RB + "{gap:6px!important}";
  css += Q.replace("body:", "body.t37a:") + " #tcbar.jbpill .jbbtn{width:36px!important;height:36px!important}" + Q.replace("body:", "body.t37a:") + " #tcbar.jbpill" + RB + " > .jbbtn:nth-last-child(2){width:44px!important;height:44px!important}";
  css += Q.replace("body:", "body.t37a:") + " #tcbar.jbpill > .jbbtn[aria-expanded]{width:30px!important;height:30px!important}";
  css += Q.replace("body:", "body.t37b:") + " #tcbar.jbpill{gap:5px!important}" + Q.replace("body:", "body.t37b:") + " #tcbar.jbpill" + RB + "{gap:4px!important}";
  css += Q.replace("body:", "body.t37b:") + " #tcbar.jbpill .jbbtn{width:32px!important;height:32px!important}" + Q.replace("body:", "body.t37b:") + " #tcbar.jbpill" + RB + " > .jbbtn:nth-last-child(2){width:40px!important;height:40px!important}";
  css += Q.replace("body:", "body.t37b:") + " #tcbar.jbpill > .jbbtn[aria-expanded]{width:28px!important;height:28px!important}";
  css += Q.replace("body:", "body.t37b:") + " #tcbar.jbpill .jbbtn svg{transform:scale(.85)}";
  var L3 = Q.replace("body:", "body.t37c:") + " #tcbar.jbpill";
  css += L3 + "{gap:4px!important;padding-right:8px!important}" + L3 + RB + "{gap:3px!important}" + L3 + " .jbbtn{width:28px!important;height:28px!important}" + L3 + RB + " > .jbbtn:nth-last-child(2){width:34px!important;height:34px!important}";
  css += L3 + " > .jbbtn[aria-expanded]{width:26px!important;height:26px!important}" + L3 + " .jbbtn svg{transform:scale(.72)}" + L3 + " .jbheart{font-size:15px!important}";
  css += Q.replace("body:", "body.s37:") + ' [role="menu"][aria-label="Ch\u1ECDn ngu\u1ED3n nghe"]{left:var(--s37l)!important;top:var(--s37t)!important;bottom:auto!important}';
  var px = function(e, k) {
    var v = parseFloat(e.style && e.style[k] || "");
    return isNaN(v) ? e.offsetWidth : v;
  };
  var barLay = function() {
    [].slice.call(document.querySelectorAll("#tcbar.jbpill")).filter(function(e) {
      return e.offsetWidth && !e.closest("#tcmpv");
    }).slice(0, 1).forEach(function(bar) {
      var mid = bar.querySelector(':scope > div[style*="flex: 1"]');
      if (!mid || !bar.offsetWidth) return;
      var pre = mid.querySelector('[aria-label^="6 n\xFAt nh\u1EDB \u0111\xE0i"]'), src = mid.querySelector(".jbsrcb");
      var need = Math.max(src ? src.offsetWidth : 0, 96) + 6;
      var preW = [[24, 3], [21, 3], [19, 2], [16, 2]];
      var btns = [].slice.call(bar.querySelectorAll(".jbbtn, .jbsrc")).filter(function(b2) {
        return !mid.contains(b2) && b2.offsetWidth;
      });
      var rowEl = bar.querySelector(":scope" + RB), playB = rowEl ? rowEl.querySelector(":scope > .jbbtn:nth-last-child(2)") : null;
      var size = function(b2, L2) {
        var w = px(b2, "width");
        if (b2.classList.contains("jbsrc")) return w;
        if (b2.hasAttribute("aria-expanded") && b2.parentElement === bar) return [w, 30, 28, 26][L2];
        if (b2 === playB) return [w, 44, 40, 34][L2];
        return [w, 36, 32, 28][L2];
      };
      var inRow = rowEl ? [].slice.call(rowEl.children).filter(function(c) {
        return c.offsetWidth;
      }).length : 0;
      var outer = [].slice.call(bar.children).filter(function(c) {
        return c.offsetWidth && getComputedStyle(c).position !== "absolute";
      }).length;
      var gapsAt = function(L2) {
        var g = [10, 7, 5, 4][L2], gi = [8, 6, 4, 3][L2];
        return g * Math.max(0, outer - 1) + gi * Math.max(0, inRow - 1) + (L2 === 3 ? -4 : 0);
      };
      var cl = document.body.classList, cur = cl.contains("t37c") ? 3 : cl.contains("t37b") ? 2 : cl.contains("t37a") ? 1 : 0;
      var widthAt = function(L2) {
        var s = 0;
        btns.forEach(function(b2) {
          s += size(b2, L2);
        });
        return s + gapsAt(L2);
      };
      var midAt = function(L2) {
        return mid.clientWidth + widthAt(cur) - widthAt(L2);
      };
      var pick = -1, pw = 0;
      for (var L = 0; L < 4 && pick < 0; L++) for (var p = 0; p < preW.length; p++) {
        var n2 = pre ? Math.max(need, preW[p][0] * 6 + preW[p][1] * 5 + 6) : need;
        if (midAt(L) >= n2) {
          pick = L;
          pw = p;
          break;
        }
        if (!pre) break;
      }
      if (pick < 0) {
        pick = 3;
        pw = preW.length - 1;
      }
      window.__tc37d = "bar " + bar.offsetWidth + " mid " + mid.clientWidth + " need " + need + " level " + pick + " pre " + preW[pw][0] + " btns " + btns.length + " k " + (window.__stageScale || 1);
      var B = document.body;
      B.classList.toggle("t37a", pick === 1);
      B.classList.toggle("t37b", pick === 2);
      B.classList.toggle("t37c", pick === 3);
      B.style.setProperty("--p37w", preW[pw][0] + "px");
      B.style.setProperty("--p37g", preW[pw][1] + "px");
    });
    var m = document.querySelector('[role="menu"][aria-label="Ch\u1ECDn ngu\u1ED3n nghe"]'), b = document.querySelector("#tcbar .jbsrcb");
    if (m && b && m.offsetParent) {
      var k = window.__stageScale || 1, P = m.offsetParent.getBoundingClientRect(), r = b.getBoundingClientRect();
      var l = (r.left + r.width / 2 - P.left) / k - m.offsetWidth / 2, t = (r.top - P.top) / k - m.offsetHeight - 8;
      l = Math.max(8, Math.min(l, m.offsetParent.clientWidth - m.offsetWidth - 8));
      document.body.style.setProperty("--s37l", Math.round(l) + "px");
      document.body.style.setProperty("--s37t", Math.round(t) + "px");
      document.body.classList.add("s37");
    }
  };
  setInterval(function() {
    try {
      barLay();
    } catch (e) {
      window.__tc37d = "error " + e;
    }
  }, 350);
  window.tc37bar = barLay;
  ["4", "3", "2"].forEach(function(n) {
    css += Q + ' #tcmp .scrl[data-grid="' + n + '"]{display:grid!important;grid-template-columns:repeat(' + n + ",minmax(0,1fr));grid-auto-rows:min-content;align-content:start;gap:6px!important}";
  });
  var G = Q + ' #tcmp .scrl:not([data-grid="0"])';
  css += G + ' .mprow[data-flat="1"]{grid-column:1/-1}';
  css += G + ' .mprow[data-flat="0"]{min-height:52px;padding:6px 6px!important;gap:7px!important;border-radius:12px!important}';
  css += G + ' .mprow[data-flat="0"] .mptile{width:40px!important;height:40px!important;font-size:13px!important}';
  css += G + ' .mprow[data-cur="1"]{box-shadow:inset 0 0 0 2px #FBB040,0 0 10px rgba(251,176,64,.35)}';
  css += G + ' .mprow[data-flat="0"] > span:last-child{display:none}';
  css += Q + ' #tcmp .scrl[data-grid="2"] .mprow[data-flat="0"]{min-height:64px}';
  css += Q + ' #tcmp .scrl[data-grid="2"] .mprow[data-flat="0"] .mptile{width:48px!important;height:48px!important;font-size:15px!important}';
  css += G + " .mprow .btn{padding:0 6px!important}";
  css += "#tc37sugg{position:fixed;z-index:56;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 14px;border-radius:999px;background:rgba(10,30,60,.92);color:#fff;font:700 14px sans-serif;box-shadow:0 6px 14px rgba(0,0,0,.35);white-space:nowrap}";
  css += "#tc37sugg button{border:0;border-radius:999px;height:32px;padding:0 14px;font:800 14px sans-serif;cursor:pointer}";
  css += "#tc37sugg .go{background:#FBB040;color:#2A1A00}#tc37sugg .no{background:rgba(255,255,255,.14);color:#fff;padding:0 11px}";
  var REG = [
    [-37.81, 144.96, "Melbourne", "ABC Melbourne 774"],
    [-37.56, 143.85, "Ballarat", "ABC Ballarat"],
    [-36.76, 144.28, "Bendigo", "ABC Central Victoria"],
    [-36.72, 142.2, "Horsham", "ABC Wimmera"],
    [-38.38, 142.48, "Warrnambool", "ABC South West Victoria"],
    [-38.1, 147.07, "Gippsland", "ABC Gippsland"],
    [-36.38, 145.4, "Shepparton", "ABC Goulburn Murray"],
    [-36.31, 140.77, "Bordertown", "ABC South East SA"],
    [-37.83, 140.78, "Mount Gambier", "ABC South East SA"],
    [-35.12, 139.27, "Murray Bridge", "ABC Riverland"],
    [-34.93, 138.6, "Adelaide", "ABC Adelaide 891"]
  ];
  var km = function(a, b, c, d) {
    var x = (d - b) * Math.cos((a + c) / 2 * Math.PI / 180), y = c - a;
    return Math.sqrt(x * x + y * y) * 111.2;
  };
  var lastReg = null, suggEl = null, suggT = 0;
  var tcn37 = function(a, b) {
    try {
      if (window.TCN) window.TCN.call(a, b);
      else if (window.TCNative) window.TCNative.call(a, b);
    } catch (e) {
    }
  };
  var sugg = function(r) {
    if (suggEl) suggEl.remove();
    var bar = document.querySelector("#tcbar.jbpill") || document.querySelector("#tcdisc");
    if (!bar) return;
    var e = document.createElement("div");
    e.id = "tc37sugg";
    e.setAttribute("role", "status");
    var t = document.createElement("span");
    t.textContent = "\u{1F4FB} G\u1EA7n " + r[2] + ": " + r[3];
    var go = document.createElement("button");
    go.className = "go";
    go.textContent = "Nghe";
    go.setAttribute("aria-label", "Nghe " + r[3]);
    var no = document.createElement("button");
    no.className = "no";
    no.textContent = "\u2715";
    no.setAttribute("aria-label", "Kh\xF4ng, c\u1EA3m \u01A1n");
    go.onclick = function() {
      tcn37("mus", JSON.stringify({ cmd: "radioPlay", name: r[3] }));
      e.remove();
      suggEl = null;
    };
    no.onclick = function() {
      e.remove();
      suggEl = null;
    };
    e.appendChild(t);
    e.appendChild(go);
    e.appendChild(no);
    document.body.appendChild(e);
    suggEl = e;
    var b = bar.getBoundingClientRect(), w = e.offsetWidth, h = e.offsetHeight;
    e.style.left = Math.round(Math.max(8, Math.min(innerWidth - w - 8, b.left + b.width / 2 - w / 2))) + "px";
    e.style.top = Math.round(b.top - h - 10) + "px";
    clearTimeout(suggT);
    suggT = setTimeout(function() {
      if (suggEl === e) {
        e.remove();
        suggEl = null;
      }
    }, 25e3);
  };
  setInterval(function() {
    var u = ui();
    if (!u || !u.state) return;
    var LV = u.state.live || {}, C = u.state.set || {};
    if (LV.lat == null || C.radioSugg === false) return;
    var best = null, bd = 1e9;
    REG.forEach(function(r) {
      var d = km(LV.lat, LV.lon, r[0], r[1]);
      if (d < bd) {
        bd = d;
        best = r;
      }
    });
    if (!best || bd > 70) return;
    if (lastReg == null) {
      lastReg = best[2];
      return;
    }
    if (best[2] === lastReg) return;
    lastReg = best[2];
    var md = window.__tcMediaFake || LV.media || {};
    if (md.station === best[3]) return;
    sugg(best);
  }, 3e4);
  window.tc37suggTest = function(i) {
    sugg(REG[i == null ? 1 : i]);
  };
  var saverSent = null;
  setInterval(function() {
    var p = document.querySelector("#tcdevpill") || document.querySelector(".gobox"), b = document.body;
    if (p && b) {
      var bg = getComputedStyle(p).backgroundImage;
      if (bg && bg !== "none" && bg !== b.style.getPropertyValue("--bar37")) b.style.setProperty("--bar37", bg);
    }
    var u = ui();
    if (!u || !u.state || !u.state.set) return;
    var on = u.state.set.saver4g !== false;
    if (on !== saverSent) {
      saverSent = on;
      tcn37("mus", JSON.stringify({ cmd: "saver", on }));
    }
  }, 2e3);
  var REN = { "Cruise 1323": "Gold 1323", "smoothfm 91.5": "Smooth FM 91.5", "Nova 100": "Nova 100.3", "Triple M Melbourne": "Triple M 105.1", "Triple R 102.7": "RRR 102.7", "Triple M Adelaide": "Triple M Adelaide 104.7", "FIVEaa": "FIVEaa 1395" };
  var ren = function() {
    var u = ui();
    if (!u || !u.state || !u.state.set) {
      setTimeout(ren, 600);
      return;
    }
    try {
      if (localStorage.getItem("tc-m37")) return;
      var P = u.state.set.radioPre;
      if (Array.isArray(P) && P.some(function(r) {
        return r && REN[r.n];
      })) u.setS("radioPre", P.map(function(r) {
        return r && REN[r.n] ? Object.assign({}, r, { n: REN[r.n] }) : r;
      }));
      localStorage.setItem("tc-m37", "1");
    } catch (e) {
    }
  };
  setTimeout(ren, 800);
  var st = document.createElement("style");
  st.id = "tc-v37";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
