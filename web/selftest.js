/* Tom's Car 0.9.25 (#276) — self-test: is the phone repainting the app dark?
   Draws two tiny squares (white + dark grey) for a moment at the bottom-left corner, asks Android for the real
   screen colour there (PixelCopy). White that comes back dark = the phone forces dark mode on the app →
   window.__darkForced = true and every box switches to the readable dark-grey look. Result kept in localStorage
   so the next start is already right; checked again on every return to the app and every 10 minutes. */
(function () {
  /* 0.9.26 (#301): on Tom's S21 in DeX the 10 px square stayed white while the real Cài Đặt rows, menus and dialogs
     came out black — the phone darkens some parts of the page and not others. So the test now also measures REAL
     light boxes that are on screen (Cài Đặt rows, menus, dialogs, the address box…): the colour the app asked for
     against the colour Android actually shows. A light box that comes back dark = forced dark. Once seen, it stays
     on until the phone's own dark mode is turned off (or Tom picks a choice by hand in Cài Đặt). */
  let busy = 0, els = [], meta = null;
  const rd = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const wr = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  window.__darkForced = rd('tc-dkf') === '1'; window.__dkWhy = rd('tc-dkw') || '';
  const lum = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
  const rgb = (s) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(s || ''); return m ? [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]] : null; };
  function clean() { els.forEach((d) => { try { d.remove(); } catch (e) {} }); els = []; }
  // light, solid, visible boxes the app itself painted (not our probes): where the phone's darkening shows
  function realBoxes() {
    const out = [], W = innerWidth, H = innerHeight;
    const cand = document.querySelectorAll('.setscr .pnl, .setscr .glb, .setscr [class*="srow"], [role="dialog"], [role="menu"], .menu, .dlg, .pnl.glb, .pnl, .glc, .exitdlg, .popm');
    for (const el of cand) { if (out.length >= 8) break; if (el.closest('[data-probe]')) continue;
      const r = el.getBoundingClientRect(); if (r.width < 60 || r.height < 28 || r.right < 0 || r.bottom < 0 || r.left > W || r.top > H) continue;
      const c = rgb(getComputedStyle(el).backgroundColor); if (!c || c[3] < 0.9 || lum(c) < 200) continue;
      const x = Math.max(1, Math.min(W - 2, r.left + 5)), y = Math.max(1, Math.min(H - 2, r.top + r.height / 2));
      const hit = document.elementFromPoint(x, y); if (!hit || !(el === hit || el.contains(hit))) continue;
      if (hit !== el && rgb(getComputedStyle(hit).backgroundColor) && rgb(getComputedStyle(hit).backgroundColor)[3] > 0.1 && hit.textContent) { /* a child paints there — still fine if it is light too */ const hc = rgb(getComputedStyle(hit).backgroundColor); if (lum(hc) < 200) continue; }
      out.push({ x, y, want: c.slice(0, 3), tag: (el.className || el.tagName || '').toString().slice(0, 30) }); }
    return out;
  }
  function run(why) {
    if (busy && Date.now() - busy < 4000) return;
    if (window.__TCPV || !window.TCNative || !document.body || document.hidden) return;
    if (window.__dkF && why !== 'again') return;   // 0.9.27 (#306): no white boxes any more — nothing to measure
    busy = Date.now(); clean();
    const mk = (c, l, w, h, txt) => { const d = document.createElement('div'); d.setAttribute('data-probe', '1');
      d.style.cssText = 'position:fixed;left:' + l + 'px;bottom:0;width:' + w + 'px;height:' + h + 'px;z-index:2147483647;pointer-events:none;background:' + c + ';border:1px solid #DDE3E8;border-radius:12px;font:600 13px sans-serif;color:#1A2630;padding:6px 10px;box-sizing:border-box';
      if (txt) d.textContent = txt; document.body.appendChild(d); els.push(d); return d; };
    // a menu / dialog / Cài Đặt just opened → only the real boxes are measured, nothing is drawn (no flash on screen)
    const only = why === 'open' || why === 'settings' || why === 'home' || why === 'rt';
    const a = only ? null : mk('#FFFFFF', 0, 10, 10), b = only ? null : mk('#2C3339', 10, 10, 10), big = only ? null : mk('#FFFFFF', 20, 180, 44, 'Tự kiểm tra màu');
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
      const boxes = realBoxes();
      if (only && !boxes.length) { busy = 0; return; }
      meta = { boxes, why: why || '', n0: only ? 0 : 3 };
      const syn = only ? [] : (() => { const r = a.getBoundingClientRect(), r2 = b.getBoundingClientRect(), r3 = big.getBoundingClientRect(); return [[r.left + 5, r.top + 5], [r2.left + 5, r2.top + 5], [r3.left + 4, r3.top + r3.height / 2]]; })();
      const pts = syn.concat(boxes.map((q) => [q.x, q.y]));
      try { window.TCNative.call('probe', JSON.stringify({ dpr: window.devicePixelRatio || 1, pts })); } catch (e) { clean(); busy = 0; }
      setTimeout(() => { clean(); }, 1200); setTimeout(() => { busy = 0; }, 3500);
    }, 150)));
  }
  window.tcProbe = function (j) {
    clean(); busy = 0;
    let o = {}; try { o = typeof j === 'string' ? JSON.parse(j) : j; } catch (e) {}
    if (!o.ok || !o.px || !o.px[0]) { window.__probe = { ok: false, why: o.why || 'pixel', at: Date.now() }; return; }
    const M = meta || { boxes: [], n0: 3 }, n0 = M.n0 == null ? 3 : M.n0, prev = window.__probe || {};
    const w = n0 ? o.px[0] : (prev.white || [255, 255, 255]), g = n0 ? (o.px[1] || [0, 0, 0]) : (prev.grey || [44, 51, 57]), bigW = n0 ? (o.px[2] || w) : (prev.big || w);
    const bad = M.boxes.map((q, i) => ({ q, got: o.px[n0 + i] })).filter((z) => z.got && lum(z.got) < 110);   // asked for light, shown dark
    const sq = n0 > 0 && lum(w) < 150, bg = n0 > 0 && lum(bigW) < 150, real = bad.length > 0;
    const forced = sq || bg || real;
    window.__probe = { ok: true, white: w, grey: g, big: bigW, boxes: M.boxes.length, bad: bad.length, badTag: bad.length ? bad[0].q.tag : '', forced, at: Date.now(), test: o.test || 0 };
    try { console.log('[probe] ' + JSON.stringify(window.__probe)); } catch (e) {}
    const was = !!window.__darkForced, D = window.__diag || {};
    let now = was;
    if (forced) { now = true; window.__dkWhy = real ? 'box' : bg ? 'big' : 'square'; }
    // clear only when nothing on screen says dark AND (the earlier finding came from the squares, or the phone's dark mode is now off)
    else if (was && n0 > 0 && (window.__dkWhy === 'square' || window.__dkWhy === 'big' || D.night === false)) now = false;
    window.__darkForced = now; wr('tc-dkf', now ? '1' : '0'); wr('tc-dkw', window.__dkWhy || '');
    const u = window.__ui; if (u && u.setState) u.setState({ dkf: Date.now() });
    if (now && !was && u && u.toast) u.toast('Máy đang ép màu tối lên app — Tom\'s Car tự đổi qua nền xám cho dễ đọc');
  };
  window.tcSelfTest = run; window.tcRealBoxes = realBoxes;
  window.tcDiag = function (j) { try { window.__diag = typeof j === 'string' ? JSON.parse(j) : j; } catch (e) {}
    const D = window.__diag || {}; if (D.night === false && window.__darkForced && window.__dkWhy === 'box') { window.__darkForced = false; wr('tc-dkf', '0'); }
    const u = window.__ui; if (u && u.setState) u.setState({ dkf: Date.now() }); };
  // a menu, dialog or Cài Đặt just opened with light boxes on screen → measure those (at most once every 20 s)
  let lastReal = 0;
  window.tcProbeSoon = function (why) { if (window.__darkForced || Date.now() - lastReal < 20000) return; lastReal = Date.now(); setTimeout(() => run('open'), 700); };
  setTimeout(run, 4500); setTimeout(() => { try { !window.__TCPV && window.TCNative && window.TCNative.call('diag', ''); } catch (e) {} }, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { setTimeout(run, 1500); setTimeout(() => { try { !window.__TCPV && window.TCNative && window.TCNative.call('diag', ''); } catch (e) {} }, 1200); } });
  setInterval(() => run('open'), 600000);
})();
/* 0.9.35 (#417): no words on top of other words, and no words running out of their box. Returns a list of problems (empty = fine).
   Boxes = the bars and buttons on the main screen; two boxes that cover each other, or words that spill out of their box, are reported. */
