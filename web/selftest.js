/* Tom's Car 0.9.25 (#276) — self-test: is the phone repainting the app dark?
   Draws two tiny squares (white + dark grey) for a moment at the bottom-left corner, asks Android for the real
   screen colour there (PixelCopy). White that comes back dark = the phone forces dark mode on the app →
   window.__darkForced = true and every box switches to the readable dark-grey look. Result kept in localStorage
   so the next start is already right; checked again on every return to the app and every 10 minutes. */
(function () {
  let busy = 0, els = [];
  try { window.__darkForced = localStorage.getItem('tc-dkf') === '1'; } catch (e) { window.__darkForced = false; }
  function clean() { els.forEach((d) => { try { d.remove(); } catch (e) {} }); els = []; }
  function run() {
    if (busy && Date.now() - busy < 4000) return;
    if (!window.TCNative || !document.body || document.hidden) return;
    busy = Date.now(); clean();
    const mk = (c, l) => { const d = document.createElement('div'); d.setAttribute('data-probe', '1');
      d.style.cssText = 'position:fixed;left:' + l + 'px;bottom:0;width:10px;height:10px;z-index:2147483647;pointer-events:none;background:' + c; document.body.appendChild(d); els.push(d); return d; };
    const a = mk('#FFFFFF', 0), b = mk('#2C3339', 10);
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
      const r = a.getBoundingClientRect(), r2 = b.getBoundingClientRect();
      try { window.TCNative.call('probe', JSON.stringify({ dpr: window.devicePixelRatio || 1, pts: [[r.left + 5, r.top + 5], [r2.left + 5, r2.top + 5]] })); } catch (e) { clean(); busy = 0; }
      setTimeout(() => { if (els.length) { clean(); busy = 0; } }, 3500);
    }, 150)));
  }
  window.tcProbe = function (j) {
    clean(); busy = 0;
    let o = {}; try { o = typeof j === 'string' ? JSON.parse(j) : j; } catch (e) {}
    if (!o.ok || !o.px || !o.px[0]) { window.__probe = { ok: false, why: o.why || 'pixel', at: Date.now() }; return; }
    const w = o.px[0], g = o.px[1] || [0, 0, 0], lum = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
    const forced = lum(w) < 150;
    window.__probe = { ok: true, white: w, grey: g, forced, at: Date.now(), test: o.test || 0 };
    try { console.log('[probe] ' + JSON.stringify(window.__probe)); } catch (e) {}
    const was = !!window.__darkForced; window.__darkForced = forced;
    try { localStorage.setItem('tc-dkf', forced ? '1' : '0'); } catch (e) {}
    const u = window.__ui; if (u && u.setState) u.setState({ dkf: Date.now() });
    if (forced && !was && u && u.toast) u.toast('Máy đang ép màu tối lên app — Tom\'s Car tự đổi qua nền xám cho dễ đọc');
  };
  window.tcSelfTest = run;
  window.tcDiag = function (j) { try { window.__diag = typeof j === 'string' ? JSON.parse(j) : j; } catch (e) {} const u = window.__ui; if (u && u.setState) u.setState({ dkf: Date.now() }); };
  setTimeout(run, 4500); setTimeout(() => { try { window.TCNative && window.TCNative.call('diag', ''); } catch (e) {} }, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(run, 1500); });
  setInterval(run, 600000);
})();
/* emulator check (tools/darktest.sh): walk the main screens, one every 7 s, and log each step */
window.tcTour = function (arg) {
  const u = window.__ui; if (!u) return;
  const A = String(arg || 'full');
  const S = [['home', {}], ['go', { goOpen: true }], ['ws', { goOpen: false, wsOpen: true }], ['rt', { wsOpen: false, scr: 'rt' }], ['search', { scr: 'search' }],
    ['settings', { scr: 'settings' }], ['exit', { scr: 'home', exitOpen: true }], ['bx-white', { exitOpen: false, goOpen: true }, ['boxBg', 'white']], ['bx-blue', {}, ['boxBg', 'blue']],
    ['bx-grey', {}, ['boxBg', 'grey']], ['set-navy', { goOpen: false, scr: 'settings' }, ['setBg', 'navy']], ['set-dark', {}, ['setBg', 'dark']], ['set-sam', {}, ['setBg', 'sam']],
    ['rd-stuck', { scr: 'home' }, ['roadPill', 'stuck']], ['rd-sign', {}, ['roadPill', 'sign']], ['tl-glass', {}, ['topLook', 'glass3d']], ['mp-card', {}, ['mpLook', 'card']],
    ['idle-city', { idleOn: true, idleAt: Date.now() }, ['idleLayout', 'w3city']], ['end', { idleOn: false, scr: 'home' }, ['boxBg', 'daynight']]];
  const RESET = [['roadPill', 'blue'], ['topLook', 'flat'], ['mpLook', 'sam'], ['idleLayout', '3d']];
  const list = A === 'short' ? S.filter((s) => ['home', 'go', 'settings', 'end'].indexOf(s[0]) >= 0) : S;
  try { u.setState({ boot: null }); } catch (e) {}
  let i = 0;
  const step = () => { if (i >= list.length) return; const s = list[i]; try { if (s[2]) u.setS(s[2][0], s[2][1]); u.setState(s[1]); } catch (e) {}
    if (s[0] === 'end') RESET.forEach((r) => { try { u.setS(r[0], r[1]); } catch (e) {} });
    console.log('[tour] ' + i + ' ' + s[0]); i++; setTimeout(step, 7000); };
  setTimeout(step, 1500);
};
