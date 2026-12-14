(function() {
  "use strict";
  var M = /[?&]pv=([a-z]+)/.exec(location.search);
  if (M) {
    window.__TCPV = M[1];
    try {
      Storage.prototype.setItem = function() {
      };
      Storage.prototype.removeItem = function() {
      };
      Storage.prototype.clear = function() {
      };
    } catch (e) {
    }
    try {
      HTMLMediaElement.prototype.play = function() {
        return Promise.resolve();
      };
    } catch (e) {
    }
    try {
      if (window.speechSynthesis) window.speechSynthesis.speak = function() {
      };
    } catch (e) {
    }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        var Q = function() {
          var c = new AC();
          try {
            c.suspend();
          } catch (e) {
          }
          c.resume = function() {
            return Promise.resolve();
          };
          return c;
        };
        window.AudioContext = Q;
        window.webkitAudioContext = Q;
      }
    } catch (e) {
    }
    var bootReal = null, fxOK = false;
    try {
      Object.defineProperty(window, "TCBoot", { configurable: true, get: function() {
        return bootReal && { play: function(o) {
          if (fxOK) return bootReal.play(o);
        } };
      }, set: function(v) {
        bootReal = v;
      } });
    } catch (e) {
    }
    document.documentElement.classList.add("tcpv");
    var st = document.createElement("style");
    st.textContent = "html.tcpv,html.tcpv *{cursor:default!important}html.tcpv body{pointer-events:none!important}html.tcpv [data-demo]{display:none!important}html.tcpv .toast,html.tcpv #tctoast{display:none!important}";
    (document.head || document.documentElement).appendChild(st);
    var last = null;
    var apply = function(d) {
      var u = window.__ui;
      if (!u) return false;
      if (d.fk) window.__tcPvFk = d.fk;
      var s = { boot: null, scr: "home", mpOpen: false, peek: 0, pv: null, dlg: null };
      if (d.set) s.set = d.set;
      if (window.__TCPV === "idle") {
        s.idleOn = true;
        s.idleAt = u.state.idleAt || Date.now();
        s.pvIdle = true;
      } else s.idleOn = false;
      u.setState(s);
      if (d.fx && bootReal) {
        var c0 = u.state.set || {}, k = c0.bootFx || "random";
        if (k !== "off") {
          fxOK = true;
          try {
            bootReal.play({ kind: k === "full" || k === "short" ? "random" : k, mapFly: false, lang: c0.lang === "en" ? "en" : "vi" });
          } catch (e) {
          }
          fxOK = false;
        }
      }
      if (d.live && window.tcLive) {
        var L = Object.assign({}, d.live, { fresh: true, fix: Date.now() });
        if (window.__TCPV === "speed") {
          L.speed = 58;
          L.gpsSpeed = 58;
          L.still = false;
          L.limit = { v: 60 };
        } else {
          L.speed = 0;
          L.gpsSpeed = 0;
        }
        try {
          window.tcLive(JSON.stringify(L));
        } catch (e) {
        }
      }
      if (d.lay && window.tcLayPreset) {
        window.tcLayPreset(d.lay, true);
        setTimeout(function() {
          var c = u.state.set || {};
          try {
            parent.postMessage({ tcpvLay: { layXY: c.layXY, mpXY: c.mpXY, mpDisc: c.mpDisc, tabsMini: c.tabsMini, hdrGo: c.hdrGo, layPreset: d.lay } }, location.origin);
          } catch (e) {
          }
        }, 900);
      }
      return true;
    };
    window.addEventListener("message", function(e) {
      if (e.origin !== location.origin || !e.data || !e.data.tcpv) return;
      last = e.data;
      apply(last);
    });
    if (window.__TCPV === "nav") setInterval(function() {
      var N = window.NAV;
      if (!N || !N.demoStart || !window.__ui) return;
      try {
        if (!(N.demoOn && N.demoOn())) N.demoStart();
      } catch (e) {
      }
    }, 4e3);
    var hello = setInterval(function() {
      if (window.__ui) {
        try {
          parent.postMessage({ tcpvReady: 1 }, location.origin);
        } catch (e) {
        }
        clearInterval(hello);
      }
    }, 150);
    return;
  }
  var box = null, frame = null, mode = "", sentJ = "", liveAt = 0, ready = false, pend = null;
  var post = function(o) {
    if (!frame || !ready) {
      pend = Object.assign(pend || {}, o);
      return;
    }
    try {
      frame.contentWindow.postMessage(Object.assign({ tcpv: 1 }, o), location.origin);
    } catch (e) {
    }
  };
  var kill = function() {
    if (box) {
      box.remove();
      box = null;
      frame = null;
      mode = "";
      sentJ = "";
      ready = false;
      pend = null;
    }
  };
  window.addEventListener("message", function(e) {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.tcpvReady) {
      ready = true;
      sentJ = "";
      liveAt = 0;
      tick();
      if (pend) {
        var p = pend;
        pend = null;
        post(p);
      }
    }
    if (e.data.tcpvLay) {
      var u = window.__ui;
      if (!u) return;
      var R = e.data.tcpvLay;
      Object.keys(R).forEach(function(k) {
        if (R[k] !== void 0) u.setS(k, R[k]);
      });
    }
  });
  window.tcPvSend = function(o) {
    if (!box) return false;
    post(o);
    return true;
  };
  window.tcPvOn = function() {
    return !!box;
  };
  var tick = function() {
    var slot = document.getElementById("tcpvslot"), u = window.__ui;
    if (!slot || !u || document.hidden) {
      kill();
      return;
    }
    var m = slot.getAttribute("data-mode") || "home";
    var stage = document.getElementById("stage") || document.body;
    if (!box || m !== mode) {
      kill();
      mode = m;
      box = document.createElement("div");
      box.id = "tcpvbox";
      box.style.cssText = "position:fixed;z-index:60;overflow:hidden;border-radius:14px;box-shadow:0 0 0 2px #FBB040,0 8px 24px rgba(0,0,0,.45);background:#0b1620;pointer-events:none";
      frame = document.createElement("iframe");
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.style.cssText = "border:0;position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none";
      frame.src = location.pathname + "?pv=" + m;
      box.appendChild(frame);
      document.body.appendChild(box);
    }
    var r = slot.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    box.style.left = r.left + "px";
    box.style.top = r.top + "px";
    box.style.width = r.width + "px";
    box.style.height = r.height + "px";
    var sc = r.width / vw;
    frame.style.width = vw + "px";
    frame.style.height = vh + "px";
    frame.style.transform = "scale(" + sc + ")";
    box.style.visibility = r.height > 20 && r.bottom > 0 && !u.state.dlg && !u.state.pv ? "visible" : "hidden";
    if (!ready) return;
    var set = u.state.set || {}, j = JSON.stringify(set);
    if (j !== sentJ) {
      sentJ = j;
      post({ set, fk: window.tcLayFk ? window.tcLayFk() : "" });
    }
    if (Date.now() - liveAt > 2500) {
      liveAt = Date.now();
      var LV = u.state.live || {};
      post({ set, live: { lat: LV.lat, lon: LV.lon, bearing: LV.bearing, place: LV.place, dex: LV.dex, acc: 6 } });
    }
  };
  setInterval(tick, 120);
})();
