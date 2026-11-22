/* Tom's Car — more idle-screen clocks (0.9.17, #168), drawn by Tom's Car (no copied art, logos or team marks):
   bloc (tear-off calendar) · nixie · word (clock in words) · dash (two car gauges) · lcd (old car radio)
   · sky (sky at the real time of day) · tet (Southern Vietnamese Tết: mai blossom, lion dance head, red envelope)
   · abo (dot-painting style in earth colours — general inspiration only, no artwork or sacred symbols copied)
   · flag (Australian flag) · jerseym / jerseyw (green-and-gold football shirt, men's / women's cut — colours only).
   Every style keeps the bottom 56 px free for the Catholic calendar line. */
(function () {
  const S = window.__TCIdleS, BG = window.__TCIdleBG, esc = window.__TCIdleEsc, ic = window.__TCIdleIc;
  if (!S) return;
  const EN = (d) => d.lang === 'en';
  const CSS = `
#tcidle .nx{position:relative;width:150px;height:262px;border-radius:70px 70px 18px 18px;background:linear-gradient(90deg,rgba(255,255,255,.05),rgba(255,255,255,.14) 30%,rgba(255,255,255,.03));border:2px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 30px rgba(255,120,30,.15)}
#tcidle .nx:before{content:'';position:absolute;inset:30px 22px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 2px,transparent 2px 9px),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 9px)}
#tcidle .nx:after{content:'';position:absolute;bottom:-24px;left:-8px;right:-8px;height:24px;background:linear-gradient(#2b2b2b,#111);border-radius:4px}
#tcidle .nx span{position:relative;font-weight:500;font-size:200px;line-height:1;color:#FFB15C;text-shadow:0 0 8px #FF7A1A,0 0 22px #FF5A00,0 0 44px #FF4500}
#tcidle .twk{animation:tctw 3s ease-in-out infinite}
@keyframes tctw{50%{opacity:.35}}
#tcidle .sway{transform-origin:50% 0;animation:tcsway 6s ease-in-out infinite}
@keyframes tcsway{50%{transform:rotate(1.5deg)}}
`;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const pf = (n) => String(n).padStart(2, '0');

  // ---- tear-off calendar ----
  S.bloc = (d) => '<div style="position:absolute;inset:0;background:radial-gradient(circle at 30% 40%,#3a2a1e,#140d08)"></div>' +
    '<div style="position:absolute;left:150px;top:44px;width:430px;height:560px;background:#FBF6EA;border-radius:6px;box-shadow:0 18px 40px rgba(0,0,0,.6);overflow:hidden;color:#3b2a1a">' +
    '<div style="height:22px;background:repeating-linear-gradient(90deg,#8a1c1c 0 14px,#FBF6EA 14px 22px)"></div>' +
    '<div style="text-align:center;font:700 30px \'Barlow Semi Condensed\',sans-serif;color:#B01E23;margin-top:14px;letter-spacing:2px">' + esc(d.monYear.toUpperCase()) + '</div>' +
    '<div style="text-align:center;font:700 240px/1 \'Barlow Semi Condensed\',sans-serif;color:' + (d.holiday ? '#C8102E' : d.dow === 0 ? '#C8102E' : '#1B2A3A') + ';margin-top:4px">' + d.day + '</div>' +
    '<div style="text-align:center;font:700 38px \'Barlow Semi Condensed\',sans-serif;color:' + (d.dow === 0 ? '#C8102E' : '#1B2A3A') + '">' + esc(d.dowFull.toUpperCase()) + '</div>' +
    (d.lunarFull ? '<div style="margin:16px 34px 0;border-top:2px dashed #d9cbb0;padding-top:12px;display:flex;justify-content:space-between;font-size:20px"><span>' + (EN(d) ? 'Lunar' : 'Âm lịch') + '</span><b>' + esc(d.lunarFull) + '</b></div>' : '') +
    (d.holiday ? '<div style="margin:10px 34px 0;text-align:center;font-size:18px;color:#B01E23;font-weight:700">' + esc(d.holiday) + '</div>' : '') + '</div>' +
    '<div class="sh" style="position:absolute;left:650px;top:170px;color:#FBF6EA;font:700 200px/1 \'Barlow Semi Condensed\',sans-serif">' + d.H + '<span style="color:#E8B04A">:</span>' + d.M + '</div>' +
    '<div class="sh" style="position:absolute;left:658px;top:390px;color:#d9c7a6;font-size:28px;display:flex;align-items:center;gap:12px">' + ic(d.code, 40) + esc((d.place ? d.place + ' · ' : '') + d.temp + ' ' + d.desc) + '</div>' +
    (d.appt ? '<div style="position:absolute;left:658px;top:450px;color:#FBF6EA;font-size:22px">⏰ ' + esc(d.appt) + '</div>' : '');
  BG.bloc = '#140d08';

  // ---- nixie tubes ----
  S.nixie = (d) => { const tube = (n) => '<div class="nx"><span>' + n + '</span></div>', dot = '<b style="width:18px;height:18px;border-radius:9px;background:#FF8A2A;box-shadow:0 0 14px #FF5A00"></b>';
    return '<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#2a160a,#050302 70%)"></div>' +
      '<div style="position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center;align-items:center;gap:22px">' + tube(d.H[0]) + tube(d.H[1]) + '<div style="display:flex;flex-direction:column;gap:46px;margin:0 10px">' + dot + dot + '</div>' + tube(d.M[0]) + tube(d.M[1]) + '</div>' +
      '<div style="position:absolute;left:0;right:0;top:450px;text-align:center;color:#E9A56A;font-size:30px">' + esc(d.date + (d.lunarShort ? ' · ' + d.lunarShort : '')) + '</div>' +
      '<div style="position:absolute;left:0;right:0;top:500px;text-align:center;color:#B9845A;font-size:24px">' + esc((d.place ? d.place + ' · ' : '') + d.temp + ' ' + d.desc) + '</div>'; };
  BG.nixie = '#050302';

  // ---- clock in words ----
  const VI1 = ['', 'MỘT', 'HAI', 'BA', 'BỐN', 'NĂM', 'SÁU', 'BẢY', 'TÁM', 'CHÍN', 'MƯỜI', 'MƯỜI MỘT', 'MƯỜI HAI'];
  const viMin = (m) => { if (m === 0) return []; if (m < 10) return ['LẺ', VI1[m]]; if (m === 10) return ['MƯỜI']; const t = Math.floor(m / 10), u = m % 10;
    const tens = t === 1 ? 'MƯỜI' : VI1[t] + ' MƯƠI'; const unit = u === 0 ? '' : u === 1 ? (t === 1 ? 'MỘT' : 'MỐT') : u === 5 ? 'LĂM' : VI1[u]; return [tens].concat(unit ? [unit] : []); };
  const EN1 = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'];
  const ENT = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY'];
  const enMin = (m) => m === 0 ? ["O'CLOCK"] : m < 10 ? ['OH', EN1[m]] : m < 20 ? [EN1[m]] : [ENT[Math.floor(m / 10)]].concat(m % 10 ? [EN1[m % 10]] : []);
  S.word = (d) => { const h12 = (d.H24 % 12) || 12, m = +d.M, en = EN(d);
    const lit = en ? [EN1[h12]].concat(enMin(m)) : [VI1[h12], 'GIỜ'].concat(m === 0 ? ['ĐÚNG'] : viMin(m).concat(['PHÚT']));
    const part = d.H24 < 11 ? (en ? 'MORNING' : 'SÁNG') : d.H24 < 13 ? (en ? 'MIDDAY' : 'TRƯA') : d.H24 < 18 ? (en ? 'AFTERNOON' : 'CHIỀU') : (en ? 'EVENING' : 'TỐI');
    const rows = en ? [['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX'], ['SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN', 'TWELVE'], ["O'CLOCK", 'OH', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY'],
      ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE'], ['TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN'], ['SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN']]
      : [['MỘT', 'HAI', 'BA', 'BỐN', 'NĂM', 'SÁU'], ['BẢY', 'TÁM', 'CHÍN', 'MƯỜI', 'MƯỜI MỘT', 'MƯỜI HAI'], ['GIỜ', 'ĐÚNG', 'LẺ'], ['MƯỜI', 'HAI MƯƠI', 'BA MƯƠI', 'BỐN MƯƠI', 'NĂM MƯƠI'], ['MỘT', 'MỐT', 'HAI', 'BA', 'BỐN', 'LĂM'], ['NĂM', 'SÁU', 'BẢY', 'TÁM', 'CHÍN', 'PHÚT']];
    // light the words in reading order (hour words, then minute words)
    const want = lit, on = new Set(); let wi = 0;
    rows.forEach((r, ri) => r.forEach((w, ci) => { if (wi < want.length && w === want[wi]) { on.add(ri + ':' + ci); wi++; } }));
    const fs = en ? 44 : 48;
    return '<div style="position:absolute;inset:0;background:#0B1418"></div>' +
      '<div style="position:absolute;left:110px;right:110px;top:52px;display:flex;flex-direction:column;gap:' + (en ? 14 : 20) + 'px">' + rows.map((r, ri) => '<div style="display:flex;justify-content:space-between;white-space:nowrap">' +
        r.map((w, ci) => '<span style="font:700 ' + fs + 'px \'Barlow Semi Condensed\',sans-serif;letter-spacing:3px;' + (on.has(ri + ':' + ci) ? 'color:#fff;text-shadow:0 0 18px rgba(120,220,255,.8)' : 'color:#1F343C') + '">' + w + '</span>').join('') + '</div>').join('') + '</div>' +
      '<div style="position:absolute;left:0;right:0;top:' + (en ? 560 : 540) + 'px;text-align:center;color:#7FB8C8;font-size:26px">' + esc(part + ' · ' + d.date + (d.lunarShort ? ' · ' + d.lunarShort : '') + ' · ' + d.temp) + '</div>'; };
  BG.word = '#0B1418';

  // ---- two car gauges ----
  const gauge = (cx, max, step, val, label, unit) => { let t = '';
    for (let i = 0; i <= max; i += step) { const a = (-225 + 270 * i / max) * Math.PI / 180;
      t += '<line x1="' + (cx + 150 * Math.cos(a)).toFixed(1) + '" y1="' + (300 + 150 * Math.sin(a)).toFixed(1) + '" x2="' + (cx + 170 * Math.cos(a)).toFixed(1) + '" y2="' + (300 + 170 * Math.sin(a)).toFixed(1) + '" stroke="#E8F1F5" stroke-width="4"/>' +
        '<text x="' + (cx + 122 * Math.cos(a)).toFixed(1) + '" y="' + (300 + 122 * Math.sin(a) + 9).toFixed(1) + '" fill="#E8F1F5" font-size="24" font-family="Chakra Petch, sans-serif" font-weight="700" text-anchor="middle">' + i + '</text>'; }
    const a = -225 + 270 * val / max;
    return '<circle cx="' + cx + '" cy="300" r="195" fill="#0c1216" stroke="#2c3a42" stroke-width="10"/><circle cx="' + cx + '" cy="300" r="182" fill="none" stroke="#FBB040" stroke-width="3" opacity=".5"/>' + t +
      '<g transform="rotate(' + (a + 90).toFixed(2) + ' ' + cx + ' 300)"><polygon points="' + (cx - 6) + ',300 ' + cx + ',145 ' + (cx + 6) + ',300" fill="#FF3B30"/></g><circle cx="' + cx + '" cy="300" r="16" fill="#222" stroke="#888" stroke-width="3"/>' +
      '<text x="' + cx + '" y="400" fill="#FBB040" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="44" text-anchor="middle">' + label + '</text><text x="' + cx + '" y="432" fill="#9fb3bd" font-size="20" text-anchor="middle">' + unit + '</text>'; };
  S.dash = (d) => { const h12 = (d.H24 % 12) || 12, en = EN(d);
    return '<div style="position:absolute;inset:0;background:linear-gradient(#11181d,#05080a)"></div><svg width="1280" height="720" style="position:absolute;inset:0"><path d="M60 560 Q640 470 1220 560 L1220 720 L60 720Z" fill="#0a0f12"/>' +
      gauge(370, 12, 1, (d.H24 % 12) + (+d.M) / 60, String(h12), en ? 'HOUR' : 'GIỜ') + gauge(910, 60, 10, +d.M + d.sec / 60, d.M, en ? 'MIN' : 'PHÚT') +
      '<rect x="560" y="250" width="160" height="60" rx="8" fill="#000" stroke="#33444d"/><text x="640" y="292" fill="#7CFFB2" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="34" text-anchor="middle">' + d.day + '·' + (d.mon + 1) + '</text>' +
      '<text x="640" y="345" fill="#9fb3bd" font-size="20" text-anchor="middle">' + esc(d.dowFull) + '</text><text x="640" y="372" fill="#9fb3bd" font-size="18" text-anchor="middle">' + esc(d.lunarShort || '') + '</text>' +
      '<text x="640" y="520" fill="#CFE6EE" font-size="26" text-anchor="middle">' + esc((d.place ? d.place + ' · ' : '') + d.temp + ' ' + d.desc) + '</text></svg>'; };
  BG.dash = '#05080a';

  // ---- old car radio LCD (7-segment) ----
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  const seg7 = (ch, x, y, w, h, on, off) => { const t = 18, s = SEG[ch] || '', P = {
      a: [[x + t, y], [x + w - t, y], [x + w - t * 1.6, y + t], [x + t * 1.6, y + t]], d: [[x + t * 1.6, y + h - t], [x + w - t * 1.6, y + h - t], [x + w - t, y + h], [x + t, y + h]],
      g: [[x + t * 1.2, y + h / 2], [x + t * 1.8, y + h / 2 - t / 2], [x + w - t * 1.8, y + h / 2 - t / 2], [x + w - t * 1.2, y + h / 2], [x + w - t * 1.8, y + h / 2 + t / 2], [x + t * 1.8, y + h / 2 + t / 2]],
      f: [[x, y + t], [x + t, y + t * 1.6], [x + t, y + h / 2 - t * 0.8], [x, y + h / 2 - t * 0.2]], e: [[x, y + h / 2 + t * 0.2], [x + t, y + h / 2 + t * 0.8], [x + t, y + h - t * 1.6], [x, y + h - t]],
      b: [[x + w, y + t], [x + w - t, y + t * 1.6], [x + w - t, y + h / 2 - t * 0.8], [x + w, y + h / 2 - t * 0.2]], c: [[x + w, y + h / 2 + t * 0.2], [x + w - t, y + h / 2 + t * 0.8], [x + w - t, y + h - t * 1.6], [x + w, y + h - t]] };
    return Object.keys(P).map((k) => '<polygon points="' + P[k].map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ') + '" fill="' + (s.indexOf(k) >= 0 ? on : off) + '"/>').join(''); };
  S.lcd = (d) => { const amber = d.night, on = amber ? '#FFB347' : '#9CFF57', off = amber ? 'rgba(255,179,71,.07)' : 'rgba(156,255,87,.07)', glow = amber ? '#FF8A00' : '#57FF6A';
    const digits = (d.H + d.M).split(''), xs = [250, 440, 690, 880];
    return '<div style="position:absolute;inset:0;background:linear-gradient(#1a1d20,#0b0c0d)"></div>' +
      '<div style="position:absolute;left:150px;top:90px;width:980px;height:420px;border-radius:26px;background:linear-gradient(#22262a,#121416);box-shadow:inset 0 2px 0 rgba(255,255,255,.08),0 20px 50px rgba(0,0,0,.7)"></div>' +
      '<div style="position:absolute;left:200px;top:130px;width:880px;height:340px;border-radius:12px;background:' + (amber ? '#120a02' : '#061006') + ';box-shadow:inset 0 0 40px rgba(0,0,0,.9)"></div>' +
      '<svg width="1280" height="720" style="position:absolute;inset:0;filter:drop-shadow(0 0 10px ' + glow + ')">' + digits.map((c, i) => seg7(c, xs[i], 170, 150, 230, on, off)).join('') +
      '<circle cx="640" cy="240" r="14" fill="' + on + '" class="blink"/><circle cx="640" cy="330" r="14" fill="' + on + '" class="blink"/>' +
      '<text x="240" y="452" fill="' + on + '" font-family="Chakra Petch, sans-serif" font-size="28" font-weight="700">' + esc(d.dowShort + ' ' + d.day + '/' + (d.mon + 1)) + '</text>' +
      '<text x="1040" y="452" fill="' + on + '" font-family="Chakra Petch, sans-serif" font-size="28" font-weight="700" text-anchor="end">' + esc(d.temp) + '</text></svg>' +
      '<div style="position:absolute;left:0;right:0;top:560px;text-align:center;color:#9aa4ab;font-size:26px">' + esc((d.place ? d.place + ' · ' : '') + d.desc + (d.lunarShort ? ' · ' + d.lunarShort : '')) + '</div>'; };
  BG.lcd = '#0b0c0d';

  // ---- sky at the real time of day ----
  S.sky = (d) => { const now = d.H24 * 60 + (+d.M), rise = d.riseMin == null ? 390 : d.riseMin, set = d.setMin == null ? 1170 : d.setMin;
    const day = now >= rise && now <= set, t = day ? (now - rise) / (set - rise) : ((now - set + 1440) % 1440) / (1440 - (set - rise));
    const nearR = Math.abs(now - rise) < 50, nearS = Math.abs(now - set) < 50;
    const top = day ? (nearR || nearS ? '#3b5d9a' : '#3d8fe0') : '#050b1f', mid = day ? (nearR ? '#f2a65a' : nearS ? '#f08a5d' : '#8cc7f2') : '#0e1d3d', low = day ? (nearR || nearS ? '#ffd29a' : '#d9eefb') : '#1b2c4f';
    const x = 140 + t * 1000, y = 520 - Math.sin(t * Math.PI) * 400;
    const stars = day ? '' : Array.from({ length: 70 }, (_, i) => { const sx = (i * 977) % 1280, sy = (i * 431) % 470; return '<circle class="twk" style="animation-delay:' + ((i % 7) * 0.4) + 's" cx="' + sx + '" cy="' + sy + '" r="' + (i % 3 === 0 ? 1.8 : 1.1) + '" fill="#fff"/>'; }).join('');
    const body = day ? '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="46" fill="#FFE27A"/><circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="90" fill="#FFE27A" opacity=".18"/>'
      : '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="38" fill="#F3EBD2"/><circle cx="' + (x + 16).toFixed(0) + '" cy="' + (y - 8).toFixed(0) + '" r="34" fill="' + top + '"/>';
    return '<svg width="1280" height="720" style="position:absolute;inset:0"><defs><linearGradient id="tcsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + top + '"/><stop offset=".65" stop-color="' + mid + '"/><stop offset="1" stop-color="' + low + '"/></linearGradient></defs>' +
      '<rect width="1280" height="720" fill="url(#tcsk)"/>' + stars + '<path d="M140 520 Q640 -280 1140 520" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-dasharray="4 10"/>' + body +
      '<path d="M0 560 L120 520 L260 548 L420 500 L560 540 L720 506 L880 548 L1040 512 L1180 540 L1280 520 L1280 720 L0 720Z" fill="' + (day ? '#2f5a46' : '#0a1420') + '"/>' +
      '<path d="M0 610 L180 586 L340 612 L520 590 L700 614 L900 588 L1100 612 L1280 596 L1280 720 L0 720Z" fill="' + (day ? '#21402f' : '#060d16') + '"/></svg>' +
      '<div class="sh" style="position:absolute;left:0;right:0;top:170px;text-align:center;font-weight:200;font-size:230px;line-height:1;color:#fff;font-variant-numeric:tabular-nums">' + d.H + ':' + d.M + '</div>' +
      '<div class="sh" style="position:absolute;left:0;right:0;top:420px;text-align:center;font-size:30px;color:#fff">' + esc(d.date + (d.place ? ' · ' + d.place : '') + ' · ' + d.temp + ' ' + d.desc) + '</div>' +
      (d.sunL ? '<div class="sh" style="position:absolute;left:0;right:0;top:470px;text-align:center;font-size:22px;color:rgba(255,255,255,.85)">' + esc(d.sunL) + '</div>' : ''); };
  BG.sky = '#0e1d3d';

  // ---- Southern Vietnamese Tết ----
  const flower = (x, y, r) => { let p = ''; for (let k = 0; k < 5; k++) { const a = k * 72 * Math.PI / 180, cx = x + r * 0.9 * Math.cos(a), cy = y + r * 0.9 * Math.sin(a);
    p += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (r * 0.75).toFixed(1) + '" ry="' + (r * 0.55).toFixed(1) + '" transform="rotate(' + (k * 72) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')" fill="#FFD21F" stroke="#E8A400" stroke-width="1.5"/>'; }
    return p + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.38).toFixed(1) + '" fill="#E07B00"/>'; };
  const branch = (flip) => { const f = [[60, 70, 14], [140, 105, 17], [200, 170, 13], [260, 150, 16], [320, 215, 15], [300, 280, 12], [380, 300, 16], [180, 60, 12], [90, 150, 13], [400, 380, 14]];
    return '<g transform="' + (flip ? 'translate(1280 0) scale(-1 1)' : '') + '"><g class="sway"><path d="M-10 30 C120 100 250 140 330 230 S 420 360 410 420" stroke="#5a3418" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M120 110 C150 60 190 50 200 40 M230 150 C200 200 120 160 80 160 M330 230 C320 270 300 290 300 300" stroke="#5a3418" stroke-width="7" fill="none" stroke-linecap="round"/>' + f.map((a) => flower(a[0], a[1], a[2])).join('') + '</g></g>'; };
  const lion = () => { let fur = ''; for (let t = 0; t < 18; t++) fur += '<circle cx="' + (115 * Math.cos(t / 18 * 6.283)).toFixed(1) + '" cy="' + (-10 + 105 * Math.sin(t / 18 * 6.283)).toFixed(1) + '" r="22" fill="#FFF6E0"/>';
    return '<g transform="translate(1085 515) scale(.86)">' + fur + '<ellipse cx="0" cy="-10" rx="112" ry="100" fill="#F2B21B"/><path d="M-112 -10 Q0 -60 112 -10 Q100 -110 0 -112 Q-100 -110 -112 -10Z" fill="#D6202A"/>' +
      '<path d="M0 -150 L-14 -100 L14 -100Z" fill="#F2B21B" stroke="#8a5a00" stroke-width="3"/><circle cx="0" cy="-72" r="16" fill="#E8F6FF" stroke="#F4C542" stroke-width="5"/>' +
      '<path d="M-80 -40 Q-40 -64 -12 -40" stroke="#2a8a3a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M80 -40 Q40 -64 12 -40" stroke="#2a8a3a" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-44" cy="-14" rx="26" ry="22" fill="#fff" stroke="#222" stroke-width="4"/><ellipse cx="44" cy="-14" rx="26" ry="22" fill="#fff" stroke="#222" stroke-width="4"/><circle cx="-40" cy="-12" r="11" fill="#111"/><circle cx="48" cy="-12" r="11" fill="#111"/>' +
      '<ellipse cx="0" cy="18" rx="22" ry="15" fill="#D6202A" stroke="#222" stroke-width="3"/><path d="M-70 40 Q0 20 70 40 Q60 95 0 98 Q-60 95 -70 40Z" fill="#8a0d12" stroke="#222" stroke-width="4"/><path d="M-62 44 Q0 30 62 44 L55 54 Q0 42 -55 54Z" fill="#fff"/>' +
      '<path d="M-60 95 Q-40 140 -20 105 Q0 150 20 105 Q40 140 60 95" fill="#FFF6E0"/></g>'; };
  S.tet = (d) => { const en = EN(d), T = d.tet || {};
    const msg = T.days > 0 ? (en ? T.days + ' days to Tết ' + (T.year || '') : 'Còn ' + T.days + ' ngày nữa Tết ' + (T.year || '')) : T.days === 0 ? (en ? 'Happy Lunar New Year!' : 'Chúc Mừng Năm Mới!') : T.days != null ? (en ? 'Tết ' + (T.year || '') + ' · day ' + (1 - T.days) : 'Tết ' + (T.year || '') + ' · Mùng ' + (1 - T.days)) : (en ? 'Lunar New Year' : 'Tết Nguyên Đán');
    return '<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#D6202A,#7D0A10 75%)"></div>' +
      '<svg width="1280" height="720" style="position:absolute;inset:0;opacity:.13"><defs><pattern id="tcpt" width="80" height="80" patternUnits="userSpaceOnUse"><circle cx="40" cy="40" r="22" fill="none" stroke="#FFD76A" stroke-width="3"/><path d="M40 18v44M18 40h44" stroke="#FFD76A" stroke-width="3"/></pattern></defs><rect width="1280" height="720" fill="url(#tcpt)"/></svg>' +
      '<svg width="1280" height="720" style="position:absolute;inset:0">' + branch(0) + branch(1) + lion() + '</svg>' +
      '<div style="position:absolute;left:460px;top:84px;width:360px;height:470px;border-radius:18px;background:linear-gradient(#E3262F,#B3121A);border:4px solid #F4C542;box-shadow:0 18px 40px rgba(0,0,0,.45);text-align:center;color:#FFE08A">' +
      '<div style="width:110px;height:110px;margin:24px auto 0;border-radius:55px;border:4px solid #F4C542;font:700 64px/110px \'Noto Serif CJK SC\',serif;color:#FFD54A">福</div>' +
      '<div style="font:700 136px/1 \'Barlow Semi Condensed\',sans-serif;margin-top:18px;color:#FFE9A8;text-shadow:0 3px 0 #8a0d12">' + d.H + ':' + d.M + '</div>' +
      '<div style="font-size:24px;margin-top:8px">' + esc(d.date) + '</div><div style="font-size:21px;margin-top:4px;opacity:.9">' + esc(d.lunarShort || '') + '</div>' +
      '<div style="margin:14px 26px 0;padding:8px 6px;border-radius:12px;background:rgba(0,0,0,.2);font-size:21px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(msg) + '</div></div>' +
      '<div class="sh" style="position:absolute;left:40px;top:600px;color:#FFE6A8;font-size:22px">' + esc((d.place ? d.place + ' · ' : '') + d.temp) + '</div>'; };
  BG.tet = '#7D0A10';

  // ---- dot-painting style, earth colours (general inspiration, no artwork copied) ----
  let aboDots = '';
  const rnd = (s) => { const x = Math.sin(s) * 10000; return x - Math.floor(x); };
  const ring = (cx, cy, n, col) => { let o = ''; for (let r = 1; r <= n; r++) { const k = Math.round(2 * Math.PI * r * 14 / 12); for (let i = 0; i < k; i++) { const a = i / k * 2 * Math.PI; o += '<circle cx="' + (cx + r * 14 * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * 14 * Math.sin(a)).toFixed(1) + '" r="4.3" fill="' + col[r % col.length] + '"/>'; } } return o; };
  S.abo = (d) => { if (!aboDots) { for (let y = 10; y < 720; y += 16) for (let x = 10; x < 1280; x += 16) if (rnd(x * 7 + y) > 0.55) aboDots += '<circle cx="' + x + '" cy="' + y + '" r="3.4" fill="' + (rnd(x + y * 3) > 0.5 ? '#E9C79A' : '#C1622B') + '" opacity=".55"/>';
      const c = [['#F4E7D1', '#C1622B', '#2B1810'], ['#E3A23B', '#F4E7D1', '#7A2E14'], ['#F4E7D1', '#8A3A1A', '#E3A23B']];
      aboDots += ring(170, 160, 7, c[0]) + ring(1110, 160, 6, c[1]) + ring(170, 540, 6, c[2]) + ring(1110, 540, 7, c[0]) +
        '<path d="M260 200 C420 290 480 320 560 335 M1020 200 C860 290 800 320 720 335 M260 500 C420 420 480 390 560 375 M1020 500 C860 420 800 390 720 375" stroke="#F4E7D1" stroke-width="7" stroke-dasharray="2 12" stroke-linecap="round" fill="none"/>' +
        ring(640, 350, 13, ['#E3A23B', '#F4E7D1', '#C1622B', '#2B1810']) + '<circle cx="640" cy="350" r="135" fill="#2B1810"/>'; }
    return '<div style="position:absolute;inset:0;background:#5B2A14"></div><svg width="1280" height="720" style="position:absolute;inset:0">' + aboDots + '</svg>' +
      '<div style="position:absolute;left:0;right:0;top:282px;text-align:center;font:700 116px/1 \'Barlow Semi Condensed\',sans-serif;color:#F4E7D1">' + d.H + ':' + d.M + '</div>' +
      '<div style="position:absolute;left:0;right:0;top:402px;text-align:center;color:#E3A23B;font-size:24px">' + esc(d.dowShort + ' ' + d.day + '/' + (d.mon + 1) + ' · ' + d.temp) + '</div>' +
      (d.place ? '<div style="position:absolute;left:0;right:0;top:616px;text-align:center;color:#F4E7D1;font-size:22px;opacity:.85">' + esc(d.place) + '</div>' : ''); };
  BG.abo = '#5B2A14';

  // ---- Australian flag (public flag, drawn to its proportions 1:2) ----
  const star = (cx, cy, R, r, n, rot) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = (rot || -90) * Math.PI / 180 + i * Math.PI / n, rr = i % 2 ? r : R; p += (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1) + ' '; } return '<polygon points="' + p + '" fill="#fff"/>'; };
  S.flag = (d) => { const W = 1280, H = 640, y0 = 0, u = W / 2, v = H / 2;
    const union = '<g><rect x="0" y="' + y0 + '" width="' + u + '" height="' + v + '" fill="#012169"/>' +
      '<path d="M0 ' + y0 + ' L' + u + ' ' + (y0 + v) + ' M' + u + ' ' + y0 + ' L0 ' + (y0 + v) + '" stroke="#fff" stroke-width="64"/>' +
      '<clipPath id="tcuj"><rect x="0" y="' + y0 + '" width="' + u + '" height="' + v + '"/></clipPath><g clip-path="url(#tcuj)"><path d="M0 ' + y0 + ' L' + u + ' ' + (y0 + v) + ' M' + u + ' ' + y0 + ' L0 ' + (y0 + v) + '" stroke="#C8102E" stroke-width="21"/></g>' +
      '<path d="M' + (u / 2) + ' ' + y0 + ' V' + (y0 + v) + ' M0 ' + (y0 + v / 2) + ' H' + u + '" stroke="#fff" stroke-width="107"/><path d="M' + (u / 2) + ' ' + y0 + ' V' + (y0 + v) + ' M0 ' + (y0 + v / 2) + ' H' + u + '" stroke="#C8102E" stroke-width="64"/></g>';
    const fed = star(u / 2, y0 + v * 1.5, 77, 34, 7);
    const sc = [[0.75 * W, y0 + H * 0.833, 34], [0.625 * W, y0 + H * 0.4375, 34], [0.75 * W, y0 + H * 0.1667, 34], [0.875 * W, y0 + H * 0.375, 34]].map((s) => star(s[0], s[1], s[2], s[2] * 0.4, 7)).join('') + star(0.8125 * W, y0 + H * 0.5625, 19, 9, 5);
    return '<div style="position:absolute;inset:0;background:#012169"></div><svg width="1280" height="720" style="position:absolute;inset:0"><rect width="1280" height="720" fill="#012169"/>' + union + fed + sc + '</svg>' +
      '<div style="position:absolute;left:500px;top:360px;width:400px;height:190px;border-radius:22px;background:rgba(1,20,70,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:2px solid rgba(255,255,255,.35)"></div>' +
      '<div class="sh" style="position:absolute;left:500px;top:385px;width:400px;text-align:center;font:700 130px/1 \'Barlow Semi Condensed\',sans-serif;color:#fff;letter-spacing:2px">' + d.H + ':' + d.M + '</div>' +
      '<div class="sh" style="position:absolute;left:60px;top:600px;color:#fff;font-size:26px;font-weight:700;white-space:nowrap">' + esc(d.date + (d.place ? ' · ' + d.place : '') + ' · ' + d.temp + ' ' + d.desc) + '</div>'; };
  BG.flag = '#012169';

  // ---- green-and-gold football shirt (colours only — no team crest, maker logo or team name) ----
  const jersey = (women) => (d) => { const en = EN(d);
    const body = women ? 'M500 135 L565 112 L640 190 L715 112 L780 135 L860 195 L828 262 L782 245 Q772 330 755 400 Q770 480 790 560 L490 560 Q510 480 525 400 Q508 330 498 245 L452 262 L420 195 Z'
      : 'M480 130 L560 105 Q640 150 720 105 L800 130 L900 210 L850 300 L800 270 L810 560 L470 560 L480 270 L430 300 L380 210 Z';
    const grass = Array.from({ length: 10 }, (_, i) => '<rect x="0" y="' + (430 + i * 30) + '" width="1280" height="15" fill="#1f7a37" opacity="' + (i % 2 ? 0.35 : 0) + '"/>').join('');
    const lights = [120, 1160].map((x) => '<g><rect x="' + (x - 6) + '" y="70" width="12" height="260" fill="#20262c"/><rect x="' + (x - 60) + '" y="40" width="120" height="44" rx="6" fill="#2a3138"/>' + [0, 1, 2, 3].map((k) => '<circle cx="' + (x - 42 + k * 28) + '" cy="62" r="11" fill="#FFF8D8"/>').join('') + '</g>').join('');
    return '<div style="position:absolute;inset:0;background:linear-gradient(#071226 0%,#0d2440 45%,#1d6a33 46%,#15532a 100%)"></div>' +
      '<svg width="1280" height="720" style="position:absolute;inset:0">' + grass + lights +
      '<path d="' + body + '" fill="#FFCD00" stroke="#00843D" stroke-width="10" stroke-linejoin="round"/>' +
      (women ? '<path d="M565 112 L640 190 L715 112 L700 108 L640 168 L580 108Z" fill="#00843D"/>' : '<path d="M560 108 Q640 150 720 108 Q700 160 640 168 Q580 160 560 108Z" fill="#00843D"/>') +
      '<path d="' + (women ? 'M420 195 L452 262 M860 195 L828 262' : 'M380 210 L430 300 M900 210 L850 300') + '" stroke="#00843D" stroke-width="16" stroke-linecap="round"/>' +
      '<text x="640" y="' + (women ? 250 : 232) + '" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="700" font-size="' + (women ? 34 : 40) + '" letter-spacing="6" fill="#00843D">AUSTRALIA</text>' +
      '<text x="640" y="430" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="700" font-size="' + (women ? 160 : 190) + '" fill="#00843D" stroke="#fff" stroke-width="4" paint-order="stroke">' + d.H + ':' + d.M + '</text></svg>' +
      '<div class="sh" style="position:absolute;left:0;right:0;top:580px;text-align:center;color:#fff;font-size:26px">' + esc(d.date + (d.place ? ' · ' + d.place : '') + ' · ' + d.temp + ' ' + d.desc) + '</div>'; };
  S.jerseym = jersey(false); S.jerseyw = jersey(true);
  BG.jerseym = BG.jerseyw = '#0d2440';
})();
