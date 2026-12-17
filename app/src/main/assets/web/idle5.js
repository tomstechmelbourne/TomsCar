(function() {
  const S = window.__TCIdleS, esc = window.__TCIdleEsc || ((x) => String(x == null ? "" : x));
  if (!S || !window.TCIdle) return;
  const BG = window.__TCIdleBG || {};
  const PH_RANGE_EXT = "U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";
  const PH_RANGE_VI = "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB";
  const CSS = "\n@font-face{font-family:TCPH;src:url(fonts/patrick-hand-latin-400-normal.woff2)}\n@font-face{font-family:TCPH;src:url(fonts/patrick-hand-latin-ext-400-normal.woff2);unicode-range:".concat(PH_RANGE_EXT, "}\n@font-face{font-family:TCPH;src:url(fonts/patrick-hand-vietnamese-400-normal.woff2);unicode-range:").concat(PH_RANGE_VI, "}\n#tcidle .i5cv{position:absolute;left:0;top:0;width:1280px;height:720px}\n#tcidle .i5{position:absolute;font-family:Nunito,Overpass,sans-serif;color:#fff}\n#tcidle .i5n{font-family:'Chakra Petch',sans-serif;font-weight:700}\n#tcidle .i5g{background:linear-gradient(150deg,rgba(255,255,255,.30),rgba(255,255,255,.10));border:1px solid rgba(255,255,255,.5);box-shadow:0 26px 50px rgba(0,0,0,.30),inset 0 1px 0 rgba(255,255,255,.7);border-radius:34px}\n#tcidle.i5night .i5g,#tcidle .i5night .i5g{background:linear-gradient(150deg,rgba(255,255,255,.15),rgba(255,255,255,.04));border-color:rgba(255,255,255,.26)}\n#tcidle .i5ext{text-shadow:2px 2px 0 var(--e1),4px 4px 0 var(--e1),6px 6px 0 var(--e2),8px 8px 0 var(--e2),10px 10px 0 var(--e3),13px 13px 0 var(--e3),20px 28px 36px rgba(0,0,0,.35)}\n#tcidle .i5sun{position:absolute;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFFBD2 0,#FFE066 22%,#FFC21A 50%,#F2930A 82%,#D9760A 100%);box-shadow:0 0 90px 24px rgba(255,200,60,.45),inset -22px -30px 46px rgba(170,80,0,.35)}\n#tcidle .i5moon{position:absolute;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFFDF2 0,#ECE7CF 40%,#C9C2A2 80%,#A9A283 100%);box-shadow:0 0 80px 18px rgba(230,230,200,.25),inset -22px -26px 44px rgba(80,70,40,.35)}\n#tcidle .i5cl{position:absolute;filter:drop-shadow(0 30px 22px rgba(0,30,60,.28))}\n#tcidle .i5cl span{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 28%,#fff 0,#F4F8FB 45%,#C9D6E2 100%)}\n#tcidle .i5cl.dk span{background:radial-gradient(circle at 40% 28%,#9FB0C6 0,#7D8FA8 50%,#566780 100%)}\n#tcidle .i5drop{position:absolute;width:12px;height:22px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:linear-gradient(#BFE6FF,#3D9BE8);animation:i5fall 1.1s linear infinite}\n@keyframes i5fall{0%{transform:translateY(-10px);opacity:0}20%{opacity:1}100%{transform:translateY(60px);opacity:0}}\n#tcidle .i5bob{animation:i5bob 7s ease-in-out infinite}\n@keyframes i5bob{50%{transform:translateY(-10px)}}\n#tcidle .i5drift{animation:i5drift 26s linear infinite}\n@keyframes i5drift{0%{transform:translateX(-30px)}50%{transform:translateX(30px)}100%{transform:translateX(-30px)}}\n#tcidle .i5float{animation:i5float 40s ease-in-out infinite}\n@keyframes i5float{0%,100%{transform:rotateX(9deg) rotateY(-13deg)}50%{transform:rotateX(6deg) rotateY(-7deg) translateY(-8px)}}\nbody.fx-lite #tcidle .i5bob,body.fx-lite #tcidle .i5drift,body.fx-lite #tcidle .i5float,body.fx-moving #tcidle .i5float{animation:none}\n/* #384 S\u1ED5 Tay */\n#tcidle .nb5{position:absolute;inset:0;font-family:TCPH,Nunito,sans-serif;overflow:hidden}\n#tcidle .nb5 .pp{position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 47px,var(--line) 47px 49px),var(--paper)}\n#tcidle .nb5 .mg{position:absolute;top:0;bottom:0;left:122px;width:3px;background:var(--marg)}\n#tcidle .nb5 .ho{position:absolute;left:40px;top:54px;bottom:54px;display:flex;flex-direction:column;justify-content:space-around}\n#tcidle .nb5 .ho i{width:30px;height:30px;border-radius:15px;background:var(--hole);box-shadow:inset 0 3px 4px rgba(0,0,0,.35)}\n#tcidle .nb5 .ink{color:var(--ink)}\n#tcidle .nb5 .hl{background:linear-gradient(180deg,transparent 18%,var(--hl) 18%,var(--hl) 82%,transparent 82%);padding:0 8px}\n#tcidle .nb5 .tm{position:absolute;left:200px;top:120px;font-size:274px;line-height:1;letter-spacing:5px;color:var(--ink);text-shadow:3px 3px 0 var(--ink2);white-space:nowrap}\n#tcidle .nb5 .tm small{font-size:112px;letter-spacing:0}\n#tcidle .nb5 .dt{position:absolute;left:200px;top:40px;font-size:52px;white-space:nowrap}\n#tcidle .nb5 .mo{position:absolute;right:70px;top:36px;width:92px;height:92px}\n#tcidle .nb5 .rw{position:absolute;font-size:44px;display:flex;align-items:center;gap:14px;white-space:nowrap}\n#tcidle .nb5 svg.hd{width:56px;height:56px;fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}\n#tcidle .nb5 .nbx{position:absolute;right:54px;top:408px;width:360px;padding:12px 22px;border:3.4px solid var(--ink);border-radius:18px 28px 16px 24px;transform:rotate(-1.5deg)}\n#tcidle .nb5 .nbx .rw{position:static;font-size:34px;overflow:hidden;text-overflow:ellipsis;max-width:316px}\n#tcidle .nb5 .tk{position:absolute;left:200px;top:420px;font-size:44px;white-space:nowrap;max-width:640px;overflow:hidden;text-overflow:ellipsis}\n#tcidle .nb5 .nt{position:absolute;left:200px;top:610px;font-size:38px;white-space:nowrap}\n#tcidle .nb5.day{--paper:#FBFAF4;--line:rgba(80,140,200,.28);--marg:rgba(220,70,70,.55);--hole:#D9DDE2;--ink:#1F3FA8;--ink2:rgba(31,63,168,.25);--hl:rgba(120,230,150,.55)}\n#tcidle .nb5.nite{--paper:#2A2822;--line:rgba(150,180,220,.16);--marg:rgba(230,110,110,.45);--hole:#141310;--ink:#9EC3FF;--ink2:rgba(0,0,0,.4);--hl:rgba(80,190,120,.38)}\n/* #387 clocks */\n#tcidle .d2f{position:absolute;border-radius:50%}\n#tcidle .d2f i{position:absolute;left:50%;top:14px;border-radius:3px}\n#tcidle .d2h{position:absolute;transform-origin:50% 100%;border-radius:8px}\n#tcidle .cub{position:absolute;width:200px;height:200px;transform-style:preserve-3d}\n#tcidle .cub>div{position:absolute;width:200px;height:200px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:'Chakra Petch',sans-serif;font-weight:700;font-size:156px;backface-visibility:hidden}\n#tcidle .cub.roll{animation:i5roll 1s cubic-bezier(.5,0,.3,1) forwards}\n@keyframes i5roll{from{transform:rotateX(-16deg) rotateY(-26deg)}to{transform:rotateX(-106deg) rotateY(-26deg)}}\n/* hologram scanlines */\n#tcidle .holo{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(120,240,255,.05) 0 2px,transparent 2px 5px)}\n");
  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);
  const EN = (d) => d.lang === "en";
  const P2 = (n) => String(n).padStart(2, "0");
  const LAND = "data:image/png;base64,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";
  const MW = 1024, MH = 512;
  let mask = null, lights = null;
  const CITIES = [
    [144.96, -37.81, 9],
    [151.21, -33.87, 9],
    [153.03, -27.47, 6],
    [138.6, -34.93, 6],
    [115.86, -31.95, 6],
    [147.33, -42.88, 3],
    [149.13, -35.28, 3],
    [130.84, -12.46, 2],
    [145.77, -16.92, 2],
    [174.76, -36.85, 5],
    [174.78, -41.29, 3],
    [172.64, -43.53, 3],
    [106.7, 10.78, 8],
    [105.85, 21.03, 7],
    [108.22, 16.05, 4],
    [100.5, 13.75, 8],
    [103.82, 1.35, 6],
    [101.69, 3.14, 6],
    [106.85, -6.21, 9],
    [112.75, -7.25, 5],
    [120.98, 14.6, 8],
    [116.4, 39.9, 9],
    [121.47, 31.23, 10],
    [113.26, 23.13, 9],
    [114.17, 22.32, 7],
    [104.07, 30.67, 7],
    [108.94, 34.34, 6],
    [126.98, 37.57, 9],
    [135.5, 34.69, 8],
    [139.69, 35.69, 10],
    [141.35, 43.06, 4],
    [77.21, 28.61, 9],
    [72.88, 19.08, 9],
    [88.36, 22.57, 7],
    [80.27, 13.08, 7],
    [77.59, 12.97, 7],
    [67.01, 24.86, 7],
    [74.35, 31.55, 6],
    [90.41, 23.81, 8],
    [51.39, 35.69, 7],
    [55.27, 25.2, 6],
    [46.68, 24.71, 5],
    [44.36, 33.31, 5],
    [31.24, 30.04, 8],
    [29, 41.01, 8],
    [37.62, 55.75, 9],
    [30.32, 59.94, 6],
    [2.35, 48.86, 9],
    [-0.13, 51.51, 9],
    [13.4, 52.52, 7],
    [12.5, 41.9, 6],
    [-3.7, 40.42, 7],
    [2.17, 41.39, 5],
    [4.9, 52.37, 5],
    [16.37, 48.21, 5],
    [21.01, 52.23, 5],
    [9.19, 45.46, 6],
    [23.73, 37.98, 4],
    [3.38, 6.52, 8],
    [36.82, -1.29, 5],
    [28.05, -26.2, 7],
    [18.42, -33.92, 5],
    [-7.59, 33.57, 5],
    [15.32, -4.32, 6],
    [38.75, 9.03, 5],
    [-74, 40.71, 10],
    [-118.24, 34.05, 9],
    [-87.63, 41.88, 8],
    [-95.37, 29.76, 7],
    [-77.04, 38.91, 7],
    [-122.42, 37.77, 7],
    [-122.33, 47.61, 6],
    [-80.19, 25.76, 6],
    [-84.39, 33.75, 6],
    [-79.38, 43.65, 7],
    [-73.57, 45.5, 6],
    [-123.12, 49.28, 5],
    [-99.13, 19.43, 9],
    [-103.35, 20.67, 6],
    [-112.07, 33.45, 6],
    [-104.99, 39.74, 5],
    [-46.63, -23.55, 10],
    [-43.17, -22.91, 8],
    [-58.38, -34.6, 8],
    [-70.67, -33.45, 7],
    [-77.04, -12.05, 7],
    [-74.07, 4.71, 7],
    [-66.9, 10.48, 6],
    [-47.88, -15.79, 5],
    [-38.5, -12.97, 5]
  ];
  const img = new Image();
  img.onload = () => {
    try {
      const c = document.createElement("canvas");
      c.width = MW;
      c.height = MH;
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0);
      const dd = g.getImageData(0, 0, MW, MH).data;
      mask = new Uint8Array(MW * MH);
      for (let i = 0; i < MW * MH; i++) mask[i] = dd[i * 4] > 127 ? 1 : 0;
      lights = new Float32Array(MW * MH);
      CITIES.forEach(([lo, la, s]) => {
        const cx = (lo + 180) / 360 * MW, cy = (90 - la) / 180 * MH, r = 2 + s * 0.9;
        for (let y = Math.floor(cy - r * 2); y <= cy + r * 2; y++) for (let x = Math.floor(cx - r * 2); x <= cx + r * 2; x++) {
          const xx = (x + MW) % MW;
          if (y < 0 || y >= MH) continue;
          const k = Math.exp(-((x - cx) * (x - cx) + (y - cy) * (y - cy)) / (r * r * 0.6)) * (0.35 + s / 12);
          lights[y * MW + xx] = Math.min(1, lights[y * MW + xx] + k);
        }
      });
      for (let i = 0; i < MW * MH; i++) if (mask[i]) lights[i] = Math.min(1, lights[i] + 0.035);
    } catch (e) {
    }
  };
  img.src = LAND;
  const TW = 2048, TH = 1024;
  let texDay = null, texNight = null, texCloud = null;
  const loadTex = (src, cb) => {
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = TW;
        c.height = TH;
        const g = c.getContext("2d");
        g.drawImage(im, 0, 0, TW, TH);
        cb(g.getImageData(0, 0, TW, TH).data);
      } catch (e) {
      }
    };
    im.src = src;
  };
  loadTex("earth-day.jpg", (d) => {
    texDay = d;
  });
  loadTex("earth-night.jpg", (d) => {
    const n = new Uint8Array(TW * TH);
    for (let i = 0; i < TW * TH; i++) n[i] = Math.max(d[i * 4], d[i * 4 + 1]);
    texNight = n;
  });
  loadTex("earth-clouds.jpg", (d) => {
    const n = new Uint8Array(TW * TH);
    for (let i = 0; i < TW * TH; i++) n[i] = d[i * 4];
    texCloud = n;
  });
  let cloudShift = 0;
  const RAD = Math.PI / 180;
  const sunLL = (ms) => {
    const d = new Date(ms), N = Math.floor((ms - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5);
    const dec = -23.44 * Math.cos(2 * Math.PI * (N + 10) / 365);
    const h = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
    let lon = -15 * (h - 12);
    if (lon < -180) lon += 360;
    return [lon, dec];
  };
  function Globe(R, lat0, tilt) {
    this.R = R;
    const N = 2 * R;
    this.cv = document.createElement("canvas");
    this.cv.width = this.cv.height = N;
    this.g = this.cv.getContext("2d");
    this.id = this.g.createImageData(N, N);
    const n = N * N;
    this.ok = new Uint8Array(n);
    this.cl = new Float32Array(n);
    this.sl = new Float32Array(n);
    this.cd = new Float32Array(n);
    this.sd = new Float32Array(n);
    this.z = new Float32Array(n);
    this.lat = new Float32Array(n);
    this.dl = new Float32Array(n);
    const s0 = Math.sin(lat0 * RAD), c0 = Math.cos(lat0 * RAD), ct = Math.cos((tilt || 0) * RAD), stt = Math.sin((tilt || 0) * RAD);
    for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
      const i = py * N + px;
      let x = (px + 0.5 - R) / R, y = (R - py - 0.5) / R;
      const r2 = x * x + y * y;
      if (r2 >= 1) continue;
      const xr = x * ct - y * stt, yr = x * stt + y * ct;
      x = xr;
      y = yr;
      const z = Math.sqrt(1 - r2);
      const la = Math.asin(Math.max(-1, Math.min(1, z * s0 + y * c0))), dl = Math.atan2(x, z * c0 - y * s0);
      this.ok[i] = 1;
      this.z[i] = z;
      this.lat[i] = la / RAD;
      this.cl[i] = Math.cos(la);
      this.sl[i] = Math.sin(la);
      this.dl[i] = dl / RAD;
      this.cd[i] = Math.cos(dl);
      this.sd[i] = Math.sin(dl);
    }
    this.lat0 = lat0;
    this.tilt = tilt || 0;
    this.hq = R >= 240;
    this.at = 0;
  }
  Globe.prototype.cached = function(lon0, sun, style, ms) {
    const now = performance.now();
    if (this.at && now - this.at < ms) return this.cv;
    const c = this.render(lon0, sun, style);
    if (c) this.at = now;
    return c;
  };
  const bigR = () => document.body.classList.contains("fx-lite") || (navigator.hardwareConcurrency || 8) <= 4 ? 240 : Math.round(320 * Math.min(1.75, hiK() || 1));
  Globe.prototype.render = function(lon0, sun, style) {
    if (!mask) return null;
    const N = 2 * this.R, D2 = this.id.data, cl0 = Math.cos(lon0 * RAD), sl0 = Math.sin(lon0 * RAD);
    const sx = Math.cos(sun[1] * RAD) * Math.cos(sun[0] * RAD), sy = Math.cos(sun[1] * RAD) * Math.sin(sun[0] * RAD), sz = Math.sin(sun[1] * RAD);
    const holo = style === "holo", lightsAll = style === "lights";
    for (let i = 0, n = N * N; i < n; i++) {
      const o = i * 4;
      if (!this.ok[i]) {
        D2[o + 3] = 0;
        continue;
      }
      const cL = this.cl[i], sL = this.sl[i], cO = cl0 * this.cd[i] - sl0 * this.sd[i], sO = sl0 * this.cd[i] + cl0 * this.sd[i];
      let lon = lon0 + this.dl[i];
      lon = ((lon + 180) % 360 + 360) % 360;
      const la = this.lat[i];
      const u = Math.min(MW - 1, Math.floor(lon / 360 * MW)), v = Math.min(MH - 1, Math.max(0, Math.floor((90 - la) / 180 * MH))), k = v * MW + u, land = mask[k];
      const z = this.z[i];
      if (holo) {
        const grid = Math.abs(la % 15) < 0.55 || Math.abs((lon - 180) % 15) < 0.55 * (1 / Math.max(0.2, cL)) ? 1 : 0;
        const a = land ? 0.85 : grid ? 0.35 : 0.07;
        D2[o] = 90 + land * 60;
        D2[o + 1] = 230;
        D2[o + 2] = 255;
        D2[o + 3] = Math.round(255 * a * (0.45 + 0.55 * (1 - z * 0.6)));
        continue;
      }
      const dsun = cL * cO * sx + cL * sO * sy + sL * sz;
      if (texDay && style !== "flat") {
        const tu = Math.min(TW - 1, Math.floor(lon / 360 * TW)), tv = Math.min(TH - 1, Math.max(0, Math.floor((90 - la) / 180 * TH))), tk = tv * TW + tu, to = tk * 4;
        const dayK = dsun <= -0.12 ? 0 : dsun >= 0.1 ? 1 : (dsun + 0.12) / 0.22, sh2 = 0.62 + 0.38 * z, lit = dayK * sh2 * (0.55 + 0.45 * Math.max(0, dsun));
        let tr = texDay[to], tg = texDay[to + 1], tb = texDay[to + 2];
        if (this.hq) {
          const fu = lon / 360 * TW - 0.5, fv = (90 - la) / 180 * TH - 0.5, u0 = Math.floor(fu), v0 = Math.max(0, Math.min(TH - 2, Math.floor(fv))), au = fu - u0, av = Math.max(0, Math.min(1, fv - v0));
          const a0 = (v0 * TW + (u0 % TW + TW) % TW) * 4, a1 = (v0 * TW + ((u0 + 1) % TW + TW) % TW) * 4, b0 = a0 + TW * 4, b1 = a1 + TW * 4;
          const w00 = (1 - au) * (1 - av), w10 = au * (1 - av), w01 = (1 - au) * av, w11 = au * av;
          tr = texDay[a0] * w00 + texDay[a1] * w10 + texDay[b0] * w01 + texDay[b1] * w11;
          tg = texDay[a0 + 1] * w00 + texDay[a1 + 1] * w10 + texDay[b0 + 1] * w01 + texDay[b1 + 1] * w11;
          tb = texDay[a0 + 2] * w00 + texDay[a1 + 2] * w10 + texDay[b0 + 2] * w01 + texDay[b1 + 2] * w11;
        }
        let rr2 = tr * (0.05 + lit * 1.05), gg2 = tg * (0.05 + lit * 1.05), bb2 = tb * (0.08 + lit * 1);
        if (texCloud) {
          const cu = Math.min(TW - 1, Math.floor(((lon + cloudShift) % 360 + 360) % 360 / 360 * TW)), ca = texCloud[tv * TW + cu] / 255 * 0.85, cl = 255 * (0.06 + lit * 0.98);
          rr2 = rr2 * (1 - ca) + cl * ca;
          gg2 = gg2 * (1 - ca) + cl * ca;
          bb2 = bb2 * (1 - ca) + cl * ca * 1.02;
        }
        if (!land && dayK > 0.3) {
          const spec = Math.pow(Math.max(0, dsun * z), 22) * 90 * dayK;
          rr2 += spec;
          gg2 += spec;
          bb2 += spec;
        }
        if (texNight) {
          const L2 = Math.max(0, texNight[tk] / 255 - 0.09) / 0.91 * (1 - dayK) * (lightsAll ? 1.6 : 1.2);
          if (L2 > 0.02) {
            rr2 += 255 * L2;
            gg2 += 200 * L2;
            bb2 += 120 * L2;
          }
        }
        const rim = Math.pow(1 - z, 3) * 70 * (0.3 + dayK);
        rr2 += rim * 0.4;
        gg2 += rim * 0.6;
        bb2 += rim;
        D2[o] = rr2 > 255 ? 255 : rr2;
        D2[o + 1] = gg2 > 255 ? 255 : gg2;
        D2[o + 2] = bb2 > 255 ? 255 : bb2;
        D2[o + 3] = 255;
        continue;
      }
      const day = dsun <= -0.1 ? 0 : dsun >= 0.12 ? 1 : (dsun + 0.1) / 0.22;
      let r, g, b;
      if (land) {
        const al = Math.abs(la);
        const lond = lon - 180;
        if (al > 66) {
          r = 226;
          g = 233;
          b = 239;
        } else if (la > -32 && la < -18 && lond > 113 && lond < 150 || la > 15 && la < 33 && lond > -15 && lond < 58 || la > 36 && la < 48 && lond > 55 && lond < 110) {
          r = 199;
          g = 160;
          b = 104;
        } else {
          r = 78 + al * 0.6;
          g = 128 - al * 0.3;
          b = 62;
        }
      } else {
        r = 16;
        g = 62 + 20 * z;
        b = 132 + 30 * z;
      }
      const sh = 0.55 + 0.45 * z, dl = day * sh;
      let rr = r * (0.06 + dl * 0.94), gg = g * (0.07 + dl * 0.93), bb = b * (0.12 + dl * 0.88);
      if (!land && day > 0.4) {
        const spec = Math.pow(Math.max(0, dsun * z), 18) * 120 * day;
        rr += spec;
        gg += spec;
        bb += spec;
      }
      const L = lights[k] * (lightsAll ? 1.3 : 1) * (1 - day);
      if (L > 0) {
        rr += 255 * L;
        gg += 196 * L;
        bb += 110 * L;
      }
      D2[o] = rr > 255 ? 255 : rr;
      D2[o + 1] = gg > 255 ? 255 : gg;
      D2[o + 2] = bb > 255 ? 255 : bb;
      D2[o + 3] = 255;
    }
    this.g.putImageData(this.id, 0, 0);
    return this.cv;
  };
  Globe.prototype.xy = function(lon, lat, lon0, cx, cy, Rd) {
    const s0 = Math.sin(this.lat0 * RAD), c0 = Math.cos(this.lat0 * RAD), la = lat * RAD, dl = (lon - lon0) * RAD;
    const cz = s0 * Math.sin(la) + c0 * Math.cos(la) * Math.cos(dl);
    if (cz < 0) return null;
    let x = Math.cos(la) * Math.sin(dl), y = c0 * Math.sin(la) - s0 * Math.cos(la) * Math.cos(dl);
    if (this.tilt) {
      const ct = Math.cos(-this.tilt * RAD), stt = Math.sin(-this.tilt * RAD), xr = x * ct - y * stt, yr = x * stt + y * ct;
      x = xr;
      y = yr;
    }
    return [cx + x * Rd, cy - y * Rd, cz];
  };
  const GL = {};
  const globe = (key, R, lat0, tilt) => GL[key] || (GL[key] = new Globe(R, lat0, tilt));
  const halo = (g, cx, cy, R, col) => {
    const gr = g.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.18);
    gr.addColorStop(0, col);
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(cx, cy, R * 1.18, 0, 7);
    g.fill();
  };
  const stars = (g, n, seed, h) => {
    let r = seed;
    for (let i = 0; i < n; i++) {
      r = (r * 9301 + 49297) % 233280;
      const x = r / 233280 * 1280;
      r = (r * 9301 + 49297) % 233280;
      const y = r / 233280 * (h || 720);
      r = (r * 9301 + 49297) % 233280;
      g.globalAlpha = 0.25 + r / 233280 * 0.7;
      g.fillStyle = "#fff";
      g.fillRect(x, y, r % 3 ? 1.5 : 2.5, r % 3 ? 1.5 : 2.5);
    }
    g.globalAlpha = 1;
  };
  const atmo = (g, cx, cy, R) => {
    const gr = g.createRadialGradient(cx, cy, R * 0.965, cx, cy, R * 1.045);
    gr.addColorStop(0, "rgba(120,190,255,0)");
    gr.addColorStop(0.45, "rgba(140,200,255,.55)");
    gr.addColorStop(1, "rgba(120,190,255,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(cx, cy, R * 1.05, 0, 7);
    g.fill();
  };
  const space = (g) => {
    const gr = g.createRadialGradient(400, 360, 50, 640, 360, 900);
    gr.addColorStop(0, "#0E1C33");
    gr.addColorStop(1, "#03060D");
    g.fillStyle = gr;
    g.fillRect(0, 0, 1280, 720);
    stars(g, 220, 11);
  };
  const HOME = [144.71, -37.74], SGN = [106.7, 10.78];
  const dot = (g, p, c, r) => {
    if (!p) return;
    g.beginPath();
    g.arc(p[0], p[1], r * 2.2, 0, 7);
    g.strokeStyle = c;
    g.globalAlpha = 0.6;
    g.lineWidth = 3;
    g.stroke();
    g.globalAlpha = 1;
    g.beginPath();
    g.arc(p[0], p[1], r, 0, 7);
    g.fillStyle = c;
    g.fill();
  };
  const arcPts = (a, b, n) => {
    const out = [];
    const A = [Math.cos(a[1] * RAD) * Math.cos(a[0] * RAD), Math.cos(a[1] * RAD) * Math.sin(a[0] * RAD), Math.sin(a[1] * RAD)], B = [Math.cos(b[1] * RAD) * Math.cos(b[0] * RAD), Math.cos(b[1] * RAD) * Math.sin(b[0] * RAD), Math.sin(b[1] * RAD)];
    const w = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
    for (let i = 0; i <= n; i++) {
      const t2 = i / n, s1 = Math.sin((1 - t2) * w) / Math.sin(w), s2 = Math.sin(t2 * w) / Math.sin(w);
      const P = [A[0] * s1 + B[0] * s2, A[1] * s1 + B[1] * s2, A[2] * s1 + B[2] * s2];
      out.push([Math.atan2(P[1], P[0]) / RAD, Math.asin(P[2]) / RAD, Math.sin(t2 * Math.PI)]);
    }
    return out;
  };
  const kmToday = () => {
    try {
      const o = JSON.parse(localStorage.getItem("tc-kmday") || "{}");
      return o.d === (/* @__PURE__ */ new Date()).toDateString() ? Math.round(o.km || 0) : 0;
    } catch (e) {
      return 0;
    }
  };
  const song = () => {
    try {
      const m = window.__ui && window.__ui.state.live && window.__ui.state.live.media;
      return m && m.title ? m.title : "";
    } catch (e) {
      return "";
    }
  };
  const lite = () => document.body.classList.contains("fx-lite") || !!window.__skyLite;
  const cloudH = (x, y, sc, dk) => '<div class="i5cl' + (dk ? " dk" : "") + '" style="left:' + x + "px;top:" + y + "px;width:" + 170 * sc + "px;height:" + 100 * sc + 'px">' + [[10, 42, 62, 58], [40, 8, 82, 82], [92, 30, 66, 66]].map(([l, t2, w, h]) => '<span style="left:' + l * sc + "px;top:" + t2 * sc + "px;width:" + w * sc + "px;height:" + h * sc + 'px"></span>').join("") + '<span style="left:' + 18 * sc + "px;top:" + 56 * sc + "px;width:" + 136 * sc + "px;height:" + 44 * sc + "px;border-radius:" + 22 * sc + 'px"></span></div>';
  const sunH = (x, y, s) => '<div class="i5sun" style="left:' + x + "px;top:" + y + "px;width:" + s + "px;height:" + s + 'px"></div>';
  const moonH = (x, y, s) => '<div class="i5moon" style="left:' + x + "px;top:" + y + "px;width:" + s + "px;height:" + s + 'px"></div>';
  const wxIcon = (code, night, x, y, k) => {
    k = k || 1;
    const rain = code === "rain" || code === "storm";
    if (code === "clear" && !night) return sunH(x, y, 290 * k);
    if (code === "clear" || code === "night") return moonH(x + 10 * k, y, 260 * k);
    let h = night ? moonH(x + 6 * k, y - 10 * k, 230 * k) : sunH(x, y - 20 * k, 260 * k);
    if (code === "fog" || rain) h = "";
    h += cloudH(x + 70 * k, y + 120 * k, 2.2 * k, rain || night);
    if (rain) for (let i = 0; i < 4; i++) h += '<i class="i5drop" style="left:' + (x + (150 + i * 60) * k) + "px;top:" + (y + 330 * k) + "px;animation-delay:" + i * 0.27 + 's"></i>';
    if (code === "fog") h += '<div style="position:absolute;left:' + (x + 40 * k) + "px;top:" + (y + 330 * k) + "px;width:" + 320 * k + 'px;height:14px;border-radius:7px;background:rgba(240,245,250,.8);box-shadow:0 30px 0 rgba(240,245,250,.6)"></div>';
    return h;
  };
  const miniWx = (code, night) => {
    const c = code || "cloudy";
    const sz = 48;
    const sun = '<i style="position:absolute;left:14px;top:2px;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF6B0,#FFC21A 55%,#E2840A)"></i>';
    const moon = '<i style="position:absolute;left:12px;top:4px;width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFFDF0,#D8D2B6 70%,#A9A283)"></i>';
    const cl = '<i style="position:absolute;left:2px;top:16px;width:40px;height:22px;border-radius:12px;background:radial-gradient(circle at 40% 25%,#fff,#C9D6E2)"></i>';
    const body = c === "clear" ? night ? moon : sun : c === "night" ? moon : (night ? moon : sun) + cl;
    return '<span style="position:relative;display:inline-block;width:' + sz + 'px;height:40px;vertical-align:middle">' + (c === "rain" || c === "storm" || c === "fog" ? cl.replace("#fff,#C9D6E2", "#B9C6D6,#7D8FA8") : body) + "</span>";
  };
  const dayBg = (night, a, b) => night ? b : a;
  const HD = {
    sun: '<circle cx="22" cy="22" r="8"/><path d="M22 4v6M22 34v6M4 22h6M34 22h6M9 9l4 4M31 31l4 4M35 9l-4 4M13 31l-4 4"/>',
    cloud: '<path d="M12 32a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13z"/>',
    rain: '<path d="M12 26a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13zM15 32l-2 5M23 32l-2 5M31 32l-2 5"/>',
    car: '<path d="M6 28 L9 18 Q10 15 14 15 H30 Q34 15 35 18 L38 28 V33 H6 Z"/><circle cx="13" cy="33" r="3.5"/><circle cx="31" cy="33" r="3.5"/><path d="M11 22 H33"/>',
    note: '<path d="M17 32 V10 L35 6 V28"/><circle cx="13" cy="32" r="4.5"/><circle cx="31" cy="28" r="4.5"/>',
    dusk: '<path d="M6 30 H38 M12 30 A10 10 0 0 1 32 30"/><path d="M22 10 V16 M10 18 L13 21 M34 18 L31 21"/>',
    bat: '<rect x="6" y="14" width="28" height="16" rx="3"/><path d="M34 19 H38 V25 H34"/><path d="M10 18 V26 M14 18 V26 M18 18 V26"/>',
    moon: '<path d="M28 6 A16 16 0 1 0 38 30 A13 13 0 0 1 28 6 Z"/>'
  };
  const hd = (k, cls) => '<svg class="hd' + (cls ? " " + cls : "") + '" viewBox="0 0 44 44">' + HD[k] + "</svg>";
  S.sotay = (d) => {
    const n = d.night, wk = d.code === "rain" || d.code === "storm" ? "rain" : d.code === "clear" && !n ? "sun" : n ? "moon" : "cloud";
    const setT = d.setMin != null ? P2(Math.floor(d.setMin / 60)) + ":" + P2(d.setMin % 60) : "";
    const rem = d.appt ? d.appt : d.cath && d.cath.line ? d.cath.line : EN(d) ? "Nothing planned \u2014 drive safe" : "H\xF4m nay ch\u01B0a c\xF3 l\u1ECBch h\u1EB9n \xB7 l\xE1i xe c\u1EA9n th\u1EADn nha";
    return '<div class="nb5 ' + (n ? "nite" : "day") + '"><div class="pp"></div><div class="mg"></div><div class="ho"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="dt ink">' + esc(d.dowFull || d.date) + ', <span class="hl">' + esc(d.day + (EN(d) ? " " : " th\xE1ng ") + ((d.mon || 0) + 1)) + "</span>" + (d.lunarShort ? " \xB7 " + esc(d.lunarShort.replace("\xC2L", "\xC2m l\u1ECBch")) : "") + "</div>" + hd(n ? "moon" : "sun", "mo") + '<div class="tm">' + esc(d.H) + ":" + esc(d.M) + '<small id="i5sec">' + P2((/* @__PURE__ */ new Date()).getSeconds()) + '</small></div><div class="tk ink">\u2713 <span class="hl">' + esc(rem) + '</span></div><div class="rw ink" style="left:200px;top:506px">' + hd(wk) + " " + esc(d.temp) + " \xB7 " + esc(d.descShort || d.desc) + '</div><div class="rw ink" style="left:500px;top:506px">' + hd("car") + ' <span class="hl">' + kmToday() + ' km</span> <small style="font-size:30px">' + (EN(d) ? "today" : "h\xF4m nay") + '</small></div><div class="nbx ink"><div class="rw">' + hd("note") + " " + esc(song() || (EN(d) ? "No music" : "Ch\u01B0a ph\xE1t nh\u1EA1c")) + '</div><div class="rw">' + hd("bat") + " " + esc(d.batt || "") + '</div></div><div class="nt ink">' + (setT ? hd("dusk") + " " + (EN(d) ? "Sunset " : "M\u1EB7t tr\u1EDDi l\u1EB7n ") + setT : "") + (d.place ? " \xB7 \u{1F4CD} " + esc(d.place) : "") + "</div></div>";
  };
  S.t1 = (d) => {
    const n = d.night;
    const bg = n ? "linear-gradient(170deg,#0B1628,#1B2C4A 60%,#2A3D5E)" : "linear-gradient(170deg,#4E9FE6,#8CC6F2 60%,#BEE2F8)";
    return '<div style="position:absolute;inset:0;background:' + bg + '"></div>' + (n ? '<canvas class="i5cv" data-k="stars" width="1280" height="720"></canvas>' : "") + '<div style="position:absolute;left:150px;top:520px;width:430px;height:44px;border-radius:50%;background:radial-gradient(rgba(0,0,0,' + (n ? 0.45 : 0.22) + '),transparent 70%)"></div><div class="i5bob" style="position:absolute;left:0;top:0;width:700px;height:600px">' + wxIcon(d.code, n, 120, 90, 1) + '</div><div class="i5" style="left:720px;top:70px"><div style="font-size:42px;font-weight:800;opacity:.92">' + esc(d.place || "") + '</div><div class="i5n i5ext" style="--e1:' + (n ? "#8AA0C0" : "#D6EAF8") + ";--e2:" + (n ? "#5D7394" : "#A7CBE6") + ";--e3:" + (n ? "#3D5170" : "#7FA9CC") + ';font-size:230px;line-height:1">' + esc(d.temp) + '</div><div style="font-size:46px;font-weight:800;margin-top:16px">' + esc(d.desc) + '</div><div style="font-size:34px;font-weight:600;opacity:.88">' + esc(d.hilo || "") + '</div><div style="font-size:30px;opacity:.85;margin-top:6px">' + esc(d.H) + ":" + esc(d.M) + " \xB7 " + esc(d.date) + '</div></div><div style="position:absolute;left:50px;right:50px;bottom:34px;display:flex;justify-content:space-between">' + (d.days || []).slice(1, 6).map((x) => '<div class="i5g" style="width:216px;height:110px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;color:#fff;font:800 34px Nunito,sans-serif">' + esc(x.n) + " " + miniWx(x.code, false) + " " + x.hi + "\xB0</div>").join("") + "</div>";
  };
  S.t2 = (d) => {
    const n = d.night;
    const bg = n ? "radial-gradient(120% 90% at 20% 10%,#3A2F66,#191A3A 55%,#0C0F22)" : "radial-gradient(120% 90% at 20% 10%,#7FD1E8,#3E8FCB 55%,#2A5E9E)";
    const back = (d.days || []).slice(1, 4);
    return '<div class="' + (n ? "i5night" : "") + '" style="position:absolute;inset:0;background:' + bg + '"><div style="position:absolute;inset:0;perspective:1800px;perspective-origin:30% 50%">' + back.map((b, i) => '<div class="i5g" style="position:absolute;left:' + (660 + i * 150) + "px;top:" + (120 + i * 16) + "px;width:300px;height:" + (480 - i * 32) + "px;border-radius:40px;transform:rotateY(-28deg) translateZ(" + (-80 - i * 80) + "px);padding:34px 30px;opacity:" + (0.95 - i * 0.15) + ';color:#fff"><div style="font:800 38px Nunito">' + esc(b.n) + '</div><div style="margin:26px 0 14px;transform:scale(2.6);transform-origin:left">' + miniWx(b.code, false) + '</div><div class="i5n" style="font-size:96px">' + b.hi + '\xB0</div><div style="font:600 32px Nunito;opacity:.85">' + b.lo + "\u2013" + b.hi + "\xB0</div></div>").join("") + '<div class="i5g" style="position:absolute;left:70px;top:70px;width:600px;height:580px;border-radius:54px;transform:rotateY(-16deg) rotateX(4deg) translateZ(60px);padding:44px 48px;color:#fff"><div style="font:800 42px Nunito">' + (EN(d) ? "Today \xB7 " : "H\xF4m nay \xB7 ") + esc(d.place || "") + '</div><div style="display:flex;align-items:center;gap:10px;margin-top:10px"><div class="i5n i5ext" style="--e1:rgba(255,255,255,.55);--e2:rgba(255,255,255,.35);--e3:rgba(255,255,255,.2);font-size:190px;line-height:1">' + esc(d.temp) + '</div><div style="position:relative;width:200px;height:200px;transform:scale(.55);transform-origin:0 0">' + wxIcon(d.code, n, 0, 0, 1) + '</div></div><div style="font:800 46px Nunito;margin-top:8px">' + esc(d.desc) + '</div><div style="font:700 34px Nunito;opacity:.9;margin-top:6px">' + esc(d.hilo || "") + (d.rainP ? " \xB7 " + esc(d.rainP) : "") + '</div><div class="i5n" style="font-size:64px;margin-top:22px">' + esc(d.H) + ":" + esc(d.M) + '</div><div style="font:700 30px Nunito;opacity:.85">' + esc(d.date) + "</div></div></div></div>";
  };
  S.t3 = (d) => {
    const n = d.night;
    const wall = n ? "radial-gradient(70% 90% at 38% 30%,#5A4530,#2B2219 60%,#18130E)" : "linear-gradient(160deg,#E8DCC6,#D3C2A4)";
    const ink = n ? "#F3E6D2" : "#3A2E1E";
    return '<div style="position:absolute;inset:0;background:' + wall + '"></div><div style="position:absolute;left:78px;top:68px;width:686px;height:540px;border-radius:20px;background:' + (n ? "#3B3026" : "#F6F1E7") + ';box-shadow:0 36px 60px rgba(0,0,0,.35)"></div><canvas class="i5cv" data-k="win" width="1280" height="720" style="clip-path:inset(105px 552px 148px 115px)"></canvas><div style="position:absolute;left:115px;top:105px;width:613px;height:467px;background:linear-gradient(125deg,rgba(255,255,255,.26),transparent 38%);box-shadow:inset 16px 20px 34px rgba(0,0,0,.35)"></div><div style="position:absolute;left:414px;top:105px;width:14px;height:467px;background:' + (n ? "#3B3026" : "#F6F1E7") + ';box-shadow:4px 0 8px rgba(0,0,0,.3)"></div><div style="position:absolute;left:115px;top:330px;width:613px;height:14px;background:' + (n ? "#3B3026" : "#F6F1E7") + ';box-shadow:0 4px 8px rgba(0,0,0,.3)"></div><div style="position:absolute;left:50px;top:600px;width:742px;height:36px;background:' + (n ? "#4A3C2F" : "#FFFFFF") + ';border-radius:6px;box-shadow:0 20px 28px rgba(0,0,0,.3);transform:perspective(600px) rotateX(38deg)"></div>' + (n ? '<div style="position:absolute;left:-180px;top:-140px;width:820px;height:820px;background:radial-gradient(rgba(255,190,110,.22),transparent 65%)"></div>' : "") + '<div class="i5" style="left:830px;top:96px;color:' + ink + '"><div style="font-size:42px;font-weight:800;opacity:.8">' + (EN(d) ? "Outside" : "Ngo\xE0i tr\u1EDDi") + '</div><div class="i5n i5ext" style="--e1:' + (n ? "#8E7556" : "#B9A483") + ";--e2:" + (n ? "#6A5640" : "#9C8665") + ";--e3:" + (n ? "#4B3D2D" : "#7E6A4C") + ';font-size:200px;line-height:1">' + esc(d.temp) + '</div><div style="font-size:46px;font-weight:800;margin-top:14px">' + esc(d.desc) + '</div><div style="font-size:34px;opacity:.85">' + esc(d.hilo || "") + '</div><div style="font-size:34px;opacity:.85">' + esc(d.sunL || "") + '</div><div class="i5n" style="font-size:72px;margin-top:20px">' + esc(d.H) + ":" + esc(d.M) + '</div><div style="font-size:30px;opacity:.85">' + esc(d.date) + "</div></div>";
  };
  S.d1 = (d) => {
    const n = d.night;
    let sh = "";
    let az = 90;
    try {
      const ll = window.__skyLL || [-37.74, 144.73];
      az = window.TCMoon ? window.TCMoon.sunPos(Date.now(), ll[0], ll[1]).az : 90;
    } catch (e) {
    }
    const dir = Math.sin(az * RAD) > 0 ? -1 : 1;
    if (!n) {
      for (let i = 1; i <= 9; i++) sh += dir * i + "px " + i + "px 0 " + (i < 5 ? "#2A64B8" : "#1D4F95") + ",";
      for (let i = 10; i <= 120; i += 3) sh += dir * i + "px " + i * 0.85 + "px 0 rgba(30,60,90," + (0.05 * (1 - i / 130)).toFixed(3) + "),";
      sh += "0 0 0 transparent";
    } else sh = "2px 2px 0 #3E7FC0,4px 4px 0 #2F69A6,6px 6px 0 #23578E,8px 8px 0 #1A4675,0 0 30px rgba(110,190,255,.9),0 0 80px rgba(60,150,255,.7),0 0 150px rgba(40,120,255,.45)";
    return '<div style="position:absolute;inset:0;background:' + (n ? "radial-gradient(90% 90% at 50% 40%,#12223A,#070D18)" : "linear-gradient(160deg,#F4F7FA,#DCE6EE)") + '"></div>' + (n ? '<canvas class="i5cv" data-k="stars" width="1280" height="720"></canvas>' + moonH(1080, 50, 110) : sunH(dir < 0 ? 1130 : 60, 50, 100)) + '<div class="i5n" style="position:absolute;left:0;right:0;top:120px;text-align:center;font-size:380px;line-height:1;letter-spacing:8px;color:' + (n ? "#CFEAFF" : "#3B86E0") + ";text-shadow:" + sh + '">' + esc(d.H) + ":" + esc(d.M) + '</div><div class="i5" style="left:0;right:0;bottom:90px;text-align:center;font-size:50px;font-weight:800;color:' + (n ? "#9FC4E8" : "#2E4A5E") + '">' + esc(d.date) + " \xB7 " + esc(d.temp) + " " + esc(d.desc) + '</div><div class="i5" style="left:0;right:0;bottom:44px;text-align:center;font-size:30px;color:' + (n ? "#6F8FB0" : "#6A8496") + '">' + esc(d.lunarShort || "") + (d.place ? " \xB7 " + esc(d.place) : "") + "</div>";
  };
  S.d2 = (d) => {
    const n = d.night, now = /* @__PURE__ */ new Date(), h = now.getHours() % 12, m = now.getMinutes(), s = now.getSeconds();
    let ticks = "";
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0;
      ticks += '<i style="width:' + (big ? 12 : 4) + "px;height:" + (big ? 38 : 16) + "px;margin-left:" + (big ? -6 : -2) + "px;background:" + (n ? big ? "#9CF0C8" : "#5B7488" : big ? "#22313D" : "#7D8B96") + ";" + (n && big ? "box-shadow:0 0 10px #5EE8A8;" : "") + "transform-origin:50% 226px;transform:rotate(" + i * 6 + 'deg)"></i>';
    }
    const num = [[12, 0], [3, 90], [6, 180], [9, 270]].map(([t2, a]) => {
      const x = 240 + 156 * Math.sin(a * RAD), y = 240 - 156 * Math.cos(a * RAD);
      return '<b style="position:absolute;left:' + (x - 40) + "px;top:" + (y - 32) + "px;width:80px;text-align:center;font:700 56px 'Barlow Semi Condensed',sans-serif;color:" + (n ? "#CFE3F2" : "#1D2A35") + '">' + t2 + "</b>";
    }).join("");
    const hand = (id, w, l, a, c, sdw) => '<i id="' + id + '" class="d2h" style="left:' + (240 - w / 2) + "px;top:" + (240 - l) + "px;width:" + w + "px;height:" + l + "px;background:" + c + ";transform:rotate(" + a + "deg);box-shadow:" + sdw + '"></i>';
    return '<div style="position:absolute;inset:0;background:' + (n ? "radial-gradient(80% 90% at 35% 40%,#1C2A3A,#0A1018)" : "radial-gradient(80% 90% at 35% 40%,#FFFFFF,#D7E0E8)") + '"></div><div class="d2f" style="left:120px;top:110px;width:560px;height:560px;background:radial-gradient(rgba(0,0,0,' + (n ? 0.6 : 0.28) + '),transparent 65%);transform:translate(30px,36px)"></div><div class="d2f" style="left:100px;top:70px;width:580px;height:580px;background:conic-gradient(from 210deg,#F7F9FB,#9AA4AE,#E9EEF2,#6E7882,#F2F5F7,#8E99A3,#F7F9FB);box-shadow:0 4px 6px rgba(255,255,255,.6) inset,0 -6px 12px rgba(0,0,0,.35) inset"></div><div class="d2f" style="left:122px;top:92px;width:536px;height:536px;background:' + (n ? "#2A3440" : "#5E6872") + ';box-shadow:inset 0 6px 12px rgba(0,0,0,.6)"></div><div class="d2f" id="i5d2" style="left:150px;top:120px;width:480px;height:480px;background:' + (n ? "radial-gradient(circle at 50% 40%,#18232F,#0B121A)" : "radial-gradient(circle at 50% 38%,#FFFFFF,#E6EBF0 70%,#CBD3DB)") + ';box-shadow:inset 0 12px 28px rgba(0,0,0,.35)">' + ticks + num + hand("i5hh", 22, 130, h * 30 + m * 0.5, n ? "linear-gradient(90deg,#BFF7DC,#7AD9AE)" : "linear-gradient(90deg,#3A4854,#1C2731)", n ? "0 0 16px rgba(110,240,180,.6),10px 14px 12px rgba(0,0,0,.6)" : "10px 14px 12px rgba(0,0,0,.35)") + hand("i5mh", 14, 196, m * 6 + s * 0.1, n ? "linear-gradient(90deg,#DFFFF0,#8BE3BB)" : "linear-gradient(90deg,#4A5966,#24303A)", n ? "0 0 16px rgba(110,240,180,.6),14px 18px 14px rgba(0,0,0,.6)" : "14px 18px 14px rgba(0,0,0,.33)") + hand("i5sh", 5, 210, s * 6, "#F08A1C", "18px 22px 12px rgba(0,0,0,.3)") + '<i style="position:absolute;left:220px;top:220px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#9AA4AE 60%,#5E6872)"></i><div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(ellipse 70% 42% at 36% 22%,rgba(255,255,255,' + (n ? 0.22 : 0.6) + '),transparent 70%),radial-gradient(circle at 50% 50%,transparent 62%,rgba(0,0,0,.12) 100%)"></div></div><div class="i5" style="left:760px;top:170px;color:' + (n ? "#D5E6F4" : "#1D2A35") + '"><div class="i5n" style="font-size:130px;line-height:1">' + esc(d.H) + ":" + esc(d.M) + '</div><div style="font-size:48px;font-weight:800;margin-top:18px">' + esc(d.dowFull || "") + '</div><div style="font-size:40px;font-weight:700;opacity:.75">' + esc(d.dm || d.date) + '</div><div style="font-size:44px;font-weight:800;margin-top:30px">' + miniWx(d.code, n) + " " + esc(d.temp) + '</div><div style="font-size:32px;opacity:.75">' + esc(d.lunarShort || "") + "</div></div>";
  };
  const cubeFaces = (n) => n ? { f: "linear-gradient(160deg,#1E2E4C,#142038)", t: "linear-gradient(#2E4570,#223559)", s: "linear-gradient(90deg,#0E182B,#0A1220)", c: "#8FE3FF", g: "0 0 18px rgba(110,210,255,.9),0 0 44px rgba(60,160,255,.6)" } : { f: "linear-gradient(160deg,#FFFFFF,#E9EFF5)", t: "linear-gradient(#FFFFFF,#F1F5F9)", s: "linear-gradient(90deg,#B9C8D6,#9FB1C2)", c: "#2F74D0", g: "2px 2px 0 #1D4F95,4px 4px 0 #1D4F95" };
  S.d3 = (d, f) => {
    const n = d.night, F = cubeFaces(n), digs = (d.H + d.M).split(""), prev = f && f.m ? ((f.pH || d.H) + (f.pM || d.M)).split("") : digs;
    const cube = (dg, pv, x) => {
      const roll = pv !== dg;
      const face = (c, tf, bgc) => '<div style="background:' + bgc + ";transform:" + tf + ";color:" + F.c + ";text-shadow:" + F.g + '">' + c + "</div>";
      return '<div class="cub' + (roll ? " roll" : "") + '" style="left:' + x + 'px;top:230px;transform:rotateX(-16deg) rotateY(-26deg)">' + face(roll ? pv : dg, "translateZ(100px)", F.f) + face(dg, "rotateX(90deg) translateZ(100px)", F.t) + face("", "rotateY(90deg) translateZ(100px)", F.s) + face("", "rotateY(-90deg) translateZ(100px)", F.s) + face("", "rotateX(-90deg) translateZ(100px)", F.s) + "</div>";
    };
    return '<div style="position:absolute;inset:0;background:' + (n ? "radial-gradient(90% 100% at 50% 30%,#1A2640,#090E1A)" : "linear-gradient(160deg,#EAF1F7,#C8D6E3)") + '"></div>' + (n ? '<canvas class="i5cv" data-k="stars" width="1280" height="720"></canvas>' : "") + '<div style="position:absolute;left:80px;top:520px;width:1120px;height:60px;border-radius:50%;background:radial-gradient(rgba(0,0,0,' + (n ? 0.55 : 0.25) + '),transparent 70%)"></div><div style="position:absolute;inset:0;perspective:2200px;perspective-origin:50% 30%">' + cube(digs[0], prev[0], 90) + cube(digs[1], prev[1], 330) + '<div class="i5n" style="position:absolute;left:594px;top:268px;font-size:150px;color:' + F.c + ";text-shadow:" + F.g + '">:</div>' + cube(digs[2], prev[2], 700) + cube(digs[3], prev[3], 940) + '</div><div class="i5" style="left:0;right:0;top:70px;text-align:center;font-size:46px;font-weight:800;color:' + (n ? "#9FC4E8" : "#2E4A5E") + '">' + esc(d.date) + " \xB7 " + esc(d.temp) + " " + esc(d.desc) + '</div><div class="i5" style="left:0;right:0;bottom:60px;text-align:center;font-size:32px;color:' + (n ? "#6F8FB0" : "#6A8496") + '">' + esc(d.lunarShort || "") + (d.place ? " \xB7 " + esc(d.place) : "") + "</div>";
  };
  const side = (d, x, y, big) => '<div class="i5" style="left:' + x + "px;top:" + y + 'px;color:#E6F0FA"><div class="i5n" style="font-size:' + (big || 150) + 'px;line-height:1">' + esc(d.H) + ":" + esc(d.M) + '</div><div style="font-size:42px;font-weight:800;margin-top:16px">' + esc(d.date) + '</div><div style="font-size:40px;font-weight:800;margin-top:22px">' + miniWx(d.code, d.night) + " " + esc(d.temp) + " " + esc(d.desc) + '</div><div style="font-size:30px;opacity:.75;margin-top:12px">' + esc(d.lunarShort || "") + (d.place ? " \xB7 " + esc(d.place) : "") + "</div></div>";
  S.g3m1 = (d) => '<canvas class="i5cv" data-k="m1" width="1280" height="720"></canvas>' + side(d, 740, 120) + '<div class="i5" style="left:740px;top:560px;font-size:28px;opacity:.7;line-height:1.4">' + (EN(d) ? "Day and night on the Earth, live \xB7 orange dot = home" : "Ng\xE0y v\xE0 \u0111\xEAm tr\xEAn \u0111\u1ECBa c\u1EA7u theo gi\u1EDD th\u1EADt<br>Ch\u1EA5m cam = Deanside") + "</div>";
  S.g3m2 = (d) => {
    const n = d.night;
    const bg = n ? "radial-gradient(100% 100% at 70% 20%,#2B2152,#0E1226 70%)" : "radial-gradient(100% 100% at 70% 20%,#9FD7F0,#4C8DC9 60%,#2F5D97)";
    const card = (l, t2, w, h, z, html) => '<div class="i5g" style="position:absolute;left:' + l + "px;top:" + t2 + "px;width:" + w + "px;height:" + h + "px;border-radius:44px;transform:translateZ(" + z + "px);padding:30px 34px;color:#fff;overflow:hidden;box-shadow:0 " + (40 + z / 2) + "px " + (60 + z) + "px rgba(0,0,0," + (n ? 0.55 : 0.3) + '),inset 0 2px 0 rgba(255,255,255,.6)">' + html + "</div>";
    const s0 = song();
    return '<div class="' + (n ? "i5night" : "") + '" style="position:absolute;inset:0;background:' + bg + '">' + (n ? '<canvas class="i5cv" data-k="stars" width="1280" height="720"></canvas>' : '<div style="position:absolute;left:860px;top:-140px;width:600px;height:600px;border-radius:50%;background:radial-gradient(rgba(255,240,180,.55),transparent 65%)"></div>') + '<div style="position:absolute;inset:0;perspective:2000px;perspective-origin:40% 40%"><div class="i5float" style="position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(9deg) rotateY(-13deg)">' + card(680, 410, 500, 250, -60, '<div style="font:800 28px Nunito;opacity:.8">' + (EN(d) ? "NOW PLAYING" : "\u0110ANG PH\xC1T") + '</div><div style="display:flex;gap:20px;margin-top:16px;align-items:center"><div style="width:110px;height:110px;border-radius:22px;flex-shrink:0;background:linear-gradient(135deg,#F7A44A,#C2459A);box-shadow:0 10px 18px rgba(0,0,0,.3)"></div><div style="min-width:0"><div style="font:800 36px Nunito;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(s0 || (EN(d) ? "Nothing playing" : "Ch\u01B0a ph\xE1t nh\u1EA1c")) + '</div><div style="font:600 28px Nunito;opacity:.8">Tom\'s Car</div></div></div>') + card(90, 470, 500, 200, -20, '<div style="font:800 28px Nunito;opacity:.8">' + (EN(d) ? "TODAY" : "H\xD4M NAY") + '</div><div style="font:800 34px Nunito;margin-top:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(d.appt || d.cath && d.cath.line || (EN(d) ? "No appointments" : "Ch\u01B0a c\xF3 l\u1ECBch h\u1EB9n")) + '</div><div style="font:600 28px Nunito;opacity:.8;margin-top:6px">\u{1F697} ' + kmToday() + " km \xB7 " + esc(d.batt || "") + "</div>") + card(720, 70, 460, 310, 30, '<div style="display:flex;justify-content:space-between;align-items:center"><div style="font:800 30px Nunito;opacity:.85;white-space:nowrap;overflow:hidden;max-width:300px">' + esc((d.place || "").toUpperCase()) + "</div>" + miniWx(d.code, n) + '</div><div class="i5n i5ext" style="--e1:rgba(255,255,255,.5);--e2:rgba(255,255,255,.3);--e3:rgba(255,255,255,.18);font-size:130px;line-height:1.05">' + esc(d.temp) + '</div><div style="font:800 34px Nunito;margin-top:6px">' + esc(d.desc) + "</div>") + card(90, 80, 560, 350, 110, '<div style="font:800 34px Nunito;opacity:.85">' + esc(d.date) + '</div><div class="i5n i5ext" style="--e1:rgba(255,255,255,.55);--e2:rgba(255,255,255,.35);--e3:rgba(255,255,255,.2);font-size:' + (d.H.length + d.M.length > 4 ? 170 : 190) + 'px;line-height:1.05;white-space:nowrap">' + esc(d.H) + ":" + esc(d.M) + '</div><div style="font:700 32px Nunito;opacity:.85">' + esc(d.lunarShort || "") + "</div>") + "</div></div></div>";
  };
  S.g3m3 = (d) => '<canvas class="i5cv" data-k="dash" width="1280" height="720"></canvas><div style="position:absolute;left:340px;top:520px;width:600px;height:180px;border-radius:28px;background:#05080C;box-shadow:inset 0 6px 16px rgba(0,0,0,.9),0 2px 0 rgba(255,255,255,.12);padding:20px 36px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between"><div class="i5n" style="font-size:120px;line-height:1;color:' + (d.night ? "#7FE0FF" : "#BFE8FF") + ';text-shadow:0 0 22px rgba(100,200,255,.7)">' + esc(d.H) + ":" + esc(d.M) + '</div><div style="text-align:right;color:#CFE3F2;font:800 34px Nunito,sans-serif">' + miniWx(d.code, d.night) + "<div>" + esc(d.temp) + '</div><div style="font:600 24px Nunito;opacity:.7">' + esc(d.dm || "") + '</div></div></div><div style="position:absolute;left:90px;top:580px;width:180px;height:100px;border-radius:20px;background:linear-gradient(#2B3038,#1A1D22);box-shadow:inset 0 3px 6px rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;text-align:center;font:800 28px Nunito;color:#8FA3B5">' + kmToday() + " km<br>" + (EN(d) ? "today" : "h\xF4m nay") + '</div><div style="position:absolute;right:90px;top:580px;width:180px;height:100px;border-radius:20px;background:linear-gradient(#2B3038,#1A1D22);box-shadow:inset 0 3px 6px rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;text-align:center;font:800 26px Nunito;color:#8FA3B5">' + esc((d.sunL || "").split("\xB7").pop().trim() || d.lunarShort || "") + "</div>";
  S.e1 = (d) => '<canvas class="i5cv" data-k="e1" width="1280" height="720"></canvas>' + side(d, 70, 70, 130).replace("top:70px", "top:60px");
  S.e2 = (d) => '<canvas class="i5cv" data-k="e2" width="1280" height="720"></canvas>' + side(d, 790, 130);
  S.e3 = (d) => '<canvas class="i5cv" data-k="e3" width="1280" height="720"></canvas>' + side(d, 820, 90, 130) + '<div class="i5" id="i5trip" style="left:820px;top:560px;font-size:30px;opacity:.85;line-height:1.35"></div>';
  S.e4 = (d) => '<canvas class="i5cv" data-k="e4" width="1280" height="720"></canvas>' + (d.night ? side(d, 800, 120) : side(d, 800, 120).replace(/color:#E6F0FA/, "color:#3A2E1E;text-shadow:0 1px 0 rgba(255,255,255,.6)"));
  S.e5 = (d) => '<canvas class="i5cv" data-k="e5" width="1280" height="720"></canvas><div class="holo"></div>' + side(d, 790, 130).replace(/color:#E6F0FA/, "color:#9FF3FF;text-shadow:0 0 18px rgba(80,230,255,.7)");
  S.e6 = (d) => {
    const vn = (() => {
      try {
        return (/* @__PURE__ */ new Date()).toLocaleTimeString("en-GB", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit" });
      } catch (e) {
        return "";
      }
    })();
    const clk = (x, t2, name, sub) => '<div class="i5 i5g" style="left:' + x + 'px;top:200px;width:300px;padding:30px 0;text-align:center;border-radius:40px"><div style="font-size:34px;font-weight:800;opacity:.9">' + name + '</div><div class="i5n" style="font-size:100px;line-height:1.1">' + t2 + '</div><div style="font-size:26px;opacity:.75">' + sub + "</div></div>";
    return '<canvas class="i5cv" data-k="e6" width="1280" height="720"></canvas>' + clk(60, esc(d.H) + ":" + esc(d.M), "Melbourne", esc(d.temp) + " \xB7 " + esc(d.dowShort || "")) + clk(920, esc(vn), "S\xE0i G\xF2n", EN(d) ? "Vietnam" : "Vi\u1EC7t Nam") + '<div class="i5" style="left:0;right:0;bottom:50px;text-align:center;font-size:36px;font-weight:800">' + esc(d.date) + (d.lunarShort ? " \xB7 " + esc(d.lunarShort) : "") + "</div>";
  };
  S.e7 = (d) => '<canvas class="i5cv" data-k="e7" width="1280" height="720"></canvas>' + side(d, 790, 130).replace(/color:#E6F0FA/, "color:#F2D9FF;text-shadow:0 0 18px rgba(200,120,255,.6)") + '<div class="i5" style="left:790px;top:580px;font-size:28px;opacity:.75">Melbourne \u2194 S\xE0i G\xF2n</div>';
  S.e8 = (d) => '<canvas class="i5cv" data-k="e8" width="1280" height="720"></canvas>' + side(d, 800, 130) + '<div class="i5" style="left:800px;top:580px;font-size:30px;opacity:.8;white-space:nowrap;overflow:hidden;max-width:440px;text-overflow:ellipsis">\u266A ' + esc(song() || (EN(d) ? "Play some music" : "M\u1EDF nh\u1EA1c \u0111\u1EC3 \u0111\u1ECBa c\u1EA7u nh\u1EA3y theo")) + "</div>";
  S.moon3 = (d) => {
    let inf = null;
    try {
      inf = window.TCMoon ? window.TCMoon.info(Date.now()) : null;
    } catch (e) {
    }
    return '<canvas class="i5cv" data-k="moon" width="1280" height="720"></canvas>' + side(d, 790, 80, 112).replace("font-size:42px;font-weight:800;margin-top:16px", "font-size:34px;font-weight:800;margin-top:12px").replace("font-size:40px;font-weight:800;margin-top:22px", "font-size:32px;font-weight:800;margin-top:14px").replace("font-size:30px;opacity:.75;margin-top:12px", "font-size:26px;opacity:.75;margin-top:8px") + '<div class="i5" style="left:790px;top:420px;font-size:26px;opacity:.85;line-height:1.4;max-width:440px">' + (inf ? esc(inf.name || "") + " \xB7 " + (inf.lit != null ? Math.round(inf.lit) + "% " + (EN(d) ? "lit" : "s\xE1ng") : "") : "") + (d.lunarFull ? "<br>" + esc(EN(d) ? "Lunar " + d.lunarFull : "\xC2m l\u1ECBch " + d.lunarFull) : "") + "</div>";
  };
  const KINDS = ["sotay", "t1", "t2", "t3", "d1", "d2", "d3", "g3m1", "g3m2", "g3m3", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "moon3"];
  KINDS.forEach((k) => {
    BG[k] = ["sotay", "t1", "t2", "t3", "d1", "d2", "d3", "g3m2"].indexOf(k) >= 0 ? k === "sotay" ? "#FBFAF4" : "#0B1A2A" : "#03060D";
  });
  window.TCIdle.styles.push.apply(window.TCIdle.styles, KINDS);
  let lastN = null;
  KINDS.forEach((k) => {
    const f0 = S[k];
    if (typeof f0 === "function") S[k] = function(d, f) {
      if (d) lastN = !!d.night;
      return f0.apply(this, arguments);
    };
  });
  window.__tcIdle5 = KINDS;
  const env = () => {
    const w = window.__wxState || {}, ll = window.__skyLL || [-37.74, 144.73];
    let sun = { alt: 30, az: 0 };
    try {
      if (window.TCMoon) sun = window.TCMoon.sunPos(Date.now(), ll[0], ll[1]);
    } catch (e) {
    }
    const nt = lastN != null ? lastN : sun.alt < -6;
    return { night: nt, dusk: lastN == null && sun.alt >= -6 && sun.alt < 6, sun, k: w.kind || "cloudy" };
  };
  const beat = () => {
    const B = window.__beat;
    return B && Date.now() - B.at < 800 ? B.lv.map((v) => v / 99) : null;
  };
  const routePts = () => {
    try {
      const N = window.NAV, R = N && N.st && N.st.route;
      if (R && R.pts && R.pts.length > 1) {
        const st2 = Math.max(1, Math.floor(R.pts.length / 160));
        return { pts: R.pts.filter((p, i) => i % st2 === 0).map((p) => [p[1], p[0]]), name: N.st.dest && N.st.dest.name || "" };
      }
    } catch (e) {
    }
    return { pts: [[144.71, -37.74], [143.85, -37.56], [142.2, -37.05], [141.2, -36.7], [140.35, -36.3], [139.3, -35.6], [138.64, -34.87]], name: "Woodville Gardens (Adelaide)", demo: true };
  };
  const D = {
    stars(g) {
      g.clearRect(0, 0, 1280, 720);
      stars(g, 160, 7);
    },
    m1(g, t2) {
      space(g);
      const R = bigR(), G = globe("m1" + R, R, -22, 0), lon0 = 135 + Math.sin(t2 * 0.04) * 22;
      const c = G.cached(lon0, sunLL(Date.now()), void 0, R > 400 ? 600 : 380);
      halo(g, 360, 360, 318, "rgba(90,160,255,.5)");
      if (c) g.drawImage(c, 40, 40, 640, 640);
      atmo(g, 360, 360, 320);
      dot(g, G.xy(HOME[0], HOME[1], lon0, 360, 360, 320), "#FF9A2A", 7);
    },
    e1(g, t2) {
      g.fillStyle = "#000";
      g.fillRect(0, 0, 1280, 720);
      stars(g, 260, 3, 520);
      const G = globe("e1", 120, 10, 0), lon0 = 110 + t2 * 0.6;
      const c = G.render(lon0, sunLL(Date.now()));
      halo(g, 900, 270, 170, "rgba(110,170,255,.5)");
      if (c) g.drawImage(c, 730, 100, 340, 340);
      const gr = g.createLinearGradient(0, 470, 0, 720);
      gr.addColorStop(0, "#9A9A96");
      gr.addColorStop(0.25, "#6E6E6A");
      gr.addColorStop(1, "#2C2C2A");
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(0, 560);
      g.quadraticCurveTo(320, 470, 700, 500);
      g.quadraticCurveTo(1e3, 520, 1280, 470);
      g.lineTo(1280, 720);
      g.lineTo(0, 720);
      g.fill();
      let r = 5;
      for (let i = 0; i < 26; i++) {
        r = (r * 9301 + 49297) % 233280;
        const x = r / 233280 * 1280;
        r = (r * 9301 + 49297) % 233280;
        const y = 540 + r / 233280 * 170, s = 8 + r % 40 * (y - 500) / 120;
        g.fillStyle = "rgba(40,40,38,.55)";
        g.beginPath();
        g.ellipse(x, y, s, s * 0.35, 0, 0, 7);
        g.fill();
        g.strokeStyle = "rgba(200,200,190,.35)";
        g.lineWidth = 2;
        g.beginPath();
        g.ellipse(x, y + 1, s, s * 0.35, 0, 0.2, 2.9);
        g.stroke();
      }
    },
    e2(g, t2) {
      g.fillStyle = "#02040A";
      g.fillRect(0, 0, 1280, 720);
      stars(g, 200, 19);
      const R = bigR(), G = globe("e2" + R, R, -12, 0), lon0 = 125 + Math.sin(t2 * 0.03) * 40;
      const c = G.cached(lon0, sunLL(Date.now()), "lights", R > 400 ? 600 : 380);
      halo(g, 380, 360, 318, "rgba(255,190,110,.2)");
      if (c) g.drawImage(c, 60, 40, 640, 640);
      atmo(g, 380, 360, 320);
      dot(g, G.xy(HOME[0], HOME[1], lon0, 380, 360, 320), "#FF9A2A", 6);
    },
    e3(g, t2) {
      space(g);
      const R0 = routePts();
      const a = R0.pts[0], b = R0.pts[R0.pts.length - 1], cl = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const key = "e3:" + Math.round(cl[1]);
      const G = GL[key] || (GL[key] = new Globe(200, cl[1], 0));
      const lon0 = cl[0];
      const c = G.render(lon0, sunLL(Date.now()));
      halo(g, 400, 380, 360, "rgba(90,160,255,.35)");
      g.save();
      g.beginPath();
      g.arc(400, 380, 360, 0, 7);
      g.clip();
      if (c) g.drawImage(c, 40, 20, 720, 720);
      g.restore();
      g.lineWidth = 6;
      g.strokeStyle = "#FBB040";
      g.shadowColor = "rgba(251,176,64,.8)";
      g.shadowBlur = 14;
      g.beginPath();
      let first = true;
      R0.pts.forEach((p) => {
        const q = G.xy(p[0], p[1], lon0, 400, 380, 360);
        if (!q) return;
        first ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1]);
        first = false;
      });
      g.stroke();
      g.shadowBlur = 0;
      const L = window.__lastLive;
      const car = L && L.lat != null ? G.xy(L.lon, L.lat, lon0, 400, 380, 360) : G.xy(a[0], a[1], lon0, 400, 380, 360);
      if (car && Math.floor(t2 * 2) % 2 === 0) dot(g, car, "#5FE3A1", 7);
      dot(g, G.xy(b[0], b[1], lon0, 400, 380, 360), "#FF5A5A", 6);
      const el = document.getElementById("i5trip");
      if (el && el.getAttribute("data-n") !== R0.name) {
        el.setAttribute("data-n", R0.name);
        el.textContent = (R0.demo ? "Road Trip quen: Deanside \u2192 " : "\u0110ang \u0111i t\u1EDBi: ") + R0.name;
      }
    },
    e4(g, t2) {
      const E = env();
      const bg = g.createLinearGradient(0, 0, 0, 720);
      bg.addColorStop(0, E.night ? "#1E1712" : "#E9DFCB");
      bg.addColorStop(1, E.night ? "#0E0A07" : "#C9B897");
      g.fillStyle = bg;
      g.fillRect(0, 0, 1280, 720);
      if (E.night) {
        const lg = g.createRadialGradient(620, 0, 20, 620, 0, 700);
        lg.addColorStop(0, "rgba(255,200,120,.35)");
        lg.addColorStop(1, "rgba(255,200,120,0)");
        g.fillStyle = lg;
        g.fillRect(0, 0, 1280, 720);
      }
      g.fillStyle = E.night ? "#2A1E14" : "#8A6A44";
      g.fillRect(0, 640, 1280, 80);
      g.fillStyle = "rgba(0,0,0,.3)";
      g.beginPath();
      g.ellipse(390, 650, 200, 22, 0, 0, 7);
      g.fill();
      const G = globe("e4", 160, 0, 23.5), lon0 = 100 + t2 * 3;
      const c = G.render(lon0, E.night ? [lon0 + 60, 10] : [lon0 - 25, 15]);
      const brass = (a) => {
        const gr = g.createLinearGradient(0, 80, 0, 640);
        gr.addColorStop(0, "#F3D27A");
        gr.addColorStop(0.5, "#B98A2E");
        gr.addColorStop(1, "#7A5617");
        return gr;
      };
      g.strokeStyle = brass();
      g.lineWidth = 16;
      g.beginPath();
      g.ellipse(390, 360, 300, 300, 23.5 * RAD, -2.5, 2.2);
      g.stroke();
      if (c) g.drawImage(c, 110, 80, 560, 560);
      const sp = g.createRadialGradient(300, 240, 10, 390, 360, 290);
      sp.addColorStop(0, "rgba(255,255,255,.22)");
      sp.addColorStop(0.5, "rgba(255,255,255,0)");
      sp.addColorStop(1, "rgba(0,0,0,.35)");
      g.fillStyle = sp;
      g.beginPath();
      g.arc(390, 360, 280, 0, 7);
      g.fill();
      g.strokeStyle = brass();
      g.lineWidth = 16;
      g.beginPath();
      g.ellipse(390, 360, 300, 300, 23.5 * RAD, 2.2, 3.8);
      g.stroke();
      g.fillStyle = brass();
      g.fillRect(372, 600, 36, 50);
      g.beginPath();
      g.ellipse(390, 652, 130, 18, 0, 0, 7);
      g.fill();
    },
    e5(g, t2) {
      g.fillStyle = "#020C14";
      g.fillRect(0, 0, 1280, 720);
      const G = globe("e5", 170, -15, 0), lon0 = t2 * 8 % 360;
      const c = G.render(lon0, [0, 0], "holo");
      halo(g, 390, 360, 290, "rgba(80,230,255,.25)");
      if (c) g.drawImage(c, 100, 70, 580, 580);
      g.strokeStyle = "rgba(120,240,255,.6)";
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(390, 650, 230, 30, 0, 0, 7);
      g.stroke();
      g.beginPath();
      g.ellipse(390, 650, 160, 20, 0, 0, 7);
      g.stroke();
      const cone = g.createLinearGradient(0, 650, 0, 300);
      cone.addColorStop(0, "rgba(120,240,255,.18)");
      cone.addColorStop(1, "rgba(120,240,255,0)");
      g.fillStyle = cone;
      g.beginPath();
      g.moveTo(230, 650);
      g.lineTo(100, 300);
      g.lineTo(680, 300);
      g.lineTo(550, 650);
      g.fill();
      dot(g, G.xy(HOME[0], HOME[1], lon0, 390, 360, 290), "#FFFFFF", 5);
    },
    e6(g, t2) {
      space(g);
      const G = globe("e6", 160, -12, 0), lon0 = 126;
      const c = G.render(lon0, sunLL(Date.now()));
      halo(g, 640, 350, 250, "rgba(90,160,255,.4)");
      if (c) g.drawImage(c, 390, 100, 500, 500);
      const P = arcPts(HOME, SGN, 40).map((p) => {
        const q = G.xy(p[0], p[1], lon0, 640, 350, 250);
        if (!q) return null;
        const h = 1 + p[2] * 0.12;
        return [640 + (q[0] - 640) * h, 350 + (q[1] - 350) * h];
      }).filter(Boolean);
      g.strokeStyle = "rgba(251,176,64,.9)";
      g.lineWidth = 4;
      g.setLineDash([12, 10]);
      g.lineDashOffset = -t2 * 30;
      g.beginPath();
      P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
      g.stroke();
      g.setLineDash([]);
      dot(g, G.xy(HOME[0], HOME[1], lon0, 640, 350, 250), "#FF9A2A", 6);
      dot(g, G.xy(SGN[0], SGN[1], lon0, 640, 350, 250), "#FF5A7A", 6);
    },
    e7(g, t2) {
      g.fillStyle = "#07030F";
      g.fillRect(0, 0, 1280, 720);
      stars(g, 120, 23);
      if (!mask) return;
      const lon0 = 125 + Math.sin(t2 * 0.05) * 30, lat0 = -10, cx = 390, cy = 360, R = 290;
      const G = globe("e7", 40, lat0, 0);
      halo(g, cx, cy, R, "rgba(190,90,255,.25)");
      g.fillStyle = "rgba(40,10,70,.55)";
      g.beginPath();
      g.arc(cx, cy, R, 0, 7);
      g.fill();
      for (let la = -84; la <= 84; la += 3) for (let lo = -180; lo < 180; lo += 3 / Math.max(0.25, Math.cos(la * RAD))) {
        const u = Math.floor((lo + 360) % 360 / 360 * MW), v = Math.floor((90 - la) / 180 * MH);
        if (!mask[v * MW + (u + MW / 2) % MW]) continue;
        const q = G.xy(lo, la, lon0, cx, cy, R);
        if (!q) continue;
        g.fillStyle = "rgba(" + Math.round(150 + 105 * q[2]) + "," + Math.round(90 + 120 * (1 - q[2])) + ",255," + (0.3 + 0.7 * q[2]).toFixed(2) + ")";
        g.fillRect(q[0] - 2, q[1] - 2, 4, 4);
      }
      const P = arcPts(HOME, SGN, 50).map((p) => {
        const q = G.xy(p[0], p[1], lon0, cx, cy, R);
        if (!q) return null;
        const h = 1 + p[2] * 0.14;
        return [cx + (q[0] - cx) * h, cy + (q[1] - cy) * h];
      }).filter(Boolean);
      g.strokeStyle = "rgba(120,240,255,.85)";
      g.lineWidth = 3;
      g.shadowColor = "#7CF3FF";
      g.shadowBlur = 12;
      g.beginPath();
      P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
      g.stroke();
      g.shadowBlur = 0;
      if (P.length) {
        const k = Math.floor(t2 * 0.25 % 1 * P.length);
        const pk = P[Math.min(P.length - 1, k)];
        g.fillStyle = "#FFFFFF";
        g.beginPath();
        g.arc(pk[0], pk[1], 6, 0, 7);
        g.fill();
      }
    },
    e8(g, t2) {
      space(g);
      const G = globe("e8", 150, -15, 0), B = beat(), lon0 = 125 + t2 * 2;
      const c = G.render(lon0, sunLL(Date.now()));
      const cx = 390, cy = 360, R = 230;
      const n = 64;
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2, v = B ? B[i % 8] : 0.3 + 0.3 * Math.abs(Math.sin(t2 * 2.2 + i * 0.7) * Math.cos(t2 * 1.1 + i * 0.3)), len = 18 + v * 110;
        g.strokeStyle = "hsl(" + (200 + i / n * 160) + ",90%,65%)";
        g.lineWidth = 7;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * (R + 16), cy + Math.sin(a) * (R + 16));
        g.lineTo(cx + Math.cos(a) * (R + 16 + len), cy + Math.sin(a) * (R + 16 + len));
        g.stroke();
      }
      halo(g, cx, cy, R, "rgba(90,160,255,.45)");
      if (c) g.drawImage(c, cx - R, cy - R, 2 * R, 2 * R);
    },
    moon(g, t2) {
      g.fillStyle = "#02040A";
      g.fillRect(0, 0, 1280, 720);
      stars(g, 220, 29);
      let u = "";
      try {
        const inf = window.TCMoon.info(Date.now());
        u = window.TCMoon.url(560, inf.p != null ? inf.p : (inf.age || 0) / 29.53);
      } catch (e) {
      }
      if (u) {
        if (!D._mi || D._mu !== u) {
          D._mu = u;
          D._mi = new Image();
          D._mi.src = u;
        }
        if (D._mi.complete) {
          const bob = Math.sin(t2 * 0.3) * 6;
          const gl = g.createRadialGradient(390, 360 + bob, 230, 390, 360 + bob, 360);
          gl.addColorStop(0, "rgba(230,230,200,.18)");
          gl.addColorStop(1, "rgba(230,230,200,0)");
          g.fillStyle = gl;
          g.fillRect(0, 0, 800, 720);
          g.drawImage(D._mi, 110, 80 + bob, 560, 560);
        }
      }
    },
    win(g, t2) {
      const E = env();
      const gr = g.createLinearGradient(0, 105, 0, 572);
      if (E.night) {
        gr.addColorStop(0, "#081428");
        gr.addColorStop(1, "#24385A");
      } else if (E.dusk) {
        gr.addColorStop(0, "#36548F");
        gr.addColorStop(1, "#F2A06E");
      } else {
        gr.addColorStop(0, "#3C8FE0");
        gr.addColorStop(1, "#CDE8F7");
      }
      g.fillStyle = gr;
      g.fillRect(115, 105, 613, 467);
      if (E.night) {
        stars(g, 70, 31, 572);
      } else {
        g.fillStyle = "rgba(255,255,255,.9)";
        [[240, 190, 1], [560, 160, 0.7]].forEach(([x, y, s]) => {
          const xx = 115 + (x + t2 * 8 * s) % 700;
          g.beginPath();
          g.ellipse(xx, y, 60 * s, 26 * s, 0, 0, 7);
          g.ellipse(xx + 40 * s, y - 14 * s, 40 * s, 30 * s, 0, 0, 7);
          g.fill();
        });
      }
      const rain = E.k === "rain" || E.k === "storm";
      g.fillStyle = E.night ? "#1C2B22" : "#9CC46A";
      g.beginPath();
      g.moveTo(115, 470);
      g.quadraticCurveTo(300, 430, 450, 455);
      g.quadraticCurveTo(600, 470, 728, 440);
      g.lineTo(728, 572);
      g.lineTo(115, 572);
      g.fill();
      g.fillStyle = E.night ? "#101A14" : "#5F9440";
      g.fillRect(115, 520, 613, 52);
      g.strokeStyle = E.night ? "#0A110C" : "#6B5532";
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(115, 515);
      g.lineTo(728, 505);
      g.stroke();
      for (let x = 130; x < 728; x += 60) g.fillRect(x, 500, 4, 26);
      if (rain) {
        g.strokeStyle = "rgba(200,225,255,.55)";
        g.lineWidth = 2;
        for (let i = 0; i < 80; i++) {
          const x = 115 + (i * 97 + t2 * 220) % 613, y = 105 + (i * 53 + t2 * 520) % 467;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x - 4, y + 16);
          g.stroke();
        }
      }
    },
    dash(g, t2) {
      const E = env();
      const sky = g.createLinearGradient(0, 0, 0, 470);
      if (E.night) {
        sky.addColorStop(0, "#06101F");
        sky.addColorStop(1, "#2A3A5C");
      } else if (E.dusk) {
        sky.addColorStop(0, "#2E4C8A");
        sky.addColorStop(1, "#F4A36E");
      } else {
        sky.addColorStop(0, "#3C8FE0");
        sky.addColorStop(1, "#D9EEF8");
      }
      g.fillStyle = "#0C0E11";
      g.fillRect(0, 0, 1280, 720);
      g.save();
      g.beginPath();
      g.moveTo(115, 30);
      g.lineTo(1165, 30);
      g.lineTo(1280, 500);
      g.lineTo(0, 500);
      g.closePath();
      g.clip();
      g.fillStyle = sky;
      g.fillRect(0, 0, 1280, 500);
      if (E.night) stars(g, 120, 41, 330);
      g.fillStyle = E.night ? "#14201A" : "#8DBA5E";
      g.beginPath();
      g.moveTo(0, 330);
      g.quadraticCurveTo(320, 290, 640, 315);
      g.quadraticCurveTo(960, 335, 1280, 300);
      g.lineTo(1280, 500);
      g.lineTo(0, 500);
      g.fill();
      g.fillStyle = E.night ? "#1E2228" : "#55595F";
      g.beginPath();
      g.moveTo(620, 318);
      g.lineTo(660, 318);
      g.lineTo(980, 500);
      g.lineTo(300, 500);
      g.fill();
      for (let i = 0; i < 6; i++) {
        const p = (i / 6 + t2 * 0.35) % 1, y = 320 + p * p * 180, w = 2 + p * 9, h = 4 + p * 30;
        g.fillStyle = E.night ? "#C9B870" : "#F2F2F2";
        g.fillRect(640 - w / 2, y, w, h);
      }
      if (E.night) {
        const hl = g.createLinearGradient(0, 500, 0, 320);
        hl.addColorStop(0, "rgba(255,240,190,.22)");
        hl.addColorStop(1, "rgba(255,240,190,0)");
        g.fillStyle = hl;
        g.beginPath();
        g.moveTo(640, 320);
        g.lineTo(450, 500);
        g.lineTo(830, 500);
        g.fill();
      }
      const gl = g.createLinearGradient(0, 0, 1280, 500);
      gl.addColorStop(0, "rgba(255,255,255,.16)");
      gl.addColorStop(0.3, "rgba(255,255,255,0)");
      gl.addColorStop(0.7, "rgba(255,255,255,0)");
      gl.addColorStop(1, "rgba(255,255,255,.07)");
      g.fillStyle = gl;
      g.fillRect(0, 0, 1280, 500);
      g.restore();
      g.fillStyle = "#1A1D22";
      g.fillRect(0, 0, 1280, 34);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(130, 0);
      g.lineTo(20, 520);
      g.lineTo(0, 520);
      g.fill();
      g.beginPath();
      g.moveTo(1280, 0);
      g.lineTo(1150, 0);
      g.lineTo(1260, 520);
      g.lineTo(1280, 520);
      g.fill();
      g.fillStyle = "#2A2F36";
      g.beginPath();
      g.roundRect ? g.roundRect(540, 24, 200, 62, 14) : g.rect(540, 24, 200, 62);
      g.fill();
      const dg = g.createLinearGradient(0, 460, 0, 720);
      dg.addColorStop(0, "#3A4048");
      dg.addColorStop(0.2, "#262A30");
      dg.addColorStop(1, "#15181C");
      g.fillStyle = dg;
      g.beginPath();
      g.moveTo(-40, 720);
      g.lineTo(-40, 560);
      g.quadraticCurveTo(640, 400, 1320, 560);
      g.lineTo(1320, 720);
      g.fill();
      g.strokeStyle = "rgba(255,255,255,.12)";
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(-40, 560);
      g.quadraticCurveTo(640, 400, 1320, 560);
      g.stroke();
    }
  };
  const SKY = { d: null };
  const mixC = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgb = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (a == null ? 1 : a) + ")";
  const skyPal = (alt) => {
    const N = [[6, 12, 32], [14, 28, 60], [28, 44, 78]], T = [[40, 60, 120], [236, 140, 90], [255, 205, 150]], Dy = [[46, 128, 224], [124, 190, 240], [214, 236, 250]];
    if (alt <= -0.25) return N;
    if (alt < 0.05) {
      const k = (alt + 0.25) / 0.3;
      return N.map((c, i) => mixC(c, T[i], k));
    }
    if (alt < 0.35) {
      const k = (alt - 0.05) / 0.3;
      return T.map((c, i) => mixC(c, Dy[i], k));
    }
    return Dy;
  };
  const moonPhase = (ms) => {
    const p = (ms / 864e5 - 10957.25 - 6.1) / 29.530588 % 1;
    return p < 0 ? p + 1 : p;
  };
  const CLOUDS = [];
  (function() {
    let r = 77;
    const R = () => {
      r = (r * 9301 + 49297) % 233280;
      return r / 233280;
    };
    for (let L = 0; L < 3; L++) for (let i = 0; i < 10; i++) {
      const puffs = [];
      const n = 4 + Math.floor(R() * 3);
      for (let j = 0; j < n; j++) {
        const mid = 1 - Math.abs(j - (n - 1) / 2) / ((n - 1) / 2 + 0.5);
        puffs.push([(j - (n - 1) / 2) * (24 + R() * 8), -mid * (14 + R() * 12), 16 + mid * 16 + R() * 6]);
      }
      CLOUDS.push({ L, x: R() * 1500 - 110, y: [505, 70, 40][L] + R() * [22, 60, 50][L], s: [0.45, 0.8, 1.15][L] + R() * 0.2, puffs });
    }
  })();
  const drawCloud = (g, c, x, lit, dark, sunX, sunY, a) => {
    g.save();
    g.globalAlpha = a;
    g.translate(x, c.y);
    g.scale(c.s, c.s);
    g.beginPath();
    g.rect(-200, -120, 400, 136);
    g.clip();
    c.puffs.forEach(([px, py, r]) => {
      const ang = Math.atan2(sunY - c.y, sunX - x), hx = px + Math.cos(ang) * r * 0.45, hy = py + Math.sin(ang) * r * 0.45;
      const gr = g.createRadialGradient(hx, hy, r * 0.1, px, py, r * 1.05);
      gr.addColorStop(0, rgb(lit));
      gr.addColorStop(0.65, rgb(mixC(lit, dark, 0.45)));
      gr.addColorStop(1, rgb(dark));
      g.fillStyle = gr;
      g.beginPath();
      g.arc(px, py, r, 0, 7);
      g.fill();
    });
    g.restore();
  };
  const hills = (g, y0, amp, seed, col, t2, sp) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, 720);
    for (let x = 0; x <= 1280; x += 16) {
      const X = x + t2 * sp;
      g.lineTo(x, y0 - amp * (0.5 + 0.3 * Math.sin(X * 4e-3 + seed) + 0.2 * Math.sin(X * 0.011 + seed * 2.3)));
    }
    g.lineTo(1280, 720);
    g.fill();
  };
  const behind = (x, y, r) => x + r > 330 && x - r < 950 && y + r > 150 && y - r < 500 ? 0.3 : 1;
  D.sky3 = (g, t2) => {
    const d = SKY.d || {}, now = /* @__PURE__ */ new Date(), mn = d.H24 != null ? d.H24 * 60 + (+d.M || 0) + now.getSeconds() / 60 : now.getHours() * 60 + now.getMinutes();
    const rise = d.riseMin == null ? 390 : d.riseMin, set = d.setMin == null ? 1170 : d.setMin, dayLen = set - rise;
    const f = (mn - rise) / dayLen, alt = f >= 0 && f <= 1 ? Math.sin(f * Math.PI) : -Math.min(1, Math.min(Math.abs(mn - rise), Math.abs(mn - set + (mn < rise ? -1440 : 0)), Math.abs(mn - set)) / 120);
    const code = d.code || "clear", wet = code === "rain" || code === "storm", cover = code === "clear" || code === "night" ? 0.25 : code === "partly" ? 0.55 : wet ? 1 : code === "fog" ? 0.6 : 0.85;
    let P = skyPal(alt);
    if (wet || code === "cloudy") P = P.map((c) => mixC(c, [110, 118, 130], alt > 0 ? wet ? 0.6 : 0.35 : 0.2));
    const gr = g.createLinearGradient(0, 0, 0, 560);
    gr.addColorStop(0, rgb(P[0]));
    gr.addColorStop(0.6, rgb(P[1]));
    gr.addColorStop(1, rgb(P[2]));
    g.fillStyle = gr;
    g.fillRect(0, 0, 1280, 720);
    const night = alt < -0.05;
    if (alt < 0.1) {
      let r = 31;
      const k = Math.min(1, (0.1 - alt) / 0.35) * (1 - cover * 0.6);
      for (let i = 0; i < 180; i++) {
        r = (r * 9301 + 49297) % 233280;
        const x = r / 233280 * 1280;
        r = (r * 9301 + 49297) % 233280;
        const y = r / 233280 * 460;
        const tw = 0.55 + 0.45 * Math.sin(t2 * (1.5 + i % 5) + i);
        g.globalAlpha = k * tw * (i % 4 === 0 ? 1 : 0.6);
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(x, y, i % 9 === 0 ? 1.7 : 1, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    }
    const fx = Math.max(-0.08, Math.min(1.08, f)), sx = 120 + fx * 1040, sy = 540 - Math.sin(Math.max(0, Math.min(1, fx)) * Math.PI) * 400;
    if (alt > -0.15) {
      const sunCol = alt < 0.2 ? [255, 150, 70] : [255, 236, 170], vis = (wet ? 0.35 : 1) * behind(sx, sy, 50);
      const halo2 = g.createRadialGradient(sx, sy, 10, sx, sy, 260);
      halo2.addColorStop(0, rgb(sunCol, 0.55 * vis));
      halo2.addColorStop(1, rgb(sunCol, 0));
      g.fillStyle = halo2;
      g.beginPath();
      g.arc(sx, sy, 260, 0, 7);
      g.fill();
      const sb = g.createRadialGradient(sx - 12, sy - 12, 4, sx, sy, 48);
      sb.addColorStop(0, rgb([255, 252, 230], vis));
      sb.addColorStop(0.7, rgb(sunCol, vis));
      sb.addColorStop(1, rgb(mixC(sunCol, [230, 110, 30], 0.4), vis));
      g.fillStyle = sb;
      g.beginPath();
      g.arc(sx, sy, 46, 0, 7);
      g.fill();
    }
    const ph = moonPhase(Date.now()), mOff = ph * 1440, mf = ((mn - rise - mOff) % 1440 + 1440) % 1440 / Math.max(600, dayLen);
    if (mf >= 0 && mf <= 1 && Math.abs(ph - 0.5) < 0.47) {
      const mx = 120 + mf * 1040, my = 540 - Math.sin(mf * Math.PI) * 380, R = 34, a = (night ? 1 : 0.45) * behind(mx, my, R);
      g.save();
      g.globalAlpha = a;
      const mh = g.createRadialGradient(mx, my, R, mx, my, R * 3.2);
      mh.addColorStop(0, "rgba(240,236,210,.35)");
      mh.addColorStop(1, "rgba(240,236,210,0)");
      g.fillStyle = mh;
      g.beginPath();
      g.arc(mx, my, R * 3.2, 0, 7);
      g.fill();
      g.beginPath();
      g.arc(mx, my, R, 0, 7);
      g.clip();
      g.fillStyle = "rgba(30,36,60,.55)";
      g.fillRect(mx - R, my - R, R * 2, R * 2);
      const lit2 = Math.cos(ph * 2 * Math.PI), wax = ph < 0.5, south = (window.__wxState && window.__wxState.lat != null ? window.__wxState.lat : -37.7) < 0, right = wax !== south;
      const mb = g.createRadialGradient(mx - 10, my - 10, 4, mx, my, R);
      mb.addColorStop(0, "#FFFDF2");
      mb.addColorStop(1, "#CFC8A8");
      g.fillStyle = mb;
      g.beginPath();
      g.arc(mx, my, R, -Math.PI / 2, Math.PI / 2, !right);
      g.ellipse(mx, my, Math.abs(lit2) * R, R, 0, Math.PI / 2, -Math.PI / 2, lit2 > 0 ? !right : right);
      g.fill();
      g.fillStyle = "rgba(150,140,110,.25)";
      [[-10, -8, 7], [8, 6, 9], [-4, 14, 5]].forEach(([u, v, r]) => {
        g.beginPath();
        g.arc(mx + u, my + v, r, 0, 7);
        g.fill();
      });
      g.restore();
    }
    const haze = rgb(P[2]), dayK = Math.max(0, Math.min(1, alt * 3 + 0.3));
    hills(g, 560, 70, 1, rgb(mixC(mixC([60, 90, 110], [14, 22, 36], 1 - dayK), P[2], 0.55)), t2, 4);
    const lit = night ? [120, 132, 160] : alt < 0.2 ? [255, 214, 180] : wet ? [200, 205, 212] : [255, 255, 255], dark = night ? [40, 48, 72] : wet ? [92, 100, 112] : alt < 0.2 ? [150, 110, 130] : [176, 194, 214];
    CLOUDS.forEach((c, i) => {
      if (i % 10 >= Math.round(cover * [9, 6, 4][c.L])) return;
      const sp = [6, 12, 22][c.L], w = 1500;
      const x = ((c.x + t2 * sp) % w + w) % w - 110;
      drawCloud(g, c, x, lit, dark, sx, sy, [0.7, 0.85, 0.97][c.L]);
    });
    hills(g, 610, 60, 4, rgb(mixC(mixC([47, 90, 70], [10, 20, 32], 1 - dayK), P[2], 0.25)), t2, 9);
    hills(g, 670, 50, 7, rgb(mixC([33, 64, 47], [6, 13, 22], 1 - dayK)), t2, 16);
    if (wet) {
      g.strokeStyle = "rgba(200,220,240,.45)";
      g.lineWidth = 1.6;
      let r = 9;
      g.beginPath();
      for (let i = 0; i < 140; i++) {
        r = (r * 9301 + 49297) % 233280;
        const x0 = r / 233280 * 1340;
        const y0 = (r % 720 + t2 * 900 * (0.8 + i % 3 * 0.2)) % 760 - 40;
        g.moveTo(x0, y0);
        g.lineTo(x0 - 8, y0 + 26);
      }
      g.stroke();
    }
    if (code === "storm" && Math.sin(t2 * 0.7) > 0.985) {
      g.fillStyle = "rgba(255,255,255,.35)";
      g.fillRect(0, 0, 1280, 720);
    }
    if (code === "fog") {
      const fg = g.createLinearGradient(0, 300, 0, 720);
      fg.addColorStop(0, rgb(P[2], 0));
      fg.addColorStop(1, rgb(P[2], 0.85));
      g.fillStyle = fg;
      g.fillRect(0, 300, 1280, 420);
    }
  };
  const skyOld = S.sky;
  if (skyOld) {
    S.sky = (d) => {
      SKY.d = d;
      const h = skyOld(d);
      return '<canvas class="i5cv" data-k="sky3" width="1280" height="720"></canvas>' + h.replace(/^<svg[\s\S]*?<\/svg>/, "");
    };
  }
  const hiK = () => {
    const L = document.getElementById("tcidleL");
    if (!L || document.body.classList.contains("idle38pv")) return 1;
    const w = L.clientWidth || innerWidth, h = L.clientHeight || innerHeight;
    const k = Math.min(w / 1280, h / 720) * (window.devicePixelRatio || 1);
    return lite() ? 1 : Math.max(1, Math.min(2, Math.round(k * 4) / 4));
  };
  let last = 0, t = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    cloudShift = now / 1e3 * 0.15;
    const cs = document.querySelectorAll("#tcidle canvas.i5cv");
    if (!cs.length) {
      last = now;
      return;
    }
    const step = lite() ? 200 : 110;
    if (now - last < step) return;
    t += Math.min(0.3, (now - last) / 1e3);
    last = now;
    const K = hiK();
    cs.forEach((c) => {
      const k = c.getAttribute("data-k");
      if (c.__K !== K) {
        c.__K = K;
        c.width = Math.round(1280 * K);
        c.height = Math.round(720 * K);
        c.__done = 0;
      }
      if (k === "stars" && c.__done) return;
      const g = c.getContext("2d");
      g.setTransform(K, 0, 0, K, 0, 0);
      try {
        (D[k] || D.stars)(g, t);
        if (k === "stars") c.__done = 1;
      } catch (e) {
      }
    });
  }
  requestAnimationFrame(loop);
  setInterval(() => {
    const box = document.getElementById("tcidle");
    if (!box) return;
    const now = /* @__PURE__ */ new Date(), s = now.getSeconds(), m = now.getMinutes(), h = now.getHours() % 12;
    const se = document.getElementById("i5sec");
    if (se) se.textContent = P2(s);
    const sh = document.getElementById("i5sh");
    if (sh) {
      sh.style.transform = "rotate(" + s * 6 + "deg)";
      const mh = document.getElementById("i5mh");
      if (mh) mh.style.transform = "rotate(" + (m * 6 + s * 0.1) + "deg)";
      const hh = document.getElementById("i5hh");
      if (hh) hh.style.transform = "rotate(" + (h * 30 + m * 0.5) + "deg)";
    }
  }, 1e3);
  let lastP = null;
  setInterval(() => {
    const L = window.__lastLive;
    if (!L || L.lat == null) return;
    const day = (/* @__PURE__ */ new Date()).toDateString();
    let o;
    try {
      o = JSON.parse(localStorage.getItem("tc-kmday") || "{}");
    } catch (e) {
      o = {};
    }
    if (o.d !== day) o = { d: day, km: 0 };
    if (lastP && (L.speed || 0) > 3) {
      const dx = (L.lon - lastP[1]) * 111.32 * Math.cos(L.lat * RAD), dy = (L.lat - lastP[0]) * 110.57, k = Math.sqrt(dx * dx + dy * dy);
      if (k < 2) o.km += k;
    }
    lastP = [L.lat, L.lon];
    try {
      localStorage.setItem("tc-kmday", JSON.stringify(o));
    } catch (e) {
    }
  }, 5e3);
})();
