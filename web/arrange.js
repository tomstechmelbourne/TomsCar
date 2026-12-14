/* Tom's Car — "Sắp xếp màn hình" (0.9.20, #215).
   Hold ⚙ (or Cài Đặt › Giao Diện) → the speed panel, assistant button, the 3 top bars and the 4 tabs wiggle and show ⋮⋮.
   Drag with a finger or the mouse; guides snap to screen edges, the screen centre and the other items; an ↔ shows equal gaps.
   Arrow keys nudge (DeX), Shift = no snapping. "Xong" keeps the places — saved separately for DeX and for the phone.
   Places are stored as offsets from where each item normally sits, so a new layout never pushes anything off screen. */
(function () {
  const ITEMS = [
    ['ckp', '.samwx', 'Giờ & thời tiết'], ['rdp', '#tcdevpill', 'Thanh đường'], ['gob', '.gobox', 'Ô gõ địa chỉ'],   // 0.9.28 (#319)
      // 0.9.23: clock + weather are one bar (keeps the old key so saved places stay)
    ['spp', '#tcspp', 'Bảng tốc độ'], ['asb', '#tcasb', 'Nút trợ lý'],
    // 0.9.22 (#245): the 4 tabs move one by one
    ['t0', '.tabrow > .tab-home', 'Hành Trình'], ['t1', '.tabrow > .tab-ws', 'Workspace'], ['t2', '.tabrow > .tab-rt', 'Road Trip'], ['t3', '.tabrow > .tab-search', 'Tìm Chỗ'],
    // 0.9.35 (#408): every other button and bar on the screen moves too, the power button included (the music bar already moves by holding it)
    ['bOff', '[aria-label="Thoát chương trình"]', 'Nút tắt'], ['bHide', '[aria-label^="Ẩn app xuống"]', 'Nút ẩn app'], ['bSet', '[aria-label^="Cài Đặt — bấm giữ"]', 'Nút cài đặt'],
    ['bLoc', '[aria-label="Về vị trí xe"]', 'Nút về vị trí xe'], ['bAll', '[aria-label="Xem cả chuyến"]', 'Nút xem cả chuyến'], ['bLay', '[aria-label^="Kiểu bản đồ"]', 'Nút kiểu bản đồ'],
    ['bZi', '[aria-label="Phóng to"]', 'Nút phóng to'], ['bZo', '[aria-label="Thu nhỏ"]', 'Nút thu nhỏ'],
    ['chp', '#tcchiprow', 'Hàng tìm nhanh'], ['qnb', '#tcnavchips', 'Nút tìm nhanh (lúc chỉ đường)'], ['nvt', '.nvtop', 'Bảng quẹo'],
    ['eta', '.etarnd', 'Nút giọng / loa'], ['etr', '.etarow', 'Giờ tới nơi'], ['tl1', '.tlengT', 'Ô nhiệt máy'], ['tl2', '.tlbatV', 'Ô bình điện']
  ];
  const SNAP = 8, M = 12;
  const ui = () => window.__ui;
  const sc = () => window.__stageScale || 1;
  const W = () => window.__stageW || 1280, H = () => window.__stageH || 720;
  // 0.9.26 (#303): each screen keeps its own layout — DeX, phone, and the Fold's 4:3 inner screen
  const fk = () => { if (window.__tcPvFk) return window.__tcPvFk; const u = ui(); const LV = (u && u.state.live) || {}; if (LV.dex || !window.TCNative) return 'd'; const ar = innerWidth / Math.max(1, innerHeight); return ar >= 1.1 && ar < 1.45 ? 'pf' : 'p'; };
  const offs = () => { const u = ui(); const L = (u && u.state.set.layXY) || {}; const o = Object.assign({}, L[fk()] || {});
    // 0.9.21 kept one place for the whole tab row — carry it over to each tab
    if (o.tabs) { ['t0', 't1', 't2', 't3'].forEach((k) => { if (!o[k]) o[k] = { x: o.tabs.x, y: o.tabs.y }; }); delete o.tabs; } return o; };
  const el = (id) => { const it = ITEMS.find((x) => x[0] === id); return it ? document.querySelector(it[1]) : null; };
  let live = null, drag = null, sel = null, guides = null, bar = null;
  // the rectangle (stage px) an item has with offset o
  const rectOf = (e, o) => { const id0 = ITEMS.find(([k0, sel]) => e.matches && e.matches(sel)), r = e.getBoundingClientRect(), k = sc(), cur = (id0 && CUR[id0[0]]) || { x: 0, y: 0 };
    const x = r.left / k - cur.x + (o ? o.x : cur.x), y = r.top / k - cur.y + (o ? o.y : cur.y); return { x, y, w: r.width / k, h: r.height / k }; };
  const hit = (a, b, pad) => a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad;
  const SH = (() => { let st = document.getElementById('tclay'); if (!st) { st = document.createElement('style'); st.id = 'tclay'; document.head.appendChild(st); } return st; })();
  const CUR = {};   // id -> offset now drawn
  const writeSheet = () => { let css = ''; ITEMS.forEach(([id, sel]) => { const o = CUR[id]; if (o && (o.x || o.y)) css += sel + '{translate:' + Math.round(o.x) + 'px ' + Math.round(o.y) + 'px!important}'; }); if (SH.textContent !== css) SH.textContent = css; };
  const setOff = (e, o, id) => { id = id || (e && e.getAttribute && e.getAttribute('data-arr')) || ITEMS.find(([k, sel]) => e && e.matches && e.matches(sel))?.[0]; if (!id) return; CUR[id] = o && (o.x || o.y) ? { x: o.x, y: o.y } : null; writeSheet(); };
  // after every draw: put each item where Tom left it (elements can be re-created by a redraw)
  const isTab = (id) => /^t[0-3]$/.test(id);
  const apply = () => { const O = live || offs(); let ch = false; const mini = !live && document.body.classList.contains('tabs-mini');
    ITEMS.forEach(([id]) => { if (drag && drag.id === id) return; const o = O[id], c = CUR[id];
      let want = o && (o.x || o.y) ? o : null;
      // #245: small 56 px tabs while driving sit at the same top-left Tom chose (their normal spot moves when the tabs shrink)
      if (want && want.ax != null && ((mini && isTab(id)) || id === 'rdp')) { const e = el(id); if (e) { const r = e.getBoundingClientRect(), k = sc(), cc = c || { x: 0, y: 0 };
        const bx = r.left / k - cc.x, by = r.top / k - cc.y; want = { x: Math.round(want.ax - bx), y: Math.round(want.ay - by) }; } } if ((want ? want.x + ',' + want.y : '') !== (c ? c.x + ',' + c.y : '')) { CUR[id] = want ? { x: want.x, y: want.y } : null; ch = true; } });
    if (ch) writeSheet(); if (live) grips();
    dodgeBanner(); follow(); };
  // 0.9.28 (#319): the "Đi đâu?" list, search results and the Nhà / Chỗ làm… chips open right under the address box
  // wherever Tom put it — or above it when the box sits low on the screen
  const follow = () => { const g = document.querySelector('.gobox'); const moved = !!CUR.gob;
    document.querySelectorAll('.gofollow').forEach((e) => {
      if (!g || !moved) { if (e.style.translate) e.style.translate = ''; return; }
      const k = sc(), gr = g.getBoundingClientRect(), er = e.getBoundingClientRect();
      const t = (e.style.translate || '0px 0px').split(' ').map((v) => parseFloat(v) || 0);
      const nx = er.left / k - t[0], ny = er.top / k - (t[1] || 0);
      const low = gr.bottom / k > H() * 0.55;
      const wantX = Math.max(M, Math.min(W() - er.width / k - M, gr.left / k)), wantY = low ? gr.top / k - er.height / k - 6 : gr.bottom / k + 6;
      const v = Math.round(wantX - nx) + 'px ' + Math.round(wantY - ny) + 'px'; if (e.style.translate !== v) e.style.translate = v; }); };
  // the direction banner moves down if an item was moved over it
  const dodgeBanner = () => { const b = document.querySelector('.nvb'); if (!b) return; b.style.marginTop = '';
    const br = rectOf(b, { x: 0, y: 0 }); let push = 0; const O = live || offs();
    ITEMS.forEach(([id]) => { if (!O[id]) return; const e = el(id); if (!e) return; const r = rectOf(e); if (hit(r, br, 4)) push = Math.max(push, r.y + r.h + 8 - br.y); });
    if (push > 0) b.style.marginTop = Math.round(push) + 'px'; };
  // ---- arrange mode ----
  const others = (id) => ITEMS.filter(([k]) => k !== id).map(([k]) => { const e = el(k); return e ? Object.assign(rectOf(e), { id: k }) : null; }).filter(Boolean);
  const showGuides = (lines, eq) => { if (!guides) return; guides.innerHTML = lines.map((g) => g.v ? '<i style="position:absolute;left:' + g.p + 'px;top:0;bottom:0;width:0;border-left:1.5px dashed #FBB040"></i>' : '<i style="position:absolute;top:' + g.p + 'px;left:0;right:0;height:0;border-top:1.5px dashed #FBB040"></i>').join('') +
    (eq || []).map((q) => '<b style="position:absolute;left:' + q.x + 'px;top:' + q.y + 'px;transform:translate(-50%,-50%);font:800 13px sans-serif;color:#2A1A00;background:#FBB040;border-radius:8px;padding:1px 6px">↔</b>').join(''); };
  const snapTo = (id, r, free) => {
    if (free) return { dx: 0, dy: 0, lines: [], eq: [] };
    const xs = [M + 8, W() / 2, W() - M - 8], ys = [M + 2, H() / 2, H() - M - 8]; const O = others(id);
    O.forEach((q) => { xs.push(q.x, q.x + q.w / 2, q.x + q.w); ys.push(q.y, q.y + q.h / 2, q.y + q.h); });
    let bx = null, by = null;
    [[r.x, 0], [r.x + r.w / 2, r.w / 2], [r.x + r.w, r.w]].forEach(([v, k]) => xs.forEach((t) => { const d = t - v; if (Math.abs(d) <= SNAP && (!bx || Math.abs(d) < Math.abs(bx.d))) bx = { d, p: t }; }));
    [[r.y, 0], [r.y + r.h / 2, r.h / 2], [r.y + r.h, r.h]].forEach(([v, k]) => ys.forEach((t) => { const d = t - v; if (Math.abs(d) <= SNAP && (!by || Math.abs(d) < Math.abs(by.d))) by = { d, p: t }; }));
    const lines = []; if (bx) lines.push({ v: 1, p: bx.p }); if (by) lines.push({ v: 0, p: by.p });
    // equal gaps on a row: left neighbour gap == that neighbour's own left gap
    const eq = []; const rr = { x: r.x + (bx ? bx.d : 0), y: r.y + (by ? by.d : 0), w: r.w, h: r.h };
    const row = O.filter((q) => q.y < rr.y + rr.h && rr.y < q.y + q.h).sort((a, b) => a.x - b.x);
    const left = row.filter((q) => q.x + q.w <= rr.x + 1); if (left.length >= 2) { const a = left[left.length - 2], b = left[left.length - 1]; const g1 = b.x - (a.x + a.w), g2 = rr.x - (b.x + b.w);
      if (Math.abs(g1 - g2) <= 4) eq.push({ x: a.x + a.w + g1 / 2, y: b.y + b.h / 2 }, { x: b.x + b.w + g2 / 2, y: b.y + b.h / 2 }); }
    return { dx: bx ? bx.d : 0, dy: by ? by.d : 0, lines, eq };
  };
  const okAtAll = (id, r, skip) => r.x >= 4 && r.y >= 4 && r.x + r.w <= W() - 4 && r.y + r.h <= H() - 4 && !others(id).some((q) => skip.indexOf(q.id) < 0 && hit(r, q, 2));
  const okAt = (id, r) => r.x >= 4 && r.y >= 4 && r.x + r.w <= W() - 4 && r.y + r.h <= H() - 4 && !others(id).some((q) => hit(r, q, 2));
  const onDown = (ev) => { if (!live) return; if (!ev.target || !ev.target.closest || ev.target.closest('.arrbar')) return; let t = null, id = null; for (const [k, sel] of ITEMS) { const h = ev.target.closest(sel); if (h) { t = h; id = k; break; } } if (!t) return;
    ev.preventDefault(); ev.stopPropagation(); sel = id; mark();
    const o = live[id] || { x: 0, y: 0 }; drag = { id, e: t, x0: ev.clientX, y0: ev.clientY, o0: { x: o.x, y: o.y }, pid: ev.pointerId };
    try { t.setPointerCapture(ev.pointerId); } catch (e) {} document.body.setAttribute('data-arrlift', id); };
  const onMove = (ev) => { if (!drag || ev.pointerId !== drag.pid) return; ev.preventDefault(); const k = sc();
    let o = { x: drag.o0.x + (ev.clientX - drag.x0) / k, y: drag.o0.y + (ev.clientY - drag.y0) / k };
    let r = rectOf(drag.e, o); const sn = snapTo(drag.id, r, ev.shiftKey); o = { x: o.x + sn.dx, y: o.y + sn.dy }; r = rectOf(drag.e, o);
    // keep it on screen
    if (r.x < 4) o.x += 4 - r.x; if (r.y < 4) o.y += 4 - r.y; if (r.x + r.w > W() - 4) o.x -= r.x + r.w - W() + 4; if (r.y + r.h > H() - 4) o.y -= r.y + r.h - H() + 4;
    drag.o = o; setOff(drag.e, o, drag.id); document.body.classList.toggle('arr-bad', !okAt(drag.id, rectOf(drag.e, o))); showGuides(sn.lines, sn.eq); grips(); };
  const onUp = (ev) => { if (!drag || (ev && ev.pointerId !== drag.pid)) return; const d = drag; drag = null; document.body.removeAttribute('data-arrlift'); document.body.classList.remove('arr-bad'); showGuides([]);
    const o = d.o || d.o0; if (okAt(d.id, rectOf(d.e, o))) live[d.id] = { x: Math.round(o.x), y: Math.round(o.y) };
    else { setOff(d.e, live[d.id] || null, d.id); toast('Chỗ đó đụng thanh khác — đặt lại chỗ cũ'); } apply(); };
  const onKey = (ev) => { if (!live) return; if (ev.key === 'Escape') { done(); return; } if (!sel) return;
    const st = ev.shiftKey ? 10 : 1, mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[ev.key]; if (!mv) return;
    ev.preventDefault(); const e = el(sel); if (!e) return; const o0 = live[sel] || { x: 0, y: 0 }, o = { x: o0.x + mv[0], y: o0.y + mv[1] };
    if (okAt(sel, rectOf(e, o))) { live[sel] = o; setOff(e, o, sel); grips(); } };
  const toast = (t) => { const u = ui(); if (u && u.toast) u.toast(t); };
  const mark = () => { document.body.setAttribute('data-arrsel', sel || ''); grips(); };
  // "Canh đều thanh trên": the 3 top bars on one line (same top), the middle one centred between the other two
  const alignTop = () => { const a = el('ckp'), b = el('rdp'); if (!a || !b) return; const ra = rectOf(a), rb = rectOf(b);
    live.rdp = { x: (live.rdp || { x: 0 }).x, y: (live.rdp || { y: 0 }).y + (ra.y + (ra.h - rb.h) / 2 - rb.y) };
    if (!okAt('rdp', rectOf(b, live.rdp))) live.rdp = { x: 0, y: 0 }; apply(); toast('Đã canh thanh đường cùng hàng thanh giờ'); };
  // "Gom 4 tab lại": the tabs go back into one row where Hành Trình is now
  const gather = () => { const t0 = live.t0 || { x: 0, y: 0 }; ['t1', 't2', 't3'].forEach((k) => { live[k] = { x: t0.x, y: t0.y }; });
    const bad = ['t0', 't1', 't2', 't3'].some((k) => { const e = el(k); return e && !okAtAll(k, rectOf(e, live[k]), ['t0', 't1', 't2', 't3']); });
    if (bad) ['t0', 't1', 't2', 't3'].forEach((k) => { live[k] = { x: 0, y: 0 }; });
    apply(); toast(bad ? 'Chỗ đó chật — đưa 4 tab về chỗ cũ' : 'Đã gom 4 tab lại một hàng'); };
  const reset = () => { live = {}; ITEMS.forEach(([id]) => { CUR[id] = null; }); writeSheet(); apply(); toast('Đã đưa về chỗ cũ'); };
  const done = () => { const u = ui(); if (!u || !live) return; ['t0', 't1', 't2', 't3', 'rdp'].forEach((k) => { const o = live[k], e = el(k); if (o && (o.x || o.y) && e) { const r = rectOf(e, o); o.ax = Math.round(r.x); o.ay = Math.round(r.y); } }); const all = Object.assign({}, u.state.set.layXY || {}); all[fk()] = live; live = null; drag = null; sel = null;
    document.body.classList.remove('arranging'); document.body.removeAttribute('data-arrsel'); if (gripBox) { gripBox.remove(); gripBox = null; }
    if (guides) { guides.remove(); guides = null; } if (bar) { bar.remove(); bar = null; } u.setS('layXY', all); toast('Đã khoá chỗ các thanh'); };
  // ---- 0.9.23 (#254): 12 ready layouts, 3 of Tom's own, and undo — then drag on as before ----
  const PRESETS = [['mauA', 'Mẫu A (ô địa chỉ hàng trên)'], ['samsung', 'Samsung'], ['wheel', 'Gần tay lái'], ['wide', 'Bản đồ rộng'], ['colL', 'Cột bên trái'], ['music', 'Nhạc là chính'], ['mini', 'Tối giản'],
    ['colR', 'Cột bên phải'], ['nav', 'Chỉ đường'], ['dock', 'Hàng dưới'], ['split', 'Chia đôi'], ['sym', 'Đối xứng'], ['auto', 'Tự đổi theo lúc']];
  const TABS = ['t0', 't1', 't2', 't3'];
  const sizeOf = (id) => { const e = el(id); if (!e) return { w: 0, h: 0 }; const r = rectOf(e); return { w: r.w, h: r.h }; };
  const plan = (name) => { const w = W(), h = H(), S0 = {}; ITEMS.forEach(([id]) => { S0[id] = sizeOf(id); });
    const tabRow = (x, y, right) => { const out = {}; let cx = x; const ws = TABS.map((t) => S0[t].w || 110), tot = ws.reduce((a, b) => a + b, 0) + 8 * 3; if (right) cx = x - tot;
      TABS.forEach((t, i) => { out[t] = [cx, y]; cx += ws[i] + 8; }); return out; };
    const bw = 660, bh = 80, P = { pos: {}, mp: null, disc: false, mini: false };
    const sp = S0.spp.w ? S0.spp : { w: 110, h: 110 }, as = S0.asb.w ? S0.asb : { w: 66, h: 66 }, rd = S0.rdp.w ? (name === 'mauA' ? S0.rdp : { w: Math.min(420, S0.rdp.w), h: S0.rdp.h }) : { w: 190, h: 58 }, ck = name === 'mauA' ? (S0.ckp.w ? S0.ckp : { w: 340, h: 72 }) : { w: Math.max(420, S0.ckp.w && S0.ckp.h <= 60 ? S0.ckp.w : 420), h: 58 }   /* 0.9.25: other layouts use the 420 px clock bar, not Mẫu A's 28 % one */, ckB = (() => { const e = el('ckp'); if (!e || name !== 'mauA') return 14 + ck.h; const r = rectOf(e); return Math.max(14 + ck.h, Math.round(r.y + r.h)); })() + 6;
    switch (name) {
      case 'mauA': break;
      case 'samsung': break;
      case 'wheel': P.pos = Object.assign(tabRow(w - 90, 190, true), { asb: [w - 20 - sp.w - 16 - as.w, h - 20 - bh - 20 - as.h] }); break;
      case 'wide': P.pos = Object.assign(tabRow(20 + as.w + 16, h - 20 - 44), { rdp: [20 + ck.w + 10, 14 + (ck.h - rd.h) / 2] }); break;
      case 'colL': P.pos = Object.assign(tabRow(20, ckB + 10 + rd.h + 10), { rdp: [20, ckB + 10], spp: [20, h - 20 - bh - 16 - sp.h], asb: [20 + sp.w + 16, h - 20 - bh - 16 - as.h] }); P.mp = [20, h - 20 - bh]; break;
      case 'music': P.pos = tabRow(w - 90, 190, true); P.mp = [Math.round((w - bw) / 2), h - 20 - bh]; break;
      case 'mini': P.mini = true; P.disc = true; break;
      case 'colR': P.pos = Object.assign(tabRow(w - 90, 190, true), { ckp: [w - 20 - 54 - 10 - 54 - 12 - ck.w, 14], rdp: [w - 20 - 54 - 10 - 54 - 12 - ck.w - 10 - rd.w, 14 + (ck.h - rd.h) / 2], asb: [w - 20 - sp.w - 16 - as.w, h - 20 - bh - 20 - as.h] }); break;
      case 'nav': P.mini = true; P.disc = true; break;
      case 'dock': P.pos = tabRow(20 + as.w + 16, h - 20 - 44); break;
      case 'split': P.pos = tabRow(w - 90, 190, true); P.mp = [Math.round(w / 2) + 20, Math.round(h / 2) - 20]; break;
      case 'sym': P.pos = { ckp: [Math.round((w - ck.w) / 2), 14], rdp: [Math.round((w - rd.w) / 2), ckB + 8] }; P.mp = [Math.round((w - bw) / 2), h - 20 - bh]; break;
    }
    return P; };
  let undoSnap = null;
  const snap = () => { const u = ui(), C = (u && u.state.set) || {}; return { hdrGo: C.hdrGo !== false, lay: JSON.parse(JSON.stringify((C.layXY || {})[fk()] || {})), mp: (C.mpXY || {})[fk()] || null, disc: !!C.mpDisc, mini: !!C.tabsMini, preset: C.layPreset || 'samsung' }; };
  const restore = (sn) => { const u = ui(); if (!u || !sn) return; const L = Object.assign({}, u.state.set.layXY || {}); L[fk()] = sn.lay; u.setS('layXY', L);
    const M2 = Object.assign({}, u.state.set.mpXY || {}); if (sn.mp) M2[fk()] = sn.mp; else delete M2[fk()]; u.setS('mpXY', M2); u.setS('mpDisc', !!sn.disc); u.setS('tabsMini', !!sn.mini); u.setS('layPreset', sn.preset); if (sn.hdrGo != null) u.setS('hdrGo', !!sn.hdrGo);
    if (live) { live = JSON.parse(JSON.stringify(sn.lay)); ITEMS.forEach(([id]) => { CUR[id] = null; }); writeSheet(); setTimeout(apply, 60); } };
  const applyPreset = (name, quiet) => { const u = ui(); if (!u) return; if (!quiet) undoSnap = snap();
    if (name === 'auto') { u.setS('layPreset', 'auto'); if (!quiet) toast('Tự đổi theo lúc: đậu xe, đang chạy, chỉ đường — chọn mẫu cho từng lúc trong Cài Đặt › Giao Diện'); return; }
    window.__layApplied = name;
    ITEMS.forEach(([id]) => { CUR[id] = null; }); writeSheet();   // measure from the normal spots
    const mini0 = ['mini', 'nav'].indexOf(name) >= 0; u.setS('tabsMini', mini0); u.setS('mpDisc', mini0);   // tab size first, then measure
    setTimeout(() => requestAnimationFrame(() => { const P = plan(name), lay = {};
      Object.keys(P.pos).forEach((id) => { const e = el(id); if (!e) return; const b = rectOf(e, { x: 0, y: 0 }), t = P.pos[id]; const o = { x: Math.round(t[0] - b.x), y: Math.round(t[1] - b.y) };
        if (o.x || o.y) { lay[id] = o; if (isTab(id) || id === 'rdp') { o.ax = Math.round(t[0]); o.ay = Math.round(t[1]); } } });
      const L = Object.assign({}, u.state.set.layXY || {}); L[fk()] = lay; u.setS('layXY', L);
      const M2 = Object.assign({}, u.state.set.mpXY || {}); if (P.mp) M2[fk()] = { x: P.mp[0], y: P.mp[1] }; else delete M2[fk()]; u.setS('mpXY', M2);
      u.setS('mpDisc', !!P.disc); u.setS('tabsMini', !!P.mini); u.setS('hdrGo', name === 'mauA'); if (!quiet) u.setS('layPreset', name);
      if (live) { live = JSON.parse(JSON.stringify(lay)); } setTimeout(apply, 60);
      if (!quiet) toast('Bố cục: ' + (PRESETS.find((x) => x[0] === name) || [0, name])[1] + ' · bấm Hoàn tác để quay lại'); }), 120); };
  const saveSlot = (i) => { const u = ui(); if (!u) return; const sn = snap(); if (live) sn.lay = JSON.parse(JSON.stringify(live)); const all = Object.assign({}, u.state.set.laySlots || {}), arr = (all[fk()] || [null, null, null]).slice(); arr[i] = sn; all[fk()] = arr; u.setS('laySlots', all); toast('Đã lưu vô Bố cục của Tom ' + (i + 1)); };
  const loadSlot = (i) => { const u = ui(); if (!u) return; const arr = ((u.state.set.laySlots || {})[fk()] || []); if (!arr[i]) { toast('Ô ' + (i + 1) + ' còn trống — bấm giữ để lưu bố cục đang có'); return; } undoSnap = snap(); restore(arr[i]); toast('Đã mở Bố cục của Tom ' + (i + 1)); };
  window.tcLayPreset = (name, quiet) => applyPreset(name, quiet);
  window.tcLayUndo = () => { if (!undoSnap) { toast('Chưa có gì để hoàn tác'); return; } const s0 = undoSnap; undoSnap = snap(); restore(s0); toast('Đã quay lại bố cục trước'); };
  window.tcLaySlot = (i, save) => (save ? saveSlot(i) : loadSlot(i));
  window.tcLayPresets = PRESETS;
  window.tcLayFk = fk;   /* 0.9.32: the Cài Đặt preview uses the same screen key */
  let gripBox = null;
  const grips = () => { if (!live) return; const root = document.getElementById('stage') || document.body; if (!gripBox) { gripBox = document.createElement('div'); gripBox.className = 'arrgrips'; root.appendChild(gripBox); }
    let h = ''; ITEMS.forEach(([id]) => { const e = el(id); if (!e) return; const r = rectOf(e); h += '<i class="' + (id === sel ? 'on' : '') + '" style="left:' + Math.round(r.x - 11) + 'px;top:' + Math.round(r.y - 11) + 'px">⋮⋮</i>'; });
    if (gripBox.innerHTML !== h) gripBox.innerHTML = h; };
  const tag = () => {};
  window.tcArrange = () => { if (live) return; live = offs(); const root = document.getElementById('stage') || document.body;
    document.body.classList.add('arranging'); tag();
    guides = document.createElement('div'); guides.className = 'arrguides'; root.appendChild(guides);
    bar = document.createElement('div'); bar.className = 'arrbar pnl glb';
    bar.innerHTML = '<span>Kéo thanh tới chỗ mới · Shift: thả tự do · mũi tên: nhích</span><button data-a="presets" class="btn">Mẫu bố cục ▾</button><button data-a="undo" class="btn">Hoàn tác</button><button data-a="align" class="btn">Canh đều thanh trên</button><button data-a="gom" class="btn">Gom 4 tab lại</button><button data-a="reset" class="btn">Về chỗ cũ</button><button data-a="done" class="btn btn-o">Xong</button>';
    bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const a = b.getAttribute('data-a'); if (a === 'presets') { togglePresetBox(); return; } if (a === 'undo') { window.tcLayUndo(); return; } if (a && a.indexOf('p:') === 0) { applyPreset(a.slice(2)); return; } if (a && a.indexOf('s:') === 0) { loadSlot(+a.slice(2)); return; } if (a && a.indexOf('w:') === 0) { saveSlot(+a.slice(2)); return; }
      if (a === 'align') alignTop(); else if (a === 'gom') gather(); else if (a === 'reset') reset(); else done(); });
    const togglePresetBox = () => { let pb = bar.querySelector('.arrpresets'); if (pb) { pb.remove(); return; } pb = document.createElement('div'); pb.className = 'arrpresets';
      const u = ui(), cur = (u && u.state.set.layPreset) || 'samsung', sl = ((u && u.state.set.laySlots) || {})[fk()] || [];
      pb.innerHTML = PRESETS.map(([k, l]) => '<button data-a="p:' + k + '" class="btn' + (k === cur ? ' btn-o' : '') + '">' + l + '</button>').join('') +
        '<div class="arrslots">Bố cục của Tom: ' + [0, 1, 2].map((i) => '<button data-a="s:' + i + '" class="btn">' + (sl[i] ? 'Ô ' + (i + 1) : 'Ô ' + (i + 1) + ' · trống') + '</button><button data-a="w:' + i + '" class="btn" title="Lưu bố cục đang có vô ô ' + (i + 1) + '">💾</button>').join('') + '</div>';
      bar.appendChild(pb); };
    root.appendChild(bar); apply(); };

  // 0.9.24 (#273): Mẫu A becomes the start-up layout once — whatever Tom had arranged is kept in "Bố cục của Tom" first
  const migrate24 = () => { const u = ui(); if (!u || !u.state || !u.state.set) { setTimeout(migrate24, 400); return; }
    const C = u.state.set, k = fk(), done = Object.assign({}, C.migr24 || {}); if (done[k]) return;
    const had = Object.keys((C.layXY || {})[k] || {}).length || (C.mpXY || {})[k] || C.tabsMini || C.mpDisc || ((C.layPreset || 'samsung') !== 'samsung' && C.layPreset !== 'mauA');
    if (had) { const sn = snap(); sn.hdrGo = false; const all = Object.assign({}, C.laySlots || {}), arr = (all[k] || [null, null, null]).slice(); let i = arr.findIndex((x) => !x); if (i < 0) i = 0; arr[i] = sn; all[k] = arr; u.setS('laySlots', all); done.slot = i; }
    const L = Object.assign({}, C.layXY || {}); delete L[k]; u.setS('layXY', L); const M2 = Object.assign({}, C.mpXY || {}); delete M2[k]; u.setS('mpXY', M2);
    u.setS('tabsMini', false); u.setS('mpDisc', false); u.setS('layPreset', 'mauA'); u.setS('hdrGo', true); done[k] = 1; u.setS('migr24', done);
    if (had) setTimeout(() => toast('Màn hình chính đổi qua Mẫu A · cách sắp xếp cũ của Tom nằm ở Bố cục của Tom ' + ((done.slot || 0) + 1)), 2500); };
  setTimeout(migrate24, 1500); window.tcMigr24 = migrate24;
  // 0.9.27 (#309): Tom's own screen (7/12) is the start-up layout — Mẫu A with nothing moved; anything else Tom arranged goes to "Bố cục của Tom" first
  const migrate27 = () => { const u = ui(); if (!u || !u.state || !u.state.set) { setTimeout(migrate27, 400); return; }
    const C = u.state.set, k = fk(), done = Object.assign({}, C.migr27 || {}); if (done[k] || !(C.migr24 || {})[k]) { if (!done[k]) setTimeout(migrate27, 800); return; }
    const had = Object.keys((C.layXY || {})[k] || {}).length || (C.mpXY || {})[k] || C.tabsMini || C.mpDisc || (C.layPreset && C.layPreset !== 'mauA');
    if (had) { const sn = snap(); const all = Object.assign({}, C.laySlots || {}), arr = (all[k] || [null, null, null]).slice(); let i = arr.findIndex((x) => !x); if (i < 0) i = 2; arr[i] = sn; all[k] = arr; u.setS('laySlots', all); done.slot = i; }
    const L = Object.assign({}, C.layXY || {}); delete L[k]; u.setS('layXY', L); const M2 = Object.assign({}, C.mpXY || {}); delete M2[k]; u.setS('mpXY', M2);
    u.setS('tabsMini', false); u.setS('mpDisc', false); u.setS('layPreset', 'mauA'); u.setS('hdrGo', true); done[k] = 1; u.setS('migr27', done);
    if (had) setTimeout(() => toast('Màn hình chính về bố cục mặc định · cách sắp xếp cũ nằm ở Bố cục của Tom ' + ((done.slot || 0) + 1)), 3000); };
  setTimeout(migrate27, 2200);

  // 0.9.25: settings that changed meaning or were removed — done once
  const migrate25 = () => { const u = ui(); if (!u || !u.state || !u.state.set) { setTimeout(migrate25, 400); return; }
    const C = u.state.set; if (C.migr25) return;
    if (C.setBg === 'black') u.setS('setBg', 'navy');                       // #280 Đen → Xanh navy
    if (C.mpLook === 'jb') u.setS('mpLook', 'sam');                          // #295 no Tom's Jukebox look
    if (C.jbFollow) u.setS('jbFollow', false);                               // #295 no Jukebox sync
    if (C.musicApp === 'jukebox') u.setS('musicApp', 'builtin');              // #295 Tom's Car plays itself
    if (C.bootFx !== 'off') u.setS('bootFx', 'random');                      // #286 opening effect: Ngẫu nhiên
    if ((C.mpLook || 'sam') !== 'old') u.setS('mpSkin', 'auto');             // #294 music bar keeps its look (skins now colour every Kiểu thanh)
    u.setS('migr25', 1); };
  setTimeout(migrate25, 1200); window.tcMigr25 = migrate25;

  // 0.9.24 (#270): the round "along the route" buttons always sit right under the tab row, wherever the tabs are,
  // and move out of the way of anything else on screen
  const placeNavChips = () => { const nc = document.getElementById('tcnavchips'); if (!nc || !nc.offsetParent) return;
    const tr = document.querySelector('.tabrow'); if (!tr) return; const par = nc.offsetParent.getBoundingClientRect(), sc = par.width / (nc.offsetParent.offsetWidth || par.width) || 1;
    const tb = [...tr.children].map((c) => c.getBoundingClientRect()).filter((r) => r.width > 0); if (!tb.length) return;
    const top = Math.min(...tb.map((r) => r.top)), bot = Math.max(...tb.map((r) => r.bottom)), left = Math.min(...tb.map((r) => r.left));
    /* 0.9.34 (#394): the place is worked out for the closed "Tìm nhanh" button alone (the open row grows to the right without moving it), right under the magnifier tab */
    const b0 = nc.firstElementChild, r0 = b0 ? b0.getBoundingClientRect() : nc.getBoundingClientRect(), ncr = { width: r0.width || 46, height: r0.height || 46 }, hh = ncr.height || 46, H0 = par.height;
    const sT = tr.querySelector('.tab-search'), sr = sT && sT.getBoundingClientRect().width > 0 ? sT.getBoundingClientRect() : null;
    const others = [...document.querySelectorAll('.etarnd, #tcspp, #tcasb, .samwx, #tcdevpill, .gobox, #tcbar, .tcdisc, [data-fly="r"], .navcard, [role="status"], header > .glr')].filter((e) => e.offsetParent && !nc.contains(e)).map((e) => e.getBoundingClientRect());
    const hit = (y, x) => others.some((r) => r.width && x < r.right + 6 && x + ncr.width > r.left - 6 && y < r.bottom + 6 && y + hh > r.top - 6) || tb.some((r) => x < r.right && x + ncr.width > r.left && y < r.bottom && y + hh > r.top);
    const right = Math.max(...tb.map((r) => r.right)), W0 = par.width, cand = [];
    if (sr && bot < H0 * 0.6 + par.top) cand.push([sr.left + (sr.width - ncr.width) / 2 * (sr.width < 120 ? 1 : 0), Math.max(sr.bottom, bot) + 10 * sc]);
    if (sr) cand.push([sr.right + 12 * sc, sr.top + (sr.height - hh) / 2]);   /* no room under the magnifier tab (tabs down the left side): beside it */
    if (bot < H0 * 0.6 + par.top) { cand.push([left, bot + 10 * sc], [right - ncr.width, bot + 10 * sc]); } else { cand.push([left, top - 10 * sc - hh], [right - ncr.width, top - 10 * sc - hh]); }
    for (let k = 1; k < 8; k++) cand.push([par.left + 20 * sc, par.top + (86 + k * 54) * sc]);
    const okC = cand.find(([cx, cy]) => cx >= par.left && cx + ncr.width <= par.left + W0 && cy >= par.top && cy + hh <= par.top + H0 && !hit(cy, cx)) || (sr ? [sr.right + 12 * sc, sr.top + (sr.height - hh) / 2] : cand[0]);
    const x = okC[0], y = okC[1];
    const ty = Math.round((y - par.top) / sc), tx = Math.round((x - par.left) / sc);
    const bs = document.body.style; if (bs.getPropertyValue('--ncT') !== ty + 'px') bs.setProperty('--ncT', ty + 'px'); if (bs.getPropertyValue('--ncL') !== tx + 'px') bs.setProperty('--ncL', tx + 'px'); };
  setInterval(placeNavChips, 400);
  window.tcArrangeOn = () => !!live; 
  window.tcArrangeApply = () => apply();
  document.addEventListener('pointerdown', onDown, true);
  document.addEventListener('pointermove', onMove, { capture: true, passive: false });
  document.addEventListener('pointerup', onUp, true);
  document.addEventListener('pointercancel', onUp, true);
  document.addEventListener('keydown', onKey, true);
  // a click inside arrange mode never presses the item's own button
  document.addEventListener('click', (e) => { if (live && e.target.closest && !e.target.closest('.arrbar') && ITEMS.some(([k, sel]) => e.target.closest(sel))) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
