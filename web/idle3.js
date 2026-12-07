/* Tom's Car 0.9.19 (#207) — idle screen in 3D. Both looks stand on the live sky (sky.js: time of day + weather of where
   the car is: sun, rain, drizzle, wind, fog, storm, stars and the real moon at night).
   m3d (Modern): big raised digits with depth, the real moon as a ball, weather on raised glass; the block drifts slowly.
   r3d (Retro):  glossy analog clock (metal rim, glass dome, red second hand), embossed date, glossy tiles on a mirror shelf.
   Bottom 56 px stay free for the Catholic calendar line. */
(function () {
  const S = window.__TCIdleS, esc = window.__TCIdleEsc, ic = window.__TCIdleIc;
  if (!S) return;
  const CSS = `
#tcidle .m3w{position:absolute;left:70px;top:70px;animation:m3drift 16s ease-in-out infinite}
@keyframes m3drift{50%{transform:translate(10px,6px)}}
#tcidle .m3t{font-family:Overpass,sans-serif;font-weight:300;font-size:210px;line-height:.9;letter-spacing:4px;color:#f4f8fb;text-shadow:0 1px 0 #c9d4de,0 2px 0 #b6c3cf,0 3px 0 #a2b0be,0 4px 0 #8c9aa8,0 5px 0 #7a8896,0 6px 0 #6f7d8b,0 16px 22px rgba(0,0,0,.55),0 0 40px rgba(120,170,255,.22)}
#tcidle .m3d{font-size:30px;margin-top:22px;color:#e6eef4;text-shadow:0 2px 4px rgba(0,0,0,.55)}
#tcidle .m3c{display:flex;gap:16px;margin-top:30px}
#tcidle .m3g{display:flex;align-items:center;gap:14px;padding:16px 22px;border-radius:20px;background:linear-gradient(180deg,rgba(110,140,170,.34),rgba(16,26,42,.55));border:1px solid rgba(255,255,255,.14);box-shadow:0 16px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.4),inset 0 -3px 8px rgba(0,0,0,.4);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
#tcidle .m3g b{font-size:44px;font-weight:300}
#tcidle .m3g small{display:block;font-size:17px;color:#c3d1dc;line-height:1.35}
#tcidle .m3m{position:absolute;right:90px;top:70px;text-align:center}
#tcidle .m3m img{width:250px;height:250px;filter:drop-shadow(0 0 30px rgba(220,230,255,.25))}
#tcidle .m3m div{font-size:20px;color:#e6eef4;text-shadow:0 2px 4px rgba(0,0,0,.6);margin-top:4px}
#tcidle .r3w{position:absolute;left:70px;top:46px;display:flex;align-items:center;gap:48px}
#tcidle .r3k{position:relative;width:400px;height:400px;filter:drop-shadow(0 14px 20px rgba(0,0,0,.55))}
#tcidle .r3k .hd{position:absolute;left:50%;top:50%;transform-origin:50% 100%;border-radius:6px}
#tcidle .r3k .sec{animation:r3s 60s linear infinite}
@keyframes r3s{to{transform:rotate(360deg)}}
#tcidle .r3day{font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:76px;font-weight:600;color:#eef2f5;text-shadow:0 -2px 0 rgba(0,0,0,.75),0 2px 0 rgba(255,255,255,.25)}
#tcidle .r3date{font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:32px;color:#dde3e8;text-shadow:0 -1px 0 rgba(0,0,0,.75),0 1px 0 rgba(255,255,255,.2);margin-top:6px}
#tcidle .r3sub{font-size:20px;color:#c8d0d6;margin-top:10px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
#tcidle .r3s{position:absolute;left:70px;right:70px;bottom:74px}
#tcidle .r3row{display:flex;gap:22px;justify-content:flex-end;position:relative;z-index:2;-webkit-box-reflect:below 10px linear-gradient(transparent 55%,rgba(255,255,255,.3))}
#tcidle .r3tile{display:flex;align-items:center;gap:14px;padding:14px 22px;border-radius:16px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;background:linear-gradient(180deg,rgba(104,140,176,.96),rgba(58,92,126,.96) 50%,rgba(40,70,102,.97) 51%,rgba(62,96,130,.96));border:1px solid rgba(20,40,62,.7);box-shadow:0 5px 10px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.38)}
#tcidle .r3tile b{font-size:36px;font-weight:500}
#tcidle .r3tile small{display:block;font-size:16px;color:#b9c4cc}
#tcidle .r3shelf{position:absolute;left:0;right:0;bottom:-18px;height:30px;background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(200,212,224,.12));transform:perspective(420px) rotateX(58deg);border:1px solid rgba(255,255,255,.5);border-radius:4px;box-shadow:0 8px 14px rgba(0,0,0,.45)}
`;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const EN = (d) => d.lang === 'en';
  S.m3d = (d) => {
    const moon = d.night && d.moonImg ? '<div class="m3m"><img src="' + d.moonImg + '" alt=""><div>' + esc(d.moonName || '') + '</div></div>' : '';
    return '<div class="m3w"><div class="m3t">' + esc(d.H) + ':' + esc(d.M) + '</div><div class="m3d">' + esc(d.date) + (d.lunarShort ? ' · ' + esc(d.lunarShort) : '') + '</div>' +
      '<div class="m3c"><div class="m3g">' + ic(d.code, 54) + '<b>' + esc(d.temp) + '</b><span><small>' + esc(d.desc) + '</small><small>' + esc(d.hilo) + (d.place ? ' · ' + esc(d.place) : '') + '</small></span></div>' +
      (d.appt ? '<div class="m3g"><span><small>' + (EN(d) ? 'Appointment' : 'Lịch hẹn') + '</small><small style="color:#fff;font-size:19px">' + esc(d.appt) + '</small></span></div>' : '') + '</div></div>' + moon;
  };
  S.r3d = (d) => {
    const H = +d.H24 % 12, M = +d.M, s = +d.sec || 0;
    let tk = ''; for (let i = 0; i < 60; i++) { const big = i % 5 === 0; tk += '<line y1="-150" y2="' + (big ? -132 : -142) + '" stroke="' + (big ? '#2b3238' : '#8a939b') + '" stroke-width="' + (big ? 5 : 2) + '" transform="rotate(' + i * 6 + ')"/>'; }
    for (let n = 1; n <= 12; n++) { const a = n * 30 * Math.PI / 180; tk += '<text x="' + (Math.sin(a) * 110).toFixed(1) + '" y="' + (-Math.cos(a) * 110 + 11).toFixed(1) + '" text-anchor="middle" font-size="30" font-family="Helvetica,Arial" fill="#2b3238">' + n + '</text>'; }
    const hA = (H + M / 60) * 30, mA = (M + s / 60) * 6;
    const clock = '<div class="r3k"><svg width="400" height="400" viewBox="-200 -200 400 400"><defs><linearGradient id="r3rim" x1="0" y1="-1" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#aeb6be"/><stop offset=".5" stop-color="#7c858e"/><stop offset="1" stop-color="#d9dee3"/></linearGradient><radialGradient id="r3face" cx="0" cy="-50" r="210" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d4d8dd"/></radialGradient><linearGradient id="r3gls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<circle r="190" fill="url(#r3rim)"/><circle r="170" fill="url(#r3face)" stroke="#6d757d" stroke-width="2"/>' + tk +
      '<g style="filter:drop-shadow(3px 6px 4px rgba(0,0,0,.4))"><line y1="18" y2="-88" stroke="#1d2328" stroke-width="13" stroke-linecap="round" transform="rotate(' + hA.toFixed(1) + ')"/><line y1="22" y2="-132" stroke="#1d2328" stroke-width="8" stroke-linecap="round" transform="rotate(' + mA.toFixed(1) + ')"/>' +
      '<g class="sec" style="animation-delay:-' + s + 's"><line y1="34" y2="-146" stroke="#d6342a" stroke-width="3.5" stroke-linecap="round"/></g></g><circle r="11" fill="#d6342a" stroke="#7a1a14" stroke-width="2"/>' +
      '<path d="M-168 -18 A170 170 0 0 1 168 -18 Q0 -78 -168 -18Z" fill="url(#r3gls)"/></svg></div>';
    const moonT = d.night && d.moonSm ? '<div class="r3tile"><img src="' + d.moonSm + '" alt="" style="width:58px;height:58px"><span><b style="font-size:24px">' + esc(d.lunarShort || '') + '</b><small>' + esc(d.moonName || '') + '</small></span></div>' : '';
    return '<div class="r3w">' + clock + '<div><div class="r3day">' + esc(d.dowFull || '') + '</div><div class="r3date">' + esc(d.dm) + ' · ' + esc(d.monYear || '') + '</div>' + (d.sub ? '<div class="r3sub">' + esc(d.sub) + '</div>' : '') + '</div></div>' +
      '<div class="r3s"><div class="r3shelf"></div><div class="r3row"><div class="r3tile">' + ic(d.code, 50) + '<span><b>' + esc(d.temp) + '</b><small>' + esc(d.desc) + (d.place ? ' · ' + esc(d.place) : '') + '</small></span></div>' + moonT +
      (d.appt ? '<div class="r3tile"><span><small>' + (EN(d) ? 'Appointment' : 'Lịch hẹn') + '</small><b style="font-size:22px">' + esc(d.appt) + '</b></span></div>' : '') + '</div></div>';
  };
  if (window.TCIdle && window.TCIdle.styles) window.TCIdle.styles.push('m3d', 'r3d');
})();