window.tcOverlapCheck = function () {
  const SEL = ['.samwx', '#tcdevpill', '.gobox', '.tabrow > .tab3', '[data-fly="r"][data-zone] > *', '#tcspp', '#tcbar', '.nvtop', '.arrdone', '#tcchiprow > *', '#tcnavchips > *', '.dimbox:not(.tcdisc) > *', '.etarnd > *', '.navchip', '#tc36rain', '#tc37sugg'];
  const vis = (e) => { if (!e.offsetParent && getComputedStyle(e).position !== 'fixed') return false; const c = getComputedStyle(e); if (c.visibility === 'hidden' || +c.opacity < 0.2 || c.display === 'none') return false; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
  const boxes = []; SEL.forEach((q) => document.querySelectorAll(q).forEach((e) => { if (vis(e) && boxes.indexOf(e) < 0 && !boxes.some((b) => b.contains(e) || e.contains(b))) boxes.push(e); }));
  const name = (e) => (e.getAttribute('aria-label') || e.className || e.id || e.tagName).toString().slice(0, 40);
  const out = [];
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].getBoundingClientRect(), b = boxes[j].getBoundingClientRect();
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w > 3 && h > 3 && w * h > 0.08 * Math.min(a.width * a.height, b.width * b.height)) out.push('chồng: ' + name(boxes[i]) + ' × ' + name(boxes[j]));
  }
  boxes.forEach((bx) => { const B = bx.getBoundingClientRect(); bx.querySelectorAll('span,b,small,strong,div,p,label').forEach((t) => {
    if (!t.childNodes.length || ![...t.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; if (!vis(t)) return;
    const c = getComputedStyle(t); if (c.textOverflow === 'ellipsis' && c.overflow === 'hidden') return;
    for (let q = t; q && q !== bx; q = q.parentElement) if (getComputedStyle(q).position === 'absolute') return;   /* badges hung on purpose outside a box (the speed limit on the speed panel) */
    const r = t.getBoundingClientRect(); if (r.left < B.left - 3 || r.right > B.right + 3 || r.top < B.top - 3 || r.bottom > B.bottom + 3) out.push('tràn: "' + t.textContent.trim().slice(0, 24) + '" ra ngoài ' + name(bx));
    if (t.scrollWidth > t.clientWidth + 2 && c.overflow !== 'visible' && c.textOverflow !== 'ellipsis') out.push('bị cắt: "' + t.textContent.trim().slice(0, 24) + '"');
  }); });
  /* 0.9.36 (#438): inside the music bar too — the disc, the source names, the station buttons and the round buttons never touch */
  const mb = document.getElementById('tcbar');
  if (mb && vis(mb)) { const MB = mb.getBoundingClientRect(), it = [...mb.querySelectorAll('.jbcov, [aria-label="Chọn nguồn nghe"] > button, .jbpre, .jbbtn, .jbsrc')].filter(vis);
    for (let i = 0; i < it.length; i++) { const a = it[i].getBoundingClientRect();
      if (a.left < MB.left - 2 || a.right > MB.right + 2) out.push('thanh nhạc: "' + name(it[i]) + '" lòi ra ngoài');
      const cl = it[i].closest('div[style*="flex: 1"]'); if (cl && cl !== mb) { const C = cl.getBoundingClientRect(); if (a.left < C.left - 1 || a.right > C.right + 1) out.push('thanh nhạc: "' + (it[i].textContent || name(it[i])).trim().slice(0, 16) + '" bị che một phần'); }
      for (let j = i + 1; j < it.length; j++) { const b = it[j].getBoundingClientRect(); if (it[i].contains(it[j]) || it[j].contains(it[i])) continue;
        const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (w > 1 && h > 1) out.push('thanh nhạc chồng: ' + (it[i].textContent || name(it[i])).trim().slice(0, 14) + ' × ' + (it[j].textContent || name(it[j])).trim().slice(0, 14)); } } }
  return out.slice(0, 12);
};
/* 0.9.37 (#459): words on a button are never cut ("…" or clipped) and never hidden — only a long song / station name may end with "…".
   Looks at every button on the main screen bars and inside the music bar. Returns a list of problems (empty = fine). */
window.tcTextCutCheck = function () {
  const out = [], vis = (e) => { if (!e.offsetParent) return false; const c = getComputedStyle(e); if (c.visibility === 'hidden' || +c.opacity < 0.2) return false; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; };
  const roots = ['#tcbar', '.samwx', '#tcdevpill', '.gobox', '.nvtop', '.arrdone', '#tcchiprow', '#tcnavchips', '[data-fly="r"][data-zone]', '.tabrow', '[role="menu"]', '#tc37rp'].map((q) => [...document.querySelectorAll(q)]).flat().filter(vis);
  const seen = new Set();
  roots.forEach((R) => R.querySelectorAll('button').forEach((b) => { if (seen.has(b) || !vis(b)) return; seen.add(b);
    const t = (b.textContent || '').trim(); if (!t || b.querySelector('.mq')) return;
    const c = getComputedStyle(b), clip = c.overflow !== 'visible' || c.textOverflow === 'ellipsis';
    if (clip && b.scrollWidth > b.clientWidth + 1) out.push('chữ nút bị cắt: "' + t.slice(0, 20) + '"');
    const r = b.getBoundingClientRect(); for (let q = b.parentElement; q && q !== document.body; q = q.parentElement) { const qc = getComputedStyle(q); if (qc.overflow === 'visible') continue; const Q = q.getBoundingClientRect();
      if (r.left < Q.left - 1 || r.right > Q.right + 1 || r.top < Q.top - 1 || r.bottom > Q.bottom + 1) { out.push('nút bị che: "' + t.slice(0, 20) + '"'); break; } if (q.id === 'tcbar' || q.id === 'ui') break; }
  }));
  /* the song / station name: if it is too long it must scroll or end with "…", never just stop mid-word */
  document.querySelectorAll('#tcbar .mq').forEach((m) => { if (!vis(m)) return; const w = m.parentElement, c = getComputedStyle(m);
    if (!m.classList.contains('run') && m.scrollWidth > w.clientWidth + 2 && c.textOverflow !== 'ellipsis') out.push('tên bài bị cắt cụt: "' + m.textContent.trim().slice(0, 20) + '"'); });
  return out.slice(0, 10);
};
/* 0.9.36 (#454 / #450): the right-hand buttons stand on the speed panel's centre line, evenly spaced; the tabs stand on the mic's centre line */
window.tcAlignCheck = function () {
  const out = [], vis = (e) => e && e.offsetParent && e.getBoundingClientRect().width > 4, cx = (r) => (r.left + r.right) / 2, k = window.__stageScale || 1;
  const col = document.querySelector('#ui [data-fly="r"][data-zone]'), spp = document.getElementById('tcspp');
  if (col && vis(col)) { const q = document.querySelector('#tcchiprow .chipmore') || document.querySelector('#tcnavchips .qnbtn');
    const items = [q].concat([...col.children]).filter(vis).map((e) => e.getBoundingClientRect());
    const ax = spp && vis(spp) ? cx(spp.getBoundingClientRect()) : (items.length ? cx(items[items.length - 1]) : 0);
    items.forEach((r, i) => { if (Math.abs(cx(r) - ax) > 2 * k) out.push('cột phải: nút ' + (i + 1) + ' lệch ' + Math.round((cx(r) - ax) / k) + ' điểm'); });
    const gaps = []; for (let i = 1; i < items.length; i++) gaps.push(items[i].top - items[i - 1].bottom);
    if (gaps.length > 1) { const mn = Math.min(...gaps), mx = Math.max(...gaps); if (mx - mn > 2.5 * k) out.push('cột phải: khoảng cách không đều (' + Math.round(mn / k) + '–' + Math.round(mx / k) + ')'); if (mn < 3 * k) out.push('cột phải: nút sát nhau'); } }
  const mic = document.getElementById('tcasb'), tabs = [...document.querySelectorAll('.tabrow > .tab3')].filter(vis);
  if (vis(mic) && tabs.length) { const ax = cx(mic.getBoundingClientRect()); tabs.forEach((t, i) => { const r = t.getBoundingClientRect(); if (Math.abs(cx(r) - ax) > 2 * k) out.push('tab ' + (i + 1) + ' lệch trục mic ' + Math.round((cx(r) - ax) / k) + ' điểm'); });
    const last = tabs[tabs.length - 1].getBoundingClientRect(), m = mic.getBoundingClientRect(); if (last.bottom > m.top - 3 * k) out.push('tab đè lên nút mic'); }
  return out.slice(0, 10);
};
/* emulator check (tools/darktest.sh): walk the main screens, one every 7 s, and log each step */
window.tcTour = function (arg) {
  /* 0.9.36: no "what's new" sheet over the emulator screenshots */
  window.__tcTourOn = true; try { localStorage.setItem('tc-new37seen', '1'); } catch (e) {} { const nd = document.getElementById('tc36new'); if (nd) nd.remove(); }
  const u = window.__ui; if (!u) return;
  const A = String(arg || 'full');
  // 0.9.29: the basic checks every build must pass (car arrow, "Về vị trí xe", route preview, driving view, music)
  if (A === 'basic') {
    const N = window.NAV, tcnB = (a, b) => { try { if (window.TCN) window.TCN.call(a, b == null ? '' : String(b)); } catch (e) {} };
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const dm = (a, b) => (a && b) ? Math.hypot((a[0] - b[0]) * 111000, (a[1] - b[1]) * 111000 * Math.cos(a[0] * Math.PI / 180)) : 1e9;
    const chk = (name, ok, det) => console.log('[check] ' + name + ' ' + (ok ? 'PASS' : 'FAIL') + ' ' + (det || ''));
    let i = 0; const mark = (n) => console.log('[tour] ' + (i++) + ' ' + n);
    (async () => {
      try { u.setState({ boot: null, scr: 'home', mpOpen: false }); } catch (e) {}
      let car = null; for (let t = 0; t < 40 && !car; t++) { await sleep(500); car = N && N.debug ? N.debug().cur : null; }
      chk('car-arrow', !!car && !!N.carPos(), car ? car.map((x) => x.toFixed(4)).join(',') : 'no position'); mark('b-car'); await sleep(4000);
      N.flyTo([-37.65, 144.95], 12); await sleep(2000); N.locate(null, true); await sleep(4500);
      { const ov = window.tcOverlapCheck(); chk('no-text-overlap-home', ov.length === 0, ov.length ? ov.join(' | ') : 'ok'); }
      { const al = window.tcAlignCheck(); chk('buttons-aligned-home', al.length === 0, al.length ? al.join(' | ') : 'ok'); }
      let c = N.mapCenter(), z = N.debug().zoom; chk('locate', dm(c, car) < 200 && z >= 14.5, Math.round(dm(c, car)) + ' m, zoom ' + z.toFixed(1)); mark('b-locate'); await sleep(3000);
      /* 0.9.37: the map has a picture (not blank) */
      { let md = N.mapDebug(); for (let t = 0; t < 20 && !(md.feats > 0 || md.tiles > 0); t++) { await sleep(500); md = N.mapDebug(); }
        chk('map-has-picture', md.shown && (md.feats > 0 || md.tiles > 0), md.engine + ' ' + md.style + ' features ' + md.feats + ' tiles ' + md.tiles + ' ' + md.w + 'x' + md.h); }
      try { await N.plan([{ name: 'Vị trí của Tom', lat: car[0], lon: car[1] }, { name: 'Caroline Springs Square', lat: -37.7286, lon: 144.7405 }], { name: 'Caroline Springs Square' }); } catch (e) {}
      await sleep(6000); chk('route-preview', !!(N.st.route && !N.st.active), N.st.route ? Math.round(N.st.route.dist) + ' m' : (N.st.err || 'no route')); mark('b-preview'); await sleep(3000);
      chk('route-drawn', N.mapDebug().route, 'route line on the map: ' + N.mapDebug().route);
      /* 0.9.37 (#473): other ways drawn in their own colours, labels never on top of each other */
      { let ad = N.altDebug(); for (let t = 0; t < 24 && ad.drawn < 1; t++) { await sleep(500); ad = N.altDebug(); }
        const L = ad.labels; let ovl = 0; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const w = Math.min(L[i][2], L[j][2]) - Math.max(L[i][0], L[j][0]), h = Math.min(L[i][3], L[j][3]) - Math.max(L[i][1], L[j][1]); if (w > 2 && h > 2) ovl++; }
        chk('other-routes-drawn', ad.drawn >= 1 && ovl === 0, ad.drawn + ' other ways, ' + L.length + ' labels, ' + ovl + ' overlapping'); mark('b-alts'); await sleep(4500); }
      /* 0.9.37 (#472): two drives the same way → the third preview offers "⭐ quen" */
      { let okH = false, det = ''; try { const R0 = N.st.route, D = [-37.7286, 144.7405]; N._habReset(); N._habLearn(R0.pts, D, 'test'); N._habReset(); const n = N._habLearn(R0.pts, D, 'test'); N._habReset();
          await N.plan([{ name: 'Vị trí của Tom', lat: car[0], lon: car[1] }, { name: 'Caroline Springs Square', lat: D[0], lon: D[1] }], { name: 'Caroline Springs Square' });
          for (let t = 0; t < 24 && !okH; t++) { await sleep(500); okH = (N.st.alts || []).some((r) => r.hab); }
          det = 'learned n=' + n + ', ⭐ in preview: ' + okH; const Lh = N.habList(); const ix = Lh.findIndex((h) => Math.abs(h.d[0] - D[0]) < 0.003 && Math.abs(h.d[1] - D[1]) < 0.003); if (ix >= 0) N.habDel(ix); } catch (e) { det = 'error ' + e; }
        chk('habit-route-offered', okH, det); mark('b-habit'); await sleep(4500); }
      /* 0.9.37: changing the map style (Địa Hình, Vệ Tinh, back to Liberty) keeps a picture on the map */
      { const want = { topo: 'topo', sat: 'sat', auto: '' }, bad = [];
        for (const st of ['topo', 'sat', 'auto']) { try { u.setS('mapStyle', st); } catch (e) {} let md = N.mapDebug(); for (let t = 0; t < 16; t++) { await sleep(500); md = N.mapDebug(); if ((!want[st] || md.style === want[st]) && (md.feats > 0 || md.tiles > 0 || md.rasterOk)) break; }
          if ((want[st] && md.style !== want[st]) || !(md.feats > 0 || md.tiles > 0 || md.rasterOk)) bad.push(st + '→' + md.style + ' f' + md.feats + ' t' + md.tiles + ' err' + md.tileErr);
          if (st !== 'auto') { mark('b-style-' + st); await sleep(4500); } }
        chk('map-style-switch', bad.length === 0, bad.length ? bad.join(' | ') : 'topo, sat, liberty ok'); }
      /* 0.9.37: the old picture map (used when the vector map cannot load) shows the map and the route */
      { let okL = false, det = ''; try { N.__rebuild('old'); let md = N.mapDebug(); for (let t = 0; t < 24; t++) { await sleep(500); md = N.mapDebug(); if (md.engine === 'old' && md.tiles > 0 && md.route) break; }
          okL = md.engine === 'old' && md.tiles > 0 && md.route; det = md.engine + ' tiles ' + md.tiles + ' route ' + md.route; mark('b-old-map'); await sleep(4500);
          N.__rebuild(''); for (let t = 0; t < 24; t++) { await sleep(500); if (N.mapDebug().engine === 'gl' && N.mapDebug().feats > 0) break; } det += ' · back to ' + N.mapDebug().engine; } catch (e) { det = 'error ' + e; }
        chk('map-fallback-leaflet', okL, det); }
      N.locate(null, true); await sleep(4500); c = N.mapCenter(); z = N.debug().zoom;
      chk('locate-while-preview', dm(c, car) < 200 && z >= 14.5, Math.round(dm(c, car)) + ' m, zoom ' + z.toFixed(1)); mark('b-prev-locate'); await sleep(3000);
      N.locate(null, true); await sleep(3000); const z2 = N.debug().zoom; chk('second-tap-shows-route', !N.following() && z2 < z, 'zoom ' + z2.toFixed(1)); mark('b-prev-fit'); await sleep(2000);
      try { N.start(); } catch (e) {} await sleep(8000); c = N.mapCenter();
      chk('driving-view-follows-car', N.st.active && N.following() && dm(c, car) < 400, 'active ' + N.st.active + ', ' + Math.round(dm(c, car)) + ' m'); mark('b-nav'); await sleep(3000);
      { const ov = window.tcOverlapCheck(); chk('no-text-overlap-driving', ov.length === 0, ov.length ? ov.join(' | ') : 'ok'); }
      { const al = window.tcAlignCheck(); chk('buttons-aligned-driving', al.length === 0, al.length ? al.join(' | ') : 'ok'); }
      try { N.cancel(); } catch (e) {}
      tcnB('mus', JSON.stringify({ cmd: 'radioPlay', name: 'SBS Tiếng Việt (SBS Radio 1)', url: 'https://sbs-ice.streamguys1.com/sbs1-sbs-web' }));
      let pl = false; for (let t = 0; t < 30 && !pl; t++) { await sleep(500); const L = u.state.live || {}; pl = !!(L.media && L.media.playing); }
      chk('music-plays', pl, pl ? 'SBS playing' : 'not playing after 15 s'); mark('b-music'); await sleep(3000);
      /* 0.9.37 (#459): the music bar while a station plays (record + heart buttons shown) — nothing cut, nothing on top of anything */
      { const ov = window.tcOverlapCheck().concat(window.tcTextCutCheck()); chk('music-bar-radio', pl && ov.length === 0, !pl ? 'music not playing' : (ov.length ? ov.join(' | ') + ' · ' + (window.__tc37d || '') : 'ok · ' + (window.__tc37d || ''))); }
      /* 0.9.35 (#402): the head unit sends Dừng then Phát (the way Tom's Sony does) while driving — the music must not stop at all */
      let ok8 = pl, n8 = 0; if (pl) { tcnB('mus', JSON.stringify({ cmd: 'testExtKeys' })); for (let t = 0; t < 28; t++) { await sleep(250); const L = u.state.live || {}; if (!(L.media && L.media.playing)) { ok8 = false; n8++; } } }
      chk('headunit-stop-play-ignored', ok8, ok8 ? 'kept playing 7 s' : (pl ? 'stopped ' + n8 + ' times' : 'music not playing'));  mark('b-ext'); await sleep(2000);
      /* 0.9.36 (#443): Tom presses Dừng in the app, then the head unit sends Phát (Tom's Sony did that on 15/12) — the music must stay stopped */
      let ok9 = pl, n9 = 0; if (pl) { tcnB('mus', JSON.stringify({ cmd: 'pause' })); await sleep(1500); tcnB('mus', JSON.stringify({ cmd: 'testExtPlay' }));
        for (let t = 0; t < 24; t++) { await sleep(250); const L = u.state.live || {}; if (L.media && L.media.playing) { ok9 = false; n9++; } } }
      chk('pause-stays-paused', ok9, ok9 ? 'stayed stopped 6 s after the head unit sent Phát' : (pl ? 'played again (' + n9 + ' samples)' : 'music not playing')); mark('b-pause'); await sleep(1500);
      tcnB('mus', JSON.stringify({ cmd: 'pause' }));
      /* 0.9.37 (#459): every other music bar state, shown with a stand-in for what is playing (long names on purpose) */
      const FK = [['radio-long', { builtin: true, kind: 'radio', station: 'ABC Radio Melbourne 774 AM Trực Tiếp', title: 'ABC Radio Melbourne 774 AM Trực Tiếp', playing: true, rfav: true }, 'radio'],
        ['music', { builtin: true, kind: 'track', title: 'Hạ Trắng (Live at Sydney Opera House 2019)', artist: 'Khánh Ly', playing: true, dur: 240000, pos: 60000 }, 'music'],
        ['podcast', { builtin: true, kind: 'podcast', title: 'SBS Việt ngữ — Bản tin thời sự tối thứ Năm', artist: 'SBS Vietnamese', playing: true, dur: 1500000, pos: 300000 }, 'podcast']];
      for (const [nm, md, src] of FK) { window.__tcMediaFake = md; window.__tcPlaySrc = src; try { u.setState({ src: src, tick37: Date.now() }); } catch (e) {} await sleep(2500);
        const ov = window.tcOverlapCheck().concat(window.tcTextCutCheck()); chk('music-bar-' + nm, ov.length === 0, (ov.length ? ov.join(' | ') : 'ok') + ' · ' + (window.__tc37d || '')); mark('b-bar-' + nm); await sleep(2500); }
      window.__tcMediaFake = null;
      /* 0.9.38 (#488): the 4 raised styles of the 3 top bars — nothing cut, nothing on top of anything */
      { const bad = []; for (const tb of ['card', 'strip', 'chrome', 'two']) { try { u.setS('topBox', tb); } catch (e) {} await sleep(1800); const ov = window.tcOverlapCheck().concat(window.tcTextCutCheck()); if (ov.length) bad.push(tb + ': ' + ov.join(' | ')); }
        chk('top-bars-styles', bad.length === 0, bad.length ? bad.join(' · ') : 'card, strip, chrome, two ok'); mark('b-topbox-two'); await sleep(4500); try { u.setS('topBox', 'pill'); } catch (e) {} }
      /* 0.9.38 (#476 #477): the 6 new bar colours: white words keep contrast ≥ 4.5 at 40 %, 70 % and 100 %, day and night */
      { const out = [], bad = []; for (const k of ['k1', 'k2', 'k3', 'k4', 'k5', 'k6']) { let mn = 99; for (const op of [0.4, 0.7, 1]) for (const nt of [false, true]) { const r = window.tcBarContrast(k, op, nt); if (r < mn) mn = r; } out.push(k + ' ' + mn); if (mn < 4.5) bad.push(k + ' ' + mn); }
        try { u.setS('barCol', 'k3'); u.setS('boxOp', 45); } catch (e) {} await sleep(1500);
        const lo = document.body.classList.contains('bx38lo'), dim = document.body.classList.contains('bx38dim') || /tod-(night|dusk)/.test(document.body.className), op = parseFloat(document.body.style.getPropertyValue('--bxop')) || 1;
        const ov = window.tcOverlapCheck().concat(window.tcTextCutCheck());
        chk('bar-colors-contrast', bad.length === 0 && op < 0.5 && lo && dim && ov.length === 0, 'lowest per colour: ' + out.join(', ') + ' · slider 45% → --bxop ' + op + (ov.length ? ' · ' + ov.join(' | ') : ''));
        try { u.setS('barCol', 'blue'); u.setS('boxOp', 100); } catch (e) {} await sleep(800); }
      /* 0.9.38 (#481): no idle screen while Cài Đặt is open (and it does come on the home screen, so the test is real) */
      { let inSet = null, onHome = null; try { u.setS('idleOn', true); u.setS('idleMin', 1); u.__busyAt = 0; u.setState({ scr: 'settings', grp: 'gd', last: Date.now() - 300000, idleOn: false, clkBig: false, mpOpen: false }); await sleep(3000); inSet = !!window.__idleOn;
          u.__busyAt = 0; u.setState({ scr: 'home', last: Date.now() - 300000, mpOpen: false }); for (let t = 0; t < 40 && !document.getElementById('tcidle'); t++) await sleep(100); await sleep(150); onHome = !!window.__idleOn;
          var why = 'edit open ' + (window.__tcEditOpen && window.__tcEditOpen()) + ', route ' + !!(N.st && (N.st.active || N.st.route)) + ', speed ' + ((u.state.live || {}).speed || 0) + ', idleOn ' + (u.state.set || {}).idleOn; { const bx = document.getElementById('tcidle'), L = document.getElementById('tcidleL'); if (bx && L) { const r = bx.getBoundingClientRect(); chk('idle-fits-screen', r.width <= L.clientWidth + 2 && r.height <= L.clientHeight + 2 && r.left > -12 && r.top > -12, 'right after it opens: ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' in ' + L.clientWidth + 'x' + L.clientHeight); } }
          mark('b-idle-home'); await sleep(4500); } catch (e) {}
        try { if (window.__idleClose) window.__idleClose(); u.setS('idleMin', 3); } catch (e) {}
        chk('idle-not-in-settings', inSet === false && onHome === true, 'in Cài Đặt: ' + inSet + ' · on the home screen: ' + onHome + (onHome ? '' : ' · ' + (typeof why !== 'undefined' ? why : ''))); await sleep(1500); }
      /* 0.9.38 (#479 #480): the 3D sky and the big globe draw a picture */
      for (const [nm, st] of [['idle-sky-3d', 'sky'], ['idle-globe', 'g3m1']]) { let det = 'no picture'; try { u.setS('idleLayout', st); u.setState({ idleOn: true, idleAt: Date.now() }); await sleep(4500);
          const cv = document.querySelector('#tcidle canvas.i5cv'); if (cv) { const g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; let mn = 255, mx = 0; for (let p = 0; p < d.length; p += 4 * 997) { const v = (d[p] + d[p + 1] + d[p + 2]) / 3; if (v < mn) mn = v; if (v > mx) mx = v; } det = cv.width + 'x' + cv.height + ' range ' + Math.round(mn) + '–' + Math.round(mx); chk(nm, mx - mn > 40, det); } else chk(nm, false, det); } catch (e) { chk(nm, false, 'error ' + e); }
        mark('b-' + nm); await sleep(4500); try { if (window.__idleClose) window.__idleClose(); } catch (e) {} await sleep(800); }
      try { u.setS('idleLayout', 'htc'); } catch (e) {}
      /* 0.9.38 (#484 #485 #486 #487): radio panel — tabs on 2 lines without arrows, Việt Hải Ngoại in 3 groups with counts, logos */
      { try { u.setState({ src: 'radio', mpOpen: true, mpTab: 'vno', boot: null }); } catch (e) {} let L = null;
        for (let t = 0; t < 30 && !L; t++) { await sleep(500); const M = u.state.musL || {}; for (const k in M) if (k.indexOf('"tab":"vno"') >= 0 && Array.isArray(M[k]) && M[k].length) L = M[k]; }
        const H = (L || []).filter((r) => r.hdr), names = H.map((r) => r.t + ' ' + r.cnt).join(', '), okG = H.length === 3 && H.every((r) => r.cnt > 0) && /ÚC/.test(names) && /MỸ/.test(names) && /QUỐC TẾ/.test(names);
        const strip = document.querySelector('#tcmp .mprow[data-hdr="1"]'), bgc = strip ? getComputedStyle(strip).backgroundColor : '';
        const ar = document.getElementById('tc33ar'), arOn = !!(ar && ar.offsetParent && getComputedStyle(ar).display !== 'none'), tabs = document.querySelector('#tcmp .mptabs'), wrap = tabs ? getComputedStyle(tabs).flexWrap : '';
        const ov = window.tcOverlapCheck().concat(window.tcTextCutCheck());
        chk('radio-overseas-groups', okG && /251, 176, 64/.test(bgc), (names || 'no list') + ' · strip ' + bgc); chk('radio-tabs-no-arrows', !arOn && wrap === 'wrap' && ov.length === 0, 'arrows ' + arOn + ', wrap ' + wrap + (ov.length ? ' · ' + ov.join(' | ') : ''));
        mark('b-radio-vno'); await sleep(4500);
        let VN = null; try { u.setState({ mpTab: 'vn' }); } catch (e) {} for (let t = 0; t < 20 && !VN; t++) { await sleep(500); const M = u.state.musL || {}; for (const k in M) if (k.indexOf('"tab":"vn"') >= 0 && Array.isArray(M[k]) && M[k].length) VN = M[k]; }
        const all = []; const M = u.state.musL || {}; for (const k in M) if (k.indexOf('radioList') >= 0 && Array.isArray(M[k])) M[k].forEach((r) => { if (r && !r.hdr && r.n && !r.web && all.every((x) => x.n !== r.n)) all.push(r); });
        const withL = all.filter((r) => r.img).length, missing = all.filter((r) => !r.img).map((r) => r.n).slice(0, 25);
        chk('radio-logos', withL > 0 && withL >= all.length * 0.5, withL + ' / ' + all.length + ' stations shown have a logo' + (missing.length ? ' · missing: ' + missing.join(', ') : ''));
        /* #483: drag the panel by ⠿⠿, it stays on screen, double tap puts it back */
        let det = 'no handle', okD = false; const h = document.querySelector('#tcmp .p38h'), P = document.getElementById('tcmp');
        if (h && P) { const r0 = P.getBoundingClientRect(), hb = h.getBoundingClientRect(), x = hb.left + hb.width / 2, y = hb.top + hb.height / 2;
          const ev = (t, cx, cy) => h.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: cx, clientY: cy, pointerId: 7, pointerType: 'mouse', isPrimary: true }));
          ev('pointerdown', x, y); for (let s2 = 1; s2 <= 6; s2++) { document.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: x - s2 * 400, clientY: y + s2 * 300, pointerId: 7 })); await sleep(40); } document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7 })); await sleep(600);
          const r1 = P.getBoundingClientRect(), inside = r1.left >= 0 && r1.top >= 0 && r1.right <= innerWidth + 1 && r1.bottom <= innerHeight + 1, moved = Math.abs(r1.left - r0.left) > 20;
          mark('b-panel-moved'); await sleep(4500); const hb2 = h.getBoundingClientRect(); ev('pointerdown', hb2.left + 5, hb2.top + 5); document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7 })); await sleep(120); ev('pointerdown', hb2.left + 5, hb2.top + 5); document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7 })); await sleep(700);
          const r2 = P.getBoundingClientRect(), back = Math.abs(r2.left - r0.left) < 3 && Math.abs(r2.top - r0.top) < 3;
          okD = moved && inside && back; det = 'moved ' + moved + ', kept on screen ' + inside + ' (' + Math.round(r1.left) + ',' + Math.round(r1.top) + ',' + Math.round(r1.right) + ',' + Math.round(r1.bottom) + ' in ' + innerWidth + 'x' + innerHeight + '), double tap back ' + back; }
        chk('panel-drag', okD, det); try { u.setState({ mpOpen: false }); } catch (e) {} await sleep(1000); }
      /* 0.9.38 (#489 #497): map pieces along a route are fetched ahead (kept by the phone), and the data date is known */
      { let r = null; try { r = await window.tcVecPrefetch([[-37.7445, 144.7352], [-37.7286, 144.7405], [-37.70, 144.80]], 'test'); } catch (e) {}
        chk('offline-map-prefetch', !!(r && r.total > 0 && r.bad <= r.total * 0.1), r ? r.total + ' pieces, ' + r.bad + ' failed, ' + r.s + ' s' : 'did not run'); chk('map-data-date', /\d\d\/\d\d\/\d{4}/.test(window.tcMapDates()), window.tcMapDates()); }
      mark('end');
    })();
    return;
  }
  const S = [['home', {}], ['go', { goOpen: true }], ['ws', { goOpen: false, wsOpen: true }], ['rt', { wsOpen: false, scr: 'rt', rtFuelList: true }], ['rt-more', { rtMore: true }], ['search', { rtMore: false, scr: 'search' }],
    ['settings', { scr: 'settings', grp: 'gd' }, ['setAdv', true]], ['set-gt', { grp: 'gt' }], ['exit', { scr: 'home', exitOpen: true }], ['mus-now', { exitOpen: false, mpOpen: true, src: 'radio', mpTab: 'near' }], ['mus-vnh', { mpTab: 'vnh' }],
    ['mus-log', { mpTab: 'plog' }], ['map-topo', { mpOpen: false, scr: 'home' }, ['mapStyle', 'topo']], ['map-xl', {}, ['mapText', 'xl']],
    ['rd-sign', {}, ['roadPill', 'sign']], ['mp-card', {}, ['mpLook', 'card']],
    ['idle-3d', { idleOn: true, idleAt: Date.now() }, ['idle3d', 'retro']], ['end', { idleOn: false, scr: 'home' }, ['mapStyle', 'auto']]];
  const RESET = [['roadPill', 'blue'], ['mpLook', 'sam'], ['idleLayout', '3d'], ['idle3d', 'modern'], ['mapText', 'l'], ['mapStyle', 'auto'], ['setAdv', false]];
  const list = A === 'short' ? S.filter((s) => ['home', 'go', 'settings', 'end'].indexOf(s[0]) >= 0) : S;
  try { u.setState({ boot: null }); } catch (e) {}
  let i = 0;
  const step = () => { if (i >= list.length) return; const s = list[i]; try { if (s[2]) u.setS(s[2][0], s[2][1]); u.setState(s[1]); } catch (e) {}
    if (s[0] === 'end') RESET.forEach((r) => { try { u.setS(r[0], r[1]); } catch (e) {} });
    console.log('[tour] ' + i + ' ' + s[0]); i++; setTimeout(step, 7000); };
  setTimeout(step, 1500);
};
