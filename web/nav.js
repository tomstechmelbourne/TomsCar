/* Tom's Car 0.9.9 — full-screen map + turn-by-turn navigation (OpenStreetMap data).
   Map tiles: CARTO / OpenTopoMap / Esri. Search: Photon (komoot). Routing: OSRM. Cameras & schools: Overpass.
   Everything Tom's Car remembers (places, trips, parking) stays in this phone (localStorage / IndexedDB). */
(() => {
  'use strict';
  const NAV = window.NAV = { st: { active: false, route: null, alts: [], preview: null, dest: null, wps: [], said: {} }, ver: 1 };
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const RAD = Math.PI / 180, ER = 6371000;
  const dist = (a, b) => { const dLa = (b[0] - a[0]) * RAD, dLo = (b[1] - a[1]) * RAD; const s = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.sin(dLo / 2) ** 2; return 2 * ER * Math.asin(Math.min(1, Math.sqrt(s))); };
  NAV.dist = dist;
  const segProj = (p, a, b) => {
    const kx = Math.cos(p[0] * RAD) * ER * RAD, ky = ER * RAD;
    const ax = (a[1] - p[1]) * kx, ay = (a[0] - p[0]) * ky, bx = (b[1] - p[1]) * kx, by = (b[0] - p[0]) * ky;
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy; let t = l2 ? -(ax * dx + ay * dy) / l2 : 0; t = Math.max(0, Math.min(1, t));
    return { d: Math.hypot(ax + t * dx, ay + t * dy), t };
  };
  // 0.9.15 (#145): "Quẹo trái vô§Taylors Road" — the part before § is the Southern voice (clips or Vietnamese TTS),
  // the road name after it is read by an English voice (Australian names read badly in Vietnamese)
  const stepSay = (st) => { if (VEN()) return st.tEn || st.text; if (EN() && st.tVi) return st.tVi; if (st.road && st.pre) return st.pre + '§' + st.road; return (NAV.cfg && NAV.cfg.clip && st.plain) ? st.plain : st.text; };
  // 0.9.17 (#163): road names are spoken in full and with capitals ("princes fwy" → "Princes Freeway"),
  // so the voice does not spell out "f-w-y" or read a lower-case name like an ordinary word
  const ROADW = { fwy: 'Freeway', frwy: 'Freeway', hwy: 'Highway', rd: 'Road', st: 'Street', ave: 'Avenue', av: 'Avenue', dr: 'Drive', pde: 'Parade', cres: 'Crescent', cr: 'Crescent', ct: 'Court', pl: 'Place', bvd: 'Boulevard', blvd: 'Boulevard', bvde: 'Boulevard', tce: 'Terrace', cct: 'Circuit', gr: 'Grove', gve: 'Grove', esp: 'Esplanade', mwy: 'Motorway', hts: 'Heights', ln: 'Lane', cl: 'Close', sq: 'Square', wy: 'Way', tfwy: 'Tollway', bypass: 'Bypass', rdwy: 'Roadway' };
  const ROADT = 'Freeway|Highway|Road|Street|Avenue|Drive|Parade|Crescent|Court|Place|Boulevard|Terrace|Circuit|Grove|Esplanade|Motorway|Heights|Lane|Close|Square|Way|Tollway|Bypass|Link|Ring Road|Roadway';
  const STOPW = /^(theo|vao|ra|len|xuong|qua|di|tren|toi|con|co|la|khi|sau|roi|then|onto|into|the|on|to|at|via|keep|take|exit|left|right|and|turn|continue|and|of|in|metres|mét|phía)$/i;
  const spk = (t) => { t = String(t || '');
    t = t.replace(/(?<![\p{L}\p{N}])([A-Za-z]{2,5})(?![\p{L}\p{N}])(?!\.?\s+\p{Lu})/gu, (w, a) => { const k = a.toLowerCase(); return ROADW[k] && (a === k || a[0] === a[0].toUpperCase()) ? ROADW[k] : w; });
    t = t.replace(new RegExp('((?:(?<![\\p{L}\\p{N}])[a-z][a-z\'-]*\\s+){1,3})(' + ROADT + ')(?![\\p{L}])', 'gu'), (all, words, type) => {
      const ws = words.trim().split(/\s+/); let i = ws.length; while (i > 0 && !STOPW.test(ws[i - 1])) i--;
      return ws.slice(0, i).concat(ws.slice(i).map((w) => w[0].toUpperCase() + w.slice(1))).join(' ') + ' ' + type; });
    return t; };
  NAV.spk = spk;
  const destPt = (p, brg, m) => { const R0 = 6371000, b = brg * Math.PI / 180, la = p[0] * Math.PI / 180, lo = p[1] * Math.PI / 180, d = m / R0;
    const la2 = Math.asin(Math.sin(la) * Math.cos(d) + Math.cos(la) * Math.sin(d) * Math.cos(b)); const lo2 = lo + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la), Math.cos(d) - Math.sin(la) * Math.sin(la2));
    return [la2 * 180 / Math.PI, lo2 * 180 / Math.PI]; };
  // 0.9.17 (#169): lane arrows for a turn — OSRM/HERE give them on the turn's crossing ({indications:[...], valid})
  const laneInfo = (s, prev) => {
    // 0.9.22 (#248): every lane keeps all its arrows; the lanes come from the road the car is on before the turn (the freeway), not from
    // a crossing after it (the end of the exit ramp, where M80 → Princes Fwy showed "1 left, 1 right" instead of the 2 right lanes);
    // and a sign whose lit lanes point the other way from the turn is not shown at all
    const side = /right/.test(s.maneuver.modifier || '') ? 'right' : /left/.test(s.maneuver.modifier || '') ? 'left' : '';
    const mk = (x) => x.lanes.map((l) => { const ind = (l.indications && l.indications.length ? l.indications : ['straight']).map((t) => t === 'none' ? 'straight' : t);
      const pickI = l.valid ? (ind.find((t) => side && t.indexOf(side) >= 0) || ind.find((t) => t === 'straight') || ind[0]) : ind[0];
      return { ind: pickI, all: ind, ok: !!l.valid }; });
    const useful = (x) => x && x.lanes && x.lanes.length >= 2 && x.lanes.some((l) => l.valid) && !x.lanes.every((l) => l.valid);
    const x0 = (s.intersections || [])[0]; let best = useful(x0) ? x0 : null;
    // approach: crossings on the step before, within the last 1 km, with more lanes than the turn point itself
    const P = prev && prev.intersections, pg = prev && prev.geometry && prev.geometry.coordinates;
    if (P && P.length && pg && pg.length > 1 && s.maneuver.location) { const end = s.maneuver.location;
      for (let i = P.length - 1; i >= 0; i--) { const y = P[i]; if (!y.location || dist([y.location[1], y.location[0]], [end[1], end[0]]) > 1000) break;
        if (useful(y) && (!best || y.lanes.length > best.lanes.length)) best = y; } }
    if (!best) return (x0 && x0.lanes && x0.lanes.length >= 2) ? mk(x0) : null;
    const L = mk(best);
    if (side) { const bad = L.some((l) => l.ok && l.ind.indexOf(side === 'right' ? 'left' : 'right') >= 0 && l.all.every((t) => t.indexOf(side) < 0 && t !== 'straight'));
      const okIdx = L.map((l, i) => l.ok ? i : -1).filter((i) => i >= 0), mid = (L.length - 1) / 2;
      const wrongSide = okIdx.length && (side === 'right' ? okIdx.every((i) => i < mid) : okIdx.every((i) => i > mid));
      if (bad || wrongSide) return null; }
    return L; };
  const say = (t) => { t = spk(t); if (NAV.logEvt) NAV.logEvt('say', t); try { if (window.TCN && !(NAV.cfg && NAV.cfg.mute)) window.TCN.call('say', t); } catch (e) {} };
  const toast = (t) => { if (window.__ui && window.__ui.toast) window.__ui.toast(t); };
  const redraw = () => { if (window.__ui) window.__ui.setState({ navAt: Date.now() }); };
  NAV.cfg = LS.get('tc-navcfg', { mute: false, rotate: false, avoid: [], histOff: false, cams: true });
  NAV.setCfg = (k, v) => { NAV.cfg[k] = v; LS.set('tc-navcfg', NAV.cfg); redraw(); };
  // ---- 0.9.13: "Ghi chuyến đi" — every GPS fix + what the app made of it, kept in this phone until Tom sends it ----
  const REC = { t0: Date.now(), rows: [], ev: [] }; NAV._REC = REC;   // test hook
  // 0.9.14 (#129): recordings live in IndexedDB, not localStorage — a long recording had filled the small localStorage
  // space, so Settings (map style…) could no longer be saved and came back old after a restart
  const recDb = new Promise((res) => { try { const r = indexedDB.open('tc-rec', 1); r.onupgradeneeded = () => r.result.createObjectStore('r'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } });
  const recGet = (k) => recDb.then((d) => d ? new Promise((res) => { try { const q = d.transaction('r').objectStore('r').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }) : null);
  const recPut = (k, v) => recDb.then((d) => { if (d) try { d.transaction('r', 'readwrite').objectStore('r').put(v, k); } catch (e) {} });
  let recPrev = null;
  try { const old = localStorage.getItem('tc-drive-cur') || localStorage.getItem('tc-drive-prev'); localStorage.removeItem('tc-drive-cur'); localStorage.removeItem('tc-drive-prev'); if (old) recPut('cur', old); } catch (e) {}
  recGet('cur').then((v) => { if (v) { recPrev = v; recPut('prev', v); } else recGet('prev').then((p) => { recPrev = p; }); });
  let recT = 0;
  const recSave = (force) => { if (!force && Date.now() - recT < 30000) return; recT = Date.now(); recPut('cur', JSON.stringify(REC)); };
  const r1 = (x, k) => x == null || isNaN(x) ? null : Math.round(x * k) / k;
  NAV.logEvt = (k, v) => { if (!NAV.cfg.rec) return; REC.ev.push([r1((Date.now() - REC.t0) / 1000, 10), k, v == null ? '' : String(v).slice(0, 160)]); if (REC.ev.length > 4000) REC.ev.shift(); };
  NAV.recFix = (f) => {
    if (!NAV.cfg.rec) return; const S = NAV.st;
    REC.rows.push([r1((Date.now() - REC.t0) / 1000, 10), r1(f.lat, 1e6), r1(f.lon, 1e6), r1(f.spd, 10), r1(f.brg, 1), r1(f.acc, 1), S.active ? 1 : 0, S.idx || 0, r1(S.along, 1), S.offRoute ? 1 : 0, S.rerouting ? 1 : 0,
      r1(Car.brg, 1), r1(GLM && map ? map.gl.getBearing() : -Rot.view, 1), follow ? 1 : 0, r1(GLM && map ? map.gl.getPitch() : 0, 1), NAV.lowFx ? 1 : 0]);
    if (REC.rows.length > 4 * 3600) REC.rows.shift(); recSave();
  };
  NAV.recInfo = () => ({ min: Math.round(REC.rows.length / 60), ev: REC.ev.length });
  NAV.recExport = (meta) => { recSave(true); let prev = null; try { prev = recPrev ? JSON.parse(recPrev) : null; } catch (e) {}
    return JSON.stringify(Object.assign({ v: 1, t0: new Date(REC.t0).toISOString(), engine: NAV.engine, here: !!NAV.cfg.hereKey,
      cols: ['t', 'lat', 'lon', 'spd', 'gpsBrg', 'acc', 'nav', 'idx', 'along', 'off', 'rerouting', 'carBrg', 'mapBrg', 'follow', 'pitch', 'lowFx'], rows: REC.rows, ev: REC.ev, prev }, meta || {})); };

  // ---- 0.9.20 (#220): every drive is kept as its own trip for 14 days (30 with ⚑/⚠, for good with ⭐), whatever the app restarts ----
  const tripDb = new Promise((res) => { try { const r = indexedDB.open('tc-trips', 1); r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('m')) d.createObjectStore('m'); if (!d.objectStoreNames.contains('r')) d.createObjectStore('r'); }; r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } });
  const tdb = (store, mode, fn) => tripDb.then((d) => d ? new Promise((res) => { try { const tx = d.transaction(store, mode), os = tx.objectStore(store); const q = fn(os); tx.oncomplete = () => res(q && q.result); tx.onerror = () => res(null); } catch (e) { res(null); } }) : null);
  NAV.tripMeta = [];
  const tripLoad = () => tdb('m', 'readonly', (os) => os.getAll()).then((a) => { NAV.tripMeta = (a || []).sort((x, y) => y.t0 - x.t0); tripPrune(); redraw(); });
  const keepDays = (m) => m.keep ? 1e9 : (m.marks || (m.warn && m.warn.length)) ? 30 : 14;
  const tripPrune = () => { const now = Date.now(); NAV.tripMeta.filter((m) => now - m.t0 > keepDays(m) * 86400000).forEach((m) => { tdb('m', 'readwrite', (os) => os.delete(m.t0)); tdb('r', 'readwrite', (os) => os.delete(m.t0)); });
    NAV.tripMeta = NAV.tripMeta.filter((m) => now - m.t0 <= keepDays(m) * 86400000); };
  // what went wrong on a trip, found from the recording itself (⚠)
  const tripWarn = (rows, ev) => { const w = [];
    const rr = ev.filter((e) => e[1] === 'reroute' && !e[2]).length; if (rr >= 3) w.push('Tính lại đường ' + rr + ' lần');
    let jumps = 0; for (let i = 1; i < rows.length; i++) { const a = rows[i - 1], b = rows[i]; if (a[1] == null || b[1] == null) continue; const dt = Math.max(0.5, b[0] - a[0]), d = dist([a[1], a[2]], [b[1], b[2]]); if (d / dt > 60) jumps++; } if (jumps >= 2) w.push('GPS nhảy ' + jumps + ' lần');
    const off = rows.filter((r) => r[9] === 1).length; if (off >= 8) w.push('Lạc tuyến');
    if (ev.some((e) => e[1] === 'here-fail')) w.push('HERE không trả lời');
    return w; };
  const thumbOf = (rows) => { const P = rows.filter((r) => r[1] != null && (r[3] || 0) > 3).map((r) => [r[1], r[2]]); if (P.length < 2) return P; const out = [P[0]]; const step = Math.max(1, Math.floor(P.length / 60)); for (let i = step; i < P.length; i += step) out.push(P[i]); out.push(P[P.length - 1]); return out; };
  // a trip = the recording rows between its start (− 1 min) and its end, cut out of whatever recording session they are in
  const tripCut = (rec, a, b) => { const t0 = rec.t0 instanceof Date ? +rec.t0 : (typeof rec.t0 === 'string' ? Date.parse(rec.t0) : rec.t0);
    const off = (a - t0) / 1000, end = (b - t0) / 1000;
    const rows = (rec.rows || []).filter((r) => r[0] >= off - 60 && r[0] <= end + 20).map((r) => [Math.round((r[0] - off) * 10) / 10].concat(r.slice(1)));
    const ev = (rec.ev || []).filter((e) => e[0] >= off - 60 && e[0] <= end + 20).map((e) => [Math.round((e[0] - off) * 10) / 10].concat(e.slice(1)));
    return { rows, ev }; };
  NAV.tripSave = (t) => { if (!NAV.cfg.rec) return Promise.resolve();
    const cut = tripCut(REC, t.t0, t.t1), roads = []; cut.ev.forEach((e) => { if (e[1] === 'road' && e[2] && roads.indexOf(e[2]) < 0) roads.push(e[2]); });
    if (cut.rows.length < 20) return Promise.resolve();
    const meta = { t0: t.t0, t1: t.t1, from: t.from, to: t.to, km: t.km, warn: tripWarn(cut.rows, cut.ev), marks: cut.ev.filter((e) => e[1] === 'mark').length, nav: cut.rows.some((r) => r[6] === 1), roads: roads.slice(0, 30), thumb: thumbOf(cut.rows), keep: false };
    NAV.tripMeta = [meta].concat(NAV.tripMeta.filter((m) => m.t0 !== t.t0)); redraw();
    return tdb('r', 'readwrite', (os) => os.put({ t0: t.t0, cols: ['t', 'lat', 'lon', 'spd', 'gpsBrg', 'acc', 'nav', 'idx', 'along', 'off', 'rerouting', 'carBrg', 'mapBrg', 'follow', 'pitch', 'lowFx'], rows: cut.rows, ev: cut.ev }, t.t0))
      .then(() => tdb('m', 'readwrite', (os) => os.put(meta, t.t0))); };
  NAV.tripKeep = (t0, on) => { const m = NAV.tripMeta.find((x) => x.t0 === t0); if (!m) return; m.keep = !!on; tdb('m', 'readwrite', (os) => os.put(m, t0)); redraw(); };
  NAV.tripDel = (t0) => { NAV.tripMeta = NAV.tripMeta.filter((x) => x.t0 !== t0); tdb('m', 'readwrite', (os) => os.delete(t0)); tdb('r', 'readwrite', (os) => os.delete(t0)); redraw(); };
  NAV.tripRows = (t0) => tdb('r', 'readonly', (os) => os.get(t0));
  // one trip → the same file format as before (so the tools that read Tom's files keep working); several → { v: 2, trips: [...] }
  NAV.tripExport = (t0s, meta) => Promise.all(t0s.map((t0) => NAV.tripRows(t0).then((r) => { const m = NAV.tripMeta.find((x) => x.t0 === t0) || {}; return Object.assign({ v: 1, t0: new Date(t0).toISOString(), engine: NAV.engine, here: !!NAV.cfg.hereKey, from: m.from, to: m.to, km: m.km, warn: m.warn, cols: r ? r.cols : [], rows: r ? r.rows : [], ev: r ? r.ev : [] }, meta || {}); })))
    .then((a) => JSON.stringify(a.length === 1 ? a[0] : Object.assign({ v: 2, trips: a }, meta || {})));
  // ⚑ — "Hey Tom, đánh dấu" or the ⚑ button: this second of the drive is marked, the trip is kept 30 days
  NAV.mark = (note) => { const was = NAV.cfg.rec; NAV.cfg.rec = true; NAV.logEvt('mark', note || ''); NAV.cfg.rec = was; recSave(true); };
  // a drive that was still going when the app was closed (or crashed) is saved from the last recording at the next start
  const tripRescue = () => { recGet('prev').then((v) => { let p = null; try { p = v ? JSON.parse(v) : null; } catch (e) {} if (!p || !p.rows || p.rows.length < 60) return;
    const t0 = typeof p.t0 === 'string' ? Date.parse(p.t0) : p.t0; const mv = p.rows.filter((r) => (r[3] || 0) >= 10); if (mv.length < 30) return;
    const a = t0 + mv[0][0] * 1000, b = t0 + mv[mv.length - 1][0] * 1000; if (NAV.tripMeta.some((m) => Math.abs(m.t0 - a) < 180000 || (a >= m.t0 && a <= m.t1))) return;
    const save = REC; const cut = tripCut(p, a, b); if (cut.rows.length < 20) return;
    const f = mv[0], l = mv[mv.length - 1]; let km = 0; for (let i = 1; i < mv.length; i++) km += dist([mv[i - 1][1], mv[i - 1][2]], [mv[i][1], mv[i][2]]) / 1000;
    const meta = { t0: a, t1: b, from: { name: '', lat: f[1], lon: f[2] }, to: { name: '', lat: l[1], lon: l[2] }, km: Math.round(km * 10) / 10, warn: tripWarn(cut.rows, cut.ev), marks: cut.ev.filter((e) => e[1] === 'mark').length, nav: cut.rows.some((r) => r[6] === 1), roads: [], thumb: thumbOf(cut.rows), keep: false, rescued: true };
    const nm2 = (q) => { const h = window.tcHome && window.tcHome(); return h && dist([h.lat, h.lon], q) < 150 ? 'Nhà' : ''; };
    meta.from.name = nm2([f[1], f[2]]); meta.to.name = nm2([l[1], l[2]]);
    const fin = () => { NAV.tripMeta = NAV.tripMeta.concat([meta]).sort((x, y) => y.t0 - x.t0); redraw(); tdb('r', 'readwrite', (os) => os.put({ t0: a, cols: p.cols, rows: cut.rows, ev: cut.ev }, a)).then(() => tdb('m', 'readwrite', (os) => os.put(meta, a))); };
    Promise.all([meta.from.name ? meta.from.name : NAV.reverse([f[1], f[2]]), meta.to.name ? meta.to.name : NAV.reverse([l[1], l[2]])]).then(([x, y]) => { meta.from.name = x || 'Chỗ xuất phát'; meta.to.name = y || 'Chỗ đậu xe'; fin(); }).catch(fin);
    void save; }); };
  setTimeout(() => { tripLoad().then(() => setTimeout(tripRescue, 4000)); }, 1500);

  // ---------------- formatting (Vietnamese, Southern wording) ----------------
  const fmtDist = (m) => m >= 1000 ? (m >= 10000 ? Math.round(m / 1000) : (Math.round(m / 100) / 10).toString().replace('.', ',')) + ' km' : (m >= 100 ? Math.round(m / 50) * 50 : Math.max(10, Math.round(m / 10) * 10)) + ' m';
  const EN = () => window.TC_LANG === 'en';
  // 0.9.17 (#173): the voice has its own language — "Theo App" (default) follows the screen, or always Việt / always English
  const VEN = () => { const v = (NAV.cfg && NAV.cfg.voiceLang) || 'auto'; return v === 'auto' ? EN() : v === 'en'; };
  NAV.ven = VEN;
  const kmClip = (k) => k < 3 ? Math.max(1, Math.round(k * 2) / 2) : k <= 20 ? Math.round(k) : k <= 100 ? Math.round(k / 5) * 5 : k < 135 ? 120 : k < 175 ? 150 : 200;
  const sayDist = (m) => (NAV.cfg && NAV.cfg.clip && !VEN() && m >= 1000) ? String(kmClip(m / 1000)).replace('.', ',') + ' cây số' : VEN() ? (m >= 1000 ? (Math.round(m / 100) / 10) + ' kilometres' : (Math.round(m / 50) * 50 || 50) + ' metres') : m >= 1000 ? (Math.round(m / 100) / 10).toString().replace('.', ',') + ' cây số' : (Math.round(m / 50) * 50 || 50) + ' mét';
  const fmtDur = (s) => { const m = Math.max(1, Math.round(s / 60)); if (EN()) return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? (m % 60) + ' min' : '') : m + ' min'; return m >= 60 ? Math.floor(m / 60) + ' giờ ' + (m % 60 ? (m % 60) + ' ph' : '') : m + ' phút'; };
  const hhmm = (t) => { const d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const durV = (s) => { const m = Math.max(1, Math.round(s / 60)); if (VEN()) return m >= 60 ? Math.floor(m / 60) + (Math.floor(m / 60) > 1 ? ' hours ' : ' hour ') + (m % 60 ? (m % 60) + ' minutes' : '') : m + ' minutes'; return m >= 60 ? Math.floor(m / 60) + ' tiếng ' + (m % 60 ? (m % 60) + ' phút' : '') : m + ' phút'; };
  NAV.fmtDist = fmtDist; NAV.fmtDur = fmtDur; NAV.hhmm = hhmm;
  const DIRW = { uturn: 'Quay đầu', 'sharp right': 'Quẹo gắt qua phải', right: 'Quẹo phải', 'slight right': 'Quẹo nhẹ qua phải', straight: 'Đi thẳng', 'slight left': 'Quẹo nhẹ qua trái', left: 'Quẹo trái', 'sharp left': 'Quẹo gắt qua trái' };
  // 0.9.12 (#119): at a roundabout say which way to go (Australia: clockwise, exit 1 ≈ left, 2 ≈ straight, 3 ≈ right), never "exit number"
  const rbWay = (m) => { if (m.__way) return m.__way; const mod = m.modifier || ''; if (/uturn/.test(mod)) return 'u'; if (/right/.test(mod)) return 'r'; if (/left/.test(mod)) return 'l'; if (mod === 'straight') return 's'; const e = m.exit || 2; return e <= 1 ? 'l' : e === 2 ? 's' : e === 3 ? 'r' : 'u'; };
  const RBW = { l: 'quẹo trái', s: 'đi thẳng', r: 'quẹo phải', u: 'quay đầu' }, RBE = { l: 'turn left', s: 'go straight on', r: 'turn right', u: 'make a U-turn' };
  const side = (m) => /right/.test(m || '') ? 'phải' : /left/.test(m || '') ? 'trái' : '';
  const nm = (s) => { const n = (s.name || '').trim(), r = (s.ref || '').split(';')[0]; return n ? n + (r && n.indexOf(r) < 0 ? ' (' + r + ')' : '') : r; };
  const DIRE = { uturn: 'Make a U-turn', 'sharp right': 'Turn sharp right', right: 'Turn right', 'slight right': 'Bear right', straight: 'Go straight', 'slight left': 'Bear left', left: 'Turn left', 'sharp left': 'Turn sharp left' };
  const enText = (s, wpName) => {
    const m = s.maneuver, t = m.type, mod = m.modifier || '', n = nm(s), onto = n ? ' onto ' + n : '', sd = /right/.test(mod) ? 'right' : /left/.test(mod) ? 'left' : '';
    switch (t) {
      case 'depart': return 'Head off' + (n ? ' on ' + n : '');
      case 'arrive': return (wpName ? 'Arrive at ' + wpName : 'You have arrived') + (sd ? ', on the ' + sd : '');
      case 'merge': return 'Merge' + (sd ? ' ' + sd : '') + onto;
      case 'on ramp': return 'Take the ramp' + (sd ? ' on the ' + sd : '') + onto;
      case 'off ramp': { const d = (s.destinations || '').split(',')[0].replace(/^[^:]*:\s*/, ''); return 'Take exit' + (s.exits ? ' ' + s.exits.split(';')[0] : '') + (sd ? ' on the ' + sd : '') + (d ? ' towards ' + d : onto); }
      case 'fork': return 'Keep ' + (sd || 'straight') + (n ? ' on ' + n : '');
      case 'end of road': return 'At the end of the road, ' + (DIRE[mod] || 'turn').toLowerCase() + onto;
      case 'roundabout': case 'rotary': case 'roundabout turn': return 'At the roundabout, ' + (m.exit >= 1 && m.exit <= 6 && !m.__same ? 'take the ' + ['', '1st', '2nd', '3rd', '4th', '5th', '6th'][m.exit] + ' exit, ' : '') + RBE[rbWay(m)] + onto;
      case 'exit roundabout': case 'exit rotary': return 'Exit the roundabout' + onto;
      case 'continue': case 'new name': return mod && mod !== 'straight' ? (DIRE[mod] || 'Continue') + onto : 'Continue' + (n ? ' on ' + n : '');
      default: return (DIRE[mod] || 'Continue') + onto;
    }
  };
  const viText0 = (s, wpName) => {
    const m = s.maneuver, t = m.type, mod = m.modifier || '', n = nm(s), onto = n ? ' vô ' + n : '';
    switch (t) {
      case 'depart': return 'Xuất phát' + (n ? ' theo ' + n : '');
      case 'arrive': return (wpName ? 'Tới ' + wpName : 'Tới nơi') + (side(mod) ? ', ở bên tay ' + side(mod) : '');
      case 'merge': return 'Nhập làn' + (side(mod) ? ' bên ' + side(mod) : '') + onto;
      case 'on ramp': return 'Lên đường dẫn' + (side(mod) ? ' bên ' + side(mod) : '') + onto;
      case 'off ramp': { const d = (s.destinations || '').split(',')[0].replace(/^[^:]*:\s*/, ''); return 'Ra lối' + (s.exits ? ' số ' + s.exits.split(';')[0] : '') + (side(mod) ? ' bên ' + side(mod) : '') + (d ? ' về ' + d : onto); }
      case 'fork': return 'Giữ ' + (side(mod) || 'thẳng') + (n ? ' theo ' + n : '');
      case 'end of road': return 'Cuối đường ' + (DIRW[mod] || 'quẹo').toLowerCase() + onto;
      case 'roundabout': case 'rotary': case 'roundabout turn': return 'Tới bùng binh, ' + (m.exit >= 1 && m.exit <= 6 && !m.__same ? 'ra lối thứ ' + m.exit + ', ' : '') + RBW[rbWay(m)] + onto;
      case 'exit roundabout': case 'exit rotary': return 'Ra khỏi bùng binh' + onto;
      case 'continue': case 'new name': return mod && mod !== 'straight' ? (DIRW[mod] || 'Đi tiếp') + onto : 'Đi thẳng' + (n ? ' theo ' + n : '');
      default: return (DIRW[mod] || 'Đi tiếp') + onto;
    }
  };
  const viText = (s, wpName) => EN() ? enText(s, wpName) : viText0(s, wpName);
  const iconKey = (s) => { const t = s.maneuver.type, mod = s.maneuver.modifier || 'straight'; if (t === 'arrive') return 'arrive'; if (/roundabout|rotary/.test(t)) return 'round'; if (t === 'fork' || t === 'off ramp' || t === 'on ramp' || t === 'merge') return /right/.test(mod) ? 'slight right' : /left/.test(mod) ? 'slight left' : 'straight'; return mod; };

  // ---------------- map ----------------
  // CARTO raster tiles now need an API key (watermark without one) → Esri basemaps, no key needed
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
  const TILES = {
    dark: { L: [[ESRI + 'Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', 16], [ESRI + 'Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', 16]], a: 'Bản đồ © Esri, HERE, Garmin, © OpenStreetMap' },
    light: { L: [[ESRI + 'World_Street_Map/MapServer/tile/{z}/{y}/{x}', 19]], a: 'Bản đồ © Esri, HERE, Garmin, © OpenStreetMap' },
    topo: { L: [['https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', 17]], a: '© OpenStreetMap · SRTM · © OpenTopoMap (CC-BY-SA)' },
    sat: { L: [[ESRI + 'World_Imagery/MapServer/tile/{z}/{y}/{x}', 18], [ESRI + 'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', 18]], a: 'Ảnh vệ tinh © Esri, Maxar, Earthstar Geographics' }
  };
  // offline tiles (prefetched before a long trip) live in IndexedDB; a tile that fails to load is looked up there
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res) => { try { const r = indexedDB.open('tc-tiles', 1); r.onupgradeneeded = () => r.result.createObjectStore('t'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } }));
  const idbGet = (k) => db().then((d) => d ? new Promise((res) => { try { const q = d.transaction('t').objectStore('t').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }) : null);
  const idbPut = (k, v) => db().then((d) => { if (d) try { d.transaction('t', 'readwrite').objectStore('t').put(v, k); } catch (e) {} });
  const tileUrl = (tpl, z, x, y) => tpl.replace('{s}', 'abc'[Math.abs(x + y) % 3]).replace('{z}', z).replace('{x}', x).replace('{y}', y).replace('{r}', '');

  // 0.9.11 (#99): every Road Trip stop gets a real position — looked up once from its address (kept on the phone),
  // else placed by its km along the route; labels stay readable (zoomed out: start, next stop, end only)
  const STOPLL = (() => { try { return JSON.parse(localStorage.getItem('tc-stopll') || '{}'); } catch (e) { return {}; } })();
  const stopBusy = {}; let stopQ = [];
  const stopRun = () => { if (stopQ.length === 0 || stopRun.on) return; stopRun.on = true; const q = stopQ.shift();
    fetch('https://photon.komoot.io/api/?limit=1&lang=en&bbox=112.9,-43.8,153.7,-10.6&q=' + encodeURIComponent(q)).then((r) => r.json()).then((j) => { const f = j.features && j.features[0]; STOPLL[q] = f ? [f.geometry.coordinates[1], f.geometry.coordinates[0]] : 0; })
      .catch(() => { delete stopBusy[q]; }).then(() => { try { localStorage.setItem('tc-stopll', JSON.stringify(STOPLL)); } catch (e) {} lastSig = ''; stopRun.on = false; setTimeout(stopRun, 1100); }); };
  const STOPPOS = {}; NAV.stopPos = (id) => STOPPOS[id] || null;   // 0.9.14 (#132): tap a stop in the list → the map flies there
  NAV.stopLL = (q) => { if (!q) return null; const c = STOPLL[q]; if (c) return { lat: c[0], lon: c[1] }; if (c === 0 || stopBusy[q]) return null; stopBusy[q] = 1; stopQ.push(q); stopRun(); return null; };
  const ptAtFrac = (pts, f) => { if (!pts || pts.length < 2) return null; const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + dist(pts[i - 1], pts[i])); const t = Math.max(0, Math.min(1, f)) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < t) i++; const k = (t - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; };
  let map = null, layer = null, layerKey = '', box = null, wrap = null, routeG = null;
  // 0.9.13 (#126): vector map (MapLibre) by default; "Bản đồ kiểu cũ" (Leaflet + picture tiles) stays as a choice,
  // and is used automatically when the phone cannot draw vector maps or starts without internet (saved offline tiles)
  let Lf = window.L, GLM = false;
  const OFM = 'https://tiles.openfreemap.org/styles/';
  const rasterStyle = (T) => ({ version: 8, sources: Object.assign({}, ...T.L.map((l, i) => ({ ['r' + i]: { type: 'raster', tiles: l[0].indexOf('{s}') >= 0 ? ['a', 'b', 'c'].map((x) => l[0].replace('{s}', x)) : [l[0]], tileSize: 256, maxzoom: l[1], attribution: i === 0 ? T.a : '' } }))),
    layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#0b1620' } }].concat(T.L.map((l, i) => ({ id: 'r' + i, type: 'raster', source: 'r' + i }))) });
  const glStyle = (key) => key === 'light' ? OFM + 'liberty' : key === 'bright' ? OFM + 'bright' : key === 'dark' ? OFM + 'dark' : rasterStyle(TILES[key] || TILES.light);
  let routeL = null, routeC = null, altL = [], trailL = null, van = null, /*car*/ marks = [], follow = true, userAt = 0, lastVan = null, lastSig = '', fittedSig = '';
  const mkLayer = (T) => {
    const CTL = window.L.TileLayer.extend({ createTile(c, done) { const img = document.createElement('img'); img.alt = ''; const url = this.getTileUrl(c); img.onload = () => done(null, img); img.onerror = () => { if (img.__f) { done(new Error('tile'), img); return; } img.__f = 1; idbGet(url).then((b) => { if (b) img.src = URL.createObjectURL(b); else done(new Error('tile'), img); }); }; img.src = url; return img; } });
    return window.L.layerGroup(T.L.map((l, i) => new CTL(l[0], { attribution: i === 0 ? T.a : '', maxNativeZoom: l[1], maxZoom: 19, subdomains: 'abc', detectRetina: false, zIndex: i + 1, keepBuffer: 1, updateWhenZooming: false })));
  };
  const ensure = () => {
    if (map) return true;
    box = document.getElementById('tcmap'); if (!box) return false;
    if (!window.GLL && NAV.cfg.engine !== 'old' && performance.now() < 6000) return false;   // 0.9.27 (#313): MapLibre 6 loads as a module, a moment after the page
    GLM = !!(window.GLL && window.GLL.ok && NAV.cfg.engine !== 'old' && navigator.onLine !== false && !NAV.__glFailed && !NAV.__forceOld);
    NAV.engine = GLM ? 'gl' : 'old';
    if (GLM) {
      Lf = window.GLL; wrap = box;
      map = Lf.map(box, { style: glStyle('light'), center: [-37.75, 144.73], zoom: 13 }); map.styleKey = 'light';
      // vector map server not answering → use the old picture map for this session instead of showing an empty map
      let styled = false; map.gl.once('style.load', () => { styled = true; });
      setTimeout(() => { if (styled || !map || !GLM) return; NAV.__glFailed = true; NAV.logEvt && NAV.logEvt('gl-fallback');
        try { map.gl.remove(); } catch (e) {} box.innerHTML = ''; map = null; van = null; layer = null; layerKey = ''; lastSig = ''; fittedSig = ''; routeL = routeC = routeG = trailL = passedL = null; altL = []; marks = []; passedL0 = '';
        GLM = false; loopOn = false; box.__first = false; box.__sz = ''; NAV.__shown = false; redraw(); toast('Bản đồ vector chưa tải được — tạm dùng bản đồ kiểu cũ'); }, 10000);
      map.gl.on('error', (e) => { if (e && (e.tile || e.sourceId)) NAV.__tileErr = (NAV.__tileErr || 0) + 1; }); map.gl.on('error', (e) => { const m = String(e && e.error && (e.error.message || e.error.url) || ''); if (map.styleKey === 'dark' && /styles\/dark/.test(m)) { map.styleKey = ''; map.setStyle('dark2', OFM + 'fiord'); } });
      const off = () => { follow = false; userAt = Date.now(); redraw(); };
      map.on('dragstart', off);
      let zLab = 0; map.on('move', () => NAV.hzHide && NAV.hzHide()); map.on('zoomend', () => { const zl = map.getZoom() >= 9 ? 1 : 0; if (zl !== zLab) { zLab = zl; lastSig = ''; } });
      map.on('click', (e) => { if (NAV.onMapClick) NAV.onMapClick(e.latlng); });
      box.addEventListener('pointerdown', () => { try { window.__mapTouched && window.__mapTouched(); } catch (x) {} });
      return true;
    }
    if (!window.L) return false; Lf = window.L;
    wrap = document.createElement('div'); wrap.style.cssText = 'position:absolute;left:50%;top:50%;width:100%;height:100%;transform:translate(-50%,-50%)';
    box.appendChild(wrap);
    map = window.L.map(wrap, { zoomControl: false, attributionControl: true, preferCanvas: true, zoomSnap: 0.5, inertia: true }).setView([-37.75, 144.73], 13);
    map.attributionControl.setPrefix(''); try { if (map.attributionControl.setPosition) map.attributionControl.setPosition('bottomleft'); } catch (e) {}
    const off = () => { follow = false; userAt = Date.now(); redraw(); };
    map.on('dragstart', off);
    wrap.addEventListener('wheel', off, { passive: true });
    wrap.addEventListener('touchstart', (e) => { if (e.touches && e.touches.length > 1) off(); }, { passive: true });
    let zLab = 0; map.on('move', () => NAV.hzHide && NAV.hzHide()); map.on('zoomend', () => { const zl = map.getZoom() >= 9 ? 1 : 0; if (zl !== zLab) { zLab = zl; lastSig = ''; } });
    map.on('click', (e) => { if (Date.now() - Rot.movedAt < 400) return; if (NAV.onMapClick) NAV.onMapClick(e.latlng); });
    // 0.9.11 (#95): free rotation like Google Maps — two fingers twist / pinch, one finger pans (also when turned)
    map.dragging.disable(); map.touchZoom.disable(); map.doubleClickZoom.enable();
    const P = new Map(); let g = null;
    const scl = () => { const r = box.getBoundingClientRect(); return (r.width / (box.offsetWidth || r.width)) || 1; };
    const two = () => { const a = [...P.values()]; return { d: Math.hypot(a[1].x - a[0].x, a[1].y - a[0].y), a: Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) * 180 / Math.PI }; };
    box.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('.leaflet-marker-icon,.leaflet-control')) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { window.__mapTouched && window.__mapTouched(); } catch (x) {} try { box.setPointerCapture(e.pointerId); } catch (x) {}
      if (P.size === 2) { const t = two(); g = { d0: t.d, a0: t.a, z0: map.getZoom(), r0: Rot.view }; } });
    box.addEventListener('pointermove', (e) => { const q = P.get(e.pointerId); if (!q) return; const dx = e.clientX - q.x, dy = e.clientY - q.y;
      if (P.size === 1) { if (Math.abs(dx) + Math.abs(dy) < 1) return; const s = scl(), th = -Rot.view * RAD, c = Math.cos(th), sn = Math.sin(th);
        const mx = (dx * c - dy * sn) / s, my = (dx * sn + dy * c) / s; map.panBy([-mx, -my], { animate: false }); q.x = e.clientX; q.y = e.clientY;
        if (Math.abs(dx) + Math.abs(dy) > 2) { Rot.movedAt = Date.now(); off(); } return; }
      q.x = e.clientX; q.y = e.clientY; if (P.size !== 2 || !g) return; const t = two();
      const dz = Math.log2(t.d / (g.d0 || 1)); if (Math.abs(dz) > 0.05) { map.setZoom(Math.max(4, Math.min(19, g.z0 + dz)), { animate: false }); userAt = Date.now(); }
      const da = ((t.a - g.a0 + 540) % 360) - 180; if (Rot.free || Math.abs(da) > 8) { Rot.free = true; Rot.ang = (g.r0 + da + 360) % 360; Rot.movedAt = Date.now(); startLoop(); } });
    const up = (e) => { P.delete(e.pointerId); if (P.size < 2) g = null; };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    box.style.touchAction = 'none';
    return true;
  };
  NAV.zoomIn = () => { if (map) { map.zoomIn(1); follow = false; userAt = Date.now(); } };
  NAV.zoomOut = () => { if (map) { map.zoomOut(1); follow = false; userAt = Date.now(); } };
  // 0.9.18 (#180): opening effect — the map starts over Victoria and flies down to the car
  // 0.9.18 (#180): opening effect — a short glide down to the car, only once the map has finished loading (never while it is still busy)
  NAV.introFly = (ms) => { if (!map || !map.gl) return; const g = map.gl; ms = ms || 1100;
    try { if (!g.loaded() || !g.isStyleLoaded() || (g.areTilesLoaded && !g.areTilesLoaded())) return; } catch (e) { return; }
    const c = lastVan || [-37.75, 144.73]; follow = false; userAt = Date.now();
    try { g.jumpTo({ center: [c[1], c[0] + 0.006], zoom: 13.4 }); g.easeTo({ center: [c[1], c[0]], zoom: 15, duration: ms, essential: true }); } catch (e) {}
    setTimeout(() => { follow = true; userAt = 0; }, ms + 150); };
  // #218: the road the car is on is drawn a little bolder (the OSM way under the car, from the speed-limit lookup)
  // 0.9.21 (#237): the road under the car is drawn like a slightly wider road (white with a soft grey edge), only the stretch near the car —
  // the old teal line over the whole street looked like a leftover route after directions were turned off
  let curRd = null, curRdC = null, curRdKey = '';
  NAV.curRoad = (id, pts) => { if (!map || !Lf) return; if (NAV.cfg.boldRoad === false || (NAV.st && NAV.st.active)) pts = null;
    const P = pts && pts.length > 1 ? pts : [], lt = window.__mapLight !== false, key = (id || '') + ':' + P.length + ':' + (P[0] || '') + ':' + lt; if (key === curRdKey) return; curRdKey = key;
    try {
      if (!curRdC) curRdC = Lf.polyline(P, { color: '#6F7E88', weight: 17, opacity: 0.28, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map); else curRdC.setLatLngs(P);
      if (!curRd) curRd = Lf.polyline(P, { color: '#FFFFFF', weight: 12, opacity: 0.95, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map); else curRd.setLatLngs(P);
      if (curRd.setStyle) { curRd.setStyle({ color: lt ? '#FFFFFF' : '#8FA3B0', opacity: lt ? 0.95 : 0.45 }); curRdC.setStyle({ opacity: lt ? 0.28 : 0.2 }); }
      if (curRd.bringToBack) curRd.bringToBack(); if (curRdC.bringToBack) curRdC.bringToBack();
    } catch (e) {} };
  // 0.9.29 (#331): "Về vị trí xe" — always goes to the car (also while a route is only previewed and the car is parked);
  // a second tap within 30 s while previewing shows the whole route again; no GPS yet → the last place the app knew
  NAV.locate = (z, btn) => {
    const S = NAV.st, prv = !!(S.route && !S.active), now = Date.now();
    if (btn && prv && follow && NAV.__locAt && now - NAV.__locAt < 30000) { NAV.__locAt = 0; follow = false; userAt = now; NAV.fitAll(); redraw(); return; }
    let at = lastVan || Car.cur || null;
    if (!at) { try { const hp = NAV.hist && NAV.hist.park; if (hp && hp.lat != null) at = [hp.lat, hp.lon]; else { const h = window.tcHome && window.tcHome(); if (h && h.lat != null) at = [h.lat, h.lon]; } } catch (e) {} }
    if (!lastVan) toast(EN() ? 'Waiting for GPS…' : 'Đang chờ GPS… tạm đưa về chỗ cuối cùng app biết');
    follow = !!lastVan; userAt = lastVan ? 0 : now; Rot.free = false; NAV.__locAt = now;
    if (map && at) { const cz = map.getZoom(); const zt = z ? (cz < z - 1 || cz > z + 2 ? z : cz) : (S.active ? cz : (cz < 14.5 || cz > 17.5 ? 15.5 : (routeL && NAV.st.route ? Math.max(cz, 15.5) : cz)));   /* 0.9.35: while previewing a route, "Về vị trí xe" always comes in close to the car (the second tap then shows the whole route again) */
      if (GLM && lastVan && Car.to) { Cam.locZ = zt; Cam.locUntil = now + 3500; Cam.easing = true; startLoop(); }   // the camera loop glides there (an animation of its own would be cut off by the loop)
      else map.setView(at, zt, { animate: false }); }
    redraw(); };
  NAV.following = () => follow;
  NAV.fitAll = () => { if (!map) return; const prv = !!(routeL && NAV.st.route && !NAV.st.active);   /* 0.9.19 (#189): previewing → fit the chosen route (and the car) only */ const ls = (prv ? [routeL] : [routeL, trailL].concat(altL)).filter(Boolean); let b = null; ls.forEach((l) => { try { const lb = l.getBounds(); b = b ? b.extend(lb) : lb; } catch (e) {} }); if (!prv) marks.forEach((m) => { b = b ? b.extend(m.getLatLng()) : Lf.latLngBounds(m.getLatLng(), m.getLatLng()); }); if (lastVan) b = b ? b.extend(lastVan) : null; if (b && b.isValid()) { follow = false; userAt = Date.now(); const P = [NAV.padL || 40, 150, NAV.padR || 80, NAV.padB || 130];
      /* 0.9.34: on the old picture map (used with no internet) the map sheet is bigger than the screen so it can turn with the car; the margins now count
         that extra size, otherwise the route was "fitted" partly off screen and the second tap on "Về vị trí xe" did not zoom out to show it */
      if (!GLM && box) { const W = box.clientWidth || 0, H = box.clientHeight || 0; if (W && W - P[0] - P[2] < 180) { const k = Math.max(0, W - 180) / Math.max(1, P[0] + P[2]); P[0] *= k; P[2] *= k; } if (H && H - P[1] - P[3] < 140) { const k = Math.max(0, H - 140) / Math.max(1, P[1] + P[3]); P[1] *= k; P[3] *= k; }
        const ex = wrap && W ? Math.max(0, (wrap.clientWidth - W) / 2) : 0, ey = wrap && H ? Math.max(0, (wrap.clientHeight - H) / 2) : 0; P[0] += ex; P[2] += ex; P[1] += ey; P[3] += ey; }
      map.fitBounds(b, { paddingTopLeft: [P[0], P[1]], paddingBottomRight: [P[2], P[3]], maxZoom: 16 }); } };
  NAV.flyTo = (ll, z) => { if (!map) return; follow = false; userAt = Date.now(); map.setView(ll, z || 15, { animate: true }); };
  const pin = (ll, html, z) => Lf.marker(ll, { icon: Lf.divIcon({ className: '', html, iconSize: [0, 0] }), keyboard: false, zIndexOffset: z || 0 });
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dot = (bg, inner, label, logo) => '<div style="transform:translate(-13px,-13px);display:flex;align-items:center;gap:5px;white-space:nowrap"><span style="min-width:26px;height:26px;border-radius:13px;box-sizing:border-box;padding:0 4px;background:' + bg + ';border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.4);color:#fff;font:800 13px Overpass,sans-serif;display:flex;align-items:center;justify-content:center">' + inner + '</span>' + (label ? '<span style="display:flex;align-items:center;gap:4px;font:700 12px Overpass,sans-serif;color:#10202c;background:rgba(255,255,255,.94);padding:2px 7px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.3)">' + (logo ? '<img src="' + logo + '" style="width:16px;height:16px;border-radius:3px">' : '') + esc(label) + '</span>' : '') + '</div>';
  // 0.9.16 (#152): own icon set in a HERE-like style — 2 colour sets (Cài Đặt › Bản Đồ › Kiểu icon)
  const IC = () => NAV.cfg.icons === 'orange' ? { car: '#F29A1A', halo: '251,176,64', start: '#F29A1A', dest: '#E0482F', stop: '#F29A1A', stopT: '#B36A00' } : { car: '#1E6FD9', halo: '43,123,228', start: '#1E6FD9', dest: '#1E6FD9', stop: '#1E6FD9', stopT: '#1E6FD9' };
  const lab = (label, logo) => label ? '<span style="display:flex;align-items:center;gap:4px;font:700 12px Overpass,sans-serif;color:#10202c;background:rgba(255,255,255,.94);padding:2px 7px;border-radius:999px;box-shadow:0 1px 4px rgba(0,0,0,.25)">' + (logo ? '<img src="' + logo + '" style="width:16px;height:16px;border-radius:3px">' : '') + esc(label) + '</span>' : '';
  const startDot = (label) => { const c = IC(); return '<div style="transform:translate(-10px,-10px);display:flex;align-items:center;gap:5px;white-space:nowrap"><svg width="20" height="20" viewBox="0 0 20 20" style="flex-shrink:0"><circle cx="10" cy="10" r="9" fill="#fff"/><circle cx="10" cy="10" r="6" fill="' + c.start + '"/></svg>' + lab(label) + '</div>'; };
  const destPin = (label, logo) => { const c = IC(); return '<div style="transform:translate(-17px,-44px);display:flex;align-items:flex-start;gap:4px;white-space:nowrap"><svg width="34" height="44" viewBox="-17 -44 34 44" style="flex-shrink:0"><path d="M0,0 C-4,-10 -15,-17 -15,-28 A15,15 0 1 1 15,-28 C15,-17 4,-10 0,0 Z" fill="' + c.dest + '" stroke="#fff" stroke-width="3"/><path d="M-5,-36 L-5,-20 M-5,-36 L7,-32 L-5,-28 Z" stroke="#fff" stroke-width="2.4" fill="#fff" stroke-linejoin="round"/></svg>' + '<span style="margin-top:6px">' + lab(label, logo) + '</span></div>'; };
  const stopPin = (n, label, logo, hot) => { const c = IC(); return '<div style="transform:translate(-13px,-34px);display:flex;align-items:flex-start;gap:4px;white-space:nowrap"><svg width="26" height="34" viewBox="-13 -34 26 34" style="flex-shrink:0"><path d="M0,0 C-3,-8 -11,-13 -11,-22 A11,11 0 1 1 11,-22 C11,-13 3,-8 0,0 Z" fill="' + (hot ? c.stop : '#fff') + '" stroke="' + (hot ? '#fff' : c.stop) + '" stroke-width="3"/><text x="0" y="-18" text-anchor="middle" font-family="Overpass,sans-serif" font-size="12" font-weight="800" fill="' + (hot ? '#fff' : c.stopT) + '">' + esc(n) + '</text></svg><span style="margin-top:4px">' + lab(label, logo) + '</span></div>'; };
  const arrowIco = (brg) => { const c = IC(), r = Math.round(18 + Math.min(14, (Car.acc || 10) / 3)); return Lf.divIcon({ className: '', iconSize: [0, 0], html: '<div style="transform:translate(-32px,-32px);width:64px;height:64px;position:relative;pointer-events:none"><svg width="64" height="64" viewBox="0 0 64 64" style="position:absolute;inset:0"><circle cx="32" cy="32" r="' + r + '" fill="rgba(' + c.halo + ',0.2)"/></svg><svg width="64" height="64" viewBox="0 0 64 64" style="position:absolute;inset:0;transform:rotate(' + Math.round(brg || 0) + 'deg)"><path d="M32 13 L45 47 L32 39 L19 47 Z" fill="' + c.car + '" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg></div>' }); };

  // o = { show, night, style, bright, van, brg, spd, drive, padL, rt:{sig,pts,stops,color}, places:[{lat,lon,name,logo}], park }
  NAV.sync = (o) => {
    document.body.classList.toggle('map-on', !!o.show);
    if (!o.show) { NAV.__shown = false; return; }
    if (!ensure()) return;
    NAV.padL = o.padL || 40; NAV.padR = o.padR || 80; NAV.padB = o.padB || 130;
    let key = o.style === 'auto' || o.style === 'bright' || !TILES[o.style] ? (o.night ? 'dark' : (o.style === 'bright' && GLM ? 'bright' : 'light')) : o.style;   // 0.9.27 (#313): Bright by day if Tom picks it
    // #102: satellite photos are heavy — whole-trip view (zoomed out) and fast driving use the light map instead
    if (key === 'sat' && (map.getZoom() < 10 || (o.satFast !== false && (o.spd || 0) > 80))) key = o.night ? 'dark' : 'light';
    if (GLM) {
      if (layerKey !== key) { layerKey = key; NAV.__tileErr = 0; map.setStyle(key, glStyle(key)); }
      const cv = map.gl.getCanvas(); const flt = o.bright && o.bright !== 100 ? 'brightness(' + (o.bright / 100) + ')' : ''; if (cv.style.filter !== flt) cv.style.filter = flt;
      if (map.setTextScale) map.setTextScale(NAV.cfg.textScale || 1.25);
      if (map.setHouseNumbers) { const S0 = NAV.st; map.setHouseNumbers(o.hno !== false && (!!(S0.active && S0.remain != null && S0.remain < 300) || (map.getZoom && map.getZoom() >= 18)));   /* 0.9.33 (#378): Tom can turn it off */ }
      const sz = box.clientWidth + 'x' + box.clientHeight;
      if (box.clientWidth && (sz !== box.__sz || !NAV.__shown)) { box.__sz = sz; NAV.__shown = true; map.invalidateSize(); startLoop(); }
    } else {
    if (layerKey !== key) { if (layer) map.removeLayer(layer); layer = mkLayer(TILES[key]).addTo(map); layerKey = key; }
    const tp = wrap.querySelector('.leaflet-tile-pane'); if (tp) tp.style.filter = o.bright && o.bright !== 100 ? 'brightness(' + (o.bright / 100) + ')' : '';
    if (!box.__sized) { box.__sized = true; setTimeout(() => map.invalidateSize(false), 60); }
    // 0.9.13 (#123): when the map shows again or changes size, only measure it again — never wipe the picture (that flashed black)
    { const sz = box.clientWidth + 'x' + box.clientHeight;
      if (box.clientWidth && (sz !== box.__sz || !NAV.__shown)) { box.__sz = sz; NAV.__shown = true; if (rotOn) sizeWrap(); map.invalidateSize(false); setTimeout(() => map.invalidateSize(false), 120); NAV.__shownAt = Date.now(); if (follow && (Car.cur || o.van)) map.setView(Car.cur || o.van, map.getZoom(), { animate: false }); startLoop(); }
      // still no map picture 4 s after showing (and online) → build the layer again
      if (NAV.__shownAt && Date.now() - NAV.__shownAt > 4000 && Date.now() - NAV.__shownAt < 9000 && layer && !wrap.querySelector('.leaflet-tile-loaded') && navigator.onLine !== false) { NAV.__shownAt = 0; map.removeLayer(layer); layer = mkLayer(TILES[layerKey]).addTo(map); } }
    }
    // what to draw: active/preview navigation route > Road Trip route; history trail; places
    const S = NAV.st, R = S.route;
    const sig = (R ? 'n' + R.id + ':' + S.altPick + ':' + S.alts.length + ':' + (S.altsLive ? S.altsLive.length + 'L' + S.altsLiveAt : '') : '') + '|' + (o.rt ? o.rt.sig : '') + '|' + (S.preview ? S.preview.t0 : '') + '|' + (o.places || []).map((p) => p.name).join(',') + '|' + (o.park ? o.park.t : '') + '|' + (S.wps || []).length;
    if (sig !== lastSig) {
      lastSig = sig;
      [routeL, routeC, routeG, trailL, passedL].concat(altL).forEach((l) => { if (l) map.removeLayer(l); }); routeL = routeC = routeG = trailL = passedL = null; passedL0 = ''; altL = [];
      marks.forEach((m) => map.removeLayer(m)); marks = [];
      if (R) {
        /* 0.9.37 (#473): the other ways in their own colours, each with a label on the map ("+4 ph · qua Western Fwy"); tap the line or the label to take it.
           While guiding, "Đường khác" shows them for 40 seconds (S.altsLive). */
        const AC = ['#9B6BFF', '#1FB27A', '#E07B2B', '#D94FA0'], live = S.active && S.altsLive && Date.now() - S.altsLiveAt < 40000;
        const list = live ? S.altsLive : (S.active ? [] : S.alts), take = (i) => live ? NAV.altTake(i) : NAV.pickAlt(i);
        const placed = []; let ci = 0;
        list.forEach((a, i) => { if (a === R || !a.pts || a.pts.length < 2) return; const col = a.hab ? '#F5B400' : AC[ci++ % AC.length];
          const lc = Lf.polyline(a.pts, { color: '#FFFFFF', weight: 11, opacity: 0.85, lineCap: 'round' }).addTo(map); lc.on('click', () => take(i)); altL.push(lc);
          const l = Lf.polyline(a.pts, { color: col, weight: 7, opacity: 0.95, lineCap: 'round' }).addTo(map); l.on('click', () => take(i)); altL.push(l);
          /* label where this way is furthest from the picked one */
          let best = null, bd = -1; sampleBy(a.pts, 40).forEach((q, k, arr) => { if (k < 3 || k > arr.length - 4) return; let md = 1e9; for (let j = 0; j < R.pts.length - 1; j += Math.max(1, Math.floor(R.pts.length / 300))) { const d0 = segD(q, R.pts[j], R.pts[Math.min(R.pts.length - 1, j + Math.max(1, Math.floor(R.pts.length / 300)))]); if (d0 < md) md = d0; } if (md > bd) { bd = md; best = q; } });
          if (!best) best = a.pts[Math.floor(a.pts.length / 2)];
          const ref = live ? (S.remainDur || R.dur) : R.dur, dm = Math.round(((a.dur || 0) - (ref || 0)) / 60), via = (mainRoad(a) || '').slice(0, 22);
          const txt = (a.hab ? '⭐ ' : '') + (dm > 0 ? '+' + dm + ' ph' : dm < 0 ? '−' + (-dm) + ' ph' : 'bằng giờ') + (via ? ' · qua ' + via : '');
          let off = 0; try { const pt = map.latLngToContainerPoint(best); placed.forEach((q) => { if (Math.abs(q.x - pt.x) < 150 && Math.abs(q.y - (pt.y + off)) < 30) off += 34; }); placed.push({ x: pt.x, y: pt.y + off }); } catch (e) {}
          const html = '<div class="alt37" data-i="' + i + '" style="transform:translate(-50%,calc(-50% + ' + off + 'px));padding:4px 10px;border-radius:999px;background:' + col + ';color:#fff;font:800 13px Overpass,sans-serif;white-space:nowrap;box-shadow:0 0 0 2px #fff,0 3px 8px rgba(0,0,0,.35);cursor:pointer">' + txt.replace(/</g, '&lt;') + '</div>';
          const m = pin(best, html, 700).on('click', () => take(i)).addTo(map); marks.push(m); });
        NAV.__altDrawn = list.filter((a) => a !== R).length;
        // 0.9.17 (#170): "Đường đi nổi" — a soft glow under the route and direction arrows along it (vector map)
        if (GLM && NAV.cfg.glow !== false) routeG = Lf.polyline(R.pts, { color: '#7ff0ff', weight: 24, opacity: 0.32, blur: 10, lineCap: 'round' }).addTo(map);
        routeC = Lf.polyline(R.pts, { color: '#FFFFFF', weight: 14, opacity: 0.95, lineCap: 'round' }).addTo(map);   // 0.9.27 (#314): white edge so the route never mixes with yellow roads
        routeL = Lf.polyline(R.pts, { color: '#1A73E8', weight: 9, opacity: 1, lineCap: 'round', arrows: GLM && NAV.cfg.glow !== false }).addTo(map);
        const wps = S.wps || [];
        wps.forEach((w, i) => { if (i === 0) { marks.push(pin([w.lat, w.lon], startDot(''), 300).addTo(map)); return; } const last = i === wps.length - 1; marks.push(pin([w.lat, w.lon], last ? destPin(w.name, w.logo) : stopPin(String(i), w.name, w.logo, false), 500).addTo(map)); });
        if (!wps.length && R.pts.length) marks.push(pin(R.pts[0], startDot(''), 300).addTo(map));
      } else if (o.rt && o.rt.pts && o.rt.pts.length > 1) {
        routeC = Lf.polyline(o.rt.pts, { color: '#5a3200', weight: 11, opacity: 0.7, lineCap: 'round' }).addTo(map);
        routeL = Lf.polyline(o.rt.pts, { color: '#FF8A1F', weight: 6, opacity: 1, lineCap: 'round' }).addTo(map);
        const zoomed = map.getZoom() >= 9;
        (o.rt.stops || []).forEach((s) => { let ll = s.lat != null ? [s.lat, s.lon] : null;
          if (!ll && s.q) { const g = NAV.stopLL(s.q); if (g) ll = [g.lat, g.lon]; }
          if (!ll && s.frac != null) ll = ptAtFrac(s.rev ? o.rt.pts.slice().reverse() : o.rt.pts, s.frac);
          if (!ll) return;
          if (s.id) STOPPOS[s.id] = ll;
          const lab = s.start || s.end || s.next || zoomed ? s.short : '';
          marks.push(pin(ll, s.start ? startDot(lab) : s.end ? destPin(lab, s.logo) : stopPin(String(s.n || ''), lab, s.logo, !!s.next), s.start || s.end ? 600 : s.next ? 500 : 400).on('click', () => { if (s.id && window.__ui) window.__ui.setState({ dlg: 'stop', stopId: s.id }); }).addTo(map)); });
        (o.rt.towns || []).forEach((t) => { if (!zoomed && !t.big) return; marks.push(pin([t.lat, t.lon], '<div style="transform:translate(-50%,-50%);font:700 12px Overpass,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 0 6px #000;white-space:nowrap;pointer-events:none">' + t.name + '</div>', 50).addTo(map)); });
      }
      if (S.preview && S.preview.pts && S.preview.pts.length > 1) {
        trailL = Lf.polyline(S.preview.pts, { color: '#2fd0f5', weight: 6, opacity: 0.95 }).addTo(map);
        marks.push(pin(S.preview.pts[0], startDot(''), 300).addTo(map));
        marks.push(pin(S.preview.pts[S.preview.pts.length - 1], destPin(''), 300).addTo(map));
      }
      (o.places || []).forEach((p) => marks.push(pin([p.lat, p.lon], dot('#F28A1A', p.icon || '', p.name, p.logo), 100).on('click', () => { if (NAV.onPlaceClick) NAV.onPlaceClick(p); }).addTo(map)));
      if (o.park) marks.push(pin([o.park.lat, o.park.lon], dot('#2f6bf5', 'P', 'Xe đậu ở đây'), 200).addTo(map));
      const fs = (R ? 'n' + R.id + ':' + S.altPick : o.rt ? o.rt.sig : '') + (S.preview ? S.preview.t0 : '');
      if (fs && fs !== fittedSig && !S.active) { fittedSig = fs; setTimeout(NAV.fitAll, 80); }
    }
    try { drawHz(); NAV.hzHide(); apply3d(); } catch (e) {}   // 0.9.16 (#157/#158) · 0.9.17 (#167, #170)
    // the car: targets only — the animation loop moves the arrow and the map smoothly (#91)
    lastVan = o.van || null; Car.spd = o.spd || 0; Car.drive = !!o.drive; Car.acc = o.acc || Car.acc || 10;
    if (NAV.cfg.icons !== Car.icSet) { Car.icSet = NAV.cfg.icons; lastSig = ''; lastIcoBrg = null; }
    if (o.van) {
      let tgt = o.van, brg = null;
      // 0.9.13 (#120/#124): like Google Maps / Waze — below 8 km/h the heading is held (a parked phone's GPS heading is noise);
      // on the route it follows the road ~40 m ahead, not each short piece of line; at the start it takes the route's first direction
      const moving = (o.spd || 0) >= 8;
      // 0.9.17 (#161): off the route or while a new route is being found, the arrow follows the car's real heading
      // (GPS heading, or the direction between the last two fixes) instead of the old route's line
      const offNow = S.active && (S.offRoute || S.rerouting);
      let mvB = null; if (Car.lastFix && dist(Car.lastFix, o.van) > 8) mvB = bearingOf(Car.lastFix, o.van);
      if (!Car.lastFix || dist(Car.lastFix, o.van) > 8) Car.lastFix = o.van;
      if (offNow) { if (moving) brg = o.brg != null ? o.brg : mvB; }
      else if (S.active && !S.offRoute && S.snap && Date.now() - S.snap.t < 4000) { tgt = S.snap.p; if (moving || !Car.headInit) brg = S.snap.brgA != null ? S.snap.brgA : S.snap.brg; }
      else if (S.active && !S.offRoute && R && R.pts.length > 1 && !S.snap && !Car.headInit) brg = bearingOf(R.pts[0], posAlong(R, 40));
      else if (o.brg != null && moving) brg = o.brg;
      // standing still: the arrow stays put instead of wandering with GPS drift
      if ((o.spd || 0) < 3 && Car.to && dist(Car.to, tgt) < Math.max(15, Math.min(40, o.acc || 15))) tgt = Car.to;
      if (!Car.to || dist(Car.to, tgt) > 0.5) { const nw = performance.now(); if (Car.t0) Car.iv = Math.max(600, Math.min(2000, (Car.iv || 1000) * 0.7 + (nw - Car.t0) * 0.3)); Car.from = Car.cur || tgt; Car.to = tgt; Car.t0 = nw; }
      if (brg != null) { Car.brgT = brg; Car.headInit = true; } else if (Car.brgT == null) Car.brgT = 0;
      if (!van) { Car.cur = tgt; Car.brg = Car.brgT || 0; van = Lf.marker(tgt, { icon: arrowIco(0), keyboard: false, zIndexOffset: 1000, flat: true }).addTo(map); }
      if (!follow && userAt && (o.drive || S.active) && Date.now() - userAt > 10000) follow = true;
      if (!box.__first && follow) { box.__first = true; map.setView(tgt, 15, { animate: false }); }
      startLoop();
    }
    Car.rotate = !!(NAV.cfg.rotate && (S.active || Car.drive));   // heading-up while navigating or driving (#95)
    // passed part of the route turns grey (#91)
    if (R && S.active && routeL && passedL0 !== S.idx + ':' + R.id) {
      passedL0 = S.idx + ':' + R.id;
      const k = Math.min(R.pts.length - 1, (S.idx || 0) + 1), cut = S.snap ? S.snap.p : R.pts[k];
      const done = R.pts.slice(0, k).concat([cut]), rest = [cut].concat(R.pts.slice(k));
      if (!passedL) passedL = Lf.polyline(done, { color: '#9AA6B2', weight: 9, opacity: 0.55, lineCap: 'round' }).addTo(map); else passedL.setLatLngs(done);
      routeL.setLatLngs(rest); if (routeC) routeC.setLatLngs(rest);
      if (passedL._map || passedL.map) passedL.bringToBack();
    }
    if (!S.active && passedL) { map.removeLayer(passedL); passedL = null; passedL0 = ''; }
  };
  // ---------------- smooth car + camera (#91) ----------------
  const Car = { cur: null, from: null, to: null, t0: 0, brg: 0, brgT: 0, spd: 0, rotate: false, drive: false };
  const Rot = { free: false, ang: 0, view: 0, movedAt: 0 };   // view = how far the map is turned on screen (deg, clockwise)
  // compass: 1st tap brings the map back to the car; when already following it switches heading-up ⇄ north-up (remembered in Cài Đặt)
  NAV.compass = () => {
    let r = 'follow';
    if (!(Rot.free || !follow)) { NAV.cfg.rotate = !NAV.cfg.rotate; r = 'toggle'; toast(NAV.cfg.rotate ? (EN() ? 'Heading up' : 'Theo hướng xe chạy') : (EN() ? 'North up' : 'Hướng Bắc lên trên')); }
    Rot.free = false; Rot.ang = 0; follow = true; userAt = 0;
    if (map && !GLM && (Car.cur || lastVan)) map.setView(Car.cur || lastVan, NAV.st.active ? map.getZoom() : Math.max(map.getZoom(), 15), { animate: true });
    startLoop(); redraw(); return r;
  };
  NAV.viewAngle = () => Rot.view;
  let passedL = null, passedL0 = '', loopOn = false, lastFrame = 0, rotOn = false, lastIcoBrg = -999, rotSz = '';
  const sizeWrap = () => { rotSz = box.clientWidth + 'x' + box.clientHeight; const d = Math.ceil(Math.hypot(box.clientWidth, box.clientHeight)) + 8; wrap.style.width = rotOn ? d + 'px' : '100%'; wrap.style.height = rotOn ? d + 'px' : '100%'; };
  const bearingOf = (a, b) => { const y = Math.sin((b[1] - a[1]) * RAD) * Math.cos(b[0] * RAD), x = Math.cos(a[0] * RAD) * Math.sin(b[0] * RAD) - Math.sin(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.cos((b[1] - a[1]) * RAD); return (Math.atan2(y, x) / RAD + 360) % 360; };
  const angDiff = (a, b) => ((b - a + 540) % 360) - 180;
  // a point m metres along the route from the start (or from distance d0)
  const posAlong = (R, m, d0) => { const t = Math.max(0, Math.min(R.cum[R.cum.length - 1], (d0 || 0) + m)); let i = 1; while (i < R.cum.length - 1 && R.cum[i] < t) i++; const k = (t - R.cum[i - 1]) / ((R.cum[i] - R.cum[i - 1]) || 1); const A = R.pts[i - 1], B = R.pts[i] || A; return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]; };
  const startLoop = () => { if (loopOn) return; loopOn = true; requestAnimationFrame(frame); };
  const frame = (ts) => {
    if (!map || !Car.to || !document.body.classList.contains('map-on') || window.__idleOn) { loopOn = false; return; }
    if (GLM) { glFrame(ts); if (loopOn) requestAnimationFrame(frame); return; }
    requestAnimationFrame(frame);
    const fps = (NAV.st.active || Car.drive || Date.now() - Rot.movedAt < 1500) ? 24 : 6;   // smooth while turning the map
    if (ts - lastFrame < 1000 / fps) return; lastFrame = ts;
    // glide from the last position to the new one over ~1 s (fixes arrive about once a second)
    const k = Math.min(Car.spd >= 5 ? 1.2 : 1, (ts - Car.t0) / (Car.iv || 1000));
    Car.cur = [Car.from[0] + (Car.to[0] - Car.from[0]) * k, Car.from[1] + (Car.to[1] - Car.from[1]) * k];
    Car.brg = (Car.brg + angDiff(Car.brg, Car.brgT || 0) * 0.18 + 360) % 360;
    van.setLatLng(Car.cur);
    // rotation: heading-up while navigating (map turns, arrow points up), otherwise north-up (arrow turns)
    const rot = Car.rotate;
    const ang = Rot.free ? Rot.ang : (rot ? (360 - Car.brg) % 360 : 0); Rot.view = ang;
    const turned = Math.abs(((ang + 540) % 360) - 180) < 179.5;   // any angle but 0
    if (turned !== rotOn || (turned && box.clientWidth + 'x' + box.clientHeight !== rotSz)) { rotOn = turned; sizeWrap(); map.invalidateSize(false); lastIcoBrg = -999; }
    wrap.style.transform = 'translate(-50%,-50%)' + (turned ? ' rotate(' + ang.toFixed(1) + 'deg)' : '');
    const cmp = document.getElementById('tccompassN'); if (cmp) cmp.style.transform = 'rotate(' + ang.toFixed(0) + 'deg)';
    const icoB = (Math.round(Car.brg / 3) * 3 + 360) % 360;
    if (icoB !== lastIcoBrg) { lastIcoBrg = icoB; van.setIcon(arrowIco(icoB)); }
    if (follow) {
      let z = map.getZoom();
      if (NAV.st.active) { const s = Car.spd; const zt = s > 85 ? 14.5 : s > 60 ? 15.5 : s > 30 ? 16.5 : 17; if (Math.abs(zt - z) >= 0.5) z = zt; }
      let c = Car.cur;
      if (NAV.st.active || Car.drive) {   // keep the car in the lower part of the screen, road ahead visible
        const h = box.clientHeight || 720, off = h * 0.22, b = -ang * RAD;
        const p0 = map.project(Car.cur, z); c = map.unproject(p0.add([Math.sin(b) * off, -Math.cos(b) * off]), z);
      }
      map.setView(c, z, { animate: false });
    }
  };
  // ---- vector map camera (#126): follow the car like Google Maps — car low on the screen, road ahead up,
  // tilted 3D while driving, zoom by speed and closer just before a turn; all changes ease in, nothing jumps ----
  const Cam = { z: null, b: 0, p: 0, last: 0, slow: 0, n: 0 };
  NAV.lowFx = false;
  const apply3d = () => { if (!GLM || !map || !map.set3d) return; const S = NAV.st, hr = new Date().getHours() + new Date().getMinutes() / 60, perfOff = NAV.cfg.perf !== false && NAV.lowFx;
    map.set3d({ bld: NAV.cfg.bld3d !== false && !perfOff && !(Car.drive && (Car.spd || 0) > 60),   /* 0.9.27 (#314): off when driving fast · 0.9.29 (#332): was a // comment that hid terrain, sky and dark */ terrain: NAV.cfg.terrain !== false && !perfOff, sky: NAV.cfg.sky !== false, dark: map.styleKey === 'dark' || map.styleKey === 'dark2',
      /* 0.9.31 (#348): the sky / fog follows the chosen map look, not the clock (a day map at 8 pm was fogged dark) */ tod: (map.styleKey === 'dark' || map.styleKey === 'dark2') ? 'night' : (window.tcTod && window.tcTod() === 'dusk') ? 'dusk' : 'day', bldOp: S.active && S.toNext != null && S.toNext < 250 ? 0.35 : 0.6 }); };
  const glFrame = (ts) => {
    const S = NAV.st, busy = S.active || Car.drive, easing = Cam.easing;
    const fps = busy || easing ? 30 : 8;
    if (ts - lastFrame < 1000 / fps - 2) return;
    const dt = Math.min(0.25, lastFrame ? (ts - lastFrame) / 1000 : 0.03); lastFrame = ts;
    // weaker phones: if frames keep coming slowly while driving, drop the 3D tilt (S10-class phones stay smooth)
    { const nw = Date.now(); if ((Car.spd || 0) < 3) Cam.stopT = Cam.stopT || nw; else Cam.stopT = 0; }
    if (busy) { Cam.n++; if (dt > 0.075) Cam.slow++; if (Cam.n >= 150) { const now2 = Date.now();
      if (Cam.slow > 60 && !NAV.lowFx) { NAV.lowFx = true; NAV.lowFxAt = now2; NAV.logEvt && NAV.logEvt('lowfx'); }
      // 0.9.20 (#226): it used to stay flat for the rest of the drive — once frames are smooth again for a while, the 3D look comes back
      // (each time it has to drop again, it waits twice as long before trying, so it never flickers)
      else if (NAV.lowFx && Cam.slow < 15 && Cam.stopT && now2 - Cam.stopT > 90000 && now2 - (NAV.lowFxAt || 0) > 60000) {   // 0.9.22: once flat while driving it stays flat until the car is stopped (it flapped 4–5 times a trip)
        NAV.lowFx = false; NAV.lowFxFlips = (NAV.lowFxFlips || 0) + 1; NAV.logEvt && NAV.logEvt('fxback'); }
      Cam.n = Cam.slow = 0; } }
    const k = Math.min(Car.spd >= 5 ? 1.2 : 1, (ts - Car.t0) / (Car.iv || 1000));
    Car.cur = [Car.from[0] + (Car.to[0] - Car.from[0]) * k, Car.from[1] + (Car.to[1] - Car.from[1]) * k];
    const d = angDiff(Car.brg, Car.brgT || 0); Car.brg = (Car.brg + Math.max(-120 * dt, Math.min(120 * dt, d * Math.min(1, dt * 4))) + 360) % 360;   // turn at most 120°/s
    van.setLatLng(Car.cur); van.setRotation(Car.brg);
    let still = Math.abs(d) < 0.5 && k >= 1;
    if (follow) {
      const g = map.gl, z0 = g.getZoom();
      let zt = z0;
      if (S.active) { const sp = Car.spd; zt = sp > 85 ? 14.8 : sp > 60 ? 15.6 : sp > 30 ? 16.4 : 16.9; if (S.toNext != null && S.toNext < 220 && sp < 75) zt = 17.3; }
      else if (Car.drive) zt = Math.max(15, Math.min(17, z0));
      if (!S.active && Cam.locZ != null) { if (Date.now() < Cam.locUntil && Math.abs(Cam.locZ - z0) > 0.03) zt = Cam.locZ; else Cam.locZ = null; }   // 0.9.29 (#331): zoom to the car after "Về vị trí xe"
      const bt = Car.rotate ? Car.brg : 0;
      // 0.9.17 (#170): automatic tilt — less in town, more on freeways, flatter close to a turn so the turn is easy to see
      const sp0 = Car.spd || 0, nearT = S.active && S.toNext != null && S.toNext < 250;
      const pt = NAV.cfg.tilt !== false && !NAV.lowFx && busy ? (NAV.cfg.autoPitch === false ? 52 : nearT ? 34 : sp0 > 85 ? 60 : sp0 > 60 ? 55 : sp0 > 30 ? 46 : 38) : 0;
      const z = z0 + (zt - z0) * Math.min(1, dt * 1.6), b = (g.getBearing() + angDiff(g.getBearing(), bt) * Math.min(1, dt * 5) + 360) % 360, p = g.getPitch() + (pt - g.getPitch()) * Math.min(1, dt * 1.8);
      const h = box.clientHeight || 720, pad = { top: busy ? Math.round(h * (pt ? 0.34 : 0.42)) : 0, bottom: 0, left: NAV.padL > 100 ? NAV.padL : 0, right: 0 };
      Cam.easing = Math.abs(zt - z) > 0.02 || Math.abs(angDiff(b, bt)) > 0.3 || Math.abs(pt - p) > 0.3;
      const c = g.getCenter(); const moved = Math.abs(c.lat - Car.cur[0]) + Math.abs(c.lng - Car.cur[1]) > 2e-7;
      if (moved || Cam.easing || Cam.padT !== pad.top || Cam.padL !== pad.left) { Cam.padT = pad.top; Cam.padL = pad.left; g.jumpTo({ center: [Car.cur[1], Car.cur[0]], zoom: z, bearing: b, pitch: p, padding: pad }); still = false; }
    } else Cam.easing = false;
    apply3d();
    Rot.view = (360 - map.gl.getBearing()) % 360;
    const cmp = document.getElementById('tccompassN'); if (cmp) cmp.style.transform = 'rotate(' + (-map.gl.getBearing()).toFixed(0) + 'deg)';
    if (still && !busy && !Cam.easing) { loopOn = false; }   // parked and settled: stop drawing until the next fix
  };
  NAV.carPos = () => Car.cur;
  NAV.mapCenter = () => { if (!map) return null; const c = map.getCenter(); return c && c.lat != null ? [c.lat, c.lng != null ? c.lng : c.lon] : (Array.isArray(c) ? c : null); };   // 0.9.29: for the basic checks
  /* 0.9.37: what the emulator check needs to know about the map — is there a picture, is the route drawn, which style, which engine */
  NAV.mapDebug = () => { let feats = 0, tiles = 0, loaded = false;
    let rasterOk = false;
    try { if (GLM && map) { loaded = !!map.gl.loaded() || !!map.gl.areTilesLoaded(); feats = map.gl.queryRenderedFeatures().length; rasterOk = !!(map.gl.isStyleLoaded() && map.gl.areTilesLoaded() && (NAV.__tileErr || 0) < 4); } else if (wrap) { tiles = wrap.querySelectorAll('.leaflet-tile-loaded').length; loaded = tiles > 0; } } catch (e) {}
    return { engine: GLM ? 'gl' : 'old', style: layerKey, route: !!routeL, rasterOk, tileErr: NAV.__tileErr || 0, alts: NAV.__altDrawn || 0, feats, tiles, loaded, shown: !!NAV.__shown, w: box ? box.clientWidth : 0, h: box ? box.clientHeight : 0 }; };
  /* the old picture map (Leaflet) is what shows when the vector map cannot load — the check switches to it once and back */
  NAV.__rebuild = (eng) => { NAV.__forceOld = eng === 'old'; NAV.__glFailed = false; if (!map) return;
    try { if (GLM) map.gl.remove(); else map.remove(); } catch (e) {}
    if (box) box.innerHTML = ''; map = null; van = null; layer = null; layerKey = ''; lastSig = ''; fittedSig = ''; routeL = routeC = routeG = trailL = passedL = null; altL = []; marks = []; passedL0 = '';
    GLM = false; loopOn = false; if (box) { box.__first = false; box.__sz = ''; } NAV.__shown = false; redraw(); };
  NAV.debug = () => ({ engine: NAV.engine, carBrg: Car.brg, carBrgT: Car.brgT, mapBrg: GLM && map ? map.gl.getBearing() : -Rot.view, pitch: GLM && map ? map.gl.getPitch() : 0, zoom: map ? map.getZoom() : 0, follow, lowFx: NAV.lowFx, cur: Car.cur });
  NAV.ahead = (km) => {   // #85: sample points on the remaining route (every ~1.5 km, up to km)
    const S = NAV.st, R = S.route; if (!R || !S.active || !R.pts) return null;
    const c = S.snap && S.snap.p ? S.snap.p : (lastVan || R.pts[0]); let best = 0, bd = 1e9;
    for (let i = 0; i < R.pts.length; i += 2) { const d = dist(c, R.pts[i]); if (d < bd) { bd = d; best = i; } }
    const out = [c]; let acc = 0, run = 0;
    for (let i = best + 1; i < R.pts.length && acc < km * 1000; i++) { const d = dist(R.pts[i - 1], R.pts[i]); acc += d; run += d; if (run > 1500) { out.push(R.pts[i]); run = 0; } }
    if (out.length < 2 && R.pts.length > best + 1) out.push(R.pts[Math.min(R.pts.length - 1, best + 20)]);
    return out.slice(0, 25);
  };

  // ---------------- search (Photon) ----------------
  const ICON = { fuel: '⛽', supermarket: '🛒', convenience: '🛒', marketplace: '🛒', cafe: '☕', restaurant: '🍜', fast_food: '🍔', place_of_worship: '⛪', school: '🏫', hospital: '🏥', pharmacy: '💊', chemist: '💊', parking: '🅿', doityourself: '🔧', hardware: '🔧', mall: '🏬', department_store: '🏬', bank: '🏦', post_office: '✉', house: '🏠', residential: '🏠', car_repair: '🔧', hotel: '🏨', park: '🌳', station: '🚉', aerodrome: '✈' };

  // 0.9.10 (#86): Here-style pictograms per place type — envelope for post office, cross for church…
  const PG = {
    post: ['#D9342B', 'M3 6h18v12H3z|M3 6l9 7 9-7'], church: ['#6B5BD2', 'M12 2v20|M6 8h12'], temple: ['#C9761E', 'M3 9 12 3l9 6|M5 9v11h14V9|M9 20v-6h6v6|M2 9h20'], mosque: ['#2E8B57', 'M12 3c-4 3-6 5-6 9h12c0-4-2-6-6-9z|M5 12v8h14v-8|M10 20v-4h4v4'],
    school: ['#E0A100', 'M2 9l10-5 10 5-10 5z|M6 11v5c3 2 9 2 12 0v-5'], uni: ['#E0A100', 'M2 9l10-5 10 5-10 5z|M6 11v5c3 2 9 2 12 0v-5|M22 9v6'], hospital: ['#D9342B', 'M12 5v14|M5 12h14'], pharmacy: ['#2E9E4F', 'M12 5v14|M5 12h14|M4 4h16v16H4z'], clinic: ['#D9342B', 'M8 3v6a4 4 0 0 0 8 0V3|M12 13v3a4 4 0 0 0 8 0v-2|M20 12a1 1 0 1 0 0 .1'], dentist: ['#3A8DDE', 'M7 3c-3 0-4 3-3 6l2 11h3l1-6h4l1 6h3l2-11c1-3 0-6-3-6-2 0-3 1-5 1S9 3 7 3z'],
    fuel: ['#1F6FB5', 'M4 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15|M3 20h12|M6 7h6v4H6z|M14 9h2l2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3'], ev: ['#16A34A', 'M13 2 5 13h6l-1 9 8-11h-6z'], repair: ['#5B6B78', 'M14 7a4 4 0 0 0-5 5L3 18l3 3 6-6a4 4 0 0 0 5-5l-3 3-3-3z'], wash: ['#3A8DDE', 'M5 15l2-5h10l2 5|M4 15h16v4H4z|M8 3v3|M12 2v3|M16 3v3'], parking: ['#1F6FB5', 'M8 20V4h5a4 4 0 0 1 0 8H8'],
    shop: ['#E3672A', 'M3 7h18l-2 11H5z|M8 7V5a4 4 0 0 1 8 0v2'], cart: ['#E3672A', 'M2 3h3l3 12h11l2-8H6|M9 20a1 1 0 1 0 .1 0|M18 20a1 1 0 1 0 .1 0'], hardware: ['#5B6B78', 'M3 21 14 10|M14 3l7 7-4 4-7-7z'],
    food: ['#E3672A', 'M7 2v9|M4 2v6a3 3 0 0 0 6 0V2|M7 11v11|M17 2c-2 2-3 5-3 8h3v12|M17 2v20'], cafe: ['#8B5A2B', 'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z|M17 10h2a2 2 0 0 1 0 4h-2|M8 2v3|M12 2v3'], fast: ['#E3672A', 'M4 11c0-4 4-6 8-6s8 2 8 6z|M3 14h18|M4 17h16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3'], bar: ['#8E44AD', 'M4 4h16l-8 9z|M12 13v7|M8 20h8'],
    bank: ['#2C5282', 'M3 9l9-5 9 5|M5 9v9|M10 9v9|M14 9v9|M19 9v9|M3 20h18'], atm: ['#2C5282', 'M3 6h18v12H3z|M12 9v6|M10 10.5c0-1 1-1.5 2-1.5s2 .5 2 1.5-4 1-4 2.5 1 1.5 2 1.5 2-.5 2-1.5'], hotel: ['#3A6FB0', 'M3 19V7|M3 15h18v4|M21 15v-3a3 3 0 0 0-3-3h-7v6|M7 12a1.5 1.5 0 1 0 .1 0'],
    park: ['#2E8B57', 'M12 2 5 12h4l-3 5h12l-3-5h4z|M12 17v5'], beach: ['#E0A100', 'M3 20h18|M12 20 8 6|M3 9c3-4 9-5 13-2-4-1-8 0-13 2z|M17 4a3 3 0 1 0 .1 0'], library: ['#7A5C3A', 'M4 4h5v16H4z|M10 4h4v16h-4z|M15 5l4-1 3 15-4 1z'],
    train: ['#1F6FB5', 'M6 3h12a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2z|M4 10h16|M8 21l2-3|M16 21l-2-3'], bus: ['#1F6FB5', 'M5 4h14a1 1 0 0 1 1 1v12H4V5a1 1 0 0 1 1-1z|M4 11h16|M7 17v3|M17 17v3'], plane: ['#3A6FB0', 'M2 13l9-2V5a1 1 0 0 1 2 0v6l9 2v2l-9-1v4l2 2v1l-3-1-3 1v-1l2-2v-4l-9 1z'],
    police: ['#1E3A8A', 'M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z|M9 12l2 2 4-4'], fire: ['#D9342B', 'M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3 0-5 1-8z'], gym: ['#5B6B78', 'M6 7v10|M18 7v10|M3 9v6|M21 9v6|M6 12h12'], toilets: ['#3A6FB0', 'M7 4a1.5 1.5 0 1 0 .1 0|M5 9h4v6H5z|M6 15v5|M8 15v5|M17 4a1.5 1.5 0 1 0 .1 0|M14 16l3-7 3 7z|M16 16v4|M18 16v4|M12 3v18'],
    house: ['#4A6FA5', 'M3 11 12 3l9 8|M5 10v10h14V10|M10 20v-6h4v6'], road: ['#5B6B78', 'M8 3 5 21|M16 3l3 18|M12 4v3|M12 10v3|M12 16v3'], pin: ['#D9342B', 'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z|M12 10a2 2 0 1 0 .1 0']
  };
  const PGK = { post_office: 'post', post_box: 'post', place_of_worship: 'church', church: 'church', cathedral: 'church', chapel: 'church', temple: 'temple', buddhist: 'temple', mosque: 'mosque', school: 'school', kindergarten: 'school', college: 'uni', university: 'uni', hospital: 'hospital', pharmacy: 'pharmacy', chemist: 'pharmacy', clinic: 'clinic', doctors: 'clinic', dentist: 'dentist',
    fuel: 'fuel', charging_station: 'ev', car_repair: 'repair', tyres: 'repair', car_wash: 'wash', parking: 'parking', parking_entrance: 'parking', supermarket: 'cart', convenience: 'cart', marketplace: 'cart', mall: 'shop', department_store: 'shop', clothes: 'shop', shoes: 'shop', electronics: 'shop', doityourself: 'hardware', hardware: 'hardware', trade: 'hardware',
    restaurant: 'food', food_court: 'food', cafe: 'cafe', bakery: 'cafe', fast_food: 'fast', bar: 'bar', pub: 'bar', biergarten: 'bar', bank: 'bank', atm: 'atm', bureau_de_change: 'bank', hotel: 'hotel', motel: 'hotel', hostel: 'hotel', guest_house: 'hotel', caravan_site: 'hotel', camp_site: 'park',
    park: 'park', garden: 'park', nature_reserve: 'park', playground: 'park', beach: 'beach', library: 'library', station: 'train', train_station: 'train', halt: 'train', tram_stop: 'train', bus_station: 'bus', bus_stop: 'bus', aerodrome: 'plane', airport: 'plane', terminal: 'plane', police: 'police', fire_station: 'fire', fitness_centre: 'gym', sports_centre: 'gym', toilets: 'toilets',
    house: 'house', residential: 'house', apartments: 'house', building: 'house', motorway: 'road', trunk: 'road', primary: 'road', secondary: 'road', tertiary: 'road', street: 'road', road: 'road' };
  const pgCache = {};
  NAV.pict = (kind, isHouse) => { const k = PGK[kind] || (isHouse ? 'house' : 'pin'); if (pgCache[k]) return pgCache[k]; const g = PG[k];
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 36 36"><circle cx="12" cy="12" r="18" fill="' + g[0] + '"/>' + g[1].split('|').map((d) => '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>').join('') + '</svg>';
    return (pgCache[k] = { url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg), bg: g[0], key: k }); };
  NAV.iconOf = (kind) => ICON[kind] || '📍';
  const logoOf = (n) => (window.tcLogo && n) ? window.tcLogo(n) : '';
  NAV.logoOf = logoOf;
  const toPlace = (f, near) => {
    const p = f.properties || {}, c = f.geometry.coordinates;
    const street = (p.housenumber ? p.housenumber + ' ' : '') + (p.street || '');
    const name = p.name || street || p.city || 'Không tên';
    const area = [p.name && street ? street : '', p.district || p.locality || p.city || '', p.state === 'Victoria' ? 'VIC' : p.state || ''].filter(Boolean).join(', ');
    const pl = { name, sub: area, lat: c[1], lon: c[0], kind: p.osm_value || '', icon: ICON[p.osm_value] || (p.housenumber ? '🏠' : '📍'), house: !!p.housenumber, hno: p.housenumber || '' };
    pl.st = { Victoria: 'VIC', 'South Australia': 'SA', 'New South Wales': 'NSW', Queensland: 'QLD', 'Australian Capital Territory': 'ACT', 'Western Australia': 'WA', Tasmania: 'TAS', 'Northern Territory': 'NT' }[p.state] || '';
    pl.logo = logoOf(p.name || ''); if (near) pl.km = dist(near, [pl.lat, pl.lon]) / 1000;
    churchFix(pl);
    return pl;
  };
  // 0.9.19 (#188): churches get the cross by their name too (many are tagged only as a building)
  const CHURCH_RX = /\b(church|cathedral|parish|chapel|basilica|catholic|anglican|uniting church|presbyterian|lutheran|orthodox|nhà thờ|giáo xứ|giáo họ|thánh đường)\b/i;
  const churchFix = (pl) => { if (pl && CHURCH_RX.test(pl.name || '') && !/(school|college|hall|op shop|car park|parking)\b/i.test(pl.name || '')) { pl.kind = 'church'; pl.icon = '✝'; } else if (pl && pl.kind === 'place_of_worship' && /(st |saint|our lady|holy|sacred|mary|christ)/i.test(pl.name || '')) { pl.kind = 'church'; pl.icon = '✝'; } return pl; };
  NAV.churchFix = churchFix;
  // 0.9.19 (#187): equally good name matches → the nearer one first; a clearly better name match still wins
  const fold = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const matchScore = (q, name) => { const Q = fold(q), N = fold(name); if (!Q || !N) return 0; if (N === Q) return 4; if (N.indexOf(Q) === 0) return 3;
    const qw = Q.split(' '), nw = N.split(' '); const all = qw.every((w) => nw.some((x) => x.indexOf(w) === 0)); if (all) return N.indexOf(Q) >= 0 ? 2.5 : 2; return qw.some((w) => nw.some((x) => x.indexOf(w) === 0)) ? 1 : 0; };
  const rankRes = (q, arr) => { const mine = arr.filter((p) => p.mine), rest = arr.filter((p) => !p.mine);
    rest.forEach((p, i) => { const m = matchScore(q, p.name); p._s = (m >= 3 ? 3 : m >= 2 ? 2 : m) - (p.warn ? 3 : 0); p._i = i; });
    rest.sort((a, b) => (b._s - a._s) || ((a.km != null && b.km != null) ? a.km - b.km : a._i - b._i));
    return mine.concat(rest); };
  NAV.rankRes = rankRes;
  let sT = 0, sSeq = 0;
  // 0.9.11 (#98): every lookup gives up after a few seconds instead of spinning forever
  const tfetch = (u, ms) => { const ac = window.AbortController ? new AbortController() : null; const t = setTimeout(() => ac && ac.abort(), ms || 7000); return fetch(u, ac ? { signal: ac.signal } : {}).finally(() => clearTimeout(t)); };
  NAV.tfetch = tfetch;
  // ---- HERE place search (0.9.24) ----
  const hereSearchToday = () => (LS.get('tc-hscnt', {})[today()] || 0);
  const hereSearchOk = () => !!(NAV.cfg.hereKey && hereSearchToday() < 400);
  const hereSearchCount = () => { const o = {}; o[today()] = hereSearchToday() + 1; LS.set('tc-hscnt', o); };
  // "Unit 23/68 Eucumbene Dr", "23/68 Eucumbene", "68 Eucumbene" → house number 68 (and unit 23)
  const houseWanted = (q) => { const t = String(q || ''); let m = t.match(/(?:unit|u|shop|suite|apt|lot)?\s*(\d+[a-z]?)\s*\/\s*(\d+[a-z]?)\b/i); if (m) return { unit: m[1], no: m[2].toLowerCase() };
    m = t.match(/^\s*(?:unit\s+(\d+[a-z]?)\s*,?\s*)?(\d+[a-z]?)\s+[a-z]/i); return m ? { unit: m[1] || '', no: m[2].toLowerCase() } : null; };
  const SHORT_ST = { Victoria: 'VIC', 'South Australia': 'SA', 'New South Wales': 'NSW', Queensland: 'QLD', 'Australian Capital Territory': 'ACT', 'Western Australia': 'WA', Tasmania: 'TAS', 'Northern Territory': 'NT' };
  const hereToPlace = (it, near, want, q) => { const a = it.address || {}, isAddr = /houseNumber|street|addressBlock/.test(it.resultType || '');
    const street = [a.houseNumber, a.street].filter(Boolean).join(' ');
    let name = isAddr ? (street || it.title) : (it.title || street);
    if (isAddr && want && want.unit && a.houseNumber && String(a.houseNumber).toLowerCase() === want.no) name = 'Unit ' + want.unit + '/' + street;
    const area = [!isAddr && street ? street : '', a.district || a.city || '', a.stateCode || SHORT_ST[a.state] || ''].filter(Boolean).join(', ');
    const cat = ((it.categories || [])[0] || {}).name || '';
    const pl = { name, sub: area, lat: it.position.lat, lon: it.position.lng, kind: cat.toLowerCase(), icon: isAddr ? (a.houseNumber ? '🏠' : '📍') : (ICON[cat.toLowerCase()] || '📍'), house: !!a.houseNumber, src: 'here' };
    if (want && isAddr && a.houseNumber && String(a.houseNumber).toLowerCase() !== want.no) { pl.warn = 1; pl.sub = '⚠ Không có số ' + want.no + ' — đây là số ' + a.houseNumber + (area ? ' · ' + area : ''); }
    if (want && isAddr && !a.houseNumber) { pl.warn = 1; pl.sub = '⚠ Không có số ' + want.no + ' — chỉ ra con đường' + (area ? ' · ' + area : ''); }
    pl.st = a.stateCode || SHORT_ST[a.state] || ''; pl.logo = logoOf(it.title || ''); if (near) pl.km = dist(near, [pl.lat, pl.lon]) / 1000; churchFix(pl); return pl; };
  NAV._hereToPlace = hereToPlace; NAV._houseWanted = houseWanted;
  NAV.search = (q, near, cb) => {
    clearTimeout(sT); q = (q || '').trim(); if (q.length < 3) { cb([]); return; }
    const local = NAV.knownPlaces().filter((p) => p.name.toLowerCase().indexOf(q.toLowerCase()) >= 0).slice(0, 3).map((p) => Object.assign({ mine: true }, p));
    sT = setTimeout(() => {
      const my = ++sSeq;
      // 0.9.24 (#268 #269): with Tom's HERE key, search HERE first — it knows business names (CT Technology Solutions) and unit
      // numbers (Unit 23/68 …); a result on another house number than the one typed is flagged, never passed off as it
      if (hereSearchOk()) { hereSearchCount();
        const at = near || [-37.81, 144.96], hu = 'https://discover.search.hereapi.com/v1/discover?limit=10&lang=en&in=countryCode:AUS&at=' + at[0].toFixed(4) + ',' + at[1].toFixed(4) + '&q=' + encodeURIComponent(q) + '&apikey=' + encodeURIComponent(NAV.cfg.hereKey);
        tfetch(hu, 7000).then((r) => { if (!r.ok) throw new Error('here ' + r.status); return r.json(); }).then((j) => { if (my !== sSeq) return;
          const want = houseWanted(q), list = (j.items || []).filter((it) => it.position).map((it) => hereToPlace(it, near, want, q));
          if (!list.length) throw new Error('empty'); cb(rankRes(q, local.concat(list)).slice(0, 8)); })
          .catch(() => { if (my === sSeq) photonSearch(); });
        return; }
      photonSearch(); }, 380);
    const photonSearch = () => { const my = sSeq;
      const u = 'https://photon.komoot.io/api/?limit=12&lang=en&bbox=112.9,-43.8,153.7,-10.6&q=' + encodeURIComponent(q) + (near ? '&lat=' + near[0].toFixed(4) + '&lon=' + near[1].toFixed(4) : '');
      tfetch(u, 7000).then((r) => r.json()).then((j) => { if (my === sSeq) { const want = houseWanted(q); cb(rankRes(q, local.concat((j.features || []).map((f) => { const pl = toPlace(f, near); if (want && pl.hno && String(pl.hno).toLowerCase() !== want.no) { pl.warn = 1; pl.sub = '⚠ Không có số ' + want.no + ' — đây là số ' + pl.hno + (pl.sub ? ' · ' + pl.sub : ''); } return pl; }))).slice(0, 8)); } })
        .catch(() => tfetch('https://nominatim.openstreetmap.org/search?format=json&limit=6&countrycodes=au&accept-language=en&q=' + encodeURIComponent(q)).then((r) => r.json()).then((a) => { if (my === sSeq) cb(rankRes(q, local.concat((a || []).map((x) => churchFix({ name: x.display_name.split(',')[0], sub: x.display_name.split(',').slice(1, 3).join(','), lat: +x.lat, lon: +x.lon, icon: '📍', logo: logoOf(x.display_name.split(',')[0]), km: near ? dist(near, [+x.lat, +x.lon]) / 1000 : null }))))); }).catch(() => { if (my === sSeq) cb(local, true); }));
    };
  };
  NAV.reverse = (p) => fetch('https://photon.komoot.io/reverse?lang=en&lat=' + p[0] + '&lon=' + p[1]).then((r) => r.json()).then((j) => { const f = j.features && j.features[0]; if (!f) return ''; const pl = toPlace(f); return pl.name; }).catch(() => '');

  // ---------------- routing (OSRM) ----------------
  // 0.9.13 (#121): which way out of a roundabout comes from the shape of the road (OSRM's "modifier" there is the way IN —
  // always left in Australia); plain turns are checked against the road shape too
  const along = (g, m) => { let acc = 0; for (let i = 1; i < g.length; i++) { const d = dist([g[i - 1][1], g[i - 1][0]], [g[i][1], g[i][0]]); if (acc + d >= m) { const k = (m - acc) / (d || 1); return [g[i - 1][1] + (g[i][1] - g[i - 1][1]) * k, g[i - 1][0] + (g[i][0] - g[i - 1][0]) * k]; } acc += d; } const e = g[g.length - 1]; return [e[1], e[0]]; };
  // circle through 3 points (lat/lon, local flat metres) → centre [lat, lon]
  const circ3 = (a, b, c) => {
    const k = Math.cos(a[0] * RAD), X = (p) => (p[1] - a[1]) * k * 111320, Y = (p) => (p[0] - a[0]) * 110540;
    const ax = 0, ay = 0, bx = X(b), by = Y(b), cx = X(c), cy = Y(c), d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    if (Math.abs(d) < 1e-3) return null;
    const ux = ((bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d, uy = ((bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
    const r = Math.hypot(ux, uy); if (r < 4 || r > 120) return null;
    return [a[0] + uy / 110540, a[1] + ux / (k * 111320)];
  };
  // the exit node: OSRM → last intersection of the step; HERE → saved on the step (__exitLoc)
  const rbWayGeo = (m, g, xs) => {
    const P = g.map((c) => [c[1], c[0]]);
    const ent = m.location ? [m.location[1], m.location[0]] : P[0];
    let ex = m.__exitLoc ? [m.__exitLoc[1], m.__exitLoc[0]] : (xs && xs.length > 1 ? [xs[xs.length - 1].location[1], xs[xs.length - 1].location[0]] : null);
    if (!ex) return null;
    // walk the line from the entry to the exit node
    let i0 = 0, i1 = P.length - 1, bd0 = 1e9, bd1 = 1e9;
    P.forEach((q, i) => { const d0 = dist(q, ent), d1 = dist(q, ex); if (d0 < bd0) { bd0 = d0; i0 = i; } if (d1 < bd1) { bd1 = d1; i1 = i; } });
    if (i1 <= i0) { if (dist(ent, ex) < 3) return 'u'; return null; }
    const arc = [P[i0]]; let L = 0; for (let i = i0 + 1; i <= i1; i++) { L += dist(P[i - 1], P[i]); arc.push(P[i]); }
    if (L < 6) return null;
    let half = L / 2, acc = 0, mid = arc[0]; for (let i = 1; i < arc.length; i++) { const d = dist(arc[i - 1], arc[i]); if (acc + d >= half) { const t = (half - acc) / (d || 1); mid = [arc[i - 1][0] + (arc[i][0] - arc[i - 1][0]) * t, arc[i - 1][1] + (arc[i][1] - arc[i - 1][1]) * t]; break; } acc += d; }
    const C = circ3(arc[0], mid, arc[arc.length - 1]); if (!C) return null;
    const phiPos = angDiff(bearingOf(arc[0], C), bearingOf(C, arc[arc.length - 1]));
    // 0.9.21: we drive on the left, so the car enters left of the centre line and leaves left of it too — measured on the
    // circle that makes "straight on" look up to ~40° to the left (Merton St, Westwood Dr were announced "quẹo trái").
    // Take that offset out, then average with the way the exit road actually points (from the approach direction).
    const rr = dist(C, arc[0]), lane = 3.3, bias = rr > 4 ? -2 * Math.atan(lane / rr) / RAD : 0, phiP = phiPos - bias;
    let phiD = null; if (m.bearing_before != null && i1 < P.length - 1) { const rest = P.slice(i1), at = (mm) => { let acc2 = 0; for (let i = 1; i < rest.length; i++) { const dd = dist(rest[i - 1], rest[i]); if (acc2 + dd >= mm) { const t = (mm - acc2) / (dd || 1); return [rest[i - 1][0] + (rest[i][0] - rest[i - 1][0]) * t, rest[i - 1][1] + (rest[i][1] - rest[i - 1][1]) * t]; } acc2 += dd; } return null; };
      const a = at(3), b = at(20) || rest[rest.length - 1]; if (a && b && dist(a, b) > 5) phiD = angDiff(m.bearing_before, bearingOf(a, b)); }
    const phi = phiD == null ? phiP : phiP * 0.6 + phiD * 0.4;
    m.__phi = Math.round(phi); m.__phiP = Math.round(phiP); m.__phiD = phiD == null ? null : Math.round(phiD);
    // the arc length also tells a near-full loop (U-turn) from a short left exit when both land near the entry
    const turned = L / (dist(C, arc[0]) * 2 * Math.PI);
    if (turned > 0.88) return 'u';
    return Math.abs(phi) < 40 ? 's' : phi <= -40 && phi > -155 ? 'l' : phi >= 40 && phi < 155 ? 'r' : 'u';
  };
  NAV._rbWay = (m, g, xs) => rbWayGeo(m, g, xs);
  const fixStep = (s) => {
    const m = s.maneuver, g = (s.geometry && s.geometry.coordinates) || [];
    if (/roundabout|rotary/.test(m.type) && !/^exit/.test(m.type) && g.length > 1 && m.bearing_before != null) {
      // 0.9.20 (#223 #225 #231): which way out = WHERE on the circle the car leaves, seen from the centre — not the angle of
      // the road afterwards (an oblique left road read as "straight", a straight road that bends later read as "right")
      const w = rbWayGeo(m, g, s.intersections);
      if (w) m.__way = w;
      else { const len = Math.min(s.distance || 80, 90), d = angDiff(m.bearing_before, bearingOf(along(g, Math.max(10, len * 0.45)), along(g, len)));
        m.__way = Math.abs(d) < 35 ? 's' : Math.abs(d) >= 150 ? 'u' : d > 0 ? 'r' : 'l'; }
    } else if (/^(turn|end of road)$/.test(m.type) && m.bearing_before != null && m.modifier && m.modifier !== 'uturn' && g.length > 1) {
      // 0.9.20 (#227): how sharp the turn really is, measured on the new road 12–45 m after the corner (the first metres of a
      // road often leave at a slant) — a square left was announced "quẹo nhẹ qua trái"
      const len = s.distance || 0, d = len > 50 ? angDiff(m.bearing_before, bearingOf(along(g, 12), along(g, 45))) : (m.bearing_after != null ? angDiff(m.bearing_before, m.bearing_after) : 0);
      const a = Math.abs(d), sd = d > 0 ? 'right' : 'left';
      if (a >= 25) m.modifier = a >= 135 ? 'sharp ' + sd : a >= 55 ? sd : 'slight ' + sd;
    } else if (/^(continue|new name|fork|merge|on ramp|off ramp)$/.test(m.type) && m.bearing_before != null && m.bearing_after != null && m.modifier) {
      const d = angDiff(m.bearing_before, m.bearing_after);
      if (/left/.test(m.modifier) && d > 30) m.modifier = d > 120 ? 'sharp right' : d > 55 ? 'right' : 'slight right';
      else if (/right/.test(m.modifier) && d < -30) m.modifier = d < -120 ? 'sharp left' : d < -55 ? 'left' : 'slight left';
    }
  };
  // 0.9.22 (#244c): a real turn at a crossing inside one step (the road keeps its name around the corner) had no
  // instruction, so the next one was spoken during that turn and sounded reversed — split the step there into a turn
  const splitHidden = (steps) => { const out = [];
    steps.forEach((s) => { const X = s.intersections || [], g = (s.geometry && s.geometry.coordinates) || [];
      if (X.length < 2 || g.length < 3 || /roundabout|rotary|arrive|depart/.test(s.maneuver.type) || s.mode === 'ferry') { out.push(s); return; }
      let cur = s, cutFrom = 0;
      for (let k = 1; k < X.length; k++) { const x = X[k]; if (!x.bearings || x.bearings.length < 3 || x.in == null || x.out == null) continue;
        const inB = (x.bearings[x.in] + 180) % 360, outB = x.bearings[x.out], d = angDiff(inB, outB), a = Math.abs(d); if (a < 45 || a > 160) continue;
        let gi = -1, bd = 1e9; for (let i = cutFrom + 1; i < g.length - 1; i++) { const dd = dist([g[i][1], g[i][0]], [x.location[1], x.location[0]]); if (dd < bd) { bd = dd; gi = i; } }
        if (gi < 0 || bd > 8) continue;
        const gA = g.slice(cutFrom, gi + 1), gB = g.slice(gi), lenA = gA.reduce((t, c, i) => i ? t + dist([gA[i - 1][1], gA[i - 1][0]], [c[1], c[0]]) : 0, 0);
        const head = Object.assign({}, cur, { geometry: { type: 'LineString', coordinates: gA }, distance: lenA, duration: (cur.duration || 0) * lenA / (cur.distance || 1), intersections: (cur.intersections || []).filter((y) => X.indexOf(y) < k) });
        const sd = d > 0 ? 'right' : 'left', mod = a >= 135 ? 'sharp ' + sd : a >= 60 ? sd : 'slight ' + sd;
        const tail = Object.assign({}, s, { geometry: { type: 'LineString', coordinates: gB }, distance: Math.max(0, (cur.distance || 0) - lenA), duration: Math.max(0, (cur.duration || 0) * (1 - lenA / (cur.distance || 1))), intersections: X.slice(k),
          maneuver: { type: 'turn', modifier: mod, bearing_before: inB, bearing_after: outB, location: x.location }, __synth: true });
        out.push(head); cur = tail; cutFrom = gi; }
      out.push(cur); });
    return out; };
  // 0.9.22 (#244c): "continue / new name" where the road really turns ≥ 40° is said as a turn
  const fixContinue = (s) => { const m = s.maneuver, g = (s.geometry && s.geometry.coordinates) || [];
    if (!/^(continue|new name)$/.test(m.type) || m.bearing_before == null || g.length < 2) return;
    const len = s.distance || 0, d = len > 50 ? angDiff(m.bearing_before, bearingOf(along(g, 12), along(g, 45))) : (m.bearing_after != null ? angDiff(m.bearing_before, m.bearing_after) : 0), a = Math.abs(d);
    if (a >= 40 && a <= 160) { const sd = d > 0 ? 'right' : 'left'; m.type = 'turn'; m.modifier = a >= 135 ? 'sharp ' + sd : a >= 60 ? sd : 'slight ' + sd; } };
  // 0.9.22 (#244d): the step list of each route goes into the trip file (in pieces — one event holds 160 letters)
  const logSteps = (R) => { if (!NAV.logEvt || !R || !R.steps) return; let buf = '';
    R.steps.forEach((st, i) => { const it = i + ':' + Math.round(st.at) + ':' + (st.mtype || '') + ':' + (st.mod || '') + ':' + String(st.name || '').slice(0, 24) + ';';
      if ((buf + it).length > 155) { NAV.logEvt('steps', buf); buf = ''; } buf += it; }); if (buf) NAV.logEvt('steps', buf); };
  NAV._splitHidden = (st) => splitHidden(st); NAV._laneInfo = (s, p) => laneInfo(s, p);
  const OSRM = 'https://router.project-osrm.org/route/v1/driving/';
  const build = (r, wps, noEx) => {
    const pts = [], steps = [], cum = [0]; let tolls = []; let legI = 0, uturns = 0;
    r.legs.forEach((leg) => { if (!leg.__split) { leg.steps = splitHidden(leg.steps || []); leg.__split = true; } });
    r.legs.forEach((leg, li) => leg.steps.forEach((s, si) => {
      const g = (s.geometry && s.geometry.coordinates) || [];
      fixContinue(s); fixStep(s);
      // 0.9.24 (#267): into a roundabout and out on the SAME road (Caroline Springs Blvd, Taylors Rd) = straight on, whatever
      // the bend of the circle says — unless the geometry shows a real turn back (U-turn) or a square turn
      if (/roundabout|rotary/.test(s.maneuver.type) && !/^exit/.test(s.maneuver.type)) { const pv = leg.steps[si - 1], a0 = rdKey(nm(s)), b0 = pv ? rdKey(nm(pv)) : '';
        const phi = s.maneuver.__phi; if (a0 && a0 === b0 && s.maneuver.__way !== 'u' && (phi == null ? !(s.maneuver.exit === 1 || s.maneuver.exit >= 3) || /slight/.test(s.maneuver.modifier || '') : Math.abs(phi) < 60)) { s.maneuver.__way = 's'; s.maneuver.__same = 1; } }
      if (s.maneuver.type !== 'depart' && s.maneuver.type !== 'arrive' && (s.maneuver.modifier === 'uturn' || s.maneuver.__way === 'u')) uturns++;   // #224
      const startIdx = Math.max(0, pts.length - 1);
      g.forEach((c, k) => { if (pts.length && k === 0) return; pts.push([c[1], c[0]]); if (pts.length > 1) cum.push(cum[cum.length - 1] + dist(pts[pts.length - 2], pts[pts.length - 1])); });
      const isWp = s.maneuver.type === 'arrive' && li < r.legs.length - 1;
      // one roundabout = one instruction: drop "exit roundabout" and a second roundabout step a few metres later (#121)
      const rb = /roundabout|rotary/.test(s.maneuver.type), prev = steps[steps.length - 1];
      if (/^exit (roundabout|rotary)$/.test(s.maneuver.type) || (rb && prev && prev.rb && (cum[startIdx] || 0) - prev.at < 45)) { legI = li; return; }
      const rd = nm(s), tx0 = viText0(s, isWp ? (wps[li + 1] && wps[li + 1].name) : (s.maneuver.type === 'arrive' ? (wps[wps.length - 1] && wps[wps.length - 1].name) : ''));
      const cut = rd && !/^(arrive|off ramp)$/.test(s.maneuver.type) ? Math.max(tx0.lastIndexOf(' vô ' + rd), tx0.lastIndexOf(' theo ' + rd)) : -1;
      steps.push({ road: cut > 0 ? rd.replace(/\s*\(.*\)$/, '') : '', pre: cut > 0 ? tx0.slice(0, cut) + (tx0.indexOf(' theo ' + rd, cut) === cut ? ' theo' : ' vô') : '', rb, idx: startIdx, at: cum[startIdx] || 0, plain: viText0(Object.assign({}, s, { name: '', ref: '', destinations: '', exits: '' }), ''), text: viText(s, isWp ? (wps[li + 1] && wps[li + 1].name) : (s.maneuver.type === 'arrive' ? (wps[wps.length - 1] && wps[wps.length - 1].name) : '')), tEn: enText(s, isWp ? (wps[li + 1] && wps[li + 1].name) : (s.maneuver.type === 'arrive' ? (wps[wps.length - 1] && wps[wps.length - 1].name) : '')), tVi: viText0(s, isWp ? (wps[li + 1] && wps[li + 1].name) : (s.maneuver.type === 'arrive' ? (wps[wps.length - 1] && wps[wps.length - 1].name) : '')), ico: iconKey(s), name: nm(s), dist: s.distance, leg: li, wp: s.maneuver.type === 'arrive', ut: /uturn/.test(s.maneuver.modifier || ''), lanes: laneInfo(s, leg.steps[si - 1]), mtype: s.maneuver.type, mod: s.maneuver.modifier || '', dest: s.destinations || '', exitNo: s.exits || '', ref: s.ref || '' });
      (s.intersections || []).forEach((x) => { if ((x.classes || []).indexOf('toll') >= 0 && s.name && tolls.indexOf(s.name) < 0) tolls.push(s.name); });
      legI = li;
    }));
    if (!pts.length) r.geometry.coordinates.forEach((c) => pts.push([c[1], c[0]]));
    while (cum.length < pts.length) cum.push(cum[cum.length - 1]);
    // speed limits along the route: OSRM gives one value per segment of the overview line (#92)
    const lim = []; try {
      const og = r.geometry.coordinates; let gi = 0, acc = 0;
      r.legs.forEach((l) => { const ms = (l.annotation && l.annotation.maxspeed) || []; ms.forEach((m) => { const a2 = og[gi], b2 = og[gi + 1]; if (!b2) return; const v = m && m.speed ? (m.unit === 'mph' ? Math.round(m.speed * 1.609) : m.speed) : null; if (!lim.length || lim[lim.length - 1].v !== v) lim.push({ at: acc, v }); acc += dist([a2[1], a2[0]], [b2[1], b2[0]]); gi++; }); });
    } catch (e) {}
    // 0.9.22: onto a ramp and off again back to the same road within 3 km (Robinsons Rd) — a route like that is pushed down the list
    let loops = 0; steps.forEach((st, i) => { if (!/on ramp/.test(st.mtype) || i < 1) return; const before = rdKey(steps[i - 1].name);
      for (let j = i + 1; j < steps.length && steps[j].at - st.at < 3000; j++) if (/off ramp/.test(steps[j].mtype)) { const after = rdKey((steps[j + 1] || {}).name || steps[j].name); if (before && after === before) loops++; break; } });
    return { id: Math.random().toString(36).slice(2, 8), lim, limSrc: r.limSrc || 'osm', pts, cum, steps, dist: r.distance, dur: r.duration, uturns, loops, tolls, noEx: !!noEx, legs: r.legs.map((l) => ({ dist: l.distance, dur: l.duration })) };
  };
  // 0.9.12 (#113): every routing call has a time limit, and a second server answers when the first is slow or busy
  const OSRM2 = 'https://routing.openstreetmap.de/routed-car/route/v1/driving/';
  // ---- HERE routing (#125): traffic-aware routes from HERE when Tom has put his HERE key in Cài Đặt;
  // the app limits itself to 300 HERE requests a day (far under the free allowance) and falls back to OSRM ----
  const HERE = 'https://router.hereapi.com/v8/routes';
  const today = () => new Date().toISOString().slice(0, 10);
  NAV.hereToday = () => (LS.get('tc-herecnt', {})[today()] || 0);
  const hereOk = () => !!(NAV.cfg.hereKey && NAV.hereToday() < 300);
  const hereCount = () => { const o = {}; o[today()] = NAV.hereToday() + 1; LS.set('tc-herecnt', o); };
  // HERE "flexible polyline" decoder (format published by HERE, MIT)
  const FPC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const fpDecode = (str) => {   // numbers stay far below 2^53 for road coordinates, so plain Number maths is exact
    const vals = []; let r = 0, mul = 1;
    for (let q = 0; q < str.length; q++) { const v = FPC.indexOf(str.charAt(q)); r += (v & 31) * mul; if ((v & 32) === 0) { vals.push(r); r = 0; mul = 1; } else mul *= 32; }
    const hdr = vals[1], prec = hdr & 15, third = (hdr >> 4) & 7, f = Math.pow(10, prec);
    const sg = (x) => (x % 2 ? -(x + 1) / 2 : x / 2);
    const out = []; let la = 0, lo = 0;
    for (let k = 2; k < vals.length;) { la += sg(vals[k]); lo += sg(vals[k + 1]); k += third ? 3 : 2; out.push([la / f, lo / f]); }
    return out;
  };
  const hereToOsrm = (j) => {
    if (!j || !j.routes || !j.routes.length) throw new Error((j && (j.title || j.error_description)) || 'here');
    const routes = j.routes.map((rt) => {
      let allC = [], D = 0, T = 0;
      const legs = rt.sections.map((sec) => {
        const pts = fpDecode(sec.polyline), C = pts.map((q) => [q[1], q[0]]), acts = sec.turnByTurnActions || sec.actions || [], steps = [];
        // 0.9.22: road direction before / after a manoeuvre measured over ~20 m — HERE often puts points 1–2 m apart at a corner,
        // and the bearing of such a tiny piece can point anywhere (a straight was sometimes read as a turn)
        const brgAt = (o, back) => { o = Math.max(0, Math.min(pts.length - 1, o)); let j = o, d = 0;
          if (back) { while (j > 0 && d < 20) { d += dist(pts[j - 1], pts[j]); j--; } return j < o && d > 2 ? bearingOf(pts[j], pts[o]) : null; }
          while (j < pts.length - 1 && d < 20) { d += dist(pts[j], pts[j + 1]); j++; } return j > o && d > 2 ? bearingOf(pts[o], pts[j]) : null; };
        for (let i = 0; i < acts.length; i++) {
          const a = acts[i]; let k = i, type = 'turn', mod = 'straight', exit;
          const dir = a.direction || '', sev = a.severity || '';
          const side = (x) => x === 'left' || x === 'right' ? (sev === 'light' ? 'slight ' + x : sev === 'heavy' ? 'sharp ' + x : x) : 'straight';
          if (a.action === 'depart') type = 'depart';
          else if (a.action === 'arrive') type = 'arrive';
          else if (/^roundabout/.test(a.action)) { type = 'roundabout'; if (a.action !== 'roundaboutExit') { let j2 = i + 1; while (j2 < acts.length && acts[j2].action !== 'roundaboutExit' && acts[j2].action !== 'arrive') j2++; if (j2 < acts.length && acts[j2].action === 'roundaboutExit') k = j2; } exit = acts[k].exit; }
          else if (a.action === 'keep') { type = 'fork'; mod = dir === 'middle' ? 'straight' : 'slight ' + (dir || 'right'); }
          else if (a.action === 'uTurn') mod = 'uturn';
          else if (a.action === 'continue') { type = 'continue'; mod = 'straight'; }
          else if (/ramp|exit|enterHighway/.test(a.action)) { type = a.action === 'enterHighway' ? 'on ramp' : 'off ramp'; mod = 'slight ' + (dir === 'left' ? 'left' : 'right'); }
          else mod = side(dir);
          const nx = acts[k + 1], o0 = a.offset || 0, o1 = nx ? nx.offset : C.length - 1;
          let len = 0, dur = 0; for (let q = i; q <= k; q++) { len += acts[q].length || 0; dur += acts[q].duration || 0; }
          const road = acts[k].nextRoad || {}, nm2 = road.name && road.name[0] ? road.name[0].value : '', ref = road.number && road.number[0] ? road.number[0].value : '';
          steps.push({ distance: len, duration: dur, name: nm2, ref, geometry: { coordinates: C.slice(o0, Math.max(o0 + 2, o1 + 1)) },
            maneuver: { type, modifier: mod, exit, location: C[o0], __exitLoc: type === 'roundabout' && k > i ? C[acts[k].offset] : undefined, bearing_before: o0 > 0 ? brgAt(o0, true) : null, bearing_after: brgAt(o0, false) } });
          i = k;
        }
        const sm = sec.summary || {}; D += sm.length || 0; T += sm.duration || 0;
        allC = allC.concat(allC.length ? C.slice(1) : C);
        // #218: HERE speed limits (m/s, per span from a polyline offset) → the same shape as OSRM's maxspeed annotation
        const sp = sec.spans || [], ms = []; if (sp.length) for (let q = 0, z = 0; q < C.length - 1; q++) { while (z + 1 < sp.length && sp[z + 1].offset <= q) z++; const v = sp[z] && sp[z].speedLimit > 0 ? Math.round(sp[z].speedLimit * 3.6 / 5) * 5 : null; ms.push(v ? { speed: v, unit: 'km/h' } : { unknown: true }); }
        return { distance: sm.length || 0, duration: sm.duration || 0, steps, annotation: ms.length ? { maxspeed: ms } : undefined };
      });
      return { distance: D, duration: T, geometry: { coordinates: allC }, legs, limSrc: 'here' };
    });
    return { code: 'Ok', routes, here: true };
  };
  NAV._hereToOsrm = (j) => hereToOsrm(j); NAV._build = (r, w) => build(r, w);   // test hooks
  const hereRoute = (wps, avoid, startBrg) => {
    const ll = (w) => (+w.lat).toFixed(6) + ',' + (+w.lon).toFixed(6);
    const AV = { toll: 'tollRoad', motorway: 'controlledAccessHighway', ferry: 'ferry' }, av = (avoid || []).map((x) => AV[x]).filter(Boolean);
    const u = HERE + '?transportMode=car&origin=' + ll(wps[0]) + (startBrg != null ? ';course=' + Math.round(startBrg) : '') + '&destination=' + ll(wps[wps.length - 1]) +
      wps.slice(1, -1).map((w) => '&via=' + ll(w)).join('') + '&return=polyline,summary,turnByTurnActions&spans=speedLimit' + (wps.length === 2 ? '&alternatives=2' : '') +
      (av.length ? '&avoid[features]=' + av.join(',') : '') + (NAV.cfg.avoidArea ? '&avoid[areas]=bbox:' + ((r0) => [NAV.cfg.avoidArea[1] - r0, NAV.cfg.avoidArea[0] - r0, NAV.cfg.avoidArea[1] + r0, NAV.cfg.avoidArea[0] + r0])(NAV.cfg.avoidArea[2] || 0.03).map((x) => x.toFixed(4)).join(',') : '') + '&apikey=' + encodeURIComponent(NAV.cfg.hereKey);
    hereCount();
    return tfetch(u, 8000).then((r) => { if (!r.ok) throw new Error('here ' + r.status); return r.json(); }).then(hereToOsrm);
  };
  // ---- 0.9.19 (#193/#195): several routes, drawn on the same roads as the map, plus the way Tom usually goes ----
  const segD = (p, a, b) => { const k = Math.cos(p[0] * RAD), ax = (a[1] - p[1]) * k, ay = a[0] - p[0], bx = (b[1] - p[1]) * k, by = b[0] - p[0], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    let t = L ? -(ax * dx + ay * dy) / L : 0; t = Math.max(0, Math.min(1, t)); const x = ax + dx * t, y = ay + dy * t; return Math.sqrt(x * x + y * y) * 111195; };
  const nearLine = (p, pts, lim) => { for (let i = 0; i < pts.length - 1; i++) { if (Math.abs(pts[i][0] - p[0]) > 0.02 && Math.abs(pts[i + 1][0] - p[0]) > 0.02) continue; if (segD(p, pts[i], pts[i + 1]) < lim) return true; } return pts.length === 1 && dist(p, pts[0]) < lim; };
  const sampleBy = (pts, n) => { if (pts.length <= n) return pts.slice(); const o = []; for (let i = 0; i < n; i++) o.push(pts[Math.round(i * (pts.length - 1) / (n - 1))]); return o; };
  const simR = (a, b, lim) => { const sa = sampleBy(a.pts || a, 50); let k = 0; sa.forEach((p) => { if (nearLine(p, b.pts || b, lim || 35)) k++; }); return k / Math.max(1, sa.length); };
  NAV.simR = simR;
  const SHORT = [[/\bDrive\b/, 'Dr'], [/\bRoad\b/, 'Rd'], [/\bStreet\b/, 'St'], [/\bBoulevard\b/, 'Blvd'], [/\bAvenue\b/, 'Ave'], [/\bHighway\b/, 'Hwy'], [/\bFreeway\b/, 'Fwy'], [/\bParade\b/, 'Pde'], [/\bCircuit\b/, 'Cct'], [/\bCourt\b/, 'Ct'], [/\bCrescent\b/, 'Cres'], [/\bPlace\b/, 'Pl']];
  const mainRoad = (r) => { const m = {}; (r.steps || []).forEach((st, i) => { const nx = r.steps[i + 1]; const len = nx ? nx.at - st.at : (r.dist - st.at); const n = (st.name || '').split(/[;,(]/)[0].trim(); if (n) m[n] = (m[n] || 0) + len; });
    let best = '', bv = 0; Object.keys(m).forEach((k) => { if (m[k] > bv) { bv = m[k]; best = k; } }); SHORT.forEach(([a, b]) => { best = best.replace(a, b); }); return best.length > 20 ? best.slice(0, 19) + '…' : best; };
  NAV.mainRoad = mainRoad;
  const delay = (ms) => new Promise((ok) => setTimeout(() => ok(null), ms));
  // HERE knows the traffic; the free OSM router draws on the very roads the map shows (a divided road's correct side).
  // When both find the same way, keep the OSM line and HERE's time; anything only one of them found is kept too.
  const mergeRs = (H, O) => { const out = []; O.forEach((o) => { o._u = false; });
    H.forEach((h) => { const o = O.find((x) => !x._u && simR(h, x) > 0.88 && simR(x, h) > 0.88); if (o) { o._u = true; out.push(Object.assign(o, { dur: h.dur, tolls: h.tolls && h.tolls.length ? h.tolls : o.tolls, src: 'here+osm', traffic: true })); } else out.push(h); });
    O.forEach((o) => { if (!o._u && !out.some((r) => simR(o, r) > 0.85)) out.push(o); });
    return out; };
  // 0.9.20 (#224): a route that makes Tom turn around (U-turn, or all the way round a roundabout) counts 2½ minutes slower,
  // so a right turn that is allowed wins over "left, then U-turn on Taylors Road"
  const rScore = (r) => r.dur + (r.uturns || 0) * 150 + (r.loops || 0) * 600;
  NAV._rScore = rScore;
  NAV.route = (wps, avoid, startBrg) => {
    const O = osrmRoute(wps, avoid, startBrg).catch(() => []);
    if (!hereOk()) return O.then((rs) => { if (!rs.length) throw new Error('route'); rs.sort((a, b) => rScore(a) - rScore(b)); return rs; });
    return hereRoute(wps, avoid, startBrg).then((j) => j.routes.map((r) => Object.assign(build(r, wps, false), { src: 'here' })))
      .catch((e) => { NAV.logEvt && NAV.logEvt('here-fail', String(e && e.message)); return []; })
      .then((H) => Promise.race([O, delay(H.length ? 3000 : 20000)]).then((o) => { const rs = H.length ? mergeRs(H, o || []) : (o || []); if (!rs.length) throw new Error('route'); rs.sort((a, b) => rScore(a) - rScore(b)); return rs; }));
  };
  // one OSM route through hidden "via" points (no extra stop is announced)
  const osrmVia = (pts) => { const coords = pts.map((w) => (+w[1]).toFixed(6) + ',' + (+w[0]).toFixed(6)).join(';');
    const u = OSRM + coords + '?overview=full&geometries=geojson&steps=true&alternatives=false&continue_straight=true&waypoints=0;' + (pts.length - 1);
    return tfetch(u, 8000).then((r) => r.json()).then((j) => { if (j.code !== 'Ok' || !j.routes || !j.routes.length) throw new Error('via'); return Object.assign(build(j.routes[0], [{ lat: pts[0][0], lon: pts[0][1] }, { lat: pts[pts.length - 1][0], lon: pts[pts.length - 1][1] }], false), { src: 'osrm' }); }); };
  // more choices for a preview: detours left and right of the fastest way, and the way Tom usually drives there
  const moreRoutes = (wps, rs) => { if (wps.length !== 2 || !rs.length) return Promise.resolve(rs);
    const R0 = rs[0], a = [+wps[0].lat, +wps[0].lon], b = [+wps[1].lat, +wps[1].lon], jobs = [];
    const hab = habFind(a, b);
    if (hab) jobs.push(osrmVia([a].concat(sampleBy(hab.pts, 5).slice(1, 4), [b])).then((r) => { r._hab = true; return r; }).catch(() => null));
    if (rs.length < 4 && R0.dist > 800) { const mid = posAlong(R0, R0.dist / 2), br = bearingOf(a, b), off = Math.max(R0.dist < 5000 ? 350 : 500, Math.min(6000, R0.dist * (R0.dist < 5000 ? 0.2 : 0.14)));
      [90, -90].forEach((t) => jobs.push(osrmVia([a, destPt(mid, (br + t + 360) % 360, off), b]).catch(() => null))); }
    if (!jobs.length) return Promise.resolve(rs);
    return Promise.race([Promise.all(jobs), delay(9000).then(() => [])]).then((xs) => { const out = rs.slice();
      (xs || []).filter(Boolean).forEach((r) => { if (r._hab) { const same = out.find((x) => simR(r, x) > 0.85 && simR(x, r) > 0.85); if (same) { same.hab = true; return; } if (r.dur > R0.dur * 1.8) return; r.hab = true; out.splice(1, 0, r); return; }
        if (r.dur > R0.dur * (R0.dist < 5000 ? 2.5 : 1.8) || out.some((x) => simR(r, x) > 0.82)) return; if (out.length < 4) out.push(r); });   /* short trips: a detour costs more in % */   /* 0.9.37 (#473): looser still — up to +80% time, ≥18% different, so there are 2–3 ways */
      return out; }); };
  // ---- the way Tom usually drives (kept only on this phone) ----
  let HT = null;
  /* 0.9.37 (#472): the trace follows the destination by place, not by object — a re-route no longer starts it again */
  const habTrace = (p, spd) => { const S = NAV.st; if (!S.active || !S.dest || spd < 5) return; const D = [+S.dest.lat, +S.dest.lon];
    HT = HT && dist(HT.D, D) < 150 ? HT : { dest: S.dest, D, start: p, pts: [p] }; const l = HT.pts[HT.pts.length - 1]; if (dist(l, p) >= 70) HT.pts.push(p); if (HT.pts.length > 600) HT.pts = sampleBy(HT.pts, 300); };
  const habLoad = () => { try { return JSON.parse(localStorage.getItem('tc-habit') || '[]'); } catch (e) { return []; } };
  let habLast = null;
  /* 0.9.37 (#472): one place that learns a drive — from a guided trip that arrived, and from every drive the trip log records (drive, then parked
     more than 3 minutes), guided or not. Looser matching (150 m, ~70 % the same way, start within 2 km) so the same drive adds up instead of
     making a new entry each time. */
  const habLearn = (raw, D, why) => { try { if (!raw || raw.length < 6 || !D) return null;
      const pts = sampleBy(raw, 40).map((q) => [+q[0].toFixed(5), +q[1].toFixed(5)]);
      if (dist(pts[pts.length - 1], D) > 600) return null;
      let km = 0; for (let i = 1; i < pts.length; i++) km += dist(pts[i - 1], pts[i]); if (km < 1500) return null;
      if (habLast && Date.now() - habLast.t < 15 * 60000 && dist(habLast.D, D) < 300) return null;   /* the same drive told twice (arrived, then parked) */
      const A = habLoad(); const e = A.find((x) => dist(x.d, D) < 300 && dist(x.s, pts[0]) < 2000 && simR(pts, x.pts, 150) > 0.7 && simR(x.pts, pts, 150) > 0.7);
      if (e) { e.n = (e.n || 1) + 1; e.t = Date.now(); e.pts = pts; } else A.push({ d: D, s: pts[0], pts, n: 1, t: Date.now() });
      A.sort((x, y) => y.t - x.t); localStorage.setItem('tc-habit', JSON.stringify(A.slice(0, 40))); habLast = { t: Date.now(), D };
      const n = e ? e.n : 1; NAV.logEvt && NAV.logEvt('habit', (why || '') + ' n=' + n);
      return n; } catch (e) { return null; } };
  const habSaveTrip = () => { if (HT) habLearn(HT.pts, HT.D, 'arrive'); HT = null; };
  const habFind = (a, b) => { const A = habLoad().filter((x) => dist(x.d, b) < 300 && dist(x.s, a) < 2000 && (x.n || 1) >= 2); A.sort((x, y) => (y.n - x.n) || (y.t - x.t)); return A[0] || null; };
  NAV._habLearn = habLearn;
  NAV._habReset = () => { habLast = null; };
  /* Cài Đặt › Dẫn Đường: see and delete the familiar ways one by one */
  NAV.habList = () => habLoad().map((x, i) => ({ i, n: x.n || 1, t: x.t, d: x.d, s: x.s, name: x.name || '' }));
  NAV.habDel = (i) => { const A = habLoad(); A.splice(i, 1); try { localStorage.setItem('tc-habit', JSON.stringify(A)); } catch (e) {} };
  NAV.habName = (i, nm) => { const A = habLoad(); if (A[i]) { A[i].name = nm; try { localStorage.setItem('tc-habit', JSON.stringify(A)); } catch (e) {} } };
  NAV.habClear = () => { try { localStorage.removeItem('tc-habit'); } catch (e) {} };
  NAV.habCount = () => habLoad().length;
  const onHabit = (p) => { const S = NAV.st; if (!S.dest) return false; const A = habLoad().filter((x) => dist(x.d, [+S.dest.lat, +S.dest.lon]) < 300); return A.some((x) => nearLine(p, x.pts, 60)); };
  const osrmRoute = (wps, avoid, startBrg) => {
    const coords = wps.map((w) => (+w.lon).toFixed(6) + ',' + (+w.lat).toFixed(6)).join(';');
    // start in the direction the car is facing, so a new route does not ask for a U-turn
    const brgs = startBrg != null ? '&bearings=' + Math.round(startBrg) + ',60' + ';'.repeat(wps.length - 1) : '';
    const base = OSRM + coords + '?overview=full&geometries=geojson&steps=true&annotations=maxspeed&alternatives=' + (wps.length === 2 ? '3' : 'false') + brgs;
    const ex = (avoid || []).join(',');
    const go = (u) => tfetch(u, 8000).then((r) => { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .catch(() => tfetch(u.replace(OSRM, OSRM2), 10000).then((r) => r.json()));
    const noAnn = (u) => u.replace('&annotations=maxspeed', '');
    return go(base + (ex ? '&exclude=' + ex : '')).then((j) => j.code === 'Ok' ? j : go(noAnn(base) + (ex ? '&exclude=' + ex : ''))).then((j) => (j.code === 'Ok' || !ex) ? j : go(noAnn(base)).then((j2) => { j2.noEx = true; return j2; }))
      .then((j) => { if (j.code !== 'Ok' || !j.routes || !j.routes.length) throw new Error(j.message || 'route'); if (j.data_version) LS.set('tc-mapdate-osrm', String(j.data_version));   /* 0.9.38 (#497) */
        return j.routes.map((r) => Object.assign(build(r, wps, j.noEx), { src: 'osrm' })); });
  };
  // preview a route (Hành Trình / màn hình chính): alternatives shown grey, tap to pick
  NAV.plan = (wps, opt) => {
    opt = opt || {}; const S = NAV.st;
    S.planning = true; S.err = ''; redraw();
    return NAV.route(wps, opt.avoid || NAV.cfg.avoid).then((rs) => {
      const lab = (rs) => rs.forEach((r, i) => { const via = mainRoad(r); r.label = (i === 0 ? 'Nhanh nhất' : 'Đường ' + (i + 1) + (r.hab ? ' · ⭐ quen' : r.tolls.length < rs[0].tolls.length ? ' · không thu phí' : r.dist < rs[0].dist - 300 ? ' · ngắn hơn' : '')) + (i === 0 && r.hab ? ' · ⭐ quen' : '') + (via ? ' · qua ' + via : ''); });   /* 0.9.33 (#381) */
      S.planning = false; S.alts = rs; S.altPick = 0; S.route = rs[0]; S.wps = wps; S.dest = wps[wps.length - 1]; S.active = false; S.name = opt.name || ''; S.preview = null; S.prevFixed = false; lab(rs);
      redraw();
      // 0.9.19 (#195): a moment later add more choices (detours, the familiar way) — the fastest stays picked
      const seq = (S.planSeq = (S.planSeq || 0) + 1);
      S.moreBusy = true; moreRoutes(wps, rs).then((all) => { S.moreBusy = false; if (S.planSeq !== seq || S.active || S.alts !== rs) return; if (all.length === rs.length && !all.some((r) => r.hab)) return; const pick = S.route; S.alts = all; S.altPick = Math.max(0, all.indexOf(pick)); lab(all); redraw(); }).catch(() => {}).then(() => { if (S.moreBusy) { S.moreBusy = false; redraw(); } })
        .then(() => NAV.rgLowCheck && NAV.rgLowCheck(seq)).then(() => NAV.rgDirtCheck && NAV.rgDirtCheck(seq)).catch(() => {});   /* 0.9.31 (#354) */   /* 0.9.30 (#343): no way lower than the van */
      return rs;
    }).catch((e) => { S.planning = false; S.err = 'Không tìm được đường — kiểm tra mạng rồi thử lại'; redraw(); throw e; });
  };
  NAV.pickAlt = (i) => { const S = NAV.st; if (!S.alts[i]) return; S.altPick = i; S.route = S.alts[i]; redraw(); };
  NAV.cancel = () => { const S = NAV.st; S.active = false; S.route = null; S.alts = []; S.wps = []; S.dest = null; S.err = ''; fittedSig = ''; redraw(); };
  NAV.start = () => {
    const S = NAV.st; if (!S.route) return;
    S.active = true; S.nearDest = null; S.pinGapSaid = 0; S.idx = 0; S.along = null; S.moved = false; S.fixedStart = false; S.said = { 1: { far: 1 } }; S.saidPts = []; S.startFix = null; S.off = 0; S.offRoute = false; S.rerouting = false; S.snap = null; Car.headInit = false; S.startAt = Date.now(); S.alts = [S.route]; S.next = 1; S.toNext = S.route.steps[1] ? S.route.steps[1].at : S.route.dist;
    S.remain = S.route.dist; S.remainDur = S.route.dur; follow = true; userAt = 0;
    NAV.logEvt && NAV.logEvt('route', (S.route.src || '') + ' ' + Math.round(S.route.dist) + 'm start'); logSteps(S.route);
    const first = (() => { const R0 = S.route; for (let i = 1; i < R0.steps.length; i++) if (!vStraightRb(R0, i)) return R0.steps[i]; return R0.steps[1]; })();   // #192: skip go-straight roundabouts
    if (VEN()) say('Starting directions to ' + (S.dest ? S.dest.name : 'your destination') + '. ' + durV(S.route.dur) + ', ' + sayDist(S.route.dist) + '.' + (first ? ' In ' + sayDist(first.at) + ', ' + (first.tEn || first.text).toLowerCase() + '.' : '')); else if (NAV.cfg.clip) say('Bắt đầu chỉ đường.' + (first ? ' ' + sayDist(first.at) + ' nữa, ' + lowFirst(stepSay(first)) + '.' : '')); else say('Bắt đầu chỉ đường tới ' + (S.dest ? S.dest.name : 'nơi đến') + '. ' + durV(S.route.dur) + ', ' + sayDist(S.route.dist) + '.' + (first ? ' ' + sayDist(first.at) + ' nữa, ' + lowFirst(first.tVi || first.text) + '.' : ''));
    if (S.route.tolls.length && (NAV.cfg.avoid || []).indexOf('toll') < 0) toast('Đường này có đoạn thu phí: ' + S.route.tolls.slice(0, 2).join(', '));
    if (NAV.cfg.cams || NAV.cfg.rail !== false) loadCams(S.route.pts);
    setTimeout(() => { try { fuelAheadTip(); } catch (e) {} }, 4000);
    S.destWx = null; setTimeout(() => { try { destWeather(); } catch (e) {} }, 2500);
    redraw();
  };
  NAV.stop = (quiet) => { const S = NAV.st; if (S.active && !quiet) say(VEN() ? 'Navigation stopped' : 'Đã dừng chỉ đường'); NAV.cancel(); };
  NAV.startTo = (place, opt) => {   // one tap "Đi": route from the car to a place and start
    const here = lastVan || (window.__liveLL && window.__liveLL());
    if (!here) { toast('Chưa bắt được GPS — chờ chút rồi bấm lại'); return Promise.resolve(); }
    return NAV.plan([{ name: 'Vị trí của Tom', lat: here[0], lon: here[1] }, place], opt).then(() => { if (!opt || opt.start !== false) NAV.start(); }).catch(() => {});
  };
  // ---- 0.9.17 (#174): "Chạy thử tại nhà" — the car drives a set route by itself (Deanside → Sunshine over the freeway)
  // so lanes, warnings, the voice and the speed panel can be checked at home. Nothing is recorded while it runs.
  const DEMO = { on: false, t: 0, along: 0, fix: 100000 };
  NAV.demoOn = () => DEMO.on;
  NAV.demoStop = () => { if (!DEMO.on) return; DEMO.on = false; window.__demoOn = false; clearInterval(DEMO.t); NAV.stop(true); toast(EN() ? 'Demo drive stopped' : 'Đã dừng chạy thử'); redraw(); };
  NAV.demoStart = () => { if (DEMO.on) return NAV.demoStop();
    const here = (window.__liveLL && window.__liveLL()) || [-37.7445, 144.7352];
    toast(EN() ? 'Demo drive: finding the route…' : 'Chạy thử: đang tìm đường…');
    NAV.plan([{ name: EN() ? 'Start (demo)' : 'Xuất phát (chạy thử)', lat: here[0], lon: here[1] }, { name: 'Sunshine (' + (EN() ? 'demo' : 'chạy thử') + ')', lat: -37.7612, lon: 144.8318 }]).then(() => {
      DEMO.on = true; window.__demoOn = true; DEMO.along = 0; NAV.start();
      const R = NAV.st.route; let last = Date.now();
      DEMO.t = setInterval(() => { if (!DEMO.on || !NAV.st.active || NAV.st.route !== R) { if (DEMO.on && NAV.st.route !== R) { /* new route after a reroute: keep driving it */ } }
        const RR = NAV.st.route; if (!RR || !DEMO.on) return NAV.demoStop();
        const now = Date.now(), dt = Math.min(2, (now - last) / 1000); last = now;
        const lim = (NAV.limitNow && NAV.limitNow()) || null, v = Math.min(100, lim && lim.v ? lim.v : 60) * (NAV.st.toNext != null && NAV.st.toNext < 120 ? 0.55 : 1);
        DEMO.along = Math.min(RR.dist, (NAV.st.along != null && RR === R ? Math.max(DEMO.along, 0) : DEMO.along) + v / 3.6 * dt);
        if (DEMO.along >= RR.dist - 5) { NAV.demoStop(); return; }
        const p = posAlong(RR, DEMO.along), p2 = posAlong(RR, DEMO.along + 15), brg = bearingOf(p, p2);
        try { window.tcLive({ lat: p[0], lon: p[1], speed: Math.round(v), gpsSpeed: Math.round(v), acc: 4, bearing: brg, fresh: true, fix: ++DEMO.fix, __demo: true }); } catch (e) {}
      }, 1000);
    }).catch(() => toast(EN() ? 'Demo drive needs the internet to find the route' : 'Chạy thử cần có mạng để tìm đường'));
  };
  // ---- last 5 minutes of GPS for the quick bug report ----
  const FIXES = [];
  NAV.lastFixes = () => FIXES.filter((x) => Date.now() - x[0] < 300000);

  // ---- 0.9.19 (#192): roundabouts and road names ----
  const rdKey = (t) => (t || '').toLowerCase().split(/[;,(]/)[0].replace(/\b(road|rd|drive|dr|street|st|boulevard|blvd|avenue|ave|highway|hwy|freeway|fwy)\b/g, '').replace(/\s+/g, ' ').trim();
  const lowFirst = (t) => { t = String(t || ''); return t.charAt(0).toLowerCase() + t.slice(1); };   // keep road names as they are
  const vStraightRb = (R, i) => { const st = R.steps[i], pv = R.steps[i - 1]; if (!st || !st.rb || !pv) return false;
    const straight = /đi thẳng|go straight|straight on|continue straight/i.test((st.text || '') + ' ' + (st.tEn || '') + ' ' + (st.tVi || ''));
    const a = rdKey(st.name || st.road), b = rdKey(pv.name || pv.road); return straight && (!a || !b || a === b); };
  const vCurRoad = (R, i) => { const pv = R.steps[i - 1]; const n = pv && (pv.name || pv.road); return n ? String(n).split(/[;,(]/)[0].trim() : ''; };
  const vRoadSince = (R, i) => { let k = i - 1; const key = rdKey(vCurRoad(R, i)); while (k > 0 && (vStraightRb(R, k) || rdKey(R.steps[k - 1].name || R.steps[k - 1].road) === key)) k--; return R.steps[Math.max(0, k)].at; };
  NAV._v = { vStraightRb, vCurRoad, vRoadSince };
  // ---- live progress (called on every GPS fix) ----
  // #218: in a tunnel (no GPS for a few seconds while driving a route) the car keeps moving along the route
  // at the OBD-II speed (or the last GPS speed), for at most 3 km / 3 minutes, so turns are still announced
  const DR = { realAt: 0, on: false, last: null, along: 0, t: 0, km: 0 };
  setInterval(() => { try {
    const S = NAV.st, R = S.route; if (!S.active || !R || window.__demoOn || !DR.last || !DR.realAt) return;
    const gap = Date.now() - DR.realAt; if (gap < 3000 || gap > 180000) { if (gap > 180000 && DR.on) { DR.on = false; NAV.logEvt('dr-end', 'timeout'); } return; }
    const LV = (window.__ui && window.__ui.state.live) || {}, v = LV.obdSpeed != null ? LV.obdSpeed : (DR.last.spd || 0); if (v < 10) return;
    if (!DR.on) { DR.on = true; DR.along = S.along != null ? S.along : (R.dist - (S.remain || R.dist)); DR.t = Date.now(); DR.km = 0; NAV.logEvt('dr-start', Math.round(v)); }
    const dt = (Date.now() - DR.t) / 1000; DR.t = Date.now(); const step = v / 3.6 * dt; DR.km += step / 1000; if (DR.km > 3) return;
    DR.along = Math.min(R.dist - 5, DR.along + step); const p = posAlong(R, DR.along), p2 = posAlong(R, DR.along + 15);
    if (window.tcLive) window.tcLive({ lat: p[0], lon: p[1], speed: Math.round(v), gpsSpeed: Math.round(v), acc: 30, bearing: bearingOf(p, p2), fresh: true, fix: 'dr' + Date.now(), __dr: true });
  } catch (e) {} }, 1000);
  NAV.tick = (f) => {
    if (!(f.acc > 0)) f.acc = 999;   // 0.9.20 (#221): a fix with no accuracy is the phone's old stored position — never "perfect GPS"
    FIXES.push([Date.now(), +(+f.lat).toFixed(6), +(+f.lon).toFixed(6), Math.round(f.spd || 0), Math.round(f.acc || 0), f.brg == null ? null : Math.round(f.brg), f.still ? 1 : 0]); if (FIXES.length > 400) FIXES.shift();
    if (f.lat == null) return;
    NAV.st.fixAt = Date.now(); if (!f.dr) { DR.realAt = Date.now(); DR.on = false; DR.last = f; }
    NAV.recFix(f);
    if (!f.still && !window.__demoOn) histTick(f); camTick(f); try { restTick(f); } catch (e) {}
    const S = NAV.st, R = S.route;
    // 0.9.19 (#194): a route being previewed that starts from an old fix is planned again from the car once GPS is good
    if (!S.active && R && !S.planning && !S.prevFixed && S.wps && S.wps.length >= 2 && S.wps[0].name === 'Vị trí của Tom' && (f.acc || 99) <= 40 && R.pts.length > 1 && dist([f.lat, f.lon], R.pts[0]) > 60) {
      S.prevFixed = true; const w = [{ name: 'Vị trí của Tom', lat: +f.lat, lon: +f.lon }].concat(S.wps.slice(1)); NAV.plan(w, { name: S.name }).then(() => { NAV.st.prevFixed = true; }).catch(() => {}); return; }
    if (!S.active || !R) return;
    // 0.9.19 (#194): the route was planned from an old/indoor fix — as soon as GPS is good (≤ 40 m) and the car is more than
    // 40 m from where the line starts, plan again from the car once, even while parked (before 0.9.19 this waited for driving)
    if (!S.moved && !S.fixedStart && (f.acc || 99) <= 40 && R.pts.length > 1 && dist([f.lat, f.lon], R.pts[0]) > 40 && !S.rerouting) { S.fixedStart = true; reroute([f.lat, f.lon], null, true); return; }
    // 0.9.20 (#228): parked close to the destination (driveway, kerb a few houses short) = arrived, said once
    if ((f.spd || 0) < 4 && S.moved && R.pts.length) { const pin0 = S.dest && S.dest.lat != null ? [+S.dest.lat, +S.dest.lon] : null, usePin0 = !!(pin0 && dist(pin0, R.pts[R.pts.length - 1]) > 60);
      const dE = usePin0 ? dist([f.lat, f.lon], pin0) : Math.min(dist([f.lat, f.lon], R.pts[R.pts.length - 1]), pin0 ? dist([f.lat, f.lon], pin0) : 1e9);
      if (dE < 60 || (!usePin0 && S.remain != null && S.remain < 60)) { S.parkNear = S.parkNear || Date.now(); if (Date.now() - S.parkNear > 12000) { arrive(); return; } } else S.parkNear = 0; } else S.parkNear = 0;
    if (f.still) return;   // 0.9.16 (#151): parked — no countdown, no grey, no reroute from a wandering fix
    const p = [f.lat, f.lon], spd0 = f.spd || 0, slow = spd0 < 10; S.lastSpd = spd0;
    habTrace(p, spd0);
    // 0.9.22: within ~150 m of the end (car park, side entry) no new routes — the trip ends when the car stops or moves away again
    // 0.9.24 (#268): when the pin is well away from where the road route ends (a unit inside a complex), the pin decides — no
    // "Đã tới nơi" at the end of the road line 200 m short; at the end of the line say how far and which side the pin is
    { const pin = S.dest && S.dest.lat != null ? [+S.dest.lat, +S.dest.lon] : null, rEnd = R.pts[R.pts.length - 1], usePin = !!(pin && rEnd && dist(pin, rEnd) > 60);
      const endP = pin || rEnd, dE = usePin ? dist(p, pin) : (endP ? Math.min(dist(p, endP), dist(p, rEnd)) : 1e9);
      const lastLeg = !R.steps.slice(S.next || 1, -1).some((x) => x.wp);
      if (usePin && lastLeg && S.moved && S.remain != null && S.remain < 40 && dE > 45 && !S.pinGapSaid) { S.pinGapSaid = 1;
        const rel = angDiff(f.brg != null ? f.brg : (Car && Car.brg != null ? Car.brg : null) != null ? Car.brg : bearingOf(R.pts[Math.max(0, R.pts.length - 2)], rEnd), bearingOf(p, pin)), sd = Math.abs(rel) < 35 ? (VEN() ? 'ahead' : 'phía trước') : rel > 0 ? (VEN() ? 'on your right' : 'bên tay phải') : (VEN() ? 'on your left' : 'bên tay trái');
        say(VEN() ? 'Your destination is ' + sayDist(dE) + ' away, ' + sd + '.' : 'Nơi đến còn ' + sayDist(dE) + ', ' + sd + '.'); NAV.logEvt && NAV.logEvt('pin-gap', Math.round(dE)); }
      if (S.moved && lastLeg && ((dE < 150 && (S.remain == null || S.remain < 600 || usePin)) || S.nearDest)) {
        if (!S.nearDest) { S.nearDest = { min: dE, at: Date.now() }; NAV.logEvt && NAV.logEvt('near-dest', Math.round(dE)); }
        const Z = S.nearDest; Z.min = Math.min(Z.min, dE);
        const offLine = (() => { let b = 1e9; for (let i = Math.max(0, (S.idx || 0) - 5); i < R.pts.length - 1; i++) b = Math.min(b, segProj(p, R.pts[i], R.pts[i + 1]).d); return b; })();
        if (offLine > 30 && !Z.said) { Z.said = 1; say(VEN() ? 'You are near ' + (S.dest && S.dest.name ? S.dest.name : 'your destination') + '.' : 'Đã tới gần ' + (S.dest && S.dest.name && !NAV.cfg.clip ? S.dest.name : 'nơi đến') + '.'); }
        if (spd0 < 4) { Z.stopAt = Z.stopAt || Date.now(); if (Date.now() - Z.stopAt > 8000) { arrive(); return; } } else Z.stopAt = 0;
        if (dE > Z.min + 60 && dE > 120) { arrive(); return; }
        if (offLine > 30) { S.off = 0; S.offRoute = false; redraw(); return; }
      } }
    if (!S.startFix && (f.acc || 99) <= 25) S.startFix = p;
    if ((spd0 >= 10 && (f.acc || 99) <= 35) || (S.startFix && (f.acc || 99) <= 25 && dist(p, S.startFix) > 30)) S.moved = true;
    // 0.9.13 (#120): right after "Đi", once GPS is accurate, start the route from the car's real spot (quietly, once)
    if (!S.moved && !S.fixedStart && (f.acc || 99) <= 40 && R.pts.length > 1 && dist(p, R.pts[0]) > 40 && !S.rerouting) { S.fixedStart = true; reroute(p, null, true); return; }
    // search a little back too, so one bad GPS fix cannot push "đã chạy qua" (grey) forward for good
    let best = 1e9, bi = S.idx || 0, bt = 0; const a = Math.max(0, (S.idx || 0) - 40), b = Math.min(R.pts.length - 1, (S.idx || 0) + 600);
    for (let i = a; i < b; i++) { const q = segProj(p, R.pts[i], R.pts[i + 1]); if (q.d < best) { best = q.d; bi = i; bt = q.t; } }
    const segB = (i) => { const A = R.pts[i], B = R.pts[i + 1] || A; return bearingOf(A, B); };
    // off the route? only while really driving (parked / crawling GPS drift never counts — #120);
    // wrong way on the line, or 40 m away, two fixes in a row → new route in a few seconds (#113b)
    const wrongWay = f.brg != null && spd0 >= 12 && best > 20 && Math.abs(angDiff(segB(bi), f.brg)) > 70;
    const offLim = Math.max(Date.now() - (S.rerouteAt || 0) < 12000 ? 90 : 40, (f.acc || 0) * 1.5);
    if (!slow && (best > offLim || (wrongWay && Date.now() - (S.rerouteAt || 0) > 12000))) {
      S.off = (S.off || 0) + 1; if (S.off >= 2 && !S.offRoute) { S.offRoute = true; redraw(); }
      // 0.9.17 (#162): at most one new route every 15 s (6 s after a failed try); the new route starts a little ahead
      // of the car in its direction (at freeway speed the car has moved on while the route is being found)
      if (S.off >= 2 && !S.rerouting && Date.now() - (S.rerouteAt || 0) > (S.rerouteOk ? 15000 : 6000)) { const hb = f.brg != null ? f.brg : (Car.lastFix ? null : null);
        reroute(spd0 >= 30 && hb != null ? destPt(p, hb, Math.min(250, spd0 / 3.6 * 4)) : p, spd0 >= 15 ? hb : null, onHabit(p)); }   // #195: on Tom's usual way → re-plan quietly
      return;
    }
    if (best > Math.max(40, (f.acc || 0) * 1.5)) return;   // slow and away from the line: keep everything as it is
    const along0 = R.cum[bi] + bt * ((R.cum[bi + 1] || R.cum[bi]) - R.cum[bi]);
    if (slow && S.along != null && along0 > S.along + 12) return;   // creeping/parked: progress may go back, never jump ahead
    S.off = 0; S.idx = bi; if (S.offRoute) { S.offRoute = false; }
    { const A = R.pts[bi], B = R.pts[bi + 1] || A; const sp = [A[0] + (B[0] - A[0]) * bt, A[1] + (B[1] - A[1]) * bt];
      S.snap = { p: sp, brg: segB(bi), brgA: bearingOf(sp, posAlong(R, 40, along0)), t: Date.now() }; }
    const along = along0; S.along = along0;
    S.remain = Math.max(0, R.dist - along); S.remainDur = R.dur * (S.remain / (R.dist || 1));
    let n = 1; while (n < R.steps.length - 1 && R.steps[n].at <= along + 4) n++;
    S.next = n; S.toNext = Math.max(0, R.steps[n].at - along);
    const st = R.steps[n], spd = f.spd || 0;
    // 0.9.15 (#137): after a new route, a turn already announced is not announced again (matched by where the turn is)
    if (!S.said[n]) { const at = R.pts[Math.min(R.pts.length - 1, st.idx || 0)], old = at && (S.saidPts || []).find((q) => dist(q.p, at) < 35); S.said[n] = old ? { far: old.far, near: old.near } : {}; }
    const said = S.said[n];
    // 0.9.17 (#162): never ask for a U-turn at freeway speed — stay quiet and let the next new route pick the next exit
    if (st.ut && spd >= 50) { said.far = said.near = 1; }
    const markSaid = () => { const at = R.pts[Math.min(R.pts.length - 1, st.idx || 0)]; if (at) { S.saidPts = (S.saidPts || []).filter((q) => dist(q.p, at) >= 35).concat([{ p: at, far: said.far, near: said.near }]).slice(-20); } };
    const far = spd > 75 ? 1500 : spd > 45 ? 600 : 350, near = spd > 75 ? 350 : spd > 45 ? 160 : 70;
    const last = n === R.steps.length - 1;
    // 0.9.19 (#192): a roundabout where the car simply goes straight on the same road → one short line near it, no road name, no early call
    if (vStraightRb(R, n)) { said.far = 1; const at = spd > 75 ? 250 : 150; if (!said.near && S.toNext <= at) { said.near = 1; markSaid(); say(VEN() ? 'At the roundabout, go straight.' : 'Bùng binh, đi thẳng.'); } }
    else {
      // #192: before turning off a road Tom has been on for a while, name it once ("Sắp hết Taylors Road, 500 mét nữa quẹo trái vô …")
      const cur = vCurRoad(R, n), onLong = cur && (st.at - vRoadSince(R, n)) > 1200 && !last && rdKey(st.name || st.road) !== rdKey(cur) && !vStraightRb(R, n);
      const farD = onLong && spd <= 75 ? 500 : far;
      const pastPrev = n <= 1 || along - R.steps[n - 1].at >= 20;   // 0.9.22 (#244c): not while still in the last corner
      if (!said.far && pastPrev && S.toNext <= farD && S.toNext > near * 1.6 && (R.steps[n].at - R.steps[n - 1].at) > near * 2) { said.far = 1; markSaid();
        const body = VEN() ? 'in ' + sayDist(S.toNext) + ', ' + (st.tEn || st.text).toLowerCase() + laneSay(st) : sayDist(S.toNext) + ' nữa' + laneSay(st) + ', ' + lowFirst(stepSay(st));
        say(onLong ? (VEN() ? 'Leaving ' + cur + ' — ' + body : 'Sắp hết§' + cur + '¶' + body) : (VEN() ? body.charAt(0).toUpperCase() + body.slice(1) : body)); }
      if (!said.near && S.toNext <= near) { said.near = 1; markSaid();
        if (last) { /* #198: the arrival is said once, by arrive() */ }
        else { // #197: two turns close together are said in one go ("… rồi quẹo trái vô …")
          const nx = R.steps[n + 1], gap = nx ? nx.at - st.at : 1e9;
          if (nx && n + 1 < R.steps.length - 1 && gap <= Math.max(90, near * 1.3) && !vStraightRb(R, n + 1)) { S.said[n + 1] = { far: 1, near: 1 }; say(stepSay(st) + (VEN() ? ', then ' + (nx.tEn || nx.text).toLowerCase() : '¶rồi ' + lowFirst(stepSay(nx)))); }
          else say(stepSay(st));
          if (st.wp) toast(st.text); } }
    }
    if (last && S.toNext < 25) arrive();
    redraw();
  };
  const arrive = () => { habSaveTrip(); const S = NAV.st, d = S.dest; say(VEN() ? 'You have arrived' + (d && d.name ? ' at ' + d.name : '') + '.' : 'Đã tới nơi' + (d && d.name && !NAV.cfg.clip ? ', ' + d.name : '') + '.'); toast('🏁 Đã tới ' + (d ? d.name : 'nơi')); S.arrivedAt = Date.now(); S.active = false; setTimeout(() => { if (!NAV.st.active) NAV.cancel(); }, 45000); redraw(); };
  const reroute = (p, brg, quiet) => {
    const S = NAV.st; S.rerouteAt = Date.now(); S.rerouting = true; redraw(); NAV.logEvt && NAV.logEvt('reroute', quiet ? 'start-fix' : '');
    if (!quiet && Date.now() - (S.rerouteSaid || 0) > 25000) { S.rerouteSaid = Date.now(); say(VEN() ? 'Recalculating' : 'Đang tìm đường mới'); }
    const R = S.route; const passedLegs = R.steps.slice(0, S.next).filter((s) => s.wp).length;
    const rest = S.wps.slice(1 + passedLegs);
    if (!rest.length) { S.rerouting = false; return; }
    NAV.route([{ name: 'Vị trí của Tom', lat: p[0], lon: p[1] }].concat(rest), NAV.cfg.avoid, brg).then((rs) => { if (!S.active) return;
      // 0.9.22: a new route that sends the moving car back (U-turn, or two same-side turns round the block — "quẹo trái rồi quẹo trái"
      // near Merton St) is not taken: another choice going the car's way, or one more try a little further ahead
      const backT = (r) => { if (r.steps.slice(1, 4).some((x) => x.ut && x.at < 400)) return true; const t = r.steps.slice(1, 5).filter((x) => x.at < 450 && !x.rb && /^(sharp )?(left|right)$/.test(x.mod || ''));
        if (t.length >= 2 && (t[0].mod || '').replace('sharp ', '') === (t[1].mod || '').replace('sharp ', '')) return true;
        /* 0.9.33 (#380): a route that starts out against the way the car is heading also counts as going back */
        try { if (brg != null && r.pts && r.pts.length > 1) { const q = posAlong(r, 120), b0 = bearingOf(r.pts[0], q), dd = Math.abs(((b0 - brg + 540) % 360) - 180); if (dd > 120) return true; } } catch (e) {}
        return false; };
      const moving = (S.lastSpd || 0) >= 15 && brg != null; let pickR = rs[0];
      /* 0.9.33 (#380): when off the route, keep going the way the car is heading — take any forward route (up to ~1.8× the time), or try further ahead twice; a U-turn only when nothing else exists */
      if (moving && backT(rs[0])) { const ok = rs.find((r) => !backT(r) && r.dur < rs[0].dur * 1.8);
        if (ok) pickR = ok; else if ((S.utRetry || 0) < 2) { S.utRetry = (S.utRetry || 0) + 1; S.rerouting = false; NAV.logEvt && NAV.logEvt('reroute', 'goes back — retry further ahead ' + S.utRetry); reroute(destPt(p, brg, ((S.lastSpd || 0) >= 50 ? 600 : 250) * S.utRetry * (S.utRetry === 2 ? 2 : 1)), brg, true); return; } }
      S.utRetry = 0; rs = [pickR].concat(rs.filter((r) => r !== pickR));
      S.route = rs[0]; S.alts = [rs[0]]; S.wps = [{ name: 'Vị trí của Tom', lat: p[0], lon: p[1] }].concat(rest); S.idx = 0; S.along = null; S.said = {}; S.off = 0; S.offRoute = false; S.snap = null; S.rerouting = false; S.rerouteOk = true; S.rerouteAt = Date.now(); NAV.logEvt && NAV.logEvt('route', rs[0].src + ' ' + Math.round(rs[0].dist) + 'm'); logSteps(rs[0]); redraw(); })
      .catch(() => { S.rerouting = false; S.rerouteOk = false; S.rerouteAt = Date.now(); if (Date.now() - (S.netToast || 0) > 30000) { S.netToast = Date.now(); toast(EN() ? 'Slow network — trying again…' : 'Mạng chậm — đang thử lại…'); } redraw(); });
  };
  // 0.9.22 (#242): name of the road the car is on while following the route — the step it is driving along, not a nearby address
  NAV.roadNow = () => { const S = NAV.st, R = S.route; if (!S.active || !R || !R.steps || S.rerouting || S.offRoute) return '';
    const n = vCurRoad(R, Math.max(1, S.next || 1)); return n && !/\//.test(n) ? n : ''; };
  NAV.limitNow = () => { const S = NAV.st, R = S.route; if (!S.active || !R || !R.lim || !R.lim.length) return null; const along = R.dist - (S.remain || R.dist); let v = null, ahead = null; for (let i = 0; i < R.lim.length; i++) { if (R.lim[i].at <= along + 5) v = R.lim[i].v; else { if (R.lim[i].at - along < 300) ahead = R.lim[i].v; break; } } return v ? { v, ahead: ahead && ahead !== v ? ahead : null, src: R.limSrc || 'osm' } : null; };
  NAV.navView = () => {
    const S = NAV.st, R = S.route; if (!R) return null;
    const st0 = R.steps[S.next || 1] || R.steps[R.steps.length - 1];
    /* 0.9.35 (#405): the next turns that say exactly the same (two roundabouts in a row, straight on the same road) become one line,
       "Qua 2 bùng binh, đi thẳng vô …", and the line under it shows the turn after them */
    let nSame = 1; while (st0 && st0.text && R.steps[(S.next || 1) + nSame] && R.steps[(S.next || 1) + nSame].text === st0.text && R.steps[(S.next || 1) + nSame].at - R.steps[(S.next || 1) + nSame - 1].at < 800 && nSame < 4) nSame++;
    const st = nSame > 1 ? Object.assign({}, st0, { text: /bùng binh/i.test(st0.text) ? st0.text.replace(/^(Tới|Vô|Gặp)?\s*bùng binh,?\s*/i, 'Qua ' + nSame + ' bùng binh, ') : /roundabout/i.test(st0.text) ? st0.text.replace(/^(At|Enter|Take)?\s*(the )?roundabout,?\s*/i, 'Through ' + nSame + ' roundabouts, ') : st0.text }) : st0;
    const st2 = R.steps[(S.next || 1) + nSame];
    const remain = S.active ? S.remain : R.dist, dur = S.active ? S.remainDur : R.dur;
    if (S.active && (S.rerouting || S.offRoute)) return { active: true, ico: 'straight', dist: '…', text: EN() ? 'Finding a new route…' : 'Đang tìm đường mới…', then: '', thenDist: '', thenIco: '', eta: hhmm(Date.now() + dur * 1000), left: fmtDur(dur), km: fmtDist(remain), dest: S.dest ? S.dest.name : '', destLogo: '', tolls: R.tolls, noEx: R.noEx, alts: [], planning: false, err: '', rerouting: true };
    return { active: S.active, ico: st ? st.ico : 'straight', dist: fmtDist(S.active ? S.toNext : (R.steps[1] ? R.steps[1].at : R.dist)), text: st ? st.text : '', then: st2 ? st2.text : '', thenDist: st2 ? fmtDist(st2.at - R.steps[(S.next || 1) + nSame - 1].at) : '', thenIco: st2 ? st2.ico : '',
      eta: hhmm(Date.now() + dur * 1000), left: fmtDur(dur), km: fmtDist(remain), dest: S.dest ? S.dest.name : '', destLogo: S.dest ? S.dest.logo || logoOf(S.dest.name) : '', tolls: R.tolls, noEx: R.noEx,
      alts: S.alts.map((a, i) => ({ label: (a.label || ('Đường ' + (i + 1))), km: fmtDist(a.dist), min: fmtDur(a.dur) + (i > 0 && S.alts[0] && !S.active ? ' (+' + Math.max(0, Math.round((a.dur - S.alts[0].dur) / 60)) + ' phút)' : ''), toll: a.tolls.length > 0, on: i === S.altPick, pick: () => NAV.pickAlt(i) })), oneWay: !S.active && !S.planning && S.alts.length === 1 && !S.moreBusy, planning: !!S.planning, err: S.err,
      lane: laneSign(st), destWx: S.active && NAV.cfg.destWx !== false ? (S.destWx || '') : '' };
  };
  // 0.9.17 (#169): Australian freeway-style sign before a turn: lane arrows (the lanes to use lit), exit number,
  // route number, where the exit goes and the distance. Shown on freeways from ~1.5 km, in town from ~400 m.
  const laneSign = (st) => { const S = NAV.st; if (!S.active || NAV.cfg.lanes === false || !st || S.toNext == null) return null;
    const fast = (S.lastSpd || 0) >= 70, ramp = /off ramp|fork|on ramp|merge/.test(st.mtype || '');
    const lanes = st.lanes && st.lanes.length >= 2 && st.lanes.some((l) => l.ok) && !st.lanes.every((l) => l.ok) ? st.lanes : (ramp && st.lanes && st.lanes.length >= 2 ? st.lanes : null);
    if (!lanes && !ramp) return null; if (S.toNext > (fast ? 1600 : 450)) return null;
    const refs = String(st.ref || '').split(';').map((x) => x.trim()).filter(Boolean).slice(0, 2);
    const dest = String(st.dest || '').split(',').map((x) => x.replace(/^[A-Z]\d+(;[A-Z]\d+)*:\s*/, '').trim()).filter(Boolean).slice(0, 2).join(' · ');
    return { lanes: lanes || [], exit: String(st.exitNo || '').split(';')[0] || '', refs, dest: dest || st.name || '', dist: fmtDist(S.toNext), ramp };
  };
  // 0.9.17 (#169): weather at the destination at the arrival time (Open-Meteo, free, no key)
  const WXI = (c) => c == null ? '' : c === 0 ? '☀' : c <= 2 ? '⛅' : c === 3 ? '☁' : c <= 48 ? '🌫' : c <= 67 || (c >= 80 && c <= 82) ? '🌧' : c <= 77 || (c >= 85 && c <= 86) ? '🌨' : '⛈';
  const destWeather = () => { const S = NAV.st; if (!S.active || NAV.cfg.destWx === false || !S.dest || S.dest.lat == null) return;
    const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + (+S.dest.lat).toFixed(3) + '&longitude=' + (+S.dest.lon).toFixed(3) + '&hourly=temperature_2m,precipitation_probability,weather_code&forecast_days=2&timezone=auto&timeformat=unixtime';
    tfetch(u, 8000).then((r) => r.json()).then((j) => { const h = j.hourly; if (!h || !h.time) return; const eta = Date.now() / 1000 + (S.remainDur || 0);
      let k = 0; for (let i = 0; i < h.time.length; i++) if (Math.abs(h.time[i] - eta) < Math.abs(h.time[k] - eta)) k = i;
      const pr = h.precipitation_probability ? h.precipitation_probability[k] : null; S.destWx = WXI(h.weather_code[k]) + ' ' + Math.round(h.temperature_2m[k]) + '°' + (pr != null && pr >= 30 ? (EN() ? ' · rain ' : ' · mưa ') + pr + '%' : ''); redraw(); }).catch(() => {}); };
  const laneSay = (st) => { const L = st && st.lanes; if (!L || L.length < 2 || NAV.cfg.lanes === false) return ''; const ok = L.map((l) => l.ok), n = ok.filter(Boolean).length; if (!n || n === L.length) return '';
    const first = ok.indexOf(true), last = ok.lastIndexOf(true); const left = first === 0, right = last === L.length - 1;
    if (VEN()) return left ? ', use the left ' + (n === 1 ? 'lane' : n + ' lanes') : right ? ', use the right ' + (n === 1 ? 'lane' : n + ' lanes') : ', use the middle ' + (n === 1 ? 'lane' : 'lanes');
    return left ? ', đi ' + (n === 1 ? 'làn trái cùng' : n + ' làn bên trái') : right ? ', đi ' + (n === 1 ? 'làn phải cùng' : n + ' làn bên phải') : ', đi làn giữa'; };

  // ---------------- 0.9.17 (#169): rest reminder after the set hours of driving, with a place to stop nearby ----------------
  const RST = { drive: 0, lastT: 0, lastMove: 0, next: 0 }; NAV.driveMs = () => RST.drive || 0;   // 0.9.19 (#202): continuous driving time for the road pill
  const restTick = (f) => { const now = Date.now(), dt = RST.lastT ? Math.min(10000, now - RST.lastT) : 0; RST.lastT = now;
    if ((f.spd || 0) >= 10 && !f.still) { RST.drive += dt; RST.lastMove = now; } else if (RST.lastMove && now - RST.lastMove > 15 * 60000) { RST.drive = 0; RST.next = 0; }
    const lim = (NAV.cfg.restH || 2) * 3600000; if (!RST.next) RST.next = lim;
    if (RST.drive < RST.next) return; RST.next = RST.drive + 30 * 60000;
    const h = Math.round(RST.drive / 360000) / 10, p = [f.lat, f.lon];
    const base = VEN() ? 'You have been driving for ' + String(h) + ' hours — time for a short break.' : 'Tom lái ' + String(h).replace('.', ',') + ' tiếng rồi, nghỉ chân chút nha.';
    const q = '[out:json][timeout:15];(node["highway"="rest_area"](around:15000,' + p[0].toFixed(4) + ',' + p[1].toFixed(4) + ');node["highway"="services"](around:15000,' + p[0].toFixed(4) + ',' + p[1].toFixed(4) + ');node["amenity"="cafe"](around:6000,' + p[0].toFixed(4) + ',' + p[1].toFixed(4) + ');node["amenity"="fuel"](around:8000,' + p[0].toFixed(4) + ',' + p[1].toFixed(4) + '););out 60;';
    fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q) }).then((r) => r.json()).then((j) => {
      let best = null; (j.elements || []).forEach((e) => { if (e.lat == null) return; const d = dist(p, [e.lat, e.lon]); let ahead = true;
        if (f.brg != null) { const b = bearingOf(p, [e.lat, e.lon]); ahead = Math.abs(((b - f.brg + 540) % 360) - 180) < 70; } if (!ahead) return;
        const w = d * ((e.tags || {}).highway ? 0.6 : 1); if (!best || w < best.w) best = { w, d, name: (e.tags && (e.tags.name || (e.tags.highway === 'rest_area' ? (VEN() ? 'Rest area' : 'Trạm dừng nghỉ') : e.tags.amenity === 'cafe' ? 'Café' : (VEN() ? 'Fuel station' : 'Cây xăng')))) || '', ll: [e.lat, e.lon] }; });
      say(base + (best ? (VEN() ? ' Nearby: ' + best.name + ', ' + sayDist(best.d) + ' ahead.' : ' Gần đây có ' + best.name + ', cách ' + sayDist(best.d) + '.') : ''));
      toast('☕ ' + base + (best ? ' · ' + best.name + ' · ' + fmtDist(best.d) : '')); NAV.restTip = best;
    }).catch(() => { say(base); toast('☕ ' + base); });
  };

  // ---------------- speed cameras + school zones (Overpass, along the route) ----------------
  let cams = [], camWarned = {};
  const loadCams = (pts) => {
    cams = []; camWarned = {};
    const smp = []; let acc = 0; for (let i = 1; i < pts.length; i++) { acc += dist(pts[i - 1], pts[i]); if (acc > 1200 || i === pts.length - 1) { smp.push(pts[i]); acc = 0; } }
    if (smp.length < 2) smp.unshift(pts[0]);
    const chunks = []; for (let i = 0; i < smp.length; i += 80) chunks.push(smp.slice(Math.max(0, i - 1), i + 80));
    const one = (k) => { if (k >= chunks.length || k > 12) return; const line = chunks[k].map((p) => p[0].toFixed(5) + ',' + p[1].toFixed(5)).join(',');
      const q = '[out:json][timeout:20];(node["highway"="speed_camera"](around:120,' + line + ');nwr["amenity"="school"](around:220,' + line + ');node["railway"="level_crossing"](around:25,' + line + '););out center 600;';
      fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q) }).then((r) => r.json()).then((j) => { (j.elements || []).forEach((e) => { const la = e.lat != null ? e.lat : e.center && e.center.lat, lo = e.lon != null ? e.lon : e.center && e.center.lon; if (la == null) return; cams.push({ id: e.type + e.id, lat: la, lon: lo, school: !!(e.tags && e.tags.amenity === 'school'), rail: !!(e.tags && e.tags.railway === 'level_crossing') }); }); }).catch(() => {}).then(() => one(k + 1)); };
    one(0);
  };
  const schoolTime = () => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60, wd = d.getDay(); return wd >= 1 && wd <= 5 && ((h >= 8 && h <= 9.5) || (h >= 14.5 && h <= 16)); };
  const camTick = (f) => {
    if (!cams.length || !(f.spd > 20)) return; const p = [f.lat, f.lon];
    cams.forEach((c) => { if (camWarned[c.id]) return; const d = dist(p, [c.lat, c.lon]);
      // 0.9.17 (#169): railway level crossing on the route, ~350 m before (only crossings ahead on the route, once each)
      if (c.rail) { if (NAV.cfg.rail === false || d > 360 || d < 60) return; const nr = nearRoute([c.lat, c.lon], 40); if (!nr || nr.ahead < 0 || nr.ahead > 420) return;
        camWarned[c.id] = 1; say(VEN() ? 'Railway crossing ahead in ' + sayDist(nr.ahead) : 'Phía trước ' + sayDist(Math.max(50, Math.round(nr.ahead / 50) * 50)) + ' có đường ray xe lửa'); toast('🚆 ' + (EN() ? 'Railway crossing ahead' : 'Đường ray xe lửa phía trước')); return; }
      if (!NAV.cfg.cams) return;
      if (c.school) { if (d < 180 && schoolTime() && f.spd > 45) { camWarned[c.id] = 1; say(VEN() ? 'School zone, 40 kilometres an hour' : 'Vùng trường học, chạy 40 cây số giờ'); toast('🏫 Vùng trường học · 40 km/g'); } } else if (NAV.cfg.camOn === false && d < 330) {   /* 0.9.28: road guard warns cameras now (also without a route) */ camWarned[c.id] = 1; say(VEN() ? 'Speed camera ahead in ' + sayDist(d) : 'Phía trước ' + sayDist(Math.max(50, Math.round(d / 50) * 50)) + ' có camera tốc độ'); toast('📷 Camera tốc độ phía trước'); } });
  };

  // ---------------- history: places, trips, parking (only in this phone) ----------------
  const H = NAV.hist = LS.get('tc-hist', { places: {}, trips: [], saved: [], park: null });
  if (!H.saved) H.saved = []; if (!H.places) H.places = {}; if (!H.trips) H.trips = [];
  let saveT = 0; const saveH = () => { clearTimeout(saveT); saveT = setTimeout(() => LS.set('tc-hist', H), 500); };
  const pkey = (p) => p[0].toFixed(3) + ',' + p[1].toFixed(3);
  const simplify = (pts, minM) => { const o = [pts[0]]; for (let i = 1; i < pts.length; i++) if (dist(o[o.length - 1], pts[i]) >= minM || i === pts.length - 1) o.push([+pts[i][0].toFixed(5), +pts[i][1].toFixed(5)]); return o; };
  let ses = null, slowSince = 0;
  const histTick = (f) => {
    if (NAV.cfg.histOff) return;
    const p = [f.lat, f.lon], moving = (f.spd || 0) > 10 && (f.acc || 99) <= 25;   // #154: only a precise fix counts as driving
    if (moving) {
      slowSince = 0;
      if (!ses) { const fromPark = H.park && dist([H.park.lat, H.park.lon], p) < 600; ses = { t0: Date.now(), from: fromPark ? { name: H.park.name, lat: H.park.lat, lon: H.park.lon } : { name: '', lat: p[0], lon: p[1] }, pts: [p], km: 0 }; if (!ses.from.name) { const s0 = ses; NAV.reverse(p).then((n) => { s0.from.name = n || 'Chỗ xuất phát'; }); } }
      else { const l = ses.pts[ses.pts.length - 1], d = dist(l, p); if (d > 40) { ses.pts.push(p); ses.km += d / 1000; } }
    } else if (ses) { if (!slowSince) slowSince = Date.now(); if (Date.now() - slowSince > 180000) endSes(p); }
  };
  const nameFromHome = (p) => { const h = window.tcHome && window.tcHome(); return h && dist([h.lat, h.lon], p) < 150 ? 'Nhà' : ''; };
  const endSes = (p) => {
    const s = ses; ses = null; slowSince = 0; if (!s || s.km < 0.4) return;
    const d = NAV.st.dest && dist([NAV.st.dest.lat, NAV.st.dest.lon], p) < 300 ? NAV.st.dest : null;
    const fin = (name) => {
      if (!s.from.name || nameFromHome([s.from.lat, s.from.lon])) s.from.name = nameFromHome([s.from.lat, s.from.lon]) || s.from.name || 'Chỗ xuất phát';
      const to = { name, lat: p[0], lon: p[1] };
      H.trips.unshift({ t0: s.t0, t1: Date.now(), from: s.from, to, km: +s.km.toFixed(1), pts: simplify(s.pts, 35) }); H.trips = H.trips.slice(0, 300);
      try { NAV.tripSave({ t0: s.t0, t1: Date.now(), from: s.from, to, km: +s.km.toFixed(1) }); } catch (e) {}   // 0.9.20 (#220)
      const k = pkey(p), pl = H.places[k] || { name, lat: p[0], lon: p[1], n: 0 }; pl.n++; pl.last = Date.now(); if (!pl.name || pl.name === 'Chỗ đậu xe') pl.name = name; H.places[k] = pl;
      /* 0.9.37 (#472): every drive teaches the familiar ways, not only guided ones */
      { const n = habLearn(s.pts.concat([p]), p, 'trip'); if (n) { const A = habLoad(), e = A.find((x) => dist(x.d, p) < 300); if (e && !e.name) { e.name = name; try { localStorage.setItem('tc-habit', JSON.stringify(A)); } catch (er) {} }
        if (n >= 2) { toast('⭐ Đã học đường tới ' + name + ' (lần ' + n + ')'); NAV.logEvt && NAV.logEvt('habit-learn', name + ' lần ' + n); } } }
      if ((NAV.cfg.parkMode || 'auto') === 'auto') H.park = { lat: p[0], lon: p[1], t: Date.now(), name };   // #154: only when set to auto
      saveH(); redraw();
    };
    const h = nameFromHome(p); if (h) fin(h); else if (d) fin(d.name); else NAV.reverse(p).then((n) => fin(n || 'Chỗ đậu xe'));
  };
  // 0.9.16 (#154): the P button + the close button on the parked-car card
  NAV.parkHere = (p, name) => { if (!p) return; H.park = { lat: p[0], lon: p[1], t: Date.now(), name: name || nameFromHome(p) || '' }; saveH(); redraw(); if (!H.park.name) NAV.reverse(p).then((n) => { if (H.park) { H.park.name = n || 'Chỗ đậu xe'; saveH(); redraw(); } }); };
  NAV.clearPark = () => { H.park = null; saveH(); redraw(); };
  NAV.clearHist = () => { H.places = {}; H.trips = []; H.park = null; saveH(); redraw(); };
  NAV.delTrip = (t0) => { H.trips = H.trips.filter((t) => t.t0 !== t0); saveH(); redraw(); };
  NAV.delPlace = (k) => { delete H.places[k]; saveH(); redraw(); };
  NAV.star = (p) => { if (!H.saved.some((s) => dist([s.lat, s.lon], [p.lat, p.lon]) < 60)) { H.saved.push({ name: p.name, lat: p.lat, lon: p.lon, icon: p.icon || '⭐', role: p.role || '' }); saveH(); toast('Đã lưu ⭐ ' + p.name); } redraw(); };
  NAV.savedList = () => H.saved; NAV.renameSaved = (i, name) => { if (!H.saved[i]) return; H.saved[i].name = name; H.saved[i].mine = 1; saveH(); redraw(); };
  NAV.unstar = (i) => { H.saved.splice(i, 1); saveH(); redraw(); };
  NAV.getWork = () => H.saved.find((s) => s.role === 'work') || null;
  NAV.clearWork = () => { H.saved = H.saved.filter((s) => s.role !== 'work'); saveH(); redraw(); };
  NAV.setWork = (p) => { H.saved = H.saved.filter((s) => s.role !== 'work'); H.saved.unshift({ name: p.name, lat: p.lat, lon: p.lon, icon: '💼', role: 'work' }); saveH(); toast('Đã lưu Chỗ làm'); redraw(); };
  // frequently visited — ranked by visits, but the count itself is never shown (privacy, #63)
  NAV.frequent = () => Object.keys(H.places).map((k) => Object.assign({ key: k }, H.places[k])).filter((p) => p.n >= 2 && p.name !== 'Nhà').sort((a, b) => b.n - a.n || b.last - a.last).slice(0, 12);
  NAV.recent = () => { const seen = {}; return H.trips.filter((t) => Date.now() - t.t0 < 8 * 86400000).map((t) => t.to).filter((p) => { const k = pkey([p.lat, p.lon]); if (seen[k] || p.name === 'Nhà') return false; seen[k] = 1; return true; }).slice(0, 12); };
  NAV.knownPlaces = () => H.saved.concat(NAV.frequent()).concat(NAV.recent());
  NAV.habit = (here) => {
    const now = new Date(), wd = now.getDay(), hr = now.getHours() + now.getMinutes() / 60, c = {};
    H.trips.forEach((t) => { const d = new Date(t.t0); if (d.getDay() !== wd || Math.abs(d.getHours() + d.getMinutes() / 60 - hr) > 1 || Date.now() - t.t0 > 60 * 86400000) return; const k = pkey([t.to.lat, t.to.lon]); (c[k] = c[k] || { n: 0, to: t.to }).n++; });
    let best = null; Object.keys(c).forEach((k) => { if (c[k].n >= 2 && (!best || c[k].n > best.n)) best = c[k]; });
    if (!best || (here && dist(here, [best.to.lat, best.to.lon]) < 500)) return null;
    return best.to;
  };
  NAV.showTrail = (t) => { NAV.st.preview = t || null; fittedSig = ''; redraw(); };
  // parking: remember where the car is; optional 1P/2P/4P reminder (Android notification)
  NAV.parkRemind = (min) => { if (!H.park) return; H.park.limit = min; H.park.until = H.park.t + min * 60000; saveH(); try { if (window.TCN) window.TCN.call('park', JSON.stringify({ at: H.park.until - 10 * 60000, text: 'Còn 10 phút là hết giờ đậu xe ' + (min < 60 ? '½' : min / 60) + 'P ở ' + (H.park.name || 'chỗ đậu') })); } catch (e) {} toast('Sẽ nhắc trước 10 phút khi hết giờ ' + (min / 60) + 'P'); redraw(); };

  // ---------------- offline map for a long trip ----------------
  const lon2x = (lon, z) => Math.floor((lon + 180) / 360 * 2 ** z), lat2y = (lat, z) => Math.floor((1 - Math.log(Math.tan(lat * RAD) + 1 / Math.cos(lat * RAD)) / Math.PI) / 2 * 2 ** z);
  NAV.tileList = (pts) => {
    const set = {}; const smp = [pts[0]]; let acc = 0;
    for (let i = 1; i < pts.length; i++) { acc += dist(pts[i - 1], pts[i]); if (acc > 700) { smp.push(pts[i]); acc = 0; } }
    smp.push(pts[pts.length - 1]);
    for (let z = 9; z <= 13; z++) smp.forEach((p) => { const x = lon2x(p[1], z), y = lat2y(p[0], z), r = z >= 12 ? 1 : 0; for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) set[z + '/' + (x + dx) + '/' + (y + dy)] = 1; });
    return Object.keys(set);
  };
  NAV.prefetch = (pts, onProg) => {
    const keys = NAV.tileList(pts), urls = [];
    keys.forEach((k) => { const [z, x, y] = k.split('/').map(Number); TILES.light.L.concat(TILES.dark.L).forEach((l) => { if (z <= l[1]) urls.push(tileUrl(l[0], z, x, y)); }); });
    let done = 0, i = 0, bad = 0; const total = urls.length;
    return new Promise((res) => {
      const next = () => { if (i >= total) { if (done >= total) res({ total, bad }); return; } const u = urls[i++];
        idbGet(u).then((have) => have || fetch(u).then((r) => r.ok ? r.blob() : null).then((b) => { if (b) idbPut(u, b); else bad++; }).catch(() => { bad++; }))
          .then(() => { done++; if (onProg && (done % 25 === 0 || done === total)) onProg(done, total); if (done >= total) res({ total, bad }); else next(); }); };
      for (let k = 0; k < 6; k++) next();
    });
  };

  // ---------------- Road Trip built-in route along the real roads (#67) ----------------
  NAV.realRoute = (from, to) => {
    const k = 'tc-rtreal-' + from[0].toFixed(3) + ',' + from[1].toFixed(3) + '-' + to[0].toFixed(2) + ',' + to[1].toFixed(2);
    const c = LS.get(k, null); if (c) return Promise.resolve(c);
    return fetch(OSRM + from[1] + ',' + from[0] + ';' + to[1] + ',' + to[0] + '?overview=full&geometries=geojson').then((r) => r.json()).then((j) => {
      const r0 = j.routes && j.routes[0]; if (!r0) return null;
      const all = r0.geometry.coordinates.map((c2) => [Math.round(c2[1] * 1e5) / 1e5, Math.round(c2[0] * 1e5) / 1e5]);
      const n = Math.max(1, Math.ceil(all.length / 900)); const pts = all.filter((_, i) => i % n === 0); pts.push(all[all.length - 1]);
      const v = { pts, km: Math.round(r0.distance / 1000), mins: Math.round(r0.duration / 60) }; LS.set(k, v); return v;
    }).catch(() => null);
  };

  // ===================== 0.9.16 (#157 / #158): traffic + accidents + natural hazards =====================
  // Sources: HERE Traffic v7 (Tom's HERE key), VicTraffic unplanned disruptions (Tom's own key), SA CFS incidents + CAP
  // warnings, CFA incidents + Total Fire Ban, Bureau of Meteorology warnings. Fetched through the app (no CORS), only
  // while needed, results kept in this phone only.
  const HZ = NAV.hz = { inc: [], flow: [], warn: [], bom: [], tfb: false, at: {}, said: {}, banner: null, offer: null, ver: 0 };
  const hcb = {};
  const http = (url, headers, full) => new Promise((res0) => {
    const res = full ? res0 : (o) => res0(o && o.code >= 200 && o.code < 300 ? o.body : null);
    if (!window.TCN) return res(full ? { code: 0, body: '' } : null);
    const id = 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); hcb[id] = res;
    try { window.TCN.call('http', JSON.stringify({ id, url, headers: headers || {} })); } catch (e) { delete hcb[id]; return res({ code: 0, body: '' }); }
    setTimeout(() => { if (hcb[id]) { delete hcb[id]; res({ code: 0, body: '' }); } }, 25000);
  });
  window.tcHttp = (j) => { try { const o = typeof j === 'string' ? JSON.parse(j) : j; const f = hcb[o.id]; if (f) { delete hcb[o.id]; f({ code: o.code || 0, body: o.body || '' }); } } catch (e) {} };
  const month = () => new Date().toISOString().slice(0, 7);
  NAV.trafMonth = () => (LS.get('tc-trafcnt', {})[month()] || 0);
  const trafCount = () => { const o = {}; o[month()] = NAV.trafMonth() + 1; LS.set('tc-trafcnt', o); };
  const trafOk = () => !!(NAV.cfg.hereKey && NAV.cfg.trafficOn !== false && NAV.trafMonth() < 4800);   // free tier: 5,000 a month
  const xmlItems = (txt, tag) => { const out = []; const re = new RegExp('<' + tag + '[\\s>][\\s\\S]*?</' + tag + '>', 'g'); let m; while ((m = re.exec(txt || ''))) out.push(m[0]); return out; };
  const xv = (blk, tag) => { const m = new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>').exec(blk || ''); return m ? m[1].replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim() : ''; };
  const KIND = {   // kind → [emoji, colour, Vietnamese name]
    crash: ['💥', '#D6202A', 'Tai nạn'], works: ['🚧', '#F28A1A', 'Làm đường'], closed: ['⛔', '#B0161E', 'Chặn đường'], broke: ['🚗', '#C77700', 'Xe chết máy'],
    flood: ['🌊', '#1E6FD9', 'Ngập nước'], hazard: ['⚠️', '#D98E00', 'Vật cản / nguy hiểm'], event: ['🎪', '#7A4BB5', 'Sự kiện'], jam: ['🐢', '#D6202A', 'Kẹt xe'],
    fire: ['🔥', '#D6202A', 'Cháy'], storm: ['⛈', '#5B4BB5', 'Bão'], other: ['❗', '#5E7A8A', 'Sự cố'],
    // 0.9.28 (#322–#326): road guard
    cam: ['📷', '#1E6FD9', 'Camera tốc độ'], red: ['🚦', '#D6202A', 'Camera đèn đỏ'], roo: ['🦘', '#C98A00', 'Khu vực có kangaroo'], rest: ['☕', '#1E8A4A', 'Nghỉ mệt'],
    wind: ['💨', '#5B7A99', 'Gió ngang mạnh'], rain: ['🌧', '#1E6FD9', 'Mưa to'], heat: ['🔥', '#D6202A', 'Nắng nóng'], border: ['🗺', '#7A4BB5', 'Ranh giới bang'], low: ['🚧', '#D6202A', 'Cầu / hầm thấp'], tun: ['🚇', '#455A64', 'Hầm'] };
  const KIND_EN = { crash: 'a crash', works: 'roadworks', closed: 'a road closure', broke: 'a broken-down vehicle', flood: 'flooding', hazard: 'a hazard on the road', event: 'an event', jam: 'a traffic jam', fire: 'a fire', storm: 'a storm', other: 'an incident' };
  const LEVEL = { advice: ['Lưu ý', '#E5B800'], watch: ['Theo dõi và hành động', '#F28A1A'], emergency: ['Khẩn cấp', '#D6202A'] };
  const kindOf = (s) => { s = String(s || '').toLowerCase();
    if (/collision|accident|crash/.test(s)) return 'crash'; if (/closure|closed|road ?block/.test(s)) return 'closed'; if (/breakdown|disabled vehicle/.test(s)) return 'broke';
    if (/flood|water/.test(s)) return 'flood'; if (/roadwork|construction|maintenance|works/.test(s)) return 'works'; if (/fire|burn|smoke/.test(s)) return 'fire';
    if (/storm|wind|weather|hail|cyclone/.test(s)) return 'storm'; if (/congestion|jam|queue/.test(s)) return 'jam'; if (/event|concert|sport|parade/.test(s)) return 'event';
    if (/debris|hazard|animal|obstruction|damage|spill/.test(s)) return 'hazard'; return 'other'; };
  const levelOf = (s) => { s = String(s || '').toLowerCase(); if (/emergency|extreme/.test(s)) return 'emergency'; if (/watch|act|severe/.test(s)) return 'watch'; if (/advice|moderate|minor|update/.test(s)) return 'advice'; return ''; };
  const carLL = () => (window.__liveLL && window.__liveLL()) || null;
  // what part of the map matters: the route ahead (≤ 25 km) while navigating, else 6 km around the car
  const area = () => { const S = NAV.st, R = S.route, p = carLL(); let pts = [];
    if (S.active && R && R.pts.length) { const a = S.along || 0; for (let i = S.idx || 0; i < R.pts.length; i++) { if (R.cum[i] - a > 25000) break; pts.push(R.pts[i]); } }
    if (!pts.length && p) pts = [p]; if (!pts.length) return null;
    let s = 90, n = -90, w = 180, e = -180; pts.forEach((q) => { s = Math.min(s, q[0]); n = Math.max(n, q[0]); w = Math.min(w, q[1]); e = Math.max(e, q[1]); });
    const pad = pts.length === 1 ? 0.055 : 0.01; return { s: s - pad, n: n + pad, w: w - pad, e: e + pad };
  };
  const inBox = (q, b, m) => b && q[0] >= b.s - (m || 0) && q[0] <= b.n + (m || 0) && q[1] >= b.w - (m || 0) && q[1] <= b.e + (m || 0);
  const nearRoute = (q, maxM) => { const S = NAV.st, R = S.route; if (!S.active || !R) return null; let best = 1e9, bi = 0;
    const a = Math.max(0, (S.idx || 0) - 2), b = Math.min(R.pts.length - 1, (S.idx || 0) + 1500);
    for (let i = a; i < b; i++) { const pr = segProj(q, R.pts[i], R.pts[i + 1]); if (pr.d < best) { best = pr.d; bi = i; } }
    if (best > maxM) return null; return { off: best, ahead: R.cum[bi] - (S.along || 0), i: bi }; };
  const stateOf = (q) => q && q[1] < 140.97 ? 'SA' : 'VIC';   // only the two states Tom drives in

  const pollHere = () => { const b = area(); if (!b || !trafOk()) return;
    const bb = 'bbox:' + [b.w, b.s, b.e, b.n].map((x) => x.toFixed(4)).join(','), k = '&apikey=' + encodeURIComponent(NAV.cfg.hereKey);
    trafCount(); http('https://data.traffic.hereapi.com/v7/incidents?in=' + bb + '&locationReferencing=shape' + k).then((t) => { if (!t) return; let j; try { j = JSON.parse(t); } catch (e) { return; }
      const out = (j.results || []).map((r) => { const d = r.incidentDetails || {}, l = (((r.location || {}).shape || {}).links || [])[0], pt = l && l.points && l.points[0];
        if (!pt) return null; const kd = d.roadClosed ? 'closed' : kindOf(d.type + ' ' + ((d.description || {}).value || ''));
        return { id: 'h' + (d.id || pt.lat + ',' + pt.lng), src: 'HERE', kind: kd, lat: pt.lat, lon: pt.lng, text: (d.description || {}).value || '', crit: d.criticality || '' }; }).filter(Boolean);
      HZ.inc = HZ.inc.filter((x) => x.src !== 'HERE').concat(out); HZ.ver++; check(); });
    trafCount(); http('https://data.traffic.hereapi.com/v7/flow?in=' + bb + '&locationReferencing=shape&functionalClasses=1,2,3,4' + k).then((t) => { if (!t) return; let j; try { j = JSON.parse(t); } catch (e) { return; }
      const segs = []; (j.results || []).forEach((r) => { const jf = (r.currentFlow || {}).jamFactor || 0; if (jf < 4) return;
        (((r.location || {}).shape || {}).links || []).forEach((l) => { const pts = (l.points || []).map((q) => [q.lat, q.lng]); if (pts.length > 1) segs.push({ jf, pts }); }); });
      // only what lies on the route (or every jam near the car when not navigating)
      // 0.9.20 (#219): on a route, a jam is drawn ON the route line itself (the road as the map draws it) between where HERE's
      // jam starts and ends — HERE's own line is coarser and cut across the corner of the Taylors Rd / Caroline Springs roundabout
      const onR = (g) => { const a = nearRoute(g.pts[0], 30), b = nearRoute(g.pts[g.pts.length - 1], 30), m = nearRoute(g.pts[Math.floor(g.pts.length / 2)], 25);
        if (!m) return null; if (!a || !b || b.i <= a.i) return g; const R = NAV.st.route; return { jf: g.jf, pts: R.pts.slice(a.i, b.i + 2) }; };
      HZ.flow = NAV.st.active ? segs.map(onR).filter(Boolean) : segs.slice(0, 300); HZ.ver++; check(); });
  };
  // 0.9.17: VicTraffic shows how it is going in Settings › Khóa Dịch Vụ ("12 sự cố gần đây · cập nhật 10:52" or what went wrong)
  HZ.vic = { n: 0, all: 0, at: 0, err: '' };
  NAV.vicStatus = () => { const v = HZ.vic; if (v.err) return v.err; if (!v.at) return NAV.cfg.vicKey ? 'Đang chờ lần hỏi đầu…' : ''; return v.n + ' sự cố gần đây (' + v.all + ' toàn VIC) · cập nhật ' + hhmm(v.at); };
  // 0.9.18 (#175): the new Transport Victoria portal key works on v3 (/api/opendata/...); v2 is only a fallback
  const VIC_URLS = ['https://api.opendata.transport.vic.gov.au/api/opendata/roads/disruptions/unplanned/v3/?page=1&limit=500',
    'https://api.opendata.transport.vic.gov.au/opendata/roads/disruptions/unplanned/v2?page=1&limit=500'];
  const vicFeats = (j) => { if (Array.isArray(j)) return j; if (!j || typeof j !== 'object') return null;
    for (const k of ['features', 'data', 'items', 'results', 'disruptions']) { const v = j[k]; if (Array.isArray(v)) return v; if (v && Array.isArray(v.features)) return v.features; }
    return null; };
  NAV.vicErr = () => !!HZ.vic.err;
  const pollVic = () => { const key = NAV.cfg.vicKey; const p = carLL(); if (!key || NAV.cfg.trafficOn === false || (p && stateOf(p) !== 'VIC')) return;
    const tryAt = (i, firstCode) => http(VIC_URLS[i], { KeyID: key, Accept: 'application/json' }, true).then((r) => {
      const code = r && r.code;
      if (code && (code < 200 || code >= 300) && i + 1 < VIC_URLS.length && (code === 401 || code === 403 || code === 404)) return tryAt(i + 1, firstCode || code);
      if (!code) { HZ.vic.err = 'Chưa hỏi được — không có mạng?'; HZ.ver++; return; }
      if (code === 401 || code === 403) { HZ.vic.err = 'Khóa bị từ chối (' + (firstCode || code) + ') — kiểm tra lại khóa'; HZ.ver++; return; }
      if (code === 429) { HZ.vic.err = 'Hỏi nhiều quá (429) — chờ chút sẽ hỏi lại'; HZ.ver++; return; }
      if (code < 200 || code >= 300) { HZ.vic.err = 'VicTraffic trả lỗi ' + code; HZ.ver++; return; }
      let j; try { j = JSON.parse(r.body); } catch (e) { HZ.vic.err = 'Dữ liệu VicTraffic lạ — báo Claude'; HZ.ver++; return; }
      const feats = vicFeats(j); if (!feats) { HZ.vic.err = 'Dữ liệu VicTraffic lạ — báo Claude'; HZ.ver++; return; }
      const b = area(), out = [];
      feats.forEach((f) => { const g = f.geometry || {}, pr = f.properties || f; let c = g.coordinates; if (!c || !Array.isArray(c)) return;
        while (Array.isArray(c[0])) c = c[Math.floor(c.length / 2)]; if (typeof c[0] !== 'number' || typeof c[1] !== 'number') return; const q = [c[1], c[0]]; if (b && !inBox(q, b, 0.05)) return;
        if (pr.status && /inactive|closed|cleared/i.test(pr.status)) return;
        const what = [pr.eventType, pr.eventSubType].filter(Boolean).join(' · ');
        out.push({ id: 'v' + (pr.id || q.join(',')), src: 'VicTraffic', kind: kindOf(what + ' ' + (pr.impact && pr.impact.impactType || '')), lat: q[0], lon: q[1],
          text: [what, pr.closedRoadName || pr.declaredRoadName, pr.description || (pr.impact && pr.impact.direction)].filter(Boolean).join(' — '), lanes: pr.numberLanesImpacted || '' }); });
      HZ.vic = { n: out.length, all: feats.length, at: Date.now(), err: '', ver: i ? 'v2' : 'v3' };
      HZ.inc = HZ.inc.filter((x) => x.src !== 'VicTraffic').concat(out); HZ.ver++; check(); });
    tryAt(0, 0);
  };
  const pollFire = () => { if (NAV.cfg.hazardOn === false) return;
    http('https://cfs.geohub.sa.gov.au/server/rest/services/CFS_Incident_Read/CFS_Incidents/MapServer/0/query?where=1%3D1&outFields=*&f=geojson&outSR=4326').then((t) => { if (!t) return; let j; try { j = JSON.parse(t); } catch (e) { return; }
      const out = (j.features || []).map((f) => { const pr = f.properties || {}, c = (f.geometry || {}).coordinates; const lat = +(pr.lat || (c && c[1])), lon = +(pr.long || (c && c[0]));
        if (!lat || !lon || /complete|safe/i.test(pr.status || '')) return null;
        return { id: 'c' + (pr.id || lat + ',' + lon), src: 'CFS', kind: kindOf((pr.incident_name || '') + ' ' + (pr.icon || '') + ' ' + (pr.event || '')), lat, lon, text: [pr.incident_name, pr.name, pr.status].filter(Boolean).join(' — '), level: '' }; }).filter(Boolean);
      HZ.warn = HZ.warn.filter((x) => x.src !== 'CFS').concat(out); HZ.ver++; check(); });
    http('https://data.eso.sa.gov.au/prod/cfs/criimson/cfs_cap_incidents.xml').then((t) => { if (!t) return;
      const out = []; xmlItems(t, 'info').forEach((blk) => { const circ = xv(blk, 'circle'), poly = xv(blk, 'polygon'); let lat = 0, lon = 0;
        if (circ) { const a = circ.split(/[ ,]+/); lat = +a[0]; lon = +a[1]; } else if (poly) { const ps = poly.split(/\s+/).map((x) => x.split(',').map(Number)); lat = ps.reduce((s, x) => s + x[0], 0) / ps.length; lon = ps.reduce((s, x) => s + x[1], 0) / ps.length; }
        if (!lat || !lon) return; const lv = levelOf(xv(blk, 'severity') + ' ' + xv(blk, 'headline') + ' ' + xv(blk, 'event'));
        out.push({ id: 'cap' + lat.toFixed(3) + lon.toFixed(3) + xv(blk, 'event'), src: 'CFS', kind: kindOf(xv(blk, 'event') + ' ' + xv(blk, 'headline')), lat, lon, text: xv(blk, 'headline') || xv(blk, 'event'), level: lv || 'advice', advice: xv(blk, 'instruction').slice(0, 300) }); });
      HZ.warn = HZ.warn.filter((x) => !(x.src === 'CFS' && x.id.indexOf('cap') === 0)).concat(out); HZ.ver++; check(); });
    http('https://data.emergency.vic.gov.au/Show?pageId=getIncidentRSS').then((t) => { if (!t) return;
      const out = []; xmlItems(t, 'item').forEach((blk) => { let lat = 0, lon = 0; const gp = xv(blk, 'georss:point'); if (gp) { const a = gp.split(/\s+/); lat = +a[0]; lon = +a[1]; } else { lat = +xv(blk, 'geo:lat'); lon = +xv(blk, 'geo:long'); }
        if (!lat || !lon) return; const title = xv(blk, 'title'), desc = xv(blk, 'description');
        out.push({ id: 'cfa' + lat.toFixed(4) + lon.toFixed(4), src: 'CFA', kind: kindOf(title + ' ' + desc), lat, lon, text: title + (desc ? ' — ' + desc.slice(0, 160) : ''), level: levelOf(title + ' ' + desc) }); });
      HZ.warn = HZ.warn.filter((x) => x.src !== 'CFA').concat(out); HZ.ver++; check(); });
    http('https://www.cfa.vic.gov.au/cfa/rssfeed/tfbfdrforecast_rss.xml').then((t) => { if (!t) return; const it = xmlItems(t, 'item')[0] || ''; const txt = (xv(it, 'title') + ' ' + xv(it, 'description')).toLowerCase();
      HZ.tfb = /total fire ban/.test(txt) && !/no total fire ban|not .* total fire ban/.test(txt); HZ.ver++; redraw(); });
    const st = stateOf(carLL());
    http(st === 'SA' ? 'http://www.bom.gov.au/fwo/IDZ00057.warnings_sa.xml' : 'http://www.bom.gov.au/fwo/IDZ00059.warnings_vic.xml').then((t) => { if (!t) return;
      HZ.bom = xmlItems(t, 'item').map((b) => ({ title: xv(b, 'title'), link: xv(b, 'link'), state: st })).filter((x) => x.title).slice(0, 20); HZ.ver++; check(); });
  };
  // ---- tell Tom: banner + Southern voice, once per thing; offers ----
  // 0.9.17 (#160): one warning at a time — at most one spoken line every 30 s, and the same event reported by two
  // sources (HERE + VicTraffic) or several reports a few hundred metres apart are spoken once
  HZ.lastSay = 0; HZ.saidPts = [];
  const hzDup = (ll) => { const now = Date.now(); HZ.saidPts = HZ.saidPts.filter((q) => now - q.t < 600000); return !!ll && HZ.saidPts.some((q) => dist(q.p, ll) < 400); };
  const hzBusy = () => Date.now() - HZ.lastSay < 30000;
  const hzMark = (ll) => { HZ.lastSay = Date.now(); if (ll) HZ.saidPts.push({ p: ll, t: Date.now() }); };
  const check = () => {
    const p = carLL(), S = NAV.st;
    if (NAV.cfg.trafficOn !== false && S.active) HZ.inc.forEach((x) => { const nr = nearRoute([x.lat, x.lon], 40); if (!nr || nr.ahead < 0 || nr.ahead > 2000 || HZ.said[x.id]) return;
      if (hzDup([x.lat, x.lon])) { HZ.said[x.id] = Date.now(); return; } if (hzBusy()) return;
      HZ.said[x.id] = Date.now(); hzMark([x.lat, x.lon]); const m = nr.ahead > 950 ? (Math.round(nr.ahead / 100) / 10 + ' cây số').replace('.', ' phẩy ') : Math.round(nr.ahead / 50) * 50 + ' mét';
      const nm = KIND[x.kind] ? KIND[x.kind][2].toLowerCase() : 'sự cố'; say(VEN() ? 'In ' + sayDist(nr.ahead) + ', ' + (KIND_EN[x.kind] || 'an incident') + (x.lanes ? ', ' + x.lanes + ' lanes blocked' : '') : 'Phía trước ' + m + ' có ' + nm + (x.lanes ? ', chặn ' + x.lanes + ' làn' : ''));
      HZ.banner = { kind: x.kind, text: (KIND[x.kind] || KIND.other)[2] + ' · ' + Math.round(nr.ahead) + ' m phía trước', sub: x.text, at: Date.now(), lvl: x.kind === 'closed' || x.kind === 'crash' ? 'watch' : 'advice' }; });
    if (NAV.cfg.hazardOn !== false && p) HZ.warn.forEach((x) => { if (HZ.said[x.id] || !(x.level === 'watch' || x.level === 'emergency')) return;
      const d = dist(p, [x.lat, x.lon]), nr = nearRoute([x.lat, x.lon], 3000); if (d > 20000 && !nr) return;
      if (hzDup([x.lat, x.lon])) { HZ.said[x.id] = Date.now(); return; } if (hzBusy()) return;
      HZ.said[x.id] = Date.now(); hzMark([x.lat, x.lon]); const lv = LEVEL[x.level][0];
      say(VEN() ? 'Warning, ' + (x.level === 'emergency' ? 'emergency' : 'watch and act') + ': ' + (KIND_EN[x.kind] || 'an incident') + ', ' + Math.round(d / 1000) + ' kilometres away' : 'Cảnh báo ' + lv + ': ' + (KIND[x.kind] || KIND.other)[2].toLowerCase() + ' cách ' + Math.round(d / 1000) + ' cây số');
      HZ.banner = { kind: x.kind, text: '⚠ ' + lv + ': ' + x.text, sub: x.advice || '', at: Date.now(), lvl: x.level };
      if (x.level === 'emergency' && nr && S.active) HZ.offer = { type: 'avoid', text: 'Cảnh báo Khẩn cấp nằm trên đường đi — tìm đường tránh?', area: [x.lat, x.lon], at: Date.now() }; });
    if (NAV.cfg.hazardOn !== false) HZ.bom.forEach((b) => { const k = 'bom' + b.title; if (HZ.said[k] || !/severe|flood|emergency|fire weather|damaging/i.test(b.title) || hzBusy()) return; HZ.said[k] = Date.now(); HZ.lastSay = Date.now();
      HZ.banner = { kind: kindOf(b.title), text: '⚠ BoM: ' + b.title, sub: '', at: Date.now(), lvl: 'watch' }; });
    redraw();
  };
  // faster way while navigating (HERE knows the traffic): every 5 min, quietly ask for a new route; offer it if ≥ 5 min faster
  const pollFaster = () => { const S = NAV.st, R = S.route, p = carLL(); if (!S.active || !R || !p || !trafOk() || S.rerouting || HZ.offer) return; if ((S.remain || 0) < 3000) return;
    const passedLegs = R.steps.slice(0, S.next).filter((s) => s.wp).length, rest = S.wps.slice(1 + passedLegs); if (!rest.length) return;
    NAV.route([{ name: 'Vị trí của Tom', lat: p[0], lon: p[1] }].concat(rest), NAV.cfg.avoid, null).then((rs) => { const r0 = rs && rs[0]; if (!r0 || r0.src !== 'here' || !S.active) return;
      const save = (S.remainDur || R.dur) - r0.dur; if (save < 300) return;
      HZ.offer = { type: 'faster', mins: Math.round(save / 60), text: 'Có đường nhanh hơn ' + Math.round(save / 60) + ' phút — đổi không?', route: r0, wps: [{ name: 'Vị trí của Tom', lat: p[0], lon: p[1] }].concat(rest), at: Date.now() };
      say(VEN() ? 'A faster route saves ' + HZ.offer.mins + ' minutes. Say switch to take it.' : 'Có đường nhanh hơn ' + HZ.offer.mins + ' phút. Nói đổi để đổi đường.'); redraw(); }).catch(() => {});
  };
  NAV.hzAccept = () => { const o = HZ.offer, S = NAV.st; HZ.offer = null; if (!o || !S.active) return redraw();
    if (o.type === 'faster' && o.route) { S.route = o.route; S.alts = [o.route]; S.wps = o.wps; S.idx = 0; S.along = null; S.said = {}; S.next = 1; fittedSig = ''; lastSig = ''; say(VEN() ? 'Route changed' : 'Dạ, đã đổi đường'); }
    else if (o.type === 'avoid' && o.area) { NAV.cfg.avoidArea = o.area; const p = carLL(); if (p) reroute(p, null); setTimeout(() => { NAV.cfg.avoidArea = null; }, 60000); }
    redraw(); };
  NAV.hzDismiss = () => { HZ.offer = null; redraw(); };
  /* 0.9.37 (#473): "Đường khác" while guiding — 2–3 other ways from where the car is, drawn for 40 s; tap one to take it */
  NAV.otherWays = () => { const S = NAV.st, R = S.route, p = carLL(); if (!S.active || !R || !p) return Promise.resolve([]);
    const passedLegs = R.steps.slice(0, S.next).filter((x) => x.wp).length, rest = S.wps.slice(1 + passedLegs); if (!rest.length) return Promise.resolve([]);
    toast('Đang tìm đường khác…');
    const wps = [{ name: 'Vị trí của Tom', lat: p[0], lon: p[1] }].concat(rest);
    return NAV.route(wps, NAV.cfg.avoid, Car.brg).then((rs) => moreRoutes(wps, rs)).then((rs) => { if (!S.active) return [];
      const others = rs.filter((r) => simR(r, R) < 0.85 || simR(R, r) < 0.85).slice(0, 3);
      if (!others.length) { toast('Không có đường khác hợp lý — đường đang đi là tốt nhất'); return []; }
      S.altsLive = others; S.altsLiveAt = Date.now(); S.altsWps = wps; fittedSig = ''; lastSig = ''; redraw();
      toast('Có ' + others.length + ' đường khác — bấm vào đường trên bản đồ để đổi'); setTimeout(() => { if (S.altsLive === others) { S.altsLive = null; lastSig = ''; redraw(); } }, 40000);
      return others; }).catch(() => { toast('Mạng chậm — chưa tìm được đường khác'); return []; }); };
  NAV.altTake = (i) => { const S = NAV.st, r = S.altsLive && S.altsLive[i]; if (!r || !S.active) return;
    S.route = r; S.alts = [r]; S.wps = S.altsWps; S.altsLive = null; S.idx = 0; S.along = null; S.said = {}; S.next = 1; S.off = 0; S.offRoute = false; S.snap = null; fittedSig = ''; lastSig = '';
    S.remain = r.dist; S.remainDur = r.dur; NAV.logEvt && NAV.logEvt('route', 'other way ' + Math.round(r.dist) + 'm'); logSteps(r); say(VEN() ? 'Route changed' : 'Dạ, đã đổi đường'); redraw(); };
  NAV.altDebug = () => ({ drawn: NAV.__altDrawn || 0, labels: [...document.querySelectorAll('.alt37')].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }) });
  NAV.hzBannerX = () => { HZ.banner = null; redraw(); };
  // timers: traffic every 4 min while driving / navigating; hazards every 5 min; faster-route check every 5 min
  const due = (k, ms) => { const now = Date.now(); if (now - (HZ.at[k] || 0) < ms) return false; HZ.at[k] = now; return true; };
  setInterval(() => { try { if (document.hidden) return; const S = NAV.st, moving = S.active || Car.drive;
    if (moving && due('here', 240000)) pollHere(); if (due('vic', moving ? 180000 : 900000)) pollVic(); if (due('fire', 300000)) pollFire(); if (S.active && due('faster', 300000) && HZ.at.here) pollFaster();
    if (HZ.banner && Date.now() - HZ.banner.at > (HZ.banner.lvl === 'emergency' ? 60000 : 12000)) { HZ.banner = null; redraw(); }
  } catch (e) {} }, 15000);
  setTimeout(() => { try { pollFire(); } catch (e) {} }, 8000);
  NAV.hzPollNow = () => { HZ.at = {}; HZ.vic = { n: 0, all: 0, at: 0, err: '' }; HZ.ver++; setTimeout(() => { try { HZ.at.vic = Date.now(); pollVic(); } catch (e) {} }, 1200); };
  // ---- draw on the map (under every panel: the map has its own layer) ----
  let hzMarks = [], hzLines = [], hzSig = '', hzMap = null;
  const hzIco = (x) => { const k = KIND[x.kind] || KIND.other, lv = x.level && LEVEL[x.level]; const col = lv ? lv[1] : k[1];
    return '<div class="hzm" style="transform:translate(-15px,-15px);width:30px;height:30px;border-radius:15px;box-sizing:border-box;background:#fff;border:3px solid ' + col + ';box-shadow:0 1px 4px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1">' + k[0] + '</div>'; };
  const drawHz = () => { if (!map) return; const sig = HZ.ver + ':' + (NAV.cfg.trafficOn !== false) + (NAV.cfg.hazardOn !== false) + ':' + (NAV.rgPins ? NAV.rgPins.sig : ''); if (sig === hzSig && hzMap === map) return; hzSig = sig; hzMap = map;
    hzMarks.forEach((m) => { try { map.removeLayer(m); } catch (e) {} }); hzLines.forEach((m) => { try { map.removeLayer(m); } catch (e) {} }); hzMarks = []; hzLines = [];
    if (NAV.cfg.trafficOn !== false) { HZ.flow.slice(0, 250).forEach((g) => hzLines.push(Lf.polyline(g.pts, { color: g.jf >= 8 ? '#D6202A' : '#F28A1A', weight: 6, opacity: 0.95, lineCap: 'round' }).addTo(map)));
      HZ.inc.slice(0, 120).forEach((x) => hzMarks.push(pin([x.lat, x.lon], hzIco(x), 150).on('click', () => toast((KIND[x.kind] || KIND.other)[2] + (x.text ? ': ' + x.text : '') + ' (' + x.src + ')')).addTo(map))); }
    if (NAV.cfg.hazardOn !== false) HZ.warn.slice(0, 120).forEach((x) => hzMarks.push(pin([x.lat, x.lon], hzIco(x), 160).on('click', () => toast((x.level ? LEVEL[x.level][0] + ' · ' : '') + x.text + ' (' + x.src + ')')).addTo(map)));
    if (NAV.rgPins) NAV.rgPins.list.slice(0, 300).forEach((x) => hzMarks.push(pin([x.lat, x.lon], hzIco(x), 140).on('click', () => toast(x.tip || (KIND[x.kind] || KIND.other)[2])).addTo(map)));   // 0.9.28 road guard
  };
  // 0.9.17 (#167): a warning icon that sits under the speed panel, the music bar or the trip panel is hidden
  // (those panels are see-through, so the icon used to show through them)
  let hzHideQ = 0;
  NAV.hzHide = () => { if (hzHideQ) return; hzHideQ = 1; requestAnimationFrame(() => { hzHideQ = 0; try {
    const rs = ['#tcspp', '.jbpill', '[data-hzcover]'].map((q) => [...document.querySelectorAll(q)]).flat().map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0);
    document.querySelectorAll('.hzm').forEach((m) => { const b = m.getBoundingClientRect();
      const hit = rs.some((r) => b.right > r.left - 4 && b.left < r.right + 4 && b.bottom > r.top - 4 && b.top < r.bottom + 4);
      const v = hit ? 'hidden' : ''; if (m.style.visibility !== v) m.style.visibility = v; });
  } catch (e) {} }); };
  // ---- 0.9.17 (#169): fuel prices from Servo Saver (Service Victoria, prices ~24 h old), with Tom's own consumer key ----
  const FUEL = { list: LS.get('tc-fuel', { at: 0, l: [] }).l || [], at: LS.get('tc-fuel', { at: 0 }).at || 0, err: '', busy: false };
  const uuid4 = () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  const pollFuel = (force) => { const key = NAV.cfg.fuelKey; if (!key || NAV.cfg.fuel === false || FUEL.busy) return;
    if (!force && FUEL.list.length && Date.now() - FUEL.at < 6 * 3600000) return; FUEL.busy = true;
    http('https://api.fuel.service.vic.gov.au/open-data/v1/fuel/prices', { 'x-consumer-id': key, 'x-transactionid': uuid4(), 'User-Agent': 'TomsCar/0.9.19' }, true).then((r) => { FUEL.busy = false;
      if (!r.code) { FUEL.err = EN() ? 'No network?' : 'Chưa hỏi được — không có mạng?'; return; } if (r.code === 403) { FUEL.err = EN() ? 'Key refused (403)' : 'Khóa bị từ chối (403) — kiểm tra lại khóa'; return; }
      if (r.code === 429) { FUEL.err = EN() ? 'Too many requests — try later' : 'Hỏi nhiều quá — lát nữa app hỏi lại'; return; } if (r.code < 200 || r.code >= 300) { FUEL.err = 'Servo Saver ' + r.code; return; }
      let j; try { j = JSON.parse(r.body); } catch (e) { FUEL.err = EN() ? 'Unexpected data' : 'Dữ liệu lạ — báo Claude'; return; }
      const out = []; (j.fuelPriceDetails || []).forEach((x) => { const st = x.fuelStation || {}, loc = st.location || {}; if (loc.latitude == null) return; const pr = {};
        (x.fuelPrices || []).forEach((q) => { if (q.isAvailable !== false && q.price != null) pr[q.fuelType] = q.price; }); out.push([+loc.latitude.toFixed(5), +loc.longitude.toFixed(5), st.name || '', pr, x.updatedAt || '']); });
      FUEL.list = out; FUEL.at = Date.now(); FUEL.err = ''; LS.set('tc-fuel', { at: FUEL.at, l: out }); redraw(); }); };
  NAV.fuelPollNow = () => { FUEL.at = 0; pollFuel(true); };
  const fuelFmt = (c) => EN() ? c.toFixed(1) + ' c/L' : c.toFixed(1).replace('.', ',') + ' xu/lít';
  NAV.fuelAt = (lat, lon) => { if (NAV.cfg.fuel === false || !FUEL.list.length) return null; const t = NAV.cfg.fuelType || 'U91'; let best = null, bd = 160;
    FUEL.list.forEach((s) => { const d = dist([lat, lon], [s[0], s[1]]); if (d < bd && s[3][t] != null) { bd = d; best = s; } });
    return best ? { price: best[3][t], txt: '⛽ ' + fuelFmt(best[3][t]) + ' (' + t + ')', name: best[2] } : null; };
  NAV.fuelStatus = () => FUEL.err ? FUEL.err : FUEL.list.length ? FUEL.list.length + (EN() ? ' stations · fetched ' : ' trạm · lấy lúc ') + hhmm(FUEL.at) + (EN() ? ' (prices ~24 h old)' : ' (giá trễ ~24 tiếng)') : (EN() ? 'Waiting for the first check…' : 'Đang chờ lần hỏi đầu…');
  // the cheapest station within 1 km of the route in the next 40 km (said on screen when navigation starts)
  const fuelAheadTip = () => { if (NAV.cfg.fuel === false || !FUEL.list.length || !NAV.st.active) return; const t = NAV.cfg.fuelType || 'U91'; let best = null;
    FUEL.list.forEach((s) => { if (s[3][t] == null) return; const nr = nearRoute([s[0], s[1]], 1000); if (!nr || nr.ahead < 300 || nr.ahead > 40000) return; if (!best || s[3][t] < best.p) best = { p: s[3][t], s, ahead: nr.ahead }; });
    if (best) toast('⛽ ' + (EN() ? 'Cheapest on the way: ' : 'Rẻ nhất trên đường: ') + best.s[2] + ' · ' + fuelFmt(best.p) + ' · ' + fmtDist(best.ahead)); };
  setTimeout(() => pollFuel(false), 12000); setInterval(() => pollFuel(false), 1800000);

  // =====================================================================================================
  // 0.9.28 — Road guard (#322 kangaroo · #323 rest · #324 VIC↔SA border · #325 wind/rain/heat · #326 cameras)
  // Data: OpenStreetMap (Overpass) in 0.2° tiles kept 7 days on the phone; weather: Open-Meteo, every 60 min.
  // Works on the Hành Trình route, on the Road Trip route, and around the van when nothing is planned.
  // =====================================================================================================
  const RG = NAV.rg = { tiles: {}, busy: {}, fail: {}, ver: 0, said: {}, drive: { sec: 0, lastT: 0, stopAt: 0, warnAt: 0 }, wx: { key: '', at: 0, pts: [], flags: [] }, rt: null };
  const TS = 0.2, tileOf = (la, lo) => Math.floor(la / TS) + ':' + Math.floor(lo / TS);
  const tileLoad = (keys) => { const now = Date.now(), want = [];
    keys.forEach((k) => { if (RG.tiles[k] || RG.busy[k] || (RG.fail[k] && now - RG.fail[k] < 300000)) return; const c = LS.get('tc-rg2-' + k, null); if (c && now - c.at < 7 * 864e5) { RG.tiles[k] = c.items; return; } want.push(k); });
    if (!want.length || !window.tcOverpass) { if (keys.length) RG.ver++; return Promise.resolve(); }
    const batches = []; for (let i = 0; i < want.length; i += 8) batches.push(want.slice(i, i + 8));
    const one = (bi) => { if (bi >= batches.length) return Promise.resolve(); const B = batches[bi]; B.forEach((k) => { RG.busy[k] = 1; });
      const bb = B.map((k) => { const [a, b] = k.split(':').map(Number); return '(' + (a * TS).toFixed(2) + ',' + (b * TS).toFixed(2) + ',' + ((a + 1) * TS).toFixed(2) + ',' + ((b + 1) * TS).toFixed(2) + ')'; });
      const q = '[out:json][timeout:40];(' + bb.map((x) => 'node' + x + '[highway=speed_camera];node' + x + '["hazard"~"animal_crossing|kangaroo|wildlife"];node' + x + '["traffic_sign"~"W5-29|kangaroo",i];nwr' + x + '[highway~"^(rest_area|services)$"];rel' + x + '[type=enforcement];way' + x + '[maxheight][highway];node' + x + '[maxheight];').join('') + ');out center tags 2500;(' +
        bb.map((x) => 'way' + x + '[tunnel~"^(yes|building_passage)$"][highway~"^(motorway|trunk|primary|secondary|tertiary|motorway_link|trunk_link|primary_link)$"];').join('') + ');out geom tags 400;';   /* 0.9.30 (#343 #344): low bridges / height limits, and long road tunnels with their shape */
      return window.tcOverpass(q).then((j) => { const per = {}; B.forEach((k) => { per[k] = []; });
        const add = (k, it) => { if (per[k]) per[k].push(it); };
        (j.elements || []).forEach((e) => { const t = e.tags || {};
          if (e.geometry && e.geometry.length > 1) {   /* a road tunnel: keep its line when it is 250 m or longer */
            const pts = e.geometry.map((g) => [Math.round(g.lat * 1e5) / 1e5, Math.round(g.lon * 1e5) / 1e5]); let len = 0; for (let i = 1; i < pts.length; i++) len += dist(pts[i - 1], pts[i]);
            if (len < 250) return; const it = { kind: 'tun', pts, len: Math.round(len), name: t.name || t['tunnel:name'] || '', lat: pts[0][0], lon: pts[0][1], id: 'w' + e.id };
            const ks = {}; [pts[0], pts[pts.length >> 1], pts[pts.length - 1]].forEach((q) => { ks[tileOf(q[0], q[1])] = 1; }); Object.keys(ks).forEach((k) => add(k, it)); return; }
          const la = e.lat != null ? e.lat : e.center && e.center.lat, lo = e.lon != null ? e.lon : e.center && e.center.lon; if (la == null) return;
          if (t.maxheight) { const h = mhOf(t.maxheight); if (h) add(tileOf(la, lo), { kind: 'low', h, lat: Math.round(la * 1e5) / 1e5, lon: Math.round(lo * 1e5) / 1e5, name: t.name || '', way: e.type === 'way', id: e.type[0] + e.id }); return; }
          let kind = null;
          if (t.highway === 'speed_camera') kind = 'cam';
          else if (t.type === 'enforcement') kind = t.enforcement === 'traffic_signals' ? 'red' : /maxspeed|average_speed/.test(t.enforcement || '') ? 'cam' : null;
          else if (t.hazard || t.traffic_sign) kind = 'roo';
          else if (t.highway === 'rest_area' || t.highway === 'services') kind = 'rest';
          if (!kind) return;
          add(tileOf(la, lo), { kind, lat: Math.round(la * 1e5) / 1e5, lon: Math.round(lo * 1e5) / 1e5, lim: parseInt(t.maxspeed, 10) || null, name: t.name || '', toil: t.toilets === 'yes' || t.highway === 'services', id: e.type[0] + e.id }); });
        B.forEach((k) => { RG.tiles[k] = per[k]; delete RG.busy[k]; LS.set('tc-rg2-' + k, { at: Date.now(), items: per[k] }); }); RG.ver++; })
        .catch(() => { B.forEach((k) => { delete RG.busy[k]; RG.fail[k] = Date.now(); }); RG.ver++; })
        .then(() => one(bi + 1)); };
    return one(0).then(() => redraw()); };
  /* 0.9.30 (#343): "2.6", "2.6 m", "8'6\"" → metres; "none", "default" or odd numbers → nothing */
  const mhOf = (v) => { v = String(v || '').trim().toLowerCase().replace(',', '.'); let m = /^([0-9]+(?:\.[0-9]+)?)\s*m?$/.exec(v); let h = m ? +m[1] : null;
    if (h == null) { m = /^([0-9]+)\s*'\s*(?:([0-9]+)\s*"?)?$/.exec(v); if (m) h = (+m[1] * 12 + (+m[2] || 0)) * 0.0254; }
    return h && h >= 1.5 && h <= 6 ? Math.round(h * 100) / 100 : null; };
  NAV._mhOf = mhOf;
  const tilesAlong = (pts) => { const ks = {}; (pts || []).forEach((p) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (a && b) continue; const k = tileOf(p[0] + a * 0.02, p[1] + b * 0.02); ks[k] = 1; } }); return Object.keys(ks); };
  const allItems = (keys) => { const out = [], seen = {}; keys.forEach((k) => (RG.tiles[k] || []).forEach((x) => { if (x.kind === 'tun') { if (seen[x.id]) return; seen[x.id] = 1; } out.push(x); })); return out; };
  // nearest distance (m) from a point to a polyline, and how far along it (m)
  const onLine = (pts, q, maxM) => { let best = 1e9, along = 0, acc = 0, bestAlong = 0;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = dist(a, b); if (L < 1) continue;
      const kx = Math.cos(a[0] * RAD) * 111320, ky = 110540, ax = 0, ay = 0, bx = (b[1] - a[1]) * kx, by = (b[0] - a[0]) * ky, qx = (q[1] - a[1]) * kx, qy = (q[0] - a[0]) * ky;
      let u = ((qx - ax) * bx + (qy - ay) * by) / (bx * bx + by * by); u = Math.max(0, Math.min(1, u)); const d = Math.hypot(qx - u * bx, qy - u * by);
      if (d < best) { best = d; bestAlong = acc + u * L; } acc += L; along = acc; }
    return best <= maxM ? { d: best, along: bestAlong, total: along } : null; };
  NAV.nearLine = onLine; NAV.fuelList = () => FUEL.list;   /* 0.9.38 (#490) */
  // kangaroo signs a few km apart → one zone
  const rooZones = (pts, items) => { const r = items.filter((x) => x.kind === 'roo').map((x) => { const o = onLine(pts, [x.lat, x.lon], 250); return o ? Object.assign({ a: o.along }, x) : null; }).filter(Boolean).sort((p, q) => p.a - q.a);
    const z = []; r.forEach((x) => { const l = z[z.length - 1]; if (l && x.a - l.b < 4000) { l.b = x.a; l.n++; } else z.push({ a: x.a, b: x.a, n: 1, lat: x.lat, lon: x.lon, id: 'z' + x.id }); });
    return z.map((q) => Object.assign(q, { b: q.b + 1500, a: Math.max(0, q.a - 500) })); };
  const tod = () => { try { return window.tcTod ? window.tcTod(new Date()) : 'day'; } catch (e) { return 'day'; } };
  const dark = () => { const t = tod(); return t === 'night' || t === 'dusk' || t === 'dawn'; };
  // ---- Road Trip: App gives the route; we fetch tiles and build a summary for the panel ----
  NAV.rgRoute = (key, pts, km) => { if (!pts || pts.length < 2) { RG.rt = null; return null; }
    if (!RG.rt || RG.rt.key !== key) { RG.rt = { key, pts, km, tiles: tilesAlong(pts) }; tileLoad(RG.rt.tiles); wxPlan(pts, key, true); }
    return RG.rt; };
  let sumC = null;
  NAV.rgSummary = () => { const R = RG.rt; if (!R) return null; const ck = R.key + ':' + RG.ver + ':' + RG.wx.key + RG.wx.at; if (sumC && sumC.k === ck) return sumC.v; const v = rgSum(R); sumC = { k: ck, v }; return v; };
  const rgSum = (R) => { const its = allItems(R.tiles); const zs = rooZones(R.pts, its);
    const cams = its.filter((x) => x.kind === 'cam' || x.kind === 'red').filter((x) => onLine(R.pts, [x.lat, x.lon], 60)).length;
    const rests = its.filter((x) => x.kind === 'rest').map((x) => { const o = onLine(R.pts, [x.lat, x.lon], 900); return o ? Object.assign({ km: Math.round(o.along / 1000) }, x) : null; }).filter(Boolean).sort((a, b) => a.km - b.km);
    // a rest stop about every 2 hours (≈ 190 km at highway speed)
    const plan = []; let nextKm = 190; rests.forEach((x) => { if (x.km >= nextKm - 40 && (!plan.length || x.km - plan[plan.length - 1].km > 120)) { plan.push(x); nextKm = x.km + 190; } });
    const failed = R.tiles.some((k) => !RG.tiles[k] && RG.fail[k]), loading = !failed && R.tiles.some((k) => RG.busy[k] || !RG.tiles[k]);
    return { loading, failed, zones: zs.map((z) => ({ fromKm: Math.round(z.a / 1000), toKm: Math.round(z.b / 1000), lenKm: Math.max(1, Math.round((z.b - z.a) / 1000)), lat: z.lat, lon: z.lon })),
      cams, rests: plan.slice(0, 6), wx: RG.wx.key === key0(R.key) ? RG.wx.flags : [] }; };
  const key0 = (k) => 'w' + k;
  // ---- weather along the route (#325): crosswind gusts, heavy rain, heat — at the hour the van gets there ----
  const wxPlan = (pts, key, rt) => { const k = key0(key); if (RG.wx.key === k && Date.now() - RG.wx.at < 3600000) return;
    RG.wx.key = k; RG.wx.at = Date.now(); RG.wx.flags = [];
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + dist(pts[i - 1], pts[i]));
    const smp = []; let nx = 0; for (let i = 0; i < pts.length && smp.length < 10; i++) if (L[i] >= nx) { const j = Math.min(pts.length - 1, i + 1); smp.push({ p: pts[i], along: L[i], brg: bearingOf(pts[i], pts[j] === pts[i] ? pts[Math.max(0, i - 1)] : pts[j]) }); nx = L[i] + 40000; }
    if (!smp.length) return;
    const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + smp.map((x) => x.p[0].toFixed(2)).join(',') + '&longitude=' + smp.map((x) => x.p[1].toFixed(2)).join(',') + '&hourly=temperature_2m,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m&forecast_days=2&timezone=auto';
    (NAV.tfetch ? NAV.tfetch(u, 15000) : fetch(u)).then((r) => r.json()).then((j) => { const arr = Array.isArray(j) ? j : [j]; const flags = [];
      const S = NAV.st, spd = 25;   // ~90 km/h in m/s
      arr.forEach((w, i) => { const x = smp[i]; if (!w || !w.hourly || !x) return; const H = w.hourly;
        const R0 = !rt && S.active && S.route ? S.route : null, v = R0 && R0.dur ? R0.dist / R0.dur : spd, done = R0 ? R0.dist - (S.remain || R0.dist) : 0, eta = Date.now() + Math.max(0, x.along - done) / Math.max(5, v) * 1000;
        let hi = 0, bd = 1e15; (H.time || []).forEach((t, h) => { const d = Math.abs(new Date(t).getTime() - eta); if (d < bd) { bd = d; hi = h; } });
        const g = H.wind_gusts_10m[hi] || 0, wd = H.wind_direction_10m[hi] || 0, pr = H.precipitation[hi] || 0, tc = H.temperature_2m[hi] || 0;
        const cross = Math.round(g * Math.abs(Math.sin((wd - x.brg) * RAD)));
        const at = { lat: x.p[0], lon: x.p[1], along: x.along, km: Math.round(x.along / 1000), eta };
        if (cross >= 45) flags.push(Object.assign({ kind: 'wind', v: cross, tip: '💨 Gió ngang giật ~' + cross + ' km/g lúc ' + hhmm(eta) }, at));
        if (pr >= 5) flags.push(Object.assign({ kind: 'rain', v: pr, tip: '🌧 Mưa to ~' + pr.toFixed(0) + ' mm/giờ lúc ' + hhmm(eta) }, at));
        if (tc >= 38) flags.push(Object.assign({ kind: 'heat', v: tc, tip: '🔥 Nắng nóng ' + Math.round(tc) + '° lúc ' + hhmm(eta) }, at)); });
      RG.wx.flags = flags; RG.ver++; redraw(); }).catch(() => { RG.wx.at = Date.now() - 3000000; }); };
  // ---- the loop: every 2 s while the app is open ----
  let lastNearKey = '', lastNearAt = 0;
  const rgSay = (txt, voiceOn) => { if (voiceOn !== false) say(txt); };
  const tick = () => {
    const p = carLL(); if (!p) return; const C = NAV.cfg, S = NAV.st, R = S.route, now = Date.now(), moving = Car.drive || (Car.spd || 0) > 8;
    // which tiles: the active route, the Road Trip route, and around the van
    const around = tilesAlong([[p[0] - 0.05, p[1]], p, [p[0] + 0.05, p[1]], [p[0], p[1] - 0.06], [p[0], p[1] + 0.06]]);
    let keys = around; if (S.active && R && R.pts) { const rk = 'n' + R.id; if (RG.navKey !== rk) { RG.navKey = rk; RG.navTiles = tilesAlong(R.pts); wxPlan(R.pts, rk, false); } keys = keys.concat(RG.navTiles || []); }
    const nk = around.join(',') + (RG.rt ? RG.rt.key : ''); if (nk !== lastNearKey || now - lastNearAt > 600000) { lastNearKey = nk; lastNearAt = now; tileLoad(RG.rt ? keys.concat(RG.rt.tiles) : keys); }
    const items = allItems(keys);
    // pins on the map: cameras, kangaroo signs, rest areas near the route, weather flags
    const show = [];
    if (C.camOn !== false) items.forEach((x) => { if (x.kind === 'cam' || x.kind === 'red') show.push(Object.assign({ tip: (x.kind === 'red' ? '🚦 Camera đèn đỏ' : '📷 Camera tốc độ') + (x.lim ? ' · ' + x.lim + ' km/g' : '') }, x)); });
    if (C.rooOn !== false) items.forEach((x) => { if (x.kind === 'roo') show.push(Object.assign({ tip: '🦘 Biển báo kangaroo / thú băng qua đường' }, x)); });
    if (C.restOn !== false && (S.active || (RG.rt && window.__ui && window.__ui.state.scr === 'rt'))) items.forEach((x) => { if (x.kind === 'rest') show.push(Object.assign({ tip: '☕ ' + (x.name || 'Chỗ nghỉ') + (x.toil ? ' · có toilet' : '') }, x)); });
    if (C.wxRoute !== false) RG.wx.flags.forEach((f) => show.push(f));
    if (C.lowOn !== false && C.vanH) items.forEach((x) => { if (x.kind === 'low' && x.h < C.vanH + 0.05) show.push(Object.assign({ tip: '🚧 Chỗ thấp ' + mFmt(x.h) + ' m' + (x.name ? ' · ' + x.name : '') + ' — xe cao ' + mFmt(C.vanH) + ' m' }, x)); });   /* 0.9.30 (#343) */
    const sig = RG.ver + ':' + show.length + ':' + (C.camOn !== false) + (C.rooOn !== false) + (C.restOn !== false) + ':' + (C.vanH || 0);
    if (!NAV.rgPins || NAV.rgPins.sig !== sig) { NAV.rgPins = { sig, list: show }; HZ.ver++; drawHz(); }
    if (!moving && !S.active) { driveClock(false, now); return; }
    driveClock(moving, now);
    const ahead = (q, maxM) => { if (S.active && R) { const nr = nearRoute(q, maxM.side || 60); return nr && nr.ahead > 0 ? nr.ahead : null; }
      const d = dist(p, q); if (d > maxM.far) return null; const b = bearingOf(p, q), df = Math.abs(((b - (Car.brg || 0)) + 540) % 360 - 180); return df < 30 ? d : null; };
    // cameras (#326): 500 m before
    if (C.camOn !== false) items.forEach((x) => { if ((x.kind !== 'cam' && x.kind !== 'red') || RG.said[x.id] && now - RG.said[x.id] < 900000) return;
      const a = ahead([x.lat, x.lon], { side: 40, far: 600 }); if (a == null || a > 520 || a < 40) return; RG.said[x.id] = now;
      const red = x.kind === 'red', lim = x.lim || (S.active && NAV.limitNow ? (NAV.limitNow() || {}).v : null);
      HZ.banner = { kind: x.kind, text: (red ? 'Camera đèn đỏ' : 'Camera tốc độ') + ' · ' + Math.round(a / 50) * 50 + ' m phía trước', sub: lim && !red ? 'Tốc độ giới hạn ' + lim + ' km/g' : '', at: now, lvl: 'watch' };
      rgSay(VEN() ? (red ? 'Red light camera ahead' : 'Speed camera ahead' + (lim ? ', limit ' + lim : '')) : (red ? 'Camera đèn đỏ phía trước' : 'Camera tốc độ phía trước' + (lim ? ', giới hạn ' + lim : '')), C.camVoice); redraw(); });
    // kangaroo zones (#322): ~1 km before
    if (C.rooOn !== false) { const rz = []; items.forEach((x) => { if (x.kind === 'roo') rz.push(x); });
      rz.forEach((x) => { const zk = 'roo' + Math.round(x.lat * 40) + ':' + Math.round(x.lon * 40); if (RG.said[zk] && now - RG.said[zk] < 1800000) return;   // ~2.5 km grid = one zone
        const a = ahead([x.lat, x.lon], { side: 250, far: 1300 }); if (a == null || a > 1200) return; RG.said[zk] = now; const dk = dark();
        HZ.banner = { kind: 'roo', text: 'Khu vực có kangaroo' + (dk ? ' · trời tối, chạy chậm lại' : ''), sub: Math.round(a / 100) * 100 + ' m phía trước', at: now, lvl: dk ? 'watch' : 'yellow' };
        rgSay(VEN() ? 'Kangaroo area ahead, slow down' : 'Khu vực có kangaroo, chạy chậm lại', C.rooVoice); redraw(); }); }
    lowWarn(items, ahead, p, now);   /* 0.9.30 (#343) */
    curveWarn(now); glareWarn(p, now, moving);   /* 0.9.31 (#352 #353) */
    // weather flags on the route (#325): 5 km before
    if (C.wxRoute !== false && S.active && R) RG.wx.flags.forEach((f) => { const k = 'wx' + f.kind + f.km; if (RG.said[k]) return; const nr = nearRoute([f.lat, f.lon], 3000); if (!nr || nr.ahead < 0 || nr.ahead > 5500) return; RG.said[k] = now;
      HZ.banner = { kind: f.kind, text: f.tip.replace(/^\S+ /, ''), sub: 'khoảng ' + Math.max(1, Math.round(nr.ahead / 1000)) + ' km phía trước', at: now, lvl: 'watch' };
      rgSay(f.kind === 'wind' ? 'Gió ngang mạnh khoảng ' + Math.max(1, Math.round(nr.ahead / 1000)) + ' cây số phía trước, giữ chặt tay lái' : f.kind === 'rain' ? 'Phía trước có mưa to, chạy chậm lại' : 'Phía trước trời rất nóng, nhớ uống nước', C.wxVoice); redraw(); });
    border(p, now);
  };
  // =====================================================================================================
  // 0.9.30 (#343) — low bridges and height limits for the van (OpenStreetMap maxheight)
  // =====================================================================================================
  const mFmt = (h) => String(Math.round(h * 100) / 100).replace('.', ',');
  const mSay = (h) => { const m = Math.floor(h), cm = Math.round((h - m) * 100); return VEN() ? (m + ' point ' + String(cm).padStart(2, '0').replace(/0$/, '') + ' metres') : (m + ' mét ' + (cm % 10 === 0 ? cm / 10 : cm)); };
  const lowOf = (r, list, vh) => { const out = []; list.forEach((x) => { if (x.kind !== 'low' || x.h >= vh + 0.05) return; const o = onLine(r.pts, [x.lat, x.lon], x.way ? 14 : 10); if (o) out.push({ h: x.h, lat: x.lat, lon: x.lon, along: o.along, name: x.name }); });
    out.sort((a, b) => a.along - b.along); return out; };
  NAV._lowOf = lowOf;
  const lowWarn = (items, ahead, p, now) => { const C = NAV.cfg; if (C.lowOn === false || !C.vanH) return;
    items.forEach((x) => { if (x.kind !== 'low' || x.h >= C.vanH + 0.05) return; if (RG.said[x.id] && now - RG.said[x.id] < 1800000) return;
      const a = ahead([x.lat, x.lon], { side: 18, far: 900 }); if (a == null || a > 850 || a < 25) return; RG.said[x.id] = now;
      HZ.banner = { kind: 'low', text: 'Chỗ thấp ' + mFmt(x.h) + ' m phía trước · xe cao ' + mFmt(C.vanH) + ' m', sub: Math.round(a / 50) * 50 + ' m nữa' + (x.name ? ' · ' + x.name : '') + ' — dừng lại, đi đường khác', at: now, lvl: 'emergency' };
      say(VEN() ? 'Low clearance ahead, ' + mSay(x.h) + '. The van will not fit' : 'Phía trước có chỗ thấp ' + mSay(x.h) + ', xe mình không qua được');
      const S = NAV.st; if (S.active && HERE_OK()) HZ.offer = { type: 'avoid', text: 'Chỗ thấp ' + mFmt(x.h) + ' m nằm trên đường đi — tìm đường tránh?', area: [x.lat, x.lon, 0.004], at: now };
      redraw(); }); };
  const HERE_OK = () => !!NAV.cfg.hereKey;
  // a new route preview: pick a way with no spot lower than the van; if every way has one, ask HERE for a way around it once
  NAV.rgLowCheck = (seq) => { const C = NAV.cfg, S = NAV.st; if (C.lowOn === false || !C.vanH || !S.alts || !S.alts.length) return Promise.resolve();
    const keys = {}; S.alts.forEach((r) => tilesAlong(sampleEvery(r.pts, 400)).forEach((k) => { keys[k] = 1; })); const ks = Object.keys(keys);
    return tileLoad(ks).then(() => { if (S.planSeq !== seq || S.active) return; const list = allItems(ks), vh = C.vanH;
      S.alts.forEach((r) => { r.low = lowOf(r, list, vh); if (r.low.length && r.label && r.label.indexOf('⚠') !== 0) r.label = '⚠ Chỗ thấp ' + mFmt(r.low[0].h) + ' m · ' + r.label; });
      const cur = S.route; if (!cur || !cur.low || !cur.low.length) { redraw(); return; }
      const ok = S.alts.findIndex((r) => !r.low.length);
      if (ok >= 0) { NAV.pickAlt(ok); toast('🚧 Đường nhanh nhất có chỗ thấp ' + mFmt(cur.low[0].h) + ' m (xe cao ' + mFmt(vh) + ' m) — đã chọn đường khác'); say('Đường nhanh nhất có chỗ thấp hơn xe, mình chọn đường khác'); return; }
      toast('🚧 Mọi đường đều qua chỗ thấp ' + mFmt(cur.low[0].h) + ' m — đang tìm đường vòng…');
      if (!HERE_OK() || S.lowTried === seq) { toast('🚧 Đường đi có chỗ thấp ' + mFmt(cur.low[0].h) + ' m (xe cao ' + mFmt(vh) + ' m) — coi kỹ biển báo'); return; }
      S.lowTried = seq; const keep = NAV.cfg.avoidArea; NAV.cfg.avoidArea = [cur.low[0].lat, cur.low[0].lon, 0.004];
      return NAV.route(S.wps).then((rs) => { NAV.cfg.avoidArea = keep; if (S.planSeq !== seq || S.active) return; rs.forEach((r) => { r.low = lowOf(r, list, vh); });
        const good = rs.filter((r) => !r.low.length); if (!good.length) { toast('🚧 Không tìm được đường tránh chỗ thấp ' + mFmt(cur.low[0].h) + ' m — coi kỹ biển báo'); return; }
        good.forEach((r) => { r.label = 'Tránh chỗ thấp' + (NAV.mainRoad(r) ? ' · ' + NAV.mainRoad(r) : ''); }); S.alts = good.concat(S.alts); NAV.pickAlt(0);
        toast('🚧 Đã chọn đường tránh chỗ thấp ' + mFmt(cur.low[0].h) + ' m'); }).catch(() => { NAV.cfg.avoidArea = keep; }); }); };
  // =====================================================================================================
  // 0.9.31 (#352) — sharp curve ahead, from the shape of the route, when the van is fast
  // =====================================================================================================
  const TURNY = /turn|end of road|roundabout|rotary|fork|ramp|merge|arrive|depart|exit/;
  NAV.curveScan = (R, a0, v) => { if (!R || !R.pts || !R.cum || R.pts.length < 3) return null; const tot = R.cum[R.cum.length - 1];
    const look = Math.min(800, Math.max(250, v / 3.6 * 18)); let best = null;
    for (let d = a0 + 60; d <= Math.min(tot - 45, a0 + look); d += 20) {
      const A = posAlong(R, d - 40), B = posAlong(R, d), Cc = posAlong(R, d + 40); if (dist(A, B) < 25 || dist(B, Cc) < 25) continue;
      const turn = Math.abs(((bearingOf(B, Cc) - bearingOf(A, B)) + 540) % 360 - 180); if (turn < 10) continue;   /* the two 40 m chords turn by turn° → radius ≈ 40 m / turn */
      if ((R.steps || []).some((st) => Math.abs((st.at || 0) - d) < 70 && TURNY.test(String(st.mtype || '')))) continue;   /* a corner at a junction is already a spoken turn */
      const rad = 40 / (turn * Math.PI / 180), adv = Math.round(Math.sqrt(3.0 * rad) * 3.6 / 5) * 5;
      if (!best || adv < best.adv) best = { at: d, ahead: d - a0, turn: Math.round(turn), rad: Math.round(rad), adv };
      if (best && d - best.at > 120) break; }
    return best; };
  const curveWarn = (now) => { const C = NAV.cfg, S = NAV.st, R = S.route; if (C.curveOn === false || !S.active || !R) return; const v = Car.spd || 0; if (v < 55) return;
    const c = NAV.curveScan(R, S.along || 0, v); if (!c || v < c.adv + 8 || c.ahead < 80) return;
    const k = 'cv' + R.id + ':' + Math.round(c.at / 150); if (RG.said[k] && now - RG.said[k] < 600000) return; RG.said[k] = now;
    HZ.banner = { kind: 'curve', text: 'Phía trước cua gắt · giảm tốc độ', sub: Math.round(c.ahead / 50) * 50 + ' m nữa · nên chạy khoảng ' + c.adv + ' km/g', at: now, lvl: 'yellow' };
    rgSay(VEN() ? 'Sharp curve ahead, slow down' : 'Phía trước cua gắt, giảm tốc độ', true); redraw(); };
  // =====================================================================================================
  // 0.9.31 (#353) — sun glare: the sun low (under 25°) and within ~25° of the way the van faces
  // =====================================================================================================
  NAV.sunPos = (t, lat, lon) => { const d = t / 86400000 - 10957.5, g = (357.529 + 0.98560028 * d) * RAD, q = 280.459 + 0.98564736 * d,
      L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * RAD, e = (23.439 - 0.00000036 * d) * RAD,
      ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L)),
      gmst = (18.697374558 + 24.06570982441908 * d) % 24, ha = ((gmst * 15 + lon) * RAD - ra), la = lat * RAD;
    const el = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
    const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(ha));
    return { el: el / RAD, az: (az / RAD + 360) % 360 }; };
  NAV.glareAt = (t, p, brg) => { const s = NAV.sunPos(t, p[0], p[1]); if (s.el < 1 || s.el > 25) return false; return Math.abs(((s.az - brg) + 540) % 360 - 180) < 25; };
  /* stretches of a route with glare: pts, start time (ms), average speed km/h → [{fromKm, toKm, t}] */
  NAV.glareStretches = (pts, t0, kmh) => { const out = []; if (!pts || pts.length < 2) return out; const smp = sampleEvery(pts, 1000); let along = 0, cur = null;
    for (let i = 1; i < smp.length; i++) { const seg = dist(smp[i - 1], smp[i]); const t = typeof t0 === 'function' ? t0(along / 1000) : t0 + (along / 1000) / (kmh || 80) * 3600000; along += seg;
      const g = NAV.glareAt(t, smp[i - 1], bearingOf(smp[i - 1], smp[i]));
      if (g) { if (!cur) { cur = { fromKm: Math.round((along - seg) / 1000), toKm: 0, t }; out.push(cur); } cur.toKm = Math.round(along / 1000); } else if (cur && along / 1000 - cur.toKm > 3) cur = null; }
    return out.filter((x) => x.toKm - x.fromKm >= 1); };
  const glareWarn = (p, now, moving) => { const C = NAV.cfg, S = NAV.st, R = S.route; if (C.glareOn === false || !moving) return; const v = Math.max(40, Car.spd || 0);
    if (S.active && R && R.pts) { const a0 = S.along || 0, tot = R.cum[R.cum.length - 1];
      for (let m = 0; m <= v / 3.6 * 720 && a0 + m < tot - 100; m += 500) { const A = posAlong(R, a0 + m), B = posAlong(R, a0 + m + 100), t = now + m / (v / 3.6) * 1000;
        if (!NAV.glareAt(t, A, bearingOf(A, B))) continue; const mins = Math.round(m / (v / 3.6) / 60), k = 'gl' + R.id + ':' + Math.round((a0 + m) / 5000);
        if (RG.said[k] || (RG.glAt && now - RG.glAt < 1200000)) return; RG.said[k] = now; RG.glAt = now;
        HZ.banner = { kind: 'glare', text: 'Nắng chói ' + (mins <= 1 ? 'ngay phía trước' : 'khoảng ' + mins + ' phút nữa'), sub: 'Mặt trời thấp trước mặt · chuẩn bị kính râm, hạ tấm che nắng', at: now, lvl: 'yellow' };
        rgSay(VEN() ? 'Sun glare ahead, get your sunglasses ready' : 'Phía trước nắng chói, chuẩn bị kính râm', true); redraw(); return; }
      return; }
    if (Car.brg == null || (RG.glAt && now - RG.glAt < 1200000) || !NAV.glareAt(now, p, Car.brg)) return; RG.glAt = now;
    HZ.banner = { kind: 'glare', text: 'Nắng chói trước mặt', sub: 'Mặt trời thấp · hạ tấm che nắng, chạy chậm lại', at: now, lvl: 'yellow' }; redraw(); };
  // =====================================================================================================
  // 0.9.31 (#354) — dirt / gravel roads on the planned way (OpenStreetMap surface), prefer sealed roads
  // =====================================================================================================
  const DIRT = 'unpaved|gravel|fine_gravel|dirt|ground|earth|compacted|sand|mud|grass|pebblestone|rock|woodchips';
  const dirtOf = (r, ways) => { const hits = []; ways.forEach((w) => { const g = w.geometry || []; for (let j = 0; j < g.length; j += Math.max(1, Math.floor(g.length / 6))) { const o = onLine(r.pts, [g[j].lat, g[j].lon], 12); if (o) hits.push(o.along); } });
    hits.sort((a, b) => a - b); const runs = []; hits.forEach((a) => { const l = runs[runs.length - 1]; if (l && a - l.b < 600) l.b = a; else runs.push({ a, b: a }); });
    runs.forEach((x) => { x.a = Math.max(0, x.a - 150); x.b += 150; }); const km = runs.reduce((t, x) => t + (x.b - x.a), 0) / 1000; return { km: Math.round(km * 10) / 10, runs }; };
  NAV.dirtOf = dirtOf;
  NAV.rgDirtCheck = (seq) => { const C = NAV.cfg, S = NAV.st; if (C.dirtOn === false || !S.alts || !S.alts.length) return Promise.resolve();
    const qs = S.alts.slice(0, 3).map((r) => { const tot = r.cum ? r.cum[r.cum.length - 1] : 0, sm = sampleEvery(r.pts, Math.max(150, tot / 500)).slice(0, 520);
      return '[out:json][timeout:25];way(around:15,' + sm.map((q) => q[0].toFixed(5) + ',' + q[1].toFixed(5)).join(',') + ')["highway"]["surface"~"^(' + DIRT + ')$"];out tags geom;'; });
    return Promise.all(qs.map((q) => fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q) }).then((x) => x.json()).then((j) => (j.elements || []).filter((e) => e.type === 'way')).catch(() => null)))
      .then((res) => { if (S.planSeq !== seq || S.active) return; S.alts.slice(0, 3).forEach((r, i) => { r.dirt = res[i] ? dirtOf(r, res[i]) : null; if (r.dirt && r.dirt.km >= 0.5 && r.label && r.label.indexOf('🟫') < 0) r.label = '🟫 ' + String(r.dirt.km).replace('.', ',') + ' km đường đất · ' + r.label; });
        const cur = S.route; if (!cur || !cur.dirt || cur.dirt.km < 1) { redraw(); return; }
        const kmS = String(cur.dirt.km).replace('.', ','), first = Math.round(cur.dirt.runs[0].a / 1000);
        let bi = -1; S.alts.forEach((r, i) => { if (r !== cur && r.dirt && r.dirt.km < cur.dirt.km / 2 && (r.dur || 0) <= (cur.dur || 0) * 1.25 && (bi < 0 || r.dirt.km < S.alts[bi].dirt.km)) bi = i; });
        if (bi >= 0) { NAV.pickAlt(bi); toast('🟫 Đường nhanh nhất có ' + kmS + ' km đường đất / sỏi — đã chọn đường nhựa'); say('Đường nhanh nhất có khúc đường đất, mình chọn đường nhựa'); return; }
        toast('🟫 Đường này có ' + kmS + ' km đường đất / sỏi (từ km ' + first + ') — chạy chậm, coi chừng đá văng'); say('Đường này có khúc đường đất khoảng ' + Math.max(1, Math.round(cur.dirt.km)) + ' cây số'); redraw(); }); };
  const sampleEvery = (pts, m) => { const o = []; let acc = m; for (let i = 0; i < pts.length; i++) { if (i) acc += dist(pts[i - 1], pts[i]); if (acc >= m || i === pts.length - 1) { o.push(pts[i]); acc = 0; } } return o; };
  // =====================================================================================================
  // 0.9.30 (#344) — long road tunnels: the map turns dark inside; with no GPS the arrow keeps going through the tunnel
  // =====================================================================================================
  const TUN = NAV.tun = { on: false, id: null, pts: null, since: 0, out: 0, dr: null };
  const tunAt = (q, maxM) => { let best = null; allItems(tilesAlong([q])).forEach((x) => { if (x.kind !== 'tun') return; const o = onLine(x.pts, q, maxM); if (o && (!best || o.d < best.o.d)) best = { x, o }; }); return best; };
  const tunSet = (on, x) => { if (TUN.on === on && (!on || TUN.id === x.id)) return; TUN.on = on; TUN.id = on ? x.id : null; TUN.pts = on ? x.pts : null; TUN.since = Date.now(); TUN.dr = null; TUN.name = on ? x.name : '';
    window.__tcTunnel = on; NAV.logEvt && NAV.logEvt(on ? 'tunnel-in' : 'tunnel-out', on ? (x.name || x.id) : ''); redraw(); };
  NAV._tunSet = tunSet;
  const tunTick = () => { const C = NAV.cfg; if (C.tunOn === false || window.__demoOn) { if (TUN.on) tunSet(false); return; }
    const f = DR.last; if (!f || f.lat == null) return; const q = [+f.lat, +f.lon], now = Date.now(), dead = now - DR.realAt > 4000, spd = f.spd || 0;
    if (!TUN.on) {
      const t = tunAt(q, dead ? 220 : 22); if (!t) return;
      const L = t.o.total, a = t.o.along, inside = dead && t.o.d < 22 && a > 30 && a < L - 30;   /* GPS that still works means the road above the tunnel, not the tunnel */
      let entering = false; if (dead && spd > 15) { const ends = [t.x.pts[0], t.x.pts[t.x.pts.length - 1]]; entering = ends.some((e) => { const d = dist(q, e); if (d > 220) return false; const b = bearingOf(q, e), df = Math.abs(((b - (f.brg != null ? f.brg : b)) + 540) % 360 - 180); return df < 50 || d < 40; }); }
      if (inside || entering) { TUN.out = 0; tunSet(true, t.x); }
      return; }
    if (now - TUN.since > 20 * 60000) return tunSet(false);
    if (!dead && now - DR.realAt < 2500) { TUN.out = (TUN.out || 0) + 1; if (TUN.out >= 2) tunSet(false); } else TUN.out = 0;   /* real GPS again for 2 s = out of the tunnel */
  };
  setInterval(() => { try { tunTick(); } catch (e) {} }, 1000);
  // no GPS inside the tunnel and no route to follow: move the arrow along the tunnel at the last speed (at most 3 km)
  setInterval(() => { try { const S = NAV.st; if (!TUN.on || !TUN.pts || (S.active && S.route) || window.__demoOn || !DR.last) return;
    const now = Date.now(), gap = now - DR.realAt; if (gap < 3000 || gap > 180000) return;
    const LV = (window.__ui && window.__ui.state.live) || {}, v = LV.obdSpeed != null ? LV.obdSpeed : (DR.last.spd || 0); if (v < 10) return;
    if (!TUN.dr) { const o = onLine(TUN.pts, [+DR.last.lat, +DR.last.lon], 250); if (!o) return; const ahead = ptAt(TUN.pts, Math.min(o.total, o.along + 20)), back = ptAt(TUN.pts, Math.max(0, o.along - 20));
      const bF = bearingOf(back, ahead), br = DR.last.brg != null ? DR.last.brg : bF, fw = Math.abs(((br - bF) + 540) % 360 - 180) < 90;
      TUN.dr = { along: o.along, dir: fw ? 1 : -1, t: now, km: 0, total: o.total }; }
    const T = TUN.dr, dt = (now - T.t) / 1000; T.t = now; const step = v / 3.6 * dt; T.km += step / 1000; if (T.km > 3) return;
    T.along = Math.max(0, Math.min(T.total, T.along + T.dir * step)); const p = ptAt(TUN.pts, T.along), p2 = ptAt(TUN.pts, Math.max(0, Math.min(T.total, T.along + T.dir * 15)));
    if (window.tcLive) window.tcLive({ lat: p[0], lon: p[1], speed: Math.round(v), gpsSpeed: Math.round(v), acc: 30, bearing: bearingOf(p, p2), fresh: true, fix: 'tdr' + now, __dr: true });
  } catch (e) {} }, 1000);
  const ptAt = (pts, m) => { let acc = 0; for (let i = 1; i < pts.length; i++) { const L = dist(pts[i - 1], pts[i]); if (acc + L >= m && L > 0) { const k = (m - acc) / L; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; } acc += L; } return pts[pts.length - 1]; };
  NAV.tunView = () => ({ on: TUN.on, name: TUN.name || '' });
  // ---- #323: 2 hours of driving → rest ----
  const driveClock = (moving, now) => { const D = RG.drive, C = NAV.cfg; const dt = D.lastT ? Math.min(10, (now - D.lastT) / 1000) : 0; D.lastT = now;
    if (moving) { D.sec += dt; D.stopAt = 0; } else { if (!D.stopAt) D.stopAt = now; if (now - D.stopAt > 15 * 60000) { D.sec = 0; D.warnAt = 0; } return; }
    if (C.restOn === false || D.sec < (C.restH || 2) * 3600) return; if (D.warnAt && now - D.warnAt < 30 * 60000) return; D.warnAt = now;
    const p = carLL(); let rest = null; if (p) { const S = NAV.st; allItems(Object.keys(RG.tiles)).forEach((x) => { if (x.kind !== 'rest') return; let a = null;
      if (S.active && S.route) { const nr = nearRoute([x.lat, x.lon], 900); if (nr && nr.ahead > 300) a = nr.ahead; } else { const d = dist(p, [x.lat, x.lon]), b = bearingOf(p, [x.lat, x.lon]); if (d < 40000 && Math.abs(((b - (Car.brg || 0)) + 540) % 360 - 180) < 30) a = d; }
      if (a != null && a < 60000 && (!rest || a < rest.a)) rest = Object.assign({ a }, x); }); }
    const h = Math.floor(D.sec / 3600), m = Math.round((D.sec % 3600) / 60);
    HZ.banner = { kind: 'rest', text: 'Tom lái ' + h + ' tiếng' + (m >= 10 ? ' ' + m + ' phút' : '') + ' rồi — nghỉ chút nha', sub: rest ? 'Chỗ nghỉ gần nhất phía trước: ' + (rest.name || 'trạm nghỉ') + ' · ' + Math.round(rest.a / 1000) + ' km' + (rest.toil ? ' · có toilet' : '') : 'Gặp chỗ an toàn thì tấp vô nghỉ 15 phút', at: now, lvl: 'watch' };
    say('Tom lái ' + h + ' tiếng rồi, nghỉ chút nha' + (rest ? '. Chỗ nghỉ gần nhất còn ' + Math.round(rest.a / 1000) + ' cây số' : '')); redraw(); };
  NAV.driveTime = () => RG.drive.sec;
  // ---- #324: crossing VIC ↔ SA (141° E line between Mt Gambier and the Murray) ----
  const BLON = 140.965;
  const border = (p, now) => { const C = NAV.cfg; if (C.borderOn === false) return; if (p[0] > -33.9 || p[0] < -38.1) return;
    const B = RG.bd || (RG.bd = { side: p[1] < BLON ? 'SA' : 'VIC', warned: 0 });
    const west = Math.abs((((Car.brg || 0) - 270) + 540) % 360 - 180) < 70, east = Math.abs((((Car.brg || 0) - 90) + 540) % 360 - 180) < 70;
    const kmTo = Math.abs(p[1] - BLON) * 92;
    if (B.side === 'VIC' && p[1] > BLON && west && kmTo < 25 && now - B.warned > 6 * 3600000) { B.warned = now;
      HZ.banner = { kind: 'border', text: 'Sắp vô Nam Úc (SA) · còn ~' + Math.round(kmTo) + ' km', sub: '🍎 Bỏ trái cây, rau tươi vô thùng trước ranh giới · 🕐 Đồng hồ SA chậm hơn 30 phút', at: now, lvl: 'watch' };
      say('Sắp vô Nam Úc. Nhớ bỏ trái cây, rau tươi vô thùng trước ranh giới. Đồng hồ Nam Úc chậm hơn 30 phút'); redraw(); }
    B.side = p[1] < BLON ? 'SA' : 'VIC';   // after the line, the state-rules message (Cài Đặt › Dẫn Đường) says the time and fruit rules again
  };
  NAV.saTime = (ms) => { const t = new Date(ms - 30 * 60000); return t.getHours() + ':' + String(t.getMinutes()).padStart(2, '0'); };
  setInterval(() => { try { if (!document.hidden) tick(); } catch (e) {} }, 2000);

  NAV.hzView = () => ({ banner: HZ.banner, offer: HZ.offer, tfb: HZ.tfb, nInc: HZ.inc.length, nWarn: HZ.warn.length, bom: HZ.bom, used: NAV.trafMonth() });

})();
