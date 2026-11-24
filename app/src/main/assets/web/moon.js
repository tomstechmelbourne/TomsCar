(function() {
  var tex = null, TW = 0, TH = 0, ready = false, wait = [], cache = {};
  var img = new Image(), started = false;
  function start() {
    if (started) return;
    started = true;
    img.src = "moon.jpg";
  }
  setTimeout(start, 4e3);
  img.onload = function() {
    try {
      var c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      var x = c.getContext("2d");
      x.drawImage(img, 0, 0);
      tex = x.getImageData(0, 0, c.width, c.height).data;
      TW = c.width;
      TH = c.height;
    } catch (e) {
      tex = null;
    }
    ready = true;
    cache = {};
    wait.splice(0).forEach(function(f) {
      try {
        f();
      } catch (e) {
      }
    });
  };
  img.onerror = function() {
    ready = true;
    wait.splice(0).forEach(function(f) {
      try {
        f();
      } catch (e) {
      }
    });
  };
  function grey(lon, lat) {
    if (tex) {
      var u = Math.floor((0.5 + lon / (2 * Math.PI)) * TW) % TW;
      if (u < 0) u += TW;
      var v = Math.min(TH - 1, Math.max(0, Math.floor((0.5 - lat / Math.PI) * TH)));
      return tex[(v * TW + u) * 4];
    }
    return Math.sin(lon * 9.1 + 1.3) * Math.cos(lat * 7.7) > 0.35 ? 150 : 205;
  }
  function draw(cv, p, o) {
    o = o || {};
    var S = cv.width, ctx = cv.getContext("2d"), im = ctx.createImageData(S, S), d = im.data;
    var halo = !!o.halo, R = S * (halo ? 0.4 : 0.47), C = S / 2, th = 2 * Math.PI * p, Lx = Math.sin(th), Lz = -Math.cos(th);
    var lit = (1 - Math.cos(th)) / 2, red = !!o.red, earth = o.earth == null ? 0.045 : o.earth;
    for (var j = 0; j < S; j++) for (var i = 0; i < S; i++) {
      var x = (i + 0.5 - C) / R, y = (j + 0.5 - C) / R, r2 = x * x + y * y, k = (j * S + i) * 4;
      if (r2 > 1) {
        if (halo && lit > 0.6) {
          var g = Math.max(0, 1 - (Math.sqrt(r2) - 1) / 0.28);
          d[k] = 255;
          d[k + 1] = 246;
          d[k + 2] = 220;
          d[k + 3] = g * g * 70 * (lit - 0.5) * 2;
        }
        continue;
      }
      var nx = -x, ny = -y, nz = Math.sqrt(1 - r2), lon = Math.atan2(nx, nz), lat = Math.asin(-ny);
      var a = grey(lon, lat), dot = nx * Lx + nz * Lz, l = dot > 0 ? Math.pow(dot, 0.7) : 0;
      l *= Math.min(1, Math.max(0, (dot + 0.04) / 0.08));
      var b = a / 255 * (earth + l * 1.15), e = Math.min(1, (1 - Math.sqrt(r2)) * R * 1.2);
      if (red) {
        d[k] = Math.min(255, b * 255 * 1.1 + 40 * (1 - l));
        d[k + 1] = Math.min(255, b * 120);
        d[k + 2] = Math.min(255, b * 80);
      } else {
        d[k] = Math.min(255, b * 258);
        d[k + 1] = Math.min(255, b * 250);
        d[k + 2] = Math.min(255, b * 232);
      }
      d[k + 3] = 255 * e;
    }
    ctx.putImageData(im, 0, 0);
  }
  function url(px, p, o) {
    o = o || {};
    px = Math.max(16, Math.round(px));
    var key = px + ":" + Math.round(p * 400) / 400 + ":" + (o.halo ? 1 : 0) + (o.red ? "r" : "");
    if (cache[key]) return cache[key];
    if (!ready) return "";
    try {
      var c = document.createElement("canvas");
      c.width = c.height = px;
      draw(c, p, o);
      var u = c.toDataURL("image/png");
      if (ready) cache[key] = u;
      return u;
    } catch (e) {
      return "";
    }
  }
  var SYN = 29.530588853, REF = Date.UTC(2e3, 0, 6, 18, 14) / 864e5;
  function age(t) {
    return ((t / 864e5 - REF) % SYN + SYN) % SYN;
  }
  function nameVi(a) {
    if (a < 1.5 || a > 28.2) return "Tr\u0103ng non";
    if (a < 6.4) return "Tr\u0103ng l\u01B0\u1EE1i li\u1EC1m \u0111\u1EA7u th\xE1ng";
    if (a < 8.4) return "Tr\u0103ng th\u01B0\u1EE3ng huy\u1EC1n";
    if (a < 13.8) return "Tr\u0103ng khuy\u1EBFt s\u1EAFp tr\xF2n";
    if (a < 16.2) return "Tr\u0103ng tr\xF2n";
    if (a < 21.2) return "Tr\u0103ng khuy\u1EBFt sau r\u1EB1m";
    if (a < 23.2) return "Tr\u0103ng h\u1EA1 huy\u1EC1n";
    return "Tr\u0103ng l\u01B0\u1EE1i li\u1EC1m cu\u1ED1i th\xE1ng";
  }
  function nameEn(a) {
    if (a < 1.5 || a > 28.2) return "New moon";
    if (a < 6.4) return "Waxing crescent";
    if (a < 8.4) return "First quarter";
    if (a < 13.8) return "Waxing gibbous";
    if (a < 16.2) return "Full moon";
    if (a < 21.2) return "Waning gibbous";
    if (a < 23.2) return "Last quarter";
    return "Waning crescent";
  }
  function distKm(t) {
    var D = t / 864e5 + 24405875e-1 - 2451545, r = Math.PI / 180;
    var Mp = (134.963 + 13.064993 * D) * r, Dm = (297.85 + 12.190749 * D) * r, M = (357.529 + 0.98560028 * D) * r;
    return 385001 - 20905 * Math.cos(Mp) - 3699 * Math.cos(2 * Dm - Mp) - 2956 * Math.cos(2 * Dm) - 570 * Math.cos(2 * Mp) + 246 * Math.cos(2 * Mp - 2 * Dm) - 205 * Math.cos(M - 2 * Dm) - 171 * Math.cos(Mp + 2 * Dm);
  }
  function fullNear(t) {
    var a = age(t);
    return t + (14.765 - a) * 864e5;
  }
  function info(t, lun) {
    var a = age(t), p = a / SYN, lit = Math.round((1 - Math.cos(2 * Math.PI * p)) / 2 * 100), sp = [], spEn = [];
    var full = a >= 13.3 && a <= 16.2;
    if (full) {
      var ft = fullNear(t);
      if (distKm(ft) < 362e3) {
        sp.push("Si\xEAu tr\u0103ng");
        spEn.push("Super moon");
      }
      var dd = new Date(ft), prev = new Date(ft - SYN * 864e5);
      if (prev.getMonth() === dd.getMonth() && prev.getFullYear() === dd.getFullYear()) {
        sp.push("Tr\u0103ng xanh");
        spEn.push("Blue moon");
      }
      if (lun && lun[1] === 8 && lun[0] >= 14 && lun[0] <= 16) {
        sp.push("R\u1EB1m Trung Thu");
        spEn.push("Mid-Autumn moon");
      }
      if (lun && lun[1] === 1 && lun[0] >= 14 && lun[0] <= 16) {
        sp.push("R\u1EB1m th\xE1ng Gi\xEAng");
        spEn.push("First full moon of the year");
      }
    }
    var toFull = a <= 14.77 ? 14.77 - a : SYN - a + 14.77, toNew = SYN - a;
    return { age: a, p, lit, name: nameVi(a), nameEn: nameEn(a), special: sp, specialEn: spEn, toFull: Math.round(toFull), toNew: Math.round(toNew), super: sp.indexOf("Si\xEAu tr\u0103ng") >= 0 };
  }
  window.TCMoon = { draw, url, info, age, onReady: function(f) {
    if (ready) f();
    else {
      wait.push(f);
    }
  }, ready: function() {
    return ready;
  } };
})();
