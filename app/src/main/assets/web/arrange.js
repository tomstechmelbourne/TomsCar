(function() {
  const ITEMS = [
    ["ckp", ".samwx", "Gi\u1EDD & th\u1EDDi ti\u1EBFt"],
    ["rdp", "#tcdevpill", "Thanh \u0111\u01B0\u1EDDng"],
    ["gob", ".gobox", "\xD4 g\xF5 \u0111\u1ECBa ch\u1EC9"],
    // 0.9.28 (#319)
    // 0.9.23: clock + weather are one bar (keeps the old key so saved places stay)
    ["spp", "#tcspp", "B\u1EA3ng t\u1ED1c \u0111\u1ED9"],
    ["asb", "#tcasb", "N\xFAt tr\u1EE3 l\xFD"],
    // 0.9.22 (#245): the 4 tabs move one by one
    ["t0", ".tabrow > .tab-home", "H\xE0nh Tr\xECnh"],
    ["t1", ".tabrow > .tab-ws", "Workspace"],
    ["t2", ".tabrow > .tab-rt", "Road Trip"],
    ["t3", ".tabrow > .tab-search", "T\xECm Ch\u1ED7"],
    // 0.9.35 (#408): every other button and bar on the screen moves too, the power button included (the music bar already moves by holding it)
    ["bOff", '[aria-label="Tho\xE1t ch\u01B0\u01A1ng tr\xECnh"]', "N\xFAt t\u1EAFt"],
    ["bHide", '[aria-label^="\u1EA8n app xu\u1ED1ng"]', "N\xFAt \u1EA9n app"],
    ["bSet", '[aria-label^="C\xE0i \u0110\u1EB7t \u2014 b\u1EA5m gi\u1EEF"]', "N\xFAt c\xE0i \u0111\u1EB7t"],
    ["bLoc", '[aria-label="V\u1EC1 v\u1ECB tr\xED xe"]', "N\xFAt v\u1EC1 v\u1ECB tr\xED xe"],
    ["bAll", '[aria-label="Xem c\u1EA3 chuy\u1EBFn"]', "N\xFAt xem c\u1EA3 chuy\u1EBFn"],
    ["bLay", '[aria-label^="Ki\u1EC3u b\u1EA3n \u0111\u1ED3"]', "N\xFAt ki\u1EC3u b\u1EA3n \u0111\u1ED3"],
    ["bZi", '[aria-label="Ph\xF3ng to"]', "N\xFAt ph\xF3ng to"],
    ["bZo", '[aria-label="Thu nh\u1ECF"]', "N\xFAt thu nh\u1ECF"],
    ["chp", "#tcchiprow", "H\xE0ng t\xECm nhanh"],
    ["qnb", "#tcnavchips", "N\xFAt t\xECm nhanh (l\xFAc ch\u1EC9 \u0111\u01B0\u1EDDng)"],
    ["nvt", ".nvtop", "B\u1EA3ng qu\u1EB9o"],
    ["eta", ".etarnd", "N\xFAt gi\u1ECDng / loa"],
    ["etr", ".etarow", "Gi\u1EDD t\u1EDBi n\u01A1i"],
    ["tl1", ".tlengT", "\xD4 nhi\u1EC7t m\xE1y"],
    ["tl2", ".tlbatV", "\xD4 b\xECnh \u0111i\u1EC7n"]
  ];
  const SNAP = 8, M = 12;
  const ui = () => window.__ui;
  const sc = () => window.__stageScale || 1;
  const W = () => window.__stageW || 1280, H = () => window.__stageH || 720;
  const fk = () => {
    if (window.__tcPvFk) return window.__tcPvFk;
    const u = ui();
    const LV = u && u.state.live || {};
    if (LV.dex || !window.TCNative) return "d";
    const ar = innerWidth / Math.max(1, innerHeight);
    return ar >= 1.1 && ar < 1.45 ? "pf" : "p";
  };
  const offs = () => {
    const u = ui();
    const L = u && u.state.set.layXY || {};
    const o = Object.assign({}, L[fk()] || {});
    if (o.tabs) {
      ["t0", "t1", "t2", "t3"].forEach((k) => {
        if (!o[k]) o[k] = { x: o.tabs.x, y: o.tabs.y };
      });
      delete o.tabs;
    }
    return o;
  };
  const el = (id) => {
    const it = ITEMS.find((x) => x[0] === id);
    return it ? document.querySelector(it[1]) : null;
  };
  let live = null, drag = null, sel = null, guides = null, bar = null;
  const rectOf = (e, o) => {
    const id0 = ITEMS.find(([k0, sel2]) => e.matches && e.matches(sel2)), r = e.getBoundingClientRect(), k = sc(), cur = id0 && CUR[id0[0]] || { x: 0, y: 0 };
    const x = r.left / k - cur.x + (o ? o.x : cur.x), y = r.top / k - cur.y + (o ? o.y : cur.y);
    return { x, y, w: r.width / k, h: r.height / k };
  };
  const hit = (a, b, pad) => a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad;
  const SH = (() => {
    let st = document.getElementById("tclay");
    if (!st) {
      st = document.createElement("style");
      st.id = "tclay";
      document.head.appendChild(st);
    }
    return st;
  })();
  const CUR = {};
  const writeSheet = () => {
    let css = "";
    ITEMS.forEach(([id, sel2]) => {
      const o = CUR[id];
      if (o && (o.x || o.y)) css += sel2 + "{translate:" + Math.round(o.x) + "px " + Math.round(o.y) + "px!important}";
    });
    if (SH.textContent !== css) SH.textContent = css;
  };
  const setOff = (e, o, id) => {
    var _a;
    id = id || e && e.getAttribute && e.getAttribute("data-arr") || ((_a = ITEMS.find(([k, sel2]) => e && e.matches && e.matches(sel2))) == null ? void 0 : _a[0]);
    if (!id) return;
    CUR[id] = o && (o.x || o.y) ? { x: o.x, y: o.y } : null;
    writeSheet();
  };
  const isTab = (id) => /^t[0-3]$/.test(id);
  const apply = () => {
    const O = live || offs();
    let ch = false;
    const mini = !live && document.body.classList.contains("tabs-mini");
    ITEMS.forEach(([id]) => {
      if (drag && drag.id === id) return;
      const o = O[id], c = CUR[id];
      let want = o && (o.x || o.y) ? o : null;
      if (want && want.ax != null && (mini && isTab(id) || id === "rdp")) {
        const e = el(id);
        if (e) {
          const r = e.getBoundingClientRect(), k = sc(), cc = c || { x: 0, y: 0 };
          const bx = r.left / k - cc.x, by = r.top / k - cc.y;
          want = { x: Math.round(want.ax - bx), y: Math.round(want.ay - by) };
        }
      }
      if ((want ? want.x + "," + want.y : "") !== (c ? c.x + "," + c.y : "")) {
        CUR[id] = want ? { x: want.x, y: want.y } : null;
        ch = true;
      }
    });
    if (ch) writeSheet();
    if (live) grips();
    dodgeBanner();
    follow();
  };
  const follow = () => {
    const g = document.querySelector(".gobox");
    const moved = !!CUR.gob;
    document.querySelectorAll(".gofollow").forEach((e) => {
      if (!g || !moved) {
        if (e.style.translate) e.style.translate = "";
        return;
      }
      const k = sc(), gr = g.getBoundingClientRect(), er = e.getBoundingClientRect();
      const t = (e.style.translate || "0px 0px").split(" ").map((v2) => parseFloat(v2) || 0);
      const nx = er.left / k - t[0], ny = er.top / k - (t[1] || 0);
      const low = gr.bottom / k > H() * 0.55;
      const wantX = Math.max(M, Math.min(W() - er.width / k - M, gr.left / k)), wantY = low ? gr.top / k - er.height / k - 6 : gr.bottom / k + 6;
      const v = Math.round(wantX - nx) + "px " + Math.round(wantY - ny) + "px";
      if (e.style.translate !== v) e.style.translate = v;
    });
  };
  const dodgeBanner = () => {
    const b = document.querySelector(".nvb");
    if (!b) return;
    b.style.marginTop = "";
    const br = rectOf(b, { x: 0, y: 0 });
    let push = 0;
    const O = live || offs();
    ITEMS.forEach(([id]) => {
      if (!O[id]) return;
      const e = el(id);
      if (!e) return;
      const r = rectOf(e);
      if (hit(r, br, 4)) push = Math.max(push, r.y + r.h + 8 - br.y);
    });
    if (push > 0) b.style.marginTop = Math.round(push) + "px";
  };
  const others = (id) => ITEMS.filter(([k]) => k !== id).map(([k]) => {
    const e = el(k);
    return e ? Object.assign(rectOf(e), { id: k }) : null;
  }).filter(Boolean);
  const showGuides = (lines, eq) => {
    if (!guides) return;
    guides.innerHTML = lines.map((g) => g.v ? '<i style="position:absolute;left:' + g.p + 'px;top:0;bottom:0;width:0;border-left:1.5px dashed #FBB040"></i>' : '<i style="position:absolute;top:' + g.p + 'px;left:0;right:0;height:0;border-top:1.5px dashed #FBB040"></i>').join("") + (eq || []).map((q) => '<b style="position:absolute;left:' + q.x + "px;top:" + q.y + 'px;transform:translate(-50%,-50%);font:800 13px sans-serif;color:#2A1A00;background:#FBB040;border-radius:8px;padding:1px 6px">\u2194</b>').join("");
  };
  const snapTo = (id, r, free) => {
    if (free) return { dx: 0, dy: 0, lines: [], eq: [] };
    const xs = [M + 8, W() / 2, W() - M - 8], ys = [M + 2, H() / 2, H() - M - 8];
    const O = others(id);
    O.forEach((q) => {
      xs.push(q.x, q.x + q.w / 2, q.x + q.w);
      ys.push(q.y, q.y + q.h / 2, q.y + q.h);
    });
    let bx = null, by = null;
    [[r.x, 0], [r.x + r.w / 2, r.w / 2], [r.x + r.w, r.w]].forEach(([v, k]) => xs.forEach((t) => {
      const d = t - v;
      if (Math.abs(d) <= SNAP && (!bx || Math.abs(d) < Math.abs(bx.d))) bx = { d, p: t };
    }));
    [[r.y, 0], [r.y + r.h / 2, r.h / 2], [r.y + r.h, r.h]].forEach(([v, k]) => ys.forEach((t) => {
      const d = t - v;
      if (Math.abs(d) <= SNAP && (!by || Math.abs(d) < Math.abs(by.d))) by = { d, p: t };
    }));
    const lines = [];
    if (bx) lines.push({ v: 1, p: bx.p });
    if (by) lines.push({ v: 0, p: by.p });
    const eq = [];
    const rr = { x: r.x + (bx ? bx.d : 0), y: r.y + (by ? by.d : 0), w: r.w, h: r.h };
    const row = O.filter((q) => q.y < rr.y + rr.h && rr.y < q.y + q.h).sort((a, b) => a.x - b.x);
    const left = row.filter((q) => q.x + q.w <= rr.x + 1);
    if (left.length >= 2) {
      const a = left[left.length - 2], b = left[left.length - 1];
      const g1 = b.x - (a.x + a.w), g2 = rr.x - (b.x + b.w);
      if (Math.abs(g1 - g2) <= 4) eq.push({ x: a.x + a.w + g1 / 2, y: b.y + b.h / 2 }, { x: b.x + b.w + g2 / 2, y: b.y + b.h / 2 });
    }
    return { dx: bx ? bx.d : 0, dy: by ? by.d : 0, lines, eq };
  };
  const okAtAll = (id, r, skip) => r.x >= 4 && r.y >= 4 && r.x + r.w <= W() - 4 && r.y + r.h <= H() - 4 && !others(id).some((q) => skip.indexOf(q.id) < 0 && hit(r, q, 2));
  const okAt = (id, r) => r.x >= 4 && r.y >= 4 && r.x + r.w <= W() - 4 && r.y + r.h <= H() - 4 && !others(id).some((q) => hit(r, q, 2));
  const onDown = (ev) => {
    if (!live) return;
    if (!ev.target || !ev.target.closest || ev.target.closest(".arrbar")) return;
    let t = null, id = null;
    for (const [k, sel2] of ITEMS) {
      const h = ev.target.closest(sel2);
      if (h) {
        t = h;
        id = k;
        break;
      }
    }
    if (!t) return;
    ev.preventDefault();
    ev.stopPropagation();
    sel = id;
    mark();
    const o = live[id] || { x: 0, y: 0 };
    drag = { id, e: t, x0: ev.clientX, y0: ev.clientY, o0: { x: o.x, y: o.y }, pid: ev.pointerId };
    try {
      t.setPointerCapture(ev.pointerId);
    } catch (e) {
    }
    document.body.setAttribute("data-arrlift", id);
  };
  const onMove = (ev) => {
    if (!drag || ev.pointerId !== drag.pid) return;
    ev.preventDefault();
    const k = sc();
    let o = { x: drag.o0.x + (ev.clientX - drag.x0) / k, y: drag.o0.y + (ev.clientY - drag.y0) / k };
    let r = rectOf(drag.e, o);
    const sn = snapTo(drag.id, r, ev.shiftKey);
    o = { x: o.x + sn.dx, y: o.y + sn.dy };
    r = rectOf(drag.e, o);
    if (r.x < 4) o.x += 4 - r.x;
    if (r.y < 4) o.y += 4 - r.y;
    if (r.x + r.w > W() - 4) o.x -= r.x + r.w - W() + 4;
    if (r.y + r.h > H() - 4) o.y -= r.y + r.h - H() + 4;
    drag.o = o;
    setOff(drag.e, o, drag.id);
    document.body.classList.toggle("arr-bad", !okAt(drag.id, rectOf(drag.e, o)));
    showGuides(sn.lines, sn.eq);
    grips();
  };
  const onUp = (ev) => {
    if (!drag || ev && ev.pointerId !== drag.pid) return;
    const d = drag;
    drag = null;
    document.body.removeAttribute("data-arrlift");
    document.body.classList.remove("arr-bad");
    showGuides([]);
    const o = d.o || d.o0;
    if (okAt(d.id, rectOf(d.e, o))) live[d.id] = { x: Math.round(o.x), y: Math.round(o.y) };
    else {
      setOff(d.e, live[d.id] || null, d.id);
      toast("Ch\u1ED7 \u0111\xF3 \u0111\u1EE5ng thanh kh\xE1c \u2014 \u0111\u1EB7t l\u1EA1i ch\u1ED7 c\u0169");
    }
    apply();
  };
  const onKey = (ev) => {
    if (!live) return;
    if (ev.key === "Escape") {
      done();
      return;
    }
    if (!sel) return;
    const st = ev.shiftKey ? 10 : 1, mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[ev.key];
    if (!mv) return;
    ev.preventDefault();
    const e = el(sel);
    if (!e) return;
    const o0 = live[sel] || { x: 0, y: 0 }, o = { x: o0.x + mv[0], y: o0.y + mv[1] };
    if (okAt(sel, rectOf(e, o))) {
      live[sel] = o;
      setOff(e, o, sel);
      grips();
    }
  };
  const toast = (t) => {
    const u = ui();
    if (u && u.toast) u.toast(t);
  };
  const mark = () => {
    document.body.setAttribute("data-arrsel", sel || "");
    grips();
  };
  const alignTop = () => {
    const a = el("ckp"), b = el("rdp");
    if (!a || !b) return;
    const ra = rectOf(a), rb = rectOf(b);
    live.rdp = { x: (live.rdp || { x: 0 }).x, y: (live.rdp || { y: 0 }).y + (ra.y + (ra.h - rb.h) / 2 - rb.y) };
    if (!okAt("rdp", rectOf(b, live.rdp))) live.rdp = { x: 0, y: 0 };
    apply();
    toast("\u0110\xE3 canh thanh \u0111\u01B0\u1EDDng c\xF9ng h\xE0ng thanh gi\u1EDD");
  };
  const gather = () => {
    const t0 = live.t0 || { x: 0, y: 0 };
    ["t1", "t2", "t3"].forEach((k) => {
      live[k] = { x: t0.x, y: t0.y };
    });
    const bad = ["t0", "t1", "t2", "t3"].some((k) => {
      const e = el(k);
      return e && !okAtAll(k, rectOf(e, live[k]), ["t0", "t1", "t2", "t3"]);
    });
    if (bad) ["t0", "t1", "t2", "t3"].forEach((k) => {
      live[k] = { x: 0, y: 0 };
    });
    apply();
    toast(bad ? "Ch\u1ED7 \u0111\xF3 ch\u1EADt \u2014 \u0111\u01B0a 4 tab v\u1EC1 ch\u1ED7 c\u0169" : "\u0110\xE3 gom 4 tab l\u1EA1i m\u1ED9t h\xE0ng");
  };
  const reset = () => {
    live = {};
    ITEMS.forEach(([id]) => {
      CUR[id] = null;
    });
    writeSheet();
    apply();
    toast("\u0110\xE3 \u0111\u01B0a v\u1EC1 ch\u1ED7 c\u0169");
  };
  const done = () => {
    const u = ui();
    if (!u || !live) return;
    ["t0", "t1", "t2", "t3", "rdp"].forEach((k) => {
      const o = live[k], e = el(k);
      if (o && (o.x || o.y) && e) {
        const r = rectOf(e, o);
        o.ax = Math.round(r.x);
        o.ay = Math.round(r.y);
      }
    });
    const all = Object.assign({}, u.state.set.layXY || {});
    all[fk()] = live;
    live = null;
    drag = null;
    sel = null;
    document.body.classList.remove("arranging");
    document.body.removeAttribute("data-arrsel");
    if (gripBox) {
      gripBox.remove();
      gripBox = null;
    }
    if (guides) {
      guides.remove();
      guides = null;
    }
    if (bar) {
      bar.remove();
      bar = null;
    }
    u.setS("layXY", all);
    toast("\u0110\xE3 kho\xE1 ch\u1ED7 c\xE1c thanh");
  };
  const PRESETS = [
    ["mauA", "M\u1EABu A (\xF4 \u0111\u1ECBa ch\u1EC9 h\xE0ng tr\xEAn)"],
    ["samsung", "Samsung"],
    ["wheel", "G\u1EA7n tay l\xE1i"],
    ["wide", "B\u1EA3n \u0111\u1ED3 r\u1ED9ng"],
    ["colL", "C\u1ED9t b\xEAn tr\xE1i"],
    ["music", "Nh\u1EA1c l\xE0 ch\xEDnh"],
    ["mini", "T\u1ED1i gi\u1EA3n"],
    ["colR", "C\u1ED9t b\xEAn ph\u1EA3i"],
    ["nav", "Ch\u1EC9 \u0111\u01B0\u1EDDng"],
    ["dock", "H\xE0ng d\u01B0\u1EDBi"],
    ["split", "Chia \u0111\xF4i"],
    ["sym", "\u0110\u1ED1i x\u1EE9ng"],
    ["auto", "T\u1EF1 \u0111\u1ED5i theo l\xFAc"]
  ];
  const TABS = ["t0", "t1", "t2", "t3"];
  const sizeOf = (id) => {
    const e = el(id);
    if (!e) return { w: 0, h: 0 };
    const r = rectOf(e);
    return { w: r.w, h: r.h };
  };
  const plan = (name) => {
    const w = W(), h = H(), S0 = {};
    ITEMS.forEach(([id]) => {
      S0[id] = sizeOf(id);
    });
    const tabRow = (x, y, right) => {
      const out = {};
      let cx = x;
      const ws = TABS.map((t) => S0[t].w || 110), tot = ws.reduce((a, b) => a + b, 0) + 8 * 3;
      if (right) cx = x - tot;
      TABS.forEach((t, i) => {
        out[t] = [cx, y];
        cx += ws[i] + 8;
      });
      return out;
    };
    const bw = 660, bh = 80, P = { pos: {}, mp: null, disc: false, mini: false };
    const sp = S0.spp.w ? S0.spp : { w: 110, h: 110 }, as = S0.asb.w ? S0.asb : { w: 66, h: 66 }, rd = S0.rdp.w ? name === "mauA" ? S0.rdp : { w: Math.min(420, S0.rdp.w), h: S0.rdp.h } : { w: 190, h: 58 }, ck = name === "mauA" ? S0.ckp.w ? S0.ckp : { w: 340, h: 72 } : { w: Math.max(420, S0.ckp.w && S0.ckp.h <= 60 ? S0.ckp.w : 420), h: 58 }, ckB = (() => {
      const e = el("ckp");
      if (!e || name !== "mauA") return 14 + ck.h;
      const r = rectOf(e);
      return Math.max(14 + ck.h, Math.round(r.y + r.h));
    })() + 6;
    switch (name) {
      case "mauA":
        break;
      case "samsung":
        break;
      case "wheel":
        P.pos = Object.assign(tabRow(w - 90, 190, true), { asb: [w - 20 - sp.w - 16 - as.w, h - 20 - bh - 20 - as.h] });
        break;
      case "wide":
        P.pos = Object.assign(tabRow(20 + as.w + 16, h - 20 - 44), { rdp: [20 + ck.w + 10, 14 + (ck.h - rd.h) / 2] });
        break;
      case "colL":
        P.pos = Object.assign(tabRow(20, ckB + 10 + rd.h + 10), { rdp: [20, ckB + 10], spp: [20, h - 20 - bh - 16 - sp.h], asb: [20 + sp.w + 16, h - 20 - bh - 16 - as.h] });
        P.mp = [20, h - 20 - bh];
        break;
      case "music":
        P.pos = tabRow(w - 90, 190, true);
        P.mp = [Math.round((w - bw) / 2), h - 20 - bh];
        break;
      case "mini":
        P.mini = true;
        P.disc = true;
        break;
      case "colR":
        P.pos = Object.assign(tabRow(w - 90, 190, true), { ckp: [w - 20 - 54 - 10 - 54 - 12 - ck.w, 14], rdp: [w - 20 - 54 - 10 - 54 - 12 - ck.w - 10 - rd.w, 14 + (ck.h - rd.h) / 2], asb: [w - 20 - sp.w - 16 - as.w, h - 20 - bh - 20 - as.h] });
        break;
      case "nav":
        P.mini = true;
        P.disc = true;
        break;
      case "dock":
        P.pos = tabRow(20 + as.w + 16, h - 20 - 44);
        break;
      case "split":
        P.pos = tabRow(w - 90, 190, true);
        P.mp = [Math.round(w / 2) + 20, Math.round(h / 2) - 20];
        break;
      case "sym":
        P.pos = { ckp: [Math.round((w - ck.w) / 2), 14], rdp: [Math.round((w - rd.w) / 2), ckB + 8] };
        P.mp = [Math.round((w - bw) / 2), h - 20 - bh];
        break;
    }
    return P;
  };
  let undoSnap = null;
  const snap = () => {
    const u = ui(), C = u && u.state.set || {};
    return { hdrGo: C.hdrGo !== false, lay: JSON.parse(JSON.stringify((C.layXY || {})[fk()] || {})), mp: (C.mpXY || {})[fk()] || null, disc: !!C.mpDisc, mini: !!C.tabsMini, preset: C.layPreset || "samsung" };
  };
  const restore = (sn) => {
    const u = ui();
    if (!u || !sn) return;
    const L = Object.assign({}, u.state.set.layXY || {});
    L[fk()] = sn.lay;
    u.setS("layXY", L);
    const M2 = Object.assign({}, u.state.set.mpXY || {});
    if (sn.mp) M2[fk()] = sn.mp;
    else delete M2[fk()];
    u.setS("mpXY", M2);
    u.setS("mpDisc", !!sn.disc);
    u.setS("tabsMini", !!sn.mini);
    u.setS("layPreset", sn.preset);
    if (sn.hdrGo != null) u.setS("hdrGo", !!sn.hdrGo);
    if (live) {
      live = JSON.parse(JSON.stringify(sn.lay));
      ITEMS.forEach(([id]) => {
        CUR[id] = null;
      });
      writeSheet();
      setTimeout(apply, 60);
    }
  };
  const applyPreset = (name, quiet) => {
    const u = ui();
    if (!u) return;
    if (!quiet) undoSnap = snap();
    if (name === "auto") {
      u.setS("layPreset", "auto");
      if (!quiet) toast("T\u1EF1 \u0111\u1ED5i theo l\xFAc: \u0111\u1EADu xe, \u0111ang ch\u1EA1y, ch\u1EC9 \u0111\u01B0\u1EDDng \u2014 ch\u1ECDn m\u1EABu cho t\u1EEBng l\xFAc trong C\xE0i \u0110\u1EB7t \u203A Giao Di\u1EC7n");
      return;
    }
    window.__layApplied = name;
    ITEMS.forEach(([id]) => {
      CUR[id] = null;
    });
    writeSheet();
    const mini0 = ["mini", "nav"].indexOf(name) >= 0;
    u.setS("tabsMini", mini0);
    u.setS("mpDisc", mini0);
    setTimeout(() => requestAnimationFrame(() => {
      const P = plan(name), lay = {};
      Object.keys(P.pos).forEach((id) => {
        const e = el(id);
        if (!e) return;
        const b = rectOf(e, { x: 0, y: 0 }), t = P.pos[id];
        const o = { x: Math.round(t[0] - b.x), y: Math.round(t[1] - b.y) };
        if (o.x || o.y) {
          lay[id] = o;
          if (isTab(id) || id === "rdp") {
            o.ax = Math.round(t[0]);
            o.ay = Math.round(t[1]);
          }
        }
      });
      const L = Object.assign({}, u.state.set.layXY || {});
      L[fk()] = lay;
      u.setS("layXY", L);
      const M2 = Object.assign({}, u.state.set.mpXY || {});
      if (P.mp) M2[fk()] = { x: P.mp[0], y: P.mp[1] };
      else delete M2[fk()];
      u.setS("mpXY", M2);
      u.setS("mpDisc", !!P.disc);
      u.setS("tabsMini", !!P.mini);
      u.setS("hdrGo", name === "mauA");
      if (!quiet) u.setS("layPreset", name);
      if (live) {
        live = JSON.parse(JSON.stringify(lay));
      }
      setTimeout(apply, 60);
      if (!quiet) toast("B\u1ED1 c\u1EE5c: " + (PRESETS.find((x) => x[0] === name) || [0, name])[1] + " \xB7 b\u1EA5m Ho\xE0n t\xE1c \u0111\u1EC3 quay l\u1EA1i");
    }), 120);
  };
  const saveSlot = (i) => {
    const u = ui();
    if (!u) return;
    const sn = snap();
    if (live) sn.lay = JSON.parse(JSON.stringify(live));
    const all = Object.assign({}, u.state.set.laySlots || {}), arr = (all[fk()] || [null, null, null]).slice();
    arr[i] = sn;
    all[fk()] = arr;
    u.setS("laySlots", all);
    toast("\u0110\xE3 l\u01B0u v\xF4 B\u1ED1 c\u1EE5c c\u1EE7a Tom " + (i + 1));
  };
  const loadSlot = (i) => {
    const u = ui();
    if (!u) return;
    const arr = (u.state.set.laySlots || {})[fk()] || [];
    if (!arr[i]) {
      toast("\xD4 " + (i + 1) + " c\xF2n tr\u1ED1ng \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 l\u01B0u b\u1ED1 c\u1EE5c \u0111ang c\xF3");
      return;
    }
    undoSnap = snap();
    restore(arr[i]);
    toast("\u0110\xE3 m\u1EDF B\u1ED1 c\u1EE5c c\u1EE7a Tom " + (i + 1));
  };
  window.tcLayPreset = (name, quiet) => applyPreset(name, quiet);
  window.tcLayUndo = () => {
    if (!undoSnap) {
      toast("Ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 ho\xE0n t\xE1c");
      return;
    }
    const s0 = undoSnap;
    undoSnap = snap();
    restore(s0);
    toast("\u0110\xE3 quay l\u1EA1i b\u1ED1 c\u1EE5c tr\u01B0\u1EDBc");
  };
  window.tcLaySlot = (i, save) => save ? saveSlot(i) : loadSlot(i);
  window.tcLayPresets = PRESETS;
  window.tcLayFk = fk;
  let gripBox = null;
  const grips = () => {
    if (!live) return;
    const root = document.getElementById("stage") || document.body;
    if (!gripBox) {
      gripBox = document.createElement("div");
      gripBox.className = "arrgrips";
      root.appendChild(gripBox);
    }
    let h = "";
    ITEMS.forEach(([id]) => {
      const e = el(id);
      if (!e) return;
      const r = rectOf(e);
      h += '<i class="' + (id === sel ? "on" : "") + '" style="left:' + Math.round(r.x - 11) + "px;top:" + Math.round(r.y - 11) + 'px">\u22EE\u22EE</i>';
    });
    if (gripBox.innerHTML !== h) gripBox.innerHTML = h;
  };
  const tag = () => {
  };
  window.tcArrange = () => {
    if (live) return;
    live = offs();
    const root = document.getElementById("stage") || document.body;
    document.body.classList.add("arranging");
    tag();
    guides = document.createElement("div");
    guides.className = "arrguides";
    root.appendChild(guides);
    bar = document.createElement("div");
    bar.className = "arrbar pnl glb";
    bar.innerHTML = '<span>K\xE9o thanh t\u1EDBi ch\u1ED7 m\u1EDBi \xB7 Shift: th\u1EA3 t\u1EF1 do \xB7 m\u0169i t\xEAn: nh\xEDch</span><button data-a="presets" class="btn">M\u1EABu b\u1ED1 c\u1EE5c \u25BE</button><button data-a="undo" class="btn">Ho\xE0n t\xE1c</button><button data-a="align" class="btn">Canh \u0111\u1EC1u thanh tr\xEAn</button><button data-a="gom" class="btn">Gom 4 tab l\u1EA1i</button><button data-a="reset" class="btn">V\u1EC1 ch\u1ED7 c\u0169</button><button data-a="done" class="btn btn-o">Xong</button>';
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const a = b.getAttribute("data-a");
      if (a === "presets") {
        togglePresetBox();
        return;
      }
      if (a === "undo") {
        window.tcLayUndo();
        return;
      }
      if (a && a.indexOf("p:") === 0) {
        applyPreset(a.slice(2));
        return;
      }
      if (a && a.indexOf("s:") === 0) {
        loadSlot(+a.slice(2));
        return;
      }
      if (a && a.indexOf("w:") === 0) {
        saveSlot(+a.slice(2));
        return;
      }
      if (a === "align") alignTop();
      else if (a === "gom") gather();
      else if (a === "reset") reset();
      else done();
    });
    const togglePresetBox = () => {
      let pb = bar.querySelector(".arrpresets");
      if (pb) {
        pb.remove();
        return;
      }
      pb = document.createElement("div");
      pb.className = "arrpresets";
      const u = ui(), cur = u && u.state.set.layPreset || "samsung", sl = (u && u.state.set.laySlots || {})[fk()] || [];
      pb.innerHTML = PRESETS.map(([k, l]) => '<button data-a="p:' + k + '" class="btn' + (k === cur ? " btn-o" : "") + '">' + l + "</button>").join("") + '<div class="arrslots">B\u1ED1 c\u1EE5c c\u1EE7a Tom: ' + [0, 1, 2].map((i) => '<button data-a="s:' + i + '" class="btn">' + (sl[i] ? "\xD4 " + (i + 1) : "\xD4 " + (i + 1) + " \xB7 tr\u1ED1ng") + '</button><button data-a="w:' + i + '" class="btn" title="L\u01B0u b\u1ED1 c\u1EE5c \u0111ang c\xF3 v\xF4 \xF4 ' + (i + 1) + '">\u{1F4BE}</button>').join("") + "</div>";
      bar.appendChild(pb);
    };
    root.appendChild(bar);
    apply();
  };
  const migrate24 = () => {
    const u = ui();
    if (!u || !u.state || !u.state.set) {
      setTimeout(migrate24, 400);
      return;
    }
    const C = u.state.set, k = fk(), done2 = Object.assign({}, C.migr24 || {});
    if (done2[k]) return;
    const had = Object.keys((C.layXY || {})[k] || {}).length || (C.mpXY || {})[k] || C.tabsMini || C.mpDisc || (C.layPreset || "samsung") !== "samsung" && C.layPreset !== "mauA";
    if (had) {
      const sn = snap();
      sn.hdrGo = false;
      const all = Object.assign({}, C.laySlots || {}), arr = (all[k] || [null, null, null]).slice();
      let i = arr.findIndex((x) => !x);
      if (i < 0) i = 0;
      arr[i] = sn;
      all[k] = arr;
      u.setS("laySlots", all);
      done2.slot = i;
    }
    const L = Object.assign({}, C.layXY || {});
    delete L[k];
    u.setS("layXY", L);
    const M2 = Object.assign({}, C.mpXY || {});
    delete M2[k];
    u.setS("mpXY", M2);
    u.setS("tabsMini", false);
    u.setS("mpDisc", false);
    u.setS("layPreset", "mauA");
    u.setS("hdrGo", true);
    done2[k] = 1;
    u.setS("migr24", done2);
    if (had) setTimeout(() => toast("M\xE0n h\xECnh ch\xEDnh \u0111\u1ED5i qua M\u1EABu A \xB7 c\xE1ch s\u1EAFp x\u1EBFp c\u0169 c\u1EE7a Tom n\u1EB1m \u1EDF B\u1ED1 c\u1EE5c c\u1EE7a Tom " + ((done2.slot || 0) + 1)), 2500);
  };
  setTimeout(migrate24, 1500);
  window.tcMigr24 = migrate24;
  const migrate27 = () => {
    const u = ui();
    if (!u || !u.state || !u.state.set) {
      setTimeout(migrate27, 400);
      return;
    }
    const C = u.state.set, k = fk(), done2 = Object.assign({}, C.migr27 || {});
    if (done2[k] || !(C.migr24 || {})[k]) {
      if (!done2[k]) setTimeout(migrate27, 800);
      return;
    }
    const had = Object.keys((C.layXY || {})[k] || {}).length || (C.mpXY || {})[k] || C.tabsMini || C.mpDisc || C.layPreset && C.layPreset !== "mauA";
    if (had) {
      const sn = snap();
      const all = Object.assign({}, C.laySlots || {}), arr = (all[k] || [null, null, null]).slice();
      let i = arr.findIndex((x) => !x);
      if (i < 0) i = 2;
      arr[i] = sn;
      all[k] = arr;
      u.setS("laySlots", all);
      done2.slot = i;
    }
    const L = Object.assign({}, C.layXY || {});
    delete L[k];
    u.setS("layXY", L);
    const M2 = Object.assign({}, C.mpXY || {});
    delete M2[k];
    u.setS("mpXY", M2);
    u.setS("tabsMini", false);
    u.setS("mpDisc", false);
    u.setS("layPreset", "mauA");
    u.setS("hdrGo", true);
    done2[k] = 1;
    u.setS("migr27", done2);
    if (had) setTimeout(() => toast("M\xE0n h\xECnh ch\xEDnh v\u1EC1 b\u1ED1 c\u1EE5c m\u1EB7c \u0111\u1ECBnh \xB7 c\xE1ch s\u1EAFp x\u1EBFp c\u0169 n\u1EB1m \u1EDF B\u1ED1 c\u1EE5c c\u1EE7a Tom " + ((done2.slot || 0) + 1)), 3e3);
  };
  setTimeout(migrate27, 2200);
  const migrate25 = () => {
    const u = ui();
    if (!u || !u.state || !u.state.set) {
      setTimeout(migrate25, 400);
      return;
    }
    const C = u.state.set;
    if (C.migr25) return;
    if (C.setBg === "black") u.setS("setBg", "navy");
    if (C.mpLook === "jb") u.setS("mpLook", "sam");
    if (C.jbFollow) u.setS("jbFollow", false);
    if (C.musicApp === "jukebox") u.setS("musicApp", "builtin");
    if (C.bootFx !== "off") u.setS("bootFx", "random");
    if ((C.mpLook || "sam") !== "old") u.setS("mpSkin", "auto");
    u.setS("migr25", 1);
  };
  setTimeout(migrate25, 1200);
  window.tcMigr25 = migrate25;
  const placeNavChips = () => {
    const nc = document.getElementById("tcnavchips");
    if (!nc || !nc.offsetParent) return;
    const tr = document.querySelector(".tabrow");
    if (!tr) return;
    const par = nc.offsetParent.getBoundingClientRect(), sc2 = par.width / (nc.offsetParent.offsetWidth || par.width) || 1;
    const tb = [...tr.children].map((c) => c.getBoundingClientRect()).filter((r) => r.width > 0);
    if (!tb.length) return;
    const top = Math.min(...tb.map((r) => r.top)), bot = Math.max(...tb.map((r) => r.bottom)), left = Math.min(...tb.map((r) => r.left));
    const b0 = nc.firstElementChild, r0 = b0 ? b0.getBoundingClientRect() : nc.getBoundingClientRect(), ncr = { width: r0.width || 46, height: r0.height || 46 }, hh = ncr.height || 46, H0 = par.height;
    const sT = tr.querySelector(".tab-search"), sr = sT && sT.getBoundingClientRect().width > 0 ? sT.getBoundingClientRect() : null;
    const others2 = [...document.querySelectorAll('.etarnd, #tcspp, #tcasb, .samwx, #tcdevpill, .gobox, #tcbar, .tcdisc, [data-fly="r"], .navcard, [role="status"], header > .glr')].filter((e) => e.offsetParent && !nc.contains(e)).map((e) => e.getBoundingClientRect());
    const hit2 = (y2, x2) => others2.some((r) => r.width && x2 < r.right + 6 && x2 + ncr.width > r.left - 6 && y2 < r.bottom + 6 && y2 + hh > r.top - 6) || tb.some((r) => x2 < r.right && x2 + ncr.width > r.left && y2 < r.bottom && y2 + hh > r.top);
    const right = Math.max(...tb.map((r) => r.right)), W0 = par.width, cand = [];
    if (sr && bot < H0 * 0.6 + par.top) cand.push([sr.left + (sr.width - ncr.width) / 2 * (sr.width < 120 ? 1 : 0), Math.max(sr.bottom, bot) + 10 * sc2]);
    if (sr) cand.push([sr.right + 12 * sc2, sr.top + (sr.height - hh) / 2]);
    if (bot < H0 * 0.6 + par.top) {
      cand.push([left, bot + 10 * sc2], [right - ncr.width, bot + 10 * sc2]);
    } else {
      cand.push([left, top - 10 * sc2 - hh], [right - ncr.width, top - 10 * sc2 - hh]);
    }
    for (let k = 1; k < 8; k++) cand.push([par.left + 20 * sc2, par.top + (86 + k * 54) * sc2]);
    const okC = cand.find(([cx, cy]) => cx >= par.left && cx + ncr.width <= par.left + W0 && cy >= par.top && cy + hh <= par.top + H0 && !hit2(cy, cx)) || (sr ? [sr.right + 12 * sc2, sr.top + (sr.height - hh) / 2] : cand[0]);
    const x = okC[0], y = okC[1];
    const ty = Math.round((y - par.top) / sc2), tx = Math.round((x - par.left) / sc2);
    const bs = document.body.style;
    if (bs.getPropertyValue("--ncT") !== ty + "px") bs.setProperty("--ncT", ty + "px");
    if (bs.getPropertyValue("--ncL") !== tx + "px") bs.setProperty("--ncL", tx + "px");
  };
  setInterval(placeNavChips, 400);
  window.tcArrangeOn = () => !!live;
  window.tcArrangeApply = () => apply();
  document.addEventListener("pointerdown", onDown, true);
  document.addEventListener("pointermove", onMove, { capture: true, passive: false });
  document.addEventListener("pointerup", onUp, true);
  document.addEventListener("pointercancel", onUp, true);
  document.addEventListener("keydown", onKey, true);
  document.addEventListener("click", (e) => {
    if (live && e.target.closest && !e.target.closest(".arrbar") && ITEMS.some(([k, sel2]) => e.target.closest(sel2))) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
})();
