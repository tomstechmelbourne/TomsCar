(function() {
  const S = window.__TCIdleS, esc = window.__TCIdleEsc;
  if (!S) return;
  const BG = window.__TCIdleBG || {};
  const KINDS = ["w3win", "w3globe", "w3city", "w3num", "w3isle", "w3house", "w3card"];
  KINDS.forEach((k) => {
    BG[k] = "#16324A";
  });
  const CSS = "\n#tcidle .w3cv{position:absolute;left:0;top:0;width:1280px;height:720px}\n#tcidle .w3t{position:absolute;font-family:Overpass,sans-serif;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.45)}\n#tcidle .w3t .tm{font-weight:300;line-height:.9;letter-spacing:2px}\n#tcidle .w3t .dt{font-size:26px;margin-top:10px}\n#tcidle .w3t .wx{font-size:22px;margin-top:8px;opacity:.95}\n#tcidle .w3dash{left:0;right:0;bottom:70px;text-align:center}\n#tcidle .w3dash .tm{font-size:120px;color:#E9F3FF;text-shadow:0 0 18px rgba(110,190,255,.55),0 2px 0 #5d7a95}\n#tcidle .w3card{left:120px;top:110px;width:1040px;height:470px;border-radius:44px;background:linear-gradient(160deg,rgba(255,255,255,.28),rgba(255,255,255,.08));box-shadow:inset 0 2px 0 rgba(255,255,255,.45),inset 0 -6px 14px rgba(0,0,0,.18),0 24px 50px rgba(0,0,0,.30)}\n";
  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);
  const EN = (d) => d.lang === "en";
  const DIR_VI = ["B\u1EAFc", "\u0110\xF4ng B\u1EAFc", "\u0110\xF4ng", "\u0110\xF4ng Nam", "Nam", "T\xE2y Nam", "T\xE2y", "T\xE2y B\u1EAFc"], DIR_EN = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const windTxt = (d) => {
    const w = window.__wxState || {};
    const k = Math.round(w.windKmh || 0);
    if (!k) return "";
    const i = Math.round(((w.wdir || 0) % 360 + 360) % 360 / 45) % 8;
    return EN(d) ? "Wind " + k + " km/h from " + DIR_EN[i] : "Gi\xF3 " + DIR_VI[i] + " " + k + " km/g";
  };
  const txt = (d, cls, pos, big) => '<div class="w3t ' + cls + '" style="' + pos + '"><div class="tm" style="font-size:' + big + 'px">' + esc(d.H) + ":" + esc(d.M) + '</div><div class="dt">' + esc(d.date) + (d.lunarShort ? " \xB7 " + esc(d.lunarShort) : "") + '</div><div class="wx">' + esc(d.temp) + " \xB7 " + esc(d.desc) + (d.place ? " \xB7 " + esc(d.place) : "") + "</div>" + (windTxt(d) ? '<div class="wx" style="font-size:18px">' + esc(windTxt(d)) + "</div>" : "") + (d.appt ? '<div class="wx" style="font-size:19px">' + (EN(d) ? "Appointment " : "L\u1ECBch h\u1EB9n ") + esc(d.appt) + "</div>" : "") + "</div>";
  const cv = (k) => '<canvas class="w3cv" data-k="' + k + '" width="1280" height="720" aria-hidden="true"></canvas>';
  S.w3win = (d) => cv("win") + '<div class="w3t w3dash"><div class="tm">' + esc(d.H) + ":" + esc(d.M) + '</div><div class="dt" style="font-size:22px">' + esc(d.date) + " \xB7 " + esc(d.temp) + " \xB7 " + esc(d.desc) + (d.place ? " \xB7 " + esc(d.place) : "") + "</div></div>";
  S.w3globe = (d) => cv("globe") + txt(d, "", "left:70px;top:90px", 130);
  S.w3city = (d) => cv("city") + txt(d, "", "left:70px;top:60px", 150);
  S.w3num = (d) => cv("num") + '<div class="w3t" style="left:0;right:0;top:470px;text-align:center"><div class="dt" style="font-size:28px">' + esc(d.date) + (d.lunarShort ? " \xB7 " + esc(d.lunarShort) : "") + '</div><div class="wx">' + esc(d.temp) + " \xB7 " + esc(d.desc) + (d.place ? " \xB7 " + esc(d.place) : "") + (windTxt(d) ? " \xB7 " + esc(windTxt(d)) : "") + "</div></div>";
  S.w3isle = (d) => cv("isle") + txt(d, "", "left:70px;top:70px", 130);
  S.w3house = (d) => cv("house") + txt(d, "", "left:70px;top:70px;" + (d.night ? "" : "color:#22313D;text-shadow:0 1px 0 rgba(255,255,255,.6)"), 110);
  S.w3card = (d) => cv("card") + '<div class="w3t w3card"></div><div class="w3t" style="left:560px;top:150px"><div class="tm" style="font-size:150px">' + esc(d.H) + ":" + esc(d.M) + '</div><div class="dt">' + esc(d.date) + (d.lunarShort ? " \xB7 " + esc(d.lunarShort) : "") + '</div><div class="wx" style="font-size:40px;font-weight:600;margin-top:14px">' + esc(d.temp) + ' <span style="font-size:24px;font-weight:400">' + esc(d.desc) + '</span></div><div class="wx">' + esc(d.hilo || "") + (d.rainP ? " \xB7 " + esc(d.rainP) : "") + (d.place ? " \xB7 " + esc(d.place) : "") + "</div>" + (windTxt(d) ? '<div class="wx" style="font-size:19px">' + esc(windTxt(d)) + "</div>" : "") + "</div>";
  if (window.TCIdle && window.TCIdle.styles) window.TCIdle.styles.push.apply(window.TCIdle.styles, KINDS);
  const env = () => {
    const w = window.__wxState || {}, k = w.kind || "cloudy", now = Date.now(), ll = window.__skyLL || [w.lat || -37.74, w.lon || 144.73];
    let sun = { alt: 30, az: 0 };
    try {
      if (window.TCMoon) sun = window.TCMoon.sunPos(now, ll[0], ll[1]);
    } catch (e) {
    }
    let moon = { alt: 20, az: 300 };
    try {
      if (window.TCMoon) moon = window.TCMoon.pos(now, ll[0], ll[1]);
    } catch (e) {
    }
    const night = sun.alt < -6, dusk = !night && sun.alt < 6;
    const rain = k === "storm" ? 1 : k === "rain" ? Math.max(0.55, Math.min(1, 0.5 + (w.mm || 0) / 6)) : k === "drizzle" ? 0.3 : 0;
    const cloud = w.cloud != null ? w.cloud / 100 : k === "clear" || k === "night" ? 0.1 : k === "cloudy" ? 0.6 : k === "fog" ? 0.8 : 0.9;
    const toward = ((w.wdir == null ? 270 : w.wdir) + 180) % 360 * Math.PI / 180;
    const wind = Math.max(0, w.windKmh || 0);
    return { k, night, dusk, sun, moon, rain, cloud, fog: k === "fog", storm: k === "storm", wind, wx: Math.sin(toward), lite: document.body.classList.contains("fx-lite") || !!window.__skyLite };
  };
  const skyCols = (E) => {
    const o = Math.min(1, E.cloud * 1.1) * (E.rain || E.fog ? 1 : 0.6);
    let top, bot;
    if (E.night) {
      top = [16, 38, 70];
      bot = [34, 64, 102];
    } else if (E.dusk) {
      top = [54, 84, 150];
      bot = [246, 160, 110];
    } else {
      top = [58, 132, 226];
      bot = [168, 210, 246];
    }
    const grey = E.night ? [44, 58, 76] : [150, 162, 176];
    const mx = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * o));
    return [mx(top, grey), mx(bot, grey.map((v) => v + 20))];
  };
  const rgb = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (a == null ? 1 : a) + ")";
  const fillSky = (g, x, y, w, h, E) => {
    const [t2, b] = skyCols(E);
    const gr = g.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, rgb(t2));
    gr.addColorStop(1, rgb(b));
    g.fillStyle = gr;
    g.fillRect(x, y, w, h);
  };
  const bodyXY = (p, x, y, w, h) => {
    const a = (p.az % 360 + 360) % 360;
    const s = Math.sin(a * Math.PI / 180);
    return [x + w / 2 + s * w * 0.42, y + h * 0.85 - Math.max(-0.1, Math.min(1, p.alt / 70)) * h * 0.75];
  };
  let moonImg = null, moonKey = "";
  const moonPic = () => {
    try {
      if (!window.TCMoon) return null;
      const inf = window.TCMoon.info(Date.now());
      if (inf && inf.lit != null && inf.lit < 12) return null;
      const p = inf && inf.p != null ? inf.p : (inf && inf.age || 0) / 29.53;
      const k = p.toFixed(2);
      if (k !== moonKey) {
        moonKey = k;
        moonImg = new Image();
        moonImg.src = window.TCMoon.url(160, p);
      }
      return moonImg;
    } catch (e) {
      return null;
    }
  };
  const drawSunMoon = (g, x, y, w, h, E) => {
    if (!E.night && E.cloud < 0.85) {
      const [sx, sy] = bodyXY(E.sun, x, y, w, h);
      const rg = g.createRadialGradient(sx, sy, 4, sx, sy, 90);
      rg.addColorStop(0, "rgba(255,244,200," + (0.95 - E.cloud * 0.5) + ")");
      rg.addColorStop(0.25, "rgba(255,220,140," + (0.5 - E.cloud * 0.3) + ")");
      rg.addColorStop(1, "rgba(255,220,140,0)");
      g.fillStyle = rg;
      g.beginPath();
      g.arc(sx, sy, 90, 0, 7);
      g.fill();
      g.fillStyle = "rgba(255,248,220," + (1 - E.cloud * 0.6) + ")";
      g.beginPath();
      g.arc(sx, sy, 26, 0, 7);
      g.fill();
    }
    if (E.night) {
      const m = moonPic();
      if (m && m.complete && E.moon.alt > -2) {
        const [mx, my] = bodyXY(E.moon, x, y, w, h);
        g.globalAlpha = Math.max(0.25, 1 - E.cloud * 0.7);
        g.drawImage(m, mx - 34, my - 34, 68, 68);
        g.globalAlpha = 1;
      }
    }
  };
  const P = {};
  const stars = (g, x, y, w, h, E, t2) => {
    if (!E.night || E.cloud > 0.75) return;
    const L = P.st || (P.st = Array.from({ length: 70 }, () => [Math.random(), Math.random() * 0.6, Math.random() * 1.3 + 0.4, Math.random() * 6]));
    L.forEach((s) => {
      g.fillStyle = "rgba(255,255,255," + (0.45 + 0.35 * Math.sin(t2 * 1.3 + s[3])) * (1 - E.cloud) + ")";
      g.fillRect(x + s[0] * w, y + s[1] * h, s[2], s[2]);
    });
  };
  const clouds = (g, x, y, w, h, E, t2, key, dark) => {
    const n = Math.round(2 + E.cloud * 7) - (E.lite ? 2 : 0);
    const L = P[key] || (P[key] = Array.from({ length: 10 }, (_, i) => ({ u: Math.random(), v: Math.random() * 0.5, s: 0.6 + Math.random() * 0.8 })));
    const sp = (6 + E.wind * 1.6) * (E.wx >= 0 ? 1 : -1) / 1e3;
    for (let i = 0; i < Math.min(n, L.length); i++) {
      const c = L[i];
      c.u += sp * c.s * (E.lite ? 2 : 1) * 0.05;
      if (c.u > 1.25) c.u = -0.25;
      if (c.u < -0.25) c.u = 1.25;
      const cx = x + c.u * w, cy = y + c.v * h * 0.8 + 20, r = 46 * c.s * (w / 1280 + 0.4);
      const shade = dark ? 0.55 : E.rain ? 0.72 : E.night ? 0.42 : 0.95;
      const col = E.night ? [120, 140, 170] : [Math.round(255 * shade), Math.round(255 * shade), Math.round(258 * shade)];
      g.fillStyle = rgb(col, E.night ? 0.55 : 0.88);
      g.beginPath();
      g.ellipse(cx, cy, r * 1.6, r * 0.62, 0, 0, 7);
      g.ellipse(cx - r * 0.7, cy + r * 0.12, r * 0.9, r * 0.5, 0, 0, 7);
      g.ellipse(cx + r * 0.6, cy - r * 0.2, r, r * 0.65, 0, 0, 7);
      g.fill();
    }
  };
  const rainFall = (g, x, y, w, h, E, key, ground) => {
    if (!E.rain) return;
    const N = Math.round((E.lite ? 60 : 150) * E.rain);
    const L = P[key] || (P[key] = []);
    while (L.length < N) L.push({ u: Math.random(), v: Math.random(), s: 0.7 + Math.random() * 0.6 });
    L.length = N;
    const slant = E.wx * Math.min(0.6, E.wind / 50);
    g.strokeStyle = E.night ? "rgba(190,210,235,.55)" : "rgba(225,238,250,.7)";
    g.lineWidth = 1.4;
    g.beginPath();
    L.forEach((p) => {
      p.v += 0.022 * p.s * (E.lite ? 2 : 1);
      p.u += slant * 6e-3;
      if (p.v > 1) {
        p.v = 0;
        p.u = Math.random();
      }
      if (p.u > 1) p.u -= 1;
      if (p.u < 0) p.u += 1;
      const px = x + p.u * w, py = y + p.v * (ground || h);
      g.moveTo(px, py);
      g.lineTo(px - slant * 14, py - 14 * p.s);
    });
    g.stroke();
  };
  const fogBands = (g, x, y, w, h, E, t2) => {
    if (!E.fog && !(E.k === "drizzle")) return;
    const a = E.fog ? 0.38 : 0.16;
    for (let i = 0; i < 4; i++) {
      const yy = y + h * (0.35 + i * 0.16), off = Math.sin(t2 * 0.15 + i) * 60;
      const gr = g.createLinearGradient(0, yy - 50, 0, yy + 50);
      gr.addColorStop(0, "rgba(230,236,242,0)");
      gr.addColorStop(0.5, "rgba(230,236,242," + a + ")");
      gr.addColorStop(1, "rgba(230,236,242,0)");
      g.fillStyle = gr;
      g.fillRect(x + off - 80, yy - 50, w + 160, 100);
    }
  };
  let flashT = 0;
  const lightning = (g, x, y, w, h, E, t2) => {
    if (!E.storm) return;
    if (Math.random() < 4e-3 && t2 - flashT > 4) flashT = t2;
    const f = t2 - flashT;
    if (f < 0.25) {
      g.fillStyle = "rgba(235,240,255," + 0.45 * (1 - f / 0.25) + ")";
      g.fillRect(x, y, w, h);
    }
  };
  const skyline = (g, x, base, w, E, scale, seed) => {
    const L = P["sk" + seed] || (P["sk" + seed] = (() => {
      const a = [];
      let px = 0;
      let r = seed * 9301 + 49297;
      const rnd = () => {
        r = (r * 9301 + 49297) % 233280;
        return r / 233280;
      };
      while (px < 1) {
        const bw = 0.025 + rnd() * 0.05, bh = 0.18 + rnd() * 0.6 * (Math.abs(px - 0.5) < 0.2 ? 1.4 : 1);
        a.push([px, bw, bh, rnd()]);
        px += bw + 4e-3;
      }
      return a;
    })());
    L.forEach((b) => {
      const bx = x + b[0] * w, bw = b[1] * w, bh = b[2] * 300 * scale, top = base - bh;
      const day = !E.night;
      const c = day ? [62 + b[3] * 30, 86 + b[3] * 30, 112 + b[3] * 30] : [26 + b[3] * 18, 44 + b[3] * 18, 70 + b[3] * 18];
      const gr = g.createLinearGradient(bx, 0, bx + bw, 0);
      gr.addColorStop(0, rgb(c.map((v) => v + 28)));
      gr.addColorStop(0.55, rgb(c));
      gr.addColorStop(1, rgb(c.map((v) => v - 14)));
      g.fillStyle = gr;
      g.fillRect(bx, top, bw, bh);
      if (b[3] > 0.82) {
        g.fillStyle = rgb(c);
        g.fillRect(bx + bw / 2 - 1.5, top - 40 * scale, 3, 40 * scale);
      }
      if (E.night || E.rain) {
        g.fillStyle = "rgba(255,214,120," + (E.night ? 0.85 : 0.35) + ")";
        for (let yy = top + 8; yy < base - 8; yy += 12 * scale) for (let xx = bx + 4; xx < bx + bw - 4; xx += 9 * scale) if ((xx * 7 + yy * 13 + b[3] * 100 | 0) % 5 === 0) g.fillRect(xx, yy, 3 * scale, 4 * scale);
      }
    });
  };
  const D = {
    win(g, E, t2) {
      fillSky(g, 0, 0, 1280, 470, E);
      stars(g, 0, 0, 1280, 300, E, t2);
      drawSunMoon(g, 0, 0, 1280, 470, E);
      clouds(g, 0, 0, 1280, 300, E, t2, "cw");
      g.fillStyle = E.night ? "#24384A" : "#6E8A6A";
      g.beginPath();
      g.moveTo(0, 420);
      g.quadraticCurveTo(320, 360, 640, 400);
      g.quadraticCurveTo(960, 350, 1280, 410);
      g.lineTo(1280, 720);
      g.lineTo(0, 720);
      g.fill();
      g.fillStyle = E.night ? "#2E3640" : "#5A6168";
      g.beginPath();
      g.moveTo(560, 400);
      g.lineTo(720, 400);
      g.lineTo(1100, 720);
      g.lineTo(180, 720);
      g.fill();
      g.strokeStyle = "rgba(255,255,255,.75)";
      g.lineWidth = 5;
      g.setLineDash([30, 26]);
      g.lineDashOffset = -(t2 * 40 % 56);
      g.beginPath();
      g.moveTo(640, 402);
      g.lineTo(640, 720);
      g.stroke();
      g.setLineDash([]);
      rainFall(g, 0, 0, 1280, 520, E, "rw", 520);
      fogBands(g, 0, 0, 1280, 520, E, t2);
      lightning(g, 0, 0, 1280, 520, E, t2);
      const G = P.gl || (P.gl = []);
      if (E.rain && G.length < (E.lite ? 40 : 90) * E.rain && Math.random() < 0.6) G.push({ x: Math.random() * 1280, y: Math.random() * 520, r: 2 + Math.random() * 5, v: 0 });
      const wp = E.rain ? t2 % 3.2 / 3.2 : -1, ang = wp >= 0 && wp < 0.5 ? Math.sin(wp * 2 * Math.PI) * 1.9 : 0;
      for (let i = G.length - 1; i >= 0; i--) {
        const d0 = G[i];
        if (d0.r > 5) {
          d0.v += 0.05;
          d0.y += d0.v;
        }
        const wiped = wp >= 0 && wp < 0.5 && [[380, 700], [900, 700]].some(([px, py]) => {
          const a = Math.atan2(d0.x - px, py - d0.y);
          return Math.abs(a - (ang - 0.95)) < 0.12 && Math.hypot(d0.x - px, d0.y - py) < 560;
        });
        if (wiped || d0.y > 560 || !E.rain && Math.random() < 0.02) {
          G.splice(i, 1);
          continue;
        }
        const rg = g.createRadialGradient(d0.x - d0.r * 0.3, d0.y - d0.r * 0.3, 0.5, d0.x, d0.y, d0.r);
        rg.addColorStop(0, "rgba(255,255,255,.85)");
        rg.addColorStop(0.6, "rgba(200,220,240,.25)");
        rg.addColorStop(1, "rgba(40,60,80,.35)");
        g.fillStyle = rg;
        g.beginPath();
        g.arc(d0.x, d0.y, d0.r, 0, 7);
        g.fill();
      }
      if (E.fog || E.k === "drizzle") {
        g.fillStyle = "rgba(225,232,238," + (E.fog ? 0.28 : 0.14) + ")";
        g.fillRect(0, 0, 1280, 560);
      }
      if (E.rain) [[380, 700], [900, 700]].forEach(([px, py]) => {
        g.save();
        g.translate(px, py);
        g.rotate(ang - 0.95);
        g.strokeStyle = "#1E262D";
        g.lineWidth = 7;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -540);
        g.stroke();
        g.strokeStyle = "#3B4650";
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(0, -60);
        g.lineTo(0, -530);
        g.stroke();
        g.restore();
      });
      g.fillStyle = "#2B3640";
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(150, 0);
      g.lineTo(40, 560);
      g.lineTo(0, 560);
      g.fill();
      g.beginPath();
      g.moveTo(1280, 0);
      g.lineTo(1130, 0);
      g.lineTo(1240, 560);
      g.lineTo(1280, 560);
      g.fill();
      g.fillStyle = "#34414C";
      g.fillRect(0, 0, 1280, 26);
      const dg = g.createLinearGradient(0, 540, 0, 720);
      dg.addColorStop(0, "#3E4C58");
      dg.addColorStop(0.2, "#2E3943");
      dg.addColorStop(1, "#25303A");
      g.fillStyle = dg;
      g.beginPath();
      g.moveTo(0, 560);
      g.quadraticCurveTo(640, 500, 1280, 560);
      g.lineTo(1280, 720);
      g.lineTo(0, 720);
      g.fill();
      g.fillStyle = "rgba(80,140,200,.18)";
      g.beginPath();
      g.roundRect ? g.roundRect(420, 560, 440, 120, 22) : g.rect(420, 560, 440, 120);
      g.fill();
    },
    globe(g, E, t2) {
      const bg = g.createRadialGradient(640, 300, 80, 640, 360, 820);
      bg.addColorStop(0, E.night ? "#24476A" : "#3E7DC8");
      bg.addColorStop(1, E.night ? "#132C46" : "#1F4F86");
      g.fillStyle = bg;
      g.fillRect(0, 0, 1280, 720);
      const cx = 900, cy = 300, R = 240;
      g.save();
      g.beginPath();
      g.arc(cx, cy, R, 0, 7);
      g.clip();
      fillSky(g, cx - R, cy - R, 2 * R, 2 * R, E);
      stars(g, cx - R, cy - R, 2 * R, R, E, t2);
      drawSunMoon(g, cx - R, cy - R, 2 * R, 2 * R * 0.8, E);
      clouds(g, cx - R, cy - R, 2 * R, R, E, t2, "cg");
      skyline(g, cx - R, cy + R * 0.55, 2 * R, E, 0.55, 3);
      g.fillStyle = E.night ? "#29445A" : "#5F8F5A";
      g.fillRect(cx - R, cy + R * 0.55, 2 * R, R);
      rainFall(g, cx - R, cy - R, 2 * R, 2 * R, E, "rg", R * 1.55);
      fogBands(g, cx - R, cy - R, 2 * R, 2 * R, E, t2);
      lightning(g, cx - R, cy - R, 2 * R, 2 * R, E, t2);
      g.restore();
      const hl = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      hl.addColorStop(0, "rgba(255,255,255,.45)");
      hl.addColorStop(0.35, "rgba(255,255,255,.06)");
      hl.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = hl;
      g.beginPath();
      g.arc(cx, cy, R, 0, 7);
      g.fill();
      g.strokeStyle = "rgba(255,255,255,.7)";
      g.lineWidth = 3;
      g.beginPath();
      g.arc(cx, cy, R, 0, 7);
      g.stroke();
      g.strokeStyle = "rgba(255,255,255,.55)";
      g.lineWidth = 8;
      g.lineCap = "round";
      g.beginPath();
      g.arc(cx, cy, R - 26, 3.5, 4.3);
      g.stroke();
      const bs = g.createLinearGradient(0, cy + R - 20, 0, cy + R + 90);
      bs.addColorStop(0, "#C9D3DA");
      bs.addColorStop(0.5, "#8C9AA5");
      bs.addColorStop(1, "#5E6B75");
      g.fillStyle = bs;
      g.beginPath();
      g.moveTo(cx - 170, cy + R + 80);
      g.lineTo(cx - 120, cy + R - 14);
      g.lineTo(cx + 120, cy + R - 14);
      g.lineTo(cx + 170, cy + R + 80);
      g.fill();
      g.fillStyle = "rgba(0,0,0,.18)";
      g.beginPath();
      g.ellipse(cx, cy + R + 86, 230, 18, 0, 0, 7);
      g.fill();
    },
    city(g, E, t2) {
      fillSky(g, 0, 0, 1280, 720, E);
      stars(g, 0, 0, 1280, 400, E, t2);
      drawSunMoon(g, 0, 0, 1280, 600, E);
      clouds(g, 0, 0, 1280, 380, E, t2, "cc");
      skyline(g, 0, 560, 1280, E, 1.15, 7);
      const wg = g.createLinearGradient(0, 560, 0, 720);
      wg.addColorStop(0, E.night ? "#1E3954" : "#4F7FA8");
      wg.addColorStop(1, E.night ? "#16304A" : "#2F5B85");
      g.fillStyle = wg;
      g.fillRect(0, 560, 1280, 160);
      g.save();
      g.globalAlpha = 0.22;
      g.translate(0, 1120);
      g.scale(1, -1);
      skyline(g, 0, 560, 1280, E, 1.15, 7);
      g.restore();
      g.strokeStyle = "rgba(255,255,255,.12)";
      for (let i = 0; i < 8; i++) {
        const yy = 575 + i * 18, o = Math.sin(t2 * 0.8 + i) * 30;
        g.beginPath();
        g.moveTo(o, yy);
        g.lineTo(1280 + o, yy);
        g.stroke();
      }
      rainFall(g, 0, 0, 1280, 720, E, "rc", 720);
      fogBands(g, 0, 0, 1280, 720, E, t2);
      lightning(g, 0, 0, 1280, 720, E, t2);
    },
    num(g, E, t2) {
      fillSky(g, 0, 0, 1280, 720, E);
      stars(g, 0, 0, 1280, 300, E, t2);
      drawSunMoon(g, 0, 0, 1280, 420, E);
      clouds(g, 0, 0, 1280, 260, E, t2, "cn");
      g.fillStyle = E.night ? "#2C4A3E" : "#7FA36B";
      g.fillRect(0, 430, 1280, 290);
      const fl = g.createLinearGradient(0, 430, 0, 720);
      fl.addColorStop(0, "rgba(255,255,255,.12)");
      fl.addColorStop(1, "rgba(0,0,0,.12)");
      g.fillStyle = fl;
      g.fillRect(0, 430, 1280, 290);
      const tm = P.tm || "";
      const d = /* @__PURE__ */ new Date(), s = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
      P.tm = s;
      g.font = "300 250px Overpass, sans-serif";
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      const x = 640, y = 420;
      const src = E.night ? E.moon : E.sun, az = (src.az % 360 + 360) % 360, sx = -Math.sin(az * Math.PI / 180) * 60, sl = Math.max(0.2, 1 - Math.max(0, src.alt) / 70);
      g.save();
      try {
        g.filter = "blur(6px)";
      } catch (e) {
      }
      g.transform(1, 0, sx / 100, 0.32 * sl + 0.08, 0, y * (1 - (0.32 * sl + 0.08)));
      g.fillStyle = "rgba(20,40,40," + (E.night ? 0.16 : 0.24 - E.cloud * 0.16) + ")";
      g.fillText(s, x + 10, y + 6);
      g.restore();
      for (let i = 14; i > 0; i--) {
        g.fillStyle = "rgba(" + (120 + i * 4) + "," + (170 + i * 3) + "," + (210 + i * 2) + ",0.9)";
        g.fillText(s, x + i * 0.8, y + i * 0.6);
      }
      const gg = g.createLinearGradient(0, y - 200, 0, y);
      gg.addColorStop(0, "rgba(255,255,255,.95)");
      gg.addColorStop(0.48, "rgba(220,240,255,.75)");
      gg.addColorStop(0.52, "rgba(160,205,240,.6)");
      gg.addColorStop(1, "rgba(230,246,255,.85)");
      g.fillStyle = gg;
      g.fillText(s, x, y);
      g.strokeStyle = "rgba(255,255,255,.85)";
      g.lineWidth = 2;
      g.strokeText(s, x, y);
      rainFall(g, 0, 0, 1280, 720, E, "rn", 430);
      if (E.rain) {
        const Sp = P.sp || (P.sp = []);
        if (Math.random() < 0.5 * E.rain) Sp.push({ x: 300 + Math.random() * 680, y: 235 + Math.random() * 12, a: 0 });
        for (let i = Sp.length - 1; i >= 0; i--) {
          const p = Sp[i];
          p.a += 0.08;
          if (p.a > 1) {
            Sp.splice(i, 1);
            continue;
          }
          g.strokeStyle = "rgba(235,245,255," + (1 - p.a) + ")";
          g.beginPath();
          g.arc(p.x, p.y, 3 + p.a * 10, Math.PI, 0);
          g.stroke();
        }
      }
      fogBands(g, 0, 0, 1280, 720, E, t2);
      lightning(g, 0, 0, 1280, 720, E, t2);
    },
    isle(g, E, t2) {
      fillSky(g, 0, 0, 1280, 720, E);
      stars(g, 0, 0, 1280, 400, E, t2);
      drawSunMoon(g, 0, 0, 1280, 560, E);
      clouds(g, 0, 0, 1280, 500, E, t2, "ci");
      const cx = 860, cy = 360 + Math.sin(t2 * 0.6) * 8;
      g.fillStyle = E.night ? "#4E3F36" : "#8A6A4E";
      g.beginPath();
      g.moveTo(cx - 230, cy);
      g.quadraticCurveTo(cx - 120, cy + 200, cx, cy + 260);
      g.quadraticCurveTo(cx + 120, cy + 200, cx + 230, cy);
      g.fill();
      g.fillStyle = E.night ? "#3A5A46" : "#69A35A";
      g.beginPath();
      g.ellipse(cx, cy, 236, 48, 0, 0, 7);
      g.fill();
      g.fillStyle = "rgba(255,255,255,.12)";
      g.beginPath();
      g.ellipse(cx - 40, cy - 14, 160, 22, 0, 0, 7);
      g.fill();
      g.fillStyle = E.night ? "#C9C1B4" : "#F1EADF";
      g.fillRect(cx - 120, cy - 110, 130, 90);
      g.fillStyle = E.night ? "#7A3B32" : "#B8523F";
      g.beginPath();
      g.moveTo(cx - 135, cy - 108);
      g.lineTo(cx - 55, cy - 170);
      g.lineTo(cx + 25, cy - 108);
      g.fill();
      g.fillStyle = E.night ? "#FFD27A" : "#7FB6E0";
      g.fillRect(cx - 98, cy - 88, 34, 30);
      g.fillStyle = "#6B4A35";
      g.fillRect(cx - 40, cy - 72, 26, 52);
      const lean = Math.min(0.42, E.wind / 90) * (E.wx >= 0 ? 1 : -1) + Math.sin(t2 * (1.5 + E.wind / 20)) * Math.min(0.08, 0.01 + E.wind / 600);
      g.save();
      g.translate(cx + 120, cy - 20);
      g.rotate(lean);
      g.fillStyle = "#6B4A35";
      g.fillRect(-7, -120, 14, 120);
      g.fillStyle = E.night ? "#2F5A3E" : "#3F8A4A";
      [[0, -150, 58], [-34, -118, 42], [36, -116, 44]].forEach(([x, y, r]) => {
        g.beginPath();
        g.arc(x, y, r, 0, 7);
        g.fill();
      });
      g.restore();
      if (E.wind > 25) {
        const Lf = P.lf || (P.lf = Array.from({ length: 10 }, () => ({ u: Math.random(), v: Math.random() })));
        g.fillStyle = E.night ? "#6E9A6A" : "#8CC56E";
        Lf.forEach((l) => {
          l.u += (E.wx >= 0 ? 1 : -1) * 4e-3 * (E.wind / 30);
          if (l.u > 1) l.u = 0;
          if (l.u < 0) l.u = 1;
          l.v += Math.sin(t2 + l.u * 9) * 2e-3;
          g.beginPath();
          g.ellipse(l.u * 1280, 200 + l.v * 300, 6, 3, t2 + l.u * 5, 0, 7);
          g.fill();
        });
      }
      rainFall(g, 0, 0, 1280, 720, E, "ri", 720);
      fogBands(g, 0, 0, 1280, 720, E, t2);
      lightning(g, 0, 0, 1280, 720, E, t2);
    },
    house(g, E, t2) {
      const wall = g.createLinearGradient(0, 0, 0, 720);
      wall.addColorStop(0, E.night ? "#3E4A56" : "#D9D2C6");
      wall.addColorStop(1, E.night ? "#323C46" : "#C4BBAD");
      g.fillStyle = wall;
      g.fillRect(0, 0, 1280, 720);
      const wx = 640, wy = 90, ww = 560, wh = 480;
      g.save();
      g.beginPath();
      g.rect(wx, wy, ww, wh);
      g.clip();
      fillSky(g, wx, wy, ww, wh, E);
      stars(g, wx, wy, ww, wh * 0.6, E, t2);
      drawSunMoon(g, wx, wy, ww, wh * 0.9, E);
      clouds(g, wx, wy, ww, wh * 0.5, E, t2, "ch");
      g.fillStyle = E.night ? "#2C4A3A" : "#78A865";
      g.beginPath();
      g.moveTo(wx, wy + wh * 0.8);
      g.quadraticCurveTo(wx + ww / 2, wy + wh * 0.68, wx + ww, wy + wh * 0.78);
      g.lineTo(wx + ww, wy + wh);
      g.lineTo(wx, wy + wh);
      g.fill();
      rainFall(g, wx, wy, ww, wh, E, "rh", wh);
      fogBands(g, wx, wy, ww, wh, E, t2);
      lightning(g, wx, wy, ww, wh, E, t2);
      if (E.rain) {
        const R = P.rr || (P.rr = []);
        if (R.length < (E.lite ? 14 : 30) && Math.random() < 0.3) R.push({ x: wx + Math.random() * ww, y: wy, v: 0.5 + Math.random() });
        g.strokeStyle = "rgba(230,240,250,.55)";
        g.lineWidth = 2;
        for (let i = R.length - 1; i >= 0; i--) {
          const r = R[i];
          r.y += r.v * 2.2;
          r.x += Math.sin(r.y / 30) * 0.4;
          if (r.y > wy + wh) {
            R.splice(i, 1);
            continue;
          }
          g.beginPath();
          g.moveTo(r.x, r.y - 26);
          g.lineTo(r.x, r.y);
          g.stroke();
          g.beginPath();
          g.arc(r.x, r.y, 2.4, 0, 7);
          g.fillStyle = "rgba(240,248,255,.7)";
          g.fill();
        }
      }
      g.restore();
      g.strokeStyle = E.night ? "#E6E0D6" : "#FFFFFF";
      g.lineWidth = 16;
      g.strokeRect(wx, wy, ww, wh);
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(wx + ww / 2, wy);
      g.lineTo(wx + ww / 2, wy + wh);
      g.moveTo(wx, wy + wh / 2);
      g.lineTo(wx + ww, wy + wh / 2);
      g.stroke();
      g.fillStyle = E.night ? "#B9B0A3" : "#EFE8DC";
      g.fillRect(wx - 30, wy + wh + 6, ww + 60, 22);
      const sw = Math.sin(t2 * (0.8 + E.wind / 25)) * Math.min(22, 3 + E.wind / 2);
      [[wx - 70, 1], [wx + ww + 70, -1]].forEach(([x0, dir]) => {
        const cg = g.createLinearGradient(x0 - 60, 0, x0 + 60, 0);
        cg.addColorStop(0, E.night ? "#5A6E86" : "#7FA7D6");
        cg.addColorStop(0.5, E.night ? "#6F84A0" : "#A9C8EC");
        cg.addColorStop(1, E.night ? "#4E6078" : "#6E96C8");
        g.fillStyle = cg;
        g.beginPath();
        g.moveTo(x0 - 60, 60);
        g.lineTo(x0 + 60, 60);
        g.quadraticCurveTo(x0 + 50 + sw * dir, 340, x0 + 40 + sw * dir * 1.6, 620);
        g.lineTo(x0 - 70 + sw * dir, 620);
        g.quadraticCurveTo(x0 - 70, 340, x0 - 60, 60);
        g.fill();
      });
      g.fillStyle = "#8A7A64";
      g.fillRect(wx - 150, 52, ww + 300, 10);
    },
    card(g, E, t2) {
      const bg = g.createLinearGradient(0, 0, 1280, 720);
      bg.addColorStop(0, E.night ? "#173A66" : "#4B93F0");
      bg.addColorStop(1, E.night ? "#0F2C48" : "#1F5FAE");
      g.fillStyle = bg;
      g.fillRect(0, 0, 1280, 720);
      const cx = 330, cy = 340;
      const sunUp = !E.night && E.cloud < 0.8;
      if (sunUp) {
        g.save();
        g.translate(cx - 30, cy - 50);
        g.rotate(t2 * 0.25);
        g.strokeStyle = "rgba(255,214,90,.9)";
        g.lineWidth = 10;
        g.lineCap = "round";
        for (let i = 0; i < 12; i++) {
          g.rotate(Math.PI / 6);
          g.beginPath();
          g.moveTo(0, 96);
          g.lineTo(0, 126);
          g.stroke();
        }
        g.restore();
        const sg = g.createRadialGradient(cx - 60, cy - 85, 10, cx - 30, cy - 50, 90);
        sg.addColorStop(0, "#FFF3B0");
        sg.addColorStop(0.6, "#FFC542");
        sg.addColorStop(1, "#F29A1E");
        g.fillStyle = sg;
        g.beginPath();
        g.arc(cx - 30, cy - 50, 84, 0, 7);
        g.fill();
      }
      if (E.night) {
        const m = moonPic();
        if (m && m.complete) g.drawImage(m, cx - 120, cy - 150, 170, 170);
      }
      if (E.cloud > 0.25 || E.rain || E.fog) {
        const bob = Math.sin(t2 * 0.9) * 6;
        const cg = g.createLinearGradient(0, cy - 60 + bob, 0, cy + 70 + bob);
        cg.addColorStop(0, E.rain ? "#E3E9EF" : "#FFFFFF");
        cg.addColorStop(1, E.rain ? "#9AA8B6" : "#CFDCE8");
        g.fillStyle = cg;
        g.beginPath();
        g.ellipse(cx + 20, cy + 30 + bob, 150, 58, 0, 0, 7);
        g.ellipse(cx - 50, cy + 10 + bob, 80, 70, 0, 0, 7);
        g.ellipse(cx + 60, cy - 15 + bob, 95, 85, 0, 0, 7);
        g.fill();
        g.fillStyle = "rgba(255,255,255,.55)";
        g.beginPath();
        g.ellipse(cx + 40, cy - 60 + bob, 50, 16, -0.3, 0, 7);
        g.fill();
      }
      if (E.rain) {
        g.strokeStyle = "#9FD3FF";
        g.lineWidth = 6;
        g.lineCap = "round";
        for (let i = 0; i < 6; i++) {
          const ph = (t2 * 1.4 + i / 6) % 1, x = cx - 90 + i * 42, y = cy + 90 + ph * 110;
          g.globalAlpha = 1 - ph;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x - 8, y + 22);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
      if (E.storm && t2 % 3 < 0.25) {
        g.fillStyle = "#FFE066";
        g.beginPath();
        g.moveTo(cx + 10, cy + 80);
        g.lineTo(cx - 30, cy + 160);
        g.lineTo(cx, cy + 160);
        g.lineTo(cx - 20, cy + 230);
        g.lineTo(cx + 50, cy + 140);
        g.lineTo(cx + 20, cy + 140);
        g.fill();
      }
      if (E.fog) {
        g.strokeStyle = "rgba(240,245,250,.85)";
        g.lineWidth = 10;
        g.lineCap = "round";
        [0, 1, 2].forEach((i) => {
          const o = Math.sin(t2 + i) * 14;
          g.beginPath();
          g.moveTo(cx - 140 + o, cy + 110 + i * 26);
          g.lineTo(cx + 140 + o, cy + 110 + i * 26);
          g.stroke();
        });
      }
      if (E.wind > 20) {
        g.strokeStyle = "rgba(255,255,255,.55)";
        g.lineWidth = 4;
        [0, 1, 2].forEach((i) => {
          const o = (t2 * 0.5 + i / 3) % 1 * 200;
          g.beginPath();
          g.moveTo(cx - 200 + o, cy - 130 + i * 30);
          g.quadraticCurveTo(cx - 120 + o, cy - 150 + i * 30, cx - 60 + o, cy - 130 + i * 30);
          g.stroke();
        });
      }
    }
  };
  let last = 0, t = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const c = document.querySelector("#tcidle canvas.w3cv");
    if (!c) {
      last = now;
      return;
    }
    const lite = document.body.classList.contains("fx-lite") || !!window.__skyLite, step = lite ? 125 : 66;
    if (now - last < step) return;
    t += Math.min(0.25, (now - last) / 1e3);
    last = now;
    const g = c.getContext("2d");
    const k = c.getAttribute("data-k");
    const E = env();
    try {
      g.clearRect(0, 0, 1280, 720);
      (D[k] || D.city)(g, E, t);
    } catch (e) {
    }
  }
  requestAnimationFrame(loop);
})();
