(function() {
  const ITEMS = [
    ["ckp", ".ckp", "\u0110\u1ED3ng h\u1ED3"],
    ["rdp", "#tcdevpill", "Thanh \u0111\u01B0\u1EDDng"],
    ["wxp", ".wxp", "Th\u1EDDi ti\u1EBFt"],
    ["spp", "#tcspp", "B\u1EA3ng t\u1ED1c \u0111\u1ED9"],
    ["asb", "#tcasb", "N\xFAt tr\u1EE3 l\xFD"],
    ["tabs", ".tabrow", "4 tab"]
  ];
  const SNAP = 8, M = 12;
  const ui = () => window.__ui;
  const sc = () => window.__stageScale || 1;
  const W = () => window.__stageW || 1280, H = () => window.__stageH || 720;
  const fk = () => {
    const u = ui();
    const LV = u && u.state.live || {};
    return LV.dex || !window.TCNative ? "d" : "p";
  };
  const offs = () => {
    const u = ui();
    const L = u && u.state.set.layXY || {};
    return Object.assign({}, L[fk()] || {});
  };
  const el = (id) => {
    const it = ITEMS.find((x) => x[0] === id);
    return it ? document.querySelector(it[1]) : null;
  };
  let live = null, drag = null, sel = null, guides = null, bar = null;
  const rectOf = (e, o) => {
    const r = e.getBoundingClientRect(), k = sc(), cur = e.style.translate && e.__tcOff || { x: 0, y: 0 };
    const x = r.left / k - cur.x + (o ? o.x : cur.x), y = r.top / k - cur.y + (o ? o.y : cur.y);
    return { x, y, w: r.width / k, h: r.height / k };
  };
  const hit = (a, b, pad) => a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad;
  const setOff = (e, o) => {
    e.__tcOff = o;
    e.style.translate = o && (o.x || o.y) ? Math.round(o.x) + "px " + Math.round(o.y) + "px" : "";
  };
  const apply = () => {
    const O = live || offs();
    ITEMS.forEach(([id]) => {
      const e = el(id);
      if (!e) return;
      const o = O[id];
      if (drag && drag.id === id) return;
      if (!o || !o.x && !o.y) {
        if (e.style.translate) setOff(e, null);
        else e.__tcOff = null;
        return;
      }
      if (e.style.translate !== Math.round(o.x) + "px " + Math.round(o.y) + "px") setOff(e, o);
    });
    dodgeBanner();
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
  const okAt = (id, r) => r.x >= 4 && r.y >= 4 && r.x + r.w <= W() - 4 && r.y + r.h <= H() - 4 && !others(id).some((q) => hit(r, q, 2));
  const onDown = (ev) => {
    if (!live) return;
    const t = ev.target && ev.target.closest ? ev.target.closest("[data-arr]") : null;
    if (!t) return;
    if (ev.target.closest(".arrbar")) return;
    ev.preventDefault();
    ev.stopPropagation();
    const id = t.getAttribute("data-arr");
    sel = id;
    mark();
    const o = live[id] || { x: 0, y: 0 };
    drag = { id, e: t, x0: ev.clientX, y0: ev.clientY, o0: { x: o.x, y: o.y }, pid: ev.pointerId };
    try {
      t.setPointerCapture(ev.pointerId);
    } catch (e) {
    }
    t.classList.add("arr-lift");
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
    setOff(drag.e, o);
    drag.e.classList.toggle("arr-bad", !okAt(drag.id, rectOf(drag.e, o)));
    showGuides(sn.lines, sn.eq);
  };
  const onUp = (ev) => {
    if (!drag || ev && ev.pointerId !== drag.pid) return;
    const d = drag;
    drag = null;
    d.e.classList.remove("arr-lift", "arr-bad");
    showGuides([]);
    const o = d.o || d.o0;
    if (okAt(d.id, rectOf(d.e, o))) live[d.id] = { x: Math.round(o.x), y: Math.round(o.y) };
    else {
      setOff(d.e, live[d.id] || null);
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
      setOff(e, o);
    }
  };
  const toast = (t) => {
    const u = ui();
    if (u && u.toast) u.toast(t);
  };
  const mark = () => ITEMS.forEach(([id]) => {
    const e = el(id);
    if (e) e.classList.toggle("arr-sel", id === sel);
  });
  const alignTop = () => {
    const ids = ["ckp", "rdp", "wxp"], E = ids.map(el);
    if (E.some((x) => !x)) return;
    const R = E.map((e) => rectOf(e));
    const y = Math.min.apply(null, R.map((r) => r.y));
    ids.forEach((id, i) => {
      live[id] = { x: (live[id] || { x: 0 }).x, y: (live[id] || { y: 0 }).y + (y - R[i].y) };
    });
    const a = R[0], c = R[2], b = R[1];
    const mid = a.x + a.w + (c.x - (a.x + a.w) - b.w) / 2;
    live.rdp.x += mid - b.x;
    ids.forEach((id) => {
      const e = el(id);
      if (!okAt(id, rectOf(e, live[id]))) live[id] = { x: 0, y: 0 };
    });
    apply();
    toast("\u0110\xE3 canh 3 thanh tr\xEAn c\xF9ng m\u1ED9t h\xE0ng");
  };
  const reset = () => {
    live = {};
    ITEMS.forEach(([id]) => {
      const e = el(id);
      if (e) setOff(e, null);
    });
    apply();
    toast("\u0110\xE3 \u0111\u01B0a v\u1EC1 ch\u1ED7 c\u0169");
  };
  const done = () => {
    const u = ui();
    if (!u || !live) return;
    const all = Object.assign({}, u.state.set.layXY || {});
    all[fk()] = live;
    live = null;
    drag = null;
    sel = null;
    document.body.classList.remove("arranging");
    ITEMS.forEach(([id]) => {
      const e = el(id);
      if (e) {
        e.removeAttribute("data-arr");
        e.classList.remove("arr-sel");
      }
    });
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
  const tag = () => ITEMS.forEach(([id, , nm]) => {
    const e = el(id);
    if (e && e.getAttribute("data-arr") !== id) {
      e.setAttribute("data-arr", id);
      e.setAttribute("data-arrname", nm);
    }
  });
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
    bar.innerHTML = '<span>K\xE9o c\xE1c thanh t\u1EDBi ch\u1ED7 Tom mu\u1ED1n \xB7 gi\u1EEF Shift \u0111\u1EC3 th\u1EA3 t\u1EF1 do \xB7 ph\xEDm m\u0169i t\xEAn \u0111\u1EC3 nh\xEDch</span><button data-a="align" class="btn">Canh \u0111\u1EC1u thanh tr\xEAn</button><button data-a="reset" class="btn">V\u1EC1 ch\u1ED7 c\u0169</button><button data-a="done" class="btn btn-o">Xong</button>';
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const a = b.getAttribute("data-a");
      if (a === "align") alignTop();
      else if (a === "reset") reset();
      else done();
    });
    root.appendChild(bar);
  };
  window.tcArrangeOn = () => !!live;
  window.__arrDbg = () => drag && { id: drag.id, o: drag.o, conn: drag.e.isConnected };
  window.tcArrangeApply = () => {
    if (live) tag();
    apply();
  };
  document.addEventListener("pointerdown", onDown, true);
  document.addEventListener("pointermove", onMove, { capture: true, passive: false });
  document.addEventListener("pointerup", onUp, true);
  document.addEventListener("pointercancel", onUp, true);
  document.addEventListener("keydown", onKey, true);
  document.addEventListener("click", (e) => {
    if (live && e.target.closest && e.target.closest("[data-arr]")) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
})();
