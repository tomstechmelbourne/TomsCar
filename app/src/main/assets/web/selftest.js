(function() {
  let busy = 0, els = [], meta = null;
  const rd = (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  };
  const wr = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch (e) {
    }
  };
  window.__darkForced = rd("tc-dkf") === "1";
  window.__dkWhy = rd("tc-dkw") || "";
  const lum = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
  const rgb = (s) => {
    const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(s || "");
    return m ? [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]] : null;
  };
  function clean() {
    els.forEach((d) => {
      try {
        d.remove();
      } catch (e) {
      }
    });
    els = [];
  }
  function realBoxes() {
    const out = [], W = innerWidth, H = innerHeight;
    const cand = document.querySelectorAll('.setscr .pnl, .setscr .glb, .setscr [class*="srow"], [role="dialog"], [role="menu"], .menu, .dlg, .pnl.glb, .pnl, .glc, .exitdlg, .popm');
    for (const el of cand) {
      if (out.length >= 8) break;
      if (el.closest("[data-probe]")) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 60 || r.height < 28 || r.right < 0 || r.bottom < 0 || r.left > W || r.top > H) continue;
      const c = rgb(getComputedStyle(el).backgroundColor);
      if (!c || c[3] < 0.9 || lum(c) < 200) continue;
      const x = Math.max(1, Math.min(W - 2, r.left + 5)), y = Math.max(1, Math.min(H - 2, r.top + r.height / 2));
      const hit = document.elementFromPoint(x, y);
      if (!hit || !(el === hit || el.contains(hit))) continue;
      if (hit !== el && rgb(getComputedStyle(hit).backgroundColor) && rgb(getComputedStyle(hit).backgroundColor)[3] > 0.1 && hit.textContent) {
        const hc = rgb(getComputedStyle(hit).backgroundColor);
        if (lum(hc) < 200) continue;
      }
      out.push({ x, y, want: c.slice(0, 3), tag: (el.className || el.tagName || "").toString().slice(0, 30) });
    }
    return out;
  }
  function run(why) {
    if (busy && Date.now() - busy < 4e3) return;
    if (!window.TCNative || !document.body || document.hidden) return;
    if (window.__dkF && why !== "again") return;
    busy = Date.now();
    clean();
    const mk = (c, l, w, h, txt) => {
      const d = document.createElement("div");
      d.setAttribute("data-probe", "1");
      d.style.cssText = "position:fixed;left:" + l + "px;bottom:0;width:" + w + "px;height:" + h + "px;z-index:2147483647;pointer-events:none;background:" + c + ";border:1px solid #DDE3E8;border-radius:12px;font:600 13px sans-serif;color:#1A2630;padding:6px 10px;box-sizing:border-box";
      if (txt) d.textContent = txt;
      document.body.appendChild(d);
      els.push(d);
      return d;
    };
    const only = why === "open" || why === "settings" || why === "home" || why === "rt";
    const a = only ? null : mk("#FFFFFF", 0, 10, 10), b = only ? null : mk("#2C3339", 10, 10, 10), big = only ? null : mk("#FFFFFF", 20, 180, 44, "T\u1EF1 ki\u1EC3m tra m\xE0u");
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
      const boxes = realBoxes();
      if (only && !boxes.length) {
        busy = 0;
        return;
      }
      meta = { boxes, why: why || "", n0: only ? 0 : 3 };
      const syn = only ? [] : (() => {
        const r = a.getBoundingClientRect(), r2 = b.getBoundingClientRect(), r3 = big.getBoundingClientRect();
        return [[r.left + 5, r.top + 5], [r2.left + 5, r2.top + 5], [r3.left + 4, r3.top + r3.height / 2]];
      })();
      const pts = syn.concat(boxes.map((q) => [q.x, q.y]));
      try {
        window.TCNative.call("probe", JSON.stringify({ dpr: window.devicePixelRatio || 1, pts }));
      } catch (e) {
        clean();
        busy = 0;
      }
      setTimeout(() => {
        clean();
      }, 1200);
      setTimeout(() => {
        busy = 0;
      }, 3500);
    }, 150)));
  }
  window.tcProbe = function(j) {
    clean();
    busy = 0;
    let o = {};
    try {
      o = typeof j === "string" ? JSON.parse(j) : j;
    } catch (e) {
    }
    if (!o.ok || !o.px || !o.px[0]) {
      window.__probe = { ok: false, why: o.why || "pixel", at: Date.now() };
      return;
    }
    const M = meta || { boxes: [], n0: 3 }, n0 = M.n0 == null ? 3 : M.n0, prev = window.__probe || {};
    const w = n0 ? o.px[0] : prev.white || [255, 255, 255], g = n0 ? o.px[1] || [0, 0, 0] : prev.grey || [44, 51, 57], bigW = n0 ? o.px[2] || w : prev.big || w;
    const bad = M.boxes.map((q, i) => ({ q, got: o.px[n0 + i] })).filter((z) => z.got && lum(z.got) < 110);
    const sq = n0 > 0 && lum(w) < 150, bg = n0 > 0 && lum(bigW) < 150, real = bad.length > 0;
    const forced = sq || bg || real;
    window.__probe = { ok: true, white: w, grey: g, big: bigW, boxes: M.boxes.length, bad: bad.length, badTag: bad.length ? bad[0].q.tag : "", forced, at: Date.now(), test: o.test || 0 };
    try {
      console.log("[probe] " + JSON.stringify(window.__probe));
    } catch (e) {
    }
    const was = !!window.__darkForced, D = window.__diag || {};
    let now = was;
    if (forced) {
      now = true;
      window.__dkWhy = real ? "box" : bg ? "big" : "square";
    } else if (was && n0 > 0 && (window.__dkWhy === "square" || window.__dkWhy === "big" || D.night === false)) now = false;
    window.__darkForced = now;
    wr("tc-dkf", now ? "1" : "0");
    wr("tc-dkw", window.__dkWhy || "");
    const u = window.__ui;
    if (u && u.setState) u.setState({ dkf: Date.now() });
    if (now && !was && u && u.toast) u.toast("M\xE1y \u0111ang \xE9p m\xE0u t\u1ED1i l\xEAn app \u2014 Tom's Car t\u1EF1 \u0111\u1ED5i qua n\u1EC1n x\xE1m cho d\u1EC5 \u0111\u1ECDc");
  };
  window.tcSelfTest = run;
  window.tcRealBoxes = realBoxes;
  window.tcDiag = function(j) {
    try {
      window.__diag = typeof j === "string" ? JSON.parse(j) : j;
    } catch (e) {
    }
    const D = window.__diag || {};
    if (D.night === false && window.__darkForced && window.__dkWhy === "box") {
      window.__darkForced = false;
      wr("tc-dkf", "0");
    }
    const u = window.__ui;
    if (u && u.setState) u.setState({ dkf: Date.now() });
  };
  let lastReal = 0;
  window.tcProbeSoon = function(why) {
    if (window.__darkForced || Date.now() - lastReal < 2e4) return;
    lastReal = Date.now();
    setTimeout(() => run("open"), 700);
  };
  setTimeout(run, 4500);
  setTimeout(() => {
    try {
      window.TCNative && window.TCNative.call("diag", "");
    } catch (e) {
    }
  }, 5e3);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      setTimeout(run, 1500);
      setTimeout(() => {
        try {
          window.TCNative && window.TCNative.call("diag", "");
        } catch (e) {
        }
      }, 1200);
    }
  });
  setInterval(() => run("open"), 6e5);
})();
window.tcTour = function(arg) {
  const u = window.__ui;
  if (!u) return;
  const A = String(arg || "full");
  const S = [
    ["home", {}],
    ["go", { goOpen: true }],
    ["ws", { goOpen: false, wsOpen: true }],
    ["rt", { wsOpen: false, scr: "rt", rtFuelList: true }],
    ["rt-more", { rtMore: true }],
    ["search", { rtMore: false, scr: "search" }],
    ["settings", { scr: "settings", grp: "gd" }, ["setAdv", true]],
    ["set-gt", { grp: "gt" }],
    ["exit", { scr: "home", exitOpen: true }],
    ["mus-now", { exitOpen: false, mpOpen: true, src: "radio", mpTab: "near" }],
    ["mus-vnh", { mpTab: "vnh" }],
    ["mus-log", { mpTab: "plog" }],
    ["map-bright", { mpOpen: false, scr: "home" }, ["mapStyle", "bright"]],
    ["map-xl", {}, ["mapText", "xl"]],
    ["rd-sign", {}, ["roadPill", "sign"]],
    ["mp-card", {}, ["mpLook", "card"]],
    ["idle-3d", { idleOn: true, idleAt: Date.now() }, ["idle3d", "retro"]],
    ["end", { idleOn: false, scr: "home" }, ["mapStyle", "auto"]]
  ];
  const RESET = [["roadPill", "blue"], ["mpLook", "sam"], ["idleLayout", "3d"], ["idle3d", "modern"], ["mapText", "l"], ["mapStyle", "auto"], ["setAdv", false]];
  const list = A === "short" ? S.filter((s) => ["home", "go", "settings", "end"].indexOf(s[0]) >= 0) : S;
  try {
    u.setState({ boot: null });
  } catch (e) {
  }
  let i = 0;
  const step = () => {
    if (i >= list.length) return;
    const s = list[i];
    try {
      if (s[2]) u.setS(s[2][0], s[2][1]);
      u.setState(s[1]);
    } catch (e) {
    }
    if (s[0] === "end") RESET.forEach((r) => {
      try {
        u.setS(r[0], r[1]);
      } catch (e) {
      }
    });
    console.log("[tour] " + i + " " + s[0]);
    i++;
    setTimeout(step, 7e3);
  };
  setTimeout(step, 1500);
};
