window.__AppComp = (function() {
  const APP = !!(typeof window !== "undefined" && (window.__TCPV || window.TCNative || window.TCN));
  const tcn = (a, b) => {
    try {
      if (a === "mus" && b) {
        const m = /"cmd":"(radioPlay|podPlay|playLib|playFile|jump)"/.exec(String(b));
        if (m) window.__tcPlaySrc = m[1] === "radioPlay" ? "radio" : m[1] === "podPlay" ? "podcast" : "music";
      }
      if (window.TCN) window.TCN.call(a, b == null ? "" : String(b));
    } catch (e) {
    }
  };
  const STORE = APP ? "tomscar-ui" : "tomscar-fix-demo";
  const TOWNS = [
    ["Melton", -37.683, 144.583],
    ["Bacchus Marsh", -37.675, 144.438],
    ["Ballarat", -37.562, 143.85, 1],
    ["Beaufort", -37.43, 143.383],
    ["Ararat", -37.283, 142.933],
    ["Stawell", -37.057, 142.78],
    ["Horsham", -36.717, 142.2, 1],
    ["Dimboola", -36.457, 142.025],
    ["Nhill", -36.333, 141.65],
    ["Kaniva", -36.38, 141.243],
    ["Bordertown", -36.307, 140.772, 1],
    ["Keith", -36.1, 140.35],
    ["Tintinara", -35.883, 140.05],
    ["Coonalpyn", -35.695, 139.855],
    ["Tailem Bend", -35.255, 139.455],
    ["Murray Bridge", -35.12, 139.276, 1],
    ["Hahndorf", -35.028, 138.81],
    ["Adelaide", -34.929, 138.601, 1],
    ["Geelong", -38.15, 144.362, 1],
    ["Bendigo", -36.757, 144.279, 1],
    ["Castlemaine", -37.064, 144.217],
    ["Daylesford", -37.342, 144.143],
    ["Mildura", -34.208, 142.125, 1],
    ["Swan Hill", -35.338, 143.554],
    ["Echuca", -36.13, 144.75],
    ["Mount Gambier", -37.828, 140.78, 1],
    ["Naracoorte", -36.958, 140.738],
    ["Hamilton", -37.744, 142.022],
    ["Warrnambool", -38.382, 142.488, 1],
    ["Colac", -38.339, 143.585],
    ["Shepparton", -36.383, 145.4, 1],
    ["Seymour", -37.027, 145.139],
    ["Wangaratta", -36.358, 146.312],
    ["Albury", -36.074, 146.914, 1],
    ["Wodonga", -36.122, 146.888],
    ["Traralgon", -38.195, 146.541],
    ["Sale", -38.1, 147.067],
    ["Gawler", -34.6, 138.75],
    ["Victor Harbor", -35.552, 138.617]
  ];
  const ADDR = {
    "The Flywheel Bar & Cafe": "27 Neill St, Beaufort VIC 3373",
    "Ampol Foodary Beaufort": "74 Neill St, Beaufort VIC 3373",
    "Pink Lake": "Pink Lake, Western Hwy, Dimboola VIC 3414",
    "Kaniva Windmill": "Commercial St E, Kaniva VIC 3419",
    "Keith (12810 Dukes Hwy)": "12810 Dukes Hwy, Keith SA 5267",
    "Coonalpyn Silo Mural": "23-25 Poyntz Terrace, Coonalpyn SA 5265",
    "Adelaide": "Adelaide SA 5000",
    "Tailem Bend": "Tailem Bend SA 5259",
    "Keith Bakery and Coffee shop": "Makin St, Keith SA 5267",
    "McDonald's Horsham": "32-36 Dimboola Rd, Horsham VIC 3400",
    "Melbourne": "Melbourne VIC 3000"
  };
  function readPhoto(input, done) {
    const f = input && input.files && input.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const W = 640, sc = Math.min(1, W / im.width);
        const cv = document.createElement("canvas");
        cv.width = Math.round(im.width * sc);
        cv.height = Math.round(im.height * sc);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        try {
          done(cv.toDataURL("image/jpeg", 0.72));
        } catch (e) {
        }
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  }
  function commonsPhoto(q, done) {
    if (!APP) return;
    const u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=1&gsrsearch=" + encodeURIComponent(q) + "&prop=imageinfo&iiprop=url&iiurlwidth=640";
    fetch(u).then((r) => r.json()).then((j) => {
      const p = j && j.query && j.query.pages;
      if (!p) return;
      const k = Object.keys(p)[0];
      const ii = p[k].imageinfo && p[k].imageinfo[0];
      if (ii && (ii.thumburl || ii.url)) done(ii.thumburl || ii.url);
    }).catch(() => {
    });
  }
  const INT = Math.floor;
  function jdFromDate(dd, mm, yy) {
    const a = INT((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3;
    let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    return jd;
  }
  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180;
    let Jd1 = 241502075933e-5 + 29.53058868 * k + 1178e-7 * T2 - 155e-9 * T3;
    Jd1 += 33e-5 * Math.sin((166.56 + 132.87 * T - 9173e-6 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 333e-7 * T2 - 347e-8 * T3, Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 1236e-8 * T3, F = 21.2964 + 390.67050646 * k - 16528e-7 * T2 - 239e-8 * T3;
    let C1 = (0.1734 - 393e-6 * T) * Math.sin(M * dr) + 21e-4 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 4e-4 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 51e-4 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 74e-4 * Math.sin(dr * (M - Mpr)) + 4e-4 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 4e-4 * Math.sin(dr * (2 * F - M)) - 6e-4 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 1e-3 * Math.sin(dr * (2 * F - Mpr)) + 5e-4 * Math.sin(dr * (2 * Mpr + M));
    const deltat = T < -11 ? 1e-3 + 839e-6 * T + 2261e-7 * T2 - 845e-8 * T3 - 81e-9 * T * T3 : -278e-6 + 265e-6 * T + 262e-6 * T2;
    return Jd1 + C1 - deltat;
  }
  function sunLong(jdn) {
    const T = (jdn - 2451545) / 36525, T2 = T * T, dr = Math.PI / 180, M = 357.5291 + 35999.0503 * T - 1559e-7 * T2 - 48e-8 * T * T2, L0 = 280.46645 + 36000.76983 * T + 3032e-7 * T2;
    let DL = (1.9146 - 4817e-6 * T - 14e-6 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 101e-6 * T) * Math.sin(dr * 2 * M) + 29e-5 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    L = L - Math.PI * 2 * INT(L / (Math.PI * 2));
    return L;
  }
  const TZV = 7;
  const getNewMoonDay = (k) => INT(newMoon(k) + 0.5 + TZV / 24);
  const getSunLong = (d) => INT(sunLong(d - 0.5 - TZV / 24) / Math.PI * 6);
  function lunarMonth11(yy) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = INT(off / 29.530588853);
    let nm = getNewMoonDay(k);
    if (getSunLong(nm) >= 9) nm = getNewMoonDay(k - 1);
    return nm;
  }
  function leapOffset(a11) {
    const k = INT((a11 - 2415021076998695e-9) / 29.530588853 + 0.5);
    let last, i = 1, arc = getSunLong(getNewMoonDay(k + i));
    do {
      last = arc;
      i++;
      arc = getSunLong(getNewMoonDay(k + i));
    } while (arc !== last && i < 14);
    return i - 1;
  }
  function solar2lunar(dd, mm, yy) {
    const dayNumber = jdFromDate(dd, mm, yy), k = INT((dayNumber - 2415021076998695e-9) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k);
    let a11 = lunarMonth11(yy), b11 = a11, lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = lunarMonth11(yy - 1);
    } else {
      lunarYear = yy + 1;
      b11 = lunarMonth11(yy + 1);
    }
    const lunarDay = dayNumber - monthStart + 1, diff = INT((monthStart - a11) / 29);
    let lunarLeap = 0, lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      const ld = leapOffset(a11);
      if (diff >= ld) {
        lunarMonth = diff + 10;
        if (diff === ld) lunarLeap = 1;
      }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return [lunarDay, lunarMonth, lunarYear, lunarLeap];
  }
  window.tcSolar2Lunar = solar2lunar;
  const easterSun = (y) => {
    const a = y % 19, b = INT(y / 100), c = y % 100, d = INT(b / 4), e = b % 4, f = INT((b + 8) / 25), g = INT((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = INT(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = INT((a + 11 * h + 22 * l) / 451), mo = INT((h + l - 7 * m + 114) / 31), da = (h + l - 7 * m + 114) % 31 + 1;
    return new Date(y, mo - 1, da);
  };
  const nthDow = (y, m, dow, n) => {
    const d1 = new Date(y, m, 1);
    return new Date(y, m, 1 + (dow - d1.getDay() + 7) % 7 + (n - 1) * 7);
  };
  const ymd = (d) => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  const HOLI = {};
  const TETC = {};
  function tetInfo(d) {
    const key = ymd(d);
    if (TETC[key] !== void 0) return TETC[key];
    let res = null;
    for (let i = -15; i <= 400; i++) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i, 12);
      const l = solar2lunar(x.getDate(), x.getMonth() + 1, x.getFullYear());
      if (l && l[0] === 1 && l[1] === 1 && !l[3]) {
        if (i >= -14) {
          const CAN2 = ["Canh", "T\xE2n", "Nh\xE2m", "Qu\xFD", "Gi\xE1p", "\u1EA4t", "B\xEDnh", "\u0110inh", "M\u1EADu", "K\u1EF7"], CHI2 = ["Th\xE2n", "D\u1EADu", "Tu\u1EA5t", "H\u1EE3i", "T\xFD", "S\u1EEDu", "D\u1EA7n", "M\xE3o", "Th\xECn", "T\u1EF5", "Ng\u1ECD", "M\xF9i"];
          res = { days: i, year: CAN2[l[2] % 10] + " " + CHI2[l[2] % 12] };
          break;
        }
      }
    }
    for (const k in TETC) delete TETC[k];
    TETC[key] = res;
    return res;
  }
  function holidaysOf(y) {
    if (HOLI[y]) return HOLI[y];
    const H = {};
    const add = (d, name, kind, off) => {
      const k = ymd(d);
      (H[k] = H[k] || []).push({ name, kind, off: !!off });
    };
    const D = (m, dd) => new Date(y, m - 1, dd);
    const subst = (d, name) => {
      const w = d.getDay();
      if (w === 6) add(new Date(y, d.getMonth(), d.getDate() + 2), name + " (ngh\u1EC9 b\xF9)", "au", true);
      if (w === 0) add(new Date(y, d.getMonth(), d.getDate() + 1), name + " (ngh\u1EC9 b\xF9)", "au", true);
    };
    add(D(1, 1), "New Year's Day", "au", true);
    subst(D(1, 1), "New Year's Day");
    add(D(1, 26), "Australia Day", "au", true);
    subst(D(1, 26), "Australia Day");
    add(nthDow(y, 2, 1, 2), "Labour Day (VIC)", "au", true);
    const es = easterSun(y), eo = (n) => new Date(es.getFullYear(), es.getMonth(), es.getDate() + n);
    add(eo(-2), "Good Friday", "au", true);
    add(eo(-1), "Easter Saturday", "au", true);
    add(es, "Easter Sunday", "au", true);
    add(eo(1), "Easter Monday", "au", true);
    add(D(4, 25), "ANZAC Day", "au", true);
    add(nthDow(y, 4, 0, 2), "Mother's Day", "au", false);
    add(nthDow(y, 5, 1, 2), "King's Birthday", "au", true);
    add(nthDow(y, 8, 0, 1), "Father's Day", "au", false);
    add(nthDow(y, 10, 2, 1), "Melbourne Cup (Melbourne)", "au", true);
    const xm = D(12, 25), bx = D(12, 26);
    add(xm, "Christmas Day", "au", true);
    add(bx, "Boxing Day", "au", true);
    if (xm.getDay() === 6) {
      add(D(12, 27), "Christmas Day (ngh\u1EC9 b\xF9)", "au", true);
      add(D(12, 28), "Boxing Day (ngh\u1EC9 b\xF9)", "au", true);
    }
    if (xm.getDay() === 0) add(D(12, 27), "Christmas Day (ngh\u1EC9 b\xF9)", "au", true);
    if (bx.getDay() === 6) add(D(12, 28), "Boxing Day (ngh\u1EC9 b\xF9)", "au", true);
    [[1, 1, "T\u1EBFt D\u01B0\u01A1ng L\u1ECBch", 1], [2, 3, "Th\xE0nh l\u1EADp \u0110\u1EA3ng", 0], [3, 8, "Qu\u1ED1c t\u1EBF Ph\u1EE5 n\u1EEF", 0], [4, 30, "Gi\u1EA3i ph\xF3ng mi\u1EC1n Nam", 1], [5, 1, "Qu\u1ED1c t\u1EBF Lao \u0111\u1ED9ng", 1], [6, 1, "Qu\u1ED1c t\u1EBF Thi\u1EBFu nhi", 0], [9, 2, "Qu\u1ED1c Kh\xE1nh", 1], [10, 20, "Ph\u1EE5 n\u1EEF Vi\u1EC7t Nam", 0], [11, 20, "Nh\xE0 gi\xE1o Vi\u1EC7t Nam", 0]].forEach(([m, dd, n, o]) => add(D(m, dd), n, "vn", !!o));
    const LUN = { "1/1": ["T\u1EBFt Nguy\xEAn \u0110\xE1n \xB7 M\xF9ng 1", 1], "2/1": ["T\u1EBFt \xB7 M\xF9ng 2", 1], "3/1": ["T\u1EBFt \xB7 M\xF9ng 3", 1], "15/1": ["R\u1EB1m Th\xE1ng Gi\xEAng", 0], "10/3": ["Gi\u1ED7 T\u1ED5 H\xF9ng V\u01B0\u01A1ng", 1], "15/4": ["L\u1EC5 Ph\u1EADt \u0110\u1EA3n", 0], "5/5": ["T\u1EBFt \u0110oan Ng\u1ECD", 0], "15/7": ["L\u1EC5 Vu Lan", 0], "15/8": ["T\u1EBFt Trung Thu", 0], "23/12": ["\xD4ng T\xE1o v\u1EC1 tr\u1EDDi", 0] };
    for (let t = new Date(y, 0, 1); t.getFullYear() === y; t = new Date(y, t.getMonth(), t.getDate() + 1)) {
      const l = solar2lunar(t.getDate(), t.getMonth() + 1, y);
      if (l[3]) continue;
      const v = LUN[l[0] + "/" + l[1]];
      if (v) add(t, v[0], "vn", !!v[1]);
      const nx = new Date(y, t.getMonth(), t.getDate() + 1), l2 = solar2lunar(nx.getDate(), nx.getMonth() + 1, nx.getFullYear());
      if (l2[0] === 1 && l2[1] === 1 && !l2[3]) add(t, "Giao Th\u1EEBa", "vn", false);
    }
    HOLI[y] = H;
    return H;
  }
  const CAN = ["Canh", "T\xE2n", "Nh\xE2m", "Qu\xFD", "Gi\xE1p", "\u1EA4t", "B\xEDnh", "\u0110inh", "M\u1EADu", "K\u1EF7"], CHI = ["Th\xE2n", "D\u1EADu", "Tu\u1EA5t", "H\u1EE3i", "T\xFD", "S\u1EEDu", "D\u1EA7n", "M\xE3o", "Th\xECn", "T\u1EF5", "Ng\u1ECD", "M\xF9i"];
  const canChi = (ly) => CAN[ly % 10] + " " + CHI[ly % 12];
  const moonPhase = (t) => {
    const jd = t / 864e5 + 24405875e-1;
    let k = INT((jd - 2415021076998695e-9) / 29.530588853);
    if (newMoon(k) > jd) k--;
    if (newMoon(k + 1) <= jd) k++;
    const nm = newMoon(k), nx = newMoon(k + 1);
    return Math.max(0, Math.min(0.9999, (jd - nm) / (nx - nm)));
  };
  function moonPath(p, cx, cy, r) {
    if (p < 0.025 || p > 0.975) return "";
    if (Math.abs(p - 0.5) < 0.02) return "M" + cx + " " + (cy - r) + "a" + r + " " + r + " 0 1 0 0.01 0z";
    const litLeft = p < 0.5, k = Math.cos(2 * Math.PI * p), rx = Math.max(0.01, r * Math.abs(k)).toFixed(2), crescent = k > 0;
    const limb = litLeft ? 0 : 1, term = crescent ? litLeft ? 1 : 0 : litLeft ? 0 : 1;
    return "M" + cx + " " + (cy - r) + " A" + r + " " + r + " 0 0 " + limb + " " + cx + " " + (cy + r) + " A" + rx + " " + r + " 0 0 " + term + " " + cx + " " + (cy - r) + " Z";
  }
  const moonName = (p) => p < 0.03 || p > 0.97 ? "Tr\u0103ng non" : p < 0.22 ? "Tr\u0103ng l\u01B0\u1EE1i li\u1EC1m" : p < 0.28 ? "Tr\u0103ng th\u01B0\u1EE3ng huy\u1EC1n" : p < 0.47 ? "Tr\u0103ng khuy\u1EBFt" : p < 0.53 ? "Tr\u0103ng tr\xF2n" : p < 0.72 ? "Tr\u0103ng khuy\u1EBFt" : p < 0.78 ? "Tr\u0103ng h\u1EA1 huy\u1EC1n" : "Tr\u0103ng l\u01B0\u1EE1i li\u1EC1m";
  function tzTime(d, zone) {
    try {
      return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: zone }).format(d);
    } catch (e) {
      return "";
    }
  }
  const THU = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const TGROUPS0 = [
    ["LOW-POLY", [["lp_au", "\u0110\u01B0\u1EDDng \xDAc (m\u1EB7c \u0111\u1ECBnh)"], ["lp_farm", "\u0110\u1ED3ng Qu\xEA Wimmera"], ["lp_coast", "Ven Bi\u1EC3n"], ["lp_outback", "Outback"], ["lp_melb", "Melbourne (tram)"], ["lp_dande", "R\u1EEBng Dandenong"], ["lp_yarra", "V\xF9ng Nho Yarra"], ["lp_snow", "N\xFAi Tuy\u1EBFt"], ["lp_autumn", "M\xF9a Thu L\xE1 V\xE0ng"], ["lp_wheat", "\u0110\u1ED3ng L\xFAa M\xEC"], ["lp_saigon", "S\xE0i G\xF2n"], ["lp_mekong", "Mi\u1EC1n T\xE2y"]]],
    ["KI\u1EC2U CH\xCDNH", [["neon", "Neon"], ["glass", "K\xEDnh M\u1EDD"], ["hud", "T\u1ED1i Gi\u1EA3n (HUD)"], ["plane", "Bu\u1ED3ng L\xE1i M\xE1y Bay"], ["synth", "Synthwave 80s"], ["cyber", "Th\xE0nh Ph\u1ED1 \u0110\xEAm"], ["rally", "Th\u1EC3 Thao (Rally)"], ["relax", "Th\u01B0 Gi\xE3n"]]],
    ["THU\u1EA6N \xDAC", [["outback", "Outback"], ["coast", "Ven Bi\u1EC3n"], ["melb", "Melbourne (tram)"], ["neonau", "Neon \xDAc"], ["dandenong", "R\u1EEBng Dandenong"], ["yarra", "Yarra Valley"], ["snow", "N\xFAi Tuy\u1EBFt"]]],
    ["MI\u1EC0N NAM", [["sgcenter", "Trung T\xE2m (\u0110\u1EE9c B\xE0)"], ["sgnight", "S\xE0i G\xF2n V\u1EC1 \u0110\xEAm"], ["mekong", "Mi\u1EC1n T\xE2y"], ["rain", "M\u01B0a Chi\u1EC1u"], ["benthanh", "Ch\u1EE3 B\u1EBFn Th\xE0nh"], ["sgold", "S\xE0i G\xF2n X\u01B0a"], ["coffee", "C\xE0 Ph\xEA S\xE1ng"], ["tet", "T\u1EBFt Mi\u1EC1n Nam"]]]
  ];
  const QC = { fuel: ["\u26FD", "C\xE2y x\u0103ng"], cafe: ["\u2615", "C\xE0 ph\xEA"], food: ["\u{1F35C}", "Qu\xE1n \u0103n"], fast: ["\u{1F354}", "\u0110\u1ED3 \u0103n nhanh"], shop: ["\u{1F6D2}", "Si\xEAu th\u1ECB"], pharm: ["\u{1F48A}", "Nh\xE0 thu\u1ED1c"], parking: ["\u{1F17F}", "B\xE3i \u0111\u1EADu"], wc: ["\u{1F6BB}", "Nh\xE0 v\u1EC7 sinh"], atm: ["\u{1F3E7}", "ATM"], ev: ["\u{1F50C}", "S\u1EA1c xe \u0111i\u1EC7n"], hosp: ["\u{1F3E5}", "B\u1EC7nh vi\u1EC7n"], church: ["\u26EA", "Nh\xE0 th\u1EDD"], hotel: ["\u{1F3E8}", "Kh\xE1ch s\u1EA1n"], repair: ["\u{1F527}", "S\u1EEDa xe"], green: ["\u{1F333}", "C\xF4ng vi\xEAn"], post: ["\u2709", "B\u01B0u \u0111i\u1EC7n"] };
  const QC_DEF = ["fuel", "cafe", "food", "fast", "shop", "pharm", "parking", "wc", "atm", "ev", "hosp", "church", "hotel", "repair", "green"];
  const ASI = { fuel: "M5 3h8a1 1 0 0 1 1 1v16H4V4a1 1 0 0 1 1-1zM6 5v5h6V5zM3 20h12v2H3zM14.6 6.4l1-1L19 8.8V17a2.5 2.5 0 0 1-5 0v-4.5h-.6V11H15.6v6a1 1 0 0 0 2 0V9.4z", cafe: "M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 9h1.5a2.5 2.5 0 0 1 0 5H16v-1.6h1.5a.9.9 0 0 0 0-1.8H16zM3 19h15v1.6H3zM8 2.5c1 1 1 2 0 3s-1 2 0 3H6.6c-1-1-1-2 0-3s1-2 0-3zM12 2.5c1 1 1 2 0 3s-1 2 0 3h-1.4c-1-1-1-2 0-3s1-2 0-3z", wc: "M7 1.6a2 2 0 1 1 0 4a2 2 0 1 1 0-4zM5 6.6h4l1.2 7H9v8.4H5v-8.4H3.8zM17 1.6a2 2 0 1 1 0 4a2 2 0 1 1 0-4zM15 6.6h4l2.4 8.4h-2v7h-4.8v-7h-2zM11.6 2h.8v20h-.8z", rest: "M12 1a5 4 0 0 1 5 4a4 3 0 0 1-2 6H9a4 3 0 0 1-2-6a5 4 0 0 1 5-4zM11.2 10.6h1.6V14h-1.6zM4 14h16v1.6H4zM6 15.6h1.6L5.6 22H4zM16.4 15.6H18l2 6.4h-1.6zM3 18.4h18v1.4H3z", shop: "M1.5 3H5l.6 2H21.5l-2.2 8.4H7.7l.4 1.6H19.5v1.6H6.9L3.9 4.6H1.5zM9 18.2a1.7 1.7 0 1 1 0 3.4a1.7 1.7 0 1 1 0-3.4zM17 18.2a1.7 1.7 0 1 1 0 3.4a1.7 1.7 0 1 1 0-3.4z", food: "M7 2h1.4v6.5a2 2 0 0 0 1.2-1.8V2H11v4.7A3.4 3.4 0 0 1 8.4 10v12H7V10a3.4 3.4 0 0 1-2.6-3.3V2h1.4v4.7A2 2 0 0 0 7 8.5zM15.5 2C18 2 19 5 19 8.5c0 2-1 3.5-2.4 3.8V22h-1.6V2z" };
  const icF = (k) => ASI[k] ? "#FFFFFF" : "none", icS = (k) => ASI[k] ? "none" : "#FFFFFF";
  const ICO = { cafe: "M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M11 3v3", fuel: "M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M4 20h11M7 8h5M14 9h2l2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3", food: "M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 0-3 3-3 6s1 3 3 3v9", lake: "M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0M12 4l4 7H8z", sight: "M4 8h4l2-3h4l2 3h4v11H4zM12 11a3 3 0 1 0 0 6a3 3 0 1 0 0-6z", end: "M5 21V4M5 4h11l-2 4 2 4H5", wc: "M7 4a2 2 0 1 0 0 .1M17 4a2 2 0 1 0 0 .1M5 21v-7H4l1-6h4l1 6H9v7M15 21V8h4v7h-1v6", rest: "M3 14h18M5 14v6M19 14v6M7 14l2-6h6l2 6M12 3v5", shop: "M4 6h16l-2 9H6zM4 6L3 3M8 20a1.5 1.5 0 1 0 0 .1M17 20a1.5 1.5 0 1 0 0 .1" };
  const ICX = Object.assign({}, ICO, ASI);
  const SIGN = { cafe: "#1F5FAE", fuel: "#1F5FAE", food: "#1F5FAE", wc: "#1F5FAE", rest: "#1F5FAE", shop: "#1F5FAE", lake: "#6B3E26", sight: "#6B3E26", end: "#00653A" };
  let TOTAL = 727;
  let PLACES = {
    flywheel: { name: "The Flywheel Bar & Cafe", town: "Beaufort VIC", k: "cafe", km: 160, stay: 35 },
    ampolbf: { name: "Ampol Foodary Beaufort", town: "Beaufort VIC", k: "fuel", km: 161, stay: 20 },
    mcd: { name: "McDonald's Horsham", town: "Horsham VIC", k: "food", km: 300, stay: 30 },
    pink: { name: "Pink Lake", town: "Dimboola VIC", k: "lake", km: 336, stay: 15 },
    kaniva: { name: "Kaniva Windmill", town: "Kaniva VIC", k: "sight", km: 405, stay: 20 },
    keith: { name: "Keith (12810 Dukes Hwy)", town: "Keith SA", k: "fuel", km: 490, stay: 15 },
    keithb: { name: "Keith Bakery and Coffee shop", town: "Keith SA", k: "cafe", km: 491, stay: 20 },
    coon: { name: "Coonalpyn Silo Mural", town: "Coonalpyn SA", k: "sight", km: 555, stay: 15 },
    tailem: { name: "Tailem Bend", town: "Tailem Bend SA", k: "cafe", km: 625, stay: 30 }
  };
  const MAPLINE = [[603, 270], [528.5, 249], [497.2, 238.1], [466.8, 225.8], [417.9, 178.7], [406.3, 156.7], [381.2, 146.8], [353.9, 150.5], [322.4, 145], [294.5, 127.2], [261.3, 93.9], [234.2, 57.1], [195.7, 39.2], [177, 30]];
  let BORDER = 425;
  const DEF_GO = ["flywheel", "pink", "kaniva", "keith", "coon"];
  const DEF_BACK = ["tailem", "coon", "keithb", "kaniva", "pink", "mcd", "flywheel"];
  let MINE_BACK = { tailem: 1, keithb: 1, mcd: 1 };
  let MINE_GO = { flywheel: 1, pink: 1, kaniva: 1, keith: 1, coon: 1 };
  const MA = { total: TOTAL, places: PLACES, border: BORDER, mineGo: MINE_GO, mineBack: MINE_BACK };
  const PHOTO_SRC = { pink: "Wikimedia Commons (\u0111i\u1EC3m tham quan) \u2014 ho\u1EB7c h\xECnh b\u1EA1n ch\u1EE5p", kaniva: "Wikimedia Commons (\u0111i\u1EC3m tham quan) \u2014 ho\u1EB7c h\xECnh b\u1EA1n ch\u1EE5p", coon: "Wikimedia Commons (\u0111i\u1EC3m tham quan) \u2014 ho\u1EB7c h\xECnh b\u1EA1n ch\u1EE5p" };
  function rnd(i) {
    const x = Math.sin(i * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }
  const DROPS = Array.from({ length: 46 }, (_, i) => ({ x: Math.round(rnd(i + 1) * 1270), dur: (5 + rnd(i + 50) * 4).toFixed(2), del: (-rnd(i + 99) * 9).toFixed(2), op: (0.3 + rnd(i + 7) * 0.5).toFixed(2) }));
  const GLASS = Array.from({ length: 12 }, (_, i) => {
    const s = Math.round(6 + rnd(i + 200) * 9);
    return { x: Math.round(rnd(i + 300) * 1260), y: Math.round(60 + rnd(i + 400) * 420), s, dur: (9 + rnd(i + 500) * 8).toFixed(1), del: (-rnd(i + 600) * 16).toFixed(1) };
  });
  const WAVE = Array.from({ length: 48 }, (_, i) => ({ h: Math.round(5 + rnd(i + 700) * 13), del: (-rnd(i + 800) * 1.1).toFixed(2) }));
  const MP_LOOKS = [["sam", "Samsung"], ["pillc", "Vi\xEAn thu\u1ED1c g\u1ECDn"], ["card", "Th\u1EBB l\u1EDBn c\xF3 b\xECa"], ["vinyl", "\u0110\u0129a than quay"], ["g3d", "K\xEDnh 3D One UI"], ["soft3d", "Kh\u1ED1i N\u1ED5i M\u1EC1m"], ["chrome3d", "G\u01B0\u01A1ng Chrome"], ["amp3d", "Ampli 3D"], ["old", "Ki\u1EC3u c\u0169"]];
  const MP_WAVES_X = [["x1", "Tia Laser Qu\xE9t"], ["x2", "Laser \u0110\xF4i \u0110u\u1ED5i Nhau"], ["x3", "Laser L\u01B0\u1EDBi"], ["x4", "Laser Qu\u1EA1t G\xF3c"], ["x5", "Laser Xanh S\xE2n Kh\u1EA5u"], ["x6", "Laser C\u1EAFt Ch\xE9o"], ["x7", "Laser \u0110\u1ED3ng T\xE2m"], ["x8", "Laser B\u1EA3y M\xE0u"], ["x9", "Laser Qu\xE9t D\u1ECDc"], ["x10", "S\xF3ng Vi\u1EC1n Ph\u1EA3n Chi\u1EBFu"], ["x11", "C\u1ED9t Ph\u1ED5 4 C\u1EA1nh"], ["x12", "Ch\u1EA5m Bi Nh\u1EA3y"], ["x13", "4 G\xF3c B\u1EEBng S\xE1ng"], ["x14", "S\xF3ng Tr\xF2n \u1EDE G\xF3c"], ["x15", "B\u1EADc Thang Pixel 8-bit"], ["x16", "H\u1EA1t B\u1EAFn Theo Tr\u1ED1ng"], ["x17", "C\u1EA7u V\u1ED3ng Ch\u1EA1y Theo Nh\u1ECBp"], ["x18", "Th\xE0nh Ph\u1ED1 \xC2m Thanh 3D"], ["x19", "S\xF3ng \u0110\u1ECBa H\xECnh 3D"], ["x20", "Qu\u1EA3 C\u1EA7u Nh\u1ECBp 3D"]];
  const MP_WAVES = [["silk", "S\xF3ng l\u1EE5a"], ["layers", "S\xF3ng 3D l\u1EDBp"], ["ripple", "V\xF2ng tr\xF2n lan"], ["radial", "Ph\u1ED5 tr\xF2n quanh \u0111\u0129a"], ["rain", "M\u01B0a h\u1EA1t"], ["sea", "S\xF3ng bi\u1EC3n"], ["eq", "V\u1EA1ch equalizer"], ["aurora", "D\u1EA3i c\u1EF1c quang"], ["dots", "H\u1EA1t s\xE1ng"], ["j70", "S\xF3ng L\u1EE5a \u0110a S\u1EAFc"], ["j71", "C\u1EF1c Quang M\u1EC1m"], ["j72", "S\xF3ng \u0110\u1ED1i X\u1EE9ng Ph\xE1t S\xE1ng"], ["j73", "C\u1ED9t Bo Tr\xF2n \u0110a S\u1EAFc"], ["j74", "Gi\u1ECDt M\xE0u Nh\u1EA3y"], ["j75", "D\xF2ng Ch\u1EA3y Neon"], ["j76", "L\u1EE5a Bay Nhi\u1EC1u L\u1EDBp"], ["j77", "L\u1EE5a Xo\u1EAFn Pastel"]].concat(MP_WAVES_X);
  const MP_WAVES_ALL = MP_WAVES.slice();
  MP_WAVES.splice(0, MP_WAVES.length, ...MP_WAVES_ALL.filter((x) => ["silk", "layers", "ripple", "radial", "sea", "aurora", "j70", "j71", "j75", "j76", "x20"].indexOf(x[0]) >= 0));
  const DEFAULTS = {
    topBox: "pill",
    offAuto: "wifi",
    etaLate: false,
    etaTo: [],
    fuelRoute: true,
    saver4g: true,
    radioSugg: true,
    nvPanel: "def",
    tabFold: true,
    driveCompact: true,
    rotLock: "auto",
    heatSave: true,
    hnoOn: true,
    cmdExt: "app",
    tabStyle: "old",
    barCol: "blue",
    tdot: "off",
    mpHeart: true,
    seasonOn: false,
    vnHrRemind: true,
    wx3d: "off",
    mpCov3: "flat",
    albFlip: true,
    pageFx: "flip",
    obdOn: false,
    curveOn: true,
    glareOn: true,
    dirtOn: true,
    flipSec: true,
    flipSnd: false,
    glassTint: true,
    clkFont: "bold",
    icoSet: "gd",
    lowOn: true,
    vanH: 230,
    vanSet: false,
    tunOn: true,
    oilEvery: 1e4,
    fuelfEvery: 2e4,
    regoM: "",
    insM: "",
    camVoice: true,
    rooOn: true,
    rooVoice: true,
    wxRoute: true,
    wxVoice: true,
    restOn: true,
    borderOn: true,
    waveBeat: true,
    boostMus: 100,
    boostNav: 100,
    boostAs: 100,
    dayNight: "auto",
    mapText: "l",
    idle3d: "modern",
    uiTheme: "sam3d",
    uiScale: 0,
    bright: "auto",
    idleBg: "sky",
    tilt: "auto",
    dkMode: "auto",
    wmOn: true,
    viVoice: "doan",
    enV: "android",
    setAdv: false,
    hdrGo: true,
    rdFx: "lane",
    rdHeat: true,
    layPreset: "mauA",
    layPark: "music",
    layDrive: "wide",
    layNav: "nav",
    tabsMini: false,
    boxBg: "daynight",
    boxOp: 94,
    mpLook: "sam",
    spPanel: "sam",
    spTol: 2,
    spCal: 0,
    spCompass: true,
    setBg: "sam",
    setOp: 88,
    idleFx: "all",
    fx3d: "modern",
    icSet: "oneA",
    tabsV: false,
    tabShrink: true,
    wxStyle: "glass",
    clkPill: "analog",
    topNight: "navy",
    topDrive: "pill",
    topLunar: true,
    topPlace: true,
    topFx: true,
    wmStyle: "wo",
    wmPos: "tl",
    wmDrive: "small",
    roadPill: "blue",
    asVol: 100,
    asDuck: false,
    mpSkin: "auto",
    mpWave: "silk",
    mpDisc: false,
    zoomBtns: false,
    bootFx: "random",
    vnVoice: "doan",
    navVol: 80,
    mapEngine: "gl",
    mapTilt: true,
    driveRec: true,
    startScr: "home",
    splashSec: 3,
    idlePlace: true,
    idlePhoto: false,
    spWarn: true,
    navBanner: "auto",
    navHeading: true,
    kbLock: false,
    bubbleOn: true,
    homeMap: true,
    autoMap: true,
    navVoice: true,
    navCams: true,
    navRotate: false,
    tripLog: true,
    lang: "vi",
    clock: "24",
    unit: "kmg",
    autoBoot: true,
    rainFx: true,
    calm: true,
    dimBottom: 70,
    dimMusic: 85,
    autoDim: true,
    edge: false,
    wave: "tt",
    src: "jukebox",
    shrink: true,
    obd: "veepeak",
    tyre: true,
    oil: true,
    mapApp: "waze",
    mapSide: "left",
    rtView: "road",
    rest: 2,
    offline: false,
    places: "osm",
    dexFull: true,
    strip: "right",
    hideTask: false,
    forceRes: false,
    reopen: true,
    privacy: false,
    autoPrivacy: true,
    autoSms: true,
    msgKeep: 30,
    spStyle: "neon",
    spSize: "M",
    spRing: true,
    spAuto: false,
    spSrc: "gps",
    kmUnder: true,
    kmSeg: true,
    kmPost: true,
    limitEst: true,
    placePhotos: true,
    clkStyle: "neon",
    clkDate: true,
    clkLunar: true,
    clkVN: false,
    clkDual: true,
    clkBlink: true,
    clkAuto: false,
    mapApp2: "waze",
    musicApp: "builtin",
    musicAppName: "Tom's Car",
    mpAlpha: 88,
    barAlpha: 90,
    waveOp: 90,
    waveH: 34,
    autoPlay: false,
    jbFollow: false,
    vizOn: true,
    lpTheme: "lp_au",
    drawStyle: "poly",
    cockpit2: "lowpoly",
    gaugeAuto: true,
    gaugeManual: "classic",
    autoScene: true,
    sceneMove: "still",
    idleOn: true,
    wsCol: false,
    wsGuideOff: false,
    idleMin: 3,
    idleClock: "min",
    idleWxBg: true,
    idleHourly: true,
    idleAppt: true,
    idleVN: false,
    ttsRate: 1,
    ttsPitch: 1,
    ttsVoice: "",
    hotSens: 1,
    hotMuteMusic: false,
    hotOn: false,
    cockpitAuto: false,
    mapStyle: "auto",
    mapBright: 100,
    dashLayout: "wheel",
    idleLayout: "htc",
    odoOn: true,
    stateRules: true,
    parkMode: "auto",
    mapIcons: "blue",
    sunAuto: true,
    sunOn: false,
    trafficOn: true,
    hazardOn: true,
    vicKey: "",
    callSty: "big",
    awayHide: true,
    quickReplies: ["\u0110ang l\xE1i xe, l\xE1t g\u1ECDi l\u1EA1i nha", "M\xECnh s\u1EAFp t\u1EDBi r\u1ED3i", "OK, c\u1EA3m \u01A1n"],
    chimeOn: true,
    chimeSilent: true,
    chime: "soft",
    chimeVol: 100,
    cathOn: true,
    tetAuto: true,
    voiceLang: "auto",
    enVoice: "android",
    laneOn: true,
    railOn: true,
    fuelOn: true,
    fuelType: "U91",
    fuelKey: "",
    destWx: true,
    map3dBld: true,
    map3dTerrain: true,
    map3dSky: true,
    autoPitch: true,
    routeGlow: true,
    perfGuard: true
  };
  const APPS = [
    ["waze", "Waze", "map", "#2D8FD6", "W"],
    ["gmaps", "Google Maps", "map", "#3C8F5A", "GM"],
    ["here", "HERE WeGo", "map", "#2A6F8F", "H"],
    ["spotify", "Spotify", "music", "#1E8E4A", "Sp"],
    ["ytm", "YouTube Music", "music", "#B83232", "YM"],
    ["abc", "ABC listen", "music", "#4A4A4A", "A"],
    ["podcast", "Podcast", "music", "#7A4BB5", "P"],
    ["yt", "YouTube", "video", "#C43030", "YT"],
    ["netflix", "Netflix", "video", "#8A1C1C", "N"],
    ["plex", "Plex", "video", "#B8860B", "Px"],
    ["phone", "\u0110i\u1EC7n Tho\u1EA1i", "call", "#2E7D4F", "\u0110T"],
    ["gmsg", "Google Messages", "call", "#2A6FD6", "GM"],
    ["wa", "WhatsApp", "call", "#1E8E5A", "W"],
    ["msgr", "Messenger", "call", "#6B4BD8", "M"],
    ["shield", "Tom's Shield", "tt", "#1F5FAE", "TS"],
    ["mic", "Tom's Mic", "tt", "#8F3FA8", "TM"],
    ["cal", "L\u1ECBch Google", "other", "#2A6FD6", "L"],
    ["chrome", "Chrome", "other", "#3A7F3A", "C"],
    ["gku", "GKU GO (dashcam)", "other", "#5A5A5A", "G"],
    ["cam", "M\xE1y \u1EA2nh", "other", "#555F6B", "MA"],
    ["w-clock", "\u0110\u1ED3ng H\u1ED3 L\u1EADt", "widget", "#0D2C40", "\u231A"],
    ["w-wx", "Th\u1EDDi Ti\u1EBFt", "widget", "#0D2C40", "\u2601"],
    ["w-obd", "Th\xF4ng S\u1ED1 Xe", "widget", "#0D2C40", "OBD"],
    ["w-cal", "L\u1ECBch H\u1EB9n", "widget", "#0D2C40", "\u{1F4C5}"],
    ["w-cam", "Camera Giao Th\xF4ng", "widget", "#0D2C40", "CAM"]
  ];
  const DEF_NOW = { music: ["B\xE0i h\xE1t m\u1EABu 1", "Tom's Car", "Ch\u01B0a ph\xE1t nh\u1EA1c"], radio: ["ABC Melbourne", "Radio \xB7 tr\u1EF1c ti\u1EBFp", "Ch\u01B0a ph\xE1t radio"], podcast: ["Podcast m\u1EABu 1", "Podcast \xB7 t\u1EADp m\u1EDBi", "Ch\u01B0a ph\xE1t podcast"] };
  const RADIO = {
    au: [["abcnews", "ABC News", "Tin t\u1EE9c 24 gi\u1EDD", "A", "#2B2B2B"], ["abcclassic", "ABC Classic", "Nh\u1EA1c c\u1ED5 \u0111i\u1EC3n", "A", "#2B2B2B"], ["triplej", "triple j", "Nh\u1EA1c tr\u1EBB", "J", "#B83232"], ["sbs1", "SBS Radio 1", "\u0110a ng\xF4n ng\u1EEF", "S", "#1F5FAE"]],
    vn: [["sbsvn", "SBS Ti\u1EBFng Vi\u1EC7t", "Ch\u01B0\u01A1ng tr\xECnh ti\u1EBFng Vi\u1EC7t c\u1EE7a SBS", "S", "#1F5FAE"], ["vov", "VOV (Vi\u1EC7t Nam)", "\u0110\xE0i Ti\u1EBFng n\xF3i Vi\u1EC7t Nam", "V", "#C8102E"], ["voh", "VOH (TP.HCM)", "\u0110\xE0i Ph\xE1t thanh TP.HCM", "V", "#C8102E"]]
  };
  const REGION_ABC = [["Melbourne", "ABC Melbourne"], ["Ballarat", "ABC Ballarat"], ["Wimmera", "ABC Wimmera"], ["Keith", "ABC \u0111\u1ECBa ph\u01B0\u01A1ng v\xF9ng Keith"], ["Adelaide", "ABC Adelaide"]];
  const OFTEN = ["waze", "spotify", "yt", "gmaps", "phone"];
  const ZONES = { fw: [110, "Freeway"], town: [80, "Th\u1ECB tr\u1EA5n"], res: [50, "Khu d\xE2n c\u01B0"], school: [40, "School Zone"], none: [100, "Kh\xF4ng d\u1EEF li\u1EC7u"] };
  const STY = {
    neon: { label: "Neon", font: "'Chakra Petch', sans-serif", fw: 700, fst: "normal", base: "#CFF6FF", glow: "0 0 20px rgba(95,212,240,0.6)", ls: "0px" },
    led: { label: "S\u1ED1 LED", font: "'Courier New', monospace", fw: 700, fst: "italic", base: "#7BFF9A", glow: "0 0 12px rgba(123,255,154,0.45)", ls: "4px" },
    analog: { label: "Kim \u0110\u1ED3ng H\u1ED3", font: "'Chakra Petch', sans-serif", fw: 600, fst: "normal", base: "#E8F1F5", glow: "none", ls: "0px" },
    minimal: { label: "T\u1ED1i Gi\u1EA3n", font: "'Segoe UI', system-ui, sans-serif", fw: 300, fst: "normal", base: "#E8F1F5", glow: "none", ls: "0px" },
    au: { label: "Bi\u1EC3n B\xE1o \xDAc", font: "Overpass, sans-serif", fw: 800, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    rally: { label: "Rally", font: "'Chakra Petch', sans-serif", fw: 700, fst: "italic", base: "#FFD08A", glow: "none", ls: "-2px" },
    retro: { label: "Retro X\u01B0a", font: "Georgia, 'Times New Roman', serif", fw: 700, fst: "normal", base: "#F3E2B8", glow: "0 0 8px rgba(243,226,184,0.3)", ls: "0px" },
    // 0.9.25 (#289): 3D number styles — they change the number inside the speed panel on the main screen
    oneui3d: { label: "N\u1ED5i 3D One UI", font: "'Segoe UI', system-ui, sans-serif", fw: 700, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    glass3d: { label: "K\xEDnh 3D c\xF3 chi\u1EC1u s\xE2u", font: "'Segoe UI', system-ui, sans-serif", fw: 700, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    metal: { label: "Kim lo\u1EA1i ch\u1EA3i", font: "Bahnschrift, 'Barlow Semi Condensed', sans-serif", fw: 700, fst: "normal", base: "#E8EEF2", glow: "none", ls: "0px" },
    led3d: { label: "LED 3D nghi\xEAng", font: "'Courier New', monospace", fw: 700, fst: "italic", base: "#9DFFB0", glow: "0 0 10px rgba(123,255,154,0.6)", ls: "2px" },
    emboss: { label: "S\u1ED1 kh\u1EAFc n\u1ED5i", font: "Bahnschrift, 'Barlow Semi Condensed', sans-serif", fw: 700, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    gauge3d: { label: "\u0110\u1ED3ng h\u1ED3 3D c\xF3 v\xE0nh", font: "'Chakra Petch', sans-serif", fw: 700, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    /* 0.9.30 (#335): mirror / clear / long shadow / etched glass numbers (drawn by v30.js) */
    chrome: { label: "S\u1ED1 g\u01B0\u01A1ng chrome", font: "'Segoe UI', system-ui, sans-serif", fw: 800, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    clear: { label: "S\u1ED1 trong su\u1ED1t vi\u1EC1n tr\u1EAFng", font: "'Segoe UI', system-ui, sans-serif", fw: 800, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    oneuil: { label: "S\u1ED1 One UI b\xF3ng d\xE0i", font: "'Segoe UI', system-ui, sans-serif", fw: 800, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" },
    etch: { label: "S\u1ED1 k\xEDnh kh\u1EAFc n\u1ED5i", font: "Bahnschrift, 'Barlow Semi Condensed', sans-serif", fw: 700, fst: "normal", base: "#FFFFFF", glow: "none", ls: "0px" }
  };
  const CLK = {
    neon: { label: "Neon", font: "'Chakra Petch', sans-serif", fw: 700, fst: "normal", c: "#CFF6FF", glow: "0 0 12px rgba(95,212,240,0.6)", ls: "0px" },
    flip: { label: "L\u1EADt HTC" },
    led: { label: "S\u1ED1 LED", font: "'Courier New', monospace", fw: 700, fst: "italic", c: "#7BFF9A", glow: "0 0 8px rgba(123,255,154,0.45)", ls: "2px" },
    analog: { label: "Kim Nh\u1ECF", font: "'Chakra Petch', sans-serif", fw: 600, fst: "normal", c: "#E8F1F5", glow: "none", ls: "0px" },
    minimal: { label: "T\u1ED1i Gi\u1EA3n", font: "'Segoe UI', system-ui, sans-serif", fw: 300, fst: "normal", c: "#E8F1F5", glow: "none", ls: "0px" },
    au: { label: "Bi\u1EC3n B\xE1o \xDAc", font: "Overpass, sans-serif", fw: 800, fst: "normal", c: "#FFFFFF", glow: "none", ls: "0px" },
    retro: { label: "Retro X\u01B0a", font: "Georgia, 'Times New Roman', serif", fw: 700, fst: "normal", c: "#F3E2B8", glow: "none", ls: "0px" }
  };
  const WXI = {
    clear: ["M24 14a10 10 0 1 0 0 20a10 10 0 1 0 0-20z", "#FBB040", "M24 4v5M24 39v5M4 24h5M39 24h5M9.9 9.9l3.5 3.5M34.6 34.6l3.5 3.5M9.9 38.1l3.5-3.5M34.6 13.4l3.5-3.5", "none", "#FBB040"],
    night: ["M34 29A12 12 0 1 1 19 12a9.5 9.5 0 0 0 15 17z", "#F3EBD2", "M0 0", "none", "none"],
    cloudy: ["M14 34h20a7 7 0 0 0 0-14 9 9 0 0 0-17.3-2.4A6.5 6.5 0 0 0 14 34z", "#CFE6EE", "M0 0", "none", "none"],
    rain: ["M14 28h20a7 7 0 0 0 0-14 9 9 0 0 0-17.3-2.4A6.5 6.5 0 0 0 14 28z", "#B7CAD4", "M17 33l-1.5 4M25 33l-1.5 4M33 33l-1.5 4", "none", "#5FD4F0"],
    storm: ["M14 28h20a7 7 0 0 0 0-14 9 9 0 0 0-17.3-2.4A6.5 6.5 0 0 0 14 28z", "#8FA2AD", "M26 27l-6 9h6l-4 9 10-12h-6l4-6z", "#FBB040", "none"],
    fog: ["M0 0", "none", "M8 16h32M5 24h38M9 32h30M13 40h22", "none", "#CFE6EE"]
  };
  const WXVI = { clear: "N\u1EAFng", night: "Tr\u1EDDi quang", cloudy: "Nhi\u1EC1u m\xE2y", rain: "M\u01B0a", storm: "Gi\xF4ng", fog: "S\u01B0\u01A1ng m\xF9" };
  const SIZES = { S: [70, 190], M: [94, 230], L: [118, 270] };
  const polar = (deg, r) => [100 + r * Math.cos(deg * Math.PI / 180), 100 + r * Math.sin(deg * Math.PI / 180)];
  const arcPath = (f, r) => {
    if (f <= 1e-3) return "M0 0";
    f = Math.min(1, f);
    const a = polar(135, r), b = polar(135 + 270 * f, r);
    return "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 " + (270 * f > 180 ? 1 : 0) + " 1 " + b[0].toFixed(1) + " " + b[1].toFixed(1);
  };
  let DIALT = "";
  for (let v = 0; v <= 160; v += 20) {
    const a = 135 + 270 * v / 160, p = polar(a, 92), q = polar(a, 80);
    DIALT += "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " L" + q[0].toFixed(1) + " " + q[1].toFixed(1) + " ";
  }
  class Component extends DCLogic {
    constructor(props) {
      super(props);
      let sv = {};
      try {
        sv = JSON.parse(window.localStorage.getItem(STORE) || "{}") || {};
      } catch (e) {
        sv = {};
      }
      try {
        const s1 = JSON.parse(window.localStorage.getItem(STORE + "-set") || "null");
        if (s1 && typeof s1 === "object") sv.set = s1;
      } catch (e) {
      }
      if (sv.set && !sv.set.v14) {
        if (sv.set.chimeVol === 60) sv.set.chimeVol = 100;
        sv.set.v14 = true;
      }
      if (sv.set && !sv.set.v15) {
        sv.set.musicApp = "builtin";
        sv.set.musicAppName = "Tom's Car";
        sv.set.v15 = true;
      }
      this.state = {
        scr: "home",
        boot: "splash",
        drive: false,
        playing: false,
        perm: false,
        now: Date.now(),
        last: Date.now(),
        grp: "chung",
        exitOpen: false,
        createOpen: false,
        rtCheck: false,
        listOpen: false,
        leg: "go",
        pos: 167,
        trips: sv.trips || [],
        tripId: sv.tripId || "mel-adl",
        melStore: sv.melStore || null,
        tripDlg: false,
        ntFrom: "",
        ntTo: "",
        ntMsg: "",
        ntBusy: false,
        goList: sv.goList || DEF_GO.slice(),
        backList: sv.backList || DEF_BACK.slice(),
        skip: sv.skip || {},
        dlg: null,
        delId: null,
        stopId: null,
        split: 0.36,
        lastSplit: 0.5,
        dragging: false,
        cat: "fuel",
        dexMode: "after",
        dexTwo: true,
        dexTask: true,
        z: 1,
        zMode: "all",
        fx: 400,
        panning: false,
        panX0: 0,
        fx0: 400,
        panAt: 0,
        speed: 92,
        noGps: false,
        zone: "fw",
        pendZone: null,
        pendAt: 0,
        popAt: 0,
        statsOpen: false,
        call: null,
        callAt: 0,
        mute: false,
        spkCar: true,
        toast: "",
        toastAt: 0,
        ctTab: "calls",
        ctApp: "all",
        rpName: "",
        rpApp: "",
        wsSel: ["waze", "spotify"],
        wsGrp: "often",
        wsQ: "",
        src: "music",
        mpOpen: false,
        mpTab: "queue",
        panelAt: 0,
        nowT: "",
        nowS: "",
        favs: { abcm: 1, sbsvn: 1 },
        va: false,
        set: (() => {
          const st0 = Object.assign({}, DEFAULTS, sv.set || {});
          if (!st0.mig919) {
            st0.mig919 = 1;
            st0.idleLayout = "3d";
            if (st0.bootFx === "full" || st0.bootFx === "short") st0.bootFx = "random";
          }
          if (!st0.mig920) {
            st0.mig920 = 1;
            st0.driveRec = true;
          }
          return st0;
        })(),
        // 0.9.19: idle screen → 3D once (#207), old opening values → random (#208)
        live: {},
        narrow: false,
        wsList: sv.wsList || [],
        wsName: "",
        apps: null,
        places: {},
        placesBusy: false,
        calls: null,
        msgs: null,
        radioLists: null,
        addQ: "",
        addLink: "",
        addMsg: "",
        custom: sv.custom || {},
        photos: sv.photos || {},
        commons: {},
        vaHeard: "",
        vaHint: "",
        clkBig: false,
        legManual: false,
        savedPl: sv.savedPl || []
      };
      if (APP) this.state.boot = "splash";
    }
    componentDidMount() {
      if (APP) window.__uiComp = this;
      this.tick = setInterval(() => {
        const S = this.state, now = Date.now();
        const lv0 = S.live || {};
        if (APP && (lv0.speed || 0) > 10 && (S.set || {}).autoMap !== false && (S.scr === "search" || S.scr === "contacts") && now - S.last > 15e3 && !S.dlg) {
          this.setState({ scr: "home" });
          return;
        }
        if (S.pendZone && now - S.pendAt >= 2e3) this.setState({ now, zone: S.pendZone, pendZone: null, popAt: now });
        else this.setState({ now });
      }, 1e3);
      this.startBoot();
      setTimeout(() => {
        const c0 = this.state.set || {};
        if (APP && c0.chimeOn !== false && c0.chime !== "off") tcn("chime", JSON.stringify({ name: "chime_" + (c0.chime || "soft"), vol: c0.chimeVol == null ? 100 : c0.chimeVol, silent: c0.chimeSilent !== false }));
      }, 250);
      setTimeout(() => {
        this.syncNative(this.state.set);
        if (APP && this.state.set.autoPlay) tcn("media", "autoplay");
        if (APP) {
          if (!this.state.set.jbImp) tcn("media", "jbquery");
          tcn("voice", "report");
        }
      }, 1500);
    }
    syncNative(C2) {
      if (!APP) return;
      tcn("media", "app:" + (C2.musicApp && C2.musicApp !== "jukebox" ? C2.musicApp : "builtin"));
      tcn("bubble", C2.bubbleOn === false ? "off" : "on");
      tcn("obdOn", C2.obdOn || C2.spSrc === "obd" ? "1" : "0");
      tcn("cmdExt", C2.cmdExt || "app");
      tcn("voice", "cfg:" + JSON.stringify({ lang: C2.lang === "en" ? "en" : "vi", clip: C2.vnVoice || "", rate: +C2.ttsRate || 1, pitch: +C2.ttsPitch || 1, voice: C2.ttsVoice || "", sens: C2.hotSens == null ? 1 : +C2.hotSens, muteMusic: !!C2.hotMuteMusic, hot: C2.hotOn !== false, navVol: +C2.navVol || 80, asVol: C2.asVol == null ? 100 : +C2.asVol, duck: !!C2.asDuck, slang: C2.voiceLang && C2.voiceLang !== "auto" ? C2.voiceLang : C2.lang === "en" ? "en" : "vi", enVoice: C2.enVoice || "android", enName: C2.enVoiceName || "" }));
    }
    componentWillUnmount() {
      clearInterval(this.tick);
      clearTimeout(this.b1);
      clearTimeout(this.b2);
    }
    // 0.9.12 (#111): which screen opens after the splash, and how long the splash stays
    startScr() {
      let k = "home";
      if (k === "last") {
        try {
          k = localStorage.getItem("tc-lastScr") || "home";
        } catch (e) {
          k = "home";
        }
      }
      if (k === "ws") {
        const L = C.wsLastLaunch;
        k = "home";
        if (L && L.apps) {
          if (APP) tcn("launch", JSON.stringify(L.apps));
          if (L.rt) k = "rt";
        }
      }
      if (k === "trip" || k === "contacts") k = "home";
      return ["home", "rt", "contacts", "search", "split", "dex"].indexOf(k) >= 0 ? k : "home";
    }
    // 0.9.18 (#180): opening effects (boot.js). "Tắt" keeps the old logo screen (Màn hình chào).
    bootFx() {
      const C2 = this.state.set || {};
      let k = C2.bootFx || "random";
      if (k === "full" || k === "short") k = "random";
      if (!window.TCBoot || k === "off") return false;
      this.setState({ boot: null, scr: this.startScr(), last: Date.now() });
      setTimeout(() => window.TCBoot.play({ kind: k, mapFly: true, lang: C2.lang === "en" ? "en" : "vi" }), 30);
      return true;
    }
    startBoot() {
      clearTimeout(this.b1);
      clearTimeout(this.b2);
      if (!this.__closeHook && typeof document !== "undefined") {
        this.__closeHook = 1;
        const mark = () => {
          try {
            localStorage.setItem("tc-closeAt", String(Date.now()));
          } catch (e) {
          }
        };
        document.addEventListener("visibilitychange", () => {
          if (document.hidden) mark();
        });
        window.addEventListener("pagehide", mark);
      }
      if (this.bootFx()) return;
      const C2 = this.state.set || {}, sec = C2.splashSec == null ? 3 : +C2.splashSec;
      if (!sec) {
        this.setState({ boot: null, scr: this.startScr(), last: Date.now() });
        return;
      }
      this.setState({ boot: "splash", scr: "home", last: Date.now() });
      this.b2 = setTimeout(() => this.setState({ boot: null, scr: this.startScr(), last: Date.now() }), sec * 1e3 + 200);
    }
    save(patch) {
      const st = Object.assign({}, this.state, patch);
      const put = (k, v) => {
        try {
          window.localStorage.setItem(k, v);
          return true;
        } catch (e) {
          return false;
        }
      };
      const setJ = JSON.stringify(st.set || {});
      if (!put(STORE + "-set", setJ)) {
        ["tc-places", "tc-logos2", "tc-drive-cur", "tc-drive-prev"].forEach((k) => {
          try {
            window.localStorage.removeItem(k);
          } catch (e) {
          }
        });
        put(STORE + "-set", setJ);
      }
      try {
        window.localStorage.setItem(STORE, JSON.stringify({ set: st.set, goList: st.goList, backList: st.backList, skip: st.skip, wsList: st.wsList, custom: st.custom, photos: st.photos, savedPl: st.savedPl, trips: st.trips, tripId: st.tripId, melStore: st.melStore }));
      } catch (e) {
      }
      this.setState(patch);
    }
    // 0.9.17 (#174): backup / restore / quick bug report / demo drive
    lsDump() {
      const o = {};
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (/^tc-/.test(k) && !/placeph|fuel|tile|logo|wxc|radioc/i.test(k)) o[k] = localStorage.getItem(k);
        }
      } catch (e) {
      }
      return o;
    }
    backup(quiet) {
      const data = JSON.stringify({ app: "Tom's Car", kind: "backup", ver: window.TC_VERSION || "", at: (/* @__PURE__ */ new Date()).toISOString(), ls: this.lsDump() });
      if (!APP) {
        this.toast("Sao l\u01B0u ch\u1EC9 c\xF3 trong app");
        return;
      }
      this.__bkQuiet = !!quiet;
      tcn("backup", data);
    }
    onBackup(r) {
      if (this.__bkQuiet) {
        this.__bkQuiet = false;
        return;
      }
      if (r && r.ok) {
        const t = /* @__PURE__ */ new Date();
        this.save({ bkAt: ("0" + t.getDate()).slice(-2) + "/" + ("0" + (t.getMonth() + 1)).slice(-2) + " " + ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2) });
        this.toast("\u0110\xE3 sao l\u01B0u: T\u1EA3i V\u1EC1 \u203A " + r.name);
      } else this.toast("Ch\u01B0a sao l\u01B0u \u0111\u01B0\u1EE3c \u2014 m\xE1y kh\xF4ng cho ghi v\xE0o T\u1EA3i V\u1EC1");
    }
    restore() {
      if (!APP) {
        this.toast("Kh\xF4i ph\u1EE5c ch\u1EC9 c\xF3 trong app");
        return;
      }
      tcn("restore", "");
    }
    onRestore(r) {
      if (!r || r.cancel) return;
      let j = null;
      try {
        j = JSON.parse(r.text || "");
      } catch (e) {
      }
      if (!j || j.kind !== "backup" || !j.ls) {
        this.toast("File n\xE0y kh\xF4ng ph\u1EA3i file sao l\u01B0u c\u1EE7a Tom\u2019s Car");
        return;
      }
      this.backup(true);
      setTimeout(() => {
        try {
          Object.keys(j.ls).forEach((k) => {
            if (/^tc-/.test(k)) localStorage.setItem(k, j.ls[k]);
          });
        } catch (e) {
        }
        this.toast("\u0110\xE3 kh\xF4i ph\u1EE5c \u2014 app m\u1EDF l\u1EA1i\u2026");
        setTimeout(() => {
          try {
            location.reload();
          } catch (e) {
          }
        }, 1500);
      }, 800);
    }
    bugReport() {
      const C2 = this.state.set || {};
      const safe = Object.assign({}, C2);
      ["hereKey", "vicKey", "fuelKey"].forEach((k) => {
        if (safe[k]) safe[k] = "(c\xF3)";
      });
      const NV = window.NAV;
      const rep = {
        app: "Tom's Car",
        ver: window.TC_VERSION || "",
        at: (/* @__PURE__ */ new Date()).toISOString(),
        screen: this.state.scr,
        lang: C2.lang || "vi",
        size: [window.__stageW, window.__stageH, window.innerWidth, window.innerHeight],
        errors: (window.__tcErrs || []).slice(-40),
        settings: safe,
        nav: NV ? { debug: NV.debug ? NV.debug() : null, active: NV.st.active, toNext: NV.st.toNext, dest: NV.st.dest ? NV.st.dest.name : "", offRoute: NV.st.offRoute, rerouting: NV.st.rerouting } : null,
        hazards: NV && NV.hzView ? NV.hzView() : null,
        gps5min: NV && NV.lastFixes ? NV.lastFixes() : [],
        live: Object.assign({}, window.__lastLive || {}),
        navEvents: NV && NV._REC ? NV._REC.ev.slice(-400) : [],
        mapReports: (() => {
          try {
            return JSON.parse(localStorage.getItem("tc-mapbad") || "[]");
          } catch (e) {
            return [];
          }
        })()
      };
      if (!APP) {
        console.log(rep);
        this.toast("B\xE1o l\u1ED7i ch\u1EC9 c\xF3 trong app");
        return;
      }
      tcn("bugreport", JSON.stringify(rep));
      this.toast("\u0110ang gom b\xE1o l\u1ED7i\u2026 ch\u1ECDn Gmail r\u1ED3i b\u1EA5m G\u1EEDi");
    }
    demoDrive() {
      if (!window.NAV) return;
      window.NAV.demoStart();
      this.setState({ scr: "home", last: Date.now() });
    }
    setS(k, v) {
      const n0 = Object.assign({}, this.state.set, { [k]: v }), n = window.tcLock26 && n0.migr26 ? window.tcLock26(n0) : n0;
      this.save({ set: n });
      if (/^(cmdExt|obdOn|spSrc|musicApp|tts|hot|bubbleOn|vnVoice|viVoice|enV|voiceLang|enVoice|lang|navVol|asVol|asDuck)/.test(k)) this.syncNative(n);
      if (k === "jbFollow" && v) tcn("media", "jbquery");
    }
    toast(t) {
      this.setState({ toast: t, toastAt: Date.now() });
    }
    loadSchoolHol() {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = ".json,application/json,text/plain";
      inp.onchange = () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          const err = window.tcSchoolHolLoad ? window.tcSchoolHolLoad(String(rd.result || "")) : "L\u1ED7i";
          this.toast(err || "\u0110\xE3 n\u1EA1p l\u1ECBch ngh\u1EC9 h\u1ECDc m\u1EDBi");
          this.setState({ last: Date.now() });
        };
        rd.readAsText(f);
      };
      inp.click();
    }
    openTrips(q, open) {
      this.setState({ scr: "home", goOpen: true, goMenu: false, hjTab: "trips", tripQ: q || "", tripF: "all", tripOpen: open || null, tripSel: null, last: Date.now() });
    }
    // 0.9.13 (#125): the HERE key is pasted from the clipboard (Tom copies it in the HERE website)
    onClip(t) {
      const kind = this.__clipFor;
      if (kind !== "here" && kind !== "vic" && kind !== "fuel") return;
      this.__clipFor = "";
      const k = String(t || "").trim();
      if (kind === "fuel") {
        if (/^[A-Za-z0-9_\-.]{16,120}$/.test(k)) {
          this.setS("fuelKey", k);
          if (window.NAV && window.NAV.fuelPollNow) window.NAV.fuelPollNow();
          this.toast("\u0110\xE3 l\u01B0u kh\xF3a Servo Saver");
        } else this.toast(k ? "Ch\u1EEF v\u1EEBa ch\xE9p kh\xF4ng gi\u1ED1ng kh\xF3a Servo Saver \u2014 ch\xE9p l\u1EA1i r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a" : "B\u1ED9 nh\u1EDB t\u1EA1m \u0111ang tr\u1ED1ng \u2014 ch\xE9p kh\xF3a Servo Saver tr\u01B0\u1EDBc");
        return;
      }
      if (kind === "vic") {
        if (/^[A-Za-z0-9_-]{16,80}$/.test(k)) {
          this.setS("vicKey", k);
          if (window.NAV) window.NAV.hzPollNow();
          this.toast("\u0110\xE3 l\u01B0u kh\xF3a VicTraffic");
        } else this.toast(k ? "Ch\u1EEF v\u1EEBa ch\xE9p kh\xF4ng gi\u1ED1ng kh\xF3a VicTraffic \u2014 ch\xE9p l\u1EA1i r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a" : "B\u1ED9 nh\u1EDB t\u1EA1m \u0111ang tr\u1ED1ng \u2014 ch\xE9p kh\xF3a VicTraffic tr\u01B0\u1EDBc");
        return;
      }
      if (/^[A-Za-z0-9_-]{30,64}$/.test(k)) {
        this.setS("hereKey", k);
        this.toast("\u0110\xE3 l\u01B0u kh\xF3a HERE \u2014 chuy\u1EBFn sau t\xECm \u0111\u01B0\u1EDDng b\u1EB1ng HERE");
      } else this.toast(k ? "Ch\u1EEF v\u1EEBa ch\xE9p kh\xF4ng gi\u1ED1ng kh\xF3a HERE \u2014 ch\xE9p l\u1EA1i kh\xF3a r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a" : "B\u1ED9 nh\u1EDB t\u1EA1m \u0111ang tr\u1ED1ng \u2014 ch\xE9p kh\xF3a HERE tr\u01B0\u1EDBc");
    }
    say(t, sensitive) {
      if (window.tcTr) t = window.tcTr(t);
      this.toast(t);
      this.setState({ replyAt: Date.now() });
      if (APP && !(sensitive && this.state.set.privacy)) tcn("sayA", t);
    }
    // 0.9.28 (#329): Hey Tom's own Tăng âm
    boostReset() {
      this.save({ set: Object.assign({}, this.state.set, { boostMus: 100, boostNav: 100, boostAs: 100, boostPer: {} }) });
      if (APP) tcn("mus", JSON.stringify({ cmd: "boostReset" }));
      this.toast("T\u0103ng \xE2m: t\u1EA5t c\u1EA3 v\u1EC1 100%");
    }
    sayNav(t) {
      if (window.tcTr) t = window.tcTr(t);
      this.toast(t);
      if (APP && !(window.NAV && window.NAV.cfg && window.NAV.cfg.mute)) tcn("say", t);
    }
    // road warnings speak with the navigation voice (and its Tăng âm)
    runVoice(text) {
      const t = (text || "").toLowerCase();
      this.setState({ vaHeard: text });
      const cmds = this._cmds || [];
      for (const c of cmds) {
        const m = c.re && t.match(c.re);
        if (m) {
          setTimeout(() => c.run(m, text), 350);
          return;
        }
      }
      const r = this.state.vaRetry || 0;
      if (r < 1) {
        setTimeout(() => {
          this.setState({ va: true, vaRetry: r + 1, vaHint: 'M\xECnh nghe l\xE0 "' + text + '" \u2014 ch\u01B0a hi\u1EC3u, b\u1EA1n n\xF3i l\u1EA1i nha' });
          this.say("D\u1EA1, m\xECnh ch\u01B0a hi\u1EC3u. B\u1EA1n n\xF3i l\u1EA1i gi\xFAp m\xECnh nha");
          setTimeout(() => {
            if (this.state.va) tcn("voice", "start");
          }, 2600);
        }, 350);
        return;
      }
      setTimeout(() => {
        this.setState({ va: false, vaRetry: 0 });
        this.say("D\u1EA1, m\xECnh v\u1EABn ch\u01B0a hi\u1EC3u. B\u1EA1n b\u1EA5m n\xFAt mic th\u1EED l\u1EA1i nha");
      }, 350);
    }
    renderVals() {
      const self = this, S = this.state, C2 = window.tcLock26 ? window.tcLock26(S.set) : S.set;
      const LV = S.live || {};
      const fxLite = !!(window.NAV && NAV.lowFx) || !!(window.TCBoot && TCBoot.weak && TCBoot.weak()) || !!(LV.bat && LV.bat.level != null && LV.bat.level < 15 && !LV.bat.charging);
      const fxRetro = C2.fx3d === "retro" && !fxLite;
      const holdDown = (key, hold, ms) => (e) => {
        clearTimeout(self.__hbT);
        self.__hbEat = null;
        self.__hb = { key, x: e.clientX, y: e.clientY, done: false };
        self.__hbT = setTimeout(() => {
          const h = self.__hb;
          if (h && h.key === key) {
            h.done = true;
            self.__hbEat = key;
            self.__hbEatAt = Date.now();
            try {
              if (navigator.vibrate) navigator.vibrate(25);
            } catch (er) {
            }
            hold();
          }
        }, ms || 550);
      };
      const holdUp = () => {
        clearTimeout(self.__hbT);
        self.__hb = null;
      };
      const tapNoHold = (key, fn) => () => {
        if (self.__hbEat === key && Date.now() - (self.__hbEatAt || 0) < 1500) {
          self.__hbEat = null;
          return;
        }
        fn();
      };
      const drive = APP ? (LV.speed || 0) >= 8 : S.drive;
      const kbLk = drive && C2.kbLock === true;
      {
        const vNow = APP ? LV.speed || 0 : S.drive ? 40 : 0, tN = Date.now();
        if (vNow >= 10) {
          if (!self.__mvHi) self.__mvHi = tN;
          self.__mvLo = 0;
          if (tN - self.__mvHi > 3e3) self.__moving = true;
        } else if (vNow < 3) {
          if (!self.__mvLo) self.__mvLo = tN;
          self.__mvHi = 0;
          if (tN - self.__mvLo > 5e3) self.__moving = false;
        } else {
          self.__mvHi = 0;
          self.__mvLo = 0;
        }
      }
      const moving = !!self.__moving;
      const FX_ALL = ["off", "modern", "retro", "kinhnoi", "kinhlong", "giay", "carbon", "goda"], FX_GLASS = ["kinhnoi", "kinhlong"];
      const fxKey = (() => {
        const k = C2.fx3d || "modern";
        return ["off", "modern", "retro", "carbon", "goda"].indexOf(k) >= 0 ? k : "modern";
      })();
      const icSet = "oneA";
      const p2 = (n) => String(n).padStart(2, "0");
      const d = new Date(S.now);
      const samTod = window.tcTod ? window.tcTod(d) : d.getHours() < 6 || d.getHours() >= 20 ? "night" : "day";
      const dnMode = C2.dayNight || "auto";
      const samNight = window.__tcTunnel && C2.tunOn !== false ? true : dnMode === "day" ? false : dnMode === "night" ? true : window.tcIsNight ? window.tcIsNight(d) : samTod === "night" || samTod === "dusk" && d.getHours() >= 20, samN = C2.topNight || "navy";
      const stW = window.__stageW || 1280, layA = C2.hdrGo !== false && stW >= 760;
      const navTop = layA && !!(window.NAV && window.NAV.st && window.NAV.st.active);
      const topU = stW - 40 - 24, topCkW = navTop ? Math.round(topU / 3) : Math.round(topU * (drive ? 0.21 : 0.28)), goW = navTop ? topU - 2 * Math.round(topU / 3) : layA ? Math.round((topU - topCkW) / 2) : Math.round(Math.max(380, Math.min(470, stW - 20 - 20 - 420 - 10 - 320 - 10))), topRdW = topU - topCkW - goW;
      const clock = C2.clock === "24" ? p2(d.getHours()) + ":" + p2(d.getMinutes()) : (d.getHours() % 12 || 12) + ":" + p2(d.getMinutes()) + (d.getHours() < 12 ? " SA" : " CH");
      const ON = { bg: "#FBB040", fg: "#2A1A00" }, OFF = { bg: "#0D2C40", fg: "#CFE6EE" };
      const go = (scr) => () => self.setState({ scr, dlg: null, listOpen: false, exitOpen: false, createOpen: false });
      const priv = C2.privacy;
      const nar = APP && !!S.narrow;
      let dk = { on: false }, mpPos = null;
      if (!S.boot && S.scr !== self.__lastScr) {
        self.__lastScr = S.scr;
        if (["home", "rt", "contacts", "search", "split", "dex"].indexOf(S.scr) >= 0) {
          try {
            localStorage.setItem("tc-lastScr", S.scr);
          } catch (e) {
          }
        }
      }
      const SCR = [["home", "H\xE0nh Tr\xECnh"], ["settings", "C\xE0i \u0110\u1EB7t"], ["rt", "Road Trip"], ["split", "Road Trip + B\u1EA3n \u0110\u1ED3"], ["dex", "Workspace DeX"], ["search", "T\xECm Ch\u1ED7"]];
      const scrBtns = SCR.map(([k, label]) => {
        const on = S.scr === k;
        return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: go(k) };
      });
      const idle = S.now - S.last > 5e3 && C2.autoDim && !S.boot;
      const opBottom = idle ? C2.dimBottom / 100 : 1;
      const opMusic = idle ? C2.dimMusic / 100 : 1;
      const CALL = APP ? LV.call && LV.call.state ? LV.call : null : S.call ? { state: S.call, since: S.callAt } : null;
      const inCall = !!CALL;
      const MD = window.__tcMediaFake || LV.media || null;
      const BI0 = (C2.musicApp || "builtin") === "builtin";
      const playing = APP ? S.src === "radio" && !BI0 ? !!(LV.radio && LV.radio.playing) : !!(MD && MD.playing) : S.playing;
      const showWave = playing && C2.wave !== "off" && !drive && !inCall && S.src === "music";
      const waveBars = WAVE.map((w, i) => ({ h: C2.wave === "tt" ? w.h : 6 + i % 4 * 3, del: w.del, cls: "wv", c: i < 20 ? "#FBB040" : "rgba(95,212,240,0.75)" }));
      const wxCode0 = APP ? LV.wx && LV.wx.code : "rain";
      const rainy = wxCode0 === "rain" || wxCode0 === "storm";
      const rainOn = C2.rainFx && !drive && rainy;
      const LM = APP ? LV.limit : { v: ZONES[S.zone][0], est: S.zone === "none", school: S.zone === "school", label: ZONES[S.zone][1], at: S.popAt, ahead: S.pendZone ? ZONES[S.pendZone][0] : null };
      const zinfo = [LM ? LM.v : 0, LM ? LM.label || "" : ""], est = !!(LM && LM.est) && APP, limDis = !!(LM && LM.dis), lim = LM && !est && !limDis ? LM.v : 999;
      const spdRaw = !APP ? drive ? S.speed : 0 : C2.spSrc === "obd" ? LV.obdSpeed != null ? LV.obdSpeed : LV.gpsSpeed : LV.gpsSpeed != null ? LV.gpsSpeed : LV.obdSpeed;
      const spd0 = spdRaw != null ? spdRaw < 5 && C2.spSrc !== "obd" && LV.obdSpeed == null && (LV.acc == null || LV.acc > 12) || spdRaw < 3 ? 0 : spdRaw : APP && LV.fresh ? 0 : null;
      const lost = APP ? spd0 == null : drive && S.noGps;
      if (spd0 >= 10) self.__mvAt = Date.now();
      {
        const mv = !!self.__mvAt && Date.now() - self.__mvAt < 18e4;
        if (APP && self.__mvSent !== mv) {
          self.__mvSent = mv;
          tcn("mus", JSON.stringify({ cmd: "drive", on: mv }));
        }
      }
      const spd = Math.max(0, Math.round((spd0 || 0) + (spd0 > 3 ? C2.spCal || 0 : 0)));
      const styKey = C2.spAuto ? "neon" : C2.spStyle;
      const st = STY[styKey] || STY.neon;
      const over = LM ? spd - lim : 0;
      const col = lost ? "#5E8496" : over > 3 && !est ? "#FF7A7A" : over >= 1 ? "#FFC46B" : st.base;
      const spPct = C2.spSizeP != null ? +C2.spSizeP : { S: 75, M: 100, L: 125 }[C2.spSize] || 100, sz = [Math.round(94 * spPct / 100), Math.round(230 * (0.6 + 0.4 * spPct / 100))];
      const parked = !drive;
      const fs0 = styKey === "analog" ? Math.round(sz[0] * 0.5) : sz[0];
      const needle = polar(135 + 270 * Math.min(spd, 160) / 160, 70);
      const sb = {
        limTap: () => {
          if (APP) self.setState({ dlg: "limfix" });
        },
        num: lost ? "\u2013 \u2013" : String(spd),
        unit: C2.unit === "mph" ? "mph" : "km/g",
        fs: parked ? Math.round(fs0 * 0.62) : fs0,
        ring: parked ? Math.round(sz[1] * 0.7) : sz[1],
        mt: styKey === "analog" ? 60 : 0,
        font: st.font,
        fw: st.fw,
        fst: st.fst,
        ls: st.ls,
        c: col,
        glow: lost ? "none" : st.glow,
        showRing: C2.spRing && styKey !== "analog" && !parked,
        analog: styKey === "analog",
        rally: styKey === "rally" && !parked,
        arcBg: arcPath(1, 90),
        arc: arcPath(lost ? 0 : spd / lim, 90),
        ticks: DIALT,
        nx: needle[0].toFixed(1),
        ny: needle[1].toFixed(1),
        barW: Math.min(100, Math.round(spd / 160 * 100)),
        parked,
        tap: () => {
          if (!drive) self.setState({ statsOpen: !S.statsOpen });
        },
        statsOpen: S.statsOpen && parked,
        aria: "T\u1ED1c \u0111\u1ED9 " + (lost ? "m\u1EA5t GPS" : spd + " km/g"),
        limShow: !!LM,
        limBottom: !!LM && (C2.spPanel || "a") === "off",
        roadB: window.NAV && window.NAV.st.active && !nar && (S.scr === "home" || S.scr === "rt") ? S.etaOpen ? 176 : 156 : 128,
        roadOn: (C2.spPanel || "a") !== "off" && !!(zinfo[1] && !est),
        road: zinfo[1],
        lim: !LM ? "" : est ? "--" : limDis ? "?" : LM.v,
        limAria: !LM ? "" : est ? "Ch\u01B0a r\xF5 gi\u1EDBi h\u1EA1n t\u1ED1c \u0111\u1ED9" : limDis ? "Hai b\u1EA3n \u0111\u1ED3 ghi kh\xE1c nhau: " + LM.v + " v\xE0 " + LM.alt : "Gi\u1EDBi h\u1EA1n " + LM.v,
        limBorder: LM && LM.mine ? "3px solid #FBB040" : "0",
        limNote: est ? "ch\u01B0a r\xF5 \xB7 gi\u1EEF \u0111\u1EC3 s\u1EEDa" : limDis ? "HERE " + LM.v + " \xB7 OSM " + LM.alt : LM && LM.mine ? "s\u1ED1 c\u1EE7a Tom" : LM && LM.school ? "School Zone \xB7 gi\u1EDD h\u1ECDc" : zinfo[1],
        limNoteC: est || limDis ? "#FBB040" : "#CFE6EE",
        pop: !!(LM && LM.at && S.now - LM.at < 4500),
        zoneL: (est ? "\u01AF\u1EDBc t\xEDnh \xB7 " : "V\xE0o v\xF9ng m\u1EDBi \xB7 ") + zinfo[1],
        ahead: !!(LM && LM.ahead),
        aheadL: LM && LM.ahead ? LM.ahead + "" : "",
        stats: APP ? LV.today ? "H\xF4m nay: " + LV.today.km + " km \xB7 TB " + LV.today.avg + " km/g \xB7 cao nh\u1EA5t " + LV.today.max + " km/g" : "Ch\u01B0a c\xF3 chuy\u1EBFn n\xE0o h\xF4m nay" : "H\xF4m nay: 167 km \xB7 TB 78 km/g \xB7 cao nh\u1EA5t 104 km/g (m\u1EABu)"
      };
      const zones = Object.keys(ZONES).map((k) => {
        const on = (S.pendZone || S.zone) === k;
        return { label: ZONES[k][1] + " " + ZONES[k][0], on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
          if (k !== S.zone) self.setState({ pendZone: k, pendAt: Date.now() });
        } };
      });
      const prevSheet = !!(window.NAV && NAV.st.route && !NAV.st.active && S.scr === "home" && !(NAV.st.arrivedAt && Date.now() - NAV.st.arrivedAt < 45e3));
      const shl0 = !nar && (S.scr === "home" || S.scr === "rt") && !prevSheet, sppK = ["sam", "gl", "chr", "o3d", "ring", "off"].indexOf(C2.spPanel) >= 0 ? C2.spPanel : "sam", limOk = !!LM, tolr = [0, 2, 5].indexOf(C2.spTol) >= 0 ? C2.spTol : 2;
      const overP = limOk && !lost && spd > lim + tolr, nearP = limOk && !lost && !overP && spd >= lim - 5;
      if (APP && overP && !self.__overWas && C2.spWarn !== false && S.now - (self.__tingAt || 0) > 2e4) {
        self.__tingAt = S.now;
        tcn("ting");
      }
      self.__overWas = overP;
      const overBig = overP && spd > lim + tolr + 8, spState = overBig ? "red" : overP ? "orange" : "ok";
      const parkedP = APP ? (LV.parkedMin || 0) >= 1 && !drive : !drive;
      const schoolP = !!(LM && LM.school) && limOk, schoolT = LM && LM.schoolTimes ? LM.schoolTimes : "8:00\u20139:30 \xB7 14:30\u201316:00";
      const hdgP = (() => {
        try {
          const n = window.NAV && NAV.debug ? NAV.debug().carBrg : null;
          return n != null ? n : LV.bearing != null ? LV.bearing : 0;
        } catch (e) {
          return 0;
        }
      })();
      const HD8 = C2.lang === "en" ? ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] : ["B", "\u0110B", "\u0110", "\u0110N", "N", "TN", "T", "TB"];
      const statsOn = !!S.spStats && S.now - S.spStats < 6e3;
      const spp = {
        k: (self.__sppK || 1).toFixed(3),
        mt: (self.__sppMT || 0).toFixed(1),
        a: false,
        b: false,
        c: false,
        limTxt: limOk ? " \xB7 " + (est ? "--" : limDis ? "?" : LM.v) : "",
        sam: sppK !== "off" && shl0,
        au: false,
        arcS: false,
        min: false,
        st: spState,
        /* 0.9.30 (#334): Tròn xanh One UI + A1–A4 share one button, v30.js gives each its look */
        ringOn: sppK === "ring",
        ringDash: Math.round(Math.min(1, (lost ? 0 : spd) / Math.max(limOk && lim < 999 ? lim : 110, 30)) * 100) + " 100",
        ringCol: spState === "red" ? "#FF4B4B" : spState === "orange" || nearP ? "#FFA726" : "#5FE3A1",
        fill: spState === "red" ? "#D7261E" : spState === "orange" ? "#F08C00" : samNight && samN !== "blue" ? "#123A6B" : "#2F7FE0",
        numCol: spState === "red" ? "#D7261E" : spState === "orange" ? "#C96F00" : "",
        dash: Math.round(Math.min(1, (lost ? 0 : spd) / 120) * 100) + " 100",
        arcCol: spState === "red" ? "#D7261E" : spState === "orange" ? "#F08C00" : "#2F7FE0",
        tkX1: (60 + 40 * Math.cos((135 + 270 * Math.min(lim < 999 ? lim : 60, 120) / 120) * Math.PI / 180)).toFixed(1),
        tkY1: (57 + 40 * Math.sin((135 + 270 * Math.min(lim < 999 ? lim : 60, 120) / 120) * Math.PI / 180)).toFixed(1),
        tkX2: (60 + 56 * Math.cos((135 + 270 * Math.min(lim < 999 ? lim : 60, 120) / 120) * Math.PI / 180)).toFixed(1),
        tkY2: (57 + 56 * Math.sin((135 + 270 * Math.min(lim < 999 ? lim : 60, 120) / 120) * Math.PI / 180)).toFixed(1),
        schoolOn: schoolP && shl0 && sppK !== "off",
        schoolT,
        cmpOn: parkedP && shl0 && sppK !== "off" && false,
        cmpRot: (-hdgP).toFixed(0),
        cmpL: HD8[Math.round((hdgP % 360 + 360) % 360 / 45) % 8] + " " + Math.round((hdgP % 360 + 360) % 360) + "\xB0",
        statsOn: statsOn && shl0,
        statsL: APP ? LV.today ? "Cao nh\u1EA5t " + LV.today.max + " \xB7 TB " + LV.today.avg + " km/g \xB7 " + String(LV.today.km).replace(".", ",") + " km" : "Ch\u01B0a c\xF3 chuy\u1EBFn h\xF4m nay" : "Cao nh\u1EA5t 82 \xB7 TB 47 km/g \xB7 38 ph\xFAt",
        tapStats: tapNoHold("spp", () => self.setState({ spStats: S.spStats && S.now - S.spStats < 6e3 ? 0 : Date.now() })),
        limOn: limOk,
        lim: limOk ? est ? "--" : limDis ? "?" : LM.v : "",
        v: lost ? "\u2013\u2013" : String(spd),
        bg: overP ? "#D6202A" : nearP ? "#B37A00" : "#0E1C24",
        blink: overP ? "spblink" : "",
        arc: Math.min(100, Math.round((lost ? 0 : spd) / Math.max(lim < 999 ? lim * 1.5 : 160, 60) * 100)),
        arcC: overP ? "#FF3B3B" : nearP ? "#F5B301" : "#3ECF8E",
        numC: overP ? "#FF6B6B" : "#FFFFFF",
        cRing: overP ? "#FFFFFF" : "#D6202A",
        cBg: overP ? "#D6202A" : "#FFFFFF",
        cFg: overP ? "#FFFFFF" : "#111111",
        cTag: overP ? "#D6202A" : "#FFFFFF",
        aheadOn: !!(LM && LM.ahead) && sppK !== "off" && shl0,
        ahead: LM && LM.ahead ? LM.ahead + " km/g" : "",
        aria: "T\u1ED1c \u0111\u1ED9 " + (lost ? "m\u1EA5t GPS" : spd + " km/g") + (limOk ? ", gi\u1EDBi h\u1EA1n " + lim : "") + " \u2014 ch\u1EA1m \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u b\u1EA3ng",
        cycle: tapNoHold("spp", () => self.setState({ spStats: S.spStats && S.now - S.spStats < 6e3 ? 0 : Date.now() })),
        down: holdDown("spp", () => {
          if (APP) self.setState({ dlg: "limfix" });
        }),
        up: holdUp
      };
      const VS = window.__voiceState || {};
      const tg = (k, label, hint) => ({ k, isToggle: true, label, hint, on: C2[k] ? "true" : "false", trackBg: C2[k] ? "#FBB040" : "#2B4252", knobX: C2[k] ? 32 : 4, tick: C2[k] ? "\u2713" : "", stateL: C2[k] ? "M\u1EDF" : "T\u1EAFt", stateC: C2[k] ? "#FFD08A" : "#8FC3D3", toggle: () => {
        self.setS(k, !C2[k]);
        self.preview(k, !C2[k]);
      }, rowTap: () => {
        self.setS(k, !C2[k]);
        self.preview(k, !C2[k]);
      }, rowCur: "pointer" });
      const sld = (k, label, hint, min, max, def, unit) => {
        const v = C2[k] != null ? C2[k] : def;
        const bA = (C2.barAlpha != null ? C2.barAlpha : 90) / 100, wO = (C2.waveOp != null ? C2.waveOp : 90) / 100, wH = C2.waveH != null ? C2.waveH : 34;
        return {
          k,
          isSlider: true,
          label,
          hint,
          min,
          max,
          val: v,
          valL: v + unit,
          slide: (e) => self.setS(k, +e.target.value),
          bp: /^(barAlpha|waveOp|waveH)$/.test(k),
          bpA: bA.toFixed(2),
          bpO: wO.toFixed(2),
          bpH: Math.round(Math.min(40, wH * 40 / 72)),
          /* 0.9.32 (#363 #372): a small sample right next to the slider */
          bpBot: k === "dimBottom",
          bpMus: k === "dimMusic",
          bpPan: k === "mpAlpha",
          bpV: (v / 100).toFixed(2)
        };
      };
      const PVG = { gd: "home", toc: "speed", map: "home", cho: "idle", dd: "nav" };
      const PEEK = { topBox: 1, tabStyle: 1, barCol: 1, tdot: 1, mpCov3: 1, icoSet: 1, rdFx: 1, rdHeat: 1, fx3d: 1, icSet: 1, wxStyle: 1, clkPill: 1, roadPill: 1, topNight: 1, topDrive: 1, boxBg: 1, boxOp: 1, topLook: 1, topLookCk: 1, topLookRd: 1, topLookGo: 1, wmStyle: 1, wmPos: 1, wmDrive: 1, topFx: 1, mpSkin: 1, mpWave: 1, mpDisc: 1, spStyle: 1, spSize: 1, spSizeP: 1, spRing: 1, spAuto: 1, dimBottom: 1, dimMusic: 1, clkStyle: 1, clkAuto: 1, clkDate: 1, spPanel: 1, mapStyle: 1, mapBright: 1, strip: 1, mapIcons: 1, sunOn: 1 };
      self.preview = (k, v) => {
        clearTimeout(self.__pvT);
        if (S.scr === "settings" && (PVG[S.grp] != null || S.grp === "nhac") && !(S.setQ && S.setQ.trim())) {
          if (k === "bootFx" && window.tcPvSend) window.tcPvSend({ fx: 1 });
          if (k === "chimeVol") tcn("chime", JSON.stringify({ name: "chime_" + (C2.chime || "soft"), vol: v, test: true }));
          else if (/^(vnVoice|viVoice|ttsRate|ttsPitch|ttsVoice|enVoice|enV|enVoiceName|voiceLang)$/.test(k)) setTimeout(() => tcn("voice", "test"), 450);
          else if (k === "callSty" || k === "navBanner") {
            self.setState({ pv: { k, at: Date.now() } });
            self.__pvT = setTimeout(() => self.setState({ pv: null }), 4500);
          }
          return;
        }
        if (k === "callSty" || k === "navBanner") {
          self.setState({ pv: { k, at: Date.now() } });
          self.__pvT = setTimeout(() => self.setState({ pv: null }), 4500);
          return;
        }
        if (k === "idleLayout" || k === "idleEdge") {
          try {
            document.body.classList.add("idle38pv");
          } catch (e) {
          }
          self.setState({ idleOn: true, idleAt: Date.now(), pvIdle: true });
          self.__pvT = setTimeout(() => {
            if (self.state.pvIdle) self.setState({ idleOn: false, pvIdle: false });
          }, 4500);
          return;
        }
        if (PEEK[k]) {
          self.setState({ scr: "home", peek: Date.now() });
          self.__pvT = setTimeout(() => {
            if (self.state.peek) self.setState({ scr: "settings", peek: 0 });
          }, 4e3);
          return;
        }
        if (k === "chimeVol") tcn("chime", JSON.stringify({ name: "chime_" + (C2.chime || "soft"), vol: v, test: true }));
        else if (/^(vnVoice|viVoice|ttsRate|ttsPitch|ttsVoice)$/.test(k)) setTimeout(() => tcn("voice", "test"), 450);
        else if (/^(enVoice|enV|enVoiceName|voiceLang)$/.test(k)) setTimeout(() => tcn("voice", "test"), 450);
      };
      if (!self.__peekOut && typeof document !== "undefined") {
        self.__peekOut = 1;
        document.addEventListener("pointerdown", (e) => {
          const st2 = self.state;
          if (st2.peek) {
            e.stopPropagation();
            e.preventDefault();
            clearTimeout(self.__pvT);
            self.setState({ scr: "settings", peek: 0 });
          } else if (st2.pvIdle) {
            clearTimeout(self.__pvT);
            self.setState({ idleOn: false, pvIdle: false });
          }
        }, true);
      }
      const ch = (k, label, hint, opts) => ({ k, isChoice: true, label, hint, opts: opts.map(([v, l]) => {
        const on = C2[k] === v;
        return { label: l, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
          if (k === "layPreset" && window.tcPvOn && window.tcPvOn()) {
            window.tcPvSend({ lay: v });
            return;
          }
          if (k === "layPreset" && window.tcLayPreset) {
            self.setState({ scr: "home" });
            setTimeout(() => window.tcLayPreset(v), 450);
            return;
          }
          self.setS(k, v);
          self.preview(k, v);
        } };
      }) });
      const sta = (label, hint, actL, act) => ({ isStatus: true, label, hint, stL: "", stC: "#8FC3D3", hasAct: true, actL, act });
      const ICSETS = [["den", "\u0110\xE8n n\u1EC1n t\xE1p l\xF4"], ["kimloai", "Kim lo\u1EA1i x\u01B0\u1EDBc"], ["kinh", "K\xEDnh n\u1ED5i"], ["datset", "\u0110\u1EA5t s\xE9t m\u1EC1m"], ["gom", "G\u1ED1m s\u1EE9 tr\u1EAFng"], ["neon", "Neon \u0111\xEAm"], ["toi", "T\u1ED1i li\u1EC1n kh\u1ED1i"], ["go", "G\u1ED7 phong"], ["oneA", "N\u1ED5i 3D (One UI 8.5)"], ["oneB", "N\u1ED5i m\u1EC1m (One UI 9)"], ["oneC", "K\xEDnh b\xF3ng s\xE1ng (One UI 9.5)"], ["oneD", "N\u1EC1n \u0111en m\xE0u nh\u1EA5n (One UI 9.5)"]];
      const stt = (label, hint, ok, okL, badL, actL, act) => ({ isStatus: true, label, hint, stL: ok ? "\u2713 " + okL : "\u26A0 " + badL, stC: ok ? "#7BD88F" : "#FFD08A", hasAct: !ok && !!actL, actL, act });
      const info = (label, hint, val) => ({ isInfo: true, label, hint, val });
      const PM = LV.perms || {};
      const MT = (() => {
        const obdKm = LV.obd && LV.obd.odo != null ? Math.round(LV.obd.odo) : null, gpsKm = Math.round(window.tcOdoTotal ? window.tcOdoTotal() : 0);
        const kmNow = obdKm != null ? obdKm : gpsKm, kmSrc = obdKm != null ? "ODO xe" : "km app \u0111\u1EBFm b\u1EB1ng GPS";
        const M2 = C2.mt || {}, today = Date.now();
        const save = (k, v) => self.setS("mt", Object.assign({}, C2.mt || {}, { [k]: v }));
        const ym = (o) => {
          const d2 = /* @__PURE__ */ new Date();
          d2.setMonth(d2.getMonth() + o, 1);
          return d2.getFullYear() + "-" + String(d2.getMonth() + 1).padStart(2, "0");
        };
        const ymL = (v) => {
          const [y, m] = String(v).split("-");
          return "T" + +m + "/" + y;
        };
        const months = [["", "Ch\u01B0a \u0111\u1EB7t"]].concat(Array.from({ length: 15 }, (_, i) => [ym(i), ymL(ym(i))]));
        const daysTo = (v) => {
          if (!v) return null;
          const [y, m] = v.split("-").map(Number);
          return Math.round((new Date(y, m - 1, 1).getTime() - today) / 864e5);
        };
        const kmItem = (k, label, every, monthsMax) => {
          const r = M2[k];
          if (!r) return { k, label, due: false, st: "Ch\u01B0a ghi l\u1EA7n " + label.toLowerCase() + " cu\u1ED1i", c: "#8FC3D3" };
          const left2 = every - (kmNow - r.km), dLeft = Math.round((r.at + monthsMax * 30.4 * 864e5 - today) / 864e5);
          const due = left2 <= 500 || dLeft <= 14;
          return { k, label, due, left: left2, dLeft, st: left2 <= 0 ? "Qu\xE1 h\u1EA1n " + (-left2).toLocaleString("en-AU") + " km" : dLeft <= 0 ? "Qu\xE1 h\u1EA1n theo th\xE1ng" : "C\xF2n " + left2.toLocaleString("en-AU") + " km ho\u1EB7c " + dLeft + " ng\xE0y", c: due ? "#FFB060" : "#7BD88F" };
        };
        const dateItem = (k, label) => {
          const d2 = daysTo(C2[k]);
          if (d2 == null) return { k, label, due: false, st: "Ch\u01B0a \u0111\u1EB7t th\xE1ng h\u1EBFt h\u1EA1n", c: "#8FC3D3" };
          const due = d2 <= 14;
          return { k, label, due, st: d2 < 0 ? "\u0110\xE3 t\u1EDBi th\xE1ng h\u1EBFt h\u1EA1n (" + ymL(C2[k]) + ")" : "H\u1EBFt h\u1EA1n " + ymL(C2[k]) + " \xB7 c\xF2n " + d2 + " ng\xE0y", c: due ? "#FFB060" : "#7BD88F" };
        };
        const tyreLeft = M2.tyre ? 14 - Math.floor((today - M2.tyre.at) / 864e5) : null;
        const items2 = [
          kmItem("oil", "Thay nh\u1EDBt", +C2.oilEvery || 1e4, 12),
          kmItem("fuelf", "Thay l\u1ECDc d\u1EA7u diesel", +C2.fuelfEvery || 2e4, 24),
          dateItem("regoM", "Rego"),
          dateItem("insM", "B\u1EA3o hi\u1EC3m"),
          C2.tyre !== false ? { k: "tyre", label: "B\u01A1m v\u1ECF", due: tyreLeft != null && tyreLeft <= 0, st: tyreLeft == null ? "Ch\u01B0a ghi l\u1EA7n b\u01A1m cu\u1ED1i" : tyreLeft <= 0 ? "T\u1EDBi ng\xE0y b\u01A1m v\u1ECF" : "C\xF2n " + tyreLeft + " ng\xE0y", c: tyreLeft != null && tyreLeft <= 0 ? "#FFB060" : "#7BD88F" } : null
        ].filter(Boolean);
        const did = (k) => {
          save(k, { km: kmNow, at: Date.now() });
          self.toast("\u0110\xE3 ghi: " + (items2.find((x) => x.k === k) || {}).label + " l\xFAc " + kmNow.toLocaleString("en-AU") + " km");
        };
        const rows2 = [
          { isStatus: true, label: "\u{1F6E2} Thay nh\u1EDBt", hint: items2[0].st + " \xB7 " + kmSrc + ": " + kmNow.toLocaleString("en-AU") + " km", stL: items2[0].due ? "G\u1EA7n t\u1EDBi h\u1EA1n" : "", stC: items2[0].c, hasAct: true, actL: "V\u1EEBa Thay", act: () => did("oil") },
          ch("oilEvery", "Thay nh\u1EDBt m\u1ED7i", "Ho\u1EB7c 12 th\xE1ng, c\xE1i n\xE0o t\u1EDBi tr\u01B0\u1EDBc", [[5e3, "5.000 km"], [7500, "7.500 km"], [1e4, "10.000 km"], [15e3, "15.000 km"]]),
          { isStatus: true, label: "\u26FD L\u1ECDc d\u1EA7u diesel", hint: items2[1].st, stL: items2[1].due ? "G\u1EA7n t\u1EDBi h\u1EA1n" : "", stC: items2[1].c, hasAct: true, actL: "V\u1EEBa Thay", act: () => did("fuelf") },
          ch("fuelfEvery", "Thay l\u1ECDc d\u1EA7u diesel m\u1ED7i", "Ho\u1EB7c 24 th\xE1ng", [[15e3, "15.000 km"], [2e4, "20.000 km"], [3e4, "30.000 km"], [4e4, "40.000 km"]]),
          ch("regoM", "Rego h\u1EBFt h\u1EA1n th\xE1ng", items2[2].st + " \xB7 nh\u1EAFc tr\u01B0\u1EDBc 2 tu\u1EA7n", months),
          ch("insM", "B\u1EA3o hi\u1EC3m h\u1EBFt h\u1EA1n th\xE1ng", items2[3].st + " \xB7 nh\u1EAFc tr\u01B0\u1EDBc 2 tu\u1EA7n", months),
          ...C2.tyre !== false ? [{ isStatus: true, label: "\u{1F6DE} B\u01A1m v\u1ECF", hint: items2[4].st, stL: "", stC: items2[4].c, hasAct: true, actL: "V\u1EEBa B\u01A1m", act: () => did("tyre") }] : []
        ];
        return { items: items2, rows: rows2, due: items2.filter((x) => x.due) };
      })();
      if (APP && C2.oil !== false && MT.due.length && !drive && !self.__mtT) {
        const day2 = (/* @__PURE__ */ new Date()).toDateString();
        if ((C2.mtSaid || "") !== day2) {
          self.__mtT = setTimeout(() => {
            self.__mtT = null;
            const st2 = self.state.set;
            if ((st2.mtSaid || "") === day2) return;
            self.setS("mtSaid", day2);
            const txt = "Nh\u1EAFc b\u1EA3o tr\xEC xe: " + MT.due.map((x) => x.label + " (" + x.st.toLowerCase() + ")").join(" \xB7 ");
            self.toast("\u{1F527} " + txt);
            self.say(txt);
          }, 25e3);
        }
      }
      const GRP = {
        chung: { label: "Chung", icon: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM4 12h2M18 12h2M12 4v2M12 18v2", desc: "Ng\xF4n ng\u1EEF, gi\u1EDD, \u0111\u01A1n v\u1ECB, m\u1EDF app, nh\u1EA1c ch\xE0o, sao l\u01B0u, b\xE1o l\u1ED7i", rows: [
          ch("lang", "Ng\xF4n ng\u1EEF", "Ch\u1EEF tr\xEAn m\u1ECDi m\xE0n h\xECnh", [["vi", "Ti\u1EBFng Vi\u1EC7t"], ["en", "English"]]),
          ch("clock", "Ki\u1EC3u gi\u1EDD", "M\u1EB7c \u0111\u1ECBnh 24h", [["24", "24h"], ["12", "12h"]]),
          ch("unit", "\u0110\u01A1n v\u1ECB t\u1ED1c \u0111\u1ED9", "M\u1EB7c \u0111\u1ECBnh km/g", [["kmg", "km/g"], ["mph", "mph"]]),
          stt("Nh\u1EDB m\u1ECDi l\u1EF1a ch\u1ECDn khi tho\xE1t", "Giao di\u1EC7n, t\xEDnh n\u0103ng, Workspace, ch\u1EB7ng Road Trip\u2026", true, "Lu\xF4n nh\u1EDB", "", "", null),
          Object.assign(ch("chime", "Nh\u1EA1c ch\xE0o khi m\u1EDF app", "Kho\u1EA3ng 2 gi\xE2y \xB7 k\xEAu khi m\u1EDF app sau Tho\xE1t H\u1EB3n \xB7 b\u1EA5m l\xE0 nghe th\u1EED", [["off", "T\u1EAFt"], ["soft", "Nh\u1EB9 Nh\xE0ng"], ["modern", "Hi\u1EC7n \u0110\u1EA1i"], ["engine", "N\u1ED5 M\xE1y"]]), { k: "chime", opts: [["off", "T\u1EAFt"], ["soft", "Nh\u1EB9 Nh\xE0ng"], ["modern", "Hi\u1EC7n \u0110\u1EA1i"], ["engine", "N\u1ED5 M\xE1y"]].map(([v, l]) => {
            const on = (C2.chime || "soft") === v;
            return { label: l, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
              self.setS("chime", v);
              if (v !== "off") tcn("chime", JSON.stringify({ name: "chime_" + v, vol: C2.chimeVol == null ? 60 : C2.chimeVol, test: true }));
            } };
          }).concat((C2.chime || "soft") === "off" ? [] : [{ label: "\u2502 \xC2m l\u01B0\u1EE3ng:", on: "false", bg: "transparent", fg: "#8FC3D3", pick: () => {
          } }].concat([[30, "\u{1F508} Nh\u1ECF"], [60, "\u{1F509} V\u1EEBa"], [100, "\u{1F50A} L\u1EDBn"]].map(([v, l]) => {
            const on = (C2.chimeVol == null ? 60 : C2.chimeVol) === v;
            return { label: l, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
              self.setS("chimeVol", v);
              self.preview("chimeVol", v);
            } };
          }))) }),
          Object.assign(stt("Sao l\u01B0u c\xE0i \u0111\u1EB7t", "M\u1ECDi l\u1EF1a ch\u1ECDn, c\xE1ch x\u1EBFp n\xFAt tr\xEAn t\u1EEBng m\xE0n h\xECnh, ch\u1ED7 quen, l\u1ECBch s\u1EED chuy\u1EBFn \u0111i, c\xE1c kh\xF3a \u2192 1 file trong T\u1EA3i V\u1EC1 (Download) \xB7 Kh\xF4i ph\u1EE5c l\xE0 y nh\u01B0 c\u0169", false, "", "", "Sao L\u01B0u", () => self.backup()), { stL: S.bkAt ? "\u2713 L\u1EA7n tr\u01B0\u1EDBc " + S.bkAt : "Ch\u01B0a sao l\u01B0u", stC: S.bkAt ? "#7BD88F" : "#8FC3D3" }),
          Object.assign(stt("Kh\xF4i ph\u1EE5c t\u1EEB file", "Ch\u1ECDn file sao l\u01B0u Tom\u2019s Car (m\xE1y c\u0169 ho\u1EB7c m\xE1y m\u1EDBi \u0111\u1EC1u \u0111\u01B0\u1EE3c)", false, "", "", "Kh\xF4i Ph\u1EE5c", () => self.restore()), { stL: "", stC: "#8FC3D3" }),
          Object.assign(stt("G\u1EEDi Nh\u1EADt K\xFD cho Claude", "\u1EA2nh m\xE0n h\xECnh + Nh\u1EADt K\xFD nh\u1EA1c + l\u1ED7i + chuy\u1EBFn \u0111ang ch\u1EA1y + GPS 5 ph\xFAt g\u1EA7n nh\u1EA5t \u2192 1 file, ch\u1ECDn Gmail r\u1ED3i G\u1EEDi", false, "", "", "G\u1EEDi", () => self.bugReport()), { stL: "", stC: "#8FC3D3" }),
          Object.assign(stt("Ch\u1EA1y th\u1EED t\u1EA1i nh\xE0", "Gi\u1EA3 l\u1EADp xe ch\u1EA1y theo tuy\u1EBFn c\xF3 s\u1EB5n (Deanside \u2192 M80) \u0111\u1EC3 coi ch\u1EC9 l\xE0n, c\u1EA3nh b\xE1o, gi\u1ECDng \u0111\u1ECDc", false, "", "", window.NAV && window.NAV.demoOn && window.NAV.demoOn() ? "D\u1EEBng" : "Ch\u1EA1y Th\u1EED", () => self.demoDrive()), { hasAct: true, stL: window.NAV && window.NAV.demoOn && window.NAV.demoOn() ? "\u25CF \u0110ang ch\u1EA1y th\u1EED" : "", stC: "#7BD88F" })
        ] },
        cho: { label: "M\xE0n H\xECnh Ch\u1EDD", icon: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z", desc: "Ki\u1EC3u \u0111\u1ED3ng h\u1ED3, \xE2m l\u1ECBch, l\u1ECBch C\xF4ng gi\xE1o, T\u1EBFt, gi\u1EDD VN", rows: [
          tg("idleOn", "M\xE0n h\xECnh ch\u1EDD", "Khi \u0111\u1EADu xe v\xE0 l\xE2u kh\xF4ng \u0111\u1EE5ng m\xE0n h\xECnh"),
          (() => {
            const IL = [["3d", "3D (Modern / Retro)"], ["fclassic", "L\u1EADt c\u1ED5 \u0111i\u1EC3n \u0111en tr\u1EAFng"], ["flap", "B\u1EA3ng s\xE2n bay (l\u1EADt s\u1ED1)"], ["fglass", "L\u1EADt k\xEDnh trong su\u1ED1t"], ["fneon", "L\u1EADt neon"], ["fgrad", "L\u1EADt chuy\u1EC3n m\xE0u theo gi\u1EDD"], ["gwid", "Widget k\xEDnh"], ["htc", "HTC l\u1EADt s\u1ED1"], ["mini", "L\u1EADt s\u1ED1 mini + 5 ng\xE0y"], ["ios", "iOS 6"], ["samsung", "Samsung"], ["bloc", "L\u1ECBch bloc"], ["nixie", "\u0110\xE8n Nixie"], ["word", "\u0110\u1ED3ng h\u1ED3 ch\u1EEF"], ["sky", "B\u1EA7u tr\u1EDDi theo gi\u1EDD"], ["tet", "T\u1EBFt mi\u1EC1n Nam"], ["abo", "Th\u1ED5 d\xE2n \xDAc"], ["flag", "C\u1EDD \xDAc"], ["sotay", "S\u1ED5 Tay (gi\u1EA5y vi\u1EBFt tay)"], ["t1", "Th\u1EDDi ti\u1EBFt \xB7 Icon kh\u1ED1i n\u1ED5i 3D"], ["t2", "Th\u1EDDi ti\u1EBFt \xB7 Th\u1EBB k\xEDnh nghi\xEAng 3D"], ["d1", "S\u1ED1 kh\u1ED1i 3D \u0111\u1ED5 b\xF3ng theo m\u1EB7t tr\u1EDDi"], ["d2", "\u0110\u1ED3ng h\u1ED3 kim m\u1EB7t k\xEDnh cong"], ["g3m1", "Qu\u1EA3 \u0111\u1ECBa c\u1EA7u ng\xE0y/\u0111\xEAm th\u1EADt"], ["g3m2", "C\xE1c \xF4 n\u1ED5i t\u1EA7ng 3D"], ["e2", "Tr\xE1i \u0111\u1EA5t \xB7 \u0111\xE8n th\xE0nh ph\u1ED1 ban \u0111\xEAm"], ["moon3", "Tr\u0103ng 3D th\u1EADt (\u1EA3nh NASA)"]];
            return ch("idleLayout", "Ki\u1EC3u \u0111\u1ED3ng h\u1ED3 m\xE0n h\xECnh ch\u1EDD", IL.length + " ki\u1EC3u \xB7 ch\u1ECDn l\xE0 xem th\u1EED", IL);
          })(),
          ...(window.__tcFlipKinds || []).indexOf(C2.idleLayout) >= 0 ? [tg("flipSec", "Hi\u1EC7n gi\xE2y", "Th\xEAm 2 \xF4 gi\xE2y l\u1EADt b\xEAn ph\u1EA3i (c\xE1c ki\u1EC3u l\u1EADt m\u1EDBi)"), tg("flipSnd", "Ti\u1EBFng l\u1EADt s\u1ED1", 'K\xEAu nh\u1EB9 "t\xE1ch" m\u1ED7i khi \u0111\u1ED5i ph\xFAt')] : [],
          ch("clkFont", "Ki\u1EC3u ch\u1EEF \u0111\u1ED3ng h\u1ED3 v\xE0 widget", "Cho c\xE1c ki\u1EC3u l\u1EADt m\u1EDBi v\xE0 Widget k\xEDnh", [["thin", "M\u1EA3nh"], ["bold", "\u0110\u1EADm"], ["round", "Bo tr\xF2n"], ["classic", "C\u1ED5 \u0111i\u1EC3n"]]),
          ...["fglass", "gwid"].indexOf(C2.idleLayout) >= 0 ? [tg("glassTint", "K\xEDnh nhu\u1ED9m theo h\xECnh n\u1EC1n", "K\xEDnh ng\u1EA3 theo m\xE0u h\xECnh \u0111\u1ECBa danh, kh\xF4ng c\xF3 h\xECnh th\xEC theo m\xE0u tr\u1EDDi trong ng\xE0y")] : [],
          ...(C2.idleLayout || "3d") === "3d" ? [ch("idle3d", "Ki\u1EC3u 3D", "Modern: k\xEDnh s\xE1ng hi\u1EC7n \u0111\u1EA1i \xB7 Retro: m\xE0u c\u1ED5 \u0111i\u1EC3n", [["modern", "Modern"], ["retro", "Retro"]])] : [],
          ch("idleMin", "Hi\u1EC7n m\xE0n h\xECnh ch\u1EDD sau", "Kh\xF4ng bao gi\u1EDD hi\u1EC7n khi \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng ho\u1EB7c xe \u0111ang ch\u1EA1y", [[0, "T\u1EAFt"], [1, "1 ph\xFAt"], [3, "3 ph\xFAt"], [5, "5 ph\xFAt"], [10, "10 ph\xFAt"]]),
          tg("tetAuto", "T\u1EF1 \u0111\u1ED5i sang ki\u1EC3u T\u1EBFt", "Kho\u1EA3ng 2 tu\u1EA7n tr\u01B0\u1EDBc v\xE0 sau T\u1EBFt: m\xE0n h\xECnh ch\u1EDD d\xF9ng ki\u1EC3u T\u1EBFt mi\u1EC1n Nam"),
          tg("clkLunar", "Ng\xE0y \xE2m l\u1ECBch", "Hi\u1EC7n ng\xE0y \xE2m l\u1ECBch, R\u1EB1m, m\xF9ng 1, T\u1EBFt \u2014 c\u1EA3 ti\u1EBFng Vi\u1EC7t l\u1EABn ti\u1EBFng Anh"),
          tg("cathOn", "L\u1ECBch C\xF4ng gi\xE1o", "L\u1EC5 h\xF4m nay \xB7 m\xF9a ph\u1EE5ng v\u1EE5 \xB7 m\xE0u \xE1o l\u1EC5 \u2014 hi\u1EC7n d\u01B0\u1EDBi \u0111\u1ED3ng h\u1ED3 m\xE0n h\xECnh ch\u1EDD"),
          Object.assign(tg("clkVN", "Gi\u1EDD Vi\u1EC7t Nam", "Gi\u1EDD S\xE0i G\xF2n tr\xEAn thanh tr\xEAn c\xF9ng v\xE0 m\xE0n h\xECnh ch\u1EDD"), { toggle: () => {
            const v = !C2.clkVN;
            self.setS("clkVN", v);
            self.setS("idleVN", v);
          } }),
          tg("idlePlace", "T\xEAn \u0111\u1ECBa danh to", "Hi\u1EC7n t\xEAn n\u01A1i \u0111ang \u0111\u1EADu xe th\u1EADt to, nh\u01B0 app th\u1EDDi ti\u1EBFt Yahoo"),
          ch("idleBg", "N\u1EC1n m\xE0n h\xECnh ch\u1EDD", "H\xECnh \u0111\u1ECBa danh l\u1EA5y t\u1EEB Wikipedia / Wikimedia Commons (c\u1EA7n m\u1EA1ng) \xB7 tr\u1EDDi \u0111\u1ED9ng: m\xE2y tr\xF4i m\u01B0\u1EE3t khi \u0111\u1EADu xe", [["photo", "H\xECnh \u0111\u1ECBa danh"], ["sky", "Tr\u1EDDi \u0111\u1ED9ng"], ["off", "Kh\xF4ng c\xF3"]]),
          ch("idleFx", "Hi\u1EC7u \u1EE9ng th\u1EDDi ti\u1EBFt m\xE0n h\xECnh ch\u1EDD", "M\u01B0a c\xF3 h\u1EA1t m\u01B0a v\xE0 gi\u1ECDt \u0111\u1ECDng tr\xEAn k\xEDnh, m\u01B0a ph\xF9n, gi\xF4ng ch\u1EDBp nh\u1EB9, gi\xF3 l\xE1 bay, s\u01B0\u01A1ng m\xF9, n\u1EAFng c\xF3 tia, \u0111\xEAm c\xF3 sao", [["all", "M\u1ECDi ki\u1EC3u"], ["3d", "Ch\u1EC9 3D"], ["off", "T\u1EAFt"]]),
          tg("idleAppt", "L\u1ECBch h\u1EB9n", "T\u1EEB Google Calendar")
        ] },
        gd: { label: "Giao Di\u1EC7n", icon: "M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-7.9-9-7.9zM7.5 11.5h.01M10.5 7.5h.01M15.5 7.5h.01", desc: "Samsung 3D xanh x\xE1m, c\u1EE1 ch\u1EEF, b\u1ED1 c\u1EE5c, \u0111\u1ED9 s\xE1ng", rows: [
          /* 0.9.35 (#407): Ngày / Đêm removed — always day */
          Object.assign(tg("uiScaleAuto", "C\u1EE1 giao di\u1EC7n t\u1EF1 \u0111\u1ED9ng", "Theo m\xE0n h\xECnh: m\xE0n h\xECnh ngo\xE0i Z Fold8 to h\u01A1n, m\xE0n h\xECnh trong v\u1EEBa, DeX 100% \xB7 t\u1EAFt \u0111\u1EC3 t\u1EF1 k\xE9o"), { on: C2.uiScale ? "false" : "true", trackBg: C2.uiScale ? "#2B4252" : "#FBB040", knobX: C2.uiScale ? 4 : 32, tick: C2.uiScale ? "" : "\u2713", stateL: C2.uiScale ? "T\u1EAFt" : "M\u1EDF", stateC: C2.uiScale ? "#8FC3D3" : "#FFD08A", toggle: () => self.setS("uiScale", C2.uiScale ? 0 : Math.round((window.__uiAutoScale || 1) * 100)), rowTap: () => self.setS("uiScale", C2.uiScale ? 0 : Math.round((window.__uiAutoScale || 1) * 100)) }),
          ...C2.uiScale ? [sld("uiScale", "C\u1EE1 giao di\u1EC7n", "K\xE9o qua l\u1EA1i \xB7 100% l\xE0 c\u1EE1 g\u1ED1c \xB7 ch\u1EEF v\xE0 n\xFAt to l\xEAn hay nh\u1ECF l\u1EA1i c\xF9ng l\xFAc", 80, 130, 100, "%")] : [],
          Object.assign(sta("Tr\u1EDF v\u1EC1 m\u1EB7c \u0111\u1ECBnh", "\u0110\u01B0a m\xE0n h\xECnh ch\xEDnh v\u1EC1 nh\u01B0 c\u0169: 3 thanh tr\xEAn c\xF9ng, 4 tab, n\xFAt tr\xF2n b\xEAn ph\u1EA3i, thanh nh\u1EA1c gi\u1EEFa d\u01B0\u1EDBi (M\u1EABu A)", "M\u1EB7c \u0110\u1ECBnh", () => {
            self.setState({ scr: "home" });
            setTimeout(() => window.tcLayPreset && window.tcLayPreset("mauA"), 400);
          }), { k: "layDefault" }),
          Object.assign(sta("Tr\u1EA3 v\u1EC1 m\u1EB7c \u0111\u1ECBnh c\u1EE7a Tom", "\u0110\u01B0a h\u1EBFt Giao Di\u1EC7n v\u1EC1 \u0111\xFAng nh\u1EEFng g\xEC Tom \u0111\xE3 ch\u1ECDn: M\u1EABu A, Xanh Samsung 3D, n\xFAt K\xEDnh t\u1ED1i, ch\u1EA5m th\u1EDDi gian T\u1EAFt, Tr\xF2n xanh One UI, th\u1EDDi ti\u1EBFt ki\u1EC3u Samsung, ch\u1EC9 nghe n\xFAt trong app", "C\u1EE7a Tom", () => {
            window.tc36tomDefaults && window.tc36tomDefaults();
          }), { k: "tomDefault" }),
          /* 0.9.36 (#456) */
          sta("S\u1EAFp x\u1EBFp m\xE0n h\xECnh", "D\u1EDDi b\u1EA3ng t\u1ED1c \u0111\u1ED9, n\xFAt tr\u1EE3 l\xFD, 3 thanh tr\xEAn c\xF9ng v\xE0 4 tab \u2014 c\u0169ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EB1ng c\xE1ch b\u1EA5m gi\u1EEF \u2699", "S\u1EAFp X\u1EBFp", () => {
            self.setState({ scr: "home" });
            setTimeout(() => window.tcArrange && window.tcArrange(), 400);
          }),
          /* 0.9.36 (#440): Mẫu A only — the other layouts and their chooser are gone (Trở về mặc định above brings Mẫu A back) */
          tg("hdrGo", "\xD4 g\xF5 \u0111\u1ECBa ch\u1EC9 \u1EDF h\xE0ng tr\xEAn c\xF9ng (M\u1EABu A)", "C\xE0i \u0110\u1EB7t v\xE0 T\u1EAFt app n\u1EB1m \u1EDF c\u1ED9t n\xFAt tr\xF2n b\xEAn ph\u1EA3i \xB7 m\xE0n h\xECnh h\u1EB9p t\u1EF1 \u0111\u1EC3 \xF4 \u0111\u1ECBa ch\u1EC9 xu\u1ED1ng h\xE0ng th\u1EE9 hai"),
          /* 0.9.36 (#440): no per-moment layouts any more */
          { isStatus: true, label: "B\u1ED1 c\u1EE5c c\u1EE7a Tom", hint: "B\u1EA5m \u0111\u1EC3 m\u1EDF l\u1EA1i \xB7 b\u1EA5m L\u01B0u \u0111\u1EC3 c\u1EA5t b\u1ED1 c\u1EE5c \u0111ang c\xF3 v\xF4 \xF4 \u0111\xF3", stL: "", hasAct: true, actL: "Ho\xE0n T\xE1c", act: () => window.tcLayUndo && window.tcLayUndo() },
          ...[0, 1, 2].map((k) => {
            const sl = ((C2.laySlots || {})[LV.dex || !APP ? "d" : "p"] || [])[k];
            return { isStatus: true, label: "\xD4 " + (k + 1), hint: sl ? "M\u1EABu g\u1ED1c: " + ((window.tcLayPresets || []).find((x) => x[0] === sl.preset) || [0, "t\u1EF1 s\u1EAFp"])[1] : "C\xF2n tr\u1ED1ng", stL: sl ? "\u2713" : "", stC: "#7BD88F", hasAct: true, actL: sl ? "M\u1EDF" : "L\u01B0u", act: () => window.tcLaySlot && window.tcLaySlot(k, !sl) };
          }),
          ch("icoSet", "B\u1ED9 icon n\xFAt tr\xF2n", "C\xE1c n\xFAt tr\xF2n tr\xEAn m\xE0n h\xECnh ch\xEDnh: C\xE0i \u0110\u1EB7t, Tho\xE1t, \u1EA8n app, V\u1EC1 v\u1ECB tr\xED xe, La b\xE0n\u2026", [["gd", "K\xEDnh t\u1ED1i"], ["kl", "Kim Lo\u1EA1i Ch\u1EA3i"], ["sam", "Samsung 3D"], ["gl", "K\xEDnh s\xE1ng"], ["pl", "Pha L\xEA Trong"], ["gs", "G\u1ED1m S\u1EE9 Tr\u1EAFng"], ["vc", "V\xE0ng Champagne"], ["cg", "Chrome G\u01B0\u01A1ng"], ["nx", "Vi\u1EC1n Neon Xanh"], ["tm", "K\xEDnh Theo M\xE0u Thanh"]]),
          /* 0.9.30 (#346) · 0.9.36 (#441) · 0.9.38 (#475) */
          sld("boxOp", "\u0110\u1ED9 \u0111\u1EADm n\u1EC1n c\xE1c thanh", "Th\u1EA5p: th\u1EA5y b\u1EA3n \u0111\u1ED3 ph\xEDa sau nhi\u1EC1u h\u01A1n \xB7 ch\u1EEF v\u1EABn \u0111\u1EADm r\xF5", 40, 100, 94, "%"),
          /* 0.9.38 (#476): works on every bar now, 40–100 % */
          tg("tabsV", "4 tab d\u1ECDc b\xEAn tr\xE1i", "T\u1EAFt = n\u1EB1m ngang d\u01B0\u1EDBi \u0111\u1ED3ng h\u1ED3 (nh\u01B0 c\u0169)"),
          ch("tabStyle", "Ki\u1EC3u 4 n\xFAt tab", "H\xE0nh Tr\xECnh \xB7 Workspace \xB7 Road Trip \xB7 T\xECm Ch\u1ED7 \u2014 icon v\xE0 ch\u1EEF canh gi\u1EEFa, ch\u1EEF kh\xF4ng tr\xE0n ra ngo\xE0i \xB7 tab \u0111ang ch\u1ECDn n\u1EC1n cam", [["b", "Tr\xF2n + ch\u1EEF d\u01B0\u1EDBi"], ["c", "Vi\xEAn thu\u1ED1c ngang"]]),
          /* 0.9.33 (#382) · 0.9.35 (#409): old look removed */
          tg("tabFold", "T\u1EF1 thu g\u1ECDn 4 n\xFAt tab", "10 gi\xE2y kh\xF4ng ch\u1EA1m th\xEC ch\u1EC9 c\xF2n icon nh\u1ECF \xB7 ch\u1EA1m v\xF4 l\xE0 bung ra l\u1EA1i"),
          ch("rotLock", "Xoay m\xE0n h\xECnh", "Kho\xE1 m\u1ED9t chi\u1EC1u \u0111\u1EC3 xe \xF4m cua hay qua \u1ED5 g\xE0 m\xE0n h\xECnh kh\xF4ng t\u1EF1 xoay", [["auto", "T\u1EF1 xoay"], ["land", "Lu\xF4n n\u1EB1m ngang"], ["port", "Lu\xF4n \u0111\u1EE9ng"]]),
          /* 0.9.35 (#433) */
          tg("heatSave", "Gi\u1EA3m hi\u1EC7u \u1EE9ng khi m\xE1y n\xF3ng", "N\u1EAFng chi\u1EBFu v\xF4 m\xE1y g\u1EAFn tr\xEAn k\xEDnh: m\xE1y n\xF3ng th\xEC app b\xE1o v\xE0 t\u1EA1m t\u1EAFt th\u1EDDi ti\u1EBFt 3D, s\xF3ng nh\u1EA1c, h\xECnh \u0111\u1ED9ng cho m\xE1y m\xE1t l\u1EA1i"),
          /* 0.9.35 (#432) */
          tg("driveCompact", "G\u1ECDn khi xe ch\u1EA1y", "Tr\xEAn 20 km/g: \u1EA9n h\xE0ng t\xECm nhanh, b\u1EA3ng nh\u1EA1c l\u1EDBn, n\xFAt \xEDt d\xF9ng (ph\xF3ng to/thu nh\u1ECF, ki\u1EC3u b\u1EA3n \u0111\u1ED3, \u1EA9n app, nhi\u1EC7t m\xE1y) \xB7 \u0111\u1EADu xe l\xE0 hi\u1EC7n l\u1EA1i"),
          /* 0.9.35 (#421) */
          ch("barCol", "M\xE0u c\xE1c thanh", "\u0110\u1ED5i m\u1ED9t ch\u1ED7 l\xE0 m\u1ECDi thanh \u0111\u1ED5i theo: thanh gi\u1EDD, thanh \u0110ang ch\u1EA1y, \xF4 \u0111\u1ECBa ch\u1EC9, b\u1EA3ng qu\u1EB9o, thanh \u0110\xE3 t\u1EDBi, thanh nh\u1EA1c, 4 tab \xB7 thanh th\u1EDDi ti\u1EBFt v\xE0 Bi\u1EC3n \u0111\u01B0\u1EDDng \xDAc gi\u1EEF m\xE0u ri\xEAng \xB7 b\u1EA5m gi\u1EEF thanh gi\u1EDD \u0111\u1EC3 \u0111\u1ED5i nhanh", [["blue", "Xanh Samsung 3D"], ["hl", "K\xEDnh Highlight"], ["tim", "T\xEDm Kh\xF3i"], ["ngoc", "Ng\u1ECDc S\u01B0\u01A1ng"], ["g1", "Ng\u1ECDc B\xEDch B\xF3ng"], ["g3", "Xanh K\u1EB9o B\xF3ng"], ["g4", "Than Ch\xEC B\xF3ng"], ["g6", "T\xEDm K\u1EB9o B\xF3ng"], ["g7", "L\xE1 Non B\xF3ng"], ["k1", "K\xEDnh Kh\xF3i \u0110en"], ["k2", "\u0110en Piano B\xF3ng"], ["k3", "Xanh Bi\u1EC3n S\xE2u B\xF3ng"], ["k4", "\u0110\u1ECF R\u01B0\u1EE3u Vang B\xF3ng"], ["k5", "Xanh R\xEAu Kim Lo\u1EA1i"], ["k6", "K\xEDnh T\xEDm Than"]]),
          /* 0.9.38 (#477): 6 glossy / glass looks · 0.9.33 (#383) · 0.9.35 (#410): Hoàng Hôn Mờ out, 7 glossy looks in */
          tg("tabShrink", "4 tab t\u1EF1 thu nh\u1ECF khi xe ch\u1EA1y", "Ch\u1EA1y tr\xEAn ~10 km/g 3 gi\xE2y th\xEC th\xE0nh 4 n\xFAt icon vu\xF4ng, \u0111\u1EADu ~5 gi\xE2y th\xEC hi\u1EC7n ch\u1EEF l\u1EA1i"),
          tg("topLunar", "Hi\u1EC7n ng\xE0y \xC2m l\u1ECBch", "vd T.2, 30 th\xE1ng 11 \xB7 \xC2L 11/10"),
          tg("topPlace", "Hi\u1EC7n t\xEAn khu \u0111ang \u1EDF", "vd \u{1F4CD} Deanside"),
          ch("topFx", "Hi\u1EC7u \u1EE9ng thanh th\u1EDDi ti\u1EBFt", "Theo tr\u1EDDi th\u1EADt \u1EDF ch\u1ED7 xe \u0111ang ch\u1EA1y: n\u1EAFng, m\xE2y tr\xF4i, m\u01B0a r\u01A1i, gi\xF4ng ch\u1EDBp, gi\xF3, tr\u0103ng sao \xB7 xe ch\u1EA1y th\xEC ch\u1EADm l\u1EA1i", [["3d", "Tranh c\u1EA3nh theo tr\u1EDDi th\u1EADt (ki\u1EC3u Samsung)"], ["flat", "Ph\u1EB3ng (ki\u1EC3u c\u0169)"], ["off", "T\u1EAFt"]]),
          /* 0.9.35 (#411) */
          ch("topBox", "Ki\u1EC3u 3 thanh tr\xEAn c\xF9ng", "Thanh gi\u1EDD, thanh \u0110ang ch\u1EA1y tr\xEAn, \xF4 \u0110i \u0111\xE2u \xB7 d\u1EA1ng kh\u1ED1i n\u1ED5i 3D \xB7 m\xE0u v\u1EABn theo M\xE0u c\xE1c thanh", [["pill", "Vi\xEAn thu\u1ED1c (nh\u01B0 c\u0169)"], ["card", "Th\u1EBB k\xEDnh bo g\xF3c n\u1ED5i"], ["strip", "D\u1EA3i li\u1EC1n m\u1ED9t kh\u1ED1i n\u1ED5i"], ["chrome", "Kim lo\u1EA1i vi\u1EC1n cr\xF4m n\u1ED5i"], ["two", "Hai t\u1EA7ng n\u1ED5i (th\xEAm d\xF2ng ch\u1ED7 hay t\u1EDBi d\u01B0\u1EDBi \xF4 \u0110i \u0111\xE2u)"]]),
          /* 0.9.38 (#488) */
          ch("roadPill", 'Ki\u1EC3u thanh "\u0110ang ch\u1EA1y tr\xEAn"', "M\xE0u theo giao di\u1EC7n \xB7 ho\u1EB7c b\u1EA5m gi\u1EEF thanh \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u", [["blue", "Thanh li\u1EC1n"], ["txt", "Ch\u1EC9 c\xF3 ch\u1EEF"], ["tbold", "Ch\u1EEF \u0111\u1EADm vi\u1EC1n"], ["sign", "Bi\u1EC3n \u0111\u01B0\u1EDDng \xDAc (to b\u1EB1ng 2 \xF4 b\xEAn c\u1EA1nh)"]]),
          /* 0.9.35 (#403 #404) */
          tg("rdHeat", "M\xE0u b\xE1o t\u1ED1c \u0111\u1ED9", "Thanh \u1EEDng cam khi g\u1EA7n gi\u1EDBi h\u1EA1n, \u0111\u1ECF khi ch\u1EA1y qu\xE1"),
          ch("bootFx", "Hi\u1EC7u \u1EE9ng m\u1EDF app", "Ch\u1EA1m \u0111\u1EC3 b\u1ECF qua \xB7 kho\u1EA3ng 1,5 gi\xE2y", [["random", "Ng\u1EABu nhi\xEAn"], ["glass", "K\xEDnh gh\xE9p l\u1EA1i"], ["logo", "Logo xoay"], ["sky", "B\u1EA7u tr\u1EDDi m\u1EDF ra"], ["flip", "L\u1EADt th\u1EBB 3D"], ["cube", "H\u1ED9p xoay 3D"], ["doors", "C\u1EEDa m\u1EDF 3D"], ["tunnel", "\u0110\u01B0\u1EDDng h\u1EA7m"], ["drive", "Xe l\u01B0\u1EDBt t\u1EDBi"], ["earth", "Tr\xE1i \u0110\u1EA5t bay v\u1EC1 xe"], ["particles", "H\u1EA1t s\xE1ng gh\xE9p logo"], ["shatter", "K\xEDnh v\u1EE1 ch\u1EA1y ng\u01B0\u1EE3c"], ["tiles", "G\u1EA1ch l\u1EADt th\xE0nh s\xF3ng"], ["sign", "Bi\u1EC3n \u0111\u01B0\u1EDDng \xDAc 3D"], ["garage", "C\u1EEDa cu\u1ED1n garage"], ["letters", "Ch\u1EEF 3D bay v\xF4"], ["season", "Theo d\u1ECBp (Gi\xE1ng Sinh / T\u1EBFt)"], ["off", "T\u1EAFt"]]),
          Object.assign(stt("Xem th\u1EED hi\u1EC7u \u1EE9ng m\u1EDF app", "Ch\u1EA1y th\u1EED ngay, kh\xF4ng c\u1EA7n m\u1EDF l\u1EA1i app", false, "", "", "Xem Th\u1EED", () => {
            if (window.TCBoot) {
              const k = self.state.set.bootFx;
              window.TCBoot.play({ kind: !k || k === "off" || k === "full" || k === "short" ? "random" : k, mapFly: false });
            }
          }), { stL: "" }),
          tg("clkBlink", 'D\u1EA5u ":" nh\u1EA5p nh\xE1y', "Xe ch\u1EA1y th\xEC t\u1EF1 \u0111\u1EE9ng y\xEAn"),
          sld("dimBottom", "\u0110\u1ED9 r\xF5 thanh d\u01B0\u1EDBi c\xF9ng", "Tr\u1EE3 l\xFD, nhi\u1EC7t m\xE1y, b\xECnh \u0111i\u1EC7n, \xF4 S\u1EAFp T\u1EDBi \xB7 k\xE9o qua l\u1EA1i", 40, 100, 85, "%"),
          sld("dimMusic", "\u0110\u1ED9 r\xF5 thanh nh\u1EA1c", "Ch\u1EC9nh ri\xEAng v\u1EDBi thanh d\u01B0\u1EDBi \xB7 k\xE9o qua l\u1EA1i", 40, 100, 85, "%"),
          sld("barAlpha", "\u0110\u1ED9 trong su\u1ED1t thanh nh\u1EA1c", "K\xE9o qua tr\xE1i cho thanh nh\u1EA1c trong h\u01A1n, th\u1EA5y b\u1EA3n \u0111\u1ED3 ph\xEDa sau", 30, 100, 90, "%"),
          /* 0.9.35 (#412): Độ sáng removed — always Dịu Mắt */
          tg("wmOn", "Ch\u1EEF TOM'S CAR tr\xEAn thanh gi\u1EDD", "T\u1EAFt cho thanh g\u1ECDn h\u01A1n")
        ] },
        toc: { label: "T\u1ED1c \u0110\u1ED9", icon: "M4 17a8 8 0 1 1 16 0M12 17l4.5-5.5", desc: "S\u1ED1 t\u1ED1c \u0111\u1ED9, b\u1EA3ng t\u1ED1c \u0111\u1ED9, nh\u1EAFc qu\xE1 t\u1ED1c \u0111\u1ED9", rows: [
          ch("spPanel", "Ki\u1EC3u t\u1ED1c \u0111\u1ED9", "B\u1EA3ng v\xE0 s\u1ED1 t\u1ED1c \u0111\u1ED9 \u0111\u1ED5i c\xF9ng m\u1ED9t ki\u1EC3u \xB7 ch\u1EA1m b\u1EA3ng \u0111\u1EC3 xem cao nh\u1EA5t, trung b\xECnh c\u1EE7a chuy\u1EBFn \xB7 b\u1EA5m gi\u1EEF \u0111\u1EC3 s\u1EEDa s\u1ED1 gi\u1EDBi h\u1EA1n", [["sam", "Tr\xF2n xanh One UI"], ["ring", "K\xEDnh + v\xF2ng t\u1ED1c \u0111\u1ED9"], ["off", "T\u1EAFt"]]),
          /* 0.9.30 (#334) */
          /* 0.9.33 (#379): the speed numbers Tom fixed, by road — tap Xoá to forget one */
          ...(() => {
            const L = window.tcLimitList ? window.tcLimitList() : [];
            return [{ isStatus: true, label: "S\u1ED1 t\u1ED1c \u0111\u1ED9 Tom \u0111\xE3 s\u1EEDa", hint: L.length ? "\xC1p cho c\u1EA3 \u0111o\u1EA1n \u0111\u01B0\u1EDDng c\xF9ng t\xEAn (~2 km) v\xE0 t\u1EF1 lan sang kh\xFAc k\u1EBF khi ch\u1EA1y ti\u1EBFp" : "Ch\u01B0a s\u1EEDa s\u1ED1 n\xE0o \xB7 b\u1EA5m gi\u1EEF b\u1EA3ng t\u1ED1c \u0111\u1ED9 khi s\u1ED1 sai \u0111\u1EC3 s\u1EEDa", stL: L.length ? L.length + " \u0111\u01B0\u1EDDng" : "", stC: "#FFD08A" }].concat(L.slice(0, 12).map((e, i) => ({ isStatus: true, label: e.name + " \xB7 " + e.v + " km/g", hint: (e.sub ? e.sub + " \xB7 " : "") + "s\u1EEDa ng\xE0y " + new Date(e.at).toLocaleDateString("vi-VN"), stL: "", stC: "#8FC3D3", hasAct: true, actL: "Xo\xE1", act: () => {
              window.tcLimitDel && window.tcLimitDel(i);
              self.toast("\u0110\xE3 xo\xE1 s\u1ED1 s\u1EEDa \u1EDF " + e.name);
              self.setState({ now: Date.now() });
            } })));
          })(),
          sld("spCal", "B\xF9 sai s\u1ED1 \u0111\u1ED3ng h\u1ED3 xe", "\u0110\u1ED3ng h\u1ED3 xe th\u01B0\u1EDDng ch\u1EC9 cao h\u01A1n GPS v\xE0i km/g \u2014 c\u1ED9ng th\xEAm s\u1ED1 n\xE0y cho kh\u1EDBp", 0, 6, 0, " km/g"),
          /* 0.9.35 (#413): Kiểu số tốc độ joined into Kiểu tốc độ */
          Object.assign(sld("spSizeP", "C\u1EE1 s\u1ED1 t\u1ED1c \u0111\u1ED9", "K\xE9o qua l\u1EA1i \xB7 100% l\xE0 c\u1EE1 v\u1EEBa", 70, 130, 100, "%"), { val: spPct, valL: spPct + "%" }),
          /* 0.9.35 (#414): ring round the number removed */
          ch("spSrc", "Ngu\u1ED3n t\u1ED1c \u0111\u1ED9", "\u0110\u1ED3ng h\u1ED3 tapl\xF4 th\u01B0\u1EDDng ch\u1EC9 cao h\u01A1n th\u1EF1c t\u1EBF v\xE0i km/g", [["gps", "GPS (m\u1EB7c \u0111\u1ECBnh)"], ["obd", "OBD-II"]]),
          tg("spWarn", "Nh\u1EAFc khi ch\u1EA1y qu\xE1 t\u1ED1c \u0111\u1ED9", "Ch\u1EC9 nh\u1EAFc khi bi\u1EBFt ch\u1EAFc s\u1ED1 gi\u1EDBi h\u1EA1n, qu\xE1 3 km/g, m\u1ED7i \u0111o\u1EA1n \u0111\u01B0\u1EDDng 1 l\u1EA7n"),
          ch("spTol", "Cho ph\xE9p v\u01B0\u1EE3t", "V\u01B0\u1EE3t qu\xE1 m\u1EE9c n\xE0y th\xEC s\u1ED1 \u0111\u1ED5i m\xE0u cam, v\u01B0\u1EE3t nhi\u1EC1u th\xEC \u0111\u1ECF v\xE0 c\xF3 ti\u1EBFng nh\u1EAFc", [[0, "0 km/g"], [2, "+2 km/g"], [5, "+5 km/g"]]),
          (() => {
            const I = window.tcSchoolHolInfo ? window.tcSchoolHolInfo() : { until: "" };
            const dd = String(I.until || "").split("-").reverse().join("/");
            return sta("L\u1ECBch ngh\u1EC9 h\u1ECDc (School Zone)", (I.stale ? "\u26A0 L\u1ECBch \u0111\xE3 c\u0169 \u2014 " : "") + "\u0110\u1EE7 8 bang t\u1EDBi " + dd + (I.own ? " \xB7 file Tom n\u1EA1p" : " \xB7 theo S\u1EDF Gi\xE1o D\u1EE5c c\xE1c bang") + ". Ng\xE0y ngh\u1EC9 h\u1ECDc th\xEC kh\xF4ng b\xE1o 40 km/g.", "N\u1EA1p L\u1ECBch M\u1EDBi", () => self.loadSchoolHol());
          })(),
          sta("Bi\u1EC3n t\u1ED1c \u0111\u1ED9", 'Kh\xF4ng r\xF5 th\xEC hi\u1EC7n "--", hai b\u1EA3n \u0111\u1ED3 ghi kh\xE1c nhau th\xEC hi\u1EC7n "?". B\u1EA5m gi\u1EEF b\u1EA3ng t\u1ED1c \u0111\u1ED9 \u0111\u1EC3 s\u1EEDa s\u1ED1 cho \u0111\u01B0\u1EDDng \u0111ang ch\u1EA1y.', "S\u1EEDa S\u1ED1 \u0110\u01B0\u1EDDng N\xE0y", () => self.setState({ dlg: "limfix" }))
        ] },
        map: { label: "B\u1EA3n \u0110\u1ED3", icon: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14", desc: "App b\u1EA3n \u0111\u1ED3, ki\u1EC3u b\u1EA3n \u0111\u1ED3, Nh\xE0, Ch\u1ED7 L\xE0m, 3D", rows: [
          ch("mapApp", "App b\u1EA3n \u0111\u1ED3 ch\xEDnh", "D\xF9ng khi ch\u1EC9 \u0111\u01B0\u1EDDng v\xE0 chia m\xE0n h\xECnh", [["waze", "Waze"], ["gmaps", "Google Maps"], ["here", "HERE"]]),
          ch("mapSide", "B\u1EA3n \u0111\u1ED3 n\u1EB1m b\xEAn", "Road Trip + B\u1EA3n \u0110\u1ED3", [["left", "Tr\xE1i"], ["right", "Ph\u1EA3i"]]),
          (() => {
            const hm0 = APP && window.tcHome ? window.tcHome() : null;
            return { isStatus: true, label: "Nh\xE0 (\u0111i\u1EC3m xu\u1EA5t ph\xE1t Road Trip)", hint: hm0 ? "\u0110\xE3 l\u01B0u: " + hm0.name + " \u2014 chuy\u1EBFn \u0111i b\u1EAFt \u0111\u1EA7u v\xE0 chuy\u1EBFn v\u1EC1 k\u1EBFt th\xFAc \u1EDF \u0111\xE2y" : "Ch\u01B0a l\u01B0u \u2014 g\xF5 \u0111\u1ECBa ch\u1EC9, d\xF9ng v\u1ECB tr\xED hi\u1EC7n t\u1EA1i ho\u1EB7c ch\u1ECDn tr\xEAn b\u1EA3n \u0111\u1ED3", stL: hm0 ? "\u2713 " + hm0.name : "Ch\u01B0a l\u01B0u", stC: hm0 ? "#7BD88F" : "#8FC3D3", hasAct: true, actL: hm0 ? "S\u1EEDa" : "\u0110\u1EB7t Nh\xE0", act: () => self.setState({ dlg: "pe", peKind: "home", peQ: "", peRes: [] }) };
          })(),
          (() => {
            const wk0 = window.NAV && window.NAV.getWork ? window.NAV.getWork() : null;
            return { isStatus: true, label: "Ch\u1ED7 L\xE0m", hint: wk0 ? "\u0110\xE3 l\u01B0u: " + wk0.name : "Ch\u01B0a l\u01B0u", stL: wk0 ? "\u2713 " + wk0.name : "Ch\u01B0a l\u01B0u", stC: wk0 ? "#7BD88F" : "#8FC3D3", hasAct: true, actL: wk0 ? "S\u1EEDa" : "\u0110\u1EB7t Ch\u1ED7 L\xE0m", act: () => self.setState({ dlg: "pe", peKind: "work", peQ: "", peRes: [] }) };
          })(),
          ch("mapStyle", "Ki\u1EC3u b\u1EA3n \u0111\u1ED3", "Liberty: nh\xE0 n\u1ED5i kh\u1ED1i, nhi\u1EC1u icon ch\u1ED7 \xB7 \u0110\u1ECBa H\xECnh: n\xFAi \u0111\u1ED3i \xB7 V\u1EC7 Tinh: \u1EA3nh ch\u1EE5p th\u1EADt", [["auto", "Liberty"], ["topo", "\u0110\u1ECBa H\xECnh"], ["sat", "V\u1EC7 Tinh"]]),
          /* 0.9.35 (#415): Bright removed */
          ch("mapText", "Ch\u1EEF tr\xEAn b\u1EA3n \u0111\u1ED3", "T\xEAn \u0111\u01B0\u1EDDng, t\xEAn ch\u1ED7 \xB7 To d\u1EC5 \u0111\u1ECDc khi li\u1EBFc l\xFAc ch\u1EA1y", [["m", "V\u1EEBa"], ["l", "To"], ["xl", "R\u1EA5t To"]]),
          sld("mapBright", "\u0110\u1ED9 s\xE1ng b\u1EA3n \u0111\u1ED3", "K\xE9o qua l\u1EA1i \xB7 b\u1EADt D\u1ECBu M\u1EAFt th\xEC t\u1EF1 gi\u1EA3m", 60, 130, 100, "%"),
          tg("autoMap", "T\u1EF1 hi\u1EC7n b\u1EA3n \u0111\u1ED3 khi xe ch\u1EA1y", "Tr\xEAn 10 km/g: n\u1EC1n low-poly \u0111\u1ED5i sang b\u1EA3n \u0111\u1ED3, T\xECm Ch\u1ED7 / Li\xEAn L\u1EA1c t\u1EF1 v\u1EC1 b\u1EA3n \u0111\u1ED3"),
          { isChoice: true, label: "N\xFAt t\xECm nhanh (H\xE0nh Tr\xECnh)", hint: "Ch\u1EA1m \u0111\u1EC3 b\u1EADt/t\u1EAFt t\u1EEBng n\xFAt \u2014 k\u1EBFt qu\u1EA3 hi\u1EC7n ngay tr\xEAn b\u1EA3n \u0111\u1ED3, \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng th\xEC t\xECm d\u1ECDc \u0111\u01B0\u1EDDng", opts: Object.keys(QC).map((k) => {
            const cur = Array.isArray(C2.qcList) && C2.qcList.length ? C2.qcList : QC_DEF;
            const on = cur.indexOf(k) >= 0;
            return { label: QC[k][0] + " " + QC[k][1], on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => self.setS("qcList", on ? cur.filter((x) => x !== k) : cur.concat([k])) };
          }) },
          tg("zoomBtns", "N\xFAt ph\xF3ng to / thu nh\u1ECF (+ \u2212)", "T\u1EAFt s\u1EB5n cho g\u1ECDn \u2014 ph\xF3ng to/thu nh\u1ECF b\u1EB1ng 2 ng\xF3n tay ho\u1EB7c ch\u1EA1m 2 l\u1EA7n tr\xEAn b\u1EA3n \u0111\u1ED3"),
          ch("tilt", "Nghi\xEAng b\u1EA3n \u0111\u1ED3 3D khi ch\u1EA1y", "T\u1EF1 \u0111\u1ED9ng: trong ph\u1ED1 nghi\xEAng \xEDt, l\xEAn freeway nghi\xEAng nhi\u1EC1u, g\u1EA7n ch\u1ED7 r\u1EBD t\u1EF1 ph\xF3ng to \xB7 ch\u1EC9 v\u1EDBi b\u1EA3n \u0111\u1ED3 Vector, m\xE1y y\u1EBFu th\xEC app t\u1EF1 t\u1EAFt cho m\u01B0\u1EE3t", [["auto", "T\u1EF1 \u0111\u1ED9ng"], ["on", "Lu\xF4n nghi\xEAng"], ["off", "Kh\xF4ng nghi\xEAng"]]),
          tg("mapAutoDl", "T\u1EF1 t\u1EA3i b\u1EA3n \u0111\u1ED3 \u0111\u01B0\u1EDDng Adelaide", "\u1EDE nh\xE0 c\xF3 Wi-Fi th\xEC t\u1EF1 t\u1EA3i b\u1EA3n \u0111\u1ED3 d\u1ECDc Western Hwy \xB7 Dukes Hwy t\u1EDBi Woodville Gardens / Parafield Gardens (30 ng\xE0y 1 l\u1EA7n) \u2014 m\u1EA5t s\xF3ng v\u1EABn c\xF3 b\u1EA3n \u0111\u1ED3"),
          tg("map3dBld", "Nh\xE0 3D", "T\xF2a nh\xE0 n\u1ED5i kh\u1ED1i \xB7 nh\xE0 g\u1EA7n xe ho\u1EB7c che \u0111\u01B0\u1EDDng t\u1EF1 m\u1EDD \u0111i \xB7 ch\u1EA1y tr\xEAn 60 km/g th\xEC t\u1EF1 t\u1EAFt cho nh\u1EB9"),
          tg("map3dTerrain", "\u0110\u1ED3i n\xFAi 3D", "\u0110\u1ECBa h\xECnh n\u1ED5i + b\xF3ng \u0111\u1ED3i \xB7 x\xE0i th\xEAm ch\xFAt d\u1EEF li\u1EC7u m\u1EA1ng"),
          tg("map3dSky", "B\u1EA7u tr\u1EDDi v\xE0 ch\xE2n tr\u1EDDi", "Tr\u1EDDi \u0111\u1ED5i m\xE0u theo gi\u1EDD, s\u01B0\u01A1ng m\u1EDD ph\xEDa xa khi nghi\xEAng b\u1EA3n \u0111\u1ED3"),
          tg("routeGlow", "\u0110\u01B0\u1EDDng \u0111i n\u1ED5i", "D\u1EA3i s\xE1ng c\xF3 m\u0169i t\xEAn ch\u1EA1y theo h\u01B0\u1EDBng \u0111i"),
          tg("tunOn", "\u{1F687} V\xF4 h\u1EA7m th\xEC b\u1EA3n \u0111\u1ED3 t\u1ED1i l\u1EA1i", "H\u1EA7m d\xE0i nh\u01B0 Burnley, Domain, EastLink (Mitcham\u2013Frankston) \xB7 ra kh\u1ECFi h\u1EA7m t\u1EF1 s\xE1ng l\u1EA1i \xB7 m\u1EA5t GPS trong h\u1EA7m th\xEC m\u0169i t\xEAn xe ch\u1EA1y ti\u1EBFp theo t\u1ED1c \u0111\u1ED9 c\u0169"),
          /* 0.9.30 (#344) */
          tg("perfGuard", "T\u1EF1 gi\u1EA3m 3D khi m\xE1y y\u1EBFu", "M\xE1y n\xF3ng ho\u1EB7c h\xECnh gi\u1EF1t th\xEC t\u1EA1m t\u1EAFt nh\xE0 3D v\xE0 \u0111\u1ED3i n\xFAi"),
          tg("hnoOn", "Hi\u1EC7n s\u1ED1 nh\xE0 g\u1EA7n t\u1EDBi n\u01A1i", "C\xF2n kho\u1EA3ng 300 m t\u1EDBi \u0111i\u1EC3m \u0111\u1EBFn th\xEC b\u1EA3n \u0111\u1ED3 hi\u1EC7n s\u1ED1 nh\xE0 tr\xEAn \u0111\u01B0\u1EDDng \xB7 t\u1EAFt \u0111\u1EC3 gi\u1EEF b\u1EA3n \u0111\u1ED3 nh\u01B0 c\u0169"),
          /* 0.9.33 (#378) */
          tg("satFast", "V\u1EC7 Tinh nh\u1EB9 khi ch\u1EA1y nhanh", "\u0110ang d\xF9ng V\u1EC7 Tinh m\xE0 ch\u1EA1y tr\xEAn 80 km/g ho\u1EB7c xem c\u1EA3 tuy\u1EBFn th\xEC t\u1EA1m d\xF9ng b\u1EA3n \u0111\u1ED3 th\u01B0\u1EDDng cho nh\u1EB9 m\xE1y"),
          /* 0.9.38 (#489 #495 #497) */
          ch("offAuto", "T\u1EF1 t\u1EA3i b\u1EA3n \u0111\u1ED3 d\u1ECDc \u0111\u01B0\u1EDDng (d\xF9ng khi m\u1EA5t s\xF3ng)", "Tuy\u1EBFn t\u1EEB 40 km tr\u1EDF l\xEAn: t\u1EA3i s\u1EB5n b\u1EA3n \u0111\u1ED3 d\u1ECDc \u0111\u01B0\u1EDDng, m\u1EA5t s\xF3ng v\u1EABn th\u1EA5y b\u1EA3n \u0111\u1ED3 v\xE0 \u0111\u01B0\u1EDDng \u0111i", [["wifi", "Ch\u1EC9 khi c\xF3 Wi-Fi"], ["always", "Lu\xF4n t\u1EA3i"], ["off", "T\u1EAFt"]]),
          info("D\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3", "B\u1EA3n \u0111\u1ED3 OpenFreeMap \xB7 t\xECm \u0111\u01B0\u1EDDng OSRM" + (window.NAV && window.NAV.cfg && window.NAV.cfg.hereKey ? " + HERE" : ""), window.tcMapDates ? window.tcMapDates() : "\u2014"),
          { isStatus: true, label: "\u26A0 B\xE1o b\u1EA3n \u0111\u1ED3 sai", hint: "Ghi ch\u1ED7 \u0111ang \u0111\u1EE9ng + tuy\u1EBFn \u0111\u01B0\u1EDDng v\xE0o Nh\u1EADt K\xFD, g\u1EEDi k\xE8m khi b\u1EA5m G\u1EEDi Nh\u1EADt K\xFD cho Claude", stL: (window.tcMapBadN ? window.tcMapBadN() : 0) + " l\u1EA7n \u0111\xE3 b\xE1o", stC: "#FFD08A", hasAct: true, actL: "B\xE1o Ngay", act: () => window.tcMapBad && window.tcMapBad() },
          { isStatus: true, label: "\u{1F4E9} Nh\u1EAFn gi\u1EDD t\u1EDBi (SMS)", hint: "Ng\u01B0\u1EDDi nh\u1EADn do Tom ch\u1ECDn \xB7 n\xFAt \u{1F4E9} hi\u1EC7n khi \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng", stL: (C2.etaTo || []).length ? (C2.etaTo || []).map((x) => x.n).join(", ") : "Ch\u01B0a ch\u1ECDn ai", stC: (C2.etaTo || []).length ? "#7BD88F" : "#FFD08A", hasAct: true, actL: "Ch\u1ECDn Ng\u01B0\u1EDDi Nh\u1EADn", act: () => window.tcEtaPick && window.tcEtaPick() },
          tg("etaLate", "T\u1EF1 nh\u1EAFn l\u1EA1i khi tr\u1EC5 h\u01A1n 15 ph\xFAt", "Ch\u1EC9 khi Tom \u0111\xE3 b\u1EA5m \u{1F4E9} g\u1EEDi gi\u1EDD t\u1EDBi cho chuy\u1EBFn n\xE0y \xB7 t\u1EAFt s\u1EB5n")
        ] },
        dd: { label: "D\u1EABn \u0110\u01B0\u1EDDng & C\u1EA3nh B\xE1o", icon: "M12 2l7 19-7-4-7 4 7-19z", desc: "B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng, ch\u1EC9 l\xE0n, camera, k\u1EB9t xe, thi\xEAn tai, gi\xE1 x\u0103ng", rows: [
          ch("navHeading", "H\u01B0\u1EDBng b\u1EA3n \u0111\u1ED3 khi ch\u1EC9 \u0111\u01B0\u1EDDng", "Theo h\u01B0\u1EDBng xe: h\u01B0\u1EDBng ch\u1EA1y lu\xF4n \u1EDF ph\xEDa tr\xEAn, nh\u01B0 Google Maps \xB7 n\xFAt la b\xE0n c\u0169ng \u0111\u1ED5i \u0111\u01B0\u1EE3c", [[true, "Theo h\u01B0\u1EDBng xe"], [false, "H\u01B0\u1EDBng B\u1EAFc"]]),
          ch("navBanner", "B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng", "Ch\u1EA1m v\xE0o b\u0103ng khi \u0111ang ch\u1EA1y c\u0169ng \u0111\u1ED5i \u0111\u01B0\u1EE3c", [["auto", "G\u1ECDn, t\u1EF1 to khi g\u1EA7n ch\u1ED7 r\u1EBD"], ["big", "Lu\xF4n l\u1EDBn"], ["hide", "\u1EA8n, ch\u1EC9 \u0111\u1ECDc gi\u1ECDng"]]),
          tg("laneOn", "Ch\u1EC9 l\xE0n trong b\u1EA3ng qu\u1EB9o", "T\xEAn \u0111\u01B0\u1EDDng + m\u0169i t\xEAn t\u1EEBng l\xE0n n\u1EB1m lu\xF4n trong b\u1EA3ng qu\u1EB9o tr\xEAn c\xF9ng \xB7 l\xE0n n\xEAn \u0111i n\u1EC1n s\xE1ng, l\xE0n kh\xE1c m\u1EDD"),
          /* 0.9.34 (#398): the big green board is gone */
          /* 0.9.36 (#451): the turn panel always follows Màu các thanh, so its own look choice is gone */
          Object.assign(tg("navCams", "Camera t\u1ED1c \u0111\u1ED9, \u0111\xE8n \u0111\u1ECF + v\xF9ng tr\u01B0\u1EDDng h\u1ECDc", "Hi\u1EC7n tr\xEAn b\u1EA3n \u0111\u1ED3, b\xE1o tr\u01B0\u1EDBc ~500 m \u2014 c\u1EA3 khi kh\xF4ng ch\u1EC9 \u0111\u01B0\u1EDDng \xB7 d\u1EEF li\u1EC7u OpenStreetMap, c\xF3 th\u1EC3 thi\u1EBFu ch\u1ED7 \xB7 camera di \u0111\u1ED9ng (xe c\u1EA3nh s\xE1t) kh\xF4ng b\xE1o \u0111\u01B0\u1EE3c"), { on: C2.navCams !== false ? "true" : "false" }),
          tg("camVoice", "Camera: n\xF3i b\u1EB1ng gi\u1ECDng", "T\u1EAFt th\xEC ch\u1EC9 hi\u1EC7n b\u1EA3ng"),
          tg("rooOn", "\u{1F998} C\u1EA3nh b\xE1o kangaroo", "Bi\u1EC3n b\xE1o kangaroo / th\xFA b\u0103ng qua \u0111\u01B0\u1EDDng tr\xEAn OpenStreetMap \xB7 b\u1EA3ng v\xE0ng ban ng\xE0y, cam l\xFAc ch\u1EA1ng v\u1EA1ng v\xE0 ban \u0111\xEAm \xB7 d\u1EEF li\u1EC7u kh\xF4ng \u0111\u1EE7 h\u1EBFt m\u1ECDi ch\u1ED7"),
          tg("rooVoice", "Kangaroo: n\xF3i b\u1EB1ng gi\u1ECDng", "T\u1EAFt th\xEC ch\u1EC9 hi\u1EC7n b\u1EA3ng"),
          tg("wxRoute", "\u{1F4A8} Gi\xF3 ngang, m\u01B0a to, n\u1EAFng n\xF3ng d\u1ECDc \u0111\u01B0\u1EDDng", "T\xEDnh theo gi\u1EDD Tom ch\u1EA1y t\u1EDBi t\u1EEBng kh\xFAc (Open-Meteo, c\u1EADp nh\u1EADt m\u1ED7i gi\u1EDD) \xB7 c\xF3 bi\u1EC3u t\u01B0\u1EE3ng tr\xEAn b\u1EA3n \u0111\u1ED3, b\xE1o tr\u01B0\u1EDBc ~5 km"),
          tg("wxVoice", "Th\u1EDDi ti\u1EBFt d\u1ECDc \u0111\u01B0\u1EDDng: n\xF3i b\u1EB1ng gi\u1ECDng", "T\u1EAFt th\xEC ch\u1EC9 hi\u1EC7n b\u1EA3ng"),
          tg("fuelRoute", "\u26FD Tr\u1EA1m r\u1EBB nh\u1EA5t d\u1ECDc c\u1EA3 tuy\u1EBFn", "Theo lo\u1EA1i x\u0103ng d\u1EA7u Tom ch\u1ECDn \xB7 hi\u1EC7n trong b\u1EA3ng xem tuy\u1EBFn v\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, k\xE8m ph\u1EA3i \u0111i v\xF2ng bao xa (Servo Saver)"),
          tg("restOn", "\u2615 Nh\u1EAFc ngh\u1EC9 m\u1EC7t", 'L\xE1i li\xEAn t\u1EE5c \u0111\u1EE7 gi\u1EDD (ch\u1EC9nh \u1EDF "Nh\u1EAFc ngh\u1EC9 ch\xE2n m\u1ED7i") th\xEC nh\u1EAFc ngh\u1EC9, k\xE8m ch\u1ED7 ngh\u1EC9 g\u1EA7n nh\u1EA5t ph\xEDa tr\u01B0\u1EDBc \xB7 d\u1EEBng 15 ph\xFAt l\xE0 t\xEDnh l\u1EA1i'),
          tg("lowOn", "\u{1F6A7} C\u1EA3nh b\xE1o c\u1EA7u / h\u1EA7m th\u1EA5p", "So v\u1EDBi chi\u1EC1u cao xe b\xEAn d\u01B0\u1EDBi \xB7 ch\u1ECDn \u0111\u01B0\u1EDDng \u0111i th\xEC tr\xE1nh ch\u1ED7 th\u1EA5p h\u01A1n xe, \u0111ang ch\u1EA1y th\xEC b\xE1o tr\u01B0\u1EDBc ~800 m \xB7 d\u1EEF li\u1EC7u OpenStreetMap, c\xF3 th\u1EC3 thi\u1EBFu ch\u1ED7 \u2014 v\u1EABn nh\xECn bi\u1EC3n b\xE1o"),
          /* 0.9.30 (#343) */
          Object.assign(sld("vanH", "Chi\u1EC1u cao xe", "\u0110o t\u1EEB m\u1EB7t \u0111\u1EA5t t\u1EDBi ch\u1ED7 cao nh\u1EA5t, t\xEDnh lu\xF4n gi\xE1 mui / thang tr\xEAn mui", 150, 400, 230, " cm"), { valL: C2.vanSet ? (C2.vanH || 230) + " cm" : "Ch\u01B0a nh\u1EADp", slide: (e) => {
            self.setS("vanH", +e.target.value);
            if (!C2.vanSet) self.setS("vanSet", true);
          } }),
          tg("curveOn", "\u21AA B\xE1o tr\u01B0\u1EDBc kh\xFAc cua g\u1EAFt", '\u0110ang ch\u1EA1y nhanh m\xE0 ph\xEDa tr\u01B0\u1EDBc c\xF3 kh\xFAc cua g\u1EAFt (t\xEDnh theo h\xECnh con \u0111\u01B0\u1EDDng) th\xEC hi\u1EC7n b\u1EA3ng v\xE0ng v\xE0 n\xF3i "Ph\xEDa tr\u01B0\u1EDBc cua g\u1EAFt, gi\u1EA3m t\u1ED1c \u0111\u1ED9"'),
          /* 0.9.31 (#352) */
          tg("glareOn", "\u{1F60E} B\xE1o tr\u01B0\u1EDBc n\u1EAFng ch\xF3i", "M\u1EB7t tr\u1EDDi th\u1EA5p ngay tr\u01B0\u1EDBc m\u1EB7t (s\xE1ng s\u1EDBm / chi\u1EC1u t\u1ED1i) \xB7 b\xE1o tr\u01B0\u1EDBc kho\u1EA3ng 10 ph\xFAt \xB7 Road Trip li\u1EC7t k\xEA c\xE1c kh\xFAc b\u1ECB ch\xF3i"),
          /* 0.9.31 (#353) */
          tg("dirtOn", "\u{1F7EB} B\xE1o \u0111\u01B0\u1EDDng \u0111\u1EA5t / s\u1ECFi", "L\xFAc ch\u1ECDn \u0111\u01B0\u1EDDng \u0111i: b\xE1o kh\xFAc \u0111\u01B0\u1EDDng ch\u01B0a tr\xE1ng nh\u1EF1a (OpenStreetMap) v\xE0 \u01B0u ti\xEAn \u0111\u01B0\u1EDDng nh\u1EF1a n\u1EBFu kh\xF4ng \u0111i xa h\u01A1n bao nhi\xEAu"),
          /* 0.9.31 (#354) */
          tg("borderOn", "\u{1F5FA} Nh\u1EAFc tr\u01B0\u1EDBc khi v\xF4 Nam \xDAc", "C\xF2n ~25 km t\u1EDBi ranh VIC \u2192 SA: nh\u1EAFc b\u1ECF tr\xE1i c\xE2y, rau t\u01B0\u01A1i + \u0111\u1ED3ng h\u1ED3 SA ch\u1EADm 30 ph\xFAt"),
          tg("railOn", "B\xE1o tr\u01B0\u1EDBc \u0111\u01B0\u1EDDng ray xe l\u1EEDa", "Ch\u1ED7 \u0111\u01B0\u1EDDng ray c\u1EAFt ngang \u0111\u01B0\u1EDDng (level crossing) \u2014 d\u1EEF li\u1EC7u OpenStreetMap"),
          tg("trafficOn", "K\u1EB9t xe, tai n\u1EA1n tr\xEAn b\u1EA3n \u0111\u1ED3", "\u0110\u01B0\u1EDDng \u0111\u1ED5i m\xE0u cam/\u0111\u1ECF khi ch\u1EADm/k\u1EB9t \xB7 bi\u1EC3u t\u01B0\u1EE3ng tai n\u1EA1n, l\xE0m \u0111\u01B0\u1EDDng, ch\u1EB7n \u0111\u01B0\u1EDDng \xB7 gi\u1ECDng b\xE1o tr\u01B0\u1EDBc \xB7 c\xF3 \u0111\u01B0\u1EDDng nhanh h\u01A1n th\xEC h\u1ECFi"),
          tg("hazardOn", "C\u1EA3nh b\xE1o thi\xEAn tai (VIC + Nam \xDAc)", "Ch\xE1y, l\u0169, b\xE3o t\u1EEB CFA, CFS v\xE0 S\u1EDF Kh\xED T\u01B0\u1EE3ng \xB7 b\xE1o khi g\u1EA7n ho\u1EB7c tr\xEAn \u0111\u01B0\u1EDDng \u0111i \xB7 Kh\u1EA9n c\u1EA5p tr\xEAn \u0111\u01B0\u1EDDng th\xEC h\u1ECFi t\xECm \u0111\u01B0\u1EDDng tr\xE1nh"),
          tg("fuelOn", "Gi\xE1 x\u0103ng \u1EDF c\xE2y x\u0103ng", "T\u1EEB Servo Saver (Victoria) \xB7 gi\xE1 tr\u1EC5 24 ti\u1EBFng \xB7 c\u1EA7n Kh\xF3a Servo Saver"),
          ch("fuelType", "Lo\u1EA1i x\u0103ng", "Gi\xE1 hi\u1EC7n theo lo\u1EA1i n\xE0y", [["U91", "ULP 91"], ["P95", "PULP 95"], ["P98", "PULP 98"], ["E10", "E10"], ["DSL", "D\u1EA7u (Diesel)"], ["LPG", "LPG"]]),
          tg("destWx", "Th\u1EDDi ti\u1EBFt n\u01A1i \u0111\u1EBFn", "Tr\xEAn \xF4 gi\u1EDD t\u1EDBi: tr\u1EDDi l\xFAc Tom t\u1EDBi n\u01A1i"),
          ch("rest", "Nh\u1EAFc ngh\u1EC9 ch\xE2n m\u1ED7i", "Theo gi\u1EDD l\xE1i li\xEAn t\u1EE5c", [[1.5, "1,5 gi\u1EDD"], [2, "2 gi\u1EDD"], [3, "3 gi\u1EDD"]]),
          tg("stateRules", "Nh\u1EAFc lu\u1EADt khi qua ti\u1EC3u bang kh\xE1c", "\u0110\u1ECDc to + hi\u1EC7n tr\xEAn m\xE0n h\xECnh"),
          ...(() => {
            const L = window.NAV && NAV.habList ? NAV.habList() : [], n = L.length;
            const head = { isStatus: true, label: "\u2B50 \u0110\u01B0\u1EDDng quen", hint: "T\u1EF1 h\u1ECDc \u0111\u01B0\u1EDDng Tom hay \u0111i \u2014 c\u1EA3 khi kh\xF4ng b\u1EADt d\u1EABn \u0111\u01B0\u1EDDng \xB7 t\u1EEB l\u1EA7n th\u1EE9 2 th\xEC g\u1EE3i \xFD khi xem \u0111\u01B0\u1EDDng \xB7 ch\u1EC9 l\u01B0u trong m\xE1y n\xE0y", stL: n ? n + " \u0111\u01B0\u1EDDng \u0111\xE3 nh\u1EDB" : "Ch\u01B0a c\xF3", stC: n ? "#7BD88F" : "#8FC3D3", hasAct: n > 0, actL: "Xo\xE1 h\u1EBFt", act: () => {
              if (window.NAV && NAV.habClear) NAV.habClear();
              self.toast("\u0110\xE3 xo\xE1 c\xE1c \u0111\u01B0\u1EDDng quen");
              self.setState({ habT: Date.now() });
            } };
            return [head].concat(L.slice(0, 12).map((h) => ({ isStatus: true, label: "   \u2B50 T\u1EDBi " + (h.name || "\u0111i\u1EC3m " + h.d[0].toFixed(3) + ", " + h.d[1].toFixed(3)), hint: "\u0110\xE3 \u0111i " + h.n + " l\u1EA7n \xB7 l\u1EA7n cu\u1ED1i " + new Date(h.t).toLocaleDateString("vi-VN") + (h.n >= 2 ? " \xB7 \u0111ang g\u1EE3i \xFD" : " \xB7 th\xEAm 1 l\u1EA7n n\u1EEFa l\xE0 g\u1EE3i \xFD"), stL: h.n >= 2 ? "\u2B50 quen" : "\u0111ang h\u1ECDc", stC: h.n >= 2 ? "#FBB040" : "#8FC3D3", hasAct: true, actL: "Xo\xE1", act: () => {
              NAV.habDel(h.i);
              self.toast("\u0110\xE3 xo\xE1 \u0111\u01B0\u1EDDng quen");
              self.setState({ habT: Date.now() });
            } })));
          })()
        ] },
        trip: { label: "Chuy\u1EBFn \u0110i & \u0110\u1EADu Xe", icon: "M5 21V4h9l1 2h4v9h-8l-1-2H5", desc: "Ghi chuy\u1EBFn, nh\u1EADt k\xFD, ch\u1ED7 \u0111\u1EADu xe, \u0111\u1ED3ng h\u1ED3 km", rows: [
          ch("parkMode", "Ghi ch\u1ED7 \u0111\u1EADu xe", "T\u1EF1 \u0111\u1ED9ng: ch\u1EA1y r\u1ED3i d\u1EEBng h\u01A1n 3 ph\xFAt l\xE0 ghi \xB7 Ch\u1EC9 khi b\u1EA5m: menu \u22EF \u203A \u{1F17F} \u0110\u1EADu Xe \u1EDE \u0110\xE2y", [["auto", "T\u1EF1 \u0111\u1ED9ng"], ["manual", "Ch\u1EC9 khi b\u1EA5m n\xFAt P"], ["off", "T\u1EAFt"]]),
          tg("tripLog", "Nh\u1EADt k\xFD & ghi chuy\u1EBFn \u0111i", "T\u1EF1 ghi ch\u1ED7 \u0111\u1EADu h\u01A1n 3 ph\xFAt, v\u1ECB tr\xED GPS, c\xE2u ch\u1EC9 \u0111\u01B0\u1EDDng\u2026 \u0111\u1EC3 xem l\u1EA1i ho\u1EB7c g\u1EEDi Claude s\u1EEDa l\u1ED7i b\u1EA3n \u0111\u1ED3 \u2014 ch\u1EC9 l\u01B0u trong m\xE1y n\xE0y, kh\xF4ng g\u1EEDi \u0111i \u0111\xE2u"),
          tg("odoOn", "\u0110\u1ED3ng h\u1ED3 km ki\u1EC3u cu\u1ED9n", "Trip A, Trip B, km t\u1EDBi ch\u1EB7ng k\u1EBF, v\xF2ng % chuy\u1EBFn"),
          sta("C\xE1c chuy\u1EBFn \u0111i", window.NAV ? window.NAV.tripMeta.length + " chuy\u1EBFn trong m\xE1y \xB7 gi\u1EEF 14 ng\xE0y, c\xF3 \u2691/\u26A0 gi\u1EEF 30 ng\xE0y, \u2B50 gi\u1EEF lu\xF4n" : "", "M\u1EDF Danh S\xE1ch", () => self.openTrips()),
          Object.assign(stt("G\u1EEDi l\u1EA7n ghi hi\u1EC7n t\u1EA1i", window.NAV ? "L\u1EA7n m\u1EDF app n\xE0y: " + window.NAV.recInfo().min + " ph\xFAt \xB7 k\xE8m l\u1EA7n tr\u01B0\u1EDBc" : "", false, "", C2.driveRec ? "Ch\u01B0a g\u1EEDi" : 'B\u1EADt "Ghi chuy\u1EBFn \u0111i" tr\u01B0\u1EDBc', C2.driveRec ? "G\u1EEDi" : "", () => {
            const NV1 = window.NAV;
            if (!NV1) return;
            const v = window.TC_VERSION || "";
            const d2 = /* @__PURE__ */ new Date();
            const nm2 = "TomsCar-chuyen-di-" + d2.getFullYear() + ("0" + (d2.getMonth() + 1)).slice(-2) + ("0" + d2.getDate()).slice(-2) + "-" + ("0" + d2.getHours()).slice(-2) + ("0" + d2.getMinutes()).slice(-2) + ".json";
            tcn("sharefile", JSON.stringify({ name: nm2, subject: "Chuy\u1EBFn \u0111i Tom's Car " + v, text: NV1.recExport({ app: v, device: LV.device || "" }) }));
          }), { stC: "#8FC3D3" })
        ] },
        tl: { label: "Gi\u1ECDng N\xF3i & Tr\u1EE3 L\xFD", icon: "M9 3h6v11a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3", desc: 'Gi\u1ECDng Vi\u1EC7t, gi\u1ECDng Anh, \u0111\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng, "Hey Tom"', rows: [
          stt("Gi\u1ECDng Ti\u1EBFng Vi\u1EC7t", VS.google ? "D\xF9ng b\u1ED9 \u0111\u1ECDc Google (c\xF3 ti\u1EBFng Vi\u1EC7t, ch\u1EA1y offline)" : 'M\xE1y ch\u01B0a c\xF3 b\u1ED9 \u0111\u1ECDc Google \u2014 t\u1EA3i "Speech Services by Google"', !!VS.vi, "\u0110\xE3 c\xF3", "Ch\u01B0a c\xF3", "T\u1EA3i Gi\u1ECDng Vi\u1EC7t", () => tcn("voice", "installvi")),
          ch("voiceLang", "Ng\xF4n ng\u1EEF gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng", "Theo app = \u0111\u1ED5i app sang English th\xEC gi\u1ECDng c\u0169ng n\xF3i ti\u1EBFng Anh \xB7 c\xF3 n\xFAt \u0111\u1ED5i nhanh tr\xEAn m\xE0n h\xECnh ch\u1EC9 \u0111\u01B0\u1EDDng", [["auto", "Theo App"], ["vi", "Ti\u1EBFng Vi\u1EC7t"], ["en", "English"]]),
          tg("navVoice", "\u0110\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng", "Qu\u1EB9o tr\xE1i, qu\u1EB9o ph\u1EA3i, b\xF9ng binh\u2026 b\u1EB1ng gi\u1ECDng Vi\u1EC7t \xB7 t\u1EAFt nhanh b\u1EB1ng n\xFAt \u{1F50A} c\u1EA1nh gi\u1EDD t\u1EDBi"),
          sld("asVol", "\xC2m l\u01B0\u1EE3ng tr\u1EE3 l\xFD", "Ri\xEAng cho gi\u1ECDng tr\u1EE3 l\xFD / ch\u1EC9 \u0111\u01B0\u1EDDng \u2014 kh\xF4ng \u0111\u1ED5i \xE2m l\u01B0\u1EE3ng nh\u1EA1c \xB7 c\xF3 n\xFAt \u{1F5E3} c\u1EA1nh gi\u1EDD t\u1EDBi n\u01A1i", 5, 100, 100, "%"),
          tg("asDuck", "H\u1EA1 nh\u1EA1c khi tr\u1EE3 l\xFD n\xF3i", "T\u1EAFt = nh\u1EA1c gi\u1EEF nguy\xEAn, tr\u1EE3 l\xFD n\xF3i ch\u1ED3ng l\xEAn nh\u1EA1c"),
          ch("viVoice", "Gi\u1ECDng ti\u1EBFng Vi\u1EC7t", "Th\u1EE5c \u0110oan / Th\xE1i S\u01A1n / Minh Tri\u1EBFt: c\xE2u c\u1ED1 \u0111\u1ECBnh \u0111\u1ECDc b\u1EB1ng gi\u1ECDng mi\u1EC1n Nam thu s\u1EB5n, c\xE2u c\xF3 t\xEAn ri\xEAng d\xF9ng gi\u1ECDng Google \xB7 b\u1EA5m l\xE0 nghe th\u1EED", [["doan", "Th\u1EE5c \u0110oan (n\u1EEF, mi\u1EC1n Nam)"], ["son", "Th\xE1i S\u01A1n (nam, mi\u1EC1n Nam)"], ["triet", "Minh Tri\u1EBFt (nam, mi\u1EC1n Nam)"], ["", "Gi\u1ECDng Google"]]),
          /* 0.9.30 (#338) */
          ch("enV", "Gi\u1ECDng ti\u1EBFng Anh", "Android = gi\u1ECDng Anh-\xDAc c\xF3 s\u1EB5n trong m\xE1y \xB7 Piper = gi\u1ECDng t\u1EA3i v\u1EC1, gi\u1ED1ng nhau tr\xEAn m\u1ECDi m\xE1y \xB7 b\u1EA5m l\xE0 nghe th\u1EED", [["android", "Android (\xDAc, t\u1EF1 ch\u1ECDn)"], ["piper", "Piper"]].concat((VS.enVoices || []).slice(0, 6).map((v, i) => ["a:" + v.name, (v.cc || "") + " " + (i + 1)]))),
          (() => {
            const pv = LV.piper || {};
            return Object.assign(stt("Gi\u1ECDng Piper (ti\u1EBFng Anh, ch\u1EA1y kh\xF4ng c\u1EA7n m\u1EA1ng)", pv.ok ? "\u0110\xE3 t\u1EA3i \xB7 " + (pv.mb || "?") + " MB \xB7 " + (pv.name || "") : pv.dl ? "\u0110ang t\u1EA3i\u2026 " + (pv.pct || 0) + "%" : "T\u1EA3i 1 l\u1EA7n (kho\u1EA3ng " + (pv.size || 60) + " MB) qua Wi-Fi r\u1ED3i ch\u1EA1y offline", !!pv.ok, "\u0110\xE3 t\u1EA3i", pv.dl ? "\u0110ang t\u1EA3i" : "Ch\u01B0a t\u1EA3i", pv.dl ? "" : "T\u1EA3i Gi\u1ECDng Piper", () => tcn("piper", "dl")), pv.ok ? { hasAct: true, actL: "Xo\xE1", act: () => tcn("piper", "del") } : {});
          })(),
          ch("ttsRate", "T\u1ED1c \u0111\u1ED9 \u0111\u1ECDc", "", [[0.85, "Ch\u1EADm"], [1, "V\u1EEBa"], [1.15, "Nhanh"]]),
          ch("ttsPitch", "\u0110\u1ED9 cao gi\u1ECDng", "", [[0.9, "Tr\u1EA7m"], [1, "V\u1EEBa"], [1.1, "Cao"]]),
          tg("hotOn", 'G\u1ECDi b\u1EB1ng "Hey Tom"', "T\u1EAFt = ch\u1EC9 g\u1ECDi b\u1EB1ng n\xFAt mic / n\xFAt Bluetooth v\xF4 l\u0103ng"),
          ch("hotSens", '\u0110\u1ED9 nh\u1EA1y "Hey Tom"', "Th\u1EA5p = \xEDt g\u1ECDi nh\u1EA7m nh\u1EA5t", [[0, "Th\u1EA5p"], [1, "V\u1EEBa"], [2, "Cao"]]),
          tg("hotMuteMusic", 'T\u1EA1m t\u1EAFt "Hey Tom" khi nh\u1EA1c to', "\u0110\u1EE1 b\u1ECB g\u1ECDi nh\u1EA7m v\xEC ti\u1EBFng nh\u1EA1c t\u1EEB loa"),
          info("L\u1EA7n g\u1ECDi g\u1EA7n \u0111\xE2y", "Gi\u1EDD \xB7 c\xE2u tr\u1EE3 l\xFD nghe \xB7 \u0111\u1ED9 ch\u1EAFc", VS.log && VS.log.length ? VS.log.slice(0, 3).join("   |   ") : "Ch\u01B0a c\xF3")
        ] },
        nhac: { label: "Nh\u1EA1c", icon: "M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z", desc: "Ngu\u1ED3n nh\u1EA1c, thanh nh\u1EA1c, s\xF3ng nh\u1EA1c", rows: [
          ch("musicApp", "Ngu\u1ED3n nh\u1EA1c", "Tom\u2019s Car: nh\u1EA1c trong m\xE1y, radio, podcast c\xF3 s\u1EB5n trong app \xB7 ho\u1EB7c \u0111i\u1EC1u khi\u1EC3n app nh\u1EA1c kh\xE1c", [["builtin", "Tom's Car (c\xF3 s\u1EB5n)"], ["com.spotify.music", "Spotify"], ["com.google.android.apps.youtube.music", "YouTube Music"]]),
          tg("autoPlay", "T\u1EF1 ph\xE1t ti\u1EBFp khi l\xEAn xe", "M\u1EDF Tom\u2019s Car l\xE0 ph\xE1t ti\u1EBFp b\xE0i / \u0111\xE0i / t\u1EADp podcast \u0111ang nghe d\u1EDF (m\u1EB7c \u0111\u1ECBnh t\u1EAFt)"),
          ch("mpLook", "Ki\u1EC3u thanh nh\u1EA1c", "Samsung: xanh nh\u01B0 thanh gi\u1EDD \xB7 4 ki\u1EC3u 3D l\u1EA5y t\u1EEB Tom\u2019s Jukebox \xB7 b\u1EA5m gi\u1EEF thanh r\u1ED3i bu\xF4ng \u0111\u1EC3 \u0111\u1ED5i nhanh", MP_LOOKS),
          ch("mpWave", "S\xF3ng nh\u1EA1c", "\u0110\u1EADu xe: s\xF3ng nh\u1EA3y theo nh\u1ECBp nh\u1EA1c (b\u1EADt b\xEAn d\u01B0\u1EDBi) \xB7 xe ch\u1EA1y: s\xF3ng ch\u1EA1y \u0111\u1EC1u, ch\u1EADm l\u1EA1i, laser d\u1ECBu \u0111i \xB7 " + MP_WAVES.length + " ki\u1EC3u, c\xF3 laser v\xE0 s\xF3ng 3D l\u1EA5y t\u1EEB Tom\u2019s Jukebox", MP_WAVES.concat([["off", "T\u1EAFt"]])),
          Object.assign(tg("waveBeat", "S\xF3ng theo nh\u1ECBp nh\u1EA1c", "L\xFAc \u0111\u1EADu xe s\xF3ng nh\u1EA3y theo nh\u1ECBp \xB7 xe ch\u1EA1y th\xEC ch\u1EA1y \u0111\u1EC1u \xB7 c\u1EA7n quy\u1EC1n Micro (ch\u1EC9 \u0111\u1ECDc \u0111\u1ED9 l\u1EDBn ti\u1EBFng nh\u1EA1c, kh\xF4ng th\xE2u g\xEC)"), { toggle: () => {
            const on = !C2.waveBeat;
            self.setS("waveBeat", on);
            if (on && APP) tcn("perm", "mic");
          }, rowTap: () => {
            const on = !C2.waveBeat;
            self.setS("waveBeat", on);
            if (on && APP) tcn("perm", "mic");
          } }),
          tg("mpDisc", "Thu thanh nh\u1EA1c th\xE0nh \u0111\u0129a", "Ho\u1EB7c ch\u1EA1m 2 l\u1EA7n v\xE0o h\xECnh \u0111\u0129a tr\xEAn thanh nh\u1EA1c \xB7 ch\u1EA1m 2 l\u1EA7n v\xE0o \u0111\u0129a nh\u1ECF \u0111\u1EC3 m\u1EDF l\u1EA1i \xB7 tr\xEAn thanh: ch\u1EA1m 2 l\u1EA7n ch\u1ED7 tr\u1ED1ng = \u0111\u1ED5i s\xF3ng, b\u1EA5m gi\u1EEF r\u1ED3i bu\xF4ng = \u0111\u1ED5i giao di\u1EC7n \xB7 \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng th\xEC t\u1EF1 thu"),
          stt("V\u1ECB tr\xED thanh nh\u1EA1c v\xE0 \u0111\u0129a", "B\u1EA5m gi\u1EEF thanh nh\u1EA1c (ho\u1EB7c \u0111\u0129a) n\u1EEDa gi\xE2y r\u1ED3i k\xE9o \u0111i \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c \xB7 th\u1EA3 g\u1EA7n m\xE9p t\u1EF1 h\xEDt v\xF4", !(C2.mpXY && C2.mpXY[LV.dex || !APP ? "d" : "p"]) && !(C2.discXY && C2.discXY[LV.dex || !APP ? "d" : "p"]), "Ch\u1ED7 m\u1EB7c \u0111\u1ECBnh", "\u0110\xE3 d\u1EDDi ch\u1ED7", "\u0110\u1EB7t L\u1EA1i V\u1ECB Tr\xED", () => {
            const k = LV.dex || !APP ? "d" : "p";
            const a = Object.assign({}, C2.mpXY || {}), b = Object.assign({}, C2.discXY || {});
            delete a[k];
            delete b[k];
            self.setS("mpXY", a);
            self.setS("discXY", b);
            self.toast("\u0110\xE3 \u0111\u01B0a thanh nh\u1EA1c v\xE0 \u0111\u0129a v\u1EC1 ch\u1ED7 c\u0169");
          }),
          sld("waveOp", "\u0110\u1ED9 \u0111\u1EADm s\xF3ng nh\u1EA1c", "S\xF3ng \u1EDF m\xE9p d\u01B0\u1EDBi thanh nh\u1EA1c", 20, 100, 90, "%"),
          sld("waveH", "\u0110\u1ED9 cao s\xF3ng nh\u1EA1c", "S\xF3ng th\u1EA5p hay cao l\xEAn trong thanh nh\u1EA1c", 12, 70, 34, " px"),
          ch("tdot", "Hi\u1EC7u \u1EE9ng ch\u1EA5m th\u1EDDi gian", "Ch\u1EA5m tr\xF2n ch\u1EA1y tr\xEAn thanh th\u1EDDi gian c\u1EE7a thanh nh\u1EA1c \xB7 T\u1EAFt = ch\u1EA5m tr\xF2n th\u01B0\u1EDDng \xB7 xe ch\u1EA1y th\xEC d\u1ECBu l\u1EA1i", [["off", "T\u1EAFt"], ["glow", "Ph\xE1t S\xE1ng Theo Nh\u1ECBp"], ["ring", "V\xF2ng S\xF3ng Lan"], ["vinyl", "\u0110\u0129a Than Xoay"], ["plasma", "\u0110i\u1EC7n Plasma"]]),
          /* 0.9.33 (#390) · 0.9.36 (#446) */
          ch("mpCov3", "\u1EA2nh b\xECa 3D", "H\xECnh \u0111\u0129a / b\xECa tr\xEAn thanh nh\u1EA1c \xB7 l\u1EA5y t\u1EEB Tom\u2019s Jukebox", [["flat", "Ph\u1EB3ng (nh\u01B0 c\u0169)"], ["vinyl", "\u0110\u0129a Than 3D"], ["cd", "CD 3D"]]),
          /* 0.9.33 (#389) · 0.9.36 (#445) */
          tg("mpHeart", "N\xFAt \u2661 Y\xEAu Th\xEDch tr\xEAn thanh nh\u1EA1c", "B\u1EA5m \u2661 l\xE0 \u0111\xE0i / b\xE0i \u0111ang nghe v\xF4 Y\xEAu Th\xEDch \xB7 b\u1EA5m l\u1EA1i \u0111\u1EC3 b\u1ECF"),
          /* 0.9.33 (#390) */
          tg("seasonOn", "Giao di\u1EC7n theo d\u1ECBp", "Gi\xE1ng Sinh (1\u201326/12): sao v\xE0 \u0111\xE8n tr\xEAn thanh nh\u1EA1c \xB7 T\u1EBFt mi\u1EC1n Nam (23 th\xE1ng Ch\u1EA1p \u2013 m\xF9ng 10 T\u1EBFt): hoa mai, l\u1ED3ng \u0111\xE8n"),
          /* 0.9.33 (#390) */
          tg("saver4g", "Ti\u1EBFt ki\u1EC7m 4G", "M\u1EA1ng y\u1EBFu th\xEC \u0111\xE0i t\u1EF1 chuy\u1EC3n qua lu\u1ED3ng nh\u1EB9 cho \u0111\u1EE1 ng\u1EAFt; \u0111ang d\xF9ng 4G th\xEC ch\u1ECDn lu\u1ED3ng v\u1EEBa ph\u1EA3i \xB7 s\u1ED1 MB h\xF4m nay hi\u1EC7n d\u01B0\u1EDBi danh s\xE1ch \u0111\xE0i"),
          /* 0.9.37 (#465) */
          tg("radioSugg", "G\u1EE3i \xFD \u0111\xE0i khi \u0111i xa", "Qua v\xF9ng kh\xE1c (Ballarat, Horsham, Adelaide\u2026) hi\u1EC7n g\u1EE3i \xFD \u0111\xE0i v\xF9ng \u0111\xF3 tr\xEAn thanh nh\u1EA1c \u2014 Tom b\u1EA5m m\u1EDBi \u0111\u1ED5i, app kh\xF4ng t\u1EF1 \u0111\u1ED5i"),
          /* 0.9.37 (#464) */
          tg("vnHrRemind", "Nh\u1EAFc Gi\u1EDD Ti\u1EBFng Vi\u1EC7t", "Tr\u01B0\u1EDBc 5 ph\xFAt khi c\xF3 ch\u01B0\u01A1ng tr\xECnh ti\u1EBFng Vi\u1EC7t tr\xEAn SBS, 3ZZZ, 4EB, Radio 2ooo \xB7 xem l\u1ECBch \u1EDF Radio \u203A Gi\u1EDD Ti\u1EBFng Vi\u1EC7t"),
          /* 0.9.33 (#390) */
          tg("albFlip", "Album d\u1EA1ng L\u1EADt B\xECa", "Nh\u1EA1c \u203A Album hi\u1EC7n th\xE0nh k\u1EC7 \u0111\u0129a 3D, l\u0103n chu\u1ED9t ho\u1EB7c k\xE9o ngang \u0111\u1EC3 l\u1EADt"),
          /* 0.9.33 (#389) */
          ch("pageFx", "Hi\u1EC7u \u1EE9ng chuy\u1EC3n trang", "Khi \u0111\u1ED5i gi\u1EEFa m\xE0n h\xECnh ch\xEDnh, C\xE0i \u0110\u1EB7t, T\xECm Ch\u1ED7\u2026 \xB7 xe ch\u1EA1y th\xEC kh\xF4ng c\xF3 hi\u1EC7u \u1EE9ng", [["flip", "L\u1EADt Th\u1EBB 3D"], ["cube", "Xoay H\u1ED9p 3D"], ["off", "T\u1EAFt"]]),
          /* 0.9.33 (#389) */
          ch("cmdExt", "L\u1EC7nh D\u1EEBng / Ph\xE1t t\u1EEB \u0111\u1EA7u xe", "Ch\u1EC9 nghe n\xFAt trong app: \u0111\u1EA7u xe / Bluetooth g\u1EEDi D\u1EEBng hay Ph\xE1t \u0111\u1EC1u b\u1ECF qua \xB7 Tom b\u1EA5m D\u1EEBng trong app th\xEC nh\u1EA1c \u0111\u1EE9ng y\xEAn t\u1EDBi khi Tom b\u1EA5m Ph\xE1t trong app \xB7 Nh\u1EADt K\xFD ghi r\xF5 ai g\u1EEDi l\u1EC7nh", [["app", "Ch\u1EC9 nghe n\xFAt trong app"], ["auto", "T\u1EF1 ch\u1ED1ng nh\u1ED3i"], ["follow", "Nghe theo"], ["drive", "B\u1ECF qua khi xe ch\u1EA1y"], ["never", "B\u1ECF qua lu\xF4n"]]),
          /* 0.9.33 (#375) */
          sld("mpAlpha", "\u0110\u1ED9 m\u1EDD b\u1EA3ng Nh\u1EA1c / Radio / Podcast", "K\xE9o qua tr\xE1i cho b\u1EA3ng trong h\u01A1n, th\u1EA5y b\u1EA3n \u0111\u1ED3 ph\xEDa sau \xB7 b\u1EA3ng m\u1EABu b\xEAn c\u1EA1nh \u0111\u1ED5i li\u1EC1n", 30, 100, 88, "%"),
          /* 0.9.32 (#372) */
          { isStatus: true, label: "\u0110\xE0i radio c\u1EE7a Tom", hint: "S\u1EEDa t\xEAn, xo\xE1, th\xEAm \u0111\xE0i \xB7 hi\u1EC7n \u1EDF tab \u0110\xE0i C\u1EE7a Tom b\xEAn Radio", stL: (C2.myRadio || []).length + " \u0111\xE0i", stC: "#7BD88F", hasAct: true, actL: "S\u1EEDa", act: () => self.setState({ dlg: "mylist", mlKind: "radio", mlEdit: null, mlName: "", mlUrl: "" }) },
          { isStatus: true, label: "K\xEAnh podcast c\u1EE7a Tom", hint: "S\u1EEDa t\xEAn, xo\xE1, th\xEAm k\xEAnh b\u1EB1ng \u0111\u1ECBa ch\u1EC9 RSS \xB7 hi\u1EC7n \u1EDF tab K\xEAnh C\u1EE7a Tom b\xEAn Podcast", stL: (C2.myPods || []).length + " k\xEAnh", stC: "#7BD88F", hasAct: true, actL: "S\u1EEDa", act: () => self.setState({ dlg: "mylist", mlKind: "pod", mlEdit: null, mlName: "", mlUrl: "" }) },
          stt("Quy\u1EC1n \u0111\u1ECDc b\xE0i \u0111ang ph\xE1t", "\u0110\u1EC3 hi\u1EC7n t\xEAn b\xE0i, th\u1EDDi gian", APP ? !!PM.notif : S.perm, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => {
            if (APP) tcn("perm", "notif");
            else self.setState({ perm: true });
          })
        ] },
        am: { label: "\xC2m Thanh", icon: "M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12", desc: "T\u0103ng \xE2m qu\xE1 100% cho nh\u1EA1c, gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng, Hey Tom", rows: [
          sld("boostMus", "T\u0103ng \xE2m Nh\u1EA1c / Radio / Podcast", "100% = b\xECnh th\u01B0\u1EDDng \xB7 tr\xEAn 100% app \u0111\u1EA9y ti\u1EBFng l\u1EDBn h\u01A1n, c\xF3 b\u1ED9 ch\u1EB7n r\xE8 \xB7 130\u2013160% l\xE0 v\u1EEBa \xB7 m\u1ED7i \u0111\xE0i / k\xEAnh c\xF2n nh\u1EDB m\u1EE9c ri\xEAng (k\xE9o thanh \xE2m l\u01B0\u1EE3ng tr\xEAn thanh nh\u1EA1c qu\xE1 100%)", 100, 200, 100, "%"),
          sld("boostNav", "T\u0103ng \xE2m gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng", "G\u1ED3m c\u1EA3 c\u1EA3nh b\xE1o camera, kangaroo, gi\xF3, tr\u1EA1m x\u0103ng", 100, 200, 100, "%"),
          sld("boostAs", "T\u0103ng \xE2m Hey Tom", "Gi\u1ECDng tr\u1EE3 l\xFD tr\u1EA3 l\u1EDDi", 100, 200, 100, "%"),
          Object.assign(sta("\u21BA Tr\u1EDF v\u1EC1 m\u1EB7c \u0111\u1ECBnh", 'C\u1EA3 3 v\u1EC1 100% v\xE0 xo\xE1 m\u1EE9c ri\xEAng c\u1EE7a t\u1EEBng \u0111\xE0i, t\u1EEBng k\xEAnh \xB7 ho\u1EB7c b\u1EA5m \u0111\xFAp thanh \xE2m l\u01B0\u1EE3ng \xB7 ho\u1EB7c n\xF3i "Hey Tom, \xE2m l\u01B0\u1EE3ng m\u1EB7c \u0111\u1ECBnh"', "M\u1EB7c \u0110\u1ECBnh", () => {
            self.boostReset();
          }), { k: "boostReset" })
        ] },
        goi: { label: "Cu\u1ED9c G\u1ECDi & Tin Nh\u1EAFn", icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2", desc: "Ki\u1EC3u b\u0103ng g\u1ECDi, ri\xEAng t\u01B0, t\u1EF1 nh\u1EAFn l\u1EA1i", rows: [
          ch("callSty", "Ki\u1EC3u b\u0103ng cu\u1ED9c g\u1ECDi t\u1EDBi", "Tin nh\u1EAFn m\u1EDBi d\xF9ng c\xF9ng ki\u1EC3u", [["c1", "K\xEDnh trong su\u1ED1t"], ["c2", "G\u01B0\u01A1ng vi\u1EC1n chrome"], ["c3", "Kh\u1ED1i 3D n\u1ED5i One UI"], ["c4", "\u0110\u1EADm ch\u1ED1ng n\u1EAFng"], ["big", "N\xFAt L\u1EDBn"], ["oneui", "One UI 9"], ["tom", "Tom's Car"], ["island", "\u0110\u1EA3o Nh\u1ECF"], ["ios6", "iOS 6"]]),
          /* 0.9.30 (#341) */
          tg("privacy", "Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0", 'B\u0103ng g\u1ECDi ch\u1EC9 ghi "Cu\u1ED9c g\u1ECDi \u0111\u1EBFn", tin nh\u1EAFn ch\u1EC9 ghi "Tin nh\u1EAFn m\u1EDBi" \u2014 kh\xF4ng hi\u1EC7n t\xEAn'),
          tg("awayHide", "Ra kh\u1ECFi xe l\xE0 gi\u1EA5u h\u1EBFt", "Kh\xF4ng n\u1ED1i Bluetooth xe, kh\xF4ng c\u1EAFm DeX \u2192 kh\xF4ng hi\u1EC7n cu\u1ED9c g\u1ECDi, tin nh\u1EAFn"),
          tg("autoSms", "T\u1EEB ch\u1ED1i th\xEC t\u1EF1 nh\u1EAFn l\u1EA1i", '"M\xECnh \u0111ang l\xE1i xe, l\xE1t g\u1ECDi l\u1EA1i nha"'),
          stt("Tr\u1EA3 l\u1EDDi nhanh", "C\xE1c c\xE2u c\xF3 s\u1EB5n khi b\u1EA5m \u21A9 Tr\u1EA3 L\u1EDDi tr\xEAn b\u0103ng tin nh\u1EAFn", false, "", (C2.quickReplies || []).length + " c\xE2u", "S\u1EEDa", () => self.setState({ dlg: "qr", qrEdit: (C2.quickReplies || []).concat(["", "", "", ""]).slice(0, 4) })),
          ch("msgKeep", "T\u1EF1 xo\xE1 tin nh\u1EAFn \u0111\xE3 l\u01B0u (WhatsApp, Messenger\u2026)", "Tin b\u1EAFt t\u1EEB th\xF4ng b\xE1o", [[7, "7 ng\xE0y"], [30, "30 ng\xE0y"], [0, "Kh\xF4ng xo\xE1"]])
        ] },
        xe: { label: "Xe & OBD-II", icon: "M5 17h14M6 17V9l2-4h8l2 4v8M7 17v2M17 17v2M8 12h.01M16 12h.01", desc: "C\u1EE5c OBD-II, h\u1ED3 s\u01A1 xe, nh\u1EAFc b\u1EA3o d\u01B0\u1EE1ng", rows: [
          tg("obdOn", "\u{1F50C} D\xF9ng C\u1EE5c OBD", "T\u1EAFt th\xEC app kh\xF4ng \u0111\u1EE5ng t\u1EDBi Bluetooth c\u1EE7a c\u1EE5c OBD (\u0111\u1EE1 l\xE0m nh\u1EA1c tr\xEAn xe b\u1ECB kh\u1EF1ng). B\u1EADt khi \u0111\xE3 c\u1EAFm c\u1EE5c OBD."),
          stt("C\u1EE5c OBD-II", LV.obd ? "\u0110\xE3 n\u1ED1i \xB7 " + (LV.obd.protocol || "") : "Veepeak OBDCheck BLE (Bluetooth)", !!LV.obd, "\u0110\xE3 n\u1ED1i", "Ch\u01B0a n\u1ED1i", "Ch\u1ECDn C\u1EE5c OBD", () => tcn("settings")),
          info("H\u1ED3 s\u01A1 xe", "M\xE1y d\u1EA7u \xB7 c\u1ED5ng OBD 16 ch\xE2n", "Toyota HiAce 200 \xB7 04/2006"),
          info("\xC1p su\u1EA5t v\u1ECF (b\u01A1m ngu\u1ED9i)", "195R15C", "350 kPa tr\u01B0\u1EDBc / sau"),
          // 0.9.28 (#327): maintenance reminders — km from the OBD odometer when it is connected, otherwise GPS km counted by the app
          ...MT.rows,
          tg("tyre", "Nh\u1EAFc b\u01A1m v\u1ECF", 'M\u1ED7i 2 tu\u1EA7n \xB7 b\u1EA5m "V\u1EEBa B\u01A1m" \u1EDF tr\xEAn sau khi b\u01A1m'),
          tg("oil", "Nh\u1EAFc b\u1EA3o tr\xEC xe", "Thay nh\u1EDBt, l\u1ECDc d\u1EA7u diesel, rego, b\u1EA3o hi\u1EC3m \u2014 nh\u1EAFc khi \u0111\u1EADu xe, m\u1ED7i ng\xE0y 1 l\u1EA7n khi g\u1EA7n t\u1EDBi h\u1EA1n"),
          tg("kbLock", "Kho\xE1 b\xE0n ph\xEDm khi xe ch\u1EA1y", "T\u1EAFt = g\xF5 \u0111\u1ECBa ch\u1EC9 l\xFAc n\xE0o c\u0169ng \u0111\u01B0\u1EE3c (m\u1EB7c \u0111\u1ECBnh)")
        ] },
        ws: { label: "Workspace", icon: "M3 4h8v7H3zM13 4h8v4h-8zM13 10h8v10h-8zM3 13h8v7H3z", desc: "C\xE1ch m\u1EDF app tr\xEAn DeX v\xE0 \u0111i\u1EC7n tho\u1EA1i", rows: [
          tg("dexFull", "Ph\xF3ng to theo m\xE0n h\xECnh DeX", "Tr\u1EEB thanh t\xE1c v\u1EE5; 1 app th\xEC ph\xF3ng to h\u1EBFt"),
          tg("bubbleOn", "N\xFAt n\u1ED5i Tom\u2019s Car", "M\u1EDD 50% tr\xEAn app kh\xE1c \u2014 b\u1EA5m l\xE0 v\u1EC1 Tom\u2019s Car, k\xE9o \u0111\u1EC3 d\u1EDDi, b\u1EA5m gi\u1EEF \u0111\u1EC3 \u1EA9n"),
          tg("hideTask", "\u1EA8n thanh t\xE1c v\u1EE5 DeX", "Khi d\xF9ng Workspace (n\u1EBFu m\xE1y cho ph\xE9p)"),
          stt("DeX Labs: Bu\u1ED9c app thay \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc", "C\u1EA7n cho app kh\xF4ng ch\u1ECBu ph\xF3ng to", C2.forceRes, "\u0110\xE3 b\u1EADt", "Ch\u01B0a b\u1EADt", "H\u01B0\u1EDBng D\u1EABn", () => {
            self.setS("forceRes", true);
            self.toast('Tr\xEAn DeX: m\u1EDF C\xE0i \u0111\u1EB7t \u2192 Samsung DeX \u2192 DeX Labs \u2192 b\u1EADt "Bu\u1ED9c app thay \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc"');
          }),
          tg("reopen", "T\u1EF1 m\u1EDF l\u1EA1i app b\u1ECB t\u1EAFt/v\u0103ng", "")
        ] },
        khoa: { label: "Kh\xF3a D\u1ECBch V\u1EE5", icon: "M8 15a4 4 0 1 1 3.5-6H21v3h-2v3h-3v-3h-4.5A4 4 0 0 1 8 15z", desc: "HERE, VicTraffic, Servo Saver \u2014 m\u1ED7i kh\xF3a c\xF3 tr\u1EA1ng th\xE1i", rows: [
          Object.assign(
            stt("Kh\xF3a HERE \u2014 t\xECm \u0111\u01B0\u1EDDng c\xF3 k\u1EB9t xe", C2.hereKey ? "Kh\xF3a " + C2.hereKey.slice(0, 4) + "\u2026" + C2.hereKey.slice(-3) + " \xB7 h\xF4m nay " + (window.NAV ? window.NAV.hereToday() : 0) + "/300 l\u01B0\u1EE3t \xB7 l\u1ED7i hay h\u1EBFt l\u01B0\u1EE3t th\xEC t\u1EF1 d\xF9ng m\xE1y ch\u1EE7 mi\u1EC5n ph\xED" : "Ch\xE9p kh\xF3a API c\u1EE7a HERE r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a \xB7 ch\u01B0a c\xF3 th\xEC d\xF9ng m\xE1y ch\u1EE7 mi\u1EC5n ph\xED", !!C2.hereKey, "\u0110ang d\xF9ng HERE", "Ch\u01B0a c\xF3 kh\xF3a", "D\xE1n Kh\xF3a", () => {
              self.__clipFor = "here";
              tcn("clip", "");
            }),
            C2.hereKey ? { hasAct: true, actL: "Xo\xE1 Kh\xF3a", act: () => {
              self.setS("hereKey", "");
              self.toast("\u0110\xE3 xo\xE1 kh\xF3a HERE");
            } } : {}
          ),
          info("L\u01B0\u1EE3t HERE Traffic th\xE1ng n\xE0y", "Mi\u1EC5n ph\xED 5.000 l\u01B0\u1EE3t/th\xE1ng \u2014 app ch\u1EC9 h\u1ECFi khi \u0111ang ch\u1EA1y, 4 ph\xFAt/l\u1EA7n, t\u1EDBi 4.800 th\xEC t\u1EF1 ng\u01B0ng", (window.NAV && window.NAV.trafMonth ? window.NAV.trafMonth() : 0) + " / 5.000"),
          Object.assign(
            stt("Kh\xF3a VicTraffic (S\u1EDF Giao Th\xF4ng Victoria)", C2.vicKey ? "Kh\xF3a " + C2.vicKey.slice(0, 4) + "\u2026" + C2.vicKey.slice(-3) + " \xB7 " + (window.NAV && window.NAV.vicStatus ? window.NAV.vicStatus() : "") : "\u0110\u0103ng k\xFD mi\u1EC5n ph\xED \u1EDF opendata.transport.vic.gov.au (m\u1EE5c API tokens), ch\xE9p kh\xF3a r\u1ED3i b\u1EA5m D\xE1n Kh\xF3a", !!C2.vicKey && !(window.NAV && window.NAV.vicErr && window.NAV.vicErr()), "\u0110ang d\xF9ng", C2.vicKey ? "Kh\xF3a l\u1ED7i" : "Ch\u01B0a c\xF3 kh\xF3a", "D\xE1n Kh\xF3a", () => {
              self.__clipFor = "vic";
              tcn("clip", "");
            }),
            C2.vicKey ? { hasAct: true, actL: "Xo\xE1 Kh\xF3a", act: () => {
              self.setS("vicKey", "");
              self.toast("\u0110\xE3 xo\xE1 kh\xF3a VicTraffic");
            } } : {}
          ),
          Object.assign(stt("Kh\xF3a Servo Saver (gi\xE1 x\u0103ng Victoria)", C2.fuelKey ? "Kh\xF3a " + C2.fuelKey.slice(0, 4) + "\u2026" + C2.fuelKey.slice(-3) + " \xB7 " + (window.NAV && window.NAV.fuelStatus ? window.NAV.fuelStatus() : "") : "\u0110\u0103ng k\xFD \u1EDF Service Victoria \u2192 D\xE1n Kh\xF3a", !!C2.fuelKey, "\u0110ang d\xF9ng", "Ch\u01B0a c\xF3", "D\xE1n Kh\xF3a", () => {
            self.__clipFor = "fuel";
            tcn("clip", "");
          }), C2.fuelKey ? { hasAct: true, actL: "Xo\xE1", act: () => self.setS("fuelKey", "") } : {})
        ] },
        quyen: { label: "Quy\u1EC1n & K\u1EBFt N\u1ED1i", icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", desc: "\u2713 l\xE0 \u0111\xE3 c\u1EA5p, \u26A0 l\xE0 c\xF2n thi\u1EBFu \u2014 b\u1EA5m C\u1EA5p Quy\u1EC1n \u0111\u1EC3 m\u1EDF ch\u1ED7 c\u1EA5p", rows: [
          stt("V\u1ECB tr\xED (GPS)", "T\u1ED1c \u0111\u1ED9, t\xEAn \u0111\u01B0\u1EDDng, Road Trip", PM.loc !== false, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => tcn("perm", "loc")),
          stt("Bluetooth", "Pin tai nghe, OBD-II", PM.bt !== false, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => tcn("perm", "bt")),
          stt("\u0110\u1ECDc b\xE0i \u0111ang ph\xE1t / th\xF4ng b\xE1o", "Thanh nh\u1EA1c + tin WhatsApp, Messenger\u2026", APP ? !!PM.notif : S.perm, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => {
            if (APP) tcn("perm", "notif");
            else self.setState({ perm: true });
          }),
          stt("Nh\u1EADt k\xFD cu\u1ED9c g\u1ECDi + SMS + danh b\u1EA1", "Tab Li\xEAn L\u1EA1c", !!PM.calllog, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => tcn("perm", "calllog")),
          stt("Nghe / t\u1EEB ch\u1ED1i cu\u1ED9c g\u1ECDi, g\u1EEDi SMS", "Thanh g\u1ECDi m\u1ECFng, t\u1EF1 nh\u1EAFn l\u1EA1i", !!PM.phone, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => tcn("perm", "phone")),
          stt("Micro", "Tr\u1EE3 l\xFD gi\u1ECDng n\xF3i", !!PM.mic, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => tcn("perm", "mic")),
          stt("Gi\u1ECDng Ti\u1EBFng Vi\u1EC7t cho tr\u1EE3 l\xFD", "B\u1ED9 \u0111\u1ECDc Google, t\u1EA3i 1 l\u1EA7n, ch\u1EA1y offline", !!VS.vi, "\u0110\xE3 c\xF3", "Ch\u01B0a c\xF3", "T\u1EA3i Gi\u1ECDng Vi\u1EC7t", () => tcn("voice", "installvi")),
          stt("L\u1ECBch (Google Calendar)", "Nh\u1EAFc h\u1EB9n c\u1EA1nh \u0111\u1ED3ng h\u1ED3", !!PM.cal, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => tcn("perm", "cal")),
          stt("Hi\u1EC7n tr\xEAn app kh\xE1c", "D\u1EA3i Tom\u2019s Car tr\xEAn Waze (b\u1EA3n sau)", !!PM.overlay, "\u0110\xE3 c\u1EA5p", "Ch\u01B0a c\u1EA5p", "C\u1EA5p Quy\u1EC1n", () => tcn("perm", "overlay"))
        ] },
        gt: { label: "Gi\u1EDBi Thi\u1EC7u", icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5h.01", desc: "Th\xF4ng tin app", rows: [
          info("Phi\xEAn b\u1EA3n", "Tom\u2019s Technology Solutions", window.TC_VERSION || "0.9.5-beta"),
          info("M\xE1y \u0111ang ch\u1EA1y", "G\u1EEDi k\xE8m khi b\xE1o l\u1ED7i", LV.device || (APP ? "\u2014" : "Tr\xECnh duy\u1EC7t")),
          info("\u0110\u1ED9 ph\xE2n gi\u1EA3i m\xE0n h\xECnh", "App t\u1EF1 v\u1EBD n\xE9t theo m\xE0n h\xECnh (2K / 4K)", window.tcResLine ? window.tcResLine() : "\u2014"),
          /* 0.9.38 (#482) */
          // 0.9.25 (#276): Tự kiểm tra — does the phone repaint the app dark? (real screen colour of a white square), dark mode, WebView
          // 0.9.25 (#276) / 0.9.26 (#301): Tự kiểm tra — squares + the real light boxes on screen, measured on the actual screen
          (() => {
            const pr = window.__probe, dg = window.__diag || {}, dm = C2.dkMode || "auto", on = !!window.__dkF;
            const res = dm === "grey" ? "\u2713 M\u1ED9t ki\u1EC3u xanh x\xE1m \u2014 kh\xF4ng c\xF2n \xF4 tr\u1EAFng \u0111\u1EC3 m\xE1y l\xE0m \u0111en" : dm === "light" ? "\u25CF Tom ch\u1ECDn: kh\xF4ng \u0111\u1ED5i m\xE0u" : on ? "\u26A0 M\xE1y \xE9p m\xE0u t\u1ED1i \xB7 \u0111\xE3 \u0111\u1ED5i qua n\u1EC1n x\xE1m" : !pr ? APP ? "\u0110ang ki\u1EC3m\u2026" : "Ch\u1EC9 c\xF3 tr\xEAn m\xE1y th\u1EADt" : !pr.ok ? "Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c m\xE0n h\xECnh (" + (pr.why || "?") + ")" : "\u2713 M\xE0u \u0111\xFAng, kh\xF4ng b\u1ECB \xE9p t\u1ED1i";
            return {
              isStatus: true,
              label: "T\u1EF1 ki\u1EC3m tra m\xE0u",
              hint: (pr && pr.ok ? "\xD4 tr\u1EAFng nh\u1ECF " + pr.white.join(",") + " \xB7 \xF4 l\u1EDBn " + (pr.big || pr.white).join(",") + " \xB7 " + (pr.boxes || 0) + " \xF4 th\u1EADt, " + (pr.bad || 0) + " \xF4 b\u1ECB t\u1ED1i \xB7 " : "") + "Ch\u1EBF \u0111\u1ED9 t\u1ED1i c\u1EE7a m\xE1y: " + (dg.night == null ? "?" : dg.night ? "B\u1EADt" : "T\u1EAFt") + " \xB7 WebView " + (dg.webview || "?") + (dg.algoDark != null ? " \xB7 l\xE0m t\u1ED1i WebView: " + (dg.algoDark ? "cho ph\xE9p" : "t\u1EAFt") : ""),
              stL: res,
              stC: on || dm !== "auto" ? "#FFD08A" : pr && pr.ok ? "#7BD88F" : "#FFD08A",
              hasAct: !!APP,
              actL: "Ki\u1EC3m L\u1EA1i",
              act: () => {
                try {
                  localStorage.setItem("tc-dkf", "0");
                } catch (e) {
                }
                window.__darkForced = false;
                window.__dkWhy = "";
                self.setState({ dkf: Date.now() });
                setTimeout(() => {
                  if (window.tcSelfTest) window.tcSelfTest("again");
                }, 700);
                try {
                  window.TCNative && window.TCNative.call("diag", "");
                } catch (e) {
                }
                self.toast("\u0110ang ki\u1EC3m l\u1EA1i m\xE0u\u2026");
              }
            };
          })(),
          info("Kh\u1EA9u hi\u1EC7u", "", "Focus On One Thing And Do It Well"),
          info("Bi\u1EC3u t\u01B0\u1EE3ng d\u1ECBch v\u1EE5", "Theo AS 1742.6 (n\u1EC1n xanh, h\xECnh tr\u1EAFng)", "D\u1EF1a theo b\u1ED9 bi\u1EC3n c\u1EE7a QLD TMR \u2014 CC BY 4.0"),
          info("Logo h\xE3ng", "\u0110\xF3ng s\u1EB5n trong app l\xFAc build", "Trang web ch\xEDnh th\u1EE9c c\u1EE7a t\u1EEBng h\xE3ng"),
          info("Th\u1EDDi ti\u1EBFt", "", "Open-Meteo"),
          info("B\u1EA3n \u0111\u1ED3", "Vector \xA9 OpenFreeMap \xB7 ki\u1EC3u c\u0169 \xA9 Esri \xB7 \u0110\u1ECBa H\xECnh \xA9 OpenTopoMap \xB7 V\u1EC7 Tinh \xA9 Esri", "\xA9 OpenStreetMap contributors \xB7 MapLibre"),
          info("T\xECm \u0111\u01B0\u1EDDng", "HERE (khi c\xF3 kh\xF3a) \xB7 OSRM", "\xA9 HERE \xB7 OpenStreetMap"),
          info("\u1EA2nh tr\xE1i \u0111\u1EA5t (m\xE0n h\xECnh ch\u1EDD)", "Blue Marble (ng\xE0y) \xB7 Black Marble (\u0111\xE8n ban \u0111\xEAm) \xB7 l\u1EDBp m\xE2y", "\u1EA2nh c\u1EE7a NASA Earth Observatory"),
          /* 0.9.34 (#399) */
          info("B\u1EDD bi\u1EC3n (m\xE0n h\xECnh ch\u1EDD)", "B\u1EA3n \u0111\u1ED3 d\u1EF1 ph\xF2ng khi ch\u01B0a t\u1EA3i \u1EA3nh", "Natural Earth (c\xF4ng c\u1ED9ng)")
        ] }
      };
      const BASIC = ["lang", "chime", "idleOn", "dayNight", "layDefault", "mapStyle", "mapText", "uiScaleAuto", "uiScale", "bright", "spPanel", "spWarn", "mapApp", "fuelType", "viVoice", "navVoice", "musicApp", "callSty", "privacy", "dkMode", "dexFull"];
      const BASIC_G = ["chung", "khoa", "quyen", "gt"];
      const GALL = {};
      Object.keys(GRP).forEach((g) => {
        GALL[g] = { label: GRP[g].label, rows: GRP[g].rows };
      });
      if (false) Object.keys(GRP).forEach((g) => {
        GRP[g].rows = GRP[g].rows.filter((r) => r.k ? BASIC.indexOf(r.k) >= 0 : BASIC_G.indexOf(g) >= 0);
        if (!GRP[g].rows.length) delete GRP[g];
      });
      const advRow = ch("setAdv", "Hi\u1EC7n", C2.setAdv ? "\u0110ang hi\u1EC7n m\u1ECDi m\u1EE5c" : "Ch\u1EC9 nh\u1EEFng m\u1EE5c hay d\xF9ng \xB7 ch\u1ECDn N\xE2ng Cao \u0111\u1EC3 th\u1EA5y h\u1EBFt", [[false, "C\u01A1 B\u1EA3n"], [true, "N\xE2ng Cao"]]);
      advRow.opts.forEach((o, i) => {
        const on = !!C2.setAdv === (i === 1);
        o.on = on ? "true" : "false";
        o.bg = on ? ON.bg : OFF.bg;
        o.fg = on ? ON.fg : OFF.fg;
        o.pick = () => self.setS("setAdv", i === 1);
      });
      const warnOf = (g) => GRP[g].rows.some((r) => r.isStatus && r.stL.charAt(0) === "\u26A0");
      const GCOL = { chung: "#6B7C93", cho: "#5E5CE6", gd: "#9B59D0", toc: "#E5484D", map: "#2FA84F", dd: "#3E82F7", trip: "#14A098", tl: "#F28C28", nhac: "#E8508A", goi: "#34B35A", xe: "#D9622B", ws: "#2E9BD6", khoa: "#C9A227", quyen: "#1F3F7A", gt: "#8E8E93", wx: "#38B6E8" };
      const groups = Object.keys(GRP).map((k) => {
        const on = S.grp === k, w = warnOf(k);
        return { label: GRP[k].label, icon: GRP[k].icon, col: GCOL[k] || "#8E8E93", on: on ? "true" : "false", bg: on ? "rgba(251,176,64,0.16)" : "transparent", fg: on ? "#FFE2A8" : "#CFE6EE", ring: on ? "inset 0 0 0 1px #FBB040" : "none", mark: w ? "\u26A0" : "\u2713", markC: w ? "#FFD08A" : "#7BD88F", pick: () => self.setState({ grp: k, setQ: "" }) };
      });
      const sfold = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
      const sq = sfold((S.setQ || "").trim());
      const G = sq ? { label: 'T\xECm: "' + S.setQ.trim() + '"', desc: "", rows: [] } : Object.assign({}, GRP[S.grp] || GRP.chung, { rows: (GRP[S.grp] || GRP.chung).rows.slice() });
      if (sq) {
        Object.keys(GALL).forEach((k) => {
          const g = GALL[k], gm = sfold(g.label).indexOf(sq) >= 0;
          g.rows.forEach((r) => {
            const t = window.tcTr ? window.tcTr : (x) => x;
            if (gm || sfold(r.label + " " + (r.hint || "")).indexOf(sq) >= 0 || sfold(t(r.label) + " " + t(r.hint || "")).indexOf(sq) >= 0) G.rows.push(Object.assign({}, r, { hint: g.label + (r.hint ? " \xB7 " + r.hint : "") }));
          });
        });
        G.desc = G.rows.length ? G.rows.length + " k\u1EBFt qu\u1EA3" : "Kh\xF4ng th\u1EA5y \u2014 th\u1EED ch\u1EEF kh\xE1c";
      }
      const rows = G.rows.map((r) => Object.assign({ isToggle: false, isChoice: false, isSlider: false, min: 0, max: 100, valL: "", slide: () => {
      }, isStatus: false, isInfo: false, hint: "", opts: [], hasAct: false, on: "false", trackBg: "", knobX: 0, stateL: "", stateC: "", toggle: () => {
      }, stL: "", stC: "", actL: "", val: "" }, r, { act: r.act || (() => {
      }) }));
      const LT = LV.trip || null;
      const TRIP = S.tripId === "mel-adl" ? null : (S.trips || []).find((t) => t.id === S.tripId) || null;
      if (TRIP) {
        TOTAL = TRIP.km;
        PLACES = TRIP.places || {};
        BORDER = TRIP.border > 0 ? TRIP.border : -1;
        MINE_GO = {};
        MINE_BACK = {};
      } else {
        TOTAL = MA.total;
        PLACES = MA.places;
        BORDER = MA.border;
        MINE_GO = MA.mineGo;
        MINE_BACK = MA.mineBack;
      }
      const hasBorder = BORDER > 0, saFirst = TRIP ? TRIP.from.st === "SA" : false;
      const SP = !TRIP && APP && window.tcStartPt ? window.tcStartPt() : null;
      const FROM = TRIP ? TRIP.from.name : SP && SP.name ? SP.name : "Melbourne", TO = TRIP ? TRIP.to.name : "Adelaide", FROMS = TRIP ? TRIP.from.st : "VIC", TOS = TRIP ? TRIP.to.st : "SA";
      if (window.__tripId !== S.tripId) {
        window.__tripId = S.tripId;
        if (window.tcSetRoute) window.tcSetRoute(TRIP ? TRIP.pts : null, TRIP ? TRIP.km : 727);
        window.__tripRoutes = (S.trips || []).map((t) => ({ id: t.id, name: t.name, pts: t.pts }));
      }
      const leg = APP && LT && LT.dir && !S.legManual ? LT.dir : S.leg, isGo = leg === "go";
      const eastFirst = TRIP ? TRIP.from.lon > TRIP.to.lon : true;
      const flip = isGo ? eastFirst : !eastFirst;
      const ids = isGo ? S.goList : S.backList;
      const ALLP = Object.assign({}, PLACES, S.custom);
      const kmOf = (id) => isGo ? ALLP[id].km : TOTAL - ALLP[id].km;
      const list = ids.filter((id) => ALLP[id]).map((id) => Object.assign({ id }, ALLP[id], { km: kmOf(id) })).concat([{ id: "end", name: isGo ? TO : FROM, town: isGo ? TOS : FROMS, k: "end", km: TOTAL }]);
      const pos = APP && LT ? Math.max(0, Math.min(TOTAL, Math.round(isGo ? LT.km : TOTAL - LT.km))) : APP ? 0 : S.pos;
      const border = isGo ? BORDER : TOTAL - BORDER;
      const baseMin = APP && LT && LT.startMin != null ? LT.startMin : APP ? d.getHours() * 60 + d.getMinutes() : 8 * 60 + 5;
      const active = list.filter((x) => !S.skip[leg + x.id]);
      const timeAt = (km) => baseMin + km / 100 * 60 + active.filter((x) => x.km < km).reduce((a, x) => a + (x.stay || 0), 0);
      const inSA = (km) => hasBorder && (saFirst ? isGo ? km < border : km >= border : isGo ? km >= border : km < border);
      const fmt = (mins, sa) => {
        let m = Math.round(mins - (sa ? 30 : 0));
        m = (m % 1440 + 1440) % 1440;
        return p2(Math.floor(m / 60)) + ":" + p2(m % 60);
      };
      const nextIdx = list.findIndex((x) => x.km > pos && !S.skip[leg + x.id]);
      const mine = isGo ? MINE_GO : MINE_BACK;
      const move = (i, dir) => () => {
        const arr = (isGo ? S.goList : S.backList).slice();
        const j = i + dir;
        if (j < 0 || j >= arr.length) return;
        const t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
        self.save(isGo ? { goList: arr } : { backList: arr });
      };
      const openStop = (id) => () => {
        self.setState({ dlg: "stop", stopId: id });
        if (APP && !S.photos[id] && !S.commons[id] && ALLP[id] && (ALLP[id].k === "sight" || ALLP[id].k === "lake")) commonsPhoto(ALLP[id].name + " " + ALLP[id].town, (url) => self.setState({ commons: Object.assign({}, self.state.commons, { [id]: url }) }));
      };
      const kmLeft = (x) => x.km <= pos ? "\u2713" : "c\xF2n " + (x.km - pos) + " km";
      const stops = list.map((x, i) => {
        const done = x.km <= pos, next = i === nextIdx, sk2 = !!S.skip[leg + x.id], isEnd = x.id === "end";
        return {
          name: x.name,
          town: x.town,
          icon: ICX[x.k],
          icF: icF(x.k),
          icS: icS(x.k),
          sign: SIGN[x.k],
          photo: false,
          noPhoto: true,
          open: openStop(x.id),
          stay: isEnd ? "\u0110i\u1EC3m \u0111\u1EBFn" : "gh\xE9 " + x.stay + " ph",
          tag: isEnd ? "" : mine[x.id] ? isGo ? "ch\u1EB7ng \u0111i c\u1EE7a b\u1EA1n" : "ch\u1EB7ng v\u1EC1 c\u1EE7a b\u1EA1n" : "t\u1EEB ch\u1EB7ng \u0111i",
          tagC: mine[x.id] ? "#7BD88F" : "#8FC3D3",
          dist: sk2 ? "b\u1ECF qua chuy\u1EBFn n\xE0y" : done ? "\u2713 \u0111\xE3 gh\xE9" : x.km - pos + " km",
          distC: sk2 ? "#8FC3D3" : done ? "#7BD88F" : next ? "#FBB040" : "#E8F1F5",
          eta: sk2 ? "" : (done ? "" : "d\u1EF1 ki\u1EBFn ") + fmt(timeAt(x.km), inSA(x.km)) + (inSA(x.km) ? " gi\u1EDD SA" : ""),
          op: done || sk2 ? 0.55 : 1,
          strike: sk2 ? "line-through" : "none",
          bg: next ? "rgba(251,176,64,0.12)" : "rgba(13,44,64,0.55)",
          cls: next ? "nxt" : "",
          up: isEnd ? (() => {
          }) : move(i, -1),
          down: isEnd ? (() => {
          }) : move(i, 1),
          skip: isEnd ? (() => {
          }) : () => self.save({ skip: Object.assign({}, S.skip, { [leg + x.id]: !sk2 }) }),
          skipL: sk2 ? "\u21BA" : "\u2298",
          del: isEnd ? (() => {
          }) : () => self.setState({ dlg: "del", delId: x.id })
        };
      });
      const endMin = timeAt(TOTAL), nowMin = timeAt(pos);
      const left = Math.max(0, Math.round(endMin - nowMin));
      const driveMin = Math.round(pos / 100 * 60);
      const sinceRest = driveMin % (C2.rest * 60);
      const restLeft = C2.rest * 60 - sinceRest;
      const X = (km) => flip ? 770 - km / TOTAL * 740 : 30 + km / TOTAL * 740;
      const Y = (x) => 190 + 16 * Math.sin((x - 30) / 58) + 6 * Math.sin((x - 30) / 23);
      const pathTo = (xa, xb) => {
        if (xb === void 0) {
          xb = xa;
          xa = 30;
        }
        const lo = Math.min(xa, xb), hi = Math.max(xa, xb);
        let s = "";
        for (let x = lo; x <= hi; x += 6) s += (s ? " L" : "M") + x.toFixed(1) + " " + Y(x).toFixed(1);
        s += " L" + hi.toFixed(1) + " " + Y(hi).toFixed(1);
        return s;
      };
      const REG = TRIP ? [[0, 0.06, "Th\xE0nh ph\u1ED1 " + FROM], [0.06, 0.3, "Ngo\u1EA1i \xF4"], [0.3, 0.6, "\u0110\u01B0\u1EDDng tr\u01B0\u1EDDng"], [0.6, 0.92, "Mi\u1EC1n qu\xEA"], [0.92, 1, "T\u1EDBi " + TO]].map(([a, b, l]) => [a * TOTAL, b * TOTAL, l]) : [[0, 60, "Th\xE0nh ph\u1ED1 Melbourne"], [60, 230, "\u0110\u1ED3ng c\u1ECF Ballarat"], [230, 425, "\u0110\u1ED3ng l\xFAa m\xEC Wimmera"], [425, 610, "B\u1EE5i kh\xF4 v\xF9ng Keith"], [610, 727, "\u0110\u1ED3i Adelaide"]];
      const regs = REG.map(([a, b, label]) => {
        const s = isGo ? a : TOTAL - b, e = isGo ? b : TOTAL - a;
        let x0 = Math.min(X(s), X(e)), x1 = Math.max(X(s), X(e));
        if (x0 <= 31) x0 = 0;
        if (x1 >= 769) x1 = 800;
        return { x: x0, w: x1 - x0, label };
      });
      let cityD = "", hillD = "", wheatD = "", scrubD = "", ahillD = "";
      regs.forEach((r, i) => {
        const x0 = r.x, x1 = r.x + r.w;
        if (i === 0) for (let x = x0 + 4; x < x1 - 8; x += 13) {
          const h = 30 + rnd(x) * 55;
          cityD += "M" + x + " 160 V" + (160 - h).toFixed(0) + " H" + (x + 10) + " V160 Z ";
        }
        if (i === 1) {
          hillD += "M" + x0 + " 175 ";
          for (let x = x0; x <= x1; x += 20) hillD += "Q" + (x + 10) + " " + (140 + rnd(x) * 18).toFixed(0) + " " + (x + 20) + " 175 ";
          hillD += "L" + x1 + " 175 Z ";
        }
        if (i === 2) for (let x = x0 + 6; x < x1 - 4; x += 9) for (let y = 128; y < 170; y += 14) wheatD += "M" + x + " " + y + " l0 -8 ";
        if (i === 3) for (let x = x0 + 8; x < x1 - 6; x += 17) {
          const y = 150 + rnd(x + 3) * 18, rr = 4 + rnd(x + 9) * 4;
          scrubD += "M" + (x - rr) + " " + y.toFixed(0) + " a" + rr.toFixed(1) + " " + rr.toFixed(1) + " 0 1 0 " + (2 * rr).toFixed(1) + " 0 a" + rr.toFixed(1) + " " + rr.toFixed(1) + " 0 1 0 " + (-2 * rr).toFixed(1) + " 0 ";
        }
        if (i === 4) {
          ahillD += "M" + x0 + " 175 ";
          for (let x = x0; x <= x1; x += 26) ahillD += "Q" + (x + 13) + " " + (110 + rnd(x + 5) * 25).toFixed(0) + " " + (x + 26) + " 175 ";
          ahillD += "L" + x1 + " 175 Z ";
        }
      });
      const view = C2.rtView;
      const cum = [0];
      for (let i = 1; i < MAPLINE.length; i++) cum.push(cum[i - 1] + Math.hypot(MAPLINE[i][0] - MAPLINE[i - 1][0], MAPLINE[i][1] - MAPLINE[i - 1][1]));
      const LEN = cum[cum.length - 1];
      const ptAt = (frac) => {
        const t = frac * LEN;
        let i = 1;
        while (i < cum.length - 1 && cum[i] < t) i++;
        const a = MAPLINE[i - 1], b = MAPLINE[i], f = Math.min(1, Math.max(0, (t - cum[i - 1]) / (cum[i] - cum[i - 1] || 1)));
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      };
      const offX = (800 - 780 * (290 / 300)) / 2;
      const mx = (x) => offX + x * (290 / 300), my = (y) => y * (290 / 300);
      const vp = ptAt((isGo ? pos : TOTAL - pos) / TOTAL);
      const vanX = X(pos), vanY = Y(vanX) + 6;
      const followNow = S.zMode === "follow" || S.zMode === "free" && drive && S.now - S.panAt > 1e4 && !S.panning;
      const z = S.zMode === "all" ? 1 : S.z;
      const focusX = S.zMode === "all" ? 400 : followNow ? view === "road" ? vanX : mx(vp[0]) : S.fx;
      const focusY = view === "road" ? 175 : my(vp[1]);
      const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
      const tx = clamp(400 - focusX * z, 800 - 800 * z, 0), ty = clamp(150 - focusY * z, 290 - 290 * z, 0);
      const curFx = (400 - tx) / z;
      const zoomTo = (nz) => {
        if (nz <= 1.05) self.setState({ zMode: "all", z: 1 });
        else self.setState({ z: Math.min(4, nz), zMode: S.zMode === "all" ? "follow" : S.zMode, fx: curFx });
      };
      const step = z >= 2 ? 10 : 100;
      let tickD = "";
      const ticks = [];
      if (C2.kmPost && view === "road") for (let k = step; k < TOTAL; k += step) {
        const x = X(k), y = Y(x);
        tickD += "M" + x.toFixed(1) + " " + (y + 11).toFixed(1) + " l0 5 ";
        if (step === 100 || k % 50 === 0 || z >= 3) ticks.push({ x: x.toFixed(1), y: (y + 17).toFixed(1), label: k + "" });
      }
      const segs = [];
      if (C2.kmSeg && view === "road") {
        let prev = 0;
        active.forEach((x) => {
          const mid = (prev + x.km) / 2, sx = X(mid);
          segs.push({ x: sx.toFixed(1), y: (Y(sx) + 32).toFixed(1), label: x.km - prev + " km" });
          prev = x.km;
        });
      }
      const photos = false;
      const circ = (n) => n <= 20 ? String.fromCharCode(9311 + n) : n + ".";
      const raw = list.map((x, i) => ({ x, i, sx: X(x.km), isEnd: x.id === "end" }));
      const sgGroups = [];
      raw.slice().sort((a, b) => a.sx - b.sx).forEach((r) => {
        const g = sgGroups[sgGroups.length - 1];
        if (g && Math.abs(r.sx - g[g.length - 1].sx) * z < 26) g.push(r);
        else sgGroups.push([r]);
      });
      const lastEnd = [-1e9, -1e9, -1e9];
      const signs = sgGroups.map((g) => {
        const r = g.find((q2) => q2.i === nextIdx) || g.find((q2) => q2.isEnd) || g[0];
        const x = r.x, i = r.i, sx = r.sx, isEnd = r.isEnd;
        const many = g.length > 1;
        const nameOk = isEnd || i === nextIdx || z >= 1.8;
        const nm2 = isEnd ? x.name : (x.town || x.name).replace(/ (VIC|SA|NSW|QLD|ACT|WA|TAS|NT)$/, "").split(" (")[0];
        const label = many ? circ(g[0].i + 1) + "\u2013" + circ(g[g.length - 1].i + 1) + (nameOk ? " " + nm2 : "") : isEnd ? "\u{1F3C1} " + nm2 : circ(i + 1) + (nameOk ? " " + nm2 : "");
        const wpx = (label.length * 6.2 + 10) / z;
        let lv = 0;
        while (lv < 2 && sx - wpx / 2 < lastEnd[lv]) lv++;
        lastEnd[lv] = sx + wpx / 2;
        const gx = g.reduce((a, q2) => a + q2.sx, 0) / g.length;
        return {
          x: sx.toFixed(1),
          y: (Y(sx) - 14).toFixed(1),
          icon: ICX[x.k],
          icF: icF(x.k),
          icS: icS(x.k),
          bg: SIGN[x.k],
          short: label,
          op: x.km <= pos || S.skip[leg + x.id] ? 0.5 : 1,
          cls: i === nextIdx ? "nxt" : "",
          km: C2.kmUnder && !many ? kmLeft(x) : many ? g.length + " ch\u1ED7" : "",
          kmC: x.km <= pos ? "#7BD88F" : i === nextIdx ? "#FBB040" : "#E8F1F5",
          lead: 8 + lv * 30,
          photo: photos && !isEnd && !many,
          sign: !(photos && !isEnd && !many),
          aria: many ? g.length + " ch\u1EB7ng g\u1EA7n nhau \u2014 b\u1EA5m \u0111\u1EC3 ph\xF3ng to" : x.name + " \u2014 b\u1EA5m xem chi ti\u1EBFt, ch\u1EA1m 2 l\u1EA7n \u0111\u1EC3 ph\xF3ng t\u1EDBi",
          open: many ? () => self.setState({ zMode: "free", fx: gx, z: Math.min(4, z * 2.2), panAt: Date.now() }) : openStop(x.id),
          focus: () => {
            const dist = Math.abs(sx - vanX) + 80;
            self.setState({ zMode: "free", fx: (sx + vanX) / 2, z: Math.min(4, Math.max(1.6, 700 / dist)), panAt: Date.now() });
          }
        };
      });
      const etaMin = endMin - (inSA(TOTAL) ? 30 : 0);
      const etaH = Math.floor((etaMin % 1440 + 1440) % 1440 / 60);
      const day = etaH >= 6 && etaH < 19;
      const mapDots = list.map((x) => {
        const p = ptAt((isGo ? x.km : TOTAL - x.km) / TOTAL);
        return { x: mx(p[0]).toFixed(1), y: my(p[1]).toFixed(1), name: (x.id === "end" ? x.name : x.name.split(" (")[0]) + (C2.kmUnder ? " \xB7 " + kmLeft(x) : ""), c: x.km <= pos ? "#7BD88F" : SIGN[x.k] === "#6B3E26" ? "#C8875A" : "#5FD4F0" };
      }).concat([{ x: mx(isGo ? 603 : 177).toFixed(1), y: my(isGo ? 270 : 30).toFixed(1), name: isGo ? "Melbourne" : "Adelaide", c: "#7BD88F" }]);
      const rt = {
        title: isGo ? FROM + " \u2192 " + TO : TO + " \u2192 " + FROM,
        tripL: "\u{1F9ED} Chuy\u1EBFn \u25BE",
        autoDir: !S.legManual,
        autoDirBg: !S.legManual ? "rgba(123,216,143,0.18)" : "rgba(3,17,28,0.85)",
        autoDirC: !S.legManual ? "#7BD88F" : "#8FC3D3",
        toggleAutoDir: () => self.setState({ legManual: !S.legManual }),
        openTrips: () => self.setState({ tripDlg: true, ntMsg: "" }),
        legs: [["go", "Ch\u1EB7ng \u0110i"], ["back", "Ch\u1EB7ng V\u1EC1"]].map(([k, label]) => {
          const on = leg === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => self.setState({ leg: k, legManual: true }) };
        }),
        boxes: [["XU\u1EA4T PH\xC1T", fmt(baseMin, inSA(0)), hasBorder ? inSA(0) ? "gi\u1EDD SA" : "gi\u1EDD VIC" : "gi\u1EDD " + (isGo ? FROMS : TOS)], ["D\u1EF0 KI\u1EBEN T\u1EDAI N\u01A0I", fmt(endMin, inSA(TOTAL)), hasBorder ? inSA(TOTAL) ? "gi\u1EDD SA" : "gi\u1EDD VIC" : "gi\u1EDD " + (isGo ? TOS : FROMS)], ["C\xD2N L\u1EA0I", Math.floor(left / 60) + " gi\u1EDD " + p2(left % 60) + " ph", TOTAL - pos + " km"]].map(([l, v, s]) => ({ l, v, s })),
        views: [["road", "Con \u0110\u01B0\u1EDDng"], ["map", "B\u1EA3n \u0110\u1ED3"]].map(([k, label]) => {
          const on = view === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : "rgba(3,17,28,0.85)", fg: on ? ON.fg : "#CFE6EE", pick: () => self.setS("rtView", k) };
        }),
        road: view === "road",
        map: view === "map" && !APP,
        r0x: regs[0].x,
        r0w: regs[0].w,
        r1x: regs[1].x,
        r1w: regs[1].w,
        r2x: regs[2].x,
        r2w: regs[2].w,
        r3x: regs[3].x,
        r3w: regs[3].w,
        r4x: regs[4].x,
        r4w: regs[4].w,
        cityD: cityD || "M0 0",
        hillD: hillD || "M0 0",
        wheatD: wheatD || "M0 0",
        scrubD: scrubD || "M0 0",
        ahillD: ahillD || "M0 0",
        tickD: tickD || "M0 0",
        regions: regs.map((r) => ({ x: Math.max(0, r.x), w: r.w, label: r.label })),
        ticks,
        segs,
        roadD: pathTo(30, 770),
        doneD: pathTo(X(0), vanX + (flip ? -0.5 : 0.5)),
        bx: X(border),
        bxOn: hasBorder,
        bxOp: hasBorder ? 1 : 0,
        vanFlip: flip ? -1 : 1,
        borderL: inSA(TOTAL) ? "V\xF4 SA \xB7 \u221230 ph" : "V\xF4 VIC \xB7 +30 ph",
        signs,
        vanX,
        vanY,
        vanL: Math.round(pos / TOTAL * 100) + "% \xB7 " + pos + " km",
        sunX: flip ? X(TOTAL) - 10 : X(TOTAL) - 40,
        eta: fmt(endMin, inSA(TOTAL)),
        sunIcon: day ? "M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" : "M20 15A8 8 0 1 1 9 4a6.5 6.5 0 0 0 11 11z",
        sunC: day ? "#FBB040" : "#F3EBD2",
        mapLine: MAPLINE.map((p) => p[0] + "," + p[1]).join(" "),
        mapVanX: mx(vp[0]).toFixed(1),
        mapVanY: my(vp[1]).toFixed(1),
        mapDots,
        z,
        inv: (1 / z).toFixed(3),
        tx: tx.toFixed(1),
        ty: ty.toFixed(1),
        zL: "x" + (Math.round(z * 10) / 10).toString().replace(".", ","),
        cursor: z > 1 ? S.panning ? "grabbing" : "grab" : "default",
        followOn: followNow && z > 1 ? "true" : "false",
        followBg: followNow && z > 1 ? ON.bg : "rgba(3,17,28,0.85)",
        followFg: followNow && z > 1 ? ON.fg : "#CFE6EE",
        follow: () => self.setState({ zMode: "follow", z: Math.max(2, S.z) }),
        all: () => self.setState({ zMode: "all", z: 1 }),
        zoomIn: () => zoomTo(z * 1.5),
        zoomOut: () => zoomTo(z / 1.5),
        wheel: (e) => {
          zoomTo(e.deltaY < 0 ? z * 1.25 : z / 1.25);
        },
        panStart: (e) => {
          if (z <= 1 || e.target && e.target.closest && e.target.closest("button")) return;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch (x) {
          }
          self.setState({ panning: true, panX0: e.clientX, fx0: curFx, zMode: "free", fx: curFx });
        },
        panMove: (e) => {
          if (!S.panning) return;
          self.setState({ fx: S.fx0 - (e.clientX - S.panX0) / z });
        },
        panEnd: () => {
          if (S.panning) self.setState({ panning: false, panAt: Date.now() });
        },
        foot: view === "map" ? APP ? "B\u1EA3n \u0111\u1ED3 OpenStreetMap \xB7 k\xE9o \u0111\u1EC3 d\u1EDDi, hai ng\xF3n \u0111\u1EC3 ph\xF3ng to" : "H\xECnh m\u1EABu \u2014 b\u1EA3n th\u1EADt l\xE0 b\u1EA3n \u0111\u1ED3 OpenStreetMap" : z > 1 ? "K\xE9o \u0111\u1EC3 d\u1EDDi \xB7 xe ch\u1EA1y th\xEC 10 gi\xE2y sau t\u1EF1 v\u1EC1 Theo Xe" : "B\u1EA5m bi\u1EC3n ch\u1EB7ng xem chi ti\u1EBFt \xB7 ch\u1EA1m 2 l\u1EA7n \u0111\u1EC3 ph\xF3ng t\u1EDBi \xB7 cu\u1ED9n chu\u1ED9t / + \u2212 \u0111\u1EC3 ph\xF3ng to",
        count: list.length,
        stats: [["\u0110\xC3 \u0110I", pos + " km", "#7BD88F"], ["C\xD2N L\u1EA0I", TOTAL - pos + " km", "#E8F1F5"], ["\u0110\xC3 L\xC1I", Math.floor(driveMin / 60) + " gi\u1EDD " + p2(driveMin % 60) + " ph", "#E8F1F5"], ["NH\u1EAEC NGH\u1EC8 CH\xC2N", restLeft <= 20 ? "Ngh\u1EC9 ch\xE2n sau " + restLeft + " ph\xFAt n\u1EEFa" : "Ngh\u1EC9 sau " + String(C2.rest).replace(".", ",") + " gi\u1EDD l\xE1i li\xEAn t\u1EE5c", restLeft <= 20 ? "#FFD08A" : "#E8F1F5"]].map(([l, v, c]) => ({ l, v, c })),
        stops
      };
      const OD = LV.odo || { a: S.demoA != null ? S.demoA : 128.4, b: pos, leg: 0, legMin: 0 };
      const gk = window.__curGauge || C2.gaugeManual || "classic";
      const ost = gk === "rally" ? { f: "'Overpass Mono', monospace", c: "#FFD84A", bg: "#141005", sh: "none" } : gk === "neon" ? { f: "Overpass, sans-serif", c: "#5FF0FF", bg: "#031821", sh: "0 0 8px rgba(95,240,255,0.8)" } : gk === "bar" ? { f: "Overpass, sans-serif", c: "#FFFFFF", bg: "#0A2236", sh: "none" } : { f: "Overpass, sans-serif", c: "#F3EBD2", bg: "#0B1620", sh: "none" };
      const roll = (v, n) => {
        const t = (Math.max(0, v) * 10).toFixed(0).padStart(n + 1, "0").slice(-(n + 1));
        return t.split("").map((ch2, k) => ({ y: -+ch2 * 1.15, bl: k === n ? "2px solid rgba(255,255,255,0.35)" : "0", pl: k === n ? "3px" : "0", digs: "0123456789".split("").map((d0) => ({ d: d0 })) }));
      };
      const nxStop = nextIdx >= 0 ? list[nextIdx] : null, nxKm = nxStop ? nxStop.km - pos : null;
      if (nxStop && nxKm <= 5 && nxKm > 0 && self._ting !== leg + nxStop.id) {
        self._ting = leg + nxStop.id;
        try {
          const ac = new (window.AudioContext || window.webkitAudioContext)();
          const o = ac.createOscillator(), g2 = ac.createGain();
          o.frequency.value = 1320;
          o.connect(g2);
          g2.connect(ac.destination);
          g2.gain.setValueAtTime(0.25, ac.currentTime);
          g2.gain.exponentialRampToValueAtTime(1e-3, ac.currentTime + 0.9);
          o.start();
          o.stop(ac.currentTime + 0.9);
        } catch (e) {
        }
      }
      const pct = Math.round(pos / TOTAL * 100), RC = 2 * Math.PI * 30;
      window.__rtProg = APP && LT && pos > 60 && pos < TOTAL - 20 && LV.today && LV.today.km >= 100 ? { pct, left: Math.round(TOTAL - pos) } : null;
      const OBD = LV.obd || {};
      const legsAll = APP && window.tcLegs ? window.tcLegs().filter((l) => (l.trip || "mel-adl") === S.tripId) : [];
      const sumDir = (dr) => legsAll.filter((l) => l.dir === dr).reduce((a, l) => ({ km: a.km + l.km, mins: a.mins + l.mins }), { km: 0, mins: 0 });
      const gGo = sumDir("go"), gBack = sumDir("back");
      const od = {
        on: C2.odoOn !== false,
        f: ost.f,
        c: ost.c,
        bg: ost.bg,
        sh: ost.sh,
        a: roll(OD.a, 4),
        b: roll(OD.b, 4),
        resetA: () => {
          if (window.tcOdoReset) window.tcOdoReset("a");
          else self.setState({ demoA: 0 });
          self.toast("\u0110\xE3 \u0111\u1EB7t l\u1EA1i Trip A");
        },
        resetB: () => {
          if (window.tcOdoReset) window.tcOdoReset("b");
          self.toast("\u0110\xE3 \u0111\u1EB7t l\u1EA1i Trip B");
        },
        nx: nxStop ? (nxStop.id === "end" ? "\u{1F3C1} " : "") + (nxStop.town || nxStop.name).replace(/ (VIC|SA|NSW|QLD|ACT|WA|TAS|NT)$/, "").split(" (")[0] : "\u2014",
        nxKm: nxKm != null ? nxKm + " km" : "\u2014",
        nxC: nxKm != null && nxKm <= 5 ? "#FBB040" : "#E8F1F5",
        nxBg: nxKm != null && nxKm <= 5 ? "rgba(251,176,64,0.18)" : "transparent",
        pct: pct + "%",
        dash: (RC * pct / 100).toFixed(1) + " " + RC.toFixed(1),
        obd: OBD.odo != null ? "ODO " + Math.round(OBD.odo).toLocaleString("en-AU") + " km" : "",
        range: OBD.range != null ? "C\xF2n ch\u1EA1y ~" + Math.round(OBD.range) + " km" : "",
        obdOn: OBD.odo != null || OBD.range != null,
        legNow: OD.leg ? "Ch\u1EB7ng n\xE0y: " + Math.round(OD.leg * 10) / 10 + " km \xB7 " + OD.legMin + " ph" : "Ch\u1EB7ng n\xE0y: ch\u01B0a ch\u1EA1y",
        openLog: () => self.setState({ logOpen: true }),
        logOpen: !!S.logOpen,
        closeLog: () => self.setState({ logOpen: false }),
        logRows: legsAll.slice(-40).reverse().map((l) => ({ t: new Date(l.start).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }) + " " + new Date(l.start).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }), dir: l.dir === "go" ? "Ch\u1EB7ng \u0111i" : "Ch\u1EB7ng v\u1EC1", km: l.km + " km", est: l.est != null ? "\u01B0\u1EDBc t\xEDnh " + l.est + " km" : "", diff: l.est != null ? (l.km - l.est >= 0 ? "+" : "") + Math.round(l.km - l.est) + " km" : "", time: Math.floor(l.mins / 60) + "g" + p2(l.mins % 60), avg: l.avg + " km/g", place: l.place || "" })),
        logEmpty: !legsAll.length,
        totGo: "Ch\u1EB7ng \u0111i: " + Math.round(gGo.km) + " km \xB7 " + Math.floor(gGo.mins / 60) + "g" + p2(gGo.mins % 60),
        totBack: "Ch\u1EB7ng v\u1EC1: " + Math.round(gBack.km) + " km \xB7 " + Math.floor(gBack.mins / 60) + "g" + p2(gBack.mins % 60)
      };
      const switchTrip = (id) => {
        const cur = { goList: S.goList, backList: S.backList, skip: S.skip, custom: S.custom };
        let trips = (S.trips || []).slice(), mel = S.melStore;
        if (S.tripId === "mel-adl") mel = cur;
        else trips = trips.map((t) => t.id === S.tripId ? Object.assign({}, t, { lists: cur }) : t);
        const nt = id === "mel-adl" ? null : trips.find((t) => t.id === id);
        const L = id === "mel-adl" ? mel || { goList: DEF_GO.slice(), backList: DEF_BACK.slice(), skip: {}, custom: {} } : nt.lists || { goList: [], backList: [], skip: {}, custom: {} };
        self.save(Object.assign({ trips, melStore: mel, tripId: id, tripDlg: false, legManual: false, leg: "go" }, L));
      };
      const tripRows = [{ id: "mel-adl", name: "Melbourne \u21C4 Adelaide", km: 727, pinned: true, builtin: true }].concat((S.trips || []).slice().sort((a, b) => b.pinned - a.pinned || b.at - a.at)).map((t) => {
        const on = t.id === S.tripId;
        return {
          ring: on ? "inset 0 0 0 2px #FBB040" : "inset 0 0 0 1px rgba(255,255,255,0.1)",
          name: t.name,
          sub: t.km + " km" + (t.builtin ? " \xB7 c\xF3 s\u1EB5n" : " \xB7 " + Object.keys(t.places || {}).length + " ch\u1ED7 gh\xE9 g\u1EE3i \xFD") + (t.pinned && !t.builtin ? " \xB7 \u{1F4CC}" : ""),
          on: on ? "true" : "false",
          bg: on ? "rgba(251,176,64,0.16)" : "rgba(13,44,64,0.55)",
          curL: on ? "\u0110ang d\xF9ng" : "Ch\u1ECDn",
          curBg: on ? "#FBB040" : "#0D2C40",
          curFg: on ? "#2A1A00" : "#CFE6EE",
          edit: !t.builtin,
          pick: () => {
            if (!on) {
              switchTrip(t.id);
              self.toast("\u0110\xE3 \u0111\u1ED5i sang chuy\u1EBFn " + t.name);
            }
          },
          pin: () => self.save({ trips: S.trips.map((q2) => q2.id === t.id ? Object.assign({}, q2, { pinned: !q2.pinned }) : q2) }),
          copy: () => {
            const c = JSON.parse(JSON.stringify(t));
            c.id = "t" + Date.now().toString(36);
            c.name = t.name + " (b\u1EA3n sao)";
            c.at = Date.now();
            c.pinned = false;
            self.save({ trips: S.trips.concat([c]) });
          },
          rename: () => self.setState({ tripEdit: t.id, tripEditName: t.name }),
          del: () => {
            if (S.tripDel !== t.id) {
              self.setState({ tripDel: t.id });
              self.toast("B\u1EA5m Xo\xE1 l\u1EA7n n\u1EEFa \u0111\u1EC3 xo\xE1 chuy\u1EBFn " + t.name);
              return;
            }
            if (on) switchTrip("mel-adl");
            self.save({ trips: S.trips.filter((q2) => q2.id !== t.id), tripDel: null });
            window.tcLegsClear && window.tcLegsClear(t.id);
          },
          delL: S.tripDel === t.id ? "Xo\xE1 th\u1EADt?" : "Xo\xE1"
        };
      });
      const tp = {
        open: S.tripDlg,
        close: () => self.setState({ tripDlg: false, tripEdit: null, tripDel: null }),
        rows: tripRows,
        newTrip: () => self.setState({ tripDlg: false, scr: "rt", ntOpen: true, ntMsg: "", pnlMin: Object.assign({}, S.pnlMin || {}, { rt: false }) }),
        from: S.ntFrom,
        to: S.ntTo,
        msg: S.ntMsg,
        busy: S.ntBusy,
        lock: kbLk,
        lockL: drive ? "Xe \u0111ang ch\u1EA1y \u2014 \u0111\u1EADu xe r\u1ED3i m\u1EDBi t\u1EA1o chuy\u1EBFn m\u1EDBi" : 'G\xF5 n\u01A1i \u0111i v\xE0 n\u01A1i t\u1EDBi (vd "Melbourne" \u2192 "Sydney"). App t\u1EF1 t\xECm \u0111\u01B0\u1EDDng, g\u1EE3i \xFD ch\u1ED7 gh\xE9; ch\u1EB7ng v\u1EC1 = ch\u1EB7ng \u0111i \u0111\u1EA3o ng\u01B0\u1EE3c.',
        setFrom: (e) => self.setState({ ntFrom: e.target.value }),
        setTo: (e) => self.setState({ ntTo: e.target.value }),
        fromPh: "\u{1F4CD} V\u1ECB tr\xED c\u1EE7a Tom" + (LV.place && LV.place.suburb ? " (" + LV.place.suburb + ")" : ""),
        create: () => {
          if (drive || S.ntBusy) return;
          const sp0 = window.tcStartPt ? window.tcStartPt() : null;
          const f = (S.ntFrom || "").trim() || (sp0 ? sp0 : LV.place && LV.place.suburb || "Melbourne"), t2 = (S.ntTo || "").trim();
          if (!t2) {
            self.setState({ ntMsg: "G\xF5 n\u01A1i t\u1EDBi tr\u01B0\u1EDBc nha" });
            return;
          }
          if (!APP || !window.tcPlanTrip) {
            self.setState({ ntMsg: "B\u1EA3n m\u1EABu: t\u1EA1o chuy\u1EBFn c\u1EA7n app th\u1EADt (c\xF3 m\u1EA1ng)" });
            return;
          }
          self.setState({ ntBusy: true });
          window.tcPlanTrip(f, t2).then((trip) => {
            const trips = (self.state.trips || []).concat([trip]);
            self.save({ trips, ntBusy: false, ntFrom: "", ntTo: "" });
            setTimeout(() => {
              self.switchTripExt && self.switchTripExt(trip.id);
            }, 60);
            self.toast("\u0110\xE3 t\u1EA1o chuy\u1EBFn " + trip.name + " \xB7 " + trip.km + " km");
          }).catch(() => self.setState({ ntBusy: false }));
        },
        editing: !!S.tripEdit,
        editName: S.tripEditName || "",
        setEditName: (e) => self.setState({ tripEditName: e.target.value }),
        saveName: () => {
          const n = (S.tripEditName || "").trim();
          if (n) self.save({ trips: S.trips.map((q2) => q2.id === S.tripEdit ? Object.assign({}, q2, { name: n }) : q2), tripEdit: null });
          else self.setState({ tripEdit: null });
        }
      };
      self.switchTripExt = switchTrip;
      const curIds = isGo ? S.goList : S.backList;
      const saved = Object.keys(ALLP).map((id) => {
        const has = curIds.indexOf(id) >= 0;
        const p = ALLP[id];
        return { name: p.name, town: p.town, km: kmOf(id), icon: ICX[p.k], icF: icF(p.k), icS: icS(p.k), sign: SIGN[p.k], has, op: has ? 0.5 : 1, st: has ? "\u2713 \u0111\xE3 c\xF3" : "+ Th\xEAm", stC: has ? "#7BD88F" : "#FFD08A", add: () => {
          if (has) return;
          const arr = curIds.concat([id]).sort((a, b) => kmOf(a) - kmOf(b));
          self.save(isGo ? { goList: arr } : { backList: arr });
        } };
      }).sort((a, b) => a.km - b.km);
      const sdP = S.stopId === "end" ? { name: isGo ? TO : FROM, town: isGo ? TOS : FROMS, k: "end", km: TOTAL } : S.stopId && ALLP[S.stopId] ? Object.assign({}, ALLP[S.stopId], { km: kmOf(S.stopId) }) : null;
      const sdImg = S.stopId ? S.photos[S.stopId] || S.commons[S.stopId] || "" : "";
      const sd = sdP ? { hasPhoto: !!sdImg, noPhoto: !sdImg, photo: sdImg, onPhoto: (e) => readPhoto(e.target, (url) => self.save({ photos: Object.assign({}, S.photos, { [S.stopId]: url }) })), nav: () => tcn("nav", sdP.addr || ADDR[sdP.name] || sdP.name), name: sdP.name, town: sdP.town, sign: SIGN[sdP.k], icon: ICX[sdP.k], icF: icF(sdP.k), icS: icS(sdP.k), info: (sdP.stay ? "gh\xE9 " + sdP.stay + " ph \xB7 " : "") + "d\u1EF1 ki\u1EBFn " + fmt(timeAt(sdP.km), inSA(sdP.km)) + " \xB7 " + (sdP.km <= pos ? "\u0111\xE3 qua" : "c\xF2n " + (sdP.km - pos) + " km"), photoNote: "Ch\u01B0a c\xF3 h\xECnh. H\xECnh b\u1EA1n ch\u1EE5p khi gh\xE9 s\u1EBD hi\u1EC7n \u1EDF \u0111\xE2y" + (PHOTO_SRC[S.stopId] ? " \u2014 \u0111i\u1EC3m tham quan n\xE0y l\u1EA5y \u0111\u01B0\u1EE3c h\xECnh t\u1EEB Wikimedia Commons" : "") } : { name: "", town: "", sign: "", icon: "", info: "", photoNote: "", hasPhoto: false, noPhoto: true, photo: "", onPhoto: () => {
      }, nav: () => {
      } };
      const W = 1280 - 22;
      const carFrac = S.split;
      const mapW = Math.round(W * (1 - carFrac));
      const SN = [[0.06, "D\u1EA3i m\u1ECFng"], [1 / 3, "1/3"], [0.5, "1/2"], [2 / 3, "2/3"]];
      const sp = {
        dir: C2.mapSide === "left" ? "row" : "row-reverse",
        mapW,
        mapName: C2.mapApp === "waze" ? "Waze" : C2.mapApp === "gmaps" ? "Google Maps" : "HERE",
        barBg: S.dragging ? "rgba(251,176,64,0.25)" : "#0A1E2C",
        pctL: "Tom's Car " + Math.round(carFrac * 100) + "%",
        narrow: carFrac < 0.15,
        wide: carFrac >= 0.15,
        snaps: SN.map(([v, label]) => {
          const on = Math.abs(carFrac - v) < 0.01;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
            self.setState({ lastSplit: S.split, split: v });
            if (APP) tcn("split", JSON.stringify({ frac: v, side: C2.mapSide, map: C2.mapApp }));
          } };
        })
      };
      const snapTo = (f) => SN.reduce((b, [v]) => Math.abs(v - f) < Math.abs(b - f) ? v : b, 0.5);
      const CATS = [["fuel", "Tr\u1EA1m X\u0103ng", "fuel", false], ["mcd", "McDonald's", "food", true], ["hj", "Hungry Jack's", "food", true], ["kfc", "KFC", "food", true], ["cafe", "Caf\xE9", "cafe", false], ["wc", "Nh\xE0 V\u1EC7 Sinh", "wc", false], ["rest", "Ngh\u1EC9 Ch\xE2n", "rest", false], ["shop", "Si\xEAu Th\u1ECB", "shop", false]];
      const cats = CATS.map(([k, label, ic, logo]) => {
        const on = S.cat === k;
        const lu = logo && window.tcLogo ? window.tcLogo(label) : "";
        return { label, icon: ASI[ic], logoImg: !!lu, logoUrl: lu, sign: !lu, on: on ? "true" : "false", bg: "#1F5FAE", ring: on ? "0 0 0 3px #FBB040" : "none", pick: () => {
          self.setState({ cat: k });
          if (APP && window.tcFindPlaces) window.tcFindPlaces(k);
        } };
      });
      const RES = {
        fuel: [["Ampol", "Western Hwy, Horsham VIC", 12, true, "b\xEAn tr\xE1i", "Diesel \u2014", "[logo Ampol]"], ["BP", "Horsham VIC", 14, true, "b\xEAn ph\u1EA3i", "Diesel \u2014", "[logo BP]"], ["Shell", "Dimboola VIC", 45, true, "b\xEAn tr\xE1i", "Diesel \u2014", "[logo Shell]"]],
        mcd: [["McDonald's Horsham", "32-36 Dimboola Rd, Horsham VIC", 13, true, "b\xEAn ph\u1EA3i", "", "[logo McDonald's]"]],
        hj: [["Hungry Jack's", "Horsham VIC", 14, true, "b\xEAn tr\xE1i", "", "[logo Hungry Jack's]"]],
        kfc: [["KFC", "Horsham VIC", 14, false, "b\xEAn tr\xE1i", "", "[logo KFC]"]],
        cafe: [["Caf\xE9", "Horsham VIC", 12, true, "b\xEAn ph\u1EA3i", "", "bi\u1EC3n caf\xE9"], ["Caf\xE9", "Dimboola VIC", 45, false, "b\xEAn tr\xE1i", "", "bi\u1EC3n caf\xE9"]],
        wc: [["Nh\xE0 v\u1EC7 sinh c\xF4ng c\u1ED9ng", "Horsham VIC", 12, true, "b\xEAn tr\xE1i", "", "bi\u1EC3n WC"]],
        rest: [["Ch\u1ED7 ngh\u1EC9 ch\xE2n (Rest Area)", "Western Hwy", 28, true, "b\xEAn tr\xE1i", "", "bi\u1EC3n ngh\u1EC9"]],
        shop: [["Si\xEAu th\u1ECB", "Horsham VIC", 13, true, "b\xEAn ph\u1EA3i", "", "[logo h\xE3ng]"]]
      };
      const catTitle = /^q:/.test(S.cat) ? ("\u201C" + S.cat.slice(2) + "\u201D").toUpperCase() : (CATS.find((c) => c[0] === S.cat) || CATS[0])[1].toUpperCase();
      const addPlaceStop = (p) => {
        const km = window.tcRouteKm ? window.tcRouteKm(p.lat, p.lon, 150) : null;
        if (km == null) {
          self.toast("Ch\u1ED7 n\xE0y c\xE1ch tuy\u1EBFn \u0111\u01B0\u1EDDng qu\xE1 xa (h\u01A1n 150 km)");
          return;
        }
        const id = "c" + Date.now();
        const cu = Object.assign({}, S.custom, { [id]: { name: p.name, town: p.addr || "", k: p.k || "food", km: Math.round(km), stay: 20, lat: p.lat, lon: p.lon, addr: p.name + " " + (p.addr || "") } });
        const arr = (isGo ? S.goList : S.backList).concat([id]).sort((a, b) => (isGo ? cu[a].km : TOTAL - cu[a].km) - (isGo ? cu[b].km : TOTAL - cu[b].km));
        self.save(Object.assign({ custom: cu }, isGo ? { goList: arr } : { backList: arr }));
        self.toast("\u0110\xE3 th\xEAm v\xE0o ch\u1EB7ng gh\xE9: " + p.name);
      };
      const LIVEP = APP ? S.places[S.cat] || null : null;
      const results = APP ? LIVEP ? LIVEP.map((p) => ({ name: p.name, addr: p.addr || "", sign: ASI[p.k] || ASI.food, logoBd: p.logo ? "0" : "2px solid #FFFFFF", logoUrl: p.logo || "", logoImg: !!p.logo, logoTxt: !p.logo, logoBg: p.logo ? "#FFFFFF" : "#1F5FAE", km: p.km + " km", eta: fmt(d.getHours() * 60 + d.getMinutes() + p.km * 0.75, false), open: p.open === true ? "\u0110ang m\u1EDF c\u1EEDa" : p.open === false ? "\u0110\xE3 \u0111\xF3ng c\u1EEDa" : "Gi\u1EDD m\u1EDF: ch\u01B0a r\xF5", openC: p.open === true ? "#7BD88F" : p.open === false ? "#FF9A9E" : "#8FC3D3", side: p.side || "", price: "", nav: () => tcn("nav", p.lat + "," + p.lon), addStop: () => addPlaceStop(p), save: () => {
        self.save({ savedPl: S.savedPl.concat([p]) });
        self.toast("\u0110\xE3 l\u01B0u: " + p.name);
      } })) : [] : (RES[S.cat] || []).map(([name, addr, km, open, side, price, logo]) => ({ name, addr, sign: ASI[(CATS.find((c) => c[0] === S.cat) || CATS[0])[2]], logoBd: "2px solid #FFFFFF", logoUrl: "", logoImg: false, logoTxt: true, logoBg: "#1F5FAE", km: km + " km", eta: fmt(d.getHours() * 60 + d.getMinutes() + km * 0.6, false), open: open ? "\u0110ang m\u1EDF c\u1EEDa" : "\u0110\xE3 \u0111\xF3ng c\u1EEDa", openC: open ? "#7BD88F" : "#FF9A9E", side, price: price ? price + " (n\u1EBFu c\xF3 d\u1EEF li\u1EC7u)" : "", nav: () => {
      }, addStop: () => {
      }, save: () => {
      } }));
      const searchNote = APP ? (S.placesMsg || (S.placesBusy ? "\u0110ang t\xECm\u2026" : "B\u1EA5m m\u1ED9t n\xFAt \u0111\u1EC3 t\xECm")).toUpperCase() : "PH\xCDA TR\u01AF\u1EDAC TR\xCAN \u0110\u01AF\u1EDCNG \u0110ANG CH\u1EA0Y";
      const searchRetry = APP && !S.placesBusy && (S.placesFail || LIVEP && !LIVEP.length), doRetry = () => window.tcFindPlaces && window.tcFindPlaces(S.cat);
      if (APP && S.scr === "search" && !self._autoS) {
        self._autoS = true;
        setTimeout(() => window.tcFindPlaces && window.tcFindPlaces(self.state.cat), 60);
      }
      if (S.scr !== "search") self._autoS = false;
      const fuelP = APP ? S.places.fuel || null : null;
      const fuelNote = APP ? fuelP && fuelP.length ? "Tr\u1EA1m x\u0103ng g\u1EA7n nh\u1EA5t c\xE1ch " + fuelP[0].km + " km (" + fuelP[0].name + ")" : 'B\u1EA5m "Tr\u1EA1m X\u0103ng" \u0111\u1EC3 t\xECm tr\u1EA1m g\u1EA7n nh\u1EA5t' : "V\xED d\u1EE5 nh\u1EAFc tr\xEAn Road Trip: Tr\u1EA1m x\u0103ng k\u1EBF ti\u1EBFp c\xE1ch 45 km, sau \u0111\xF3 120 km kh\xF4ng c\xF3 tr\u1EA1m";
      const dx = {
        modes: [["before", "Tr\u01B0\u1EDBc (0.9.0)"], ["after", "Sau khi s\u1EEDa"]].map(([k, label]) => {
          const on = S.dexMode === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => self.setState({ dexMode: k }) };
        }),
        before: S.dexMode === "before",
        after: S.dexMode === "after",
        two: S.dexTwo,
        f1: S.dexTwo ? 1.8 : 1,
        appsL: S.dexTwo ? "Th\u1EED 1 app (ph\xF3ng to h\u1EBFt)" : "Th\u1EED 2 app",
        taskL: S.dexTask ? "\u1EA8n thanh t\xE1c v\u1EE5 DeX" : "Hi\u1EC7n thanh t\xE1c v\u1EE5 DeX",
        showTask: S.dexTask,
        taskH: S.dexTask ? 40 : 0
      };
      const WG = [["often", "Hay D\xF9ng"], ["all", "T\u1EA5t C\u1EA3"], ["map", "B\u1EA3n \u0110\u1ED3"], ["music", "Nh\u1EA1c & Radio"], ["video", "Video"], ["call", "G\u1ECDi & Nh\u1EAFn"], ["tt", "Tom's Tech"], ["other", "Kh\xE1c"], ["widget", "Widget"]];
      const q = (S.wsQ || "").trim().toLowerCase();
      const SRCAPPS = APP && S.apps ? S.apps.filter((a) => a.pkg !== "com.tomstechsolutions.jukebox").map((a) => [a.pkg, a.name, a.cat || "other", "#0D2C40", "", a.icon]).concat(APPS.filter((a) => a[2] === "widget")) : APPS;
      const appList = SRCAPPS.filter((a) => q ? a[1].toLowerCase().indexOf(q) >= 0 : S.wsGrp === "all" ? a[2] !== "widget" : S.wsGrp === "often" ? APP ? S.apps ? (S.apps.find((x) => x.pkg === a[0]) || {}).often : false : OFTEN.indexOf(a[0]) >= 0 : S.wsGrp === "tt" ? a[1].indexOf("Tom's") === 0 : a[2] === S.wsGrp);
      const nameOf = (id) => (SRCAPPS.find((a) => a[0] === id) || APPS.find((a) => a[0] === id) || [id, id])[1];
      const wsEq = (n) => n === 3 ? [33, 34, 33] : n === 2 ? [50, 50] : [100];
      const wsP = S.wsPct && S.wsPct.length === S.wsSel.length ? S.wsPct : wsEq(S.wsSel.length);
      const ws = {
        q: S.wsQ,
        setQ: (e) => self.setState({ wsQ: e.target.value }),
        groups: WG.map(([k, label]) => {
          const on = !q && S.wsGrp === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => self.setState({ wsGrp: k, wsQ: "" }) };
        }),
        apps: appList.map((a) => {
          const idx = S.wsSel.indexOf(a[0]);
          return { name: a[1], letter: a[5] ? "" : a[4], icon: a[5] || "", hasIcon: !!a[5], tile: a[5] ? "url(" + a[5] + ") center/cover no-repeat" : a[3], radius: a[2] === "widget" ? "8px" : "12px", sel: idx >= 0, n: idx + 1, on: idx >= 0 ? "true" : "false", bg: idx >= 0 ? "rgba(251,176,64,0.16)" : "#0D2C40", ring: idx >= 0 ? "inset 0 0 0 2px #FBB040" : "none", pick: () => {
            const sel = S.wsSel.slice();
            if (idx >= 0) sel.splice(idx, 1);
            else if (sel.length < 3) sel.push(a[0]);
            else {
              self.toast("T\u1ED1i \u0111a 3 \xF4 \u2014 b\u1EA5m b\u1ECF m\u1ED9t app tr\u01B0\u1EDBc");
              return;
            }
            self.setState({ wsSel: sel });
          } };
        }),
        thumb: S.wsSel.length ? S.wsSel.map((id, i) => ({ n: i + 1, name: nameOf(id), flex: wsP[i], pctL: wsP[i] + "%", div: i > 0, drag: (e) => {
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch (x) {
          }
          self.setState({ wsDrag: i });
        }, bg: ["#1B3A52", "#2A2440", "#203A2A"][i] })) : [{ n: "\u2013", name: "Ch\u01B0a ch\u1ECDn app", flex: 100, pctL: "", div: false, drag: () => {
        }, bg: "#0D2C40" }],
        move: (e) => {
          const k = S.wsDrag;
          if (k == null || k < 1) return;
          const r = e.currentTarget.getBoundingClientRect();
          const f = (e.clientX - r.left) / r.width * 100;
          const P = wsP.slice();
          const lo = P.slice(0, k - 1).reduce((a, b2) => a + b2, 0), hi = lo + P[k - 1] + P[k];
          const b = Math.max(lo + 20, Math.min(hi - 20, Math.round(f / 5) * 5));
          P[k - 1] = b - lo;
          P[k] = hi - b;
          self.setState({ wsPct: P });
        },
        up: () => {
          if (S.wsDrag != null) self.setState({ wsDrag: null });
        },
        presets: (S.wsSel.length === 2 ? [["Chia \u0110\u1EC1u", [50, 50]], ["2 : 1", [65, 35]], ["1 : 2", [35, 65]]] : S.wsSel.length === 3 ? [["Chia \u0110\u1EC1u", [33, 34, 33]], ["Gi\u1EEFa L\u1EDBn", [25, 50, 25]], ["Tr\xE1i L\u1EDBn", [50, 25, 25]], ["Ph\u1EA3i L\u1EDBn", [25, 25, 50]]] : []).map(([l, v]) => {
          const on = v.join() === wsP.join();
          return { label: l, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => self.setState({ wsPct: v }) };
        }),
        hasPresets: S.wsSel.length > 1,
        hint: S.wsSel.length + "/3 \xF4 \u0111\xE3 ch\u1ECDn" + (S.wsSel.length === 3 ? " \u2014 \u0111\u1EE7 r\u1ED3i" : ""),
        hintC: S.wsSel.length === 3 ? "#FFD08A" : "#8FC3D3"
      };
      const WCOL = ["#1B3A52", "#2A2440", "#203A2A"];
      const wsPcts = (w) => w.pcts && w.pcts.length === w.apps.length ? w.pcts : wsEq(w.apps.length);
      const wsCards = S.wsList.map((w, i) => ({
        name: w.name,
        rt: !!w.rt,
        boxes: w.apps.map((id, k) => ({ name: nameOf(id), flex: wsPcts(w)[k], bg: WCOL[k] })),
        edit: () => {
          self.setState({ createOpen: true, wsEdit: i, wsSel: w.apps.slice(), wsPct: wsPcts(w).slice(), wsName: w.name, rtCheck: !!w.rt });
          if (APP && !S.apps) tcn("apps");
        },
        open: () => {
          const pcts = wsPcts(w);
          const apps = w.apps.filter((a) => a.indexOf("w-") !== 0).map((a, k) => [a, pcts[k]]);
          tcn("launch", JSON.stringify(apps));
          self.setS("wsLastLaunch", { apps, rt: !!w.rt, name: w.name });
          if (w.rt) self.setState({ scr: "rt" });
        },
        del: () => self.save({ wsList: S.wsList.filter((_, k) => k !== i) })
      }));
      const callSec = CALL && CALL.state === "talk" ? Math.floor((S.now - (CALL.since || S.now)) / 1e3) : 0;
      const inCar = !APP || !C2.awayHide || !!LV.bt || !!LV.dex;
      const pvCall = !!(S.pv && S.pv.k === "callSty");
      const ringNow = !!CALL && CALL.state === "ring" && inCar || pvCall, csty = C2.callSty || "big";
      const cnm = priv ? "Cu\u1ED9c g\u1ECDi \u0111\u1EBFn" : pvCall ? "Nguy\u1EC5n V\u0103n A (m\u1EABu)" : APP ? CALL && (CALL.name || CALL.number) || "S\u1ED1 l\u1EA1" : "Anh Minh (m\u1EABu)";
      const cb = {
        ringA: ringNow && csty === "big",
        ringB: ringNow && csty === "oneui",
        ringC: ringNow && csty === "tom",
        ringD: ringNow && csty === "island",
        ringE: ringNow && csty === "ios6",
        ringG: ringNow && /^c[1-4]$/.test(csty),
        gk: csty,
        /* 0.9.30 (#341) */
        talkOn: !!CALL && CALL.state === "talk" && inCar,
        subS: priv ? "\u0111ang g\u1ECDi t\u1EDBi" : "cu\u1ED9c g\u1ECDi \u0111\u1EBFn" + (APP && CALL && CALL.name && CALL.number ? " \xB7 " + CALL.number : ""),
        ini: priv ? "?" : cnm.split(" ").filter(Boolean).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join("") || "?",
        slDown: (e) => {
          self.__slX = e.clientX;
        },
        slUp: (e) => {
          if (self.__slX != null && e.clientX - self.__slX > 80) {
            if (APP) tcn("call", "answer");
            else self.setState({ call: "talk", callAt: Date.now() });
          }
          self.__slX = null;
        },
        on: !!CALL,
        ring: !!CALL && CALL.state === "ring",
        talk: !!CALL && CALL.state === "talk",
        name: cnm,
        group: APP ? CALL && CALL.group || "S\u1ED1 L\u1EA1" : "Kh\xE1ch H\xE0ng",
        state: CALL && CALL.state === "ring" ? "\u0111ang g\u1ECDi t\u1EDBi \xB7 chu\xF4ng nh\xF3m Kh\xE1ch H\xE0ng" : p2(Math.floor(callSec / 60)) + ":" + p2(callSec % 60),
        sub: priv ? "Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0: \u0111\xE3 gi\u1EA5u t\xEAn v\xE0 th\xF4ng tin kh\xE1ch \xB7 kh\xF4ng \u0111\u1ECDc t\xEAn ra loa" : APP ? (CALL && CALL.number ? CALL.number + " \xB7 " : "") + 'kh\xF4ng \u0111\u1ECDc t\xEAn ra loa, ch\u1EC9 b\xE1o "C\xF3 cu\u1ED9c g\u1ECDi"' : 'Tom\'s Shield: L\u1EAFp camera \u2013 Tarneit (m\u1EABu) \xB7 kh\xF4ng \u0111\u1ECDc t\xEAn ra loa, ch\u1EC9 b\xE1o "C\xF3 cu\u1ED9c g\u1ECDi"',
        answer: () => {
          if (APP) tcn("call", "answer");
          else self.setState({ call: "talk", callAt: Date.now() });
        },
        decline: () => {
          if (APP) tcn("call", "decline:" + (C2.autoSms ? 1 : 0));
          else self.setState({ call: null });
          self.toast(C2.autoSms ? '\u0110\xE3 t\u1EEB ch\u1ED1i v\xE0 t\u1EF1 nh\u1EAFn l\u1EA1i: "M\xECnh \u0111ang l\xE1i xe, l\xE1t g\u1ECDi l\u1EA1i nha"' : "\u0110\xE3 t\u1EEB ch\u1ED1i cu\u1ED9c g\u1ECDi");
        },
        hang: () => {
          if (APP) tcn("call", "end");
          else self.setState({ call: null });
        },
        mute: () => {
          if (APP) tcn("call", S.mute ? "unmute" : "mute");
          self.setState({ mute: !S.mute });
        },
        muteOn: S.mute ? "true" : "false",
        muteL: S.mute ? "M\u1EDF Mic" : "T\u1EAFt Mic",
        muteC: S.mute ? "#FF9A9E" : "#E8F1F5",
        spk: () => {
          if (APP) tcn("call", S.spkCar ? "phone" : "speaker");
          self.setState({ spkCar: !S.spkCar });
        },
        spkL: S.spkCar ? "Loa Xe" : "\u0110i\u1EC7n Tho\u1EA1i"
      };
      const toastOn = !!S.toast && S.now - S.toastAt < 4e3;
      window.tcNewMsg = (j) => {
        try {
          const o = typeof j === "string" ? JSON.parse(j) : j;
          self.setState({ nmsg: o, nmsgAt: Date.now(), nmRep: false });
          if (APP) tcn("msgs");
        } catch (e) {
        }
      };
      const NMG = S.nmsg, nmLive = !!NMG && inCar && (S.now - (S.nmsgAt || 0) < (S.nmRep ? 25e3 : 5e3) || S.nmRep);
      const QR = C2.quickReplies && C2.quickReplies.length ? C2.quickReplies : ["\u0110ang l\xE1i xe, l\xE1t g\u1ECDi l\u1EA1i nha", "M\xECnh s\u1EAFp t\u1EDBi r\u1ED3i", "OK, c\u1EA3m \u01A1n"];
      const nm = {
        sk: /^c[1-4]$/.test(C2.callSty || "") ? C2.callSty : "x",
        on: nmLive && !(NMG && S.nmClosed === NMG.at),
        title: NMG ? priv ? "Tin nh\u1EAFn m\u1EDBi" : "Tin nh\u1EAFn m\u1EDBi t\u1EEB " + NMG.who : "",
        touch: () => self.setState({ nmsgAt: Date.now() }),
        close: () => self.setState({ nmClosed: NMG && NMG.at, nmRep: false }),
        read: () => {
          if (NMG) tcn("say", (priv ? "Tin nh\u1EAFn m\u1EDBi: " : NMG.who + " nh\u1EAFn: ") + NMG.text);
          self.setState({ nmsgAt: Date.now() });
        },
        repOn: !!S.nmRep,
        replyTap: () => self.setState({ nmRep: !S.nmRep, nmsgAt: Date.now() }),
        quick: QR.map((t) => ({ t, send: () => {
          if (NMG) tcn("reply", JSON.stringify({ key: NMG.key, text: t }));
          self.setState({ nmClosed: NMG && NMG.at, nmRep: false });
          self.toast('\u0110\xE3 tr\u1EA3 l\u1EDDi: "' + t + '"');
        } }))
      };
      const MAPP = { sms: ["SMS", "#1F5FAE", "S"], wa: ["WhatsApp", "#1E8E5A", "W"], msgr: ["Messenger", "#6B4BD8", "M"], signal: ["Signal", "#2D6FD6", "Si"], tg: ["Telegram", "#2A9BD6", "T"] };
      const GROUPC = { "Kh\xE1ch H\xE0ng": "#FFD08A", "Gia \u0110\xECnh": "#9FE3B0", "B\u1EA1n B\xE8": "#A9D8F0", "S\u1ED1 L\u1EA1": "#C9C9C9" };
      const ini = (n) => n.split(" ").filter((w) => /^[A-Za-zÀ-ỹ]/.test(w)).map((w) => w.charAt(0).toUpperCase()).join(".").slice(0, 5) + ".";
      const CALLS = [["Anh Minh", "Kh\xE1ch H\xE0ng", "G\u1ECDi nh\u1EE1", "08:42", "miss"], ["Ch\u1ECB Lan", "Gia \u0110\xECnh", "G\u1ECDi \u0111\u1EBFn \xB7 3 ph", "H\xF4m qua 18:10", "in"], ["+61 4\xB7\xB7 \xB7\xB7\xB7 123", "S\u1ED1 L\u1EA1", "G\u1ECDi nh\u1EE1", "H\xF4m qua 11:02", "miss"], ["Anh Tu\u1EA5n", "B\u1EA1n B\xE8", "G\u1ECDi \u0111i \xB7 1 ph", "12/11", "out"]];
      const MSGS = [["Ch\u1ECB Lan", "Gia \u0110\xECnh", "sms", "T\u1ED1i nay v\u1EC1 \u0103n c\u01A1m kh\xF4ng?", "09:05", 1], ["Anh Minh", "Kh\xE1ch H\xE0ng", "wa", "Mai l\u1EAFp camera l\xFAc m\u1EA5y gi\u1EDD anh?", "08:50", 2], ["Nh\xF3m \u0110i Adelaide", "B\u1EA1n B\xE8", "msgr", "Ai mang \u0111\u1ED3 n\u01B0\u1EDBng?", "H\xF4m qua", 0], ["Anh Tu\u1EA5n", "B\u1EA1n B\xE8", "signal", "Ok nha", "H\xF4m qua", 0], ["K\xEAnh tin t\u1EE9c", "S\u1ED1 L\u1EA1", "tg", "B\u1EA3n tin s\xE1ng", "11/11", 0]];
      const hideTxt = drive || priv;
      const CL = APP ? S.calls || [] : CALLS, MS = APP ? S.msgs || [] : MSGS;
      const isCalls = S.ctTab === "calls";
      const ctRows = isCalls ? CL.map(([n, g, sub, time, kind, num]) => ({ name: priv ? ini(n) + " \xB7 " + g : n, av: priv ? "\u2022" : n.charAt(0) === "+" ? "#" : n.split(" ").pop().charAt(0), avBg: "#2B4A5E", tag: g, tagBg: GROUPC[g], tile: "transparent", letter: "", tileShow: "none", sub, subC: kind === "miss" ? "#FF9A9E" : "#8FC3D3", time, unread: false, unreadN: 0, actL: "G\u1ECDi L\u1EA1i", actCls: "btn-o", act: () => {
        if (APP) tcn("call", "dial:" + (num || ""));
        else self.toast("\u0110ang g\u1ECDi l\u1EA1i\u2026 (m\u1EABu)");
      } })) : MS.filter((m) => S.ctApp === "all" || m[2] === S.ctApp).map(([n, g, app, txt, time, un, key]) => ({ name: priv ? ini(n) + " \xB7 " + g : n, av: priv ? "\u2022" : n.split(" ").pop().charAt(0), avBg: "#2B4A5E", tag: g, tagBg: GROUPC[g], tile: MAPP[app][1], letter: MAPP[app][2], tileShow: "inline-flex", sub: hideTxt ? drive ? "N\u1ED9i dung \u1EA9n khi xe ch\u1EA1y" : "Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0: \u1EA9n n\u1ED9i dung" : MAPP[app][0] + ": " + txt, subC: hideTxt ? "#5E8496" : "#CFE6EE", time, unread: un > 0, unreadN: un, actL: "Tr\u1EA3 L\u1EDDi", actCls: "", act: () => self.setState({ dlg: "reply", rpName: priv ? ini(n) : n, rpApp: MAPP[app][0], rpKey: key || "" }) }));
      const ct = {
        tabs: [["calls", "Cu\u1ED9c G\u1ECDi"], ["msgs", "Tin Nh\u1EAFn"]].map(([k, label]) => {
          const on = S.ctTab === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => self.setState({ ctTab: k }) };
        }),
        msgs: !isCalls,
        listTop: isCalls ? 70 : 116,
        apps: [["all", "T\u1EA5t C\u1EA3", "#3A4A55", "\u2217"]].concat(Object.keys(MAPP).map((k) => [k, MAPP[k][0], MAPP[k][1], MAPP[k][2]])).map(([k, label, tile, letter]) => {
          const on = S.ctApp === k;
          return { label, tile, letter, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => self.setState({ ctApp: k }) };
        }),
        rows: ctRows,
        modeL: priv ? "Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0: \u0111ang b\u1EADt" : drive ? "Xe \u0111ang ch\u1EA1y: \u1EA9n n\u1ED9i dung tin nh\u1EAFn" : "\u0110\u1EADu xe: hi\u1EC7n \u0111\u1EA7y \u0111\u1EE7",
        modeC: priv || drive ? "#FFD08A" : "#7BD88F",
        note: isCalls ? "Cu\u1ED9c g\u1ECDi + SMS: \u0111\u1ECDc \u0111\u01B0\u1EE3c to\xE0n b\u1ED9 l\u1ECBch s\u1EED (c\u1EA7n c\u1EA5p quy\u1EC1n). \xD4 ch\u1EEF c\xE1i l\xE0 h\xECnh m\u1EABu, kh\xF4ng ph\u1EA3i logo app." : "WhatsApp, Messenger\u2026: ch\u1EC9 b\u1EAFt \u0111\u01B0\u1EE3c tin m\u1EDBi qua th\xF4ng b\xE1o t\u1EEB l\xFAc c\xE0i Tom\u2019s Car, app t\u1EF1 l\u01B0u l\u1EA1i \xB7 t\u1EF1 xo\xE1 sau " + (C2.msgKeep ? C2.msgKeep + " ng\xE0y" : "\u2014 (kh\xF4ng xo\xE1)") + '. Kh\xF4ng t\u1EF1 \u0111\u1ECDc to \u2014 mu\u1ED1n nghe th\xEC n\xF3i "Hey Tom, \u0111\u1ECDc tin nh\u1EAFn".'
      };
      const rp = { name: S.rpName, app: S.rpApp, tpls: ["M\xECnh \u0111ang l\xE1i xe, l\xE1t g\u1ECDi l\u1EA1i nha", "S\u1EAFp t\u1EDBi r\u1ED3i", "Ok", "T\u1ED1i g\u1ECDi l\u1EA1i nh\xE9"].map((t) => ({ text: t, send: () => {
        self.setState({ dlg: null });
        if (APP) tcn("reply", JSON.stringify({ key: S.rpKey, text: t }));
        self.toast("\u0110\xE3 g\u1EEDi qua " + S.rpApp + ': "' + t + '"');
      } })) };
      const rIdx = pos < 60 ? 0 : pos < 230 ? 1 : pos < 425 ? 2 : pos < 610 ? 3 : 4;
      const regName = (isGo ? REGION_ABC[rIdx] : REGION_ABC[4 - rIdx])[0], regAbc = (isGo ? REGION_ABC[rIdx] : REGION_ABC[4 - rIdx])[1];
      const nextAbc = isGo ? (REGION_ABC[rIdx + 1] || [])[1] : (REGION_ABC[3 - rIdx] || [])[1];
      const NEAR = [["abcm", regAbc, "\u0110\xE0i ABC v\xF9ng n\xE0y \xB7 tin t\u1EE9c, giao th\xF4ng, th\u1EDDi ti\u1EBFt", "A", "#2B2B2B"]].concat(nextAbc ? [["abcnext", nextAbc, "V\xF9ng k\u1EBF ti\u1EBFp \u2014 app t\u1EF1 chuy\u1EC3n khi t\u1EDBi", "A", "#2B2B2B"]] : []).concat([["comm", "\u0110\xE0i c\u1ED9ng \u0111\u1ED3ng \u0111\u1ECBa ph\u01B0\u01A1ng", "Tu\u1EF3 th\u1ECB tr\u1EA5n (m\u1EABu)", "C", "#3A5A3A"]]);
      const allRadio = NEAR.concat(RADIO.au, RADIO.vn);
      const TABS = { music: [["queue", "\u0110ang Ph\xE1t"], ["lists", "Danh S\xE1ch Ph\xE1t"], ["albums", "Album / Ngh\u1EC7 S\u0129"], ["radio", "Radio"]], radio: [["near", "G\u1EA7n \u0110\xE2y"], ["fav", "Y\xEAu Th\xEDch"], ["au", "\xDAc"], ["vn", "Vi\u1EC7t Nam"]].concat(window.__jbLib && (window.__jbLib.stations || []).length ? [["jb", "Jukebox"]] : []), podcast: [["pnew", "T\u1EADp M\u1EDBi"], ["psub", "\u0110\xE3 Theo D\xF5i"]] };
      const tabOk = TABS[S.src].some((t) => t[0] === S.mpTab) ? S.mpTab : TABS[S.src][0][0];
      const play = (t, sub, src, url) => () => {
        if (APP && (src || S.src) === "radio") tcn("radio", JSON.stringify({ url: url || "", name: t }));
        self.setState({ nowT: t, nowS: sub, src: src || S.src, playing: true, perm: true, panelAt: Date.now() });
      };
      let rowsRaw = [];
      if (APP) {
        const RL = S.radioLists || {};
        const toRows = (arr) => (arr || []).map((r) => ({ id: r.id, t: r.name, s: r.sub || "", url: r.url, letter: (r.name || "?").charAt(0), tile: "#2B2B2B", rad: "50%", isRadio: true }));
        if (S.src === "music") {
          const qu = MD && MD.queue || [];
          if (tabOk === "queue") rowsRaw = qu.length ? qu.map((q2) => ({ t: q2.title, s: q2.sub || "", letter: "\u266A", tile: "#3A2A10", rad: "6px", qid: q2.id })) : [{ t: MD ? "App nh\u1EA1c n\xE0y ch\u01B0a cho xem h\xE0ng ch\u1EDD" : "Ch\u01B0a ph\xE1t nh\u1EA1c", s: MD ? "B\u1EA5m \u0111\u1EC3 m\u1EDF " + (MD.app || "app nh\u1EA1c") : "M\u1EDF app nh\u1EA1c r\u1ED3i b\u1EA5m ph\xE1t", letter: "\u266A", tile: "#3A2A10", rad: "6px", open: true }];
          else if (tabOk !== "radio") {
            const LB = window.__jbLib;
            const jbRow = (kind, name, sub, letter, tile) => ({ t: name, s: sub, letter, tile, rad: "6px", jb: { kind, name } });
            if (LB && (C2.musicApp || "jukebox") === "jukebox") {
              if (tabOk === "lists") rowsRaw = (LB.playlists || []).map((x) => jbRow("playlist", x.name, x.n + " b\xE0i", "\u2261", "#1B3A52"));
              if (tabOk === "albums") rowsRaw = [jbRow("shuffle", "Tr\u1ED9n t\u1EA5t c\u1EA3 b\xE0i", "Th\u01B0 vi\u1EC7n Tom\u2019s Jukebox", "\u292E", "#3A2A10")].concat((LB.albums || []).slice(0, 60).map((x) => jbRow("album", x.name, x.artist + " \xB7 " + x.n + " b\xE0i", (x.name || "?").charAt(0), "#2A2440")), (LB.artists || []).slice(0, 40).map((x) => jbRow("artist", x.name, "Ngh\u1EC7 s\u0129 \xB7 " + x.n + " b\xE0i", (x.name || "?").charAt(0), "#24402A")));
              if (!rowsRaw.length) rowsRaw = [{ t: "Tom\u2019s Jukebox ch\u01B0a c\xF3 " + (tabOk === "lists" ? "danh s\xE1ch ph\xE1t" : "b\xE0i"), s: "Th\xEAm b\xE0i b\xEAn Tom\u2019s Jukebox", letter: "\u266A", tile: "#3A2A10", rad: "6px" }];
            } else rowsRaw = [{ t: "M\u1EDF trong " + (MD && MD.app || "app nh\u1EA1c"), s: "Danh s\xE1ch ph\xE1t / album ch\u1ECDn b\xEAn app nh\u1EA1c", letter: "\u2197", tile: "#1B3A52", rad: "6px", open: true }];
          }
        }
        if (S.src === "radio" && tabOk === "jb") {
          const LB = window.__jbLib || {}, GN = { MINE: "Tom t\u1EF1 th\xEAm", OS: "Ti\u1EBFng Vi\u1EC7t \u1EDF h\u1EA3i ngo\u1EA1i", AUVN: "Ti\u1EBFng Vi\u1EC7t \u1EDF \xDAc", VOV: "VOV", VOH: "VOH", HN: "H\xE0 N\u1ED9i", PROV: "\u0110\xE0i t\u1EC9nh", MUSIC: "K\xEAnh nh\u1EA1c", NAT: "\xDAc \xB7 to\xE0n qu\u1ED1c" };
          const gname = (x) => x.mine || x.group === "MINE" ? GN.MINE : GN[x.group] || (x.country === "AU" ? "\xDAc \xB7 " + x.group : x.group || "Kh\xE1c");
          const order = (x) => x.mine || x.group === "MINE" ? 0 : x.fav ? 1 : x.group === "AUVN" ? 2 : x.country === "VN" ? 3 : x.group === "OS" ? 4 : x.group === "MUSIC" ? 5 : 6;
          const st2 = (LB.stations || []).slice().sort((a, b) => order(a) - order(b));
          let lastG = "";
          rowsRaw = [];
          st2.forEach((x) => {
            const g = x.fav && !(x.mine || x.group === "MINE") ? "Y\xEAu th\xEDch b\xEAn Jukebox" : gname(x);
            if (g !== lastG) {
              rowsRaw.push({ t: g.toUpperCase(), s: "", letter: "", tile: "transparent", rad: "0", hdr: true });
              lastG = g;
            }
            rowsRaw.push(x.url && (C2.musicApp || "builtin") !== "jukebox" ? { id: "jb:" + x.name, t: x.name, s: x.genre || "", url: x.url, letter: (x.name || "?").charAt(0), tile: "#2B2B2B", rad: "50%", isRadio: true } : { t: x.name, s: (x.genre || "") + " \xB7 qua Tom\u2019s Jukebox", letter: (x.name || "?").charAt(0), tile: "#2B2B2B", rad: "50%", jb: { kind: "station", name: x.name } });
          });
        } else if (S.src === "radio") rowsRaw = tabOk === "fav" ? toRows([].concat(RL.near || [], RL.au || [], RL.vn || []).filter((r) => S.favs[r.id])) : toRows(RL[tabOk]);
        if (S.src === "podcast") rowsRaw = [{ t: "Podcast ph\xE1t trong Tom\u2019s Car", s: "B\u1EA5m \u0111\u1EC3 ch\u1ECDn Ngu\u1ED3n nh\u1EA1c l\xE0 Tom\u2019s Car (c\xF3 s\u1EB5n)", letter: "\u2197", tile: "#7A4BB5", rad: "50%", retry: true }];
        if (S.src === "radio" && !rowsRaw.length) rowsRaw = [{ t: S.radioLists ? "Kh\xF4ng t\xECm th\u1EA5y \u0111\xE0i" : "\u0110ang t\u1EA3i danh s\xE1ch \u0111\xE0i\u2026", s: "C\u1EA7n c\xF3 m\u1EA1ng", letter: "\u2026", tile: "#2B2B2B", rad: "50%" }];
        if (APP && S.src !== "radio" && !rowsRaw.length) rowsRaw = [{ t: !window.__jbLib ? "App nh\u1EA1c n\xE0y kh\xF4ng cho xem danh s\xE1ch" : S.src === "podcast" ? "Ch\u01B0a theo d\xF5i podcast n\xE0o trong Tom's Jukebox" : "Th\u01B0 vi\u1EC7n tr\u1ED1ng", s: !window.__jbLib ? "C\u1EA7n Tom's Jukebox 0.9.5 tr\u1EDF l\xEAn \u2014 m\u1EDF Jukebox m\u1ED9t l\u1EA7n r\u1ED3i b\u1EA5m l\u1EA1i" : "Th\xEAm nh\u1EA1c trong Tom's Jukebox", letter: "!", tile: "#2B2B2B", rad: "50%", open: true }];
      } else if (S.src === "music") {
        if (tabOk === "queue") rowsRaw = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ t: "B\xE0i h\xE1t m\u1EABu " + i, s: "Ngh\u1EC7 s\u0129 m\u1EABu \xB7 3:" + p2(10 + i * 4), letter: "\u266A", tile: "#3A2A10", rad: "6px" }));
        if (tabOk === "lists") rowsRaw = [["\u0110i Adelaide", "24 b\xE0i"], ["Nh\u1EA1c X\u01B0a", "58 b\xE0i"], ["L\xE1i \u0110\xEAm", "31 b\xE0i"], ["Y\xEAu Th\xEDch", "120 b\xE0i"]].map(([t, sub]) => ({ t, s: sub, letter: "\u2261", tile: "#1B3A52", rad: "6px" }));
        if (tabOk === "albums") rowsRaw = ["A", "B", "C", "D", "E"].map((x) => ({ t: "Album m\u1EABu " + x, s: "Ngh\u1EC7 s\u0129 m\u1EABu", letter: x, tile: "#2A2440", rad: "6px" }));
      }
      const BI = (C2.musicApp || "builtin") === "builtin";
      const ML = S.musL || {};
      const musReq = (o) => {
        const k = JSON.stringify(o);
        if (APP && !(k in ML)) {
          self.__musPend = self.__musPend || {};
          if (!self.__musPend[k] || Date.now() - self.__musPend[k] > 2e4) {
            self.__musPend[k] = Date.now();
            tcn("mus", JSON.stringify(Object.assign({}, o, { req: k })));
          }
        }
        return ML[k];
      };
      const musDrop = (o) => {
        const k = JSON.stringify(o);
        const n = Object.assign({}, self.state.musL || {});
        delete n[k];
        if (self.__musPend) delete self.__musPend[k];
        self.setState({ musL: n });
      };
      window.tcMus = (j) => {
        try {
          const o = typeof j === "string" ? JSON.parse(j) : j;
          if (o.say) self.say(o.say);
          if (o.req && o.req.charAt(0) === "{") self.setState({ musL: Object.assign({}, self.state.musL || {}, { [o.req]: o.items || o }) });
        } catch (e) {
        }
      };
      window.tcMusMsg = (j) => {
        try {
          self.toast((typeof j === "string" ? JSON.parse(j) : j).t);
        } catch (e) {
        }
      };
      const ST_CODE = { "Victoria": "VIC", "New South Wales": "NSW", "Queensland": "QLD", "South Australia": "SA", "Western Australia": "WA", "Tasmania": "TAS", "Northern Territory": "NT", "Australian Capital Territory": "ACT" };
      const auSt = ST_CODE[LV.place && LV.place.state || ""] || (LV.place && /^[A-Z]{2,3}$/.test(LV.place.state || "") ? LV.place.state : "") || "VIC";
      if (APP && BI && self.__musSt !== auSt) {
        if (self.__musSt) tcn("mus", JSON.stringify({ cmd: "radioState", state: auSt }));
        self.__musSt = auSt;
      }
      let biTabs = null, biTopics = null, biBack = null, biActs = [], biSearch = true, biFoot = "";
      const ini37 = (t) => {
        let w = String(t || "?").replace(/\(.*?\)/g, "").trim().split(/\s+/).filter(Boolean);
        const wl = w.filter((x) => !/^[\d.,\/]+$/.test(x));
        if (wl.length) w = wl;
        if (!w.length) return "?";
        if (/\d/.test(w[0]) && w[0].length <= 4) return w[0].slice(0, 3).toUpperCase();
        return (w[0].charAt(0) + (w[1] && !/^\d/.test(w[1]) ? w[1].charAt(0) : w[0].charAt(1) || "")).toUpperCase();
      };
      const TILE37 = "var(--bar37, linear-gradient(180deg,#3F86E6,#1A58B0))";
      const logo37 = (n) => {
        const L = self.state.musL || {};
        for (const k in L) {
          const a = L[k];
          if (Array.isArray(a)) {
            for (const r of a) if (r && r.n === n && r.img) return r.img;
          }
        }
        return "";
      };
      const mbL37 = APP && MD && MD.builtin && MD.mbR != null ? " \xB7 Radio h\xF4m nay " + MD.mbR + " MB \xB7 c\u1EA3 app " + MD.mbA + " MB" + (MD.lite ? " \xB7 \u0111ang d\xF9ng lu\u1ED3ng nh\u1EB9 (m\u1EA1ng y\u1EBFu)" : "") : "";
      const JBL = window.__jbLib;
      if (BI) {
        const pg = APP ? musReq({ cmd: "podGroups" }) || [] : [{ k: "follow", t: "\u2B50 Theo D\xF5i" }, { k: "vnnews", t: "Tin T\u1EE9c Vi\u1EC7t Nam" }];
        biTabs = {
          music: [["songs", "B\xE0i H\xE1t"], ["albums", "Album"], ["artists", "Ngh\u1EC7 S\u0129"], ["folders", "Th\u01B0 M\u1EE5c"], ["favs", "Y\xEAu Th\xEDch"], ["queue", "\u0110ang Ph\xE1t"], ["lyr", "L\u1EDDi B\xE0i H\xE1t"], ["plog", "Nh\u1EADt K\xFD"]],
          // 0.9.28 (#320): one short row of tabs — the many groups live under "Chủ Đề"
          /* 0.9.37 (#467): one row of categories, Tom's order; the region the van is in comes first of the two city lists */
          radio: [["fav", "Y\xEAu Th\xEDch"], ["mine", "\u0110\xE0i C\u1EE7a Tom"]].concat(
            auSt === "SA" ? [["adl", "\u0110\xE0i Adelaide"], ["mel", "\u0110\xE0i Melbourne"]] : [["mel", "\u0110\xE0i Melbourne"], ["adl", "\u0110\xE0i Adelaide"]],
            [["vn", "Vi\u1EC7t Nam"], ["vno", "Vi\u1EC7t H\u1EA3i Ngo\u1EA1i"], ["au", "\xDAc To\xE0n Qu\u1ED1c"], ["cath", "C\xF4ng Gi\xE1o & Th\xE1nh Ca"], ["calm", "Nh\u1EA1c Nh\u1EB9 & H\xF2a T\u1EA5u"], ["hifi", "K\xEAnh Nh\u1EA1c Hi-Fi"], ["near", "G\u1EA7n \u0110\xE2y"], ["vnh", "Gi\u1EDD Ti\u1EBFng Vi\u1EC7t"], ["recs", "Th\xE2u"], ["plog", "Nh\u1EADt K\xFD"]]
          ),
          podcast: [["resume", "Nghe D\u1EDF"], ["minep", "K\xEAnh C\u1EE7a Tom"], ["pnew", "T\u1EADp M\u1EDBi"], ["topics", "Ch\u1EE7 \u0110\u1EC1"], ["psearch", "T\xECm"], ["dl", "\u0110\xE3 T\u1EA3i"], ["plog", "Nh\u1EADt K\xFD"]]
        };
        biTopics = { radio: [], podcast: pg.filter((g) => g.k !== "follow").map((g) => [g.k, g.t]) };
      }
      let biTab = BI ? biTabs[S.src].some((t) => t[0] === S.mpTab) ? S.mpTab : biTabs[S.src][0][0] : "";
      let topicList = null, topicTab = "";
      if (BI && S.src !== "music") {
        const TL = biTopics[S.src] || [], tKey = S.src === "radio" ? "radTopic" : "podTopic", tTab = S.src === "radio" ? "rtopics" : "topics";
        const direct = TL.some((t) => t[0] === S.mpTab) ? S.mpTab : null;
        if (direct || biTab === tTab) {
          const pick = direct || (TL.some((t) => t[0] === C2[tKey]) ? C2[tKey] : null);
          topicTab = tTab;
          if (pick) {
            biTab = pick;
            if (!S.musPod) biBack = { label: "\u2190 Ch\u1EE7 \u0110\u1EC1 \xB7 " + (TL.find((t) => t[0] === pick) || ["", ""])[1], run: () => {
              self.setS(tKey, "");
              self.setState({ mpTab: tTab, mpQ: "", panelAt: Date.now() });
            } };
          } else topicList = TL.map(([k, t]) => ({ t, s: "", letter: (t || "?").charAt(0), tile: S.src === "radio" ? "#1F4C6B" : "#7A4BB5", rad: "10px", run: () => {
            self.setS(tKey, k);
            self.setState({ mpTab: tTab, mpQ: "", musPod: null, panelAt: Date.now() });
          } }));
        }
      }
      if (BI && APP) {
        const fld = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
        const q2 = (S.mpQ || "").trim();
        const fq = fld(q2);
        const flt = (arr) => !fq ? arr : arr.filter((r) => fld((r.t || "") + " " + (r.s || "")).indexOf(fq) >= 0);
        const wait = (L, empty) => L == null ? [{ t: "\u0110ang t\u1EA3i\u2026", s: "", letter: "\u2026", tile: "#2B2B2B", rad: "50%" }] : L.length ? null : [{ t: empty, s: "", letter: "\u2013", tile: "#2B2B2B", rad: "50%" }];
        const curTitle = MD && MD.builtin ? MD.title : "";
        const D = S.musDrill, P = S.musPod;
        if (topicList) {
          rowsRaw = topicList;
          biSearch = false;
          biFoot = "B\u1EA5m m\u1ED9t ch\u1EE7 \u0111\u1EC1 \u0111\u1EC3 xem \xB7 l\u1EA7n sau m\u1EDF Ch\u1EE7 \u0110\u1EC1 l\xE0 v\xF4 th\u1EB3ng ch\u1EE7 \u0111\u1EC1 m\u1EDF l\u1EA7n cu\u1ED1i";
        } else if (biTab === "plog") {
          const L = musReq({ cmd: "playLog", at: S.plogAt || 0 });
          biSearch = false;
          rowsRaw = wait(L, "Ch\u01B0a c\xF3 g\xEC \u2014 nh\u1EA1c d\u1EEBng l\u1EA7n n\xE0o app s\u1EBD ghi l\u1EA1i \u1EDF \u0111\xE2y") || L.slice(0, 200).map((r) => ({ t: r.t, s: r.s, letter: /^⏸|⚠|⏳/.test(r.t) ? "!" : /^🔵/.test(r.t) ? "B" : "\u25B6", tile: /^⏸|⚠/.test(r.t) ? "#7A3A1A" : /^⏳/.test(r.t) ? "#5A4A10" : /^🔵/.test(r.t) ? "#1F4C8B" : "#1E5A3A", rad: "50%" }));
          biActs = [{ label: "\u21BB L\xE0m M\u1EDBi", run: () => {
            musDrop({ cmd: "playLog", at: S.plogAt || 0 });
            self.setState({ plogAt: Date.now() });
          } }, { label: "\u2709 G\u1EEDi Nh\u1EADt K\xFD cho Claude", run: () => self.bugReport() }];
          biFoot = 'Ghi l\u1EA1i m\u1ED7i l\u1EA7n nh\u1EA1c d\u1EEBng v\xE0 l\xFD do \xB7 b\u1EA5m "G\u1EEDi Nh\u1EADt K\xFD cho Claude" \u0111\u1EC3 g\u1EEDi h\u1EBFt m\u1ED9t l\u1EA7n';
        } else if (S.src === "radio" && biTab === "vnh") {
          const L = musReq({ cmd: "vnHours" });
          biSearch = false;
          const dn = ["CN", "T.2", "T.3", "T.4", "T.5", "T.6", "T.7"], nd = /* @__PURE__ */ new Date(), dw = nd.getDay(), hm2 = nd.getHours() * 60 + nd.getMinutes(), mm2 = (x) => +x.split(":")[0] * 60 + +x.split(":")[1];
          rowsRaw = wait(L, "Ch\u01B0a c\xF3 l\u1ECBch") || L.map((v) => {
            const on = v.days.indexOf(dw) >= 0 && hm2 >= mm2(v.from) && hm2 < mm2(v.to);
            return { t: (on ? "\u25CF \u0110ANG PH\xC1T \xB7 " : "") + v.st, s: (v.days.length === 7 ? "M\u1ED7i ng\xE0y" : v.days.map((x) => dn[x]).join(", ")) + " \xB7 " + v.from + "\u2013" + v.to + " \xB7 " + v.note, letter: on ? "\u25CF" : "VN", tile: on ? "#B3261E" : "#1F4C6B", rad: "50%", cur: on, run: () => tcn("mus", JSON.stringify({ cmd: "radioPlay", name: v.st })) };
          });
          biFoot = "Gi\u1EDD Melbourne \xB7 b\u1EA5m \u0111\u1EC3 nghe \xB7 gi\u1EDD c\xF3 th\u1EC3 thay \u0111\u1ED5i";
        } else if (S.src === "music" && D && biTab === D.tab) {
          const o = { cmd: "lib", view: D.view, key: D.key };
          const L = musReq(o);
          biBack = { label: D.t, run: () => self.setState({ musDrill: null, panelAt: Date.now() }) };
          biActs = [{ label: "\u25B6 Ph\xE1t H\u1EBFt", run: () => tcn("mus", JSON.stringify({ cmd: "playLib", view: D.view, key: D.key })) }, { label: "\u292E Tr\u1ED9n", run: () => tcn("mus", JSON.stringify({ cmd: "playLib", view: D.view, key: D.key, shuffle: true })) }];
          rowsRaw = wait(L, "Kh\xF4ng c\xF3 b\xE0i") || flt(L).map((r) => ({ t: r.t, s: r.s + (r.d ? " \xB7 " + r.d : ""), letter: "\u266A", tile: "#3A2A10", rad: "6px", cur: r.t === curTitle, run: () => tcn("mus", JSON.stringify({ cmd: "playLib", view: D.view, key: D.key, id: r.id })) }));
        } else if (S.src === "music" && biTab === "queue") {
          const L = musReq({ cmd: "queue", at: S.musQAt || 0 });
          rowsRaw = wait(L, "Ch\u01B0a ph\xE1t b\xE0i n\xE0o \u2014 ch\u1ECDn b\xE0i \u1EDF tab B\xE0i H\xE1t") || flt(L).map((r) => ({ t: r.t, s: r.s, letter: String(r.i + 1), tile: "#3A2A10", rad: "6px", cur: r.on, run: () => tcn("mus", JSON.stringify({ cmd: "jump", i: r.i })) }));
          biSearch = false;
        } else if (S.src === "music" && biTab === "lyr") {
          const L = musReq({ cmd: "lyrics", t: curTitle });
          biSearch = false;
          const lines = L && L.lines || [];
          if (MD && self.__mdPos !== MD.pos) {
            self.__mdPos = MD.pos;
            self.__mdAt = Date.now();
          }
          const pos2 = (MD && MD.pos || 0) + (MD && MD.playing && self.__mdAt ? Date.now() - self.__mdAt : 0);
          let curI = -1;
          lines.forEach((l, i) => {
            if (l.ms >= 0 && l.ms <= pos2 + 300) curI = i;
          });
          rowsRaw = L == null ? [{ t: "\u0110ang t\xECm l\u1EDDi b\xE0i h\xE1t\u2026", s: "", lyr: true }] : !lines.length ? [{ t: L.note || "Ch\u01B0a c\xF3 l\u1EDDi", s: "", lyr: true }] : lines.slice(Math.max(0, curI - 2), curI < 0 ? 60 : curI + 12).map((l, i2) => ({ t: l.t || "\u266A", s: "", lyr: true, cur: lines.indexOf(l) === curI }));
          biFoot = "L\u1EDDi t\u1EEB LRCLIB \xB7 t\u1EF1 cu\u1ED9n theo b\xE0i";
        } else if (S.src === "music") {
          const isGrp = /^(albums|artists|folders)$/.test(biTab);
          const L = musReq({ cmd: "lib", view: biTab });
          if (!isGrp) biActs = [{ label: "\u292E Tr\u1ED9n T\u1EA5t C\u1EA3", run: () => tcn("mus", JSON.stringify({ cmd: "playLib", view: biTab, shuffle: true })) }];
          rowsRaw = wait(L, biTab === "favs" ? "Ch\u01B0a c\xF3 b\xE0i y\xEAu th\xEDch \u2014 b\u1EA5m \u2605 b\xEAn c\u1EA1nh b\xE0i" : "Ch\u01B0a th\u1EA5y nh\u1EA1c trong m\xE1y (c\u1EA7n cho ph\xE9p \u0111\u1ECDc nh\u1EA1c)") || flt(L).slice(0, 300).map((r) => isGrp ? { t: r.t, s: r.s, letter: (r.t || "?").charAt(0), tile: biTab === "albums" ? "#2A2440" : biTab === "artists" ? "#24402A" : "#1B3A52", rad: biTab === "artists" ? "50%" : "6px", run: () => self.setState({ musDrill: { tab: biTab, view: r.kind, key: r.key, t: r.t }, mpQ: "", panelAt: Date.now() }) } : {
            t: r.t,
            s: r.s + (r.d ? " \xB7 " + r.d : ""),
            letter: "\u266A",
            tile: "#3A2A10",
            rad: "6px",
            cur: r.t === curTitle,
            run: () => tcn("mus", JSON.stringify({ cmd: "playLib", view: biTab, id: r.id })),
            a2L: r.fav ? "\u2605" : "\u2606",
            a2C: r.fav ? "#FBB040" : "#5E8496",
            a2: () => {
              tcn("mus", JSON.stringify({ cmd: "fav", id: String(r.id) }));
              musDrop({ cmd: "lib", view: biTab });
              musDrop({ cmd: "lib", view: "favs" });
            }
          });
          if (!isGrp && L) biFoot = L.length + " b\xE0i trong m\xE1y";
        } else if (S.src === "radio" && biTab === "mine") {
          const curSt2 = MD && MD.builtin && MD.kind === "radio" ? MD.station : "";
          let lastG = "";
          rowsRaw = [];
          flt((C2.myRadio || []).map((x) => Object.assign({ t: x.name, s: x.genre || "" }, x))).forEach((x) => {
            const g = x.grp || "";
            if (g && g !== lastG && !fq) {
              rowsRaw.push({ t: g.toUpperCase(), s: "", letter: "", tile: "transparent", rad: "0", hdr: true });
              lastG = g;
            }
            rowsRaw.push({ id: "my:" + x.name, t: x.name, s: x.genre || "", letter: (x.name || "?").charAt(0), tile: "#1F4C6B", rad: "50%", cur: x.name === curSt2, run: () => tcn("mus", JSON.stringify({ cmd: "radioPlay", name: x.name, url: x.url || "" })) });
          });
          if (!rowsRaw.length) rowsRaw = [{ t: fq ? "Kh\xF4ng th\u1EA5y \u0111\xE0i" : "Ch\u01B0a c\xF3 \u0111\xE0i \u2014 g\xF5 t\xEAn \u0111\xE0i v\xE0o \xF4 T\xECm r\u1ED3i b\u1EA5m \uFF0B Th\xEAm", s: "", letter: "\u2013", tile: "#2B2B2B", rad: "50%" }];
          rowsRaw.forEach((r) => {
            if (!r.hdr && r.t) {
              r.letter = ini37(r.t);
              r.tile = TILE37;
              r.img = logo37(r.t);
            }
          });
          biFoot = "\u0110\xE0i c\u1EE7a Tom \xB7 th\xEAm \u0111\xE0i: g\xF5 t\xEAn v\xE0o \xF4 T\xECm r\u1ED3i b\u1EA5m \uFF0B Th\xEAm \xB7 s\u1EEDa, xo\xE1 \u1EDF C\xE0i \u0110\u1EB7t \u203A Nh\u1EA1c";
        } else if (S.src === "podcast" && !P && biTab === "minep") {
          const pc = (x) => ({ t: x.name, s: x.author || "", letter: (x.name || "P").charAt(0), tile: "#7A4BB5", rad: "8px", run: () => self.setState({ musPod: { feed: x.feed || "", id: x.id || "", t: x.name, s: x.author || "", img: x.img || "" }, mpQ: "", panelAt: Date.now() }) });
          const fl2 = musReq({ cmd: "podList", group: "follow" }) || [];
          const own = (C2.myPods || []).map(pc), seenF = {};
          own.forEach((x) => {
            seenF[x.t] = 1;
          });
          rowsRaw = flt(own.concat(fl2.filter((r) => !seenF[r.t]).map((r) => ({ t: r.t, s: r.s, letter: ini37(r.t), tile: "#7A4BB5", img: r.img || "", rad: "8px", run: () => self.setState({ musPod: r, mpQ: "", panelAt: Date.now() }) }))));
          if (!rowsRaw.length) rowsRaw = [{ t: "Ch\u01B0a c\xF3 k\xEAnh \u2014 m\u1EDF m\u1ED9t k\xEAnh \u1EDF Ch\u1EE7 \u0110\u1EC1 r\u1ED3i b\u1EA5m \u2606 Theo D\xF5i", s: "", letter: "\u2013", tile: "#2B2B2B", rad: "50%" }];
          biFoot = "K\xEAnh c\u1EE7a Tom + k\xEAnh \u0111ang theo d\xF5i \xB7 s\u1EEDa, xo\xE1 k\xEAnh ri\xEAng \u1EDF C\xE0i \u0110\u1EB7t \u203A Nh\u1EA1c";
        } else if (S.src === "podcast" && !P && biTab === "resume") {
          const L = musReq({ cmd: "podResume", at: S.podRAt || 0 });
          biSearch = false;
          rowsRaw = wait(L, "Ch\u01B0a c\xF3 t\u1EADp n\xE0o nghe d\u1EDF") || L.map((r) => ({ t: r.t, s: r.s, letter: "\u25B6", tile: "#7A4BB5", rad: "8px", cur: MD && MD.podUrl === r.url, run: () => tcn("mus", JSON.stringify({ cmd: "podPlay", url: r.url, t: r.t, pod: r.pod })) }));
          biActs = [{ label: "\u21BB L\xE0m M\u1EDBi", run: () => {
            musDrop({ cmd: "podResume", at: S.podRAt || 0 });
            self.setState({ podRAt: Date.now() });
          } }];
          biFoot = "B\u1EA5m \u0111\u1EC3 nghe ti\u1EBFp ch\u1ED7 \u0111\xE3 d\u1EEBng";
        } else if (S.src === "podcast" && !P && biTab === "pnew") {
          const L = musReq({ cmd: "podNew", at: S.podNAt || 0 });
          rowsRaw = wait(L, "Ch\u01B0a c\xF3 t\u1EADp m\u1EDBi \u2014 theo d\xF5i v\xE0i k\xEAnh tr\u01B0\u1EDBc (Ch\u1EE7 \u0110\u1EC1 \u203A m\u1EDF k\xEAnh \u203A \u2606 Theo D\xF5i)") || flt(L.map((r) => ({ t: r.t, s: [r.pod, r.date, r.dur].filter(Boolean).join(" \xB7 "), letter: "P", tile: "#7A4BB5", img: r.img || "", rad: "8px", cur: MD && MD.podUrl === r.url, run: () => tcn("mus", JSON.stringify({ cmd: "podPlay", url: r.url, t: r.t, pod: r.pod, feed: r.feed })) })));
          biActs = [{ label: "\u21BB L\xE0m M\u1EDBi", run: () => {
            musDrop({ cmd: "podNew", at: S.podNAt || 0 });
            self.setState({ podNAt: Date.now() });
          } }];
          biFoot = "T\u1EADp m\u1EDBi nh\u1EA5t c\u1EE7a c\xE1c k\xEAnh \u0111ang theo d\xF5i";
        } else if (S.src === "radio" && biTab === "recs") {
          const o = { cmd: "recs" };
          const L = musReq(o);
          rowsRaw = wait(L, "Ch\u01B0a c\xF3 b\u1EA3n th\xE2u \u2014 \u0111ang nghe radio th\xEC b\u1EA5m \u23FA tr\xEAn thanh nh\u1EA1c") || flt(L.filter((r) => r.type !== "pod")).map((r) => ({ t: r.t, s: r.s, letter: "\u23FA", tile: "#5A1A1A", rad: "50%", run: () => tcn("mus", JSON.stringify({ cmd: "playFile", path: r.path, t: r.t })), a2L: "\u{1F5D1}", a2C: "#FF9A9E", a2: () => {
            tcn("mus", JSON.stringify({ cmd: "delFile", path: r.path, req: JSON.stringify(o) }));
          } }));
        } else if (S.src === "radio") {
          const r1 = (x) => Math.round(x * 10) / 10;
          const o = q2 ? { cmd: "radioList", tab: "search", q: q2 } : biTab === "near" && LV.lat != null ? { cmd: "radioList", tab: "near", state: auSt, lat: r1(LV.lat), lon: r1(LV.lon) } : { cmd: "radioList", tab: biTab, state: auSt };
          const L = musReq(o);
          const curSt2 = MD && MD.builtin && MD.kind === "radio" ? MD.station : "";
          const mine2 = C2.myRadio || [], has = (n) => mine2.some((x) => x.name === n);
          rowsRaw = wait(L, biTab === "fav" ? "Ch\u01B0a c\xF3 \u0111\xE0i y\xEAu th\xEDch \u2014 b\u1EA5m \u2606 b\xEAn c\u1EA1nh \u0111\xE0i" : q2 ? 'Kh\xF4ng th\u1EA5y \u0111\xE0i "' + q2 + '"' : "Kh\xF4ng th\u1EA5y \u0111\xE0i") || L.map((r) => r.hdr ? { t: r.cnt ? r.t.replace(/^BANG /, "") + " \xB7 " + r.cnt + " \u0111\xE0i" : r.t, s: "", letter: "", tile: "transparent", rad: "0", hdr: true } : {
            id: "r:" + r.n,
            t: r.t,
            s: r.s,
            letter: ini37(r.t),
            tile: TILE37,
            img: r.img || "",
            rad: "50%",
            cur: r.n === curSt2,
            run: () => tcn("mus", JSON.stringify({ cmd: "radioPlay", name: r.n, url: r.u || "" })),
            a2L: r.web ? has(r.n) ? "\u2713 \u0110\xE3 th\xEAm" : "\uFF0B Th\xEAm" : r.fav ? "\u2605" : "\u2606",
            a2C: r.web ? has(r.n) ? "#7BD88F" : "#FFD08A" : r.fav ? "#FBB040" : "#5E8496",
            a2: r.web ? () => {
              if (has(r.n)) return;
              self.setS("myRadio", mine2.concat([{ name: r.n, url: r.u || "", genre: "", grp: "" }]));
              self.toast("\u0110\xE3 th\xEAm " + r.n + " v\xE0o \u0110\xE0i C\u1EE7a Tom");
            } : () => {
              tcn("mus", JSON.stringify({ cmd: "radioFav", name: r.n }));
              musDrop(o);
              musDrop({ cmd: "radioList", tab: "fav", state: auSt });
            }
          });
          biFoot = (q2 ? "B\u1EA5m t\xEAn \u0111\xE0i \u0111\u1EC3 nghe th\u1EED \xB7 \uFF0B Th\xEAm \u0111\u1EC3 l\u01B0u v\xE0o \u0110\xE0i C\u1EE7a Tom" : biTab === "near" ? "\u0110ang \u1EDF bang " + auSt + " \xB7 g\u1EA7n ch\u1ED7 xe + \u0111\xE0i c\u1EA3 n\u01B0\u1EDBc \xB7 qua v\xF9ng kh\xE1c app g\u1EE3i \xFD \u0111\xE0i, Tom b\u1EA5m m\u1EDBi \u0111\u1ED5i" : "Radio qua m\u1EA1ng \xB7 ~30\u201360 MB/gi\u1EDD") + mbL37;
        } else if (S.src === "podcast" && P) {
          const o = { cmd: "podEps", feed: P.feed, id: P.id, book: !!P.book };
          const L = musReq(o);
          const fl2 = musReq({ cmd: "podList", group: "follow" }) || [];
          const isF = fl2.some((x) => x.feed === P.feed);
          biBack = { label: P.t, run: () => self.setState({ musPod: null, panelAt: Date.now() }) };
          biActs = [
            { label: "\u2B07 T\u1EA3i T\u1EA5t C\u1EA3", run: () => {
              tcn("mus", JSON.stringify({ cmd: "dlAll", feed: P.feed, id: P.id, pod: P.t }));
              self.toast("\u0110ang t\u1EA3i 10 t\u1EADp m\u1EDBi nh\u1EA5t c\u1EE7a " + P.t + "\u2026");
            } },
            { label: isF ? "\u2605 \u0110ang Theo D\xF5i" : "\u2606 Theo D\xF5i", run: () => {
              tcn("mus", JSON.stringify({ cmd: "podFollow", feed: P.feed, id: P.id, t: P.t, s: P.s || "", img: P.img || "" }));
              setTimeout(() => musDrop({ cmd: "podList", group: "follow" }), 300);
            } }
          ];
          rowsRaw = wait(L, "Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c danh s\xE1ch t\u1EADp") || flt(L).map((r) => ({
            t: r.t,
            s: [r.part, r.date, r.dur, r.dl ? "\u0111\xE3 t\u1EA3i" : ""].filter(Boolean).join(" \xB7 "),
            letter: r.dl ? "\u2713" : "P",
            tile: r.dl ? "#1E5A3A" : "#7A4BB5",
            rad: "8px",
            cur: MD && MD.podUrl === r.url,
            run: () => tcn("mus", JSON.stringify({ cmd: "podPlay", url: r.url, t: r.t, pod: P.t, feed: P.feed, book: !!P.book })),
            a2L: r.dl ? "\u2713" : "\u2B07 T\u1EA3i",
            a2C: r.dl ? "#7BD88F" : "#FFD08A",
            a2: () => {
              if (r.dl) return;
              tcn("mus", JSON.stringify({ cmd: "dl", url: r.url, t: r.t, pod: P.t }));
              setTimeout(() => musDrop(o), 15e3);
            }
          }));
          biFoot = "T\u1EADp \u0111\xE3 t\u1EA3i t\u1EF1 xo\xE1 sau 3 ng\xE0y \xB7 \u23EE l\xF9i 15 gi\xE2y \xB7 \u23ED t\u1EDBi 30 gi\xE2y";
        } else if (S.src === "podcast" && biTab === "dl") {
          const o = { cmd: "recs" };
          const L = musReq(o);
          rowsRaw = wait(L, "Ch\u01B0a t\u1EA3i t\u1EADp n\xE0o") || flt(L.filter((r) => r.type === "pod")).map((r) => ({ t: r.t, s: r.s, letter: "\u2713", tile: "#1E5A3A", rad: "8px", run: () => tcn("mus", JSON.stringify({ cmd: "playFile", path: r.path, t: r.t, type: "pod" })), a2L: "\u{1F5D1}", a2C: "#FF9A9E", a2: () => tcn("mus", JSON.stringify({ cmd: "delFile", path: r.path, req: JSON.stringify(o) })) }));
        } else if (S.src === "podcast") {
          const o = biTab === "psearch" ? { cmd: "podList", group: "search", q: q2 } : { cmd: "podList", group: biTab };
          const L = biTab === "psearch" && !q2 ? [] : musReq(o);
          rowsRaw = wait(L, biTab === "psearch" ? "G\xF5 t\xEAn k\xEAnh podcast \u0111\u1EC3 t\xECm" : biTab === "follow" ? "Ch\u01B0a theo d\xF5i k\xEAnh n\xE0o \u2014 m\u1EDF m\u1ED9t k\xEAnh r\u1ED3i b\u1EA5m \u2606 Theo D\xF5i" : "Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c danh m\u1EE5c \u2014 ki\u1EC3m tra m\u1EA1ng") || (biTab === "psearch" ? L : flt(L)).map((r) => ({ t: r.t, s: r.s, letter: ini37(r.t), tile: "#7A4BB5", img: r.img || "", rad: "8px", run: () => self.setState({ musPod: r, mpQ: "", panelAt: Date.now() }) }));
        }
      }
      if (BI && APP) {
        const RK = "tc-recent";
        let RC2 = self.__recent;
        if (!RC2) {
          try {
            RC2 = JSON.parse(localStorage.getItem(RK) || "[]");
          } catch (e) {
            RC2 = [];
          }
          self.__recent = RC2;
        }
        if (MD && MD.builtin) {
          const it = MD.kind === "radio" ? MD.station ? { k: "radio", t: MD.station, s: "Radio", key: "r:" + MD.station } : null : MD.kind === "podcast" ? MD.podUrl ? { k: "podcast", t: MD.title || "Podcast", s: MD.artist || "Podcast", url: MD.podUrl, key: "p:" + MD.podUrl } : null : MD.kind === "track" && MD.mid && MD.title ? { k: "music", t: MD.title, s: MD.artist || "", id: MD.mid, key: "m:" + MD.mid } : null;
          if (it && (!RC2[0] || RC2[0].key !== it.key)) {
            RC2 = [it].concat(RC2.filter((x) => x.key !== it.key)).slice(0, 12);
            self.__recent = RC2;
            try {
              localStorage.setItem(RK, JSON.stringify(RC2));
            } catch (e) {
            }
          }
        }
        const first = (biTabs[S.src] || [[]])[0][0];
        if (!(S.mpQ || "").trim() && biTab === first && !S.musDrill && !S.musPod && !topicList && Array.isArray(rowsRaw)) {
          const mine2 = RC2.filter((x) => x.k === S.src).slice(MD && MD.builtin && MD.kind === S.src ? 1 : 0, 4);
          if (mine2.length) rowsRaw = [{ t: "NGHE TI\u1EBEP", s: "", letter: "", tile: "transparent", rad: "0", hdr: true }].concat(mine2.map((x) => ({
            id: "nt:" + x.key,
            t: x.t,
            s: x.s,
            letter: "\u21BA",
            tile: "#2F5A3A",
            rad: x.k === "radio" ? "50%" : "8px",
            run: () => tcn("mus", JSON.stringify(x.k === "radio" ? { cmd: "radioPlay", name: x.t } : x.k === "podcast" ? { cmd: "podPlay", url: x.url, t: x.t, pod: x.s } : { cmd: "playLib", view: "songs", id: x.id }))
          })), [{ t: S.src === "radio" ? "\u0110\xC0I G\u1EA6N \u0110\xC2Y" : S.src === "podcast" ? "K\xCANH THEO D\xD5I" : "T\u1EA4T C\u1EA2 B\xC0I H\xC1T", s: "", letter: "", tile: "transparent", rad: "0", hdr: true }], rowsRaw);
        }
        if (C2.vnHrRemind !== false) {
          const nd = /* @__PURE__ */ new Date(), mk = nd.toDateString() + nd.getHours() + ":" + nd.getMinutes();
          if (self.__vhM !== mk) {
            self.__vhM = mk;
            const VH = musReq({ cmd: "vnHours" }) || [], hm2 = nd.getHours() * 60 + nd.getMinutes();
            VH.forEach((v) => {
              const m0 = +v.from.split(":")[0] * 60 + +v.from.split(":")[1];
              if (v.days.indexOf(nd.getDay()) >= 0 && m0 - hm2 === 5) {
                const said = nd.toDateString() + v.st;
                if (self.__vhSaid !== said) {
                  self.__vhSaid = said;
                  self.say("N\u0103m ph\xFAt n\u1EEFa c\xF3 ch\u01B0\u01A1ng tr\xECnh ti\u1EBFng Vi\u1EC7t tr\xEAn " + v.st.replace(/\s*\(.*\)/, "") + " l\xFAc " + v.from);
                }
              }
            });
          }
        }
        const qq = (S.mpQ || "").trim();
        if (qq && !(S.src === "radio" && !["mine", "recs", "plog", "vnh"].includes(biTab)) && Array.isArray(rowsRaw) && rowsRaw.filter((r) => !r.hdr).length <= 3) rowsRaw = rowsRaw.concat([{ t: '\u0110ang l\u1ECDc "' + qq + '" \xB7 ' + rowsRaw.filter((r) => !r.hdr && r.run).length + " k\u1EBFt qu\u1EA3", s: "B\u1EA5m \u0111\u1EC3 b\u1ECF l\u1ECDc \xB7 g\xF5 kh\xF4ng d\u1EA5u c\u0169ng \u0111\u01B0\u1EE3c", letter: "\u2715", tile: "#5A4A10", rad: "50%", run: () => self.setState({ mpQ: "", panelAt: Date.now() }) }]);
      }
      const radioRows = (arr) => arr.map(([id, t, sub, letter, tile]) => ({ id, t, s: sub, letter, tile, rad: "50%", isRadio: true }));
      if (!APP && S.src === "radio") rowsRaw = radioRows(tabOk === "near" ? NEAR : tabOk === "fav" ? allRadio.filter((r) => S.favs[r[0]]) : RADIO[tabOk] || []);
      if (!APP && S.src === "podcast") rowsRaw = [1, 2, 3, 4, 5].map((i) => ({ t: "Podcast m\u1EABu " + i, s: tabOk === "pnew" ? "T\u1EADp m\u1EDBi \xB7 " + (20 + i * 7) + " ph" : "\u0110\xE3 theo d\xF5i", letter: "P", tile: "#7A4BB5", rad: "8px" }));
      const maxRows = 99;
      const curT = APP ? S.src === "radio" ? LV.radio && LV.radio.name : MD && MD.title : S.nowT || DEF_NOW[S.src][0];
      const mpOpen = S.mpOpen && !(drive && S.now - S.panelAt > 8e3);
      const mpA = C2.mpAlpha != null ? C2.mpAlpha : 88;
      {
        const lux = LV.lux, now0 = Date.now(), sw = self.__sun || (self.__sun = { on: false, hiAt: 0, loAt: 0 });
        if (C2.sunAuto !== false && lux != null) {
          if (lux > 15e3) {
            sw.loAt = 0;
            if (!sw.hiAt) sw.hiAt = now0;
            if (!sw.on && now0 - sw.hiAt > 5e3) sw.on = true;
          } else if (lux < 6e3) {
            sw.hiAt = 0;
            if (!sw.loAt) sw.loAt = now0;
            if (sw.on && now0 - sw.loAt > 3e4) sw.on = false;
          }
        } else if (C2.sunAuto === false) sw.on = false;
        const sunNow2 = !!C2.sunOn || sw.on;
        if (typeof document !== "undefined" && document.documentElement.classList.contains("sun") !== sunNow2) {
          document.documentElement.classList.toggle("sun", sunNow2);
          if (APP) tcn("bright", sunNow2 && !LV.dex ? "1" : "0");
        }
      }
      if (!self.__menuOut && typeof document !== "undefined") {
        self.__menuOut = 1;
        document.addEventListener("pointerdown", (e) => {
          const t = e.target;
          if (!t || !t.closest) return;
          const st2 = self.state;
          if (!(st2.goMenu || st2.lyOpen || st2.rtAdd || st2.rtMore || st2.srcMenu)) return;
          if (t.closest('[role="menu"]') || t.closest("[aria-expanded]")) return;
          self.setState({ goMenu: false, lyOpen: false, rtAdd: false, rtMore: false, srcMenu: false });
        }, true);
        window.tcBack = () => {
          const st2 = self.state;
          const order = [["dlg", null], ["calOpen", false], ["devOpen", false], ["exitOpen", false], ["goMenu", false], ["lyOpen", false], ["rtAdd", false], ["rtMore", false], ["srcMenu", false], ["mpOpen", false], ["volOpen", false], ["ntOpen", false], ["statsOpen", false], ["goOpen", false], ["idleOn", false]];
          for (const [k, v] of order) if (st2[k]) {
            self.setState({ [k]: v });
            return true;
          }
          return false;
        };
      }
      if (!self.__measure) self.__measure = () => {
        try {
          const sc = window.__stageScale || 1;
          let ch2 = false;
          const el = document.getElementById("tcspp"), bar = document.querySelector(".jbpill");
          if (el) {
            const h = el.offsetHeight, bt = self.__sppBt || (bar && !self.__barCustom && !self.__drag ? Math.round(bar.getBoundingClientRect().top / sc) : 0);
            if (h > 0 && (h !== self.__sppH || bt !== (self.__barTop || 0))) {
              self.__sppH = h;
              self.__barTop = bt;
              ch2 = true;
            }
          }
          const cr = document.getElementById("tcchiprow");
          if (cr && cr.firstElementChild) {
            const wr = cr.firstElementChild, ks = wr.children;
            let w = 0;
            let acc = 0;
            for (let q2 = 0; q2 < ks.length; q2++) {
              const nw = acc + (q2 ? 6 : 0) + ks[q2].getBoundingClientRect().width / sc;
              if (nw > 424) break;
              acc = nw;
              w = Math.ceil(acc) + 2;
            }
            if (w > 0 && Math.abs(w - (self.__chipRowW || 0)) > 0.5) {
              self.__chipRowW = w;
              ch2 = true;
            }
          }
          if (window.NAV && window.NAV.hzHide) window.NAV.hzHide();
          if (ch2 && !self.__layBusy) {
            self.__layBusy = 1;
            self.setState({ layAt: Date.now() });
            self.__layBusy = 0;
          }
        } catch (e) {
        }
      };
      if (typeof requestAnimationFrame !== "undefined") {
        requestAnimationFrame(self.__measure);
        clearTimeout(self.__mT1);
        clearTimeout(self.__mT2);
        self.__mT1 = setTimeout(self.__measure, 180);
        self.__mT2 = setTimeout(self.__measure, 420);
      }
      if (!self.__layIv && typeof setInterval !== "undefined") self.__layIv = setInterval(() => self.__measure && self.__measure(), 700);
      if (!self.__mpOut && typeof document !== "undefined") {
        self.__mpOut = 1;
        document.addEventListener("pointerdown", (e) => {
          if (self.state.mpOpen && e.target && e.target.closest && !e.target.closest("#tcmp, .jbpill")) self.setState({ mpOpen: false });
        }, true);
      }
      const nowOn = !!(BI && APP && MD && MD.builtin && MD.title);
      const nowSt = nowOn && MD.kind === "radio" ? MD.station : "";
      const mpNow = {
        on: nowOn,
        art: MD && MD.art ? MD.art : "",
        artOn: !!(MD && MD.art),
        artOff: !(MD && MD.art),
        title: MD && MD.title || "",
        sub: nowOn ? MD.kind === "radio" ? (MD.now ? "\u266A " + MD.now + " \xB7 " : "") + (MD.station || "Radio") + (MD.behind > 10 ? " \xB7 ch\u1EADm " + Math.floor(MD.behind / 60) + ":" + String(MD.behind % 60).padStart(2, "0") + " so v\u1EDBi tr\u1EF1c ti\u1EBFp" : " \xB7 TR\u1EF0C TI\u1EBEP") : MD.artist || "" : "",
        /* 0.9.37 (#463) */
        backOn: !!(nowOn && MD.kind === "radio" && MD.canBack),
        liveOn: !!(nowOn && MD.kind === "radio" && MD.canBack && MD.behind > 10),
        back30: () => tcn("mus", JSON.stringify({ cmd: "back30" })),
        live: () => tcn("mus", JSON.stringify({ cmd: "live" })),
        playL: MD && MD.playing ? "\u23F8 D\u1EEBng" : "\u25B6 Ph\xE1t",
        play: () => tcn("mus", JSON.stringify({ cmd: "toggle" })),
        prev: () => tcn("mus", JSON.stringify({ cmd: MD && MD.kind === "podcast" ? "skip" : "prev", ms: -15e3 })),
        next: () => tcn("mus", JSON.stringify({ cmd: MD && MD.kind === "podcast" ? "skip" : "next", ms: 3e4 })),
        prevL: MD && MD.kind === "podcast" ? "\u23EA 15 gi\xE2y" : MD && MD.kind === "radio" ? "\u23EE \u0110\xE0i tr\u01B0\u1EDBc" : "\u23EE B\xE0i tr\u01B0\u1EDBc",
        nextL: MD && MD.kind === "podcast" ? "30 gi\xE2y \u23E9" : MD && MD.kind === "radio" ? "\u0110\xE0i k\u1EBF \u23ED" : "B\xE0i k\u1EBF \u23ED",
        heartOn: !!nowSt,
        heart: () => {
          tcn("mus", JSON.stringify({ cmd: "radioFav", name: nowSt }));
          musDrop({ cmd: "radioList", tab: "fav", state: auSt });
          self.toast("\u0110\xE3 \u0111\u1ED5i Y\xEAu Th\xEDch: " + nowSt);
        },
        recOn: !!nowSt,
        recL: MD && MD.rec ? "\u23F9 Ng\u01B0ng th\xE2u" : "\u23FA Th\xE2u",
        rec: () => tcn("mus", JSON.stringify({ cmd: "rec" })),
        logL: "\u{1F4CB} Nh\u1EADt K\xFD",
        log: () => self.setState({ mpTab: "plog", musDrill: null, musPod: null, panelAt: Date.now() })
      };
      const boostKey = () => !MD ? "m" : MD.kind === "radio" ? "r:" + (MD.station || MD.title || "") : MD.kind === "podcast" ? "p:" + (MD.artist || MD.title || "") : "m";
      const boostEff = () => {
        const per = C2.boostPer || {}, k = boostKey();
        return per[k] != null ? per[k] : C2.boostMus || 100;
      };
      if (APP) {
        const bm = boostEff(), bn = C2.boostNav || 100, ba = C2.boostAs || 100, sig = bm + "/" + bn + "/" + ba;
        if (sig !== self.__boostSig) {
          self.__boostSig = sig;
          tcn("mus", JSON.stringify({ cmd: "boost", music: bm, nav: bn, asst: ba }));
        }
      }
      if (APP) {
        const want = C2.waveBeat !== false && !drive && !!(MD && MD.playing) && (C2.mpWave || "silk") !== "off" && C2.vizOn !== false;
        if (want !== self.__beatOn) {
          self.__beatOn = want;
          tcn("mus", JSON.stringify({ cmd: "beat", on: want }));
        }
      }
      const gridA37 = (() => {
        if (!(BI && APP) || S.musPod || S.musDrill) return "0";
        const ok = S.src === "radio" ? ["plog", "recs", "vnh"].indexOf(biTab) < 0 : S.src === "podcast" ? ["minep", "topics", "psearch"].indexOf(biTab) >= 0 || (biTopics.podcast || []).some((t) => t[0] === biTab) : false;
        if (!ok) return "0";
        const w = Math.max(drive ? 470 : 440, Math.min(760, (window.__stageW || 1280) - 520));
        return drive ? "2" : w >= 700 ? "4" : w >= 520 ? "3" : "2";
      })();
      const mp = {
        now: mpNow,
        open: mpOpen,
        touch: () => self.setState({ panelAt: Date.now() }),
        close: () => self.setState({ mpOpen: false }),
        /* 0.9.33 (#385): a bigger panel — about two thirds of the screen tall, ~760 wide; never over the top bars, the right buttons or the speed panel */
        w: Math.max(drive ? 470 : 440, Math.min(760, (window.__stageW || 1280) - 520)),
        h: Math.max((drive ? 350 : 340) + (nowOn ? 112 : 0), Math.min(620, (window.__stageH || 720) - 220)),
        alpha: (mpA / 100).toFixed(2),
        alphaV: mpA,
        setAlpha: (e) => self.setS("mpAlpha", +e.target.value),
        /* 0.9.32 (#370): no back button row — tap the lit tab again to go back; the search box says where you are */
        backOn: biActs.length > 0,
        backL: biBack ? biBack.label : "",
        back: biBack ? biBack.run : () => {
        },
        backShow: false,
        acts: biBack || biActs.length ? biActs : [],
        searchOn: BI ? biSearch : true,
        footOn: !drive,
        srcs: [["music", "Nh\u1EA1c"], ["radio", "Radio"], ["podcast", "Podcast"]].map(([k, label]) => {
          const on = S.src === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
            if (APP && k === "podcast" && !BI) 0;
            self.setState({ src: k, mpTab: BI && k === "radio" ? auSt === "SA" ? "adl" : "mel" : (BI ? biTabs : TABS)[k][0][0], nowT: "", nowS: "", mpQ: "", musDrill: null, musPod: null, panelAt: Date.now() });
          } };
        }),
        srcNote: S.src === "music" ? APP ? "Ngu\u1ED3n: " + (MD && MD.app || "app nh\u1EA1c \u0111ang ph\xE1t") : "Ngu\u1ED3n: Tom's Car" : S.src === "radio" ? "Radio qua m\u1EA1ng \xB7 ~30\u201360 MB/gi\u1EDD" : "Podcast",
        tabs: BI ? biTabs[S.src].map(([k, label]) => {
          const on = biTab === k || topicTab === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
            if (on && biBack) {
              biBack.run();
              return;
            }
            if (k === "recs" || k === "dl") musDrop({ cmd: "recs" });
            self.setState({ mpTab: k, musDrill: null, musPod: null, mpQ: "", musQAt: k === "queue" ? Date.now() : S.musQAt, panelAt: Date.now() });
          } };
        }) : TABS[S.src].map(([k, label]) => {
          const on = tabOk === k;
          return { label, on: on ? "true" : "false", bg: on ? ON.bg : OFF.bg, fg: on ? ON.fg : OFF.fg, pick: () => {
            if (k === "radio") self.setState({ src: "radio", mpTab: "near", panelAt: Date.now() });
            else self.setState({ mpTab: k, panelAt: Date.now() });
          } };
        }),
        /* 0.9.37 (#467): a grid of station / channel cards — 4 across when parked, 2 big ones while driving */
        gridA: gridA37,
        searchPh: drive ? 'Kho\xE1 g\xF5 khi xe ch\u1EA1y \u2014 n\xF3i "Hey Tom, ph\xE1t\u2026"' : biBack ? "\u{1F50E} T\xECm trong " + String(biBack.label).replace(/^←\s*Chủ Đề\s*·\s*/, "") : S.src === "radio" ? "T\xECm \u0111\xE0i" : S.src === "podcast" ? "T\xECm podcast" : "T\xECm b\xE0i, ngh\u1EC7 s\u0129",
        q: S.mpQ || "",
        setQ: (e) => self.setState({ mpQ: e.target.value, panelAt: Date.now() }),
        searchBg: drive ? "#0A1822" : "#0D2C40",
        regionOn: !BI && S.src === "radio" && tabOk === "near",
        regionL: APP ? "V\xF9ng hi\u1EC7n t\u1EA1i: " + (S.radioLists && S.radioLists.region || LV.place && LV.place.suburb || "\u2026") + " (theo GPS) \xB7 T\u1EF1 \u0111\u1ED5i \u0111\xE0i theo v\xF9ng: M\u1EDF" : "V\xF9ng hi\u1EC7n t\u1EA1i: " + regName + " (theo GPS \xB7 m\u1EABu) \xB7 T\u1EF1 \u0111\u1ED5i \u0111\xE0i theo v\xF9ng: M\u1EDF",
        rows: rowsRaw.slice(0, BI && S.mpTab === "lyr" ? 99 : maxRows).map((r) => {
          const cur = r.cur != null ? r.lyr ? r.cur : r.cur && playing : playing && r.t === curT;
          return Object.assign({ isRadio: false, id: "", img: "" }, r, { imgOn: !!r.img, imgOff: !r.img, tileShow: r.lyr ? "none" : "flex", fg: r.lyr ? cur ? "#FBB040" : "#CFE6EE" : "#E8F1F5", align: r.lyr ? "center" : "left", ws: r.lyr ? "normal" : "nowrap", a2On: !!r.a2, isRadio: BI ? false : !!r.isRadio, curA: cur && !r.lyr ? "1" : "0", flatA: r.hdr || r.lyr ? "1" : "0", hdrA: r.hdr ? "1" : "0", bg: r.hdr || r.lyr ? "transparent" : cur ? "rgba(251,176,64,0.14)" : "rgba(13,44,64,0.55)", st: cur && !r.lyr ? "\u0110ANG PH\xC1T" : "", stC: "#FFD08A", play: r.run ? () => {
            r.run();
            self.setState({ panelAt: Date.now() });
          } : r.hdr ? () => {
          } : r.retry ? () => {
            self.setS("musicApp", "builtin");
            self.toast("Ngu\u1ED3n nh\u1EA1c: Tom\u2019s Car (c\xF3 s\u1EB5n)");
            self.setState({ panelAt: Date.now() });
          } : r.jb ? () => {
            tcn("media", "jb:" + JSON.stringify(r.jb));
            self.setState({ panelAt: Date.now() });
          } : r.open ? () => tcn(S.src === "podcast" ? "openApp" : "openMedia", S.src === "podcast" ? "podcast" : "") : r.qid != null ? () => tcn("media", "queue:" + r.qid) : play(r.t, r.isRadio ? "Radio \xB7 tr\u1EF1c ti\u1EBFp" : r.s, r.isRadio ? "radio" : S.src, r.url), favOn: S.favs[r.id] ? "true" : "false", favC: S.favs[r.id] ? "#FBB040" : "#5E8496", fav: () => self.setState({ favs: Object.assign({}, S.favs, { [r.id]: !S.favs[r.id] }), panelAt: Date.now() }) });
        }),
        fs: drive ? 18 : 15,
        rowPad: drive ? "10px 8px" : "6px 8px",
        foot: BI ? biFoot || (S.src === "music" ? "Nh\u1EA1c trong m\xE1y \xB7 n\xFAt tr\xEAn v\xF4 l\u0103ng, tai nghe v\xE0 m\xE0n h\xECnh kho\xE1 \u0111\u1EC1u \u0111i\u1EC1u khi\u1EC3n \u0111\u01B0\u1EE3c" : S.src === "podcast" ? "B\u1EA5m v\xF4 k\xEAnh \u0111\u1EC3 xem t\u1EADp \xB7 \u2B07 T\u1EA3i t\u1EEBng t\u1EADp ho\u1EB7c \u2B07 T\u1EA3i T\u1EA5t C\u1EA3 (10 t\u1EADp m\u1EDBi nh\u1EA5t) \xB7 t\u1EF1 xo\xE1 sau 3 ng\xE0y" : "Radio qua m\u1EA1ng") : drive ? "Xe \u0111ang ch\u1EA1y: ch\u1EEF to, t\u1ED1i \u0111a 6 d\xF2ng, t\u1EF1 \u0111\xF3ng sau 8 gi\xE2y kh\xF4ng \u0111\u1EE5ng." : S.src === "music" ? 'Tom\'s Car: \u0111\u1EE7 c\xE1c tab. Spotify / YouTube Music: ch\u1EC9 th\u1EA5y h\xE0ng ch\u1EDD n\u1EBFu app cho ph\xE9p, c\xF2n l\u1EA1i c\xF3 n\xFAt "M\u1EDF trong \u2026".' : S.src === "radio" ? 'M\u1EA5t s\xF3ng (vd Kaniva \u2192 Keith) app s\u1EBD h\u1ECFi: "Chuy\u1EC3n sang nh\u1EA1c trong m\xE1y?"' : "Podcast l\u1EA5y t\u1EEB Tom\u2019s Jukebox \xB7 \u23EE l\xF9i 15 gi\xE2y \xB7 \u23ED t\u1EDBi 30 gi\xE2y."
      };
      const sayV = (t, sens) => {
        self.setState({ va: false });
        self.say(t, sens);
      };
      const findContact = (name) => {
        const all = (S.calls || []).concat(S.msgs || []);
        const n = (name || "").trim().toLowerCase();
        return all.find((r) => (r[0] || "").toLowerCase().indexOf(n) >= 0);
      };
      const CMDS = [
        { t: "T\xECm tr\u1EA1m x\u0103ng g\u1EA7n nh\u1EA5t", re: /(tr[aạ]m x[aă]ng|đổ x[aă]ng|petrol|fuel|servo|gas station)/, run: () => {
          self.setState({ va: false, scr: "search", cat: "fuel" });
          if (APP && window.tcFindPlaces) window.tcFindPlaces("fuel");
          self.say("D\u1EA1, \u0111ang t\xECm tr\u1EA1m x\u0103ng g\u1EA7n nh\u1EA5t");
        } },
        { t: "McDonald's g\u1EA7n nh\u1EA5t", re: /(mc ?donald|mác đô|macca)/, run: () => {
          self.setState({ va: false, scr: "search", cat: "mcd" });
          if (APP && window.tcFindPlaces) window.tcFindPlaces("mcd");
          self.say("D\u1EA1, \u0111ang t\xECm McDonald's");
        } },
        { t: "C\xF2n bao xa", re: /(bao xa|còn bao nhiêu|how far|bao lâu|how long)/, run: () => sayV("D\u1EA1, c\xF2n " + (TOTAL - pos) + " c\xE2y s\u1ED1, t\u1EDBi " + (isGo ? TO : FROM) + " kho\u1EA3ng " + fmt(endMin, inSA(TOTAL))) },
        { t: "B\xE0i k\u1EBF", re: /(bài kế|bài tiếp|bài sau|next|qua bài|chuyển bài)/, run: () => {
          tcn("media", "next");
          sayV("D\u1EA1");
        } },
        { t: "B\xE0i tr\u01B0\u1EDBc", re: /(bài trước|lùi bài|quay lại bài|previous)/, run: () => {
          tcn("media", "prev");
          sayV("D\u1EA1");
        } },
        { t: "L\u1EDBn ti\u1EBFng", re: /(lớn tiếng|to lên|lớn lên|tăng âm|vặn to|volume up|louder|turn it up)/, run: () => {
          tcn("media", "volup");
          tcn("media", "volup");
          sayV("D\u1EA1");
        } },
        { t: "Nh\u1ECF ti\u1EBFng", re: /(nhỏ tiếng|nhỏ lại|nhỏ xuống|giảm âm|vặn nhỏ|volume down|quieter|turn it down)/, run: () => {
          tcn("media", "voldown");
          tcn("media", "voldown");
          sayV("D\u1EA1");
        } },
        { t: "Nh\u1EAFc gi\u1EDD \u0111\u1EADu xe", re: /(nhắc|hẹn) (giờ )?đậu xe (?:trong )?(nửa tiếng|30 phút|\d+ ?(?:tiếng|giờ|p))|^(\d)p$/, run: (m) => {
          const raw2 = (m[3] || (m[4] ? m[4] + " ti\u1EBFng" : "")).toLowerCase();
          const mins = /nửa|30/.test(raw2) ? 30 : (parseInt(raw2, 10) || 1) * 60;
          self.setState({ va: false });
          if (window.NAV && NAV.parkRemind && NAV.hist && NAV.hist.park) {
            NAV.parkRemind(mins);
            sayV("D\u1EA1, " + (mins < 60 ? "n\u1EEDa ti\u1EBFng" : mins / 60 + " ti\u1EBFng") + ", m\xECnh nh\u1EAFc tr\u01B0\u1EDBc 10 ph\xFAt");
          } else sayV("D\u1EA1, ch\u01B0a c\xF3 ch\u1ED7 \u0111\u1EADu xe \u2014 b\u1EA5m Xe \u0111\u1EADu \u1EDF \u0111\xE2y tr\u01B0\u1EDBc nha");
        } },
        { t: "\xC2m l\u01B0\u1EE3ng m\u1EB7c \u0111\u1ECBnh", re: /(âm lượng|volume|tiếng) (mặc định|bình thường|về 100)|(tắt|bỏ) tăng âm|reset (the )?volume/, run: () => {
          self.setState({ va: false });
          self.boostReset();
          sayV("D\u1EA1, \xE2m l\u01B0\u1EE3ng v\u1EC1 m\u1EB7c \u0111\u1ECBnh r\u1ED3i");
        } },
        { t: "Ban ng\xE0y / ban \u0111\xEAm", re: /^(chế độ |màu |giao diện )?(ban ngày|ban đêm)( đi)?$|^(chế độ|màu) (ngày đêm )?tự động$|^(day|night) mode$/, run: (m) => {
          const x = /ngày|day/.test(m[0]) ? "day" : /đêm|night/.test(m[0]) ? "night" : "auto";
          self.setState({ va: false });
          self.setS("dayNight", x);
          sayV(x === "day" ? "D\u1EA1, lu\xF4n ban ng\xE0y" : x === "night" ? "D\u1EA1, lu\xF4n ban \u0111\xEAm" : "D\u1EA1, t\u1EF1 \u0111\u1ED5i ng\xE0y \u0111\xEAm");
        } },
        { t: "\u0110\u1ED5i giao di\u1EC7n", re: /((đổi|mở|chọn|thay) (kiểu )?giao diện|change (the )?theme|open themes?)/, run: () => {
          self.setState({ va: false, scr: "settings", grp: "gd" });
          self.say("D\u1EA1, m\u1EDF C\xE0i \u0110\u1EB7t giao di\u1EC7n n\xE8");
        } },
        // 0.9.20 (#220): mark a moment while driving; open or send a trip by voice
        { t: "B\u1EA3n \u0111\u1ED3 sai", re: /(bản đồ sai|map sai|báo sai đường|map is wrong)/, run: () => {
          self.setState({ va: false, dlg: "mapbad" });
          sayV("D\u1EA1, sai ch\u1ED7 n\xE0o Tom?");
        } },
        { t: "\u0110\xE1nh d\u1EA5u", re: /(đánh dấu|danh dau|ghi lại chỗ này|mark this|bookmark)/, run: () => {
          if (window.NAV) window.NAV.mark("voice");
          self.toast("\u2691 \u0110\xE3 \u0111\xE1nh d\u1EA5u ch\u1ED7 n\xE0y");
          sayV("D\u1EA1, \u0111\xE3 \u0111\xE1nh d\u1EA5u");
        } },
        { t: "Chuy\u1EBFn \u0111i h\xF4m qua", re: /((chuyến đi|chuyến xe) (hôm|về|lúc|mới|vừa|gần)|(gửi|gởi|mở|xem) (lại )?chuyến|(send|open|show) .*\btrip (from )?(yesterday|today|home))/, run: (mm2, txt) => {
          const NVt = window.NAV, all = NVt && NVt.tripMeta || [], t = String(txt || mm2 && mm2.input || "").toLowerCase();
          const day2 = (k) => {
            const a = new Date(Date.now() - k * 864e5);
            a.setHours(0, 0, 0, 0);
            return +a;
          };
          const lo = /hôm qua|yesterday/.test(t) ? day2(1) : /hôm nay|today/.test(t) ? day2(0) : 0, hi = /hôm qua|yesterday/.test(t) ? day2(0) : 9e15, home = /về nhà|home/.test(t);
          const m = all.filter((x) => x.t0 >= lo && x.t0 < hi && (!home || x.to && x.to.name === "Nh\xE0"));
          if (!m.length) {
            sayV("D\u1EA1, kh\xF4ng th\u1EA5y chuy\u1EBFn n\xE0o nh\u01B0 v\u1EADy");
            self.openTrips();
            return;
          }
          if (/gửi|gởi|send|share/.test(t)) {
            const id = m[0].t0, d0 = new Date(id), v = window.TC_VERSION || "";
            NVt.tripExport([id], { app: v }).then((tx2) => tcn("sharefile", JSON.stringify({ name: "TomsCar-chuyen-di-" + d0.getFullYear() + p2(d0.getMonth() + 1) + p2(d0.getDate()) + "-" + p2(d0.getHours()) + p2(d0.getMinutes()) + ".json", subject: "Chuy\u1EBFn \u0111i Tom's Car " + v, text: tx2 })));
            sayV("D\u1EA1, \u0111ang g\u1EEDi chuy\u1EBFn l\xFAc " + d0.getHours() + " gi\u1EDD " + d0.getMinutes());
            self.setState({ va: false });
            return;
          }
          self.setState({ va: false });
          self.openTrips(home ? "Nh\xE0" : "", m[0].t0);
          sayV("D\u1EA1, \u0111\xE2y l\xE0 chuy\u1EBFn \u0111i");
        } },
        { t: "T\u1EAFt nh\u1EA1c", re: /((tắt|dừng|ngưng|ngừng|thôi) ?(nhạc|bài|hát|đài|radio|phát)|^(tắt|dừng|ngưng|ngừng|pause|stop)$|stop (the )?music|pause music)/, run: () => {
          if (BI) tcn("media", "pause");
          else if (S.src === "radio") tcn("radio", "stop");
          else tcn("media", "pause");
          sayV("D\u1EA1, \u0111\xE3 t\u1EAFt");
        } },
        { t: "B\u1EADt playlist \u2026", re: /(bật|mở|phát|cho (?:mình |tui |tôi |em )?nghe|nghe|chơi) (playlist|danh sách|album|ca sĩ|nghệ sĩ|nhạc của|bài hát|bài) (.+)$/, run: (m) => {
          if (BI) {
            self.setState({ va: false, src: "music" });
            tcn("mus", JSON.stringify({ cmd: "voice", kind: "music", q: /^(hát|nhạc|nhạc đi|đi|lên)$/.test(m[3].trim()) ? "" : m[3].trim(), req: "v" }));
            return;
          }
          if (/^(hát|nhạc|nhạc đi|đi|lên)$/.test(m[3].trim())) {
            self.setState({ src: "music" });
            tcn("media", "play");
            return sayV("D\u1EA1, ph\xE1t nh\u1EA1c n\xE8");
          }
          const k = /playlist|danh sách/.test(m[2]) ? "playlist" : /album/.test(m[2]) ? "album" : /ca sĩ|nghệ sĩ|nhạc của/.test(m[2]) ? "artist" : "search";
          self.setState({ src: "music" });
          tcn("media", "jb:" + JSON.stringify({ kind: k, name: m[3] }));
          sayV("D\u1EA1, \u0111ang m\u1EDF " + m[3]);
        } },
        { t: "Tr\u1ED9n b\xE0i", re: /(trộn bài|ngẫu nhiên|shuffle)/, run: () => {
          self.setState({ src: "music" });
          if (BI) tcn("mus", JSON.stringify({ cmd: "playLib", view: "songs", shuffle: true }));
          else tcn("media", "jb:" + JSON.stringify({ kind: "shuffle", name: "" }));
          sayV("D\u1EA1, ph\xE1t ng\u1EABu nhi\xEAn");
        } },
        { t: "B\u1EADt nh\u1EA1c", re: /((bật|mở|phát|chơi|cho (?:mình |tui |tôi |em )?nghe|nghe) ?(nhạc|bài hát|bài|music)|^play|play music|resume|tiếp tục (phát|nghe|nhạc)|^(bật|mở) lên$)/, run: () => {
          self.setState({ src: "music" });
          tcn("media", "play");
          sayV("D\u1EA1, ph\xE1t nh\u1EA1c n\xE8");
        } },
        { t: "Nghe podcast \u2026", re: /(nghe|mở|bật|phát) ?(podcast|pót ?cát|bót ?cát)(?: (?:của |kênh )?(.+))?$/, run: (m) => {
          if (!BI) {
            self.setState({ va: false, src: "podcast", mpOpen: true, panelAt: Date.now() });
            return self.say("D\u1EA1, m\u1EDF danh s\xE1ch podcast");
          }
          self.setState({ va: false, src: "podcast" });
          tcn("mus", JSON.stringify({ cmd: "voice", kind: "podcast", q: (m[3] || "").replace(/(mới nhất|tập mới)/g, "").trim(), req: "v" }));
        } },
        { t: "M\u1EDF \u0111\xE0i \u2026", re: /(mở|bật|nghe|phát) (đài|radio|kênh) (?!vùng này|gần đây|địa phương)(.+)$/, run: (m) => {
          if (!BI) return CMDS.find((x) => x.t === "Nghe \u0111\xE0i v\xF9ng n\xE0y").run(m);
          self.setState({ va: false, src: "radio" });
          tcn("mus", JSON.stringify({ cmd: "voice", kind: "radio", q: m[3].trim(), req: "v" }));
        } },
        { t: "Th\xE2u \u0111\xE0i", re: /(thâu|ghi âm|thu âm) (đài|radio)/, run: () => {
          if (BI) {
            tcn("mus", JSON.stringify({ cmd: "rec" }));
            sayV("D\u1EA1");
          } else sayV("D\u1EA1, ch\u1EC9 th\xE2u \u0111\u01B0\u1EE3c khi nghe radio trong Tom\u2019s Car");
        } },
        { t: "Nghe \u0111\xE0i v\xF9ng n\xE0y", re: /(đài|radio|ra đi ô)/, run: () => {
          if (BI) {
            self.setState({ va: false, src: "radio", mpOpen: true, mpTab: "near", panelAt: Date.now() });
            const L = (self.state.musL || {})[JSON.stringify({ cmd: "radioList", tab: "near", state: auSt })];
            const n2 = L && L[0];
            if (n2) tcn("mus", JSON.stringify({ cmd: "radioPlay", name: n2.n }));
            return self.say(n2 ? "D\u1EA1, \u0111ang m\u1EDF " + n2.n : "D\u1EA1, m\u1EDF danh s\xE1ch \u0111\xE0i v\xF9ng n\xE0y");
          }
          self.setState({ va: false, src: "radio", mpOpen: true, mpTab: "near", panelAt: Date.now() });
          const n = S.radioLists && S.radioLists.near && S.radioLists.near[0] || null;
          if (APP && n) tcn("radio", JSON.stringify({ url: n.url, name: n.name }));
          self.say(n ? "D\u1EA1, \u0111ang m\u1EDF " + n.name : "D\u1EA1, m\u1EDF danh s\xE1ch \u0111\xE0i v\xF9ng n\xE0y");
        } },
        { t: "B\u1EADt ri\xEAng t\u01B0", re: /(riêng tư|privacy)/, run: () => {
          self.setS("privacy", !/tắt/.test(S.vaHeard || ""));
          sayV("D\u1EA1, \u0111\xE3 " + (/tắt/.test(S.vaHeard || "") ? "t\u1EAFt" : "b\u1EADt") + " Ch\u1EBF \u0110\u1ED9 Ri\xEAng T\u01B0");
        } },
        { t: "D\u1ECBu m\u1EAFt", re: /(dịu mắt|tối màn hình|calm mode|dim)/, run: () => {
          self.setS("calm", true);
          sayV("D\u1EA1, \u0111\xE3 b\u1EADt D\u1ECBu M\u1EAFt");
        } },
        { t: "\u0110\u1ECDc tin nh\u1EAFn", re: /(đọc tin|tin nhắn|read message)/, run: () => {
          if (priv) return sayV("\u0110ang b\u1EADt Ri\xEAng T\u01B0 n\xEAn kh\xF4ng \u0111\u1ECDc tin nh\u1EAFn");
          const n0 = S.nmsg, m = (S.msgs || [])[0];
          sayV(n0 && (!m || n0.at >= (m[4] || 0)) ? (priv ? "Tin nh\u1EAFn m\u1EDBi: " : n0.who + " nh\u1EAFn: ") + n0.text : m ? (priv ? "Tin nh\u1EAFn m\u1EDBi: " : m[0] + " nh\u1EAFn: ") + m[3] : "D\u1EA1, kh\xF4ng c\xF3 tin nh\u1EAFn m\u1EDBi", true);
        } },
        { t: "\u0110\u1ED5i \u0111\u01B0\u1EDDng", re: /^(đổi|đổi đi|đổi đường|ừ đổi|switch)$|(đổi|tránh) (đường|qua đường)/, run: () => {
          const h = window.NAV && window.NAV.hz;
          if (h && h.offer) {
            self.setState({ va: false });
            window.NAV.hzAccept();
            return;
          }
          return self.say("D\u1EA1, ch\u01B0a c\xF3 \u0111\u01B0\u1EDDng n\xE0o \u0111\u1EC3 \u0111\u1ED5i");
        } },
        { t: "D\u1EEBng ch\u1EC9 \u0111\u01B0\u1EDDng", re: /(dừng|tắt|thôi|huỷ|hủy|ngưng) (chỉ đường|dẫn đường|đường đi|lộ trình)|stop navigation/, run: () => {
          self.setState({ va: false, wp: [] });
          if (NV) NV.stop();
        } },
        { t: "Nghe m\xE1y", re: /^(nghe|nghe máy|nghe máy đi|bắt máy|answer)$/, run: () => {
          tcn("call", "answer");
          self.setState({ va: false });
        } },
        { t: "T\u1EEB ch\u1ED1i", re: /^(từ chối|decline|không nghe)/, run: () => {
          tcn("call", "decline:" + (C2.autoSms ? 1 : 0));
          self.setState({ va: false });
        } },
        { t: "G\u1ECDi \u2026", re: /^(gọi|call) (.+)$/, run: (m) => {
          const c = findContact(m[2]);
          if (c && c[5]) {
            self.setState({ va: false });
            self.say("D\u1EA1, \u0111ang g\u1ECDi " + (priv ? "ng\u01B0\u1EDDi \u0111\xE3 ch\u1ECDn" : c[0]), true);
            tcn("call", "dial:" + c[5]);
          } else {
            tcn("call", "dialName:" + m[2]);
            sayV("D\u1EA1, \u0111ang t\xECm " + m[2] + " trong danh b\u1EA1", true);
          }
        } },
        { t: "Xe t\xF4i \u1EDF \u0111\xE2u?", re: /(xe (tôi|tui|mình|em) (ở|đậu|nằm) đâu|đậu xe ở đâu|where.*(car|park)|my car)/, run: () => {
          const pk = window.NAV && window.NAV.hist.park;
          self.setState({ va: false, scr: "home", goOpen: true });
          if (pk) {
            window.NAV.flyTo([pk.lat, pk.lon], 17);
            sayV("D\u1EA1, xe \u0111\u1EADu \u1EDF " + (pk.name || "ch\u1ED7 \u0111\xE1nh d\u1EA5u tr\xEAn b\u1EA3n \u0111\u1ED3"));
          } else sayV("D\u1EA1, m\xECnh ch\u01B0a ghi ch\u1ED7 \u0111\u1EADu xe n\xE0o");
        } },
        { t: "Ch\u1EC9 \u0111\u01B0\u1EDDng t\u1EDBi \u2026", re: /(chỉ đường|dẫn đường|đi tới|đi đến|navigate|take me|drive|directions|go)( tới| đến| to)? (.+)$/, run: (m) => {
          const q2 = m[3];
          const NV2 = window.NAV, ll = LV.lat != null ? [LV.lat, LV.lon] : null;
          if (!NV2 || !ll) {
            tcn("nav", q2);
            sayV("D\u1EA1, \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng t\u1EDBi " + q2);
            return;
          }
          if (/^(nhà|về nhà|home)$/.test(q2.trim()) && window.tcHome && window.tcHome()) {
            const h = window.tcHome();
            self.setState({ va: false, scr: "home", wp: [{ name: "Nh\xE0", lat: h.lat, lon: h.lon }] });
            NV2.startTo({ name: "Nh\xE0", lat: h.lat, lon: h.lon });
            return;
          }
          sayV("D\u1EA1, \u0111ang t\xECm " + q2);
          NV2.search(q2, ll, (r) => {
            const p0 = r && r[0];
            if (!p0) {
              sayV("D\u1EA1, m\xECnh kh\xF4ng t\xECm th\u1EA5y " + q2);
              return;
            }
            const w = { name: p0.name, lat: p0.lat, lon: p0.lon, logo: p0.logo || "" };
            self.setState({ va: false, scr: "home", wp: [w] });
            NV2.startTo(w);
          });
        } },
        { t: "Ch\u1EB7ng k\u1EBF ti\u1EBFp", re: /(chặng kế|ghé chỗ kế|next stop)/, run: () => {
          const nx = list[nextIdx];
          if (nx) {
            tcn("nav", nx.addr || ADDR[nx.name] || nx.name);
            sayV("D\u1EA1, \u0111ang ch\u1EC9 \u0111\u01B0\u1EDDng t\u1EDBi " + nx.name);
          } else sayV("D\u1EA1, h\u1EBFt ch\u1EB7ng gh\xE9 r\u1ED3i");
        } }
      ];
      self._cmds = CMDS;
      const va = {
        on: S.va,
        close: () => {
          self.setState({ va: false });
          tcn("voice", "stop");
        },
        title: S.vaHint || "\u0110ang nghe\u2026 n\xF3i l\u1EC7nh",
        heard: S.vaHeard,
        heardOn: !!S.vaHeard,
        hint: APP ? "V\xED d\u1EE5 l\u1EC7nh (b\u1EA5m th\u1EED \u0111\u01B0\u1EE3c):" : "B\u1EA5m th\u1EED m\u1ED9t l\u1EC7nh m\u1EABu (b\u1EA3n th\u1EADt th\xEC n\xF3i):",
        cmds: CMDS.slice(0, 8).map((c) => ({ t: c.t, run: () => c.run([c.t, "", c.t, c.t]) }))
      };
      const IT = [
        ["M\xE0n h\xECnh ch\xE0o \u2192 Gi\u1EDBi Thi\u1EC7u t\u1EF1 v\xE0o M\xE0n H\xECnh Ch\xEDnh", "M\u1EDF L\u1EA1i App", "home"],
        ['"M\u01B0a xx%" kh\xF4ng b\u1ECB c\u1EAFt (b\u1ECF n\xFAt \u24D8)', "M\xE0n H\xECnh Ch\xEDnh", "home"],
        ["D\u1EDDi g\u01B0\u01A1ng camera sau xu\u1ED1ng d\u01B0\u1EDBi thanh tr\xEAn", "M\xE0n H\xECnh Ch\xEDnh", "home"],
        ["Icon C\xE0i \u0110\u1EB7t b\xE1nh r\u0103ng r\xF5, to h\u01A1n", "M\xE0n H\xECnh Ch\xEDnh", "home"],
        ['Thanh nh\u1EA1c: "Ch\u01B0a ph\xE1t nh\u1EA1c" + nh\u1EAFc c\u1EA5p quy\u1EC1n', "M\xE0n H\xECnh Ch\xEDnh", "home"],
        ["Nh\u1EDB m\u1ECDi l\u1EF1a ch\u1ECDn; m\u1EDF app v\xE0o th\u1EB3ng M\xE0n H\xECnh Ch\xEDnh", "C\xE0i \u0110\u1EB7t \u2192 Chung", "settings"],
        ['B\u1ECF Workspace m\u1EABu; "+ T\u1EA1o Workspace \u0110\u1EA7u Ti\xEAn"; \xF4 "M\u1EDF Road Trip"', "M\xE0n H\xECnh Ch\xEDnh", "home"],
        ["N\xFAt Tho\xE1t \u23FB: Tho\xE1t h\u1EB3n / Ch\u1EA1y n\u1EC1n / H\u1EE7y", "M\xE0n H\xECnh Ch\xEDnh", "home"],
        ["M\u01B0a h\u1EA1t li ti, gi\u1ECDt tr\xEAn k\xEDnh, xe ch\u1EA1y t\u1EF1 t\u1EAFt, c\xF4ng t\u1EAFc", "M\xE0n H\xECnh Ch\xEDnh + \u0110ang Ch\u1EA1y", "home"],
        ["C\xE0i \u0110\u1EB7t to\xE0n trang Neon, 8 nh\xF3m, \u2713/\u26A0", "C\xE0i \u0110\u1EB7t", "settings"],
        ["L\xE0m m\u1EDD thanh d\u01B0\u1EDBi + thanh nh\u1EA1c (ri\xEAng), t\u1EF1 m\u1EDD 5 gi\xE2y", "M\xE0n H\xECnh Ch\xEDnh / C\xE0i \u0110\u1EB7t \u2192 Giao Di\u1EC7n", "home"],
        ["Workspace DeX ph\xF3ng to h\u1EBFt m\xE0n h\xECnh + d\u1EA3i Tom\u2019s Car", "Workspace DeX", "dex"],
        ["Road Trip th\xEAm/xo\xE1/s\u1EEDa/s\u1EAFp x\u1EBFp ch\u1EB7ng, cu\u1ED9n danh s\xE1ch", "Road Trip", "rt"],
        ["Canh gi\u1EEFa c\xE1c \xF4 Road Trip; ch\u1EEF d\xE0i t\u1EF1 xu\u1ED1ng d\xF2ng", "Road Trip", "rt"],
        ["Qu\xE3ng \u0111\u01B0\u1EDDng sinh \u0111\u1ED9ng: Con \u0110\u01B0\u1EDDng / B\u1EA3n \u0110\u1ED3", "Road Trip", "rt"],
        ["Ch\u1EB7ng v\u1EC1: \u0111\u1EA3o ng\u01B0\u1EE3c ch\u1EB7ng \u0111i + th\xEAm t\u1EEB danh s\xE1ch", "Road Trip \u2192 Ch\u1EB7ng V\u1EC1", "rt"],
        ["T\xECm Ch\u1ED7 G\u1EA7n \u0110\xE2y (x\u0103ng, McDonald\u2019s, Hungry Jack\u2019s\u2026)", "T\xECm Ch\u1ED7", "search"],
        ["Road Trip + B\u1EA3n \u0110\u1ED3 chia m\xE0n h\xECnh, thanh k\xE9o gi\xE3n", "Road Trip + B\u1EA3n \u0110\u1ED3", "split"],
        ["T\u1EA1o Workspace: ch\u1ECDn m\u1ECDi app trong m\xE1y + widget, t\u1ED1i \u0111a 3 \xF4", "M\xE0n H\xECnh Ch\xEDnh \u2192 + T\u1EA1o Workspace", "create"],
        ["Km tr\xEAn Con \u0110\u01B0\u1EDDng / B\u1EA3n \u0110\u1ED3: c\xF2n bao xa, gi\u1EEFa ch\u1EB7ng, c\u1ECDc km", "Road Trip", "rt"],
        ["Ph\xF3ng to / thu nh\u1ECF: + \u2212, Theo Xe, C\u1EA3 Chuy\u1EBFn, k\xE9o, ch\u1EA1m 2 l\u1EA7n", "Road Trip", "rt"],
        ["H\xECnh \u0111\u1EA1i di\u1EC7n cho t\u1EEBng ch\u1EB7ng + th\u1EBB chi ti\u1EBFt", "Road Trip (b\u1EA5m t\xEAn ch\u1EB7ng)", "rt"],
        ["Thanh tr\xEAn c\xF9ng: T\xECm Ch\u1ED7 sau Workspace DeX", "Thanh b\u1EA3n m\u1EABu", "search"],
        ["T\xECm Ch\u1ED7: logo t\u1EEBng h\xE3ng (t\u1EF1 l\u1EA5y, nh\u1EDB s\u1EB5n)", "T\xECm Ch\u1ED7", "search"],
        ["Cu\u1ED9c g\u1ECDi \u0111\u1EBFn: thanh m\u1ECFng, kh\xF4ng \u0111\u1ECDc t\xEAn, ri\xEAng t\u01B0", 'B\u1EA5m "G\u1ECDi Th\u1EED"', "call"],
        ["S\u1ED1 t\u1ED1c \u0111\u1ED9: m\xE0u theo gi\u1EDBi h\u1EA1n, v\xF2ng cung, 7 ki\u1EC3u, c\u1EE1 s\u1ED1", "M\xE0n H\xECnh Ch\xEDnh / C\xE0i \u0110\u1EB7t \u2192 Giao Di\u1EC7n", "home"],
        ["Canh gi\u1EEFa con s\u1ED1 trong \u0111\u1ED3ng h\u1ED3 t\u1ED1c \u0111\u1ED9", "M\xE0n H\xECnh Ch\xEDnh", "home"],
        ["Gi\u1EDBi h\u1EA1n t\u1ED1c \u0111\u1ED9 theo v\xF9ng + b\xE1o tr\u01B0\u1EDBc + bi\u1EC3n to khi \u0111\u1ED5i", "M\xE0n H\xECnh Ch\xEDnh \u2192 \xF4 B\u1EA3n M\u1EABu", "home"],
        ["Thanh nh\u1EA1c: n\xFAt \u2630 ch\u1ECDn b\xE0i, \u0111\u1ED5i Nh\u1EA1c / Radio / Podcast, radio theo v\xF9ng", "M\xE0n H\xECnh Ch\xEDnh \u2192 thanh nh\u1EA1c", "panel"],
        ["Tr\u1EE3 l\xFD gi\u1ECDng n\xF3i (l\xE0m chung \u0111\u1EE3t n\xE0y) \u2014 l\u1EC7nh m\u1EABu", "M\xE0n H\xECnh Ch\xEDnh \u2192 n\xFAt mic", "voice"]
      ];
      const items = IT.map(([t, where, scr], i) => ({ n: i + 1, t, where, go: () => {
        if (i === 0) {
          self.setState({ listOpen: false });
          self.startBoot();
          return;
        }
        if (scr === "create") {
          self.setState({ scr: "home", listOpen: false, createOpen: true });
          return;
        }
        if (scr === "call") {
          self.setState({ scr: "home", listOpen: false, call: "ring" });
          return;
        }
        if (i === 16) {
          self.setState({ scr, leg: "back", listOpen: false });
          return;
        }
        if (i === 27) {
          self.setState({ scr: "home", listOpen: false, drive: true });
          return;
        }
        if (scr === "panel") {
          self.setState({ scr: "home", listOpen: false, mpOpen: true, panelAt: Date.now() });
          return;
        }
        if (scr === "voice") {
          self.setState({ scr: "home", listOpen: false, va: true });
          return;
        }
        go(scr)();
      } }));
      const PL = LV.place || null;
      if (false) {
      }
      const goodSt = (n) => !!n && !/\//.test(n) && !/\b(station|stop|platform|interchange)\b/i.test(n) && !/^\d+[a-z]?$/i.test(n);
      const rNav = APP && window.NAV && window.NAV.roadNow ? window.NAV.roadNow() : "", rWay = APP && window.tcWayName ? window.tcWayName() : "";
      const street0 = APP ? goodSt(rNav) ? rNav : goodSt(rWay) ? rWay : PL && goodSt(PL.street) ? PL.street : PL && PL.street ? self.__lastRoad || PL.street : LV.gps === false ? "\u0110ang d\xF2 GPS\u2026" : "\u0110ang d\xF2 v\u1ECB tr\xED\u2026" : "Western Hwy (A8)";
      const street = (() => {
        if (!APP) return street0;
        const nowT = Date.now(), shown = self.__stShown;
        if (!shown || /^Đang dò/.test(shown) || street0 === shown || rNav && street0 === rNav) {
          self.__stShown = street0;
          self.__stCand = null;
          return street0;
        }
        if (!self.__stCand || self.__stCand.n !== street0) self.__stCand = { n: street0, at: nowT };
        if (nowT - self.__stCand.at >= 3e3) {
          self.__stShown = street0;
          self.__stCand = null;
        }
        return self.__stShown;
      })();
      if (APP && PL && PL.street && PL.street !== self.__lastRoad) {
        self.__lastRoad = PL.street;
        try {
          window.NAV && window.NAV.logEvt("road", PL.street);
        } catch (e) {
        }
      }
      const devList = APP ? [{ l: "\u0110i\u1EC7n tho\u1EA1i " + ((LV.bat && LV.bat.level) != null ? LV.bat.level + "%" : "--") + (LV.bat && LV.bat.charging ? " \u26A1" : ""), c: LV.bat && LV.bat.hot ? "#FF9A9E" : LV.bat && LV.bat.level < 20 ? "#FFC46B" : "#7BD88F" }].concat((LV.devs || []).slice(0, 1).map((dv) => ({ l: dv.name + (dv.level != null && dv.level >= 0 ? " " + dv.level + "%" : ""), c: "#CFE6EE" }))) : [{ l: "\u0110i\u1EC7n tho\u1EA1i 82% \u26A1", c: "#7BD88F" }, { l: "Tai nghe 60%", c: "#CFE6EE" }];
      const WX = APP ? LV.wx || null : { temp: 14, code: "rain", rain: 70, hi: 17, lo: 9, wind: 18 };
      const wk = WX ? WX.code === "clear" && (d.getHours() < 6 || d.getHours() >= 19) ? "night" : WX.code || "cloudy" : "cloudy";
      const wi = WXI[wk] || WXI.cloudy;
      const wxi = { d1: wi[0], c1: wi[1], d2: wi[2], f2: wi[3], s2: wi[4] };
      const wxT = WX && WX.temp != null ? Math.round(WX.temp) + "\xB0" : "--\xB0";
      self.__wxNow = { t: WX && WX.temp != null ? Math.round(WX.temp) + "\xB0" : "", d: WX ? WXVI[wk] || "" : "" };
      const wxL1 = WX ? (WXVI[wk] || "") + (WX.rain != null ? " " + Math.round(WX.rain) + "%" : "") + (WX.hi != null ? " \xB7 \u2191" + Math.round(WX.hi) + "\xB0 \u2193" + Math.round(WX.lo) + "\xB0" : "") : "\u0110ang l\u1EA5y th\u1EDDi ti\u1EBFt\u2026";
      const wxL2 = WX && WX.wind != null ? "Gi\xF3 " + Math.round(WX.wind) + " km/g" : "";
      const hrNow = d.getHours();
      const tod = window.tcTod ? window.tcTod(d) : hrNow < 6 || hrNow >= 20 ? "night" : hrNow < 7 ? "dawn" : hrNow >= 19 ? "dusk" : "day";
      const CLOUD = "M14 34h20a8 8 0 0 0 0-16 11 11 0 0 0-21 3 7 7 0 0 0 1 13z";
      const WP = {
        clear: [{ d: "M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M11.3 36.7l3.5-3.5M33.2 14.8l3.5-3.5", fill: "none", stroke: "#FFD24D", sw: 2.6, cls: "sr" }, { d: "M24 16a8 8 0 1 0 0.01 0z", fill: "#FFD24D", stroke: "none", sw: 0, cls: "" }],
        night: [{ d: "M30 10a14 14 0 1 0 8 25 12 12 0 0 1-8-25z", fill: "#F3EFDC", stroke: "none", sw: 0, cls: "" }, { d: "M12 12l1 2 2 1-2 1-1 2-1-2-2-1 2-1z", fill: "#FFFFFF", stroke: "none", sw: 0, cls: "fl" }],
        cloudy: [{ d: "M30 14a7 7 0 1 0 0.01 0z", fill: "#FFD24D", stroke: "none", sw: 0, cls: "" }, { d: CLOUD, fill: "#E8F1F5", stroke: "none", sw: 0, cls: "cl" }],
        rain: [{ d: CLOUD, fill: "#C9D6DE", stroke: "none", sw: 0, cls: "cl" }, { d: "M17 38l-1 3M24 38l-1 3M31 38l-1 3", fill: "none", stroke: "#8FD4FF", sw: 2.4, cls: "rd" }],
        storm: [{ d: CLOUD, fill: "#9AA8B3", stroke: "none", sw: 0, cls: "cl" }, { d: "M25 30l-5 8h5l-3 7", fill: "none", stroke: "#FFE066", sw: 2.6, cls: "fl" }, { d: "M15 38l-1 3M33 38l-1 3", fill: "none", stroke: "#8FD4FF", sw: 2.2, cls: "rd" }],
        fog: [{ d: "M8 18h32M5 25h38M10 32h28", fill: "none", stroke: "#E1E8EC", sw: 3, cls: "cl" }]
      };
      const SKYC = { day: "linear-gradient(180deg,#3f8fd6,#86c1ea)", dawn: "linear-gradient(180deg,#f19a6b,#f9d1a6)", dusk: "linear-gradient(180deg,#d9734f,#f0b27f)", night: "linear-gradient(180deg,#07112a,#22345e)" };
      const wxSky = wk === "rain" ? "linear-gradient(180deg,#3d4e5e,#6c7f8f)" : wk === "storm" ? "linear-gradient(180deg,#1f2833,#3b4756)" : wk === "fog" ? "linear-gradient(180deg,#8e9aa3,#c3cacf)" : wk === "cloudy" && tod === "day" ? "linear-gradient(180deg,#5d7488,#93a6b4)" : SKYC[tod];
      const mph = moonPhase(d.getTime()), nightSky = tod === "night";
      const lunNow = solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
      const moonL = moonName(mph) + " \xB7 " + lunNow[0] + " \xC2L";
      const MOONP = (cx, cy, r) => [{ d: "M" + cx + " " + (cy - r) + "a" + r + " " + r + " 0 1 0 0.01 0z", fill: "rgba(200,210,235,0.22)", stroke: "none", sw: 0, cls: "" }, { d: moonPath(mph, cx, cy, r) || "M0 0", fill: "#F3EFDC", stroke: "none", sw: 0, cls: "" }];
      if (nightSky) {
        WP.night = MOONP(22, 24, 15).concat([{ d: "M40 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1z", fill: "#FFFFFF", stroke: "none", sw: 0, cls: "fl" }]);
        WP.cloudy = MOONP(30, 14, 8).concat([{ d: CLOUD, fill: "#E8F1F5", stroke: "none", sw: 0, cls: "cl" }]);
      }
      const WXH0 = LV.wx && LV.wx.hourly || [];
      const wst = C2.wxStyle || "glass";
      const minfo = window.TCMoon ? TCMoon.info(d.getTime(), [lunNow[0], lunNow[1]]) : null;
      const moonTxt = minfo ? (minfo.special.length ? minfo.special.join(" \xB7 ") : minfo.name) + " \xB7 " + lunNow[0] + " \xC2L" : moonL;
      const moonShow = nightSky && (wk === "night" || wk === "cloudy" || wk === "clear");
      const mImg = moonShow && window.TCMoon ? TCMoon.url(96, mph, { halo: minfo && minfo.lit > 70 }) : "";
      if (window.TCMoon && !self.__moonWait && !TCMoon.ready()) {
        self.__moonWait = 1;
        TCMoon.onReady(() => self.setState({ moonAt: Date.now() }));
      }
      const wxAlert = (() => {
        if (!WX) return null;
        const hrs6 = WXH0.slice(0, 6);
        const rainSoon = hrs6.find((h) => (h.rain || 0) >= 60 && (h.code === "rain" || h.code === "storm"));
        if (wk === "storm") return ["Gi\xF4ng b\xE3o", "\u0110ang c\xF3 gi\xF4ng \xB7 ch\u1EA1y ch\u1EADm l\u1EA1i"];
        if ((WX.gust || WX.wind || 0) >= 50) return ["Gi\xF3 m\u1EA1nh", "Gi\xF3 gi\u1EADt " + Math.round(WX.gust || WX.wind) + " km/g"];
        if (WX.temp >= 35) return ["Tr\u1EDDi n\xF3ng", Math.round(WX.temp) + "\xB0 \xB7 nh\u1EDB u\u1ED1ng n\u01B0\u1EDBc"];
        if (WX.uv != null && WX.uv >= 8 && !nightSky) return ["UV r\u1EA5t cao", "Ch\u1EC9 s\u1ED1 UV " + Math.round(WX.uv)];
        if (rainSoon && wk !== "rain") {
          const mins = Math.max(0, Math.round((new Date(rainSoon.t).getTime() - d.getTime()) / 6e4));
          return ["S\u1EAFp m\u01B0a", "M\u01B0a " + (rainSoon.rain || 0) + "% " + (mins < 60 ? "trong " + Math.max(10, mins) + " ph\xFAt" : "l\xFAc " + p2(new Date(rainSoon.t).getHours()) + "h")];
        }
        if (wk === "rain" && (WX.rain || 0) >= 70) return ["M\u01B0a l\u1EDBn", "Ch\u1EA1y ch\u1EADm, gi\u1EEF kho\u1EA3ng c\xE1ch"];
        return null;
      })();
      const EMO2 = { clear: "\u2600", night: "\u263E", cloudy: "\u2601", rain: "\u{1F327}", storm: "\u26C8", fog: "\u{1F32B}" };
      const hrsW = WXH0.filter((h) => new Date(h.t).getTime() > d.getTime()).filter((h, k) => k % 3 === 0).slice(0, 4).map((h) => {
        const hr = new Date(h.t).getHours();
        const nt = hr < 6 || hr >= 20;
        return { t: hr + "h", e: (h.code === "clear" || h.code === "night") && nt ? "\u263E" : EMO2[h.code] || "\u2601", v: h.temp != null ? Math.round(h.temp) + "\xB0" : "--" };
      });
      const ST = { glass: { w: 230, pad: 18, ic: 40 }, sky: { w: 236, pad: 16, ic: 46 }, compact: { w: 118, pad: 12, ic: 32 }, hourly: { w: hrsW.length ? 344 : 230, pad: 14, ic: 36 }, dash: { w: 186, pad: 14, ic: 34 }, alert: { w: wxAlert ? 300 : 118, pad: 12, ic: wxAlert ? 38 : 32 } }[wst] || { w: 230, pad: 18, ic: 40 };
      const cloudyN = moonShow && wk === "cloudy";
      const wxc = {
        tfb: !!(C2.hazardOn !== false && window.NAV && window.NAV.hz && window.NAV.hz.tfb),
        st: wst,
        w: ST.w,
        minW: Math.min(ST.w, wst === "compact" || wst === "alert" && !wxAlert ? 110 : 150),
        padX: ST.pad,
        icS: ST.ic,
        moonOn: moonShow && (wst === "glass" || wst === "sky"),
        moonL: moonTxt,
        moonImgOn: !!mImg,
        moonImg: mImg,
        mX: cloudyN ? 30 : 0,
        mY: cloudyN ? -2 : 0,
        mS: cloudyN ? 62 : 100,
        mF: minfo && minfo.super ? "drop-shadow(0 0 4px rgba(255,240,200,.8))" : "none",
        parts: mImg ? cloudyN ? [{ d: CLOUD, fill: "#E8F1F5", stroke: "none", sw: 0, cls: "cl" }] : [{ d: "M40 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1z", fill: "#FFFFFF", stroke: "none", sw: 0, cls: "fl" }] : WP[wk] || WP.cloudy,
        sky: wst === "glass" ? wxSky : wst === "sky" ? wxSky : wst === "dash" ? "#0c1418" : "rgba(10,30,46,0.62)",
        canvasOn: wst === "glass" || wst === "sky",
        shade: wst === "sky" ? "rgba(10,30,50,0.05)" : wst === "glass" ? "rgba(10,30,50,0.3)" : "transparent",
        cls: "wx-anim" + (drive ? " wx-calm" : ""),
        alertC: wst === "alert" && wxAlert ? "wxalert" : "",
        tempOn: wst !== "dash" && !(wst === "alert" && wxAlert && false),
        tFs: wst === "compact" || wst === "alert" ? 22 : wst === "sky" ? 28 : 26,
        hlOn: wst === "glass" || wst === "sky",
        hrsOn: wst === "hourly" && hrsW.length > 0,
        hrs: hrsW,
        dashOn: wst === "dash",
        dashT: WX && WX.temp != null ? (WX.temp < 0 ? "-" : "") + String(Math.abs(Math.round(WX.temp))).padStart(2, "0") + "\xB0C" : "--\xB0C",
        dashC: nightSky ? "#6FD3FF" : "#FBB040",
        dashG: nightSky ? "rgba(111,211,255,0.7)" : "rgba(251,176,64,0.7)",
        alertOn: wst === "alert" && !!wxAlert,
        alertT: wxAlert ? "\u26A0 " + wxAlert[0] : "",
        alertS: wxAlert ? wxAlert[1] : "",
        descOn: wst === "glass" || wst === "sky",
        hl: WX && WX.hi != null ? "\u2191" + Math.round(WX.hi) + "\xB0  \u2193" + Math.round(WX.lo) + "\xB0" : "",
        desc: WX ? (WXVI[wk] || "") + (WX.rain ? " \xB7 " + Math.round(WX.rain) + "%" : "") : "\u0110ang l\u1EA5y\u2026",
        aria: WX ? wxT + " " + (WXVI[wk] || "") : "\u0111ang l\u1EA5y",
        moonTap: (e) => {
          if (!minfo || !moonShow) return;
          if (e && e.stopPropagation) e.stopPropagation();
          self.__wxNoOpen = Date.now();
          self.toast((minfo.special.length ? minfo.special.join(" \xB7 ") + " \xB7 " : "") + minfo.name + " \xB7 " + minfo.lit + "% s\xE1ng \xB7 " + (minfo.age < 14.8 ? "c\xF2n " + Math.max(1, minfo.toFull) + " ng\xE0y t\u1EDBi r\u1EB1m" : "c\xF2n " + Math.max(1, minfo.toNew) + " ng\xE0y t\u1EDBi m\xF9ng 1"));
        },
        down: holdDown("wx", () => {
          const L = ["glass", "sky", "compact", "hourly", "dash", "alert"], N = { glass: "K\xEDnh m\u1EDD", sky: "B\u1EA7u tr\u1EDDi s\u1ED1ng", compact: "G\u1ECDn", hourly: "M\u1EA5y gi\u1EDD t\u1EDBi", dash: "\u0110\u1ED3ng h\u1ED3 xe", alert: "C\u1EA3nh b\xE1o" };
          const nx = L[(L.indexOf(wst) + 1) % L.length];
          self.setS("wxStyle", nx);
          self.toast("Thanh th\u1EDDi ti\u1EBFt: " + N[nx]);
        }),
        up: holdUp,
        open: tapNoHold("wx", () => {
          if (Date.now() - (self.__wxNoOpen || 0) < 400) return;
          self.setState({ idleOn: true, idleAt: Date.now() });
        })
        // 0.9.15 (#135): the weather opens the idle screen again
      };
      window.__wxState = {
        kind: WX && WX.wcode >= 51 && WX.wcode <= 57 ? "drizzle" : wk,
        wcode: WX ? WX.wcode : null,
        tod,
        calm: drive && !!C2.calm,
        drive,
        wind: !!(WX && ((WX.wind || 0) >= 30 || (WX.gust || 0) >= 45)),
        // 0.9.25 (#299): the real numbers for the 3D idle scenes
        windKmh: WX ? +WX.wind || 0 : 0,
        gust: WX ? +WX.gust || 0 : 0,
        wdir: WX && WX.wdir != null ? +WX.wdir : 270,
        cloud: WX && WX.cloud != null ? +WX.cloud : null,
        mm: WX ? +WX.mm || 0 : 0,
        temp: WX ? WX.temp : null,
        lat: LV.lat != null ? LV.lat : -37.74,
        lon: LV.lon != null ? LV.lon : 144.73
      };
      const THEMEMAP = { outback: "au", coast: "au", melb: "au", neonau: "neon", dandenong: "au", yarra: "au", snow: "au", sgold: "retro", synth: "neon", cyber: "neon", minimal: "minimal", rally: "led" };
      const ck = C2.clkAuto ? THEMEMAP[LV.theme] || "neon" : C2.clkStyle;
      const cs = CLK[ck] || CLK.neon;
      const H = d.getHours(), M = d.getMinutes();
      const h12 = C2.clock === "12";
      const hh = h12 ? String(H % 12 || 12) : p2(H), mm = p2(M);
      const digs = (hh.length === 1 ? " " + hh : hh) + mm;
      const flipAnim = !drive;
      const mkCards = (big) => digs.split("").map((ch2, i) => ({ d: ch2.trim(), gap: i === 2 ? big ? 26 : 6 : 0, cls: flipAnim ? Number(ch2) % 2 ? "fa" : "fb" : "" }));
      const lun = C2.clkLunar ? solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear()) : null;
      const lunTxt = lun ? "\xC2L " + lun[0] + "/" + lun[1] + (lun[0] === 15 ? " \xB7 R\u1EB1m" : lun[0] === 1 ? lun[1] === 1 ? " \xB7 T\u1EBFt" : " \xB7 M\xF9ng 1" : "") : "";
      const nearSA = APP ? !!(LV.trip && LV.trip.km >= 360) : isGo ? pos >= 360 : pos <= 367;
      const line2 = [C2.clkDual && nearSA ? "SA " + tzTime(d, "Australia/Adelaide") + " \xB7 VIC " + tzTime(d, "Australia/Melbourne") : "", C2.clkVN ? "VN " + tzTime(d, "Asia/Ho_Chi_Minh") : ""].filter(Boolean).join(" \xB7 ");
      const night = H >= 20 || H < 6;
      const AP = LV.appt || null;
      const apMin = AP ? Math.round((AP.start - S.now) / 6e4) : 0;
      const clk = {
        flip: ck === "flip",
        analog: ck === "analog",
        text: ck !== "flip" && ck !== "analog",
        cards: mkCards(false),
        h: hh,
        m: mm,
        ap: h12 ? H < 12 ? "SA" : "CH" : "",
        font: cs.font || "'Chakra Petch', sans-serif",
        fw: cs.fw || 700,
        fst: cs.fst || "normal",
        c: night ? "#F2D3A6" : cs.c || "#CFF6FF",
        glow: night ? "none" : cs.glow || "none",
        ls: cs.ls || "0px",
        colonOp: C2.clkBlink && !drive && d.getSeconds() % 2 ? 0.25 : 1,
        hx: (20 + 9 * Math.sin((H % 12 + M / 60) / 12 * 2 * Math.PI)).toFixed(1),
        hy: (20 - 9 * Math.cos((H % 12 + M / 60) / 12 * 2 * Math.PI)).toFixed(1),
        mx: (20 + 14 * Math.sin(M / 60 * 2 * Math.PI)).toFixed(1),
        my: (20 - 14 * Math.cos(M / 60 * 2 * Math.PI)).toFixed(1),
        line1On: C2.clkDate || !!lunTxt,
        line1: [C2.clkDate ? THU[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1) : "", lunTxt].filter(Boolean).join(" \xB7 "),
        line2On: !!line2,
        line2,
        line2C: "#FFD08A",
        op: night ? 0.82 : 1,
        aria: "\u0110\u1ED3ng h\u1ED3 " + hh + ":" + mm + " \u2014 ch\u1EA1m \u0111\u1EC3 xem l\u1ECBch",
        tap: () => self.setState({ calOpen: true, calY: null, calM: null, calSel: null, calYear: false, last: Date.now() }),
        closeBig: () => self.setState({ clkBig: false, parkedAt: S.now }),
        big: !nar && (S.clkBig || APP && !drive && C2.autoBig !== false && LV.parkedMin >= 10 && S.scr === "home" && !(S.parkedAt && S.now - S.parkedAt < 6e5)),
        bigCards: mkCards(true),
        bigDate: THU[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() + (lunTxt ? "  \xB7  " + lunTxt : ""),
        bigSub: (WX ? wxT + " " + (WXVI[wk] || "") : "") + (line2 ? "   \xB7   " + line2 : ""),
        appt: !!AP && apMin > -15 && apMin < 180,
        apptL: AP ? "H\u1EB9n " + p2(new Date(AP.start).getHours()) + ":" + p2(new Date(AP.start).getMinutes()) + (apMin > 0 ? " \xB7 c\xF2n " + apMin + " ph" : " \xB7 t\u1EDBi gi\u1EDD") : "",
        apptNav: () => {
          if (AP && AP.loc) tcn("nav", AP.loc);
          else self.toast(AP ? AP.title + " (l\u1ECBch h\u1EB9n kh\xF4ng c\xF3 \u0111\u1ECBa ch\u1EC9)" : "");
        }
      };
      const ckst = C2.clkPill || "analog", CKN = { analog: "Kim", big: "S\u1ED1 l\u1EDBn", dash: "T\xE1p l\xF4", bloc: "L\u1ECBch t\u1EDD", dual: "Hai m\xFAi gi\u1EDD" };
      const vnT = tzTime(d, "Asia/Ho_Chi_Minh"), vnH = +String(vnT).split(":")[0];
      const lunN = solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
      const ckp = {
        st: ckst,
        cur: ckst === "analog",
        big: ckst === "big",
        dash: ckst === "dash",
        bloc: ckst === "bloc",
        dual: ckst === "dual",
        pad: ckst === "bloc" ? 6 : ckst === "analog" ? 24 : 18,
        bg: ckst === "dash" ? "linear-gradient(180deg,#262c30,#0a0e10)" : ckst === "bloc" ? "transparent" : "rgba(3,17,28,0.82)",
        dl: THU[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1) + " \xB7 \xC2L " + lunN[0] + "/" + lunN[1],
        ledC: night ? "#6FD3FF" : "#FFB547",
        ledG: night ? "rgba(111,211,255,0.85)" : "rgba(255,170,50,0.85)",
        ledG2: night ? "rgba(111,211,255,0.4)" : "rgba(255,140,20,0.4)",
        mo: d.getMonth() + 1,
        moL: C2.lang === "en" ? ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][d.getMonth()] : "TH\xC1NG " + (d.getMonth() + 1),
        dd: d.getDate(),
        wd: ["Ch\xFAa Nh\u1EADt", "Th\u1EE9 Hai", "Th\u1EE9 Ba", "Th\u1EE9 T\u01B0", "Th\u1EE9 N\u0103m", "Th\u1EE9 S\xE1u", "Th\u1EE9 B\u1EA3y"][d.getDay()],
        al: "\xC2L " + lunN[0] + "/" + lunN[1],
        mImgOn: !!window.TCMoon,
        mImg: window.TCMoon ? TCMoon.url(32, moonPhase(d.getTime())) : "",
        vn: vnT,
        vnI: vnH >= 6 && vnH < 18 ? "\u2600" : "\u263E",
        tap: tapNoHold("clk", () => clk.tap()),
        down: holdDown("clk", () => {
          const L = ["analog", "big", "dash", "bloc", "dual"], nx = L[(L.indexOf(ckst) + 1) % L.length];
          self.setS("clkPill", nx);
          self.toast("Thanh \u0111\u1ED3ng h\u1ED3: " + CKN[nx]);
        }),
        up: holdUp
      };
      const RDK = ["blue", "txt", "tbold", "sign"];
      const RDX = ["tbold"], rdX = RDX.indexOf(C2.roadPill) >= 0 ? C2.roadPill : "";
      const rdst = rdX ? "txt" : RDK.indexOf(C2.roadPill) >= 0 ? C2.roadPill : "blue", RDN = { blue: "Thanh li\u1EC1n", wblue: "Tr\u1EAFng vi\u1EC1n xanh", stuck: "D\xEDnh li\u1EC1n thanh gi\u1EDD", type: "M\xE0u theo lo\u1EA1i \u0111\u01B0\u1EDDng", glass: "K\xEDnh xanh trong", txt: "Ch\u1EC9 c\xF3 ch\u1EEF", tbold: "Ch\u1EEF \u0111\u1EADm vi\u1EC1n", tgold: "V\xE0ng sang tr\u1ECDng", temb: "Kh\u1EAFc n\u1ED5i 3D", tline: "G\u1EA1ch ch\xE2n TV", tsilv: "B\u1EA1c s\xE1ng b\xF3ng", dark: "T\u1ED1i vi\u1EC1n xanh", sign: "Bi\u1EC3n \u0111\u01B0\u1EDDng \xDAc" };
      const rdRef = PL && (PL.ref || PL.road_ref) || (() => {
        const m = String(street).match(/\b([MABC]\d{1,3})\b/);
        return m ? m[1] : "";
      })();
      const rdName = String(street).replace(/\s*\(([MABC]\d{1,3})\)\s*/, "").replace(/\b(Road)\b/, "Rd").replace(/\b(Drive)\b/, "Dr").replace(/\b(Street)\b/, "St").replace(/\b(Boulevard)\b/, "Blvd").replace(/\b(Highway)\b/, "Hwy").replace(/\b(Freeway)\b/, "Fwy");
      const batL = LV.bat && LV.bat.level != null ? LV.bat.level : APP ? null : 82;
      const hdg = (() => {
        try {
          const n = window.NAV && NAV.debug ? NAV.debug().carBrg : null;
          return n != null ? n : LV.bearing != null ? LV.bearing : 20;
        } catch (e) {
          return 20;
        }
      })();
      const HD = ["B\u1EAFc", "B\u1EAFc \u0110\xF4ng B\u1EAFc", "\u0110\xF4ng B\u1EAFc", "\u0110\xF4ng \u0110\xF4ng B\u1EAFc", "\u0110\xF4ng", "\u0110\xF4ng \u0110\xF4ng Nam", "\u0110\xF4ng Nam", "Nam \u0110\xF4ng Nam", "Nam", "Nam T\xE2y Nam", "T\xE2y Nam", "T\xE2y T\xE2y Nam", "T\xE2y", "T\xE2y T\xE2y B\u1EAFc", "T\xE2y B\u1EAFc", "B\u1EAFc T\xE2y B\u1EAFc"];
      const drvM = window.NAV && NAV.driveMs ? Math.round(NAV.driveMs() / 6e4) : 0;
      const rdHw = window.tcWayHw ? window.tcWayHw() : "", rdTour = /Great Ocean|Tourist|Scenic|Black Spur|Grampians/i.test(String(street));
      const rdType = rdTour ? "tour" : /motorway|trunk/.test(rdHw) || /\b(Fwy|Freeway|Mwy|Motorway|Hwy|Highway|Ring Rd)\b/.test(String(street)) || /^M\d/.test(rdRef) ? "fwy" : "road";
      const rdLim = LM && LM.v ? LM.v : null;
      const hdg0 = (() => {
        try {
          const n = window.NAV && NAV.debug ? NAV.debug().carBrg : null;
          return n != null ? n : LV.bearing != null ? LV.bearing : 0;
        } catch (e) {
          return 0;
        }
      })();
      const rdSub = [PL && PL.suburb ? PL.suburb : "", rdRef, (C2.lang === "en" ? "Heading " : "H\u01B0\u1EDBng ") + ["B\u1EAFc", "\u0110\xF4ng B\u1EAFc", "\u0110\xF4ng", "\u0110\xF4ng Nam", "Nam", "T\xE2y Nam", "T\xE2y", "T\xE2y B\u1EAFc"][Math.round((hdg0 % 360 + 360) % 360 / 45) % 8]].filter(Boolean).join(" \xB7 ");
      const rdFxK = ["lane", "wind", "trees", "type", "off"].indexOf(C2.rdFx) >= 0 ? C2.rdFx : "lane";
      const rdHeat = C2.rdHeat === false || !rdLim ? 0 : (() => {
        const v = LV.gpsSpeed != null ? LV.gpsSpeed : LV.speed || 0;
        return v > rdLim + (C2.spTol != null ? +C2.spTol : 2) ? 2 : v >= rdLim - 3 ? 1 : 0;
      })();
      const rdp = {
        st: rdst,
        sam: rdst !== "sign",
        text: false,
        sign: rdst === "sign",
        compact: false,
        compass: false,
        info: false,
        cls: "rds-" + rdst + (rdX ? " rdx-" + rdX : "") + (rdst === "type" ? " rdt-" + rdType : "") + (samNight ? " rdn" : "") + (rdHeat && rdst !== "sign" && rdst !== "txt" ? " rdh" + rdHeat : ""),
        lbl: C2.lang === "en" ? "Driving on" : "\u0110ang ch\u1EA1y tr\xEAn",
        lblOn: rdst !== "stuck",
        icon: rdType === "tour" && rdst === "type" ? "M4 7h4l2-2h4l2 2h4v12H4z M12 10a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4" : "M4 20L9 4M20 20L15 4M12 6v2M12 11v2M12 16v2",
        typeRef: rdst === "type" && rdType === "fwy" && !!rdRef,
        limOn: rdst !== "stuck" && !!rdLim,
        lim: rdLim || "",
        pad: rdst === "sign" ? 6 : rdst === "speed" ? 6 : 18,
        dir: "row",
        al: "center",
        gap: 0,
        maxW: layA ? rdst === "stuck" ? 2e3 : topRdW : rdst === "sign" ? 420 : rdst === "stuck" ? 380 : 420,
        /* 0.9.35 (#404): the sign as wide as the road bar */
        wCss: layA && rdst !== "stuck" ? topRdW + "px" : "auto",
        shr: layA ? 0 : 1,
        bg: "transparent",
        padR: rdst === "sign" || rdst === "speed" ? 6 : rdst !== "stuck" && rdLim ? 10 : 30,
        h: layA ? rdst === "stuck" ? 30 : 72 : rdst === "stuck" || rdst === "sign" ? 58 : 72,
        nameFs2: (() => {
          const n = String(street).length, k = layA ? topRdW / 420 : 1;
          return rdst === "stuck" ? 14 : Math.max(14, Math.min(22, (n <= 18 ? 20 : n <= 24 ? 18 : n <= 30 ? 16 : 14.5) * Math.min(1.1, Math.max(0.85, k))));
        })(),
        subOn: rdst !== "stuck" && rdst !== "sign" && !!rdSub,
        sub: rdSub,
        // #297: Biển đường Úc — a small "suburb · heading" line under the sign
        signSub: [PL && PL.suburb ? PL.suburb : "", (C2.lang === "en" ? "Heading " : "H\u01B0\u1EDBng ") + ["B\u1EAFc", "\u0110\xF4ng B\u1EAFc", "\u0110\xF4ng", "\u0110\xF4ng Nam", "Nam", "T\xE2y Nam", "T\xE2y", "T\xE2y B\u1EAFc"][Math.round((hdg0 % 360 + 360) % 360 / 45) % 8]].filter(Boolean).join(" \xB7 "),
        fxOn: rdFxK !== "off" && rdst !== "sign" && rdst !== "txt",
        fxK: rdFxK,
        heat: rdHeat,
        refOn: !!rdRef,
        ref: rdRef,
        name: rdName,
        nameFs: (() => {
          const n = String(rdName).length + (rdRef ? 4 : 0);
          return layA ? n <= 16 ? 21 : n <= 21 ? 19.5 : n <= 26 ? 17.5 : 15.5 : n <= 16 ? 17 : n <= 21 ? 15.5 : n <= 26 ? 14 : 12.5;
        })(),
        batW: batL == null ? 0 : (16.6 * Math.max(0, Math.min(100, batL)) / 100).toFixed(1),
        batC: batL == null ? "#5E7480" : LV.bat && LV.bat.charging ? "#7BD88F" : batL < 20 ? "#FF7A6B" : "#5DCAA5",
        batA: "Pin " + (batL == null ? "--" : batL + "%") + (LV.bat && LV.bat.charging ? ", \u0111ang s\u1EA1c" : ""),
        btOn: APP ? !!(LV.devs && LV.devs.length) || !!LV.bt : true,
        btC: (APP ? LV.devs && LV.devs.length : true) ? "#85B7EB" : "#5E7480",
        cN: C2.lang === "en" ? "N" : "B",
        cS: C2.lang === "en" ? "S" : "N",
        cE: C2.lang === "en" ? "E" : "\u0110",
        cW: C2.lang === "en" ? "W" : "T",
        rot: (-hdg).toFixed(0),
        hdL: "H\u01B0\u1EDBng " + HD[Math.round((hdg % 360 + 360) % 360 / 22.5) % 16],
        infoL: [LV.today ? "H\xF4m nay " + String(LV.today.km).replace(".", ",") + " km" : APP ? "H\xF4m nay 0 km" : "H\xF4m nay 12,4 km", LV.today && LV.today.avg ? "TB " + LV.today.avg + " km/g" : "", "L\xE1i " + Math.floor(drvM / 60) + ":" + p2(drvM % 60)].filter(Boolean).join(" \xB7 "),
        tap: tapNoHold("rd", () => self.__rv.dev.open()),
        down: holdDown("rd", () => {
          const L = RDK, nx = L[(L.indexOf(rdX || rdst) + 1) % L.length];
          self.setS("roadPill", nx);
          self.toast("Thanh \u0111ang ch\u1EA1y: " + RDN[nx]);
        }),
        up: holdUp
      };
      const samNav = !!(window.NAV && window.NAV.st && window.NAV.st.active), samDK = C2.topDrive || "pill";
      const samSmall = drive && (samDK === "pill" || samDK === "time" || samDK === "two" || samDK === "nav" && samNav);
      const samMode = layA ? drive ? "adr" : "full" : samSmall ? samDK === "nav" ? "pill" : samDK : "full";
      const samBg = (() => {
        if (!samNight && !(samN === "fade" && (tod === "dusk" || tod === "dawn"))) return "#2F7FE0";
        if (samN === "blue") return "#2F7FE0";
        if (samN === "fade") return tod === "night" ? "#123A6B" : "#1F5CA8";
        return samN === "edge" ? "#0F2F57" : "#123A6B";
      })();
      const samDark = samBg !== "#2F7FE0";
      const wmSt = ["wo", "emb", "logo"].indexOf(C2.wmStyle) >= 0 ? C2.wmStyle : "wo", wmPos = C2.wmPos || "tl", wmDr = C2.wmDrive || "small";
      const wmShow = C2.wmOn !== false && !(samSmall && wmDr === "hide") && samMode !== "time";
      const lunS = solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
      const dateS = (C2.lang === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()] + ", " + d.getDate() + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()] : ["CN", "T.2", "T.3", "T.4", "T.5", "T.6", "T.7"][d.getDay()] + ", " + d.getDate() + " th\xE1ng " + (d.getMonth() + 1)) + (C2.topLunar !== false ? " \xB7 " + (C2.lang === "en" ? "Lunar " : "\xC2L ") + lunS[0] + "/" + lunS[1] : "");
      const samPlace = PL && (PL.suburb || PL.city) || (APP ? "" : "Deanside");
      const dateA = (C2.lang === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()] + " " : ["CN", "T.2", "T.3", "T.4", "T.5", "T.6", "T.7"][d.getDay()] + ", ") + d.getDate() + "/" + (d.getMonth() + 1) + (!drive && C2.topLunar !== false ? " \xB7 " + (C2.lang === "en" ? "Lunar " : "\xC2L ") + lunS[0] + "/" + lunS[1] : "");
      const stkA = layA && C2.roadPill === "stuck";
      const sam = {
        oldTop: false,
        cls: "sam-" + samMode + (samDark ? " sam-dark" : "") + (samN === "edge" && samDark ? " sam-edge" : "") + (wmShow && wmSt === "tag" ? " sam-tagged" : ""),
        h: layA ? 72 : samMode === "full" ? 58 : samMode === "two" ? 52 : 46,
        w: layA ? stkA ? topCkW + 12 + topRdW : topCkW : samMode === "full" ? wmShow && wmPos === "mid" ? 470 : 420 : samMode === "two" ? 170 : samMode === "time" ? 196 : 210,
        padL: samMode === "full" ? 18 : 14,
        padR: samMode === "full" ? 20 : 14,
        tRowOn: samMode !== "adr",
        dIcOn: samMode === "adr",
        bg: samBg,
        fg: samDark ? "#EDE6D6" : "#FFFFFF",
        ring: samN === "edge" && samDark ? "inset 0 0 0 2px #3D8EF0, 0 4px 12px rgba(0,0,0,0.28)" : "0 4px 12px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.18)",
        fxOn: C2.topFx !== false && C2.topFx !== "off",
        parts: WP[wk] || WP.cloudy,
        icS: samMode === "full" ? 30 : 24,
        temp: wxT,
        tFs: samMode === "full" ? 22 : 18,
        placeOn: !layA && samMode === "full" && C2.topPlace !== false && !!samPlace,
        place: samPlace,
        wmSt,
        wmLogo: wmSt === "logo",
        logoSrc: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%228%2016%20292%2076%22%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M12%2074%20C60%2046%20104%2022%20160%2020%20C204%2018%20232%2030%20262%2054%20C236%2036%20206%2028%20162%2030%20C110%2032%2066%2052%2012%2074%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M96%2058%20C120%2040%20150%2034%20178%2034%20C204%2034%20222%2042%20236%2054%20C214%2048%20190%2046%20166%2046%20C140%2046%20118%2050%2096%2058%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M176%2058%20C214%2054%20256%2056%20290%2064%20C296%2066%20296%2071%20290%2071%20C254%2063%20216%2060%20176%2058%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M296%2076%20C292%2082%20286%2086%20276%2088%20C282%2084%20288%2080%20296%2076%20Z%20M200%2086%20C176%2090%20150%2090%20128%2087%20C150%2087%20176%2087%20200%2086%20Z%20M54%2086%20C40%2086%2026%2082%2016%2076%20C28%2080%2040%2083%2054%2086%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M58%2086%20C62%2070%2076%2062%2092%2062%20C108%2062%20120%2072%20124%2086%20C116%2076%20106%2070%2092%2070%20C78%2070%2066%2076%2058%2086%20Z%22/%3E%3Cpath%20fill%3D%22%23FBB040%22%20d%3D%22M206%2086%20C210%2070%20224%2062%20240%2062%20C256%2062%20268%2072%20272%2086%20C264%2076%20254%2070%20240%2070%20C226%2070%20214%2076%20206%2086%20Z%22/%3E%3Cpath%20fill%3D%22%23FFE9A8%22%20d%3D%22M281%2063%20L291%2066%20L282%2067%20Z%22/%3E%3C/svg%3E",
        tagOn: wmShow && wmSt === "tag" && samMode === "full",
        wmTop: wmShow && wmSt !== "tag" && (wmPos === "tl" || samMode !== "full"),
        wmMid: wmShow && wmSt !== "tag" && wmPos === "mid" && samMode === "full",
        wmBot: wmShow && wmSt !== "tag" && wmPos === "bl" && samMode === "full",
        dateOn: samMode === "full" || samMode === "adr",
        date: layA ? dateA : dateS,
        hFs: samMode === "full" ? 26 : samMode === "adr" ? 25 : samMode === "time" ? 28 : 22,
        subOn: samMode === "two",
        sub: wxT + (C2.topLunar !== false ? " \xB7 \xC2L " + lunS[0] + "/" + lunS[1] : ""),
        aria: wxT + " " + (WXVI[wk] || "") + (samPlace ? ", " + samPlace : "") + ", " + clk.h + ":" + clk.m,
        wxTap: tapNoHold("sam", () => {
          if (window.tc36openFc && document.body.classList.contains("tc36wx")) window.tc36openFc();
          else wxc.open();
        }),
        /* 0.9.36 (#452): the Samsung-style bar opens the hour-by-hour forecast */
        clkTap: tapNoHold("sam", () => clk.tap()),
        // 0.9.24 (#265): hold the bar → next look (at night: next night colour)
        down: holdDown("sam", () => {
          const o = ["blue", "hl", "tim", "ngoc", "g1", "g3", "g4", "g6", "g7", "k1", "k2", "k3", "k4", "k5", "k6"], N = { k1: "K\xEDnh Kh\xF3i \u0110en", k2: "\u0110en Piano B\xF3ng", k3: "Xanh Bi\u1EC3n S\xE2u B\xF3ng", k4: "\u0110\u1ECF R\u01B0\u1EE3u Vang B\xF3ng", k5: "Xanh R\xEAu Kim Lo\u1EA1i", k6: "K\xEDnh T\xEDm Than", blue: "Xanh Samsung 3D", hl: "K\xEDnh Highlight", tim: "T\xEDm Kh\xF3i", ngoc: "Ng\u1ECDc S\u01B0\u01A1ng", g1: "Ng\u1ECDc B\xEDch B\xF3ng", g2: "Ng\u1ECDc Trai Tr\u1EAFng", g3: "Xanh K\u1EB9o B\xF3ng", g4: "Than Ch\xEC B\xF3ng", g5: "Champagne B\xF3ng", g6: "T\xEDm K\u1EB9o B\xF3ng", g7: "L\xE1 Non B\xF3ng" }, n = o[(o.indexOf(C2.barCol || "blue") + 1) % o.length];
          self.setS("barCol", n);
          self.toast("M\xE0u c\xE1c thanh: " + N[n]);
        }),
        up: holdUp
      };
      if (samMode === "two") {
        sam.parts = [];
        sam.icS = 0;
        sam.tFs = 0;
        sam.temp = "";
      }
      const openTheme = () => self.setState({ scr: "theme", last: Date.now() });
      const BUILT = ["neon", "outback", "coast", "melb", "neonau", "sgcenter", "sgnight", "mekong", "rain"];
      const TGROUPS = TGROUPS0;
      const COCKPITS = [["lowpoly", "Low-Poly"], ["neon", "Neon"], ["real", "Th\u1EADt"], ["hiace", "HiAce C\u1EE7a Tom"], ["lux", "Xe Sang"], ["sport", "Th\u1EC3 Thao"], ["ev", "Xe \u0110i\u1EC7n T\u01B0\u01A1ng Lai"], ["retro70", "C\u1ED5 \u0110i\u1EC3n 70"], ["offroad", "4WD Off-Road"], ["truck", "Xe T\u1EA3i \u0110\u01B0\u1EDDng D\xE0i"], ["none", "Kh\xF4ng Tapl\xF4 (HUD)"], ["pixel", "Retro Pixel 8-bit"]];
      const GAUGES = [["auto", "Theo Giao Di\u1EC7n"], ["classic", "C\u1ED5 \u0110i\u1EC3n"], ["neon", "Neon"], ["bar", "Thanh Ngang"], ["minimal", "T\u1ED1i Gi\u1EA3n"], ["rings", "V\xF2ng L\u1ED3ng"], ["rally", "Rally"], ["retro", "Retro X\u01B0a"]];
      const GMAP = { lp_au: "classic", neon: "neon", synth: "neon", cyber: "neon", neonau: "neon", rally: "rally", plane: "rings", sgold: "retro", glass: "classic", outback: "bar", coast: "bar", melb: "bar", dandenong: "bar", yarra: "bar", snow: "bar", lp_farm: "bar", lp_coast: "bar", lp_outback: "bar", lp_melb: "bar", lp_dande: "bar", lp_yarra: "bar", lp_snow: "bar", lp_autumn: "bar", lp_wheat: "bar" };
      const CP_AUTO = { outback: "offroad", lp_outback: "offroad", rally: "sport", synth: "neon", cyber: "neon", neon: "neon", neonau: "neon", sgold: "retro70", hud: "none", plane: "none" };
      const chip = (on) => ({ bg: on ? "#FBB040" : "#0D2C40", fg: on ? "#2A1A00" : "#E8F1F5" });
      const thTheme = C2.lpTheme || "lp_au";
      const TH_DEF = ["lp_au", "neon", "lp_coast", "lp_saigon"], thExtra = Array.isArray(C2.thExtra) ? C2.thExtra : [];
      const regionTheme = C2.autoScene && thTheme.indexOf("lp_") === 0 && window.__regionScene ? window.__regionScene : null;
      const curTheme = regionTheme || thTheme;
      const curCockpit = C2.cockpitAuto && CP_AUTO[curTheme] ? CP_AUTO[curTheme] : C2.cockpit2 || "lowpoly";
      const curGauge = C2.gaugeAuto ? GMAP[curTheme] || "minimal" : C2.gaugeManual || "classic";
      window.__curGauge = curGauge;
      const engineOn = curTheme.indexOf("lp_") === 0 || BUILT.indexOf(curTheme) < 0 || C2.drawStyle === "poly" || curCockpit !== "neon";
      const sunNow = tod;
      const LIMV = LV.limit || null;
      const sceneCfg = { on: engineOn && !nar, noGauge: true, slim: true, theme: curTheme, style: curTheme.indexOf("lp_") === 0 ? "poly" : C2.drawStyle === "poly" ? "poly" : "flat", cockpit: curCockpit, gauge: curGauge, tod: sunNow, wx: wk === "night" ? "clear" : wk === "cloudy" ? "cloud" : wk, drive, moveMode: C2.sceneMove || "still", dim: drive && C2.calm ? 0.25 : 0, unit: C2.unit === "kmg" ? "km/g" : "km/h" };
      const sk = JSON.stringify(sceneCfg);
      const lpOn = engineOn && !nar;
      const spF = Math.min(1, (APP ? LV.speed || 0 : drive ? S.speed : 0) / 160);
      const overC = sb.c === "#FF7A7A" || sb.c === "#FFC46B" ? sb.c : null;
      const nxtStop = (() => {
        try {
          return rt && rt.stops ? rt.stops.find((x) => x.cls === "nxt") : null;
        } catch (e) {
          return null;
        }
      })();
      dk = {
        on: !nar && (C2.spPanel || "a") === "off",
        // 0.9.18 (#178): the centre gauge only when the right speed panel is off
        arc: (348 * spF).toFixed(1) + " 465",
        arcC: overC || "#5FD4F0",
        arc2: (292 * spF).toFixed(1) + " 390",
        arcC2: overC || "#FBB040",
        numC: overC || "#FFFFFF",
        unit: C2.unit === "mph" ? "MPH" : "KM/G",
        note: nxtStop ? nxtStop.dist + " \xB7 " + nxtStop.name.split(" (")[0].slice(0, 14) : sb.limNote || "",
        gx: 846,
        sx: 950
      };
      mpPos = { L: "auto", R: "20px", W: 552 };
      if (window.TCScene && sk !== window.__sceneKey) {
        window.__sceneKey = sk;
        window.TCScene.set(sceneCfg);
      }
      if (window.TCScene) window.TCScene.set({ speed: APP ? LV.speed || 0 : drive ? S.speed : 0, limit: LIMV ? LIMV.v : 0 });
      if (!engineOn && window.__tc) {
        const want = { theme: curTheme, cockpit: "neon", gauge: curGauge };
        const ts = window.__tc.state;
        if (ts.theme !== want.theme || ts.gauge !== want.gauge || ts.cockpit !== "neon") window.__tc.setState(want);
      }
      if (!window.__thumbs) window.__thumbs = {};
      const thumbOf = (k) => {
        const key = k + "|" + (k.indexOf("lp_") === 0 ? "poly" : C2.drawStyle);
        if (!window.__thumbs[key] && window.TCScene && S.scr === "theme") {
          try {
            window.__thumbs[key] = window.TCScene.thumb(k, k.indexOf("lp_") === 0 ? "poly" : C2.drawStyle === "poly" ? "poly" : "flat", "none", 256, 144);
          } catch (e) {
            window.__thumbs[key] = "";
          }
        }
        return window.__thumbs[key] || "";
      };
      const th = {
        homeBg: [[true, "\u{1F5FA} B\u1EA3n \u0110\u1ED3"], [false, "\u{1F3D4} C\u1EA3nh Low-Poly"]].map(([k, l]) => Object.assign({ label: l, on: C2.homeMap !== false === k ? "true" : "false", pick: () => self.setS("homeMap", k) }, chip(C2.homeMap !== false === k))),
        styles: [["flat", "G\u1ED1c"], ["poly", "Low-Poly"]].map(([k, l]) => Object.assign({ label: l, on: (C2.drawStyle || "poly") === k ? "true" : "false", pick: () => self.setS("drawStyle", k) }, chip((C2.drawStyle || "poly") === k))),
        // #52: a few themes by default; the rest are added from "Thêm Giao Diện" (only what is shown gets drawn)
        groups: (S.thMore ? TGROUPS.map(([label, items2]) => [label, items2.filter(([k]) => TH_DEF.indexOf(k) < 0)]) : [["\u0110ANG D\xD9NG", TGROUPS.reduce((a, g) => a.concat(g[1]), []).filter(([k], i, arr) => (TH_DEF.indexOf(k) >= 0 || thExtra.indexOf(k) >= 0 || k === thTheme) && arr.findIndex((x) => x[0] === k) === i).sort((a, b) => (TH_DEF.indexOf(a[0]) < 0 ? 99 : TH_DEF.indexOf(a[0])) - (TH_DEF.indexOf(b[0]) < 0 ? 99 : TH_DEF.indexOf(b[0])))]]).map(([label, items2]) => ({ label, items: items2.map(([k, l]) => {
          const added = thExtra.indexOf(k) >= 0, isDef = TH_DEF.indexOf(k) >= 0;
          return {
            label: l,
            img: thumbOf(k),
            sw: "#0B2436",
            on: thTheme === k ? "true" : "false",
            badge: S.thMore ? added ? "\u2713 \u0110\xE3 th\xEAm" : "+ Th\xEAm" : isDef ? "" : "B\u1ECF",
            badgeOn: !!(S.thMore || !isDef),
            badgeBg: S.thMore ? added ? "#FBB040" : "rgba(3,17,28,0.85)" : "rgba(120,20,30,0.85)",
            badgeFg: S.thMore && added ? "#2A1A00" : "#FFFFFF",
            ring: thTheme === k ? "inset 0 0 0 3px #FBB040, 0 0 12px rgba(251,176,64,0.5)" : "inset 0 0 0 1px rgba(255,255,255,0.15)",
            pick: () => {
              if (S.thMore) {
                const nx = added ? thExtra.filter((x) => x !== k) : thExtra.concat([k]);
                self.setS("thExtra", nx);
                if (!added) self.toast("\u0110\xE3 th\xEAm " + l + " v\xE0o Giao Di\u1EC7n");
              } else self.save({ set: Object.assign({}, C2, { lpTheme: k, homeMap: false }) });
            },
            drop: (e) => {
              if (e && e.stopPropagation) e.stopPropagation();
              if (isDef) return;
              self.setS("thExtra", thExtra.filter((x) => x !== k));
              if (thTheme === k) self.setS("lpTheme", "lp_au");
            }
          };
        }) })),
        more: !!S.thMore,
        moreL: S.thMore ? "\u2713 Xong" : "+ Th\xEAm Giao Di\u1EC7n (" + (TGROUPS.reduce((a, g) => a + g[1].length, 0) - TH_DEF.length) + " ki\u1EC3u)",
        toggleMore: () => self.setState({ thMore: !S.thMore }),
        cockpits: COCKPITS.map(([k, l]) => Object.assign({ label: l, on: (C2.cockpit2 || "lowpoly") === k ? "true" : "false", pick: () => self.setS("cockpit2", k) }, chip((C2.cockpit2 || "lowpoly") === k))),
        gauges: GAUGES.map(([k, l]) => {
          const on = k === "auto" ? !!C2.gaugeAuto : !C2.gaugeAuto && C2.gaugeManual === k;
          return Object.assign({ label: l, on: on ? "true" : "false", pick: () => k === "auto" ? self.setS("gaugeAuto", true) : self.save({ set: Object.assign({}, C2, { gaugeAuto: false, gaugeManual: k }) }) }, chip(on));
        }),
        toggles: [
          ["autoScene", "T\u1EF1 \u0111\u1ED5i c\u1EA3nh theo v\xF9ng", "\u0110i qua th\xE0nh ph\u1ED1, ngo\u1EA1i \xF4, \u0111\u1ED3ng qu\xEA, r\u1EEBng, bi\u1EC3n\u2026 c\u1EA3nh t\u1EF1 \u0111\u1ED5i (c\u1EA3nh Low-Poly)"],
          ["cockpitAuto", "Bu\u1ED3ng l\xE1i theo giao di\u1EC7n", "Outback \u2192 4WD, Rally \u2192 Th\u1EC3 Thao, Synthwave \u2192 Neon\u2026"],
          ["sceneSlow", "C\u1EA3nh ch\u1EA1y r\u1EA5t ch\u1EADm khi xe ch\u1EA1y", "T\u1EAFt = c\u1EA3nh \u0111\u1EE9ng y\xEAn khi xe ch\u1EA1y (\u0111\u1EE1 nh\u1EE9c m\u1EAFt)"],
          ["calm", "D\u1ECBu M\u1EAFt khi xe ch\u1EA1y", "N\u1EC1n t\u1ED1i v\xE0 m\u1EDD h\u01A1n"]
        ].map(([k, l, sub]) => {
          const on = k === "sceneSlow" ? C2.sceneMove === "slow" : !!C2[k];
          return Object.assign({ label: l, sub, on: on ? "true" : "false", state: on ? "M\u1EDF" : "T\u1EAFt", swBg: on ? "#FBB040" : "#2B4252", knobX: on ? 32 : 4, tick: on ? "\u2713" : "", pick: () => k === "sceneSlow" ? self.setS("sceneMove", on ? "still" : "slow") : self.setS(k, !on) }, chip(on));
        }),
        note: regionTheme ? "\u0110ang t\u1EF1 \u0111\u1ED5i c\u1EA3nh theo v\xF9ng: " + (window.TCScene ? window.TCScene.names(regionTheme) : regionTheme) + ' \xB7 kho\xE1 c\u1EA3nh: t\u1EAFt "T\u1EF1 \u0111\u1ED5i c\u1EA3nh theo v\xF9ng"' : "Ch\u1ECDn l\xE0 \u0111\u1ED5i ngay. Ki\u1EC3u v\u1EBD G\u1ED1c / Low-Poly \xE1p d\u1EE5ng cho m\u1ECDi giao di\u1EC7n; nh\xF3m Low-Poly lu\xF4n v\u1EBD Low-Poly."
      };
      const OB = LV.obd || null;
      const engT = APP ? OB && OB.coolant != null ? Math.round(OB.coolant) + "\xB0" : "--" : "88\xB0";
      const voltT = APP ? OB && OB.volt != null ? OB.volt.toFixed(1) + " V" : "-- V" : "14.1 V";
      const obdHint = APP && !OB && LV.obdSt === "wait" ? "M\u1EDF m\xE1y \u0111\u1EC3 n\u1ED1i OBD" : "";
      const nxS = list[nextIdx];
      const upL = APP && LT && nxS ? "CH\u1EB6NG GH\xC9 K\u1EBE" : "S\u1EAEP T\u1EDAI";
      const upMain = APP && LT && nxS ? nxS.name + " \xB7 " + (nxS.km - pos) + " km" : APP ? street : "Qu\u1EB9o tr\xE1i \xB7 300 m";
      const cp = { next: nxS ? nxS.name : "\u2014", nextSub: nxS ? "c\xF2n " + (nxS.km - pos) + " km \xB7 d\u1EF1 ki\u1EBFn " + fmt(timeAt(nxS.km), inSA(nxS.km)) + (inSA(nxS.km) ? " gi\u1EDD SA" : "") : "", left: TOTAL - pos + " km", eta: fmt(endMin, isGo), rest: restLeft <= 20 ? "Ngh\u1EC9 ch\xE2n sau " + restLeft + " ph\xFAt n\u1EEFa" : "Ngh\u1EC9 sau " + String(C2.rest).replace(".", ",") + " gi\u1EDD l\xE1i li\xEAn t\u1EE5c", full: () => tcn("split", "off") };
      const saveWs = () => {
        if (!S.wsSel.length) {
          self.toast("Ch\u1ECDn \xEDt nh\u1EA5t 1 app");
          return;
        }
        const ed = S.wsEdit != null && S.wsList[S.wsEdit];
        const w = { name: (S.wsName || "").trim() || "Workspace " + (S.wsList.length + 1), apps: S.wsSel.slice(), pcts: wsP.slice(), rt: S.rtCheck };
        const list2 = ed ? S.wsList.map((x, k) => k === S.wsEdit ? w : x) : S.wsList.concat([w]);
        self.save({ wsList: list2, createOpen: false, wsName: "", wsSel: [], wsPct: null, wsEdit: null, rtCheck: false });
        self.toast((ed ? "\u0110\xE3 s\u1EEDa Workspace " : "\u0110\xE3 l\u01B0u Workspace ") + w.name);
      };
      const addHere = () => {
        if (!APP) {
          self.setState({ dlg: null });
          return;
        }
        if (LV.lat == null) {
          self.setState({ addMsg: "Ch\u01B0a c\xF3 GPS" });
          return;
        }
        addPlaceStop({ name: PL && PL.street || "Ch\u1ED7 \u0111\xE3 l\u01B0u", addr: PL ? [PL.suburb, PL.state].filter(Boolean).join(" ") : "", lat: LV.lat, lon: LV.lon, k: "rest" });
        self.setState({ dlg: null });
      };
      const addNear = (() => {
        const pts = window.__rtRealPts || (S.tripId && (S.trips || []).find((t) => t.id === S.tripId) || {}).pts;
        return pts && pts.length ? pts[Math.floor(pts.length / 2)] : LV.lat != null ? [LV.lat, LV.lon] : APP ? null : [-37.7466, 144.7326];
      })();
      const addSearch = (q2) => {
        clearTimeout(self.addT);
        if (!NV || (q2 || "").trim().length < 3) {
          self.setState({ addRes: [], addBusy: false });
          return;
        }
        self.setState({ addBusy: true, addMsg: "\u0110ang t\xECm\u2026", addRetry: false });
        self.addT = setTimeout(() => NV.search(q2, addNear, (r, err) => self.setState({ addRes: r || [], addBusy: false, addMsg: err && !(r || []).length ? "M\u1EA1ng ch\u1EADm \u2014 kh\xF4ng t\xECm \u0111\u01B0\u1EE3c" : (r || []).length ? "Ch\u1EA1m m\u1ED9t ch\u1ED7 \u0111\u1EC3 th\xEAm v\xE0o chuy\u1EBFn" : "Kh\xF4ng t\xECm th\u1EA5y \u2014 th\u1EED g\xF5 th\xEAm t\xEAn v\xF9ng (vd Parafield Gardens SA)", addRetry: !!err })), 300);
      };
      const addPick = (p) => {
        if (!p || p.lat == null) return;
        addPlaceStop({ name: p.name, addr: p.sub || p.addr || "", lat: p.lat, lon: p.lon, k: "food" });
        self.setState({ dlg: null, addQ: "", addLink: "", addMsg: "", addRes: [] });
      };
      const addFind = () => {
        if (!APP) {
          self.setState({ dlg: null });
          return;
        }
        const link = (S.addLink || "").trim(), q2 = (S.addQ || "").trim();
        if (!link && !q2) {
          self.setState({ addMsg: "G\xF5 t\xEAn/\u0111\u1ECBa ch\u1EC9 ho\u1EB7c d\xE1n link" });
          return;
        }
        if (!link && (S.addRes || []).length) {
          addPick(S.addRes[0]);
          return;
        }
        if (!link) {
          addSearch(q2);
          return;
        }
        self.setState({ addMsg: "\u0110ang \u0111\u1ECDc link\u2026", addRetry: false });
        let done = false;
        const to = setTimeout(() => {
          if (done) return;
          done = true;
          window.__geoCb = null;
          self.setState({ addMsg: "M\u1EA1ng ch\u1EADm \u2014 kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c link", addRetry: true });
        }, 1e4);
        window.__geoCb = (r) => {
          if (done) return;
          done = true;
          clearTimeout(to);
          if (!r || r.lat == null) {
            self.setState({ addMsg: "Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c ch\u1ED7 trong link n\xE0y", addRetry: true });
            return;
          }
          addPick({ name: r.name || "Ch\u1ED7 gh\xE9", sub: r.addr || "", lat: r.lat, lon: r.lon });
        };
        tcn("geocode", link);
      };
      const fmtT = (ms) => {
        if (!ms || ms < 0) return "0:00";
        const t = Math.round(ms / 1e3);
        return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
      };
      const silk = (amp, ph2) => {
        let d2 = "M0 40 L0 " + (24 - amp * Math.sin(ph2)).toFixed(1);
        for (let x = 0; x <= 600; x += 25) d2 += " L" + x + " " + (24 - amp * Math.sin(ph2 + x / 200 * 6.2832)).toFixed(1);
        return d2 + " L600 40 Z";
      };
      const JL = window.__jbLook || {};
      const jbBar = "#FBB040";
      const barA = (C2.barAlpha != null ? C2.barAlpha : 90) / 100;
      const artC = MD && /^#[0-9a-f]{6}$/i.test(MD.col || "") ? MD.col : "";
      const artC2 = artC ? (() => {
        const n = parseInt(artC.slice(1), 16);
        const mix = (v) => Math.round(v + (255 - v) * 0.45);
        return "rgb(" + mix(n >> 16) + "," + mix(n >> 8 & 255) + "," + mix(n & 255) + ")";
      })() : "";
      const jb = {
        posL: fmtT(MD && MD.pos),
        durL: fmtT(MD && MD.dur),
        ring: "#FBB040",
        bg: "linear-gradient(180deg, rgba(40,62,80," + barA.toFixed(2) + "), rgba(9,26,38," + Math.min(1, barA + 0.04).toFixed(2) + "))",
        w1: silk(11, 0),
        w2: silk(8, 2.1),
        wc1: artC || "#5FD4F0",
        wc2: artC ? artC2 : "#FBB040",
        waveOp: C2.vizOn === false ? 0 : (C2.waveOp != null ? C2.waveOp : 90) / 100 * (drive ? 0.6 : 1),
        waveH: C2.waveH != null ? C2.waveH : 34,
        discCls: playing && !drive ? "disc-on" : "",
        bar: jbBar,
        btnC: "",
        edgeC: "",
        jbBg: "none",
        rec: APP && BI && !!MD && MD.builtin && MD.kind === "radio" && playing || APP && playing && !!MD && MD.pkg === "com.tomstechsolutions.jukebox" && (/radio|podcast/.test(((window.__jbLib || {}).now || {}).kind || "") || S.src === "podcast" || S.src === "radio" || /radio|trực tiếp|live|podcast|tập /i.test((MD.artist || "") + " " + (MD.title || ""))),
        recTap: () => {
          if (!APP) return;
          if (BI && MD && MD.builtin) {
            tcn("mus", JSON.stringify({ cmd: "rec" }));
            self.toast(MD.rec ? "\u0110\xE3 d\u1EEBng th\xE2u" : "B\u1EAFt \u0111\u1EA7u th\xE2u \u0111\xE0i " + (MD.station || ""));
          } else {
            const wasRec = !!((window.__jbLib || {}).now || {}).recording;
            tcn("media", "jb:" + JSON.stringify({ kind: "record", name: "" }));
            self.toast(wasRec ? "\u0110\xE3 d\u1EEBng th\xE2u (Tom\u2019s Jukebox)" : "Tom\u2019s Jukebox b\u1EAFt \u0111\u1EA7u th\xE2u");
            setTimeout(() => tcn("media", "jbquery"), 1500);
          }
        },
        recOn: !!(MD && MD.rec) || !!(MD && MD.pkg === "com.tomstechsolutions.jukebox" && ((window.__jbLib || {}).now || {}).recording)
      };
      const idleMs = (C2.idleMin == null ? 3 : C2.idleMin) * 6e4;
      const NV0 = window.NAV, navOn0 = !!(NV0 && NV0.st && (NV0.st.active || NV0.st.route));
      if (navOn0 || (LV.speed || 0) >= 5) self.__busyAt = S.now;
      const idleAuto = C2.idleOn && C2.idleMin !== 0 && APP && !drive && !navOn0 && !(LV.speed >= 5) && S.scr === "home" && !S.mpOpen && !S.va && !S.peek && !S.lyOpen && !S.wsOpen && !S.ntOpen && !S.calOpen && !S.listOpen && !S.createOpen && !(typeof window !== "undefined" && window.__tcEditOpen && window.__tcEditOpen()) && S.now - Math.max(S.last || S.now, self.__busyAt || 0) >= idleMs;
      const idlOn = !nar && (S.clkBig || S.idleOn || idleAuto);
      const ist = C2.idleClock === "theme" ? { neon: "neon", synth: "neon", cyber: "neon", rally: "led", plane: "led", sgold: "retro", outback: "sign", coast: "sign", melb: "sign", lp_au: "min" }[C2.lpTheme] || "min" : C2.idleClock || "min";
      const IS = {
        min: { fw: 200, font: "'Overpass',sans-serif", c: "#FFFFFF", ls: "0", glow: "0 2px 12px rgba(0,0,0,0.3)", plate: "transparent", border: "0", pad: "0" },
        neon: { fw: 400, font: "'Chakra Petch',sans-serif", c: "#9FF3FF", ls: "4px", glow: "0 0 18px rgba(63,224,255,0.8)", plate: "transparent", border: "0", pad: "0" },
        led: { fw: 500, font: "'Courier New',monospace", c: "#FF5A3C", ls: "6px", glow: "0 0 10px rgba(255,90,60,0.7)", plate: "rgba(0,0,0,0.75)", border: "2px solid #333", pad: "6px 18px" },
        sign: { fw: 700, font: "'Overpass',sans-serif", c: "#FFFFFF", ls: "2px", glow: "none", plate: "#0B6B3A", border: "4px solid #FFFFFF", pad: "6px 22px" },
        retro: { fw: 400, font: "Georgia,serif", c: "#F3DFAE", ls: "2px", glow: "0 2px 8px rgba(0,0,0,0.5)", plate: "rgba(60,40,20,0.55)", border: "2px solid #C9A86A", pad: "4px 20px" }
      };
      const isS = IS[ist] || IS.min;
      const hA = (d.getHours() % 12 + d.getMinutes() / 60) * 30 * Math.PI / 180, mA = d.getMinutes() * 6 * Math.PI / 180;
      let tk = "";
      for (let i = 0; i < 12; i++) {
        const a = i * 30 * Math.PI / 180, r1 = i % 3 ? 40 : 36;
        tk += "M" + (50 + Math.sin(a) * r1).toFixed(1) + " " + (50 - Math.cos(a) * r1).toFixed(1) + "L" + (50 + Math.sin(a) * 44).toFixed(1) + " " + (50 - Math.cos(a) * 44).toFixed(1);
      }
      const WXH = LV.wx && LV.wx.hourly || [];
      const WXD = LV.wx && LV.wx.daily || [];
      const EMO = { clear: "\u2600", night: "\u263E", cloudy: "\u2601", rain: "\u{1F327}", storm: "\u26C8", fog: "\u{1F32B}" };
      const shift = Math.floor(S.now / 12e4) % 6;
      const IC = {
        clear: [{ d: "M32 20a12 12 0 1 0 0.01 0z", f: "#FFC94A", s: "none", w: 0 }, { d: "M32 6v7M32 51v7M6 32h7M51 32h7M13 13l5 5M46 46l5 5M13 51l5-5M46 18l5-5", f: "none", s: "#FFC94A", w: 4 }],
        night: [{ d: "M40 10a22 22 0 1 0 14 34 18 18 0 0 1-14-34z", f: "#F3EFDC", s: "none", w: 0 }],
        cloudy: [{ d: "M24 13a11 11 0 1 0 0.01 0z", f: "#FFC94A", s: "none", w: 0 }, { d: "M22 46h26a9 9 0 0 0 0-18 13 13 0 0 0-25-2A10 10 0 0 0 22 46z", f: "#FFFFFF", s: "none", w: 0 }],
        rain: [{ d: "M16 34h30a10 10 0 0 0 0-20 14 14 0 0 0-27-3A11 11 0 0 0 16 34z", f: "#FFFFFF", s: "none", w: 0 }, { d: "M22 42l-3 8M33 42l-3 8M44 42l-3 8", f: "none", s: "#7FD0FF", w: 3.5 }],
        storm: [{ d: "M16 32h30a10 10 0 0 0 0-20 14 14 0 0 0-27-3A11 11 0 0 0 16 32z", f: "#D5DCE2", s: "none", w: 0 }, { d: "M34 34l-8 12h8l-5 10", f: "none", s: "#FFE066", w: 3.5 }],
        fog: [{ d: "M10 24h44M6 34h52M12 44h40", f: "none", s: "#E8EEF2", w: 4 }]
      };
      {
        const mp0 = moonPhase(Date.now());
        IC.cloudyN = [{ d: "M24 13a11 11 0 1 0 0.01 0z", f: "rgba(200,210,235,0.2)", s: "none", w: 0 }, { d: moonPath(mp0, 24, 24, 11) || "M0 0", f: "#F3EFDC", s: "none", w: 0 }, IC.cloudy[1]];
        IC.night = [{ d: "M32 12a20 20 0 1 0 0.01 0z", f: "rgba(200,210,235,0.2)", s: "none", w: 0 }, { d: moonPath(mp0, 32, 32, 20) || "M0 0", f: "#F3EFDC", s: "none", w: 0 }];
      }
      const icKey = (c, h) => {
        const k = c === "cloud" ? "cloudy" : c || "cloudy";
        return k === "clear" && h != null && (h < 6 || h >= 20) ? "night" : k;
      };
      const icOf = (c, h) => {
        const k = c === "cloud" ? "cloudy" : c;
        const nt = h != null && (h < 6 || h >= 20);
        if (k === "clear" && nt) return IC.night;
        if (k === "cloudy" && nt) return IC.cloudyN;
        return IC[k] || IC.cloudy;
      };
      const ilay = C2.idleLayout || "htc";
      const sunT = window.__sun || null;
      const hm = (t) => {
        if (!t) return "--:--";
        const x = new Date(t);
        return p2(x.getHours()) + ":" + p2(x.getMinutes());
      };
      const nowCode = wk === "night" ? "clear" : wk;
      const futH = WXH.filter((h) => new Date(h.t).getTime() > d.getTime()).slice(0, 5);
      const hrs = [{ t: "B\xE2y gi\u1EDD", code: nowCode, temp: WX ? WX.temp : null, hr: d.getHours() }].concat(futH.map((h) => ({ t: p2(new Date(h.t).getHours()) + "h", code: h.code === "night" ? "clear" : h.code, temp: h.temp, hr: new Date(h.t).getHours(), p: h.rain })));
      const tv = hrs.map((h) => h.temp).filter((v) => v != null);
      const tmin = Math.min.apply(null, tv.length ? tv : [0]), tmax = Math.max.apply(null, tv.length ? tv : [1]);
      const hx = (i) => 40 + i * (570 / Math.max(1, hrs.length - 1)), hyv = (v) => 130 - (v - tmin) / Math.max(1, tmax - tmin) * 50;
      const curve = hrs.map((h, i) => (i ? "L" : "M") + hx(i).toFixed(1) + " " + hyv(h.temp == null ? tmin : h.temp).toFixed(1)).join(" ");
      const days = WXD.slice(0, 5);
      const dlo = Math.min.apply(null, days.map((x) => x.lo).concat([99])), dhi = Math.max.apply(null, days.map((x) => x.hi).concat([-99]));
      const rng = Math.max(1, dhi - dlo);
      const dayName = (x, i) => i === 0 ? "H\xF4m nay" : i === 1 ? "Ng\xE0y mai" : THU[(/* @__PURE__ */ new Date(x.d + "T12:00")).getDay()];
      const minA = (d.getMinutes() + d.getSeconds() / 60) * 6 * Math.PI / 180, hrA = (d.getHours() % 12 + d.getMinutes() / 60) * 30 * Math.PI / 180, secA = d.getSeconds() * 6 * Math.PI / 180;
      const pol = (a, r) => [(100 + Math.sin(a) * r).toFixed(1), (100 - Math.cos(a) * r).toFixed(1)];
      let tk2 = "";
      for (let i = 0; i < 12; i++) {
        const a = i * 30 * Math.PI / 180, r1 = i % 3 ? 82 : 76;
        const p1 = pol(a, r1), p2b = pol(a, 88);
        tk2 += "M" + p1[0] + " " + p1[1] + "L" + p2b[0] + " " + p2b[1];
      }
      const sunArc = (() => {
        if (!sunT) return "M0 0";
        const ang = (t) => {
          const x = new Date(t);
          return (x.getHours() % 12 + x.getMinutes() / 60) * 30 * Math.PI / 180;
        };
        let a1 = ang(sunT.rise), a2 = ang(sunT.set);
        if (a2 <= a1) a2 += Math.PI * 2;
        if (a2 - a1 > Math.PI * 1.95) a2 = a1 + Math.PI * 1.95;
        const s1 = pol(a1, 93), s2 = pol(a2, 93);
        return "M" + s1[0] + " " + s1[1] + " A93 93 0 " + (a2 - a1 > Math.PI ? 1 : 0) + " 1 " + s2[0] + " " + s2[1];
      })();
      const hStr = (C2.clock === "12" ? d.getHours() % 12 || 12 : p2(d.getHours())) + "", mStr = p2(d.getMinutes());
      const flipM = self._lastM !== mStr;
      if (flipM) {
        self._lastM = mStr;
        self._flipAt = S.now;
      }
      const flipNow = S.now - (self._flipAt || 0) < 700;
      const idl = {
        on: idlOn,
        close: () => self.setState({ clkBig: false, idleOn: false, last: Date.now(), parkedAt: S.now }),
        bgOp: C2.idleWxBg === false ? 0 : 1,
        dark: tod === "night" ? 0.2 : 0.02,
        x: [0, 4, 8, 4, -4, -8][shift],
        y: [0, 3, 6, 3, -3, -6][shift],
        htc: ilay === "htc",
        glass: ilay === "glass",
        days3On: WXD.length > 0,
        analog: ilay === "analog",
        days5On: ilay !== "glass" && WXD.length > 0,
        h: hStr,
        m: mStr,
        flipH: flipNow && mStr === "00" ? "flp" : "",
        flipM: flipNow ? "flp" : "",
        icon: icOf(nowCode, d.getHours()),
        temp: WX ? Math.round(WX.temp) + "\xB0" : "--\xB0",
        desc: WX ? (WXVI[wk] || "") + (WX.rain ? " \xB7 m\u01B0a " + Math.round(WX.rain) + "%" : "") : "\u0110ang l\u1EA5y th\u1EDDi ti\u1EBFt\u2026",
        desc2: WX ? "\u2191" + Math.round(WX.hi) + "\xB0 \u2193" + Math.round(WX.lo) + "\xB0" + (WX.wind != null ? " \xB7 gi\xF3 " + Math.round(WX.wind) + " km/g" : "") + (PL && PL.suburb ? " \xB7 " + PL.suburb : "") : "",
        hilo: WX ? "\u2191" + Math.round(WX.hi) + "\xB0 \u2193" + Math.round(WX.lo) + "\xB0" : "",
        wind: WX && WX.wind != null ? "Gi\xF3 " + Math.round(WX.wind) + " km/g" : "Gi\xF3 --",
        rain: WX ? "M\u01B0a " + Math.round(WX.rain || 0) + "%" : "M\u01B0a --",
        rise: hm(sunT && sunT.rise),
        set: hm(sunT && sunT.set),
        date: THU[d.getDay()] + ", " + p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear(),
        sub: [C2.clkLunar !== false ? lunTxt : "", sunT ? "L\u1EB7n " + hm(sunT.set) : "", C2.idleVN ? "VN " + tzTime(d, "Asia/Ho_Chi_Minh") : ""].filter(Boolean).join(" \xB7 "),
        appt: C2.idleAppt !== false && AP && apMin > -15 && apMin < 600 ? "H\u1EB9n " + p2(new Date(AP.start).getHours()) + ":" + p2(new Date(AP.start).getMinutes()) + " \xB7 " + (AP.title || "") : "",
        place: PL && (PL.suburb || PL.street) ? PL.suburb || PL.street : "",
        hourly: C2.idleHourly !== false && hrs.length > 1,
        curve: curve || "M0 0",
        curveA: curve ? curve + " L" + hx(hrs.length - 1).toFixed(1) + " 160 L40 160 Z" : "M0 0",
        hours: hrs.map((h, i) => ({ t: h.t, icon: icOf(h.code, h.hr), p: h.p != null ? Math.round(h.p) + "%" : "", x: (20 + hx(i)).toFixed(0), ty: (14 + hyv(h.temp == null ? tmin : h.temp) - 26).toFixed(0), v: h.temp == null ? "--" : Math.round(h.temp) + "\xB0" })),
        days3: days.slice(0, 3).map((x, i) => ({ n: dayName(x, i), icon: icOf(x.code), hi: Math.round(x.hi) + "\xB0", lo: Math.round(x.lo) + "\xB0" })),
        days5: days.map((x, i) => ({ n: dayName(x, i), icon: icOf(x.code), hi: Math.round(x.hi) + "\xB0", lo: Math.round(x.lo) + "\xB0", l: ((x.lo - dlo) / rng * 100).toFixed(0), w: Math.max(6, (x.hi - x.lo) / rng * 100).toFixed(0) })),
        sunArc,
        ticks: tk2,
        hx: pol(hrA, 46)[0],
        hy: pol(hrA, 46)[1],
        mx: pol(minA, 70)[0],
        my: pol(minA, 70)[1],
        sx: pol(secA, 78)[0],
        sy: pol(secA, 78)[1]
      };
      window.__idleOn = idlOn;
      if (idlOn && window.TCIdle) {
        const EN = C2.lang === "en";
        const DOWF = EN ? ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] : ["Ch\xFAa Nh\u1EADt", "Th\u1EE9 Hai", "Th\u1EE9 Ba", "Th\u1EE9 T\u01B0", "Th\u1EE9 N\u0103m", "Th\u1EE9 S\xE1u", "Th\u1EE9 B\u1EA3y"];
        const DOWS = EN ? ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] : ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
        const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const WXEN = { clear: "Sunny", night: "Clear", cloudy: "Cloudy", rain: "Rain", storm: "Storm", fog: "Fog" };
        const lunD = lun ? EN ? "Lunar " + lun[0] + "/" + lun[1] + (lun[0] === 15 ? " \xB7 Full moon" : lun[0] === 1 ? lun[1] === 1 ? " \xB7 Lunar New Year" : " \xB7 New moon" : "") : lunTxt : "";
        const angOf = (t) => {
          if (!t) return null;
          const x = new Date(t);
          return (x.getHours() % 12 + x.getMinutes() / 60) * 30;
        };
        const ist2 = ilay === "3d" ? C2.idle3d === "retro" ? "r3d" : "m3d" : { glass: "mini", htc: "htc", analog: "analog" }[ilay] || ilay;
        const dDays = days.map((x, i) => ({ n: i === 0 ? EN ? "Today" : "H\xF4m nay" : DOWS[(/* @__PURE__ */ new Date(x.d + "T12:00")).getDay()].replace(/^(.)(.*)$/, (m, a, b) => EN ? a + b.toLowerCase() : m), code: x.code === "cloud" ? "cloudy" : x.code || "cloudy", hi: Math.round(x.hi), lo: Math.round(x.lo), l: ((x.lo - dlo) / rng * 100).toFixed(0), w: Math.max(6, (x.hi - x.lo) / rng * 100).toFixed(0) }));
        const descE = WX ? (EN ? WXEN : WXVI)[wk] || "" : EN ? "Getting the weather\u2026" : "\u0110ang l\u1EA5y th\u1EDDi ti\u1EBFt\u2026";
        const plName = PL && (PL.suburb || PL.street) || "";
        const idata = {
          style: ist2,
          lang: EN ? "en" : "vi",
          H: hStr.length < 2 ? "0" + hStr : hStr,
          M: mStr,
          H24: d.getHours(),
          sec: d.getSeconds(),
          night: tod === "night",
          date: EN ? DOWF[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()] : DOWF[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1),
          dowShort: DOWS[d.getDay()],
          dm: d.getDate() + "/" + (d.getMonth() + 1),
          place: C2.idlePlace !== false ? plName : "",
          photoOn: C2.idlePhoto === true,
          photoPlace: plName,
          st: PL && PL.state ? PL.state : "VIC",
          code: icKey(nowCode, d.getHours()),
          temp: WX ? Math.round(WX.temp) + "\xB0" : "--\xB0",
          desc: descE,
          descShort: descE.split(" ")[0],
          hilo: WX ? "\u2191" + Math.round(WX.hi) + "\xB0 \u2193" + Math.round(WX.lo) + "\xB0" : "",
          rainP: WX && WX.rain ? (EN ? "rain " : "m\u01B0a ") + Math.round(WX.rain) + "%" : "",
          sub: [C2.clkLunar !== false ? lunD : "", C2.idleVN ? (EN ? "Vietnam " : "VN ") + tzTime(d, "Asia/Ho_Chi_Minh") : ""].filter(Boolean).join(" \xB7 "),
          sunL: sunT ? (EN ? "Sunrise " : "M\u1ECDc ") + hm(sunT.rise) + (EN ? " \xB7 Sunset " : " \xB7 L\u1EB7n ") + hm(sunT.set) : "",
          riseA: sunT ? angOf(sunT.rise) : null,
          setA: sunT ? angOf(sunT.set) : null,
          appt: C2.idleAppt !== false && AP && apMin > -15 && apMin < 600 ? p2(new Date(AP.start).getHours()) + ":" + p2(new Date(AP.start).getMinutes()) + " \xB7 " + (AP.title || "") : "",
          days: dDays,
          batt: LV.batt != null ? (EN ? "Battery " : "Pin ") + LV.batt + "%" : ""
        };
        Object.assign(idata, { shift, bgOp: C2.idleWxBg === false ? 0 : 1, dark: tod === "night" ? 0.2 : 0.02, edge: false });
        const MONF = EN ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] : ["Th\xE1ng 1", "Th\xE1ng 2", "Th\xE1ng 3", "Th\xE1ng 4", "Th\xE1ng 5", "Th\xE1ng 6", "Th\xE1ng 7", "Th\xE1ng 8", "Th\xE1ng 9", "Th\xE1ng 10", "Th\xE1ng 11", "Th\xE1ng 12"];
        const hol = (holidaysOf(d.getFullYear())[ymd(d)] || []).map((h) => h.name)[0] || "";
        const tetI = tetInfo(d), lunArr = lun || null;
        const CAN2 = ["Canh", "T\xE2n", "Nh\xE2m", "Qu\xFD", "Gi\xE1p", "\u1EA4t", "B\xEDnh", "\u0110inh", "M\u1EADu", "K\u1EF7"], CHI2 = ["Th\xE2n", "D\u1EADu", "Tu\u1EA5t", "H\u1EE3i", "T\xFD", "S\u1EEDu", "D\u1EA7n", "M\xE3o", "Th\xECn", "T\u1EF5", "Ng\u1ECD", "M\xF9i"];
        const lyName = lunArr ? CAN2[lunArr[2] % 10] + " " + CHI2[lunArr[2] % 12] : "";
        Object.assign(idata, {
          day: d.getDate(),
          mon: d.getMonth(),
          dow: d.getDay(),
          dowFull: DOWF[d.getDay()],
          monYear: MONF[d.getMonth()] + " \xB7 " + d.getFullYear(),
          holiday: hol,
          lunarFull: lunArr ? EN ? "day " + lunArr[0] + ", month " + lunArr[1] + " \xB7 " + lyName : lunArr[0] + " th\xE1ng " + lunArr[1] + " \xB7 " + lyName : "",
          lunarShort: lunArr ? (EN ? "Lunar " : "\xC2L ") + lunArr[0] + "/" + lunArr[1] : "",
          riseMin: sunT ? new Date(sunT.rise).getHours() * 60 + new Date(sunT.rise).getMinutes() : null,
          setMin: sunT ? new Date(sunT.set).getHours() * 60 + new Date(sunT.set).getMinutes() : null,
          cath: C2.cathOn !== false && window.TCCath ? window.TCCath.day(d, EN ? "en" : "vi") : null,
          tet: tetI
        });
        if (C2.tetAuto !== false && tetI && Math.abs(tetI.days) <= 14) idata.style = "tet";
        window.__skyNoMoon = idata.style === "m3d" || idata.style === "r3d" || /^w3/.test(idata.style);
        window.__lunarNow = lunArr;
        window.__skyLite = fxLite;
        if (LV.lat != null) window.__skyLL = [LV.lat, LV.lon];
        window.__solar2lunar = solar2lunar;
        if (window.TCMoon) {
          const mi = TCMoon.info(d.getTime(), lunArr ? [lunArr[0], lunArr[1]] : null), mp2 = moonPhase(d.getTime());
          Object.assign(idata, { moonImg: TCMoon.url(300, mp2, { halo: true }), moonSm: TCMoon.url(120, mp2), moonName: (mi.special.length ? mi.special.join(" \xB7 ") + " \xB7 " : "") + (EN ? mi.nameEn : mi.name) + " \xB7 " + mi.lit + "%", var: (idata.var || "") + (TCMoon.ready() ? "m" : "") });
        }
        Object.assign(idata, { fsec: C2.flipSec !== false, fsnd: !!C2.flipSnd, font: C2.clkFont || "bold" });
        window.__tcGlassTint = C2.glassTint !== false;
        window.__idleClose = () => self.setState({ clkBig: false, idleOn: false, last: Date.now(), parkedAt: S.now });
        try {
          window.TCIdle.paint(idata);
        } catch (e) {
          console.log("idle " + e);
        }
        try {
          const ws2 = window.__wxState || {}, fxm = C2.idleFx || "all";
          if (window.TCWxFx) window.TCWxFx({ on: fxm === "all" && idata.style !== "m3d" && idata.style !== "r3d" && idata.style !== "sky" && !/^w3/.test(idata.style), style: idata.style, kind: ws2.wind && (ws2.kind === "clear" || ws2.kind === "cloudy") ? "wind" : ws2.kind, tod: ws2.tod, lite: fxLite });
        } catch (e) {
        }
      } else {
        if (window.TCIdle && window.TCIdle.isOn()) window.TCIdle.hide();
        if (window.TCWxFx) window.TCWxFx(null);
      }
      const NV = window.NAV || null;
      if (S.scr === "trip" || S.scr === "contacts") S.scr = "home";
      const shell = !nar && (S.scr === "home" || S.scr === "rt");
      if (window.tcLangSync) window.tcLangSync(C2.lang === "en" ? "en" : "vi");
      if (NV) {
        NV.cfg.engine = "gl";
        NV.cfg.icons = "blue";
        NV.cfg.autoDl = C2.mapAutoDl !== false;
        ["camVoice", "rooOn", "rooVoice", "restOn", "borderOn", "wxRoute", "wxVoice", "lowOn", "tunOn", "curveOn", "glareOn", "dirtOn"].forEach((k) => {
          NV.cfg[k] = C2[k] !== false;
        });
        NV.cfg.vanH = C2.vanSet ? (C2.vanH || 230) / 100 : 0;
        NV.cfg.camOn = C2.navCams !== false;
        NV.cfg.tilt = C2.mapTilt !== false;
        NV.cfg.hereKey = C2.hereKey || "";
        NV.cfg.rec = !!C2.driveRec;
        NV.cfg.rotate = C2.navHeading !== false;
        NV.cfg.cams = C2.navCams !== false;
        NV.cfg.histOff = C2.tripLog === false;
        NV.cfg.parkMode = C2.parkMode || "auto";
        NV.cfg.icons = C2.mapIcons || "blue";
        NV.cfg.trafficOn = C2.trafficOn !== false;
        NV.cfg.hazardOn = C2.hazardOn !== false;
        NV.cfg.vicKey = C2.vicKey || "";
        NV.cfg.mute = C2.navVoice === false;
        NV.cfg.clip = C2.vnVoice === "doan" || C2.vnVoice === "son";
        NV.cfg.voiceLang = C2.voiceLang || "auto";
        NV.cfg.lanes = C2.laneOn !== false;
        NV.cfg.rail = C2.railOn !== false;
        NV.cfg.fuel = C2.fuelOn !== false;
        NV.cfg.fuelKey = C2.fuelKey || "";
        NV.cfg.fuelType = C2.fuelType || "U91";
        NV.cfg.destWx = C2.destWx !== false;
        NV.cfg.bld3d = C2.map3dBld !== false;
        NV.cfg.textScale = { m: 1, l: 1.25, xl: 1.5 }[C2.mapText || "l"] || 1.25;
        NV.cfg.terrain = C2.map3dTerrain !== false;
        NV.cfg.sky = C2.map3dSky !== false;
        NV.cfg.autoPitch = C2.autoPitch !== false;
        NV.cfg.glow = C2.routeGlow !== false;
        NV.cfg.perf = C2.perfGuard !== false;
        NV.cfg.restH = +C2.rest || 2;
      }
      const navV = NV && NV.st.route ? NV.navView() : null;
      const fuelRt = navV && !NV.st.active && window.tcFuelRoute ? window.tcFuelRoute() : null;
      const navAct = !!(navV && navV.active);
      const arrived = !!(NV && NV.st.arrivedAt && !navAct && Date.now() - NV.st.arrivedAt < 45e3);
      const hereLL = LV.lat != null ? [LV.lat, LV.lon] : APP ? null : [-37.7466, 144.7326];
      const fastNow = (LV.speed || 0) > 10;
      const mapShow = shell && (S.scr !== "home" || C2.homeMap !== false || !!navV || fastNow && C2.autoMap !== false);
      const sun0 = window.__sun, nowT0 = Date.now();
      const night0 = samNight;
      const toWp = (p) => ({ name: p.name, lat: p.lat, lon: p.lon, logo: p.logo || (NV ? NV.logoOf(p.name) : ""), st: p.st || "" });
      const wpList = S.wp || [];
      const SH = (() => {
        if (!self.__sh) {
          try {
            self.__sh = JSON.parse(localStorage.getItem("tc-shist") || "[]");
          } catch (e) {
            self.__sh = [];
          }
        }
        return self.__sh;
      })();
      const shSave = (a) => {
        self.__sh = a;
        try {
          localStorage.setItem("tc-shist", JSON.stringify(a));
        } catch (e) {
        }
        self.setState({ shAt: Date.now() });
      };
      const shAdd = (p) => {
        if (!p || p.lat == null || !p.name || /^Vị trí của Tom$/.test(p.name)) return;
        shSave([{ name: p.name, sub: p.sub || p.st || "", lat: p.lat, lon: p.lon, logo: p.logo || "", at: Date.now() }].concat(SH.filter((x) => !(x.name === p.name && Math.abs(x.lat - p.lat) < 5e-4))).slice(0, 50));
      };
      const fold = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
      const planWp = (wp, start) => {
        if (wp.length) shAdd(wp[wp.length - 1]);
        self.setState({ wp, nq: "", nRes: null, nField: "" });
        if (!NV) return;
        if (!wp.length) {
          NV.cancel();
          return;
        }
        if (!hereLL) {
          self.toast("Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c GPS \u2014 ch\u1EDD ch\xFAt r\u1ED3i b\u1EA5m l\u1EA1i");
          return;
        }
        NV.plan([{ name: "V\u1ECB tr\xED c\u1EE7a Tom", lat: hereLL[0], lon: hereLL[1] }].concat(wp), { name: wp[wp.length - 1].name }).then(() => {
          if (start) NV.start();
        }).catch(() => {
        });
      };
      const kmTo = (p) => hereLL && NV && p && p.lat != null ? NV.fmtDist(NV.dist(hereLL, [p.lat, p.lon])) : "";
      const resRow = (p, pick) => {
        const fz = p && p.lat != null && NV && NV.fuelAt && (p.kind === "fuel" || /fuel|petrol|servo|shell|\bbp\b|caltex|ampol|7-eleven|united|liberty|puma|mobil|metro|costco|coles express|eg\b/i.test(p.name || "")) ? NV.fuelAt(+p.lat, +p.lon) : null;
        const lg = p.logo || (NV ? NV.logoOf(p.name) : "");
        const pg = !lg && NV && NV.pict ? NV.pict(p.kind || "", p.house || /^\d/.test(p.name || "")) : null;
        const im = lg || (pg ? pg.url : "");
        return { name: p.name, sub: (fz ? fz.txt + " \xB7 " : "") + (p.sub || ""), km: p.km != null ? (p.km < 10 ? String(Math.round(p.km * 10) / 10).replace(".", ",") : Math.round(p.km)) + " km" : kmTo(p), logo: im, logoOn: !!im, icOn: !im, icon: p.icon || "\u{1F4CD}", icBg: lg ? "#FFFFFF" : pg ? pg.bg : "rgba(13,44,64,0.9)", pick };
      };
      const typeIn = (field) => (e) => {
        const q2 = e.target.value;
        const patch = { nq: q2, nField: field };
        if (q2.trim().length < 3) patch.nRes = null;
        if (field === "from") patch.ntFrom = q2, patch.ntFromP = null;
        if (field === "to") patch.ntTo = q2, patch.ntToP = null;
        self.setState(patch);
        if (NV) NV.search(q2, hereLL, (r) => {
          if (self.state.nField === field) self.setState({ nRes: r });
        });
      };
      const resFor = (field, onPick) => S.nField === field && S.nRes ? S.nRes.map((p) => resRow(p, () => onPick(p))) : [];
      const homeP = APP && window.tcHome ? window.tcHome() : APP ? null : { name: "Nh\xE0", lat: -37.7466, lon: 144.7326 };
      const H0 = NV ? NV.hist : { saved: [], trips: [], places: {}, park: null };
      const work = (H0.saved || []).find((s) => s.role === "work");
      const habit = NV && hereLL ? NV.habit(hereLL) : null;
      const MAN = { straight: "M24 42V8M13 19L24 8l11 11", right: "M14 42V25q0-7 7-7h15M28 10l8 8-8 8", left: "M34 42V25q0-7-7-7H12M20 10l-8 8 8 8", "slight right": "M18 42V27L33 12M21 11h13v13", "slight left": "M30 42V27L15 12M27 11H14v13", "sharp right": "M16 6v24l16 10M33 28v13H20", "sharp left": "M32 6v24L16 40M15 28v13h13", uturn: "M32 42V18a8 8 0 0 0-16 0v14M9 25l7 8 7-8", round: "M24 44V32M24 32a9 9 0 1 1 9-9M27 10l7 13-14 2", arrive: "M13 44V6M13 8h22l-5 8 5 8H13" };
      const AV = NV ? NV.cfg.avoid || [] : [];
      const avoidT = (k) => () => {
        const a = AV.indexOf(k) >= 0 ? AV.filter((x) => x !== k) : AV.concat([k]);
        NV.setCfg("avoid", a);
        if (wpList.length && !navAct) planWp(wpList, false);
      };
      const destLL = navV && NV.st.dest ? NV.st.dest : null;
      const extNav = (app) => () => {
        if (!destLL) return;
        tcn("nav", app + ":" + destLL.lat + "," + destLL.lon + "|" + (destLL.name || ""));
      };
      const chips = [];
      if (homeP) chips.push({ k: "home", t: "Nh\xE0", l: "\u{1F3E0} Nh\xE0", go: () => planWp([toWp(Object.assign({}, homeP, { name: "Nh\xE0" }))], false) });
      if (work) chips.push({ k: "work", t: "Ch\u1ED7 l\xE0m", l: "\u{1F4BC} Ch\u1ED7 l\xE0m", go: () => planWp([toWp(work)], false) });
      if (habit) chips.push({ k: "star", t: habit.name, l: "\u2B50 " + habit.name, go: () => planWp([toWp(habit)], false) });
      if (H0.park && C2.parkMode !== "off") chips.push({ k: "park", t: "Xe \u0111\u1EADu", l: "\u{1F17F} Xe \u0111\u1EADu", go: () => NV && NV.flyTo([H0.park.lat, H0.park.lon], 17) });
      const qcKeys = (Array.isArray(C2.qcList) && C2.qcList.length ? C2.qcList : QC_DEF).filter((k) => QC[k]);
      const qcGo = (k) => () => {
        if (S.qc === k) {
          self.setState({ qc: null });
          return;
        }
        self.setState({ qc: k });
        if (!APP || !window.tcFindPlaces) {
          self.toast("B\u1EA3n m\u1EABu: c\u1EA7n app th\u1EADt c\xF3 GPS");
          return;
        }
        window.tcFindPlaces(k, false, { along: navAct && NV ? NV.ahead(40) : null });
      };
      qcKeys.forEach((k) => chips.push({ k, t: QC[k][1], l: QC[k][0] + " " + QC[k][1], go: qcGo(k), on: S.qc === k }));
      {
        const R3 = fxRetro && window.TCRIcon;
        chips.forEach((c) => {
          c.rOn = !!R3;
          c.nOn = !R3;
          c.img = R3 ? TCRIcon(c.k === "park" ? "parking" : c.k) : "";
        });
      }
      const chipClose = () => {
        clearTimeout(self.__chipT);
        if (self.state.chipAll) self.setState({ chipAll: false });
      };
      chips.forEach((c) => {
        const g = c.go;
        c.go = () => {
          chipClose();
          g();
        };
      });
      const chipMore = () => {
        clearTimeout(self.__chipT);
        self.setState({ chipAll: true });
        self.__chipT = setTimeout(chipClose, 8e3);
      };
      const qcItems = S.qc ? (S.places || {})[S.qc] || [] : [];
      const qcPick = (p) => {
        const w = { name: p.name, lat: p.lat, lon: p.lon, logo: p.logo || "" };
        self.setState({ qc: null });
        if (navAct && NV.st.dest) {
          const d0 = NV.st.dest;
          NV.plan([{ name: "V\u1ECB tr\xED c\u1EE7a Tom", lat: hereLL[0], lon: hereLL[1] }, w, { name: d0.name, lat: d0.lat, lon: d0.lon, logo: d0.logo || "" }], { name: d0.name }).then(() => NV.start()).catch(() => {
          });
          self.toast("\u0110\xE3 th\xEAm \u0111i\u1EC3m d\u1EEBng: " + p.name);
        } else planWp([w], false);
      };
      const qcRows = qcItems.slice(0, 8).map((p) => {
        const pg = NV && NV.pict ? NV.pict(p.kind || "", false) : null;
        const im = p.logo || (pg ? pg.url : "");
        return { name: p.name, sub: [p.addr, p.side].filter(Boolean).join(" \xB7 "), km: String(p.km).replace(".", ",") + " km", open: p.open === true ? "\u0110ang m\u1EDF" : p.open === false ? "\u0110\xE3 \u0111\xF3ng" : "", openC: p.open === false ? "#FF9A9E" : "#7BD88F", img: im, icBg: p.logo ? "#FFFFFF" : pg ? pg.bg : "#1F5FAE", pick: () => qcPick(p) };
      });
      const qcPins = qcItems.slice(0, 12).map((p) => {
        const pg = NV && NV.pict ? NV.pict(p.kind || "", false) : null;
        return { name: p.name, lat: p.lat, lon: p.lon, icon: S.qc ? QC[S.qc][0] : "", logo: p.logo || (pg ? pg.url : ""), raw: p };
      });
      const pnlMin = !!(S.pnlMin || {})[S.scr];
      const goTop = layA && shell && S.scr === "home" && !navAct && !arrived && mapShow;
      const ctlTop = layA ? goTop ? 152 : 112 : navAct && (C2.navBanner === "big" || (C2.navBanner || "auto") === "auto" && NV.st.toNext != null && NV.st.toNext < 200) ? 214 : navAct ? 160 : S.scr === "home" ? 200 : 138;
      {
        const spOn = (C2.spPanel || "a") !== "off", cbS0 = spOn ? 48 : 54, cbG0 = spOn ? 6 : 8, zoomOn0 = !!C2.zoomBtns && (!navAct || !spOn), fitOn0 = !!navV || S.scr === "rt" || !!(NV && NV.st.preview);
        const nB = (zoomOn0 ? 2 : 0) + 2 + (fitOn0 ? 1 : 0) + (layA ? 3 : 1), colB = ctlTop + nB * cbS0 + (nB - 1) * cbG0 + (layA ? 16 : 10), h = self.__sppH || 0, bt = self.__barTop || (window.__stageH || 720) - 88;
        if (h > 0) {
          const room = bt - colB, k = Math.max(0.4, Math.min(1, (room - 24) / h)), gap = Math.max(12, room - h * k - 14);
          spp.k = k.toFixed(3);
          spp.mt = Math.max(0, gap - cbG0).toFixed(1);
        }
      }
      const shortRd = (t) => (t || "").replace(/\bAvenue\b/g, "Ave").replace(/\bBoulevard\b/g, "Blvd").replace(/\bRoad\b/g, "Rd").replace(/\bDrive\b/g, "Dr").replace(/\bStreet\b/g, "St").replace(/\bHighway\b/g, "Hwy").replace(/\bFreeway\b/g, "Fwy").replace(/\bCourt\b/g, "Ct").replace(/\bCrescent\b/g, "Cres").replace(/\bParade\b/g, "Pde").replace(/\bService Road\b/g, "Service Rd");
      const waitGps = !!(APP && navAct && (!LV.fresh || Date.now() - (NV && NV.st.fixAt || 0) > 8e3));
      if (waitGps && !self.__gpsWait) self.__gpsWait = Date.now();
      else if (!waitGps) self.__gpsWait = 0;
      const nearTurn = !!(navAct && NV.st.toNext != null && NV.st.toNext < 200);
      const bnSize = C2.navBanner === "big" ? "big" : C2.navBanner === "hide" ? nearTurn ? "mini" : "tiny" : nearTurn ? "big" : "mini";
      const etaOpen = !!S.etaOpen;
      const dropOpen = !!S.goOpen && S.scr === "home" && !navAct && !(S.nField === "go" && (S.nRes && S.nRes.length || (S.nq || "").trim()));
      const goAdd = !!S.goAdd && wpList.length > 0;
      const nv = {
        boxTap: (e) => {
          if (S.goOpen || S.nField === "go" && S.nRes) {
            try {
              e && e.target && e.target.blur && e.target.blur();
            } catch (x) {
            }
            self.setState({ goOpen: false, goMenu: false, goStash: S.nField === "go" ? S.nRes : null, nRes: S.nField === "go" ? null : S.nRes, last: Date.now() });
            return;
          }
          self.setState({ goOpen: true, goMenu: false, hjTab: S.hjTab === "log" ? "saved" : S.hjTab, nRes: S.nField === "go" && S.goStash ? S.goStash : S.nRes, goStash: null, last: Date.now() });
        },
        menuOn: !!S.goMenu,
        menuTap: () => self.setState({ goMenu: !S.goMenu, goOpen: false }),
        menuX: () => self.setState({ goMenu: false }),
        openLog: () => self.setState({ goMenu: false, goOpen: true, hjTab: "log" }),
        openTrips: () => self.openTrips(),
        mapBad: () => self.setState({ goMenu: false, dlg: "mapbad" }),
        markIt: () => {
          if (NV) NV.mark("button");
          self.setState({ goMenu: false });
          self.toast("\u2691 \u0110\xE3 \u0111\xE1nh d\u1EA5u ch\u1ED7 n\xE0y");
        },
        parkBtnOn: C2.parkMode !== "off",
        parkNow: () => {
          self.setState({ goMenu: false });
          const ll = window.__liveLL && window.__liveLL();
          if (!ll || !NV) return self.toast("Ch\u01B0a c\xF3 v\u1ECB tr\xED GPS");
          NV.parkHere(ll);
          self.toast("\u0110\xE3 ghi ch\u1ED7 \u0111\u1EADu xe");
        },
        openPark: () => {
          self.setState({ goMenu: false });
          if (H0.park && NV) NV.flyTo([H0.park.lat, H0.park.lon], 17);
          else self.toast(C2.parkMode === "manual" ? "Ch\u01B0a ghi ch\u1ED7 \u0111\u1EADu xe \u2014 b\u1EA5m \u{1F17F} \u0110\u1EADu Xe \u1EDE \u0110\xE2y" : "Ch\u01B0a ghi ch\u1ED7 \u0111\u1EADu xe n\xE0o \u2014 \u0111\u1EADu h\u01A1n 3 ph\xFAt l\xE0 app t\u1EF1 ghi");
        },
        openHomeSet: () => self.setState({ goMenu: false, dlg: "pe", peKind: "home", peQ: "", peRes: [] }),
        shClear: () => {
          shSave([]);
          self.setState({ goMenu: false });
          self.toast("\u0110\xE3 xo\xE1 l\u1ECBch s\u1EED t\xECm");
        },
        addStop: () => self.setState({ goAdd: true, goOpen: true, nField: "go", nq: "", nRes: null }),
        stopsOn: wpList.length > 1,
        prevH: 560,
        mapOn: mapShow,
        boxOn: shell && S.scr === "home" && !navAct && !arrived && mapShow,
        q: S.nField === "go" ? S.nq || "" : navV && !navAct && NV.st.dest ? NV.st.dest.name || "" : "",
        qOn: S.nField === "go" && !!S.nq || !!S.nRes || !!(navV && !navAct),
        lock: kbLk,
        /* 0.9.19 (#190): ✕ whenever the box has text, also while a route is being previewed */
        ph: kbLk ? '\u0110\u1EADu xe r\u1ED3i g\xF5 \u2014 ho\u1EB7c n\xF3i "Hey Tom, \u0111i t\u1EDBi\u2026"' : goAdd ? "+ Th\xEAm \u0111i\u1EC3m d\u1EEBng \u2014 g\xF5 t\xEAn ch\u1ED7" : goW < 360 ? "\u0110i \u0111\xE2u?" : goW < 600 ? "\u0110i \u0111\xE2u? G\xF5 t\xEAn ch\u1ED7" : "\u0110i \u0111\xE2u? G\xF5 t\xEAn ch\u1ED7 ho\u1EB7c \u0111\u1ECBa ch\u1EC9",
        typeGo: (
          /* 0.9.35 (#423): never cut in the middle of a word */
          typeIn("go")
        ),
        clearQ: () => {
          try {
            document.querySelectorAll('input[aria-label="\u0110i \u0111\xE2u?"]').forEach((el) => {
              el.value = "";
            });
          } catch (e) {
          }
          if (NV && NV.st.route && !NV.st.active) {
            try {
              NV.cancel();
            } catch (e) {
            }
          }
          self.setState({ nq: "", nRes: null, nField: "", goOpen: false });
          setTimeout(() => {
            try {
              NV && NV.locate && NV.locate(15);
            } catch (e) {
            }
          }, 60);
        },
        goFirst: () => {
          const r = S.nField === "go" && S.nRes && S.nRes[0];
          if (r) {
            self.setState({ goOpen: false, goAdd: false });
            planWp(goAdd ? wpList.concat([toWp(r)]) : [toWp(r)], !goAdd);
          } else if (navV) NV.start();
          else self.toast("G\xF5 ch\u1ED7 mu\u1ED1n t\u1EDBi tr\u01B0\u1EDBc nha");
        },
        res: (S.nField === "go" && (S.nq || "").trim() ? SH.filter((x) => fold(x.name + " " + x.sub).indexOf(fold(S.nq.trim())) >= 0).slice(0, 4).map((x) => Object.assign(resRow(Object.assign({}, x, { sub: "\u{1F558} " + (x.sub || "\u0110\xE3 t\xECm tr\u01B0\u1EDBc \u0111\xE2y") }), () => {
          self.setState({ goOpen: false, goAdd: false });
          planWp(goAdd ? wpList.concat([toWp(x)]) : [toWp(x)], false);
        }))) : []).concat(resFor("go", (p) => {
          self.setState({ goOpen: false, goAdd: false });
          planWp(goAdd ? wpList.concat([toWp(p)]) : [toWp(p)], false);
        }).filter((r) => !SH.some((x) => x.name === r.name && (S.nq || "").trim() && fold(x.name).indexOf(fold(S.nq.trim())) >= 0))),
        resOn: S.nField === "go" && (S.nq || "").trim() && SH.some((x) => fold(x.name + " " + x.sub).indexOf(fold(S.nq.trim())) >= 0) || S.nField === "go" && !!(S.nRes && S.nRes.length) && S.scr === "home",
        micGo: () => {
          self.setState({ va: true, vaHeard: "", vaHint: "N\xF3i t\xEAn ch\u1ED7 ho\u1EB7c \u0111\u1ECBa ch\u1EC9\u2026 v\xED d\u1EE5 \u201C\u0111i t\u1EDBi Bunnings Sunshine\u201D" });
          tcn("voice", "start");
        },
        qcOn: shell && !!S.qc && (S.scr === "home" || navAct),
        qcRows,
        qcEmpty: !!S.qc && !qcRows.length,
        qcMsg: S.placesBusy ? S.placesMsg || "\u0110ang t\xECm\u2026" : qcRows.length ? navAct ? "D\u1ECDc \u0111\u01B0\u1EDDng \u0111i \xB7 ch\u1EA1m \u0111\u1EC3 th\xEAm \u0111i\u1EC3m d\u1EEBng" : S.placesMsg || "" : S.placesMsg || "Kh\xF4ng th\u1EA5y ch\u1ED7 n\xE0o",
        qcTitle: S.qc && QC[S.qc] ? QC[S.qc][0] + " " + QC[S.qc][1] : "",
        qcClose: () => self.setState({ qc: null }),
        qnOpen: !!S.qnOpen,
        qnOpenA: S.qnOpen ? "true" : "false",
        qnPressed: S.qnOpen || S.qc && qcKeys.slice(0, 6).indexOf(S.qc) >= 0 ? "true" : "false",
        qnTap: () => {
          clearTimeout(self.__qnT);
          if (S.qnOpen) {
            self.setState({ qnOpen: false });
            return;
          }
          self.setState({ qnOpen: true });
          self.__qnT = setTimeout(() => self.setState({ qnOpen: false }), 6e3);
        },
        navChips: qcKeys.slice(0, 6).map((k) => ({ l: QC[k][0], a: QC[k][1] + " d\u1ECDc \u0111\u01B0\u1EDDng", go: () => {
          clearTimeout(self.__qnT);
          self.setState({ qnOpen: false });
          qcGo(k)();
        }, on: S.qc === k, rOn: fxRetro && !!window.TCRIcon, nOn: !(fxRetro && window.TCRIcon), img: fxRetro && window.TCRIcon ? TCRIcon(k) : "" })).concat(navAct ? [{ l: "\u{1F500}", a: "\u0110\u01B0\u1EDDng kh\xE1c \u2014 xem 2\u20133 \u0111\u01B0\u1EDDng kh\xE1c t\u1EDBi ch\u1ED7 \u0111ang \u0111i", go: () => {
          clearTimeout(self.__qnT);
          self.setState({ qnOpen: false });
          if (NV && NV.otherWays) NV.otherWays();
        }, on: false, rOn: false, nOn: true, img: "" }] : []),
        navChipsOn: shell && navAct && mapShow,
        /* 0.9.37 (#473) 🔀 Đường khác */
        chips,
        chipRow: !S.chipAll,
        chipAll: !!S.chipAll,
        chipMore,
        chipLess: chipClose,
        chipAllR: 82,
        chipAllW: 408,
        chipRowW: self.__chipRowW || 426,
        chipsOn: shell && S.scr === "home" && !navAct && !navV && !arrived && mapShow && !dropOpen && !S.goMenu && !(S.nField === "go" && S.nRes && S.nRes.length),
        bannerOn: shell && navAct && mapShow && bnSize === "big" && !layA,
        topOn: shell && navAct && mapShow && layA && bnSize !== "tiny",
        ...(() => {
          const L = navV && navV.lane, on = !!(L && shell && navAct && mapShow && !nar);
          const AR = { straight: "M20 52V10M8 22l12-12 12 12", "slight right": "M14 52V30l16-16M18 12h12v12", right: "M12 52V26h22M26 16l10 10-10 10", "sharp right": "M12 52V18l20 20M22 40h12V28", "slight left": "M26 52V30L10 14M22 12H10v12", left: "M28 52V26H6M14 16L4 26l10 10", "sharp left": "M28 52V18L8 38M18 40H6V28", uturn: "M28 52V18a8 8 0 0 0-16 0v12M4 24l8 8 8-8", none: "M20 52V10M8 22l12-12 12 12" };
          const lanes = on ? L.lanes.map((x) => ({ d: AR[x.ind] || AR.straight, op: x.ok ? 1 : 0.32 })) : [];
          const inP = on && (layA ? bnSize !== "tiny" : bnSize === "big"), LL = inP ? L.lanes : [], okI = LL.map((x, i) => x.ok ? i : -1).filter((i) => i >= 0), nL = LL.length;
          const lnHint = !okI.length || okI.length === nL ? "" : okI[0] === 0 ? okI.length === 1 ? "\u0111i l\xE0n tr\xE1i" : "\u0111i " + okI.length + " l\xE0n tr\xE1i" : okI[okI.length - 1] === nL - 1 ? okI.length === 1 ? "\u0111i l\xE0n ph\u1EA3i" : "\u0111i " + okI.length + " l\xE0n ph\u1EA3i" : "\u0111i l\xE0n gi\u1EEFa";
          const lnRoad = inP ? [L.exit ? "Exit " + L.exit : ""].concat(L.refs || []).concat([L.dest || ""]).filter(Boolean).join(" \xB7 ") : "";
          const pnL = { lnOn: inP && nL >= 2, lnRoadOn: inP && !!lnRoad, lnRoad, lnHint: nL >= 5 ? "" : lnHint, lnLab: nL <= 2, lnArr: LL.map((x) => ({ d: AR[x.ind] || AR.straight, c: x.ok ? "nvlk on" : "nvlk" })), topH: inP && nL >= 2 ? 116 : inP ? 92 : 72, topCls: inP ? nL >= 2 ? " nvlane" : " nvroad" : "" };
          pnL.thenT = 14 + pnL.topH + 6;
          return { ...pnL, laneOn: false, laneArr: lanes, laneArrOn: lanes.length > 0, laneExitOn: !!(on && L.exit), laneExit: on ? L.exit : "", laneRefs: on ? L.refs.map((r) => ({ r })) : [], laneDest: on ? L.dest : "", laneDist: on ? L.dist : "", laneR: layA ? 80 : 470, laneT: layA ? 134 : 88 };
        })(),
        /* 0.9.31 (#349, Tom's idea): while guiding, the direction banner sits in the top row where the address box was (it is hidden then), right of the road bar and clear of the round buttons — the buttons no longer move down, so the speed panel keeps its size */
        tinyT: layA ? 18 : 88,
        topW: goW,
        bnMini: shell && navAct && mapShow && bnSize === "mini" && !layA,
        bnTiny: shell && navAct && mapShow && bnSize === "tiny",
        waitGps: shell && navAct && mapShow && waitGps,
        gpsTop: navAct ? 96 : ctlTop - 44,
        gpsR: navAct ? 470 : 20,
        cbS: (C2.spPanel || "a") !== "off" ? 48 : 54,
        cbG: (C2.spPanel || "a") !== "off" ? 6 : 8,
        zoomOn: !!C2.zoomBtns && (!navAct || (C2.spPanel || "a") === "off"),
        gpsL: S.now - (self.__gpsWait || S.now) > 3e4 ? "GPS y\u1EBFu \u2014 ra ch\u1ED7 tho\xE1ng tr\u1EDDi" : "\u0110ang ch\u1EDD GPS\u2026",
        stopAsk: () => self.setState({ stopAsk: true }),
        stopOn: !!S.stopAsk && navAct,
        stopNo: () => self.setState({ stopAsk: false }),
        stopYes: () => {
          self.setState({ stopAsk: false, wp: [] });
          NV && NV.stop();
        },
        bnTap: () => self.setS("navBanner", C2.navBanner === "big" ? "hide" : C2.navBanner === "hide" ? "auto" : "big"),
        shortText: navV ? shortRd(navV.text) : "",
        thenShort: navV && navV.then ? shortRd(navV.then).replace(/^(Rẽ|Chếch|Giữ|Đi|Ra|Vô)[^ ]* [^ ]* (vô |theo )?/, "") : "",
        bar: navV && NV.st.toNext != null ? Math.max(4, Math.min(100, 100 - NV.st.toNext / 2)) : 0,
        thenIcoD: navV ? MAN[navV.thenIco] || "" : "",
        thenIcoOn: !!(navV && navV.then),
        thenCls: navV && navV.then ? " nvth" : "",
        icoD: navV ? MAN[navV.ico] || MAN.straight : "",
        dist: navV ? navV.dist : "",
        text: navV ? navV.text : "",
        thenOn: !!(navV && navV.then),
        then: navV ? navV.then : "",
        thenDist: navV ? navV.thenDist : "",
        prevOn: shell && !!navV && !navAct && !arrived && mapShow && !dropOpen,
        dest: navV ? navV.dest + (navV.destWx ? " \xB7 " + navV.destWx : "") : "",
        destLogo: navV ? navV.destLogo : "",
        destLogoOn: !!(navV && navV.destLogo),
        destIcOn: !(navV && navV.destLogo),
        sum: navV ? navV.left + " \xB7 " + navV.km + " \xB7 t\u1EDBi " + navV.eta : "",
        alts: navV ? navV.alts.map((a) => ({ label: a.label, info: a.min + " \xB7 " + a.km, toll: a.toll ? "\u{1F4B2} thu ph\xED" : "", on: a.on ? "true" : "false", bg: a.on ? "rgba(47,208,245,0.18)" : "rgba(255,255,255,0.04)", ring: a.on ? "inset 0 0 0 2px #2FD0F5" : "inset 0 0 0 1px rgba(255,255,255,0.12)", pick: a.pick })) : [],
        avoid: [["toll", "Tr\xE1nh thu ph\xED"], ["motorway", "Tr\xE1nh cao t\u1ED1c"], ["ferry", "Tr\xE1nh ph\xE0"]].map(([k, l]) => {
          const on = AV.indexOf(k) >= 0;
          return { l: (on ? "\u2713 " : "") + l, on: on ? "true" : "false", bg: on ? "rgba(123,216,143,0.2)" : "rgba(255,255,255,0.05)", fg: on ? "#7BD88F" : "#CFE6EE", tap: avoidT(k) };
        }),
        fuelRtOn: !!fuelRt,
        fuelRtL: fuelRt ? "\u26FD R\u1EBB nh\u1EA5t d\u1ECDc \u0111\u01B0\u1EDDng (" + fuelRt.type + "): " + fuelRt.name + " \xB7 " + (fuelRt.p >= 10 ? (fuelRt.p / 100).toFixed(2) : fuelRt.p.toFixed(2)).replace(".", ",") + " $/L \xB7 km " + fuelRt.km + (fuelRt.off >= 0.2 ? " \xB7 \u0111i v\xF2ng " + String(fuelRt.off).replace(".", ",") + " km" : " \xB7 ngay tr\xEAn \u0111\u01B0\u1EDDng") : "",
        fuelRtGo: () => {
          if (fuelRt && NV && NV.flyTo) NV.flyTo([fuelRt.lat, fuelRt.lon], 15);
        },
        /* 0.9.38 (#490) */
        offOn: !!(window.tcVecStatus && window.tcVecStatus()),
        offL: window.tcVecStatus ? window.tcVecStatus() : "",
        /* 0.9.38 (#489) */
        tollOn: !!(navV && navV.tolls.length),
        tollL: navV && navV.tolls.length ? "\u26A0 C\xF3 \u0111o\u1EA1n thu ph\xED: " + navV.tolls.slice(0, 2).join(", ") + (navV.noEx ? " (kh\xF4ng n\xE9 \u0111\u01B0\u1EE3c h\u1EBFt)" : "") : "",
        msg: navV ? navV.planning ? "\u0110ang t\xECm \u0111\u01B0\u1EDDng\u2026" : navV.err || (navV.oneWay ? "Ch\u1EC9 c\xF3 1 \u0111\u01B0\u1EDDng h\u1EE3p l\xFD t\u1EDBi \u0111\xE2y" : "") : "",
        msgOn: !!(navV && (navV.planning || navV.err || navV.oneWay)),
        /* 0.9.33 (#381) */
        start: () => {
          self.setState({ goOpen: false, goAdd: false });
          NV && NV.start();
        },
        cancel: () => {
          self.setState({ wp: [], goAdd: false });
          NV && NV.cancel();
        },
        gmaps: extNav("gmaps"),
        waze: extNav("waze"),
        here: extNav("here"),
        etaOn: shell && navAct && mapShow && etaOpen,
        etaMini: shell && navAct && mapShow && !etaOpen,
        etaTap: () => self.setState({ etaOpen: !etaOpen }),
        eta: navV ? navV.eta : "",
        left: navV ? navV.left : "",
        km: navV ? navV.km : "",
        voiceIc: C2.navVoice === false ? "\u{1F507}" : "\u{1F50A}",
        voiceA: C2.navVoice === false ? "B\u1EADt \u0111\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng" : "T\u1EAFt \u0111\u1ECDc ch\u1EC9 \u0111\u01B0\u1EDDng",
        vlT: (C2.voiceLang && C2.voiceLang !== "auto" ? C2.voiceLang : C2.lang === "en" ? "en" : "vi") === "en" ? "EN" : "VI",
        vlTap: () => {
          const cur = C2.voiceLang && C2.voiceLang !== "auto" ? C2.voiceLang : C2.lang === "en" ? "en" : "vi";
          const nx = cur === "en" ? "vi" : "en";
          self.setS("voiceLang", nx);
          self.toast(nx === "en" ? "Gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng: English" : "Gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng: Ti\u1EBFng Vi\u1EC7t");
          setTimeout(() => tcn("voice", "test"), 400);
        },
        voice: () => self.setS("navVoice", C2.navVoice === false),
        share: () => {
          if (!navV) return;
          tcn("share", C2.lang === "en" ? "Tom is on the way to " + navV.dest + ", arriving about " + navV.eta + " (" + navV.left + " to go)." : "Tom \u0111ang tr\xEAn \u0111\u01B0\u1EDDng t\u1EDBi " + navV.dest + ", d\u1EF1 ki\u1EBFn t\u1EDBi l\xFAc " + navV.eta + " (c\xF2n " + navV.left + ").");
        },
        stop: () => {
          self.setState({ wp: [] });
          NV && NV.stop();
        },
        arrivedOn: shell && arrived && mapShow,
        arrivedL: "\u{1F3C1} \u0110\xE3 t\u1EDBi " + (NV && NV.st.dest ? NV.st.dest.name : "n\u01A1i"),
        done: () => {
          self.setState({ wp: [] });
          NV && NV.cancel();
        },
        ctlOn: shell && mapShow,
        ctlTop,
        etaL: Math.max(20, (window.__stageW || 1280) - 714),
        etaW: 540,
        zin: () => NV && NV.zoomIn(),
        zout: () => NV && NV.zoomOut(),
        loc: () => NV && NV.locate(null, true),
        locC: NV && NV.following() ? "#FBB040" : "#CFF6FF",
        fit: () => NV && NV.fitAll(),
        fitOn: !!navV || S.scr === "rt" || !!(NV && NV.st.preview),
        rotOn: navAct,
        rotL: C2.navHeading !== false ? "\u{1F9ED}" : "N",
        rotA: C2.navHeading !== false ? "B\u1EA3n \u0111\u1ED3 theo h\u01B0\u1EDBng xe \u2014 b\u1EA5m \u0111\u1EC3 v\u1EC1 H\u01B0\u1EDBng B\u1EAFc" : "B\u1EA3n \u0111\u1ED3 H\u01B0\u1EDBng B\u1EAFc \u2014 b\u1EA5m \u0111\u1EC3 theo h\u01B0\u1EDBng xe",
        lyOpen: !!S.lyOpen,
        lyTap: () => self.setState({ lyOpen: !S.lyOpen }),
        lyName: { auto: "T\u1EF1 \u0110\u1ED9ng", dark: "T\u1ED1i", light: "S\xE1ng", topo: "\u0110\u1ECBa H\xECnh", sat: "V\u1EC7 Tinh" }[C2.mapStyle || "auto"],
        lyOpts: [["auto", "\u{1F317}", "T\u1EF1 \u0110\u1ED9ng"], ["dark", "\u{1F319}", "T\u1ED1i"], ["light", "\u2600\uFE0F", "S\xE1ng"], ["topo", "\u26F0\uFE0F", "\u0110\u1ECBa H\xECnh"], ["sat", "\u{1F6F0}\uFE0F", "V\u1EC7 Tinh"]].map(([k, ic, label]) => {
          const on = (C2.mapStyle || "auto") === k;
          return { ic, label, on, fg: on ? "#0A1A24" : "#E8F1F5", bg: on ? "#FBB040" : "rgba(255,255,255,0.06)", pick: () => {
            self.setS("mapStyle", k);
            self.setState({ lyOpen: false });
          } };
        }),
        rot: () => self.setS("navHeading", C2.navHeading === false),
        compass: () => {
          if (NV && NV.compass() === "toggle") self.setS("navHeading", !(C2.navHeading !== false));
        },
        followOff: shell && mapShow && NV && !NV.following() && (navAct || drive),
        refollowL: "B\u1EA3n \u0111\u1ED3 s\u1EBD t\u1EF1 theo xe sau 10 gi\xE2y"
      };
      const unread0 = APP ? (S.msgs || []).reduce((a, m) => a + (m[5] || 0), 0) + (LV.missed || 0) : 3;
      const backToCar = () => {
        setTimeout(() => {
          try {
            if (window.NAV && NAV.locate) NAV.locate(NAV.st && NAV.st.active ? 16 : 15);
          } catch (e) {
          }
        }, 60);
      };
      const tabGo = (scr) => () => {
        if (S.scr === scr && scr === "rt") return self.setState({ pnlMin: Object.assign({}, S.pnlMin || {}, { rt: !(S.pnlMin || {}).rt }) });
        const fromRt = S.scr === "rt" && scr !== "rt";
        self.setState({ scr, dlg: null, nq: "", nRes: null, nField: "", goOpen: false, goAdd: false, ntOpen: scr === "rt" ? S.ntOpen : false, wsOpen: scr === "home" ? false : S.wsOpen });
        if (fromRt || scr === "home") backToCar();
      };
      const TABIC = { home: "M12 3l7 18-7-4-7 4z", ws: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", rt: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14", search: "M10.5 4a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13zM15.5 15.5L21 21" };
      const tabs = [["home", "H\xE0nh Tr\xECnh"], ["ws", "Workspace"], ["rt", "Road Trip"], ["search", "T\xECm Ch\u1ED7"]].map(([k, l]) => {
        const on = k === "ws" ? S.scr === "home" && !!S.wsOpen && !S.qc : k === "home" ? S.scr === "home" && !(S.wsOpen && !S.qc) : S.scr === k;
        return { ic: TABIC[k], label: l, on: on ? "true" : "false", bg: on ? "#FBB040" : "rgba(8,22,34,0.62)", fg: on ? "#2A1A00" : "#FFFFFF", ring: on ? "none" : "inset 0 0 0 1px rgba(255,255,255,0.22)", cls: "tab-" + k + (on ? "" : " glt"), badge: unread0, badgeOn: k === "contacts" && unread0 > 0, go: k === "ws" ? () => {
          const fromRt = S.scr === "rt";
          if (S.scr === "home") self.setState({ wsOpen: !S.wsOpen, qc: null });
          else self.setState({ scr: "home", wsOpen: true, dlg: null, qc: null });
          if (fromRt) backToCar();
        } : k === "contacts" ? () => {
          tabGo("contacts")();
          if (APP) {
            tcn("calllog");
            tcn("msgs");
          }
        } : tabGo(k) };
      });
      const togglePnl = () => self.setState({ pnlMin: Object.assign({}, S.pnlMin || {}, { [S.scr]: !pnlMin }) });
      const dowS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
      const hjTab = S.hjTab || "saved";
      const pickPl = (p, start) => {
        self.setState({ goOpen: false, goAdd: false });
        planWp(goAdd ? wpList.concat([toWp(p)]) : [toWp(p)], start && !goAdd);
      };
      const placeRow = (p, act, actL, actA) => Object.assign(resRow(Object.assign({}, p, { km: null, sub: p.sub || "" }), () => pickPl(p, false)), { sub: kmTo(p), go: () => pickPl(p, true), act: act || (() => {
      }), actL: actL || "", actOn: !!act, actA: actA || "", addStop: () => {
        self.setState({ goOpen: false, goAdd: false });
        planWp(wpList.concat([toWp(p)]), false);
      } });
      let hjRows = [];
      if (hjTab === "saved") {
        (H0.saved || []).forEach((s, i) => s.role === "work" ? null : hjRows.push(placeRow(Object.assign({ icon: s.icon || "\u2B50" }, s), () => self.setState({ dlg: "rename", rnIdx: i, rnTxt: null }), "\u270E", "\u0110\u1EB7t t\xEAn ho\u1EB7c b\u1ECF l\u01B0u " + s.name)));
      } else if (hjTab === "freq") {
        hjRows = (NV ? NV.frequent() : []).map((p) => placeRow(Object.assign({ icon: "\u{1F4CD}" }, p), () => NV.star(p), "\u2B50", "L\u01B0u " + p.name));
      } else if (hjTab === "recent") {
        hjRows = (NV ? NV.recent() : []).map((p) => placeRow(Object.assign({ icon: "\u{1F558}" }, p), () => NV.star(p), "\u2B50", "L\u01B0u " + p.name));
      }
      const TM = NV && NV.tripMeta || [], tq = (S.tripQ || "").trim().toLowerCase(), tf = S.tripF || "all";
      const dayKey = (t) => {
        const a = new Date(t);
        return a.getFullYear() + "-" + a.getMonth() + "-" + a.getDate();
      };
      const dayLabel = (t) => {
        const a = new Date(t), n = /* @__PURE__ */ new Date(), y = new Date(Date.now() - 864e5);
        if (dayKey(t) === dayKey(+n)) return "H\xF4m nay";
        if (dayKey(t) === dayKey(+y)) return "H\xF4m qua";
        return ["Ch\xFAa Nh\u1EADt", "Th\u1EE9 Hai", "Th\u1EE9 Ba", "Th\u1EE9 T\u01B0", "Th\u1EE9 N\u0103m", "Th\u1EE9 S\xE1u", "Th\u1EE9 B\u1EA3y"][a.getDay()] + " " + a.getDate() + "/" + (a.getMonth() + 1);
      };
      const placeL = (pl) => {
        const n = pl && pl.name || "?";
        return n === "Nh\xE0" ? "\u{1F3E0} Nh\xE0" : n === "Ch\u1ED7 l\xE0m" ? "\u{1F4BC} Ch\u1ED7 l\xE0m" : n;
      };
      const thumbD = (pts, W2, H2) => {
        if (!pts || pts.length < 2) return "";
        let a = 1e9, b = -1e9, c = 1e9, d2 = -1e9;
        pts.forEach((q2) => {
          a = Math.min(a, q2[0]);
          b = Math.max(b, q2[0]);
          c = Math.min(c, q2[1]);
          d2 = Math.max(d2, q2[1]);
        });
        const k = Math.cos(a * Math.PI / 180), sx = (d2 - c) * k || 1e-6, sy = b - a || 1e-6, sc2 = Math.min((W2 - 8) / sx, (H2 - 8) / sy), ox = (W2 - sx * sc2) / 2, oy = (H2 - sy * sc2) / 2;
        return pts.map((q2, i) => (i ? "L" : "M") + (ox + (q2[1] - c) * k * sc2).toFixed(1) + " " + (oy + (b - q2[0]) * sc2).toFixed(1)).join(" ");
      };
      const tripHit = (m) => (tf === "mark" ? m.marks > 0 : tf === "warn" ? (m.warn || []).length > 0 : tf === "nav" ? m.nav : true) && (!tq || [m.from && m.from.name, m.to && m.to.name].concat(m.roads || []).join(" | ").toLowerCase().indexOf(tq) >= 0);
      const tSel = S.tripSel || null, tvRows = [];
      let lastDay = "";
      if (hjTab === "trips") TM.filter(tripHit).slice(0, 80).forEach((m) => {
        const dk2 = dayKey(m.t0);
        if (dk2 !== lastDay) {
          lastDay = dk2;
          tvRows.push({ hdr: true, card: false, day: dayLabel(m.t0) });
        }
        const a = new Date(m.t0), mins = Math.max(1, Math.round((m.t1 - m.t0) / 6e4)), on = tSel ? tSel.indexOf(m.t0) >= 0 : false;
        tvRows.push({
          hdr: false,
          card: true,
          day: "",
          d: thumbD(m.thumb, 64, 46),
          line: a.getHours() + ":" + p2(a.getMinutes()) + " \xB7 " + placeL(m.from) + " \u2192 " + placeL(m.to),
          sub: mins + " ph\xFAt \xB7 " + String(m.km).replace(".", ",") + " km" + (m.nav ? " \xB7 c\xF3 ch\u1EC9 \u0111\u01B0\u1EDDng" : ""),
          flag: (m.marks ? "\u2691" + m.marks + " " : "") + ((m.warn || []).length ? "\u26A0 " : "") + (m.keep ? "\u2B50" : ""),
          warnL: (m.warn || []).join(" \xB7 "),
          bg: on ? "rgba(251,176,64,0.18)" : "rgba(255,255,255,0.04)",
          selOn: !!tSel,
          selL: on ? "\u2611" : "\u2610",
          open: () => {
            if (tSel) {
              const n = on ? tSel.filter((x) => x !== m.t0) : tSel.concat([m.t0]);
              self.setState({ tripSel: n });
            } else self.setState({ tripOpen: m.t0, tripAt: 0, tripRec: null });
          }
        });
      });
      const tOpen = hjTab === "trips" && S.tripOpen ? TM.find((m) => m.t0 === S.tripOpen) : null;
      if (tOpen && (!S.tripRec || S.tripRec.t0 !== tOpen.t0) && NV && S.tripLoading !== tOpen.t0) {
        self.state.tripLoading = tOpen.t0;
        NV.tripRows(tOpen.t0).then((r) => self.setState({ tripRec: r || { t0: tOpen.t0, rows: [], ev: [] }, tripLoading: null }));
      }
      const TR = tOpen && S.tripRec && S.tripRec.t0 === tOpen.t0 ? S.tripRec : null;
      const tDet = (() => {
        if (!tOpen) return null;
        const rows2 = TR ? TR.rows.filter((r) => r[1] != null) : [], pts = rows2.map((r) => [r[1], r[2]]), dur = rows2.length ? rows2[rows2.length - 1][0] : 0, at = Math.min(dur, S.tripAt || 0);
        const W2 = 520, H2 = 230, d2 = thumbD(pts.length > 1 ? pts : tOpen.thumb, W2, H2);
        const proj = (() => {
          const P = pts.length > 1 ? pts : tOpen.thumb || [];
          if (P.length < 2) return () => [0, 0];
          let a = 1e9, b = -1e9, c = 1e9, dd = -1e9;
          P.forEach((q2) => {
            a = Math.min(a, q2[0]);
            b = Math.max(b, q2[0]);
            c = Math.min(c, q2[1]);
            dd = Math.max(dd, q2[1]);
          });
          const k = Math.cos(a * Math.PI / 180), sx = (dd - c) * k || 1e-6, sy = b - a || 1e-6, sc2 = Math.min((W2 - 8) / sx, (H2 - 8) / sy), ox = (W2 - sx * sc2) / 2, oy = (H2 - sy * sc2) / 2;
          return (q2) => [ox + (q2[1] - c) * k * sc2, oy + (b - q2[0]) * sc2];
        })();
        const rowAt = rows2.length ? rows2.reduce((bst, r) => Math.abs(r[0] - at) < Math.abs(bst[0] - at) ? r : bst, rows2[0]) : null, dot = rowAt ? proj([rowAt[1], rowAt[2]]) : [-50, -50];
        const evs = TR ? TR.ev : [], said = evs.filter((e) => e[0] <= at && (e[1] === "say" || e[1] === "reroute" || e[1] === "mark")).slice(-2).map((e) => e[1] === "say" ? "\u{1F50A} " + String(e[2]).replace(/[§¶]/g, " ") : e[1] === "mark" ? "\u2691 Tom \u0111\xE1nh d\u1EA5u" : "\u21BB T\xEDnh l\u1EA1i \u0111\u01B0\u1EDDng").join("   ");
        const marks = evs.filter((e) => e[1] === "mark").map((e) => {
          const r = rows2.reduce((bst, x) => Math.abs(x[0] - e[0]) < Math.abs(bst[0] - e[0]) ? x : bst, rows2[0] || [0]);
          const q2 = r && r[1] != null ? proj([r[1], r[2]]) : [-50, -50];
          return { x: q2[0], y: q2[1], go: () => self.setState({ tripAt: e[0] }) };
        });
        const tt = new Date(tOpen.t0 + at * 1e3);
        return {
          title: dayLabel(tOpen.t0) + " \xB7 " + placeL(tOpen.from) + " \u2192 " + placeL(tOpen.to),
          d: d2,
          W: W2,
          H: H2,
          dx: dot[0],
          dy: dot[1],
          marks,
          dur: Math.round(dur),
          at: Math.round(at),
          loading: !TR,
          now: tt.getHours() + ":" + p2(tt.getMinutes()) + ":" + p2(tt.getSeconds()) + (rowAt ? " \xB7 " + Math.round(rowAt[3] || 0) + " km/g" : ""),
          said: said || "\u2014",
          warn: (tOpen.warn || []).join(" \xB7 "),
          warnOn: (tOpen.warn || []).length > 0,
          setAt: (e) => self.setState({ tripAt: +e.target.value }),
          keepL: tOpen.keep ? "\u2B50 \u0110ang gi\u1EEF" : "\u2606 Gi\u1EEF l\u1EA1i",
          keep: () => NV.tripKeep(tOpen.t0, !tOpen.keep),
          send: () => sendTrips([tOpen.t0]),
          del: () => {
            NV.tripDel(tOpen.t0);
            self.setState({ tripOpen: null });
          },
          back: () => self.setState({ tripOpen: null })
        };
      })();
      const sendTrips = (ids2) => {
        if (!NV || !ids2.length) return;
        const v = window.TC_VERSION || "";
        const d2 = new Date(ids2[0]);
        const nm2 = "TomsCar-chuyen-di-" + d2.getFullYear() + p2(d2.getMonth() + 1) + p2(d2.getDate()) + "-" + p2(d2.getHours()) + p2(d2.getMinutes()) + (ids2.length > 1 ? "-" + ids2.length + "chuyen" : "") + ".json";
        NV.tripExport(ids2, { app: v, device: LV.device || "" }).then((txt) => {
          tcn("sharefile", JSON.stringify({ name: nm2, subject: "Chuy\u1EBFn \u0111i Tom's Car " + v, text: txt }));
          self.toast("\u0110ang g\u1EEDi " + ids2.length + " chuy\u1EBFn");
          self.setState({ tripSel: null });
        });
      };
      const tripsUi = {
        on: hjTab === "trips",
        list: hjTab === "trips" && !tOpen,
        rows: tvRows,
        any: tvRows.length > 0,
        none: tvRows.length === 0,
        detail: !!tDet,
        t: tDet || { marks: [] },
        q: S.tripQ || "",
        setQ: (e) => self.setState({ tripQ: e.target.value }),
        qPh: kbLk ? 'Kho\xE1 g\xF5 khi xe ch\u1EA1y \u2014 n\xF3i "Hey Tom, chuy\u1EBFn \u0111i h\xF4m qua"' : "T\xECm theo \u0111\u01B0\u1EDDng, khu, ch\u1ED7\u2026 (vd Caroline Springs)",
        qLock: kbLk,
        chips: [["all", "T\u1EA5t c\u1EA3"], ["mark", "\u2691 C\xF3 \u0111\xE1nh d\u1EA5u"], ["warn", "\u26A0 C\xF3 tr\u1EE5c tr\u1EB7c"], ["nav", "\u27A4 C\xF3 ch\u1EC9 \u0111\u01B0\u1EDDng"]].map(([k, l]) => ({ l, on: tf === k ? "true" : "false", bg: tf === k ? "#FBB040" : "rgba(255,255,255,0.08)", fg: tf === k ? "#2A1A00" : "#E8F1F5", tap: () => self.setState({ tripF: k }) })),
        selL: tSel ? "Hu\u1EF7 ch\u1ECDn" : "Ch\u1ECDn nhi\u1EC1u",
        selTap: () => self.setState({ tripSel: tSel ? null : [] }),
        sendSelOn: !!(tSel && tSel.length),
        sendSelL: "G\u1EEDi " + (tSel ? tSel.length : 0) + " chuy\u1EBFn",
        sendSel: () => sendTrips(tSel || []),
        empty: !NV || !TM.length ? C2.driveRec === false ? '\u0110ang t\u1EAFt "Ghi chuy\u1EBFn \u0111i" trong C\xE0i \u0110\u1EB7t.' : "Ch\u01B0a c\xF3 chuy\u1EBFn n\xE0o \u2014 ch\u1EA1y xe r\u1ED3i \u0111\u1EADu h\u01A1n 3 ph\xFAt l\xE0 app t\u1EF1 l\u01B0u chuy\u1EBFn." : "Kh\xF4ng c\xF3 chuy\u1EBFn n\xE0o kh\u1EDBp.",
        count: TM.length + " chuy\u1EBFn \xB7 gi\u1EEF 14 ng\xE0y (\u2691/\u26A0 30 ng\xE0y, \u2B50 gi\u1EEF lu\xF4n)"
      };
      const logRows = hjTab === "log" ? (H0.trips || []).slice(0, 60).map((t) => {
        const a = new Date(t.t0);
        return { when: dowS[a.getDay()] + " " + a.getDate() + "/" + (a.getMonth() + 1) + " \xB7 " + a.getHours() + ":" + p2(a.getMinutes()), name: (t.from.name || "?") + " \u2192 " + (t.to.name || "?"), km: String(t.km).replace(".", ",") + " km \xB7 " + Math.max(1, Math.round((t.t1 - t.t0) / 6e4)) + " ph", on: NV && NV.st.preview === t ? "true" : "false", bg: NV && NV.st.preview === t ? "rgba(47,208,245,0.16)" : "rgba(255,255,255,0.04)", show: () => NV && NV.showTrail(NV.st.preview === t ? null : t), del: () => NV && NV.delTrip(t.t0) };
      }) : [];
      const moveWp = (i, dir) => () => {
        const a = wpList.slice(), j = i + dir;
        if (j < 0 || j >= a.length) return;
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
        planWp(a, false);
      };
      const tidyWp = () => {
        if (wpList.length < 3 || !hereLL) return;
        const last = wpList[wpList.length - 1], rest = wpList.slice(0, -1), out = [];
        let cur = hereLL;
        while (rest.length) {
          let bi = 0, bd = 1e12;
          rest.forEach((w2, i) => {
            const dd = NV.dist(cur, [w2.lat, w2.lon]);
            if (dd < bd) {
              bd = dd;
              bi = i;
            }
          });
          const w = rest.splice(bi, 1)[0];
          out.push(w);
          cur = [w.lat, w.lon];
        }
        out.push(last);
        planWp(out, false);
        self.toast("\u0110\xE3 s\u1EAFp x\u1EBFp c\xE1c \u0111i\u1EC3m d\u1EEBng cho g\u1ECDn \u0111\u01B0\u1EDDng");
      };
      const parkAgo = H0.park ? Math.max(0, Math.round((Date.now() - H0.park.t) / 6e4)) : 0;
      const hjLg = hjTab === "log" || hjTab === "trips";
      const hj = {
        on: false,
        min: false,
        toggle: togglePnl,
        dropOn: shell && dropOpen && mapShow,
        dropH: 520,
        dropTitle: hjTab === "trips" ? "C\xC1C CHUY\u1EBEN \u0110I" : hjLg ? "NH\u1EACT K\xDD CHUY\u1EBEN \u0110I" : goAdd ? "TH\xCAM \u0110I\u1EC2M D\u1EEANG" : "\u0110I \u0110\xC2U?",
        dropClose: () => self.setState({ goOpen: false, goAdd: false, tripOpen: null, tripSel: null, hjTab: hjLg ? "saved" : hjTab }),
        tr: tripsUi,
        quick: [
          homeP ? { ic: "\u{1F3E0}", l: "Nh\xE0", sub: kmTo(homeP) || homeP.name || "", go: () => pickPl(Object.assign({}, homeP, { name: "Nh\xE0" }), false) } : { ic: "\u{1F3E0}", l: "Nh\xE0", sub: "Ch\u01B0a l\u01B0u \u2014 b\u1EA5m \u0111\u1EC3 \u0111\u1EB7t", go: () => self.setState({ dlg: "pe", peKind: "home", peQ: "", peRes: [] }) },
          work ? { ic: "\u{1F4BC}", l: "Ch\u1ED7 L\xE0m", sub: kmTo(work) || work.name || "", go: () => pickPl(work, false) } : { ic: "\u{1F4BC}", l: "Ch\u1ED7 L\xE0m", sub: "Ch\u01B0a l\u01B0u \u2014 b\u1EA5m \u0111\u1EC3 \u0111\u1EB7t", go: () => self.setState({ dlg: "pe", peKind: "work", peQ: "", peRes: [] }) }
        ],
        quickOn: !hjLg,
        shOn: !hjLg && SH.length > 0,
        sh: SH.slice(0, 6).map((x, i) => ({ name: x.name, sub: x.sub || kmTo(x), pick: () => pickPl(x, false), del: () => shSave(SH.filter((_, k) => k !== i)) })),
        habitOn: !!habit && !navV,
        habitL: habit ? "Gi\u1EDD n\xE0y Tom hay \u0111i " + habit.name : "",
        habitGo: () => habit && planWp([toWp(habit)], true),
        parkOn: !!H0.park && !drive && C2.parkMode !== "off",
        parkX: () => {
          if (NV) NV.clearPark();
          self.toast("\u0110\xE3 b\u1ECF ch\u1ED7 \u0111\u1EADu xe");
          self.setState({ panelAt: Date.now() });
        },
        parkL: H0.park ? "Xe \u0111\u1EADu \u1EDF " + (H0.park.name || "\u0111\xE2y") + " \xB7 " + (parkAgo < 60 ? parkAgo + " ph\xFAt tr\u01B0\u1EDBc" : Math.floor(parkAgo / 60) + " gi\u1EDD tr\u01B0\u1EDBc") : "",
        parkSee: () => H0.park && NV.flyTo([H0.park.lat, H0.park.lon], 17),
        parkR: H0.park && H0.park.until ? "\u23F0 Nh\u1EAFc l\xFAc " + NV.hhmm(H0.park.until - 6e5) : "",
        parkRemind: [[30, "\xBDP"], [60, "1P"], [120, "2P"], [180, "3P"], [240, "4P"]].map(([m, l]) => ({ l, on: H0.park && H0.park.limit === m ? "true" : "false", bg: H0.park && H0.park.limit === m ? "#FBB040" : "rgba(255,255,255,0.06)", fg: H0.park && H0.park.limit === m ? "#2A1A00" : "#CFE6EE", tap: () => NV.parkRemind(m) })),
        wps: wpList.map((w, i) => {
          const last = i === wpList.length - 1;
          return { n: last ? "\u2691" : String(i + 1), bg: last ? "#D0202E" : "#F28A1A", name: w.name, logo: w.logo || "", logoOn: !!w.logo, up: moveWp(i, -1), down: moveWp(i, 1), del: () => planWp(wpList.filter((_, k) => k !== i), false), upOp: i === 0 ? 0.35 : 1, downOp: last ? 0.35 : 1 };
        }),
        wpOn: wpList.length > 0,
        tidyOn: wpList.length >= 3,
        tidy: tidyWp,
        q: S.nField === "hj" ? S.nq || "" : "",
        ph: kbLk ? "\u0110\u1EADu xe r\u1ED3i g\xF5 nha" : wpList.length ? "+ Th\xEAm \u0111i\u1EC3m d\u1EEBng" : "\u0110i \u0111\xE2u? G\xF5 t\xEAn ch\u1ED7 ho\u1EB7c \u0111\u1ECBa ch\u1EC9",
        type: typeIn("hj"),
        lock: kbLk,
        res: resFor("hj", (p) => planWp(wpList.concat([toWp(p)]), false)),
        resOn: S.nField === "hj" && !!(S.nRes && S.nRes.length),
        tabs: (hjLg ? [["trips", "\u{1F697} Chuy\u1EBFn \u0110i"], ["log", "\u{1F4D2} Nh\u1EADt K\xFD"], ["saved", "\u2190 Ch\u1ED7 \u0110\xE3 L\u01B0u"]] : [["saved", "\u2B50 \u0110\xE3 L\u01B0u"], ["freq", "Hay \u0110i"], ["recent", "G\u1EA7n \u0110\xE2y"]]).map(([k, l]) => {
          const on = hjTab === k;
          return { l, on: on ? "true" : "false", bg: on ? "#FBB040" : "rgba(255,255,255,0.06)", fg: on ? "#2A1A00" : "#CFE6EE", tap: () => self.setState({ hjTab: k }) };
        }),
        rows: hjRows,
        rowsOn: !hjLg && hjRows.length > 0,
        logOn: hjTab === "log",
        logRows,
        logAny: logRows.length > 0,
        empty: hjLg ? C2.tripLog === false ? "Nh\u1EADt k\xFD \u0111ang t\u1EAFt." : "Ch\u01B0a c\xF3 chuy\u1EBFn n\xE0o \u2014 ch\u1EA1y xe r\u1ED3i \u0111\u1EADu h\u01A1n 3 ph\xFAt l\xE0 app t\u1EF1 ghi." : hjTab === "saved" ? "Ch\u01B0a l\u01B0u ch\u1ED7 n\xE0o \u2014 b\u1EA5m \u2B50 \u1EDF Hay \u0110i / G\u1EA7n \u0110\xE2y \u0111\u1EC3 l\u01B0u." : hjTab === "freq" ? "Ch\u1EA1y v\xE0i b\u1EEFa l\xE0 app bi\u1EBFt Tom hay \u0111i \u0111\xE2u." : "Ch\u01B0a c\xF3 ch\u1ED7 n\xE0o trong 8 ng\xE0y qua.",
        emptyOn: hjTab === "trips" ? false : hjLg ? !logRows.length : !hjRows.length,
        logToggle: () => self.setS("tripLog", C2.tripLog === false),
        logOnL: C2.tripLog === false ? "B\u1EADt ghi nh\u1EADt k\xFD" : "T\u1EAFt ghi nh\u1EADt k\xFD",
        clear: () => {
          if (S.hjClear) {
            NV && NV.clearHist();
            self.setState({ hjClear: false });
            self.toast("\u0110\xE3 xo\xE1 h\u1EBFt nh\u1EADt k\xFD, ch\u1ED7 hay \u0111i v\xE0 g\u1EA7n \u0111\xE2y");
          } else {
            self.setState({ hjClear: true });
            self.toast('B\u1EA5m "Xo\xE1 H\u1EBFt" l\u1EA7n n\u1EEFa \u0111\u1EC3 xo\xE1 th\u1EADt');
          }
        },
        clearL: S.hjClear ? "Xo\xE1 th\u1EADt?" : "Xo\xE1 H\u1EBFt",
        workSet: () => {
          if (!hereLL) return;
          NV.setWork({ name: LV.place && (LV.place.street || LV.place.suburb) || "Ch\u1ED7 l\xE0m", lat: hereLL[0], lon: hereLL[1] });
        },
        workOn: !work && hjTab === "saved"
      };
      const rtStartP = SP ? SP : null;
      const fromRows = S.nField === "from" ? [{ name: "\u{1F4CD} V\u1ECB tr\xED hi\u1EC7n t\u1EA1i", sub: LV.place && LV.place.suburb || "", icon: "\u{1F4CD}", cur: true }].concat(homeP ? [{ name: "\u{1F3E0} Nh\xE0", sub: homeP.name, icon: "\u{1F3E0}", home: true }] : []).map((r) => Object.assign(resRow({ name: r.name, sub: r.sub, icon: r.icon, km: null }, () => {
        const P = r.home ? { name: "Nh\xE0", lat: homeP.lat, lon: homeP.lon, st: "" } : hereLL ? { name: LV.place && LV.place.suburb || "V\u1ECB tr\xED c\u1EE7a Tom", lat: hereLL[0], lon: hereLL[1], st: "" } : null;
        if (!P) {
          self.toast("Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c GPS");
          return;
        }
        const nm2 = S.ntNameTouched ? S.ntName : P.name + (S.ntToP ? " - " + S.ntToP.name : "");
        self.setState({ ntFromP: P, ntFrom: r.home ? "Nh\xE0" : P.name, nRes: null, nField: "", ntName: nm2 });
      }), { logoOn: false, icOn: true, logo: "", km: "" })) : [];
      const shortN = (n) => (n || "").split(",")[0].trim();
      const pickFrom = (p) => {
        const nm2 = S.ntNameTouched ? S.ntName : shortN(p.name) + (S.ntToP ? " - " + shortN(S.ntToP.name) : "");
        self.setState({ ntFromP: toWp(p), ntFrom: p.name, nRes: null, nField: "", nq: "", ntName: nm2 });
      };
      const pickTo = (p) => {
        const fromN = S.ntFromP ? shortN(S.ntFromP.name) : (S.ntFrom || "").trim() || (homeP ? "Nh\xE0" : LV.place && LV.place.suburb || "V\u1ECB tr\xED c\u1EE7a Tom");
        self.setState({ ntToP: toWp(p), ntTo: p.name, nRes: null, nField: "", nq: "", ntName: S.ntNameTouched ? S.ntName : fromN + " - " + shortN(p.name) });
      };
      const nxS2 = nextIdx >= 0 ? list[nextIdx] : null;
      const nxLL0 = nxS2 ? nxS2.id === "end" ? TRIP ? isGo ? TRIP.to : TRIP.from : isGo ? { lat: -34.9285, lon: 138.6007 } : SP || { lat: -37.8136, lon: 144.9631 } : nxS2 : null;
      const nxLL = nxLL0 && nxLL0.lat == null && NV && NV.stopLL ? NV.stopLL(nxS2.addr || ADDR[nxS2.name] || nxS2.name + (nxS2.town ? ", " + nxS2.town : "")) || nxLL0 : nxLL0;
      const OD0 = LV.odo || { a: S.demoA != null ? S.demoA : 128.4, b: pos };
      const offKey = "tc-off-" + S.tripId;
      const offDone = (() => {
        try {
          return localStorage.getItem(offKey);
        } catch (e) {
          return null;
        }
      })();
      const rtFuelOn = C2.rtFuel !== false;
      const fuelPts = TRIP ? TRIP.pts : window.__rtRealPts || window.__routePts || null, fuelKey = TRIP ? TRIP.id : "mel-adl-" + (window.__rtRealKey || "x") + "-" + (fuelPts ? fuelPts.length : 0);
      if (APP && rtFuelOn && S.scr === "rt" && fuelPts && window.tcFuelAlong && self.__fuelK !== fuelKey) {
        self.__fuelK = fuelKey;
        self.__fuel = null;
        window.tcFuelAlong(fuelKey, fuelPts, TOTAL).then((r) => {
          self.__fuel = r;
          self.setState({ fuelAt: Date.now() });
        });
      }
      const FUEL_DEMO = [
        { name: "Ampol", town: "Melton", lat: -37.68, lon: 144.57, km: 40, dsl: "yes", pet: "yes", h24: true, hf: true },
        { name: "BP", town: "Ballarat", lat: -37.56, lon: 143.86, km: 115, dsl: "yes", pet: "yes", h24: true, hf: true },
        { name: "Ampol Foodary", town: "Beaufort", lat: -37.43, lon: 143.38, km: 161, dsl: "yes", pet: "yes", h24: false, hf: false },
        { name: "Shell", town: "Ararat", lat: -37.28, lon: 142.93, km: 205, dsl: "yes", pet: "yes", h24: false, hf: true },
        { name: "Ampol", town: "Horsham", lat: -36.71, lon: 142.2, km: 300, dsl: "yes", pet: "yes", h24: true, hf: true },
        { name: "United", town: "Bordertown", lat: -36.31, lon: 140.77, km: 452, dsl: "yes", pet: "yes", h24: true, hf: true },
        { name: "Shell", town: "Keith", lat: -36.1, lon: 140.35, km: 490, dsl: "yes", pet: "yes", h24: false, hf: true }
      ];
      const FU = self.__fuel && self.__fuel.items || (APP ? [] : FUEL_DEMO);
      const townOf = (f) => f.town || ((TOWNS.map((t) => [t[0], Math.hypot((t[1] - f.lat) * 111, (t[2] - f.lon) * 89)]).sort((a, b) => a[1] - b[1])[0] || [])[1] < 15 ? TOWNS.map((t) => [t[0], Math.hypot((t[1] - f.lat) * 111, (t[2] - f.lon) * 89)]).sort((a, b) => a[1] - b[1])[0][0] : "");
      const fnm = (f) => f.name + (townOf(f) ? " " + townOf(f) : "");
      const fTags = (f) => [f.h24 ? "24 gi\u1EDD" : "", f.dsl === "yes" ? "d\u1EA7u" : f.dsl === "no" ? "kh\xF4ng c\xF3 d\u1EA7u" : "", f.pet === "yes" ? "x\u0103ng" : f.pet === "no" ? "kh\xF4ng c\xF3 x\u0103ng" : "", f.hf ? "High Flow (xe t\u1EA3i)" : ""].filter(Boolean).join(" \xB7 ");
      const fl = FU.map((f) => Object.assign({}, f, { lk: isGo ? f.km : TOTAL - f.km })).sort((a, b) => a.lk - b.lk);
      const dslL = fl.filter((f) => f.dsl !== "no");
      const nxF = dslL.find((f) => f.lk > pos + 0.4) || null, prvF = dslL.filter((f) => f.lk <= pos + 0.4).pop() || null;
      let gapW = null;
      for (let i = 0; i < dslL.length - 1; i++) {
        const a = dslL[i], b = dslL[i + 1];
        if (b.lk <= pos) continue;
        if (b.lk - a.lk >= 100) {
          gapW = { a, b, g: Math.round(b.lk - a.lk) };
          break;
        }
      }
      if (!gapW && dslL.length && TOTAL - dslL[dslL.length - 1].lk >= 100 && dslL[dslL.length - 1].lk > pos) {
        const a = dslL[dslL.length - 1];
        gapW = { a, b: null, g: Math.round(TOTAL - a.lk) };
      }
      const fuelBusyNow = APP && rtFuelOn && !self.__fuel;
      const fuel = {
        on: rtFuelOn,
        line: !rtFuelOn ? "" : fuelBusyNow ? "\u26FD \u0110ang t\xECm tr\u1EA1m d\u1EA7u v\xE0 x\u0103ng d\u1ECDc \u0111\u01B0\u1EDDng\u2026" : nxF ? "\u26FD Tr\u1EA1m d\u1EA7u k\u1EBF ti\u1EBFp: " + fnm(nxF) + " \xB7 c\xF2n " + Math.round(nxF.lk - pos) + " km" : FU.length ? "\u26FD Kh\xF4ng c\xF2n tr\u1EA1m d\u1EA7u n\xE0o ph\xEDa tr\u01B0\u1EDBc t\u1EDBi " + (isGo ? TO : FROM) : self.__fuel && self.__fuel.fail ? "\u26FD Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c danh s\xE1ch tr\u1EA1m (m\u1EA5t m\u1EA1ng?) \u2014 m\u1EDF l\u1EA1i Road Trip khi c\xF3 s\xF3ng" : "\u26FD Kh\xF4ng th\u1EA5y tr\u1EA1m n\xE0o d\u1ECDc \u0111\u01B0\u1EDDng",
        tags: nxF ? fTags(nxF) : "",
        gap: gapW ? "\u26A0 Sau " + fnm(gapW.a) + " l\xE0 " + gapW.g + " km kh\xF4ng c\xF3 tr\u1EA1m d\u1EA7u" + (gapW.b ? " (t\u1EDBi " + fnm(gapW.b) + ")" : "") + " \u2014 n\xEAn \u0111\u1ED5 \u0111\u1EA7y \u1EDF " + (townOf(gapW.a) || gapW.a.name) : "",
        gapOn: !!gapW,
        note: self.__fuel && self.__fuel.stale ? "Danh s\xE1ch l\u1EA7n tr\u01B0\u1EDBc (ch\u01B0a c\u1EADp nh\u1EADt \u0111\u01B0\u1EE3c)" : FU.length ? FU.length + " tr\u1EA1m d\u1ECDc \u0111\u01B0\u1EDDng \xB7 d\u1EA7u v\xE0 x\u0103ng \xB7 d\u1EEF li\u1EC7u OpenStreetMap" : "",
        listOn: !!S.rtFuelList,
        listL: S.rtFuelList ? "\u1EA8n danh s\xE1ch" : "Xem h\u1EBFt " + FU.length + " tr\u1EA1m",
        listTap: () => self.setState({ rtFuelList: !S.rtFuelList }),
        hasList: FU.length > 0,
        list: fl.map((f) => ({
          name: fnm(f),
          tags: fTags(f) || "ch\u01B0a r\xF5 lo\u1EA1i nhi\xEAn li\u1EC7u",
          km: f.lk <= pos ? "\u0111\xE3 qua" : "c\xF2n " + Math.round(f.lk - pos) + " km",
          kmC: f.lk <= pos ? "#8FC3D3" : f === nxF ? "#FBB040" : "#E8F1F5",
          op: f.lk <= pos ? 0.55 : 1,
          h24: !!f.h24,
          tap: () => {
            if (NV && NV.flyTo) {
              NV.flyTo([f.lat, f.lon], 14);
              self.setState({ last: Date.now() });
            }
          }
        }))
      };
      if (APP && LT && rtFuelOn && FU.length) {
        self.__fuelSaid = self.__fuelSaid || {};
        const sk2 = S.tripId + ":" + leg + ":";
        if (prvF && nxF && pos - prvF.lk < 3 && nxF.lk - pos >= 60 && !self.__fuelSaid[sk2 + "p" + Math.round(prvF.lk)]) {
          self.__fuelSaid[sk2 + "p" + Math.round(prvF.lk)] = 1;
          setTimeout(() => self.sayNav("Tr\u1EA1m d\u1EA7u k\u1EBF ti\u1EBFp c\xF2n " + Math.round(nxF.lk - pos) + " c\xE2y s\u1ED1, \u1EDF " + (townOf(nxF) || nxF.name) + "."), 0);
        }
        if (gapW && gapW.a.lk > pos && gapW.a.lk - pos < 20 && !self.__fuelSaid[sk2 + "g" + Math.round(gapW.a.lk)]) {
          self.__fuelSaid[sk2 + "g" + Math.round(gapW.a.lk)] = 1;
          setTimeout(() => self.sayNav("C\xF2n " + Math.round(gapW.a.lk - pos) + " c\xE2y s\u1ED1 t\u1EDBi tr\u1EA1m d\u1EA7u \u1EDF " + (townOf(gapW.a) || gapW.a.name) + ". Sau \u0111\xF3 " + gapW.g + " c\xE2y s\u1ED1 kh\xF4ng c\xF3 tr\u1EA1m d\u1EA7u, n\xEAn \u0111\u1ED5 \u0111\u1EA7y \u1EDF \u0111\xF3."), 0);
        }
      }
      const fuelPins = rtFuelOn && S.scr === "rt" ? fl.slice(0, 80).map((f) => {
        const pg = NV && NV.pict ? NV.pict("fuel", false) : null;
        return { name: f.name + (f.h24 ? " \xB7 24 gi\u1EDD" : ""), lat: f.lat, lon: f.lon, icon: "\u26FD", logo: window.tcLogo && window.tcLogo(f.name) || (pg ? pg.url : ""), raw: f };
      }) : null;
      const rgS = (() => {
        if (!APP || S.scr !== "rt" || !fuelPts || !NV || !NV.rgRoute) return null;
        NV.rgRoute(fuelKey, fuelPts, TOTAL);
        return NV.rgSummary ? NV.rgSummary() : null;
      })();
      const rgLines = [];
      if (rgS) {
        if (rgS.loading) rgLines.push({ t: "\u23F3 \u0110ang t\xECm kangaroo, camera, ch\u1ED7 ngh\u1EC9 d\u1ECDc \u0111\u01B0\u1EDDng\u2026", c: "#8FC3D3" });
        if (rgS.failed) rgLines.push({ t: "\u26A0 Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c kangaroo, camera, ch\u1ED7 ngh\u1EC9 (m\u1EA5t m\u1EA1ng?) \u2014 app t\u1EF1 th\u1EED l\u1EA1i sau 5 ph\xFAt", c: "#FFB060" });
        if (C2.rooOn !== false && rgS.zones.length) {
          rgLines.push({ t: "\u{1F998} Kh\xFAc c\xF3 kangaroo (" + rgS.zones.length + "): " + rgS.zones.slice(0, 5).map((z2) => "km " + z2.fromKm + (z2.toKm > z2.fromKm ? "\u2013" + z2.toKm : "")).join(", ") + (rgS.zones.length > 5 ? "\u2026" : ""), c: "#FFD08A" });
          const dz = rgS.zones.find((z2) => {
            try {
              const m = timeAt(z2.fromKm), d2 = /* @__PURE__ */ new Date();
              d2.setHours(0, 0, 0, 0);
              const t = window.tcTod ? window.tcTod(new Date(d2.getTime() + m * 6e4)) : "day";
              return t !== "day";
            } catch (e) {
              return false;
            }
          });
          if (dz) rgLines.push({ t: "\u26A0 Ch\u1EA1ng v\u1EA1ng / t\u1ED1i s\u1EBD t\u1EDBi kh\xFAc kangaroo km " + dz.fromKm + " \u2014 ch\u1EA1y ch\u1EADm, b\u1EADt \u0111\xE8n pha khi v\u1EAFng xe", c: "#FFB060" });
        } else if (C2.rooOn !== false && !rgS.loading && !rgS.failed) rgLines.push({ t: "\u{1F998} Ch\u01B0a th\u1EA5y bi\u1EC3n kangaroo tr\xEAn b\u1EA3n \u0111\u1ED3 d\u1ECDc \u0111\u01B0\u1EDDng (d\u1EEF li\u1EC7u c\xF3 th\u1EC3 thi\u1EBFu)", c: "#8FC3D3" });
        if (C2.navCams !== false && !rgS.loading && !rgS.failed) rgLines.push({ t: "\u{1F4F7} Camera t\u1ED1c \u0111\u1ED9 / \u0111\xE8n \u0111\u1ECF s\xE1t \u0111\u01B0\u1EDDng: " + rgS.cams, c: "#A9E3F2" });
        if (C2.restOn !== false && rgS.rests.length) rgLines.push({ t: "\u2615 Ngh\u1EC9 m\u1EC7t m\u1ED7i ~2 ti\u1EBFng: " + rgS.rests.map((r) => (r.name || "tr\u1EA1m ngh\u1EC9") + " (km " + r.km + ")").join(" \xB7 "), c: "#7BD88F" });
        if (C2.glareOn !== false && NV.glareStretches && fuelPts) {
          const gk2 = fuelKey + ":" + baseMin + ":" + (/* @__PURE__ */ new Date()).toDateString();
          if (!self.__glC || self.__glC.k !== gk2) {
            const d0 = /* @__PURE__ */ new Date();
            d0.setHours(0, 0, 0, 0);
            self.__glC = { k: gk2, v: NV.glareStretches(fuelPts, (km) => d0.getTime() + timeAt(km) * 6e4) };
          }
          const gl = self.__glC.v;
          if (gl.length) rgLines.push({ t: "\u{1F60E} N\u1EAFng ch\xF3i (m\u1EB7t tr\u1EDDi th\u1EA5p tr\u01B0\u1EDBc m\u1EB7t): " + gl.slice(0, 5).map((g) => "km " + g.fromKm + "\u2013" + g.toKm + " (~" + new Date(g.t).toTimeString().slice(0, 5) + ")").join(", ") + (gl.length > 5 ? "\u2026" : "") + " \xB7 nh\u1EDB mang k\xEDnh r\xE2m", c: "#FFD08A" });
        }
        if (C2.wxRoute !== false) rgS.wx.slice(0, 4).forEach((f) => rgLines.push({ t: f.tip + " \xB7 km " + f.km, c: f.kind === "wind" ? "#CFE6EE" : f.kind === "rain" ? "#8EC5FF" : "#FF9A7A" }));
      }
      const rtp = {
        rg: { on: rgLines.length > 0, lines: rgLines },
        fuel,
        fuelTog: () => {
          self.setS("rtFuel", !rtFuelOn);
          self.setState({ rtMore: false });
        },
        fuelTogL: rtFuelOn ? "\u26FD Tr\u1EA1m d\u1EA7u & x\u0103ng: \u0110ang hi\u1EC7n" : "\u26FD Tr\u1EA1m d\u1EA7u & x\u0103ng: \u0110ang \u1EA9n",
        on: shell && S.scr === "rt" && !pnlMin,
        min: shell && S.scr === "rt" && pnlMin,
        toggle: togglePnl,
        toggleStop: togglePnl,
        title: rt.title,
        legs: rt.legs,
        openTrips: rt.openTrips,
        newTrip: () => self.setState({ ntOpen: !S.ntOpen, ntMsg: "", nField: "", nRes: null, rtAdd: false, rtMore: false }),
        newL: S.ntOpen ? "\u2715 \u0110\xF3ng" : "\uFF0B M\u1EDBi",
        newA: S.ntOpen ? "\u0110\xF3ng t\u1EA1o chuy\u1EBFn" : "T\u1EA1o chuy\u1EBFn m\u1EDBi",
        formOn: !!S.ntOpen,
        from: S.ntFrom || "",
        fromPh: tp.fromPh,
        to: S.ntTo || "",
        typeFrom: typeIn("from"),
        typeTo: typeIn("to"),
        focusFrom: () => {
          if (S.nField !== "from") self.setState({ nField: "from", nRes: null });
        },
        resFrom: fromRows.concat(resFor("from", pickFrom)),
        resFromOn: S.nField === "from",
        resTo: resFor("to", pickTo),
        resToOn: S.nField === "to" && !!(S.nRes && S.nRes.length),
        name: S.ntName || "",
        namePh: "T\xEAn chuy\u1EBFn (t\u1EF1 \u0111\u1EB7t theo n\u01A1i \u0111i - n\u01A1i t\u1EDBi)",
        setName: (e) => self.setState({ ntName: e.target.value, ntNameTouched: true }),
        create: () => {
          if (drive || S.ntBusy) return;
          const f = S.ntFromP || (S.ntFrom || "").trim() || (window.tcStartPt ? window.tcStartPt() : null) || "Melbourne", t2 = S.ntToP || (S.ntTo || "").trim();
          if (!t2) {
            self.setState({ ntMsg: "G\xF5 n\u01A1i t\u1EDBi tr\u01B0\u1EDBc nha" });
            return;
          }
          if (!APP || !window.tcPlanTrip) {
            self.setState({ ntMsg: "B\u1EA3n m\u1EABu: t\u1EA1o chuy\u1EBFn c\u1EA7n app th\u1EADt (c\xF3 m\u1EA1ng)" });
            return;
          }
          self.setState({ ntBusy: true });
          window.tcPlanTrip(f, t2, { name: (S.ntName || "").trim() }).then((trip) => {
            const trips = (self.state.trips || []).concat([trip]);
            self.save({ trips, ntBusy: false, ntFrom: "", ntTo: "", ntFromP: null, ntToP: null, ntName: "", ntNameTouched: false, ntOpen: false });
            setTimeout(() => {
              self.switchTripExt && self.switchTripExt(trip.id);
              NV && setTimeout(NV.fitAll, 400);
            }, 60);
            self.toast("\u0110\xE3 t\u1EA1o chuy\u1EBFn " + trip.name + " \xB7 " + trip.km + " km");
          }).catch(() => self.setState({ ntBusy: false }));
        },
        mainOn: !S.ntOpen,
        busy: !!S.ntBusy,
        createL: S.ntBusy ? "\u0110ang t\u1EA1o\u2026" : "T\u1EA1o Chuy\u1EBFn",
        msg: S.ntMsg || "",
        lockL: drive ? "Xe \u0111ang ch\u1EA1y \u2014 \u0111\u1EADu xe r\u1ED3i m\u1EDBi t\u1EA1o chuy\u1EBFn m\u1EDBi" : "",
        lock: kbLk,
        boxes: rt.boxes,
        count: list.length,
        sumL: (() => {
          const b = rt.boxes || [];
          if (b.length < 3) return "";
          return b[0].v + " \u2192 " + b[1].v + (/SA/.test(b[1].s) ? " gi\u1EDD SA" : "") + " \xB7 c\xF2n " + b[2].v.replace(" gi\u1EDD ", "g").replace(" ph", "") + " \xB7 " + b[2].s;
        })(),
        stops: (rt.stops || []).map((x, i) => Object.assign({}, x, {
          num: String(i + 1),
          numC: x.cls === "nxt" ? "#FBB040" : "#8FC3D3",
          ring: x.cls === "nxt" ? "inset 0 0 0 2px #FBB040" : "none",
          bg: x.cls === "nxt" ? "rgba(251,176,64,0.16)" : x.bg,
          editOn: !!S.rtEdit,
          infoOn: !S.rtEdit,
          aria: x.name + " \u2014 b\u1EA5m \u0111\u1EC3 xem tr\xEAn b\u1EA3n \u0111\u1ED3",
          etaS: (x.eta || "").replace("d\u1EF1 ki\u1EBFn ", "").replace(" gi\u1EDD SA", " SA"),
          tap: () => {
            if (self.__rtLong && Date.now() - self.__rtLong < 700) return;
            if (S.rtEdit) {
              x.open();
              return;
            }
            const id = list[i] && list[i].id;
            const ll = NV && NV.stopPos ? NV.stopPos(id) : null;
            if (ll) {
              NV.flyTo(ll, 14);
              self.setState({ last: Date.now() });
            } else x.open();
          },
          pdown: () => {
            clearTimeout(self.__rtLP);
            self.__rtLP = setTimeout(() => {
              self.__rtLong = Date.now();
              self.setState({ rtEdit: true });
            }, 650);
          },
          pup: () => clearTimeout(self.__rtLP)
        })),
        editTap: () => self.setState({ rtEdit: !S.rtEdit, rtAdd: false, rtMore: false }),
        editL: S.rtEdit ? "\u2713 Xong" : "S\u1EEDa",
        editA: S.rtEdit ? "true" : "false",
        editBg: S.rtEdit ? "#FBB040" : "rgba(255,255,255,0.06)",
        editFg: S.rtEdit ? "#2A1A00" : "#E8F1F5",
        addOpen: !!S.rtAdd,
        addTap: () => self.setState({ rtAdd: !S.rtAdd, rtMore: false }),
        moreOpen: !!S.rtMore,
        moreTap: () => self.setState({ rtMore: !S.rtMore, rtAdd: false }),
        pct: Math.round(pos / TOTAL * 100),
        pctL: Math.round(pos / TOTAL * 100) + "% \xB7 " + pos + "/" + TOTAL + " km",
        nx: od.nx,
        nxKm: od.nxKm,
        a: (Math.round((+OD0.a || 0) * 10) / 10).toString().replace(".", ","),
        b: (Math.round((+OD0.b || 0) * 10) / 10).toString().replace(".", ","),
        resetA: od.resetA,
        resetB: od.resetB,
        openLog: od.openLog,
        startL: navAct ? "D\u1EEBng Ch\u1EC9 \u0110\u01B0\u1EDDng" : nxS2 ? "B\u1EAFt \u0110\u1EA7u \xB7 t\u1EDBi " + od.nx : "B\u1EAFt \u0110\u1EA7u",
        startBg: navAct ? "#E5484D" : "#FBB040",
        startFg: navAct ? "#FFFFFF" : "#2A1A00",
        start: () => {
          if (navAct) {
            NV.stop();
            return;
          }
          if (!nxLL || nxLL.lat == null) {
            self.toast("Ch\u1EB7ng k\u1EBF ch\u01B0a c\xF3 to\u1EA1 \u0111\u1ED9");
            return;
          }
          self.setState({ tripStarted: true });
          planWp([toWp({ name: od.nx.replace(/^🏁 /, ""), lat: nxLL.lat, lon: nxLL.lon })], true);
        },
        offL: offDone ? "\u2713 B\u1EA3n \u0111\u1ED3 offline \u0111\xE3 t\u1EA3i" : S.offProg ? "\u0110ang t\u1EA3i " + S.offProg : "\u2B07 T\u1EA3i b\u1EA3n \u0111\u1ED3 offline",
        off: () => {
          if (S.offProg || !NV) return;
          const pts = TRIP ? TRIP.pts : window.__rtRealPts || window.__routePts;
          if (!pts || pts.length < 2) {
            self.toast("Ch\u01B0a c\xF3 tuy\u1EBFn \u0111\u01B0\u1EDDng \u0111\u1EC3 t\u1EA3i");
            return;
          }
          const n = NV.tileList(pts).length * 2, mb2 = Math.max(1, Math.round(n * 18 / 1024));
          if (S.offAsk !== S.tripId) {
            self.setState({ offAsk: S.tripId });
            self.toast("T\u1EA3i kho\u1EA3ng " + mb2 + " MB b\u1EA3n \u0111\u1ED3 d\u1ECDc \u0111\u01B0\u1EDDng (n\xEAn d\xF9ng Wi-Fi) \u2014 b\u1EA5m l\u1EA7n n\u1EEFa \u0111\u1EC3 t\u1EA3i");
            return;
          }
          self.setState({ offAsk: null, offProg: "0%" });
          NV.prefetch(pts, (dn, tot) => self.setState({ offProg: Math.round(dn / tot * 100) + "%" })).then((r) => {
            try {
              localStorage.setItem(offKey, String(Date.now()));
            } catch (e) {
            }
            self.setState({ offProg: null });
            self.toast(r.bad ? "\u0110\xE3 t\u1EA3i b\u1EA3n \u0111\u1ED3 offline (" + r.bad + " m\u1EA3nh l\u1ED7i)" : "\u0110\xE3 t\u1EA3i xong b\u1EA3n \u0111\u1ED3 offline cho chuy\u1EBFn n\xE0y");
          });
        },
        addStop: () => self.setState({ dlg: "add", rtAdd: false }),
        pickStop: () => self.setState({ dlg: "pick", rtAdd: false }),
        routeNote: !TRIP && !window.__rtRealPts ? "\u0110ang l\u1EA5y \u0111\u01B0\u1EDDng th\u1EADt t\u1EEB " + (SP ? SP.name : "Melbourne") + " t\u1EDBi Adelaide\u2026" : ""
      };
      {
        const nk = S.scr + ":" + S.tripId + ":" + leg + ":" + nextIdx + ":" + (S.pnlMin || {}).rt;
        if (S.scr === "rt" && self.__rtNx !== nk) {
          self.__rtNx = nk;
          setTimeout(() => {
            const L = document.querySelector(".rtlist"), n = L && L.querySelector(".nxt");
            if (L && n) L.scrollTop = Math.max(0, n.offsetTop - L.offsetTop - 2);
          }, 120);
        }
      }
      if (APP && NV && !TRIP && S.scr === "rt") {
        const st0 = SP || { lat: -37.8136, lon: 144.9631 };
        const rk = st0.lat.toFixed(3) + "," + st0.lon.toFixed(3);
        if (window.__rtRealKey !== rk) {
          window.__rtRealKey = rk;
          window.__rtRealPts = null;
          NV.realRoute([st0.lat, st0.lon], [-34.9285, 138.6007]).then((v) => {
            if (v && v.pts) {
              window.__rtRealPts = v.pts;
              self.setState({ navAt: Date.now() });
            }
          });
        }
      }
      if (NV) {
        const rtPts = TRIP ? TRIP.pts : window.__rtRealPts || window.__routePts || null;
        const rtStops = [Object.assign({ id: "", start: true, short: isGo ? FROM : TO }, rtStartP && isGo ? { lat: rtStartP.lat, lon: rtStartP.lon } : TRIP ? isGo ? TRIP.from : TRIP.to : {})].concat(list.map((x, i) => {
          const endLL = x.id === "end" ? TRIP ? isGo ? TRIP.to : TRIP.from : isGo ? { lat: -34.9285, lon: 138.6007 } : SP || { lat: -37.8136, lon: 144.9631 } : x;
          return { id: x.id, n: i + 1, end: x.id === "end", next: i === nextIdx && x.id !== "end", short: x.id === "end" ? SP && !isGo ? SP.name : x.name : (x.name || "").split(" (")[0], logo: NV.logoOf(x.name), lat: endLL.lat, lon: endLL.lon, q: endLL.lat == null ? x.addr || ADDR[x.name] || x.name + (x.town ? ", " + x.town : "") : null, frac: TOTAL ? x.km / TOTAL : null, rev: !isGo };
        }));
        const vis = S.scr === "rt" && rtPts;
        NV.onPlaceClick = null;
        NV.sync({
          show: mapShow,
          night: night0,
          style: C2.mapStyle || "auto",
          bright: C2.bright === "sun" ? Math.max(C2.mapBright || 100, 110) : C2.bright === "calm" ? Math.min(C2.mapBright || 100, 85) : C2.mapBright || 100,
          /* 0.9.27 (#312): full brightness by day; softer only at night while driving — 0.9.29 (#331): this note used to be a // comment and hid van/brg/spd/drive */
          van: hereLL,
          brg: LV.bearing || 0,
          spd: LV.speed || 0,
          drive,
          padL: S.scr === "rt" && !pnlMin ? 430 : S.scr === "home" && S.wsOpen && !S.qc ? 420 : 40,
          // 0.9.19 (#189): only the open Workspace column takes the left side
          padR: S.scr === "home" && navV && !navAct ? 530 : 90,
          // #131: the route sheet sits bottom-right (84 + 420 + gap)
          padB: 110,
          rt: vis ? { sig: S.tripId + ":" + leg + ":" + rtPts.length + ":" + list.map((x) => x.id).join(",") + ":" + nextIdx, pts: rtPts, stops: rtStops, towns: (() => {
            const k = rtPts.length + ":" + (rtPts[0] || []).join();
            if (self.townK !== k) {
              self.townK = k;
              const smp = rtPts.filter((_, j) => j % 3 === 0);
              self.townL = TOWNS.filter((t) => smp.some((q2) => Math.abs(q2[0] - t[1]) < 0.045 && Math.abs(q2[1] - t[2]) < 0.055)).map((t) => ({ name: t[0], lat: t[1], lon: t[2], big: !!t[3] }));
            }
            return self.townL;
          })() } : null,
          satFast: C2.satFast !== false,
          hno: C2.hnoOn !== false,
          /* 0.9.33 (#378) */
          places: S.scr === "home" && S.qc ? qcPins : S.scr === "rt" ? fuelPins : null,
          park: S.scr === "home" && !navV && H0.park ? H0.park : null
        });
        if (S.qc) NV.onPlaceClick = (pp) => qcPick(pp.raw || pp);
      }
      const peHome = S.peKind !== "work";
      const peCur0 = peHome ? window.tcHome && window.tcHome() : NV && NV.getWork ? NV.getWork() : null;
      const peSave = (p) => {
        if (!p) return;
        const o = { name: p.name || (peHome ? "Nh\xE0" : "Ch\u1ED7 l\xE0m"), lat: p.lat, lon: p.lon };
        if (peHome) {
          if (window.tcSetHome) window.tcSetHome(false, o);
        } else if (NV) NV.setWork(o);
        self.setState({ dlg: null, pePick: false, homeAt: Date.now() });
        self.toast((peHome ? "\u0110\xE3 l\u01B0u Nh\xE0: " : "\u0110\xE3 l\u01B0u Ch\u1ED7 L\xE0m: ") + o.name);
      };
      const pe = {
        open: S.dlg === "pe",
        title: peHome ? "\u{1F3E0} Nh\xE0" : "\u{1F4BC} Ch\u1ED7 L\xE0m",
        what: peHome ? "Nh\xE0" : "Ch\u1ED7 L\xE0m",
        cur: peCur0 ? "\u0110ang l\u01B0u: " + peCur0.name : "Ch\u01B0a l\u01B0u",
        has: !!peCur0,
        q: S.peQ || "",
        busy: !!S.peBusy,
        busyL: S.peBusy === "gps" ? "\u0110ang ch\u1EDD GPS\u2026" : "\u0110ang t\xECm\u2026",
        res: (S.peRes || []).slice(0, 6).map((r) => ({ name: r.name, sub: r.addr || r.sub || "", pick: () => peSave(r) })),
        close: () => self.setState({ dlg: null }),
        type: (e) => {
          const q2 = e.target.value;
          self.setState({ peQ: q2 });
          clearTimeout(self.peT);
          if (q2.trim().length < 3 || !NV) {
            self.setState({ peRes: [] });
            return;
          }
          self.peT = setTimeout(() => {
            self.setState({ peBusy: "q" });
            NV.search(q2, hereLL, (r) => self.setState({ peRes: r || [], peBusy: null }));
          }, 450);
        },
        here: () => {
          const tryIt = (n) => {
            const L0 = window.__liveLL && window.__liveLL();
            if (L0) {
              self.setState({ peBusy: null });
              if (NV && NV.reverse) NV.reverse(L0).then((nm2) => peSave({ name: nm2 || LV.place && (LV.place.street || LV.place.suburb), lat: L0[0], lon: L0[1] })).catch(() => peSave({ lat: L0[0], lon: L0[1] }));
              else peSave({ lat: L0[0], lon: L0[1] });
              return;
            }
            if (n <= 0) {
              self.setState({ peBusy: null });
              self.toast("Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c GPS \u2014 th\u1EED l\u1EA1i sau");
              return;
            }
            self.setState({ peBusy: "gps" });
            setTimeout(() => tryIt(n - 1), 1e3);
          };
          tryIt(20);
        },
        onMap: () => {
          if (!NV) return;
          self.setState({ dlg: null, pePick: true, scr: "home", mapOn: true });
          NV.onMapClick = (ll) => {
            NV.onMapClick = null;
            const p = [ll.lat, ll.lng];
            NV.reverse(p).then((nm2) => peSave({ name: nm2, lat: p[0], lon: p[1] })).catch(() => peSave({ lat: p[0], lon: p[1] }));
          };
        },
        pickBar: !!S.pePick,
        cancelPick: () => {
          if (NV) NV.onMapClick = null;
          self.setState({ pePick: false });
        },
        del: () => {
          if (peHome) {
            if (window.tcSetHome) window.tcSetHome(true);
          } else if (NV && NV.clearWork) NV.clearWork();
          self.setState({ dlg: null, homeAt: Date.now() });
          self.toast("\u0110\xE3 xo\xE1");
        }
      };
      const lf = {
        open: S.dlg === "limfix",
        title: "Bi\u1EC3n t\u1ED1c \u0111\u1ED9 \u1EDF \u0111\xE2y l\xE0 bao nhi\xEAu?",
        sub: (LM && LM.label ? LM.label + " \xB7 " : "") + "App s\u1EBD nh\u1EDB s\u1ED1 Tom ch\u1ECDn cho con \u0111\u01B0\u1EDDng n\xE0y (ch\u1EC9 trong m\xE1y)",
        close: () => self.setState({ dlg: null }),
        opts: [40, 50, 60, 70, 80, 90, 100, 110].map((v) => ({ v, on: LM && LM.v === v ? "true" : "false", ring: LM && LM.v === v ? "0 0 0 4px #FBB040" : "none", pick: () => {
          const ok = window.tcLimitFix && window.tcLimitFix(v);
          self.setState({ dlg: null });
          self.toast(ok ? "\u0110\xE3 nh\u1EDB " + v + " km/g cho \u0111\u01B0\u1EDDng n\xE0y" : "Ch\u01B0a b\u1EAFt \u0111\u01B0\u1EE3c con \u0111\u01B0\u1EDDng \u2014 ch\u1EA1y th\xEAm ch\xFAt r\u1ED3i th\u1EED l\u1EA1i");
        } })),
        mineOn: !!(window.tcLimitMine && window.tcLimitMine()),
        clearMine: () => {
          if (window.tcLimitFix) window.tcLimitFix(0);
          self.setState({ dlg: null });
          self.toast("\u0110\xE3 b\u1ECF s\u1ED1 Tom s\u1EEDa \u2014 l\u1EA5y l\u1EA1i theo b\u1EA3n \u0111\u1ED3");
        }
      };
      const rnI = S.rnIdx, rnP = rnI != null && window.NAV && NAV.savedList ? NAV.savedList()[rnI] : null;
      const rn = {
        open: S.dlg === "rename" && !!rnP,
        sub: rnP ? 'L\u1EA7n sau g\xF5 t\xEAn n\xE0y v\xF4 \xF4 "\u0110i \u0111\xE2u?" l\xE0 ra li\u1EC1n' : "",
        txt: S.rnTxt != null ? S.rnTxt : rnP ? rnP.name : "",
        type: (e) => self.setState({ rnTxt: e.target.value }),
        close: () => self.setState({ dlg: null, rnIdx: null, rnTxt: null }),
        save: () => {
          const t = String(S.rnTxt != null ? S.rnTxt : "").trim();
          if (t && window.NAV && NAV.renameSaved) NAV.renameSaved(rnI, t);
          self.setState({ dlg: null, rnIdx: null, rnTxt: null });
          if (t) self.toast("\u0110\xE3 \u0111\u1EB7t t\xEAn: " + t);
        },
        del: () => {
          if (window.NAV && rnI != null) NAV.unstar(rnI);
          self.setState({ dlg: null, rnIdx: null, rnTxt: null });
        }
      };
      const mlK = S.mlKind === "pod" ? "myPods" : "myRadio", mlL = C2[mlK] || [], mlE = S.mlEdit;
      const mlReset = { mlEdit: null, mlName: "", mlUrl: "" };
      const mlClr = () => setTimeout(() => {
        try {
          document.querySelectorAll('div[role="dialog"] input[aria-label="T\xEAn"], div[role="dialog"] input[aria-label="\u0110\u1ECBa ch\u1EC9"]').forEach((i) => {
            i.value = "";
          });
        } catch (e) {
        }
      }, 30);
      const ml = {
        open: S.dlg === "mylist",
        title: S.mlKind === "pod" ? "K\xEAnh Podcast C\u1EE7a Tom" : "\u0110\xE0i Radio C\u1EE7a Tom",
        urlPh: S.mlKind === "pod" ? "\u0110\u1ECBa ch\u1EC9 RSS c\u1EE7a k\xEAnh (https://\u2026)" : "\u0110\u1ECBa ch\u1EC9 ph\xE1t c\u1EE7a \u0111\xE0i (https://\u2026)",
        n: mlL.length,
        empty: !mlL.length,
        name: S.mlName || "",
        url: S.mlUrl || "",
        saveL: mlE != null ? "L\u01B0u S\u1EEDa" : "Th\xEAm",
        typeN: (e) => self.setState({ mlName: e.target.value }),
        typeU: (e) => self.setState({ mlUrl: e.target.value }),
        rows: mlL.map((x, i) => ({
          t: x.name,
          s: [x.grp, x.genre || x.author, x.url || x.feed].filter(Boolean).join(" \xB7 "),
          on: mlE === i ? "true" : "false",
          edit: () => self.setState({ mlEdit: i, mlName: x.name || "", mlUrl: x.url || x.feed || "" }),
          del: () => {
            const L = mlL.slice();
            L.splice(i, 1);
            self.setS(mlK, L);
            self.setState(mlReset);
            mlClr();
            self.toast("\u0110\xE3 xo\xE1 " + (x.name || ""));
          }
        })),
        save: () => {
          const nm2 = String(S.mlName || "").trim(), u = String(S.mlUrl || "").trim();
          if (!nm2 || !/^https?:\/\//i.test(u)) {
            self.toast("C\u1EA7n t\xEAn v\xE0 \u0111\u1ECBa ch\u1EC9 b\u1EAFt \u0111\u1EA7u b\u1EB1ng http");
            return;
          }
          const L = mlL.slice(), it = mlE != null && L[mlE] ? Object.assign({}, L[mlE]) : { grp: "Tom t\u1EF1 th\xEAm" };
          it.name = nm2.slice(0, 80);
          if (S.mlKind === "pod") it.feed = u;
          else it.url = u;
          if (mlE != null && L[mlE]) L[mlE] = it;
          else L.unshift(it);
          self.setS(mlK, L);
          self.setState(mlReset);
          mlClr();
          self.toast(mlE != null ? "\u0110\xE3 s\u1EEDa" : "\u0110\xE3 th\xEAm " + nm2);
        },
        cancel: () => {
          self.setState(mlReset);
          mlClr();
        },
        close: () => self.setState(Object.assign({ dlg: null }, mlReset))
      };
      const mb = {
        open: S.dlg === "mapbad",
        close: () => self.setState({ dlg: null }),
        where: PL && (PL.street || PL.suburb) || "ch\u1ED7 n\xE0y",
        opts: [["road", "T\xEAn \u0111\u01B0\u1EDDng sai"], ["limit", "T\u1ED1c \u0111\u1ED9 sai"], ["turn", "Ch\u1EC9 \u0111\u01B0\u1EDDng sai"], ["closed", "\u0110\u01B0\u1EDDng c\u1EA5m / kh\xF4ng \u0111i \u0111\u01B0\u1EE3c"], ["jam", "K\u1EB9t xe v\u1EBD sai"], ["other", "Chuy\u1EC7n kh\xE1c"]].map(([k, l]) => ({
          l,
          pick: () => {
            if (NV) {
              NV.mark("map:" + k + " \xB7 " + (PL && PL.street || ""));
            }
            self.setState({ dlg: k === "limit" ? "limfix" : null });
            self.toast('\u0110\xE3 ghi "' + l + '" v\xF4 chuy\u1EBFn \u0111i \u2014 g\u1EEDi chuy\u1EBFn cho m\xECnh xem nha');
          }
        }))
      };
      const delP = S.delId ? ALLP[S.delId] : null;
      const phTrip = !!S.tripStarted || !!(LT && LT.km > 25 && LT.km < TOTAL - 25);
      const DOWV = ["CN", "Th 2", "Th 3", "Th 4", "Th 5", "Th 6", "Th 7"];
      const openFull = (scr, extra) => {
        if (APP && window.tcForceWide) window.tcForceWide(true);
        self.setState(Object.assign({ scr }, extra || {}));
      };
      const ph = {
        trip: nar && phTrip,
        noTrip: nar && !phTrip,
        date: DOWV[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1) + (lunTxt ? " \xB7 " + lunTxt : ""),
        hours: hrs.slice(0, 6).map((h) => ({ t: h.t, icon: icOf(h.code, h.hr), v: h.temp == null ? "--" : Math.round(h.temp) + "\xB0", p: h.p != null && h.p >= 10 ? Math.round(h.p) + "%" : "" })),
        start: () => openFull("rt", { tripStarted: true }),
        list: () => openFull("home", { mpOpen: true, panelAt: Date.now() }),
        backOn: APP && !!LV.forceWide && !nar,
        back: () => {
          if (window.tcForceWide) window.tcForceWide(false);
        },
        btns: [
          { l: "Tr\u1EE3 L\xFD", c: "#5FD4F0", ic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3", go: () => {
            self.setState({ va: true, vaHeard: "", vaHint: "", vaRetry: 0 });
            tcn("voice", "start");
          } },
          { l: "Road Trip", c: "#FBB040", ic: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14", go: () => openFull("rt") },
          { l: "T\xECm Ch\u1ED7", c: "#7BD88F", ic: "M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM20 20l-4-4", go: () => openFull("search") },
          { l: "M\u1EDF R\u1ED9ng", c: "#CFE6EE", ic: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", go: () => openFull("home") }
        ]
      };
      const THU7 = ["Ch\u1EE7 Nh\u1EADt", "Th\u1EE9 Hai", "Th\u1EE9 Ba", "Th\u1EE9 T\u01B0", "Th\u1EE9 N\u0103m", "Th\u1EE9 S\xE1u", "Th\u1EE9 B\u1EA3y"];
      const calY = S.calY != null ? S.calY : d.getFullYear(), calM = S.calM != null ? S.calM : d.getMonth(), calKey = calY + "-" + calM;
      window.tcCal = (j) => {
        try {
          const o = typeof j === "string" ? JSON.parse(j) : j;
          self.setState({ calEv: Object.assign({}, self.state.calEv || {}, { [o.key]: o.ev || [] }) });
        } catch (e) {
        }
      };
      const calPerm = !APP || !!(LV.perms && LV.perms.cal);
      if (S.calOpen && APP && calPerm && !(S.calEv || {})[calKey] && self.__calAsk !== calKey) {
        self.__calAsk = calKey;
        tcn("cal", JSON.stringify({ key: calKey, from: new Date(calY, calM, 1).getTime() - 8 * 864e5, to: new Date(calY, calM + 1, 1).getTime() + 8 * 864e5 }));
      }
      const evList = APP ? (S.calEv || {})[calKey] || [] : [{ title: "L\u1EAFp camera \u2014 nh\xE0 kh\xE1ch Sunshine", start: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 10, 30).getTime(), allDay: false, loc: "Sunshine" }, { title: "B\u1EA3o tr\xEC Alarm", start: new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3, 14, 0).getTime(), allDay: false, loc: "" }];
      const evBy = {};
      evList.forEach((e) => {
        const k = ymd(new Date(e.start));
        (evBy[k] = evBy[k] || []).push(e);
      });
      const todayK = ymd(d);
      const lunCache = self.__lunC || (self.__lunC = {});
      const lunOf = (t) => {
        const k = ymd(t);
        return lunCache[k] || (lunCache[k] = solar2lunar(t.getDate(), t.getMonth() + 1, t.getFullYear()));
      };
      const holOf = (t) => holidaysOf(t.getFullYear())[ymd(t)] || [];
      const calGo = (dm) => () => {
        if (Date.now() - (self.__calSw || 0) < 350) return;
        const t = new Date(calY, calM + dm, 1);
        self.setState({ calY: t.getFullYear(), calM: t.getMonth(), calSel: null, last: Date.now() });
      };
      const selK = S.calSel || (calY === d.getFullYear() && calM === d.getMonth() ? todayK : ymd(new Date(calY, calM, 1)));
      const lead = (new Date(calY, calM, 1).getDay() + 6) % 7;
      const calCells = [];
      if (S.calOpen && !S.calYear) for (let i = 0; i < 42; i++) {
        const t = new Date(calY, calM, 1 - lead + i), k = ymd(t), l = lunOf(t), hs = holOf(t), inM = t.getMonth() === calM, off = hs.some((h) => h.off) || t.getDay() === 0;
        const ev = evBy[k] || [];
        calCells.push({
          n: t.getDate(),
          lun: l[0] === 1 ? "1/" + l[1] + (l[3] ? "N" : "") : l[0] === 15 ? "R\u1EB1m" : String(l[0]),
          lunC: l[0] === 1 || l[0] === 15 ? "#FFD08A" : "#8FC3D3",
          hol: hs.length ? hs[0].name : "",
          holOn: hs.length > 0,
          holC: hs[0] && hs[0].kind === "vn" ? "#FF9A9E" : "#7BD88F",
          numC: off ? "#FF8A8A" : "#FFFFFF",
          op: inM ? 1 : 0.32,
          evOn: ev.length > 0,
          evN: ev.length > 1 ? ev.length : "",
          bg: k === selK ? "rgba(251,176,64,0.22)" : "rgba(255,255,255,0.03)",
          ring: k === todayK ? "inset 0 0 0 2px #FBB040" : k === selK ? "inset 0 0 0 1px rgba(251,176,64,0.6)" : "none",
          pick: () => {
            if (Date.now() - (self.__calSw || 0) < 350) return;
            if (!inM) self.setState({ calY: t.getFullYear(), calM: t.getMonth(), calSel: k });
            else self.setState({ calSel: k, last: Date.now() });
          }
        });
      }
      const selD = (() => {
        const a = selK.split("-").map(Number);
        return new Date(a[0], a[1] - 1, a[2]);
      })();
      const selL = lunOf(selD), selMp = moonPhase(new Date(selD.getFullYear(), selD.getMonth(), selD.getDate(), 21).getTime());
      const selEv = (evBy[selK] || []).slice().sort((a, b) => a.start - b.start).map((e) => {
        const t = new Date(e.start);
        return { time: e.allDay ? "C\u1EA3 ng\xE0y" : p2(t.getHours()) + ":" + p2(t.getMinutes()), title: e.title, loc: e.loc || "", locOn: !!e.loc };
      });
      const yearMonths = S.calOpen && S.calYear ? Array.from({ length: 12 }, (_, m) => {
        const ld = (new Date(calY, m, 1).getDay() + 6) % 7;
        const days2 = [];
        for (let i = 0; i < 42; i++) {
          const t = new Date(calY, m, 1 - ld + i), inM = t.getMonth() === m, k = ymd(t), hs = inM ? holOf(t) : [];
          days2.push({ n: inM ? t.getDate() : "", c: k === todayK && inM ? "#2A1A00" : hs.some((h) => h.off) || t.getDay() === 0 ? "#FF8A8A" : "#E8F1F5", bg: k === todayK && inM ? "#FBB040" : "transparent" });
        }
        return { name: "Th\xE1ng " + (m + 1), on: m === calM ? "inset 0 0 0 2px #FBB040" : "inset 0 0 0 1px rgba(255,255,255,0.12)", days: days2, pick: () => self.setState({ calYear: false, calM: m, calSel: null }) };
      }) : [];
      const cal = {
        open: !!S.calOpen,
        month: !S.calYear,
        year: !!S.calYear,
        title: "Th\xE1ng " + (calM + 1),
        yearL: String(calY),
        lunTitle: (() => {
          const a = lunOf(new Date(calY, calM, 1)), b = lunOf(new Date(calY, calM + 1, 0));
          return "\xC2m l\u1ECBch: th\xE1ng " + a[1] + (a[1] !== b[1] ? " \u2013 " + b[1] : "") + " n\u0103m " + canChi(b[2]);
        })(),
        wk: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((l) => ({ l })),
        cells: calCells,
        months: yearMonths,
        prev: calGo(-1),
        next: calGo(1),
        prevY: () => self.setState({ calY: calY - 1 }),
        nextY: () => self.setState({ calY: calY + 1 }),
        today: () => self.setState({ calY: null, calM: null, calSel: null, calYear: false }),
        yearTap: () => self.setState({ calYear: !S.calYear }),
        close: () => self.setState({ calOpen: false }),
        stop: () => {
        },
        down: (e) => {
          self.__calX = e.clientX;
          self.__calY0 = e.clientY;
        },
        up: (e) => {
          if (self.__calX == null) return;
          const dx2 = e.clientX - self.__calX, dy = e.clientY - (self.__calY0 || 0);
          self.__calX = null;
          if (Math.abs(dx2) > 60 && Math.abs(dx2) > Math.abs(dy) * 1.3) {
            self.__calSw = 0;
            calGo(dx2 < 0 ? S.calYear ? 12 : 1 : S.calYear ? -12 : -1)();
            self.__calSw = Date.now();
          }
        },
        selTitle: THU7[selD.getDay()] + ", " + selD.getDate() + " th\xE1ng " + (selD.getMonth() + 1) + ", " + selD.getFullYear(),
        selLun: "\xC2m l\u1ECBch: " + selL[0] + " th\xE1ng " + selL[1] + (selL[3] ? " (nhu\u1EADn)" : "") + " n\u0103m " + canChi(selL[2]),
        selMoon: moonPath(selMp, 14, 14, 11) || "M0 0",
        selMoonL: moonName(selMp),
        selHol: holOf(selD).map((h) => ({ name: h.name, tag: h.kind === "vn" ? "VN" : "\xDAC", c: h.kind === "vn" ? "#FF9A9E" : "#7BD88F", off: h.off ? "Ng\xE0y ngh\u1EC9" : "" })),
        selHolOn: holOf(selD).length > 0,
        selEv,
        selEvOn: selEv.length > 0,
        noEv: calPerm ? "Kh\xF4ng c\xF3 l\u1ECBch h\u1EB9n" : "Ch\u01B0a cho ph\xE9p \u0111\u1ECDc l\u1ECBch trong \u0111i\u1EC7n tho\u1EA1i",
        noEvOn: !selEv.length,
        permOn: !calPerm,
        perm: () => tcn("perm", "cal")
      };
      const WXD7 = LV.wx && LV.wx.daily || (APP ? [] : [0, 1, 2, 3, 4, 5, 6].map((i) => ({ d: ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + i)), hi: 20 + i * 3 % 7, lo: 9 + i % 4, code: ["cloudy", "clear", "rain", "cloudy", "storm", "clear", "fog"][i], rain: [20, 5, 70, 30, 80, 0, 10][i] })));
      const lo7 = Math.min.apply(null, WXD7.map((x) => x.lo).concat([99])), hi7 = Math.max.apply(null, WXD7.map((x) => x.hi).concat([-99])), sp7 = Math.max(1, hi7 - lo7);
      const WXH24 = APP ? WXH : Array.from({ length: 24 }, (_, i) => {
        const t = new Date(d.getTime() + (i + 1) * 36e5);
        t.setMinutes(0);
        return { t: t.toISOString(), temp: 14 + 4 * Math.sin(i / 4), code: i % 7 === 3 ? "rain" : "cloudy", rain: i % 7 === 3 ? 60 : 10 };
      });
      const fcHours = [{ t: "B\xE2y gi\u1EDD", code: WX ? WX.code : "cloudy", temp: WX ? WX.temp : null, hr: d.getHours(), p: WX ? WX.rain : null }].concat(WXH24.filter((h) => new Date(h.t).getTime() > d.getTime()).slice(0, 23).map((h) => ({ t: p2(new Date(h.t).getHours()) + "h", code: h.code === "night" ? "clear" : h.code, temp: h.temp, hr: new Date(h.t).getHours(), p: h.rain }))).map((h) => ({ t: h.t, parts: icOf(h.code, h.hr), v: h.temp == null ? "--" : Math.round(h.temp) + "\xB0", p: h.p != null && h.p >= 10 ? Math.round(h.p) + "%" : "", pOn: h.p != null && h.p >= 10 }));
      const fc = {
        open: !!S.fcOpen,
        close: () => self.setState({ fcOpen: false }),
        stop: () => {
        },
        temp: wxT,
        desc: WX ? WXVI[wk] || "" : "\u0110ang l\u1EA5y th\u1EDDi ti\u1EBFt\u2026",
        place: LV.place && (LV.place.suburb || LV.place.street) || (APP ? "" : "Deanside"),
        sub: WX ? ["C\u1EA3m gi\xE1c " + (WX.feels != null ? Math.round(WX.feels) + "\xB0" : "--"), WX.wind != null ? "Gi\xF3 " + Math.round(WX.wind) + " km/g" : "", WX.rain != null ? "M\u01B0a " + Math.round(WX.rain) + "%" : ""].filter(Boolean).join(" \xB7 ") : "",
        hl: WX && WX.hi != null ? "\u2191" + Math.round(WX.hi) + "\xB0  \u2193" + Math.round(WX.lo) + "\xB0" : "",
        parts: icOf(WX ? WX.code : "cloudy", d.getHours()),
        placeL: [LV.place && (LV.place.suburb || LV.place.street) || (APP ? "" : "Deanside"), nightSky ? moonL : ""].filter(Boolean).join(" \xB7 "),
        hours: fcHours,
        hoursOn: fcHours.length > 1,
        days: WXD7.slice(0, 7).map((x, i) => {
          const t = /* @__PURE__ */ new Date(x.d + (String(x.d).length <= 10 ? "T12:00" : ""));
          const dd = isNaN(t) ? new Date(d.getTime() + i * 864e5) : t;
          return { name: i === 0 ? "H\xF4m nay" : THU[dd.getDay()] + " " + dd.getDate() + "/" + (dd.getMonth() + 1), parts: icOf(x.code, 12), lo: Math.round(x.lo) + "\xB0", hi: Math.round(x.hi) + "\xB0", l: Math.round((x.lo - lo7) / sp7 * 100), w: Math.max(6, Math.round((x.hi - x.lo) / sp7 * 100)), p: x.rain != null && x.rain >= 10 ? "\u{1F4A7}" + Math.round(x.rain) + "%" : "" };
        }),
        daysOn: WXD7.length > 0,
        none: APP && !WX
      };
      const lvC = (v) => v == null || v < 0 ? "#8FC3D3" : v < 20 ? "#FF8A8A" : v < 40 ? "#FFC46B" : "#7BD88F";
      const B0 = LV.bat || (APP ? {} : { level: 71, charging: true, temp: 33.5, left: 48, src: "usb" });
      const devRows = [{
        ic: "\u{1F4F1}",
        name: "\u0110i\u1EC7n tho\u1EA1i" + (LV.device ? " \xB7 " + LV.device : ""),
        sub: [B0.charging ? "\u26A1 \u0110ang s\u1EA1c" + (B0.src === "wireless" ? " kh\xF4ng d\xE2y" : "") + (B0.left > 0 ? " \xB7 \u0111\u1EA7y sau ~" + (B0.left >= 60 ? Math.floor(B0.left / 60) + " gi\u1EDD " : "") + B0.left % 60 + " ph\xFAt" : "") : "Kh\xF4ng s\u1EA1c", B0.temp ? "Pin " + Math.round(B0.temp) + "\xB0C" + (B0.hot ? " \u2014 n\xF3ng!" : "") : ""].filter(Boolean).join(" \xB7 "),
        lvOn: B0.level != null,
        lv: (B0.level != null ? B0.level : "--") + "%",
        pct: B0.level || 0,
        c: B0.hot ? "#FF8A8A" : lvC(B0.level),
        tap: () => {
        }
      }].concat((LV.devs || (APP ? [] : [{ name: "Galaxy Buds2 Pro", type: "audio", level: 64 }, { name: "XAV-AX3200", type: "audio", level: -1 }])).map((d2) => ({
        ic: d2.type === "watch" ? "\u231A" : d2.type === "speaker" ? "\u{1F50A}" : d2.type === "audio" ? "\u{1F3A7}" : "\u{1F535}",
        name: d2.name,
        sub: (d2.type === "watch" ? "\u0110\u1ED3ng h\u1ED3" : d2.type === "speaker" ? "Loa Bluetooth" : d2.type === "audio" ? "Tai nghe / \xE2m thanh xe" : "Thi\u1EBFt b\u1ECB Bluetooth") + (d2.level >= 0 ? "" : " \xB7 kh\xF4ng b\xE1o pin"),
        lvOn: d2.level >= 0,
        lv: d2.level + "%",
        pct: d2.level,
        c: lvC(d2.level),
        tap: () => tcn("btset")
      }))).concat([LV.obd ? { ic: "\u{1F527}", name: "OBD-II \xB7 \u0111\xE3 n\u1ED1i", sub: (LV.obd.protocol || "") + (LV.obd.volt ? " \xB7 B\xECnh \u0111i\u1EC7n " + Number(LV.obd.volt).toFixed(1) + " V" : ""), lvOn: false, tap: () => {
      } } : { ic: "\u{1F527}", name: "OBD-II", sub: LV.obdSt === "wait" ? "Ch\u01B0a n\u1ED1i \u2014 m\u1EDF m\xE1y xe \u0111\u1EC3 n\u1ED1i" : "Ch\u01B0a th\u1EA5y c\u1EE5c OBD", lvOn: false, tap: () => {
      } }]).concat(LV.dex ? [{ ic: "\u{1F5A5}", name: "Samsung DeX", sub: "\u0110ang ch\u1EA1y tr\xEAn m\xE0n h\xECnh ngo\xE0i", lvOn: false, tap: () => {
      } }] : []).concat((LV.usb || []).map((u) => ({ ic: "\u{1F50C}", name: u.name || "Thi\u1EBFt b\u1ECB USB", sub: "USB" + (u.maker ? " \xB7 " + u.maker : ""), lvOn: false, tap: () => {
      } })));
      const qr = {
        on: S.dlg === "qr",
        rows: (S.qrEdit || []).map((v, i) => ({ n: i + 1, v, set: (e) => {
          const a = (self.state.qrEdit || []).slice();
          a[i] = e.target.value;
          self.setState({ qrEdit: a });
        } })),
        cancel: () => self.setState({ dlg: null }),
        save: () => {
          self.setS("quickReplies", (S.qrEdit || []).map((x) => x.trim()).filter(Boolean));
          self.setState({ dlg: null });
        }
      };
      const dev = { dx: (self.__devDx || 0).toFixed(1), on: !!S.devOpen, open: () => self.setState({ devOpen: true, last: Date.now() }), close: () => self.setState({ devOpen: false }), stop: () => {
      }, rows: devRows };
      if (navAct && !self.__wsNav) {
        self.__wsNav = true;
        if (S.wsOpen) setTimeout(() => self.setState({ wsOpen: false }), 0);
      }
      if (!navAct) self.__wsNav = false;
      const wsHid = !S.wsOpen;
      window.__mapTouched = () => {
        if (shell && self.state.scr === "home" && !self.state.qc && self.state.wsOpen) self.setState({ wsOpen: false });
      };
      const fk = LV.dex || !APP ? "d" : "p", mSW = window.__stageW || 1280, mSH = window.__stageH || 720;
      const clampXY = (x, y, w, h) => ({ x: Math.max(8, Math.min(mSW - w - 8, x)), y: Math.max(8, Math.min(mSH - h - 8, y)) });
      if (!navAct && S.mpNavBar) setTimeout(() => self.setState({ mpNavBar: false }), 0);
      const discOn = shell && (!!C2.mpDisc || navAct && !S.mpNavBar);
      const dragB = self.__drag && self.__drag.kind === "bar" ? self.__drag : null, dragD = self.__drag && self.__drag.kind === "disc" ? self.__drag : null;
      const mpLk0 = C2.mpLook;
      const barW = mpPos ? mpPos.W : mpLk0 === "pillc" ? drive ? 440 : 480 : mpLk0 === "card" ? drive ? 600 : 640 : drive ? 600 : 660, barH = mpPos ? 72 : mpLk0 === "pillc" ? 60 : mpLk0 === "card" ? 112 : 80;
      const barXY0 = shell && C2.mpXY && C2.mpXY[fk] ? clampXY(C2.mpXY[fk].x, C2.mpXY[fk].y, barW, barH) : shell && !discOn && (window.__layApplied || C2.layPreset || "mauA") === "mauA" ? clampXY(Math.round((mSW - barW) / 2), mSH - 16 - barH, barW, barH) : null;
      const barXY = dragB ? { x: dragB.x, y: dragB.y } : barXY0;
      if (typeof mp === "object" && mp) mp.pos = barXY && !discOn ? "left: " + Math.round(Math.max(8, Math.min(mSW - mp.w - (mp.w > 600 ? 110 : 8), barXY.x + barW / 2 - mp.w / 2))) + "px; bottom: " + Math.round(Math.max(8, Math.min(mSH - mp.h - 8, mSH - barXY.y + 8))) + "px" : "right: 20px; bottom: 88px";
      const discXY0 = C2.discXY && C2.discXY[fk] ? clampXY(C2.discXY[fk].x, C2.discXY[fk].y, 88, 88) : { x: mSW - 20 - 88, y: mSH - 16 - 88 };
      const discXY = dragD ? { x: dragD.x, y: dragD.y } : discXY0;
      self.__barCustom = !!barXY0 || discOn;
      self.__sppBt = discOn && !(C2.discXY && C2.discXY[fk]) ? discXY0.y : 0;
      const skin = !C2.mpSkin || C2.mpSkin === "auto" ? "cover" : C2.mpSkin, wave = C2.vizOn === false ? "off" : C2.mpWave || "silk";
      const art = APP ? MD && MD.art || "" : window.__demoArt || "";
      if (!window.__artCol) window.__artCol = {};
      const artCol = (u) => {
        if (!u) return "";
        const c = window.__artCol[u];
        if (c !== void 0) return c;
        window.__artCol[u] = "";
        try {
          const im = new Image();
          im.onload = () => {
            try {
              const cv = document.createElement("canvas");
              cv.width = cv.height = 8;
              const g = cv.getContext("2d");
              g.drawImage(im, 0, 0, 8, 8);
              const d2 = g.getImageData(0, 0, 8, 8).data;
              let r = 0, gg = 0, b = 0;
              for (let q2 = 0; q2 < d2.length; q2 += 4) {
                r += d2[q2];
                gg += d2[q2 + 1];
                b += d2[q2 + 2];
              }
              const n = d2.length / 4;
              const hx2 = (v) => ("0" + Math.round(v / n).toString(16)).slice(-2);
              window.__artCol[u] = "#" + hx2(r) + hx2(gg) + hx2(b);
              self.setState({ artAt: Date.now() });
            } catch (e) {
            }
          };
          im.src = u;
        } catch (e) {
        }
        return "";
      };
      const covC = artC || artCol(art);
      const rgbOf = (h) => {
        const n = parseInt(h.slice(1), 16);
        return [n >> 16, n >> 8 & 255, n & 255];
      };
      const shade = (h, k, a) => {
        const [r, g, b] = rgbOf(h);
        return "rgba(" + Math.round(r * k) + "," + Math.round(g * k) + "," + Math.round(b * k) + "," + a + ")";
      };
      const themeBg = jb.bg;
      const SK = {
        theme: [themeBg, "#FBB040"],
        glass: ["rgba(14,34,48,0.42)", "rgba(255,255,255,0.45)"],
        dark: ["rgba(44,51,57,0.96)", "#4A535B"],
        oneui3d: ["linear-gradient(180deg,#4F95F2,#1F5FAE)", "#FFFFFF"],
        lglass: ["rgba(255,255,255,0.82)", "rgba(255,255,255,0.95)"],
        carbon: ["repeating-linear-gradient(45deg,#3A4046 0 4px,#30353A 4px 8px)", "#6A747C"],
        sunset: ["linear-gradient(90deg,#FF7E5F,#C2477F 55%,#5B3A92)", "#FFD08A"],
        wood: ["#5A3820", "#C98A4B"],
        neon: ["rgba(6,8,22,0.9)", "#7CF3FF"],
        cover: [covC ? "linear-gradient(90deg, " + shade(covC, 0.62, barA.toFixed(2)) + ", " + shade(covC, 0.32, Math.min(1, barA + 0.04).toFixed(2)) + " 70%, rgba(12,20,30," + Math.min(1, barA + 0.04).toFixed(2) + "))" : themeBg, "#FBB040"]
      };
      const skn = SK[skin] || SK.cover;
      const lite = (h, m) => {
        const [r, g, b] = rgbOf(h);
        const f = (v) => Math.round(v + (255 - v) * m);
        return "rgb(" + f(r) + "," + f(g) + "," + f(b) + ")";
      };
      const wc1 = skin === "neon" ? "#7CF3FF" : covC && !artC ? lite(covC, 0.15) : jb.wc1, wc2 = skin === "neon" ? "#B07CFF" : skin === "wood" ? "#E0A060" : covC && !artC ? lite(covC, 0.5) : jb.wc2;
      const sea = (amp, ph2, base) => {
        let d2 = "M0 40 L0 " + (base - amp * Math.sin(ph2)).toFixed(1);
        for (let x = 0; x <= 600; x += 20) d2 += " L" + x + " " + (base - amp * Math.sin(ph2 + x / 200 * 6.2832)).toFixed(1);
        return d2 + " L600 40 Z";
      };
      const crest = (amp, ph2, base) => {
        let d2 = "M0 " + (base - amp * Math.sin(ph2)).toFixed(1);
        for (let x = 20; x <= 600; x += 20) d2 += " L" + x + " " + (base - amp * Math.sin(ph2 + x / 200 * 6.2832)).toFixed(1);
        return d2;
      };
      const preList = (Array.isArray(C2.radioPre) ? C2.radioPre : []).slice(0, 6);
      while (preList.length < 6) preList.push(null);
      const curSt = MD && MD.station || "";
      const preOn = APP ? !!(BI && MD && MD.builtin && MD.kind === "radio") : S.src === "radio";
      const durMs = MD && MD.dur || 0, posMs = MD && MD.pos || 0;
      const needP = APP ? S.src === "music" && !PM.notif : !S.perm && !S.playing;
      const voFloat = !!barXY || discOn;
      const anchorXY = discOn ? discXY : barXY, anchorW = discOn ? 88 : barW;
      Object.assign(jb, {
        skin: "sk-" + skin,
        calm: drive ? "calm" : "",
        dragC: self.__drag ? "drag" : "",
        bg: skn[0],
        ring: skn[1],
        wc1,
        wc2,
        wSilk: wave === "silk",
        wSea: wave === "sea",
        wEq: wave === "eq",
        wAur: wave === "aurora",
        wDots: wave === "dots",
        wCv: ["layers", "ripple", "radial", "rain"].indexOf(wave) >= 0 || /^j7\d$/.test(wave) || /^x\d+$/.test(wave),
        wK: wave,
        wPlay: playing ? 1 : 0,
        s1: sea(13, 0.6, 22),
        s2: sea(10, 2.4, 25),
        s1c: crest(13, 0.6, 22),
        waveH2: C2.waveH != null ? C2.waveH : 34,
        eq: Array.from({ length: 40 }, (_, q2) => {
          const h = 6 + Math.round(16 * Math.abs(Math.sin(q2 * 1.7) * Math.cos(q2 * 0.37)));
          return { x: q2 * 10 + 0.5, y: 40 - h, h, c: q2 % 2 ? wc2 : wc1, d: (q2 * 0.13 % 1.6).toFixed(2) };
        }),
        dots: Array.from({ length: 14 }, (_, q2) => ({ x: (q2 * 7.3 + 3) % 100, c: q2 % 2 ? wc2 : wc1, d: (q2 * 0.71 % 5).toFixed(2) })),
        artOn: !!art,
        artOff: !art,
        art,
        lbl: covC || "#FBB040",
        covRing: skin === "neon" ? "#7CF3FF" : "rgba(255,255,255,0.22)",
        covTap: () => needP ? self.__rv.grantPerm() : self.__rv.togglePanel(),
        covA: needP ? "Ch\u01B0a c\u1EA5p quy\u1EC1n \u0111\u1ECDc b\xE0i \u0111ang ph\xE1t \u2014 b\u1EA5m \u0111\u1EC3 c\u1EA5p" : "Danh s\xE1ch b\xE0i v\xE0 \u0111\xE0i",
        srcOn: APP && !!(MD && MD.icon && !MD.builtin && MD.pkg),
        icon: MD && MD.icon || "",
        srcTap: () => MD && MD.pkg && tcn("openApp", MD.pkg),
        srcA: "M\u1EDF " + (MD && MD.app || "app nh\u1EA1c"),
        preOn,
        subOn: !preOn,
        pre: preList.map((r, q2) => {
          const on = !!(r && r.n && r.n === curSt);
          return {
            n: String(q2 + 1),
            cls: on ? "on" : r ? "" : "empty",
            a: r ? "N\xFAt " + (q2 + 1) + ": " + r.n + " \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 l\u01B0u \u0111\xE0i \u0111ang nghe" : "N\xFAt " + (q2 + 1) + " tr\u1ED1ng \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 l\u01B0u \u0111\xE0i \u0111ang nghe",
            tap: tapNoHold("pre" + q2, () => {
              if (!r) {
                self.toast("B\u1EA5m gi\u1EEF n\xFAt " + (q2 + 1) + " \u0111\u1EC3 l\u01B0u \u0111\xE0i \u0111ang nghe");
                return;
              }
              if (APP) tcn("mus", JSON.stringify({ cmd: "radioPlay", name: r.n }));
              else self.toast("B\u1EA3n m\u1EABu: nghe " + r.n);
            }),
            down: holdDown("pre" + q2, () => {
              const n = curSt || (!APP ? "ABC Melbourne" : "");
              if (!n) {
                self.toast("\u0110ang nghe \u0111\xE0i n\xE0o th\xEC m\u1EDBi l\u01B0u \u0111\u01B0\u1EE3c");
                return;
              }
              const L = preList.slice();
              L[q2] = { n };
              self.setS("radioPre", L);
              self.toast("\u0110\xE3 l\u01B0u " + n + " v\xE0o n\xFAt " + (q2 + 1));
            }),
            up: holdUp
          };
        }),
        seekOn: !drive && !preOn,
        leftOn: drive && !preOn && durMs > 0,
        leftL: "c\xF2n " + fmtT(Math.max(0, durMs - posMs)),
        listOn: !drive,
        bS: drive ? 46 : 42,
        bP: drive ? 58 : 54,
        /* 0.9.33 (#390): ♡ Yêu Thích right on the bar — radio: the station goes to Yêu Thích · music: the song goes to Yêu Thích */
        heartOn: APP && BI && C2.mpHeart !== false && !!(MD && MD.builtin && (MD.kind === "radio" ? !!MD.station : MD.kind === "track")),
        heartL: MD && (MD.kind === "radio" ? MD.rfav : MD.fav) ? "\u2665" : "\u2661",
        heartC: MD && (MD.kind === "radio" ? MD.rfav : MD.fav) ? "#FF6B8A" : "var(--jbbtn,#FFFFFF)",
        heartTap: () => {
          if (!MD) return;
          const on = MD.kind === "radio" ? MD.rfav : MD.fav;
          if (MD.kind === "radio") tcn("mus", JSON.stringify({ cmd: "radioFav", name: MD.station }));
          else tcn("mus", JSON.stringify({ cmd: "favCur" }));
          self.toast(on ? "\u0110\xE3 b\u1ECF kh\u1ECFi Y\xEAu Th\xEDch" : "\u2665 \u0110\xE3 th\xEAm v\xE0o Y\xEAu Th\xEDch");
        },
        volTap: tapNoHold("vol", () => self.__rv.vo.tap()),
        volDown: holdDown("vol", () => self.setState({ volOpen: true, volTouch: Date.now() })),
        volUp: holdUp,
        voL: voFloat ? Math.round(Math.max(8, Math.min(mSW - 420, anchorXY.x + anchorW - 412))) + "px" : "auto",
        voR: voFloat ? "auto" : "20px",
        voT: voFloat ? Math.round(anchorXY.y > 90 ? anchorXY.y - 62 : anchorXY.y + (discOn ? 96 : barH + 8)) + "px" : "auto",
        voB: voFloat ? "auto" : "96px",
        discOn,
        dL: Math.round(discXY.x),
        dT: Math.round(discXY.y),
        discA: (playing ? "\u0110ang ph\xE1t: " : "T\u1EA1m d\u1EEBng: ") + (MD && MD.title || "nh\u1EA1c") + " \u2014 ch\u1EA1m ph\xE1t/d\u1EEBng, ch\u1EA1m 2 l\u1EA7n m\u1EDF thanh nh\u1EA1c, vu\u1ED1t \u0111\u1ED5i b\xE0i, b\u1EA5m gi\u1EEF \u0111\u1EC3 d\u1EDDi",
        discCls2: playing ? "disc-on" : "",
        slowC: drive || C2.perfGuard && window.__perfLow ? "slow" : "",
        haloC: playing ? "" : "off",
        discPaused: !playing,
        halo: covC ? shade(covC, 1, 0.85) : "rgba(251,176,64,0.75)",
        halo2: covC ? shade(covC, 1, 0.25) : "rgba(251,176,64,0.2)",
        ringDash: (durMs > 0 ? 289 * Math.min(1, posMs / durMs) : 0).toFixed(1)
      });
      const mpLook = ["sam", "old", "pillc", "card", "vinyl", "g3d", "soft3d", "chrome3d", "amp3d"].indexOf(C2.mpLook) >= 0 ? C2.mpLook : "sam";
      const skX = ["oneui3d", "lglass", "carbon", "sunset"].indexOf(C2.mpSkin) >= 0 ? C2.mpSkin : "";
      if (mpLook !== "old") {
        const nk = !samNight ? "" : samN === "blue" ? "" : samN === "edge" ? " sk-sam-n sk-sam-e" : " sk-sam-n";
        if (mpLook === "pillc") Object.assign(jb, { subOn: false, seekOn: false, leftOn: false, bS: 38, bP: 46 });
        Object.assign(jb, { skin: "sk-sam" + nk + (skX ? " skx-" + skX : "") + (/3d$/.test(mpLook) ? " mps-sam mp3-" + mpLook : " mps-" + mpLook), wc1: samNight && samN !== "blue" ? "#7FB2F2" : "#FFF4DC", wc2: samNight && samN !== "blue" ? "#BFD8F7" : "#FFFFFF", bar: samNight && samN !== "blue" ? "#7FB2F2" : "#FFF4DC", ring: "transparent", covRing: "rgba(255,255,255,0.65)" });
      }
      {
        const JH = (window.__jbLook || {}).hex;
        if (mpLook === "jb" && JH && JH.top) {
          const hx2 = (h, a) => {
            const n = parseInt(String(h).slice(1, 7), 16);
            return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
          };
          const bars = JH.bar && JH.bar.length ? JH.bar : [JH.accent || "#FBB040"];
          const jbg = "linear-gradient(180deg, " + hx2(JH.top, barA.toFixed(2)) + ", " + hx2(JH.bottom || JH.top, Math.min(1, barA + 0.04).toFixed(2)) + ")";
          Object.assign(jb, {
            skin: "sk-jb" + (JH.light ? " sk-jblight" : "") + (JH.edgeOn ? " jbedge" : ""),
            bg: jbg,
            jbBg: jbg,
            ring: JH.accent || "#FBB040",
            wc1: bars[0],
            wc2: bars[1] || JH.accent || bars[0],
            bar: bars.length > 1 ? "linear-gradient(90deg, " + bars.join(", ") + ")" : bars[0],
            btnC: JH.btn || "",
            edgeC: JH.accent || bars[0]
          });
        }
      }
      const mpLay = barXY ? { L: Math.round(barXY.x) + "px", R: "auto", T: Math.round(barXY.y) + "px", B: "auto" } : { L: mpPos ? mpPos.L : "auto", R: mpPos ? mpPos.R : "20px", T: "auto", B: (mpPos ? 16 : 10) + "px" };
      if (!self.__mpGest && typeof document !== "undefined") {
        self.__mpGest = 1;
        const eatClick = () => {
          const f = (e) => {
            e.stopPropagation();
            e.preventDefault();
          };
          document.addEventListener("click", f, true);
          setTimeout(() => document.removeEventListener("click", f, true), 450);
        };
        const sc = () => window.__stageScale || 1;
        const zonesOf = (skip) => Array.prototype.slice.call(document.querySelectorAll("[data-zone]")).map((z2) => {
          const r = z2.getBoundingClientRect(), k = sc();
          return { l: r.left / k, t: r.top / k, r: r.right / k, b: r.bottom / k };
        }).filter((z2) => z2.r - z2.l > 4 && z2.b - z2.t > 4);
        const hit = (a, z2, m) => a.x < z2.r + m && a.x + a.w > z2.l - m && a.y < z2.b + m && a.y + a.h > z2.t - m;
        const place = (x, y, w, h) => {
          const W2 = window.__stageW || 1280, H2 = window.__stageH || 720;
          if (x < 70) x = 20;
          if (W2 - (x + w) < 70) x = W2 - w - 20;
          if (y < 70) y = 16;
          if (H2 - (y + h) < 70) y = H2 - h - 16;
          x = Math.max(8, Math.min(W2 - w - 8, x));
          y = Math.max(8, Math.min(H2 - h - 8, y));
          const Z = zonesOf();
          const ok = (p) => p.x >= 8 && p.y >= 8 && p.x + w <= W2 - 8 && p.y + h <= H2 - 8 && !Z.some((z2) => hit({ x: p.x, y: p.y, w, h }, z2, 6));
          if (ok({ x, y })) return { x, y };
          const cand = [];
          Z.forEach((z2) => {
            cand.push({ x: z2.l - w - 10, y }, { x: z2.r + 10, y }, { x, y: z2.t - h - 10 }, { x, y: z2.b + 10 });
          });
          cand.push({ x: W2 - w - 20, y: H2 - h - 16 }, { x: 20, y: H2 - h - 16 }, { x: (W2 - w) / 2, y: H2 - h - 16 });
          let best = null, bd = 1e9;
          cand.forEach((p) => {
            p = { x: Math.max(8, Math.min(W2 - w - 8, p.x)), y: Math.max(8, Math.min(H2 - h - 8, p.y)) };
            if (!ok(p)) return;
            const d2 = Math.hypot(p.x - x, p.y - y);
            if (d2 < bd) {
              bd = d2;
              best = p;
            }
          });
          return best;
        };
        let G2 = null;
        document.addEventListener("pointerdown", (e) => {
          const t = e.target && e.target.closest ? e.target.closest("[data-tcbar],[data-tcdisc]") : null;
          if (!t) return;
          const kind = t.hasAttribute("data-tcdisc") ? "disc" : "bar";
          const r = t.getBoundingClientRect(), k = sc();
          G2 = { kind, el: t, x0: e.clientX, y0: e.clientY, bx: r.left / k, by: r.top / k, w: r.width / k, h: r.height / k, moved: false, drag: false, onBtn: !!(e.target.closest && e.target.closest("button") && kind === "bar"), cov: !!(e.target.closest && e.target.closest(".jbcov") && kind === "bar"), ctl: !!(e.target.closest && e.target.closest(".jbbtn,.jbpre,.jbsrc,[role=group] button")), id: e.pointerId, mouse: e.pointerType === "mouse" };
          const cap = () => {
            try {
              t.setPointerCapture(e.pointerId);
            } catch (er) {
            }
          };
          if (!G2.onBtn && !G2.ctl) cap();
          const startDrag = () => {
            cap();
            G2.drag = true;
            clearTimeout(self.__hbT);
            self.__hb = null;
            self.__drag = { kind: G2.kind, x: G2.bx, y: G2.by };
            try {
              if (navigator.vibrate) navigator.vibrate(30);
            } catch (er) {
            }
            self.setState({ dragAt: Date.now() });
          };
          G2.start = startDrag;
          if (e.target.closest && e.target.closest("[data-grip]")) {
            clearTimeout(self.__gT);
            startDrag();
            e.preventDefault();
            return;
          }
          clearTimeout(self.__gT);
          if (e.target.closest && e.target.closest("[data-ownhold]")) return;
          self.__gT = setTimeout(() => {
            if (!G2 || G2.moved) return;
            if (G2.kind === "bar" && !G2.onBtn && !G2.ctl) {
              G2.held = true;
              try {
                if (navigator.vibrate) navigator.vibrate(20);
              } catch (er) {
              }
              return;
            }
            G2.drag = true;
            clearTimeout(self.__hbT);
            self.__hb = null;
            self.__drag = { kind: G2.kind, x: G2.bx, y: G2.by };
            try {
              if (navigator.vibrate) navigator.vibrate(30);
            } catch (er) {
            }
            self.setState({ dragAt: Date.now() });
          }, 500);
        }, true);
        document.addEventListener("pointermove", (e) => {
          if (!G2 || e.pointerId !== G2.id) return;
          const k = sc(), dx2 = (e.clientX - G2.x0) / k, dy = (e.clientY - G2.y0) / k;
          if (G2.drag) {
            const W2 = window.__stageW || 1280, H2 = window.__stageH || 720;
            const x = Math.max(0, Math.min(W2 - G2.w, G2.bx + dx2)), y = Math.max(0, Math.min(H2 - G2.h, G2.by + dy));
            self.__drag = { kind: G2.kind, x, y };
            const el = document.getElementById(G2.kind === "disc" ? "tcdisc" : "tcbar");
            if (el) {
              el.style.left = x + "px";
              el.style.top = y + "px";
              el.style.right = "auto";
              el.style.bottom = "auto";
            }
            e.preventDefault();
            return;
          }
          if (G2.held && !G2.drag && Math.hypot(dx2, dy) > 12) {
            G2.start();
            return;
          }
          if (!G2.moved && Math.hypot(dx2, dy) > 12) {
            if (G2.mouse && !G2.ctl) {
              clearTimeout(self.__gT);
              G2.start();
              G2.bx += 0;
              return;
            }
            G2.moved = true;
            clearTimeout(self.__gT);
            clearTimeout(self.__hbT);
            self.__hb = null;
          }
        }, { capture: true, passive: false });
        const end = (e, cancel) => {
          if (!G2 || e && e.pointerId !== G2.id) return;
          const g = G2;
          G2 = null;
          clearTimeout(self.__gT);
          const k = sc();
          const fkk = self.state.live && self.state.live.dex || !APP ? "d" : "p";
          if (g.drag) {
            eatClick();
            const d2 = self.__drag || { x: g.bx, y: g.by };
            self.__drag = null;
            const p = place(d2.x, d2.y, g.w, g.h);
            const key = g.kind === "disc" ? "discXY" : "mpXY", cur = Object.assign({}, self.state.set[key] || {});
            if (p) {
              cur[fkk] = { x: Math.round(p.x), y: Math.round(p.y) };
              self.setS(key, cur);
            } else {
              self.setState({ dragAt: Date.now() });
              self.toast("Ch\u1ED7 \u0111\xF3 b\u1ECB che \u2014 th\u1EA3 ch\u1ED7 kh\xE1c nha");
            }
            return;
          }
          if (cancel || !e) return;
          const dx2 = (e.clientX - g.x0) / k, dy = (e.clientY - g.y0) / k, R = self.__rv;
          if (g.moved) {
            eatClick();
            if (Math.abs(dx2) > 50 && Math.abs(dx2) > Math.abs(dy) * 1.3) {
              if (dx2 < 0) R.nextF();
              else R.prevF();
              self.toast(dx2 < 0 ? "B\xE0i k\u1EBF \u23ED" : "\u23EE B\xE0i tr\u01B0\u1EDBc");
            } else if (g.kind === "bar" && dy < -45 && Math.abs(dy) > Math.abs(dx2)) {
              if (!self.state.mpOpen) R.togglePanel();
            }
            return;
          }
          const now = Date.now();
          if (g.kind === "bar" && g.cov) {
            eatClick();
            if (now - (self.__covTapAt || 0) < 350) {
              clearTimeout(self.__covT);
              self.__covTapAt = 0;
              self.setS("mpDisc", true);
              self.setState({ mpNavBar: false });
              return;
            }
            self.__covTapAt = now;
            clearTimeout(self.__covT);
            self.__covT = setTimeout(() => {
              self.__covTapAt = 0;
              const R2 = self.__rv, P = R2 && R2.jb && R2.jb.covTap;
              if (P) P();
              else if (R2 && R2.togglePanel) R2.togglePanel();
            }, 330);
            return;
          }
          if (g.kind === "bar") {
            if (g.onBtn) return;
            if (g.held) {
              eatClick();
              const L = MP_LOOKS, i = Math.max(0, L.findIndex((x) => x[0] === (self.state.set.mpLook || "sam"))), n = L[(i + 1) % L.length];
              self.setS("mpLook", n[0]);
              self.toast("Giao di\u1EC7n thanh: " + n[1]);
              return;
            }
            if (now - (self.__barTapAt || 0) < 350) {
              self.__barTapAt = 0;
              eatClick();
              const W2 = MP_WAVES, i = W2.findIndex((x) => x[0] === (self.state.set.mpWave || "silk")), n = W2[(i + 1) % W2.length];
              self.setS("mpWave", n[0]);
              self.toast("S\xF3ng nh\u1EA1c: " + n[1]);
            } else self.__barTapAt = now;
            return;
          }
          eatClick();
          if (now - (self.__discTapAt || 0) < 320) {
            clearTimeout(self.__discT);
            self.__discTapAt = 0;
            self.setS("mpDisc", false);
            self.setState({ mpNavBar: true });
            return;
          }
          self.__discTapAt = now;
          clearTimeout(self.__discT);
          self.__discT = setTimeout(() => {
            self.__discTapAt = 0;
            R.togglePlay();
          }, 330);
        };
        document.addEventListener("pointerup", (e) => end(e, false), true);
        document.addEventListener("pointercancel", (e) => {
          if (G2 && G2.drag) end(e, false);
          else end(e, true);
        }, true);
        ["dragstart", "contextmenu", "selectstart"].forEach((ev) => document.addEventListener(ev, (e) => {
          if (e.target && e.target.closest && e.target.closest("[data-tcbar],[data-tcdisc]")) e.preventDefault();
        }, true));
      }
      const mapLight = (() => {
        const ms = C2.mapStyle || "auto";
        return ms === "light" || ms === "topo" || ms === "auto" && !night0;
      })();
      if (typeof window !== "undefined") window.__mapLight = mapLight;
      const bxK = ["white", "grey", "blue", "daynight", "map"].indexOf(C2.boxBg) >= 0 ? C2.boxBg : "daynight";
      if (typeof window !== "undefined" && self.__usc !== (C2.uiScale || 0)) {
        self.__usc = C2.uiScale || 0;
        setTimeout(() => window.tcFit && window.tcFit(), 0);
      }
      if (S.scr === "theme") setTimeout(() => self.setState({ scr: "home" }), 0);
      const dkMode = C2.dkMode || "auto", dkF = dkMode === "grey" ? true : dkMode === "light" ? false : typeof window !== "undefined" && !!window.__darkForced;
      if (typeof window !== "undefined") {
        window.__dkF = dkF;
        if (window.tcProbeSoon && dkMode === "auto" && !dkF && !samNight && (S.scr === "settings" || S.exitOpen || S.rtMore || S.dlg || S.goOpen)) window.tcProbeSoon(S.scr);
      }
      const bxLight = !dkF && (bxK === "white" || bxK === "blue" || bxK === "daynight" && !samNight || bxK === "map" && mapLight);
      const sbR = C2.setBg === "auto26" ? samNight ? "dark" : "sam" : C2.setBg === "black" ? "navy" : C2.setBg || "sam", sbK0 = dkF && (sbR === "sam" || sbR === "light" || sbR === "follow") ? "dark" : sbR, sbSam = sbK0 === "sam", sbK = sbK0 === "follow" ? bxLight ? "light" : "dark" : sbSam ? "light" : sbK0;
      if (typeof document !== "undefined") {
        const bo = Number(C2.boxOp), v2 = String((isFinite(bo) ? Math.max(40, Math.min(100, bo)) : 94) / 100);
        if (document.body.style.getPropertyValue("--bxop") !== v2) {
          document.body.style.setProperty("--bxop", v2);
          document.body.style.setProperty("--bxW", "rgba(255,255,255," + v2 + ")");
          document.body.style.setProperty("--bxB", "rgba(221,236,255," + v2 + ")");
        }
        {
          const g2 = (samNight ? "rgba(34,56,80," : "rgba(52,86,120,") + v2 + ")";
          if (document.body.style.getPropertyValue("--bxG") !== g2) document.body.style.setProperty("--bxG", g2);
          document.documentElement.classList.toggle("tcn", !!samNight);
        }
        if (document.body.style.getPropertyValue("--gow") !== goW + "px") document.body.style.setProperty("--gow", goW + "px");
        const sk2 = topCkW + 12 + topRdW - 44 - 36 + "px";
        if (document.body.style.getPropertyValue("--stkW") !== sk2) document.body.style.setProperty("--stkW", sk2);
        const spk = String(Math.max(0.7, Math.min(1.3, (C2.spSizeP != null ? +C2.spSizeP : { S: 75, M: 100, L: 125 }[C2.spSize] || 100) / 100)));
        if (document.body.style.getPropertyValue("--spk") !== spk) document.body.style.setProperty("--spk", spk);
      }
      if (typeof document !== "undefined") {
        const so = Number(C2.setOp), v = String((isFinite(so) && so ? Math.max(60, Math.min(98, so)) : 88) / 100);
        if (document.body.style.getPropertyValue("--sbop") !== v) document.body.style.setProperty("--sbop", v);
      }
      {
        const fxK = fxKey;
        const lite2 = fxLite;
        const ssn = C2.seasonOn !== true ? "" : (() => {
          const d0 = /* @__PURE__ */ new Date();
          if (d0.getMonth() === 11 && d0.getDate() <= 26) return "xmas";
          try {
            const L = solar2lunar(d0.getDate(), d0.getMonth() + 1, d0.getFullYear());
            if (L[1] === 12 && L[0] >= 23 || L[1] === 1 && L[0] <= 10) return "tet";
          } catch (e) {
          }
          return "";
        })();
        const TD = ["glow", "ring", "spark", "vinyl", "theme", "saber", "saber2", "rainbow", "shoot", "plasma", "comet", "stage"], tdk = C2.tdot === "rnd" ? TD[((/* @__PURE__ */ new Date()).getDate() + (self.__tdR || 0)) % TD.length] : TD.indexOf(C2.tdot) >= 0 ? C2.tdot : C2.tdot === "off" ? "off" : "glow";
        const cls = "tbs-" + (C2.tabStyle || "b") + (C2.tabFold !== false ? " tabfold" : "") + (C2.topFx === "3d" ? " tcwx3d tc36wx" : "") + " bc-" + (C2.barCol || "blue") + " tb38-" + (["card", "strip", "chrome", "two"].indexOf(C2.topBox) >= 0 ? C2.topBox : "pill") + " tdot-" + tdk + (ssn ? " ssn-" + ssn : "") + " cv3-" + (C2.mpCov3 || "flat") + " pfx-" + (C2.pageFx || "flip") + " nvk-" + (["def", "chrome", "glass", "green", "smoke"].indexOf(C2.nvPanel) >= 0 ? C2.nvPanel : "def") + " " + (fxK === "off" || lite2 ? "" : "fx-" + fxK + (FX_GLASS.indexOf(fxK) >= 0 ? " fx-glass" : "")) + (lite2 ? " fx-lite" : "") + (moving ? " fx-moving" : "") + (moving && C2.tabShrink !== false || C2.tabsMini ? " tabs-mini" : "") + (C2.tabsV ? " tabs-v" : "") + " ics-" + icSet + (bxLight ? " bx-light" : " bx-grey") + (bxK === "blue" && !dkF ? " bx-blue" : "") + (dkF ? " dk-forced" : "") + (samNight ? " sam-night" : "") + (layA ? " lay-a" : "") + (goTop ? " go-top" : "") + (rdst === "stuck" ? " rd-stuck" : "") + " sps-" + (C2.spAuto ? "neon" : STY[C2.spStyle] ? C2.spStyle : "neon") + " spk-" + (C2.spPanel || "sam") + " ico-" + (C2.icoSet || "gd") + (() => {
          const TL = ["flat", "oneui3d", "glass3d", "puffy", "metal", "frame", "glow"], a = TL.indexOf(C2.topLook) >= 0 ? C2.topLook : "flat", one = (k) => C2.topLookSep && TL.indexOf(C2[k]) >= 0 ? C2[k] : a;
          return " tl-ck-" + one("topLookCk") + " tl-rd-" + one("topLookRd") + " tl-go-" + one("topLookGo");
        })() + (sbSam ? " sb-sam" : "") + (sbK === "dark" ? " sb-dark" : sbK === "light" ? " sb-light" : sbK === "navy" ? " sb-navy" : "") + " tod-" + (typeof tod !== "undefined" ? tod : "day") + (fxLite || moving ? "" : " wxg-" + (window.__wxState ? window.__wxState.kind === "drizzle" || window.__wxState.kind === "storm" ? "rain" : window.__wxState.kind : "clear")) + (APP && LV.obd && (LV.obd.coolant != null || LV.obd.volt != null) ? " obd-on" : "");
        if (typeof document !== "undefined" && self.__fxCls !== cls) {
          self.__fxCls = cls;
          const b = document.body;
          (b.className || "").split(" ").filter((c) => /^(fx-|tabs-|ics-|obd-|tod-|wxg-|bx-|sb-|sam-|rd-|lay-|go-|dk-|tl-|sps-|spk-|ico-|mpk-|mps-|mpw-|tbs-|bc-|tdot-|ssn-|cv3-|pfx-|nvk-|tabfold|tcwx3d)/.test(c)).forEach((c) => b.classList.remove(c));
          cls.split(" ").filter(Boolean).forEach((c) => b.classList.add(c));
        }
      }
      if (APP || S.scr === "home") {
        if ((C2.layPreset || "samsung") === "auto" && window.tcLayPreset && S.scr === "home") {
          const mk = window.NAV && window.NAV.st && window.NAV.st.active ? C2.layNav || "nav" : drive ? C2.layDrive || "wide" : C2.layPark || "music";
          if (self.__layAuto !== mk) {
            self.__layAuto = mk;
            setTimeout(() => window.tcLayPreset(mk, true), 50);
          }
        } else self.__layAuto = null;
      }
      if (typeof requestAnimationFrame !== "undefined" && !self.__layQ) {
        self.__layQ = 1;
        requestAnimationFrame(() => {
          self.__layQ = 0;
          if (window.tcArrangeApply) window.tcArrangeApply();
        });
      }
      if (typeof document !== "undefined" && window.TCMoon && window.TCMoon.sunPos && (!self.__shAt || Date.now() - self.__shAt > 3e5)) {
        self.__shAt = Date.now();
        const ll = LV.lat != null ? [LV.lat, LV.lon] : [-37.74, 144.73], sp2 = window.TCMoon.sunPos(Date.now(), ll[0], ll[1]), src = sp2.alt > -4 ? sp2 : window.TCMoon.pos(Date.now(), ll[0], ll[1]);
        const s2 = (src.az + 180) % 360 - 180, len = Math.max(3, Math.min(14, 14 - Math.max(0, src.alt) / 7)), sx = Math.max(-1, Math.min(1, -s2 / 90)) * len, sy = 4 + len * 0.6;
        const bs = document.body.style;
        bs.setProperty("--shx", sx.toFixed(1) + "px");
        bs.setProperty("--shy", sy.toFixed(1) + "px");
      }
      const RV = self.__rv = {
        crashOn: !!S.crash,
        crashClose: () => self.setState({ crash: "" }),
        crashSend: () => {
          const v = window.TC_VERSION || "0.9.x-beta";
          tcn("mail", JSON.stringify({ subject: "G\xF3p \xDD Tom's Car " + v, body: "App v\u1EEBa b\u1ECB t\u1EAFt b\u1EA5t ng\u1EDD.\n\n" + S.crash }));
          self.setState({ crash: "" });
        },
        cal,
        fc,
        dev,
        nm,
        qr,
        spp,
        ckp,
        rdp,
        sam,
        rootW: nar || APP ? "100%" : "1280px",
        rootH: nar || APP ? "100%" : "720px",
        verL: window.TC_VERSION || "0.9.x-beta",
        ph,
        rootBg: APP ? "transparent" : "#03111C",
        opaqueBg: APP && (nar || !shell),
        nv,
        tabs,
        hj,
        rtp,
        lf,
        mb,
        pe,
        wsShow: shell && S.scr === "home" && !S.qc && !wsHid,
        wsGuide: !C2.wsGuideOff,
        wsLater: () => self.setS("wsGuideOff", true),
        wsHide: () => self.setState({ wsOpen: false }),
        upCardOn: drive && !navAct,
        upR: (C2.spPanel || "a") !== "off" && !nar && (S.scr === "home" || S.scr === "rt") ? 178 : 20,
        rtDlgOn: shell,
        kbLk,
        clock,
        scrBtns,
        zones,
        sb,
        mp,
        va,
        clk,
        idl,
        openTheme,
        street,
        devList,
        wxi,
        wxc,
        wxT,
        wxL1,
        wxL2,
        engT,
        voltT,
        obdHint,
        obdHintOn: !!obdHint,
        upL,
        upMain,
        cp,
        searchNote,
        searchRetry,
        doRetry,
        searchQ: S.searchQ || "",
        setSearchQ: (e) => self.setState({ searchQ: e.target.value }),
        doSearchQ: () => {
          const q2 = (S.searchQ || "").trim();
          if (!q2) return;
          self.setState({ cat: "q:" + q2 });
          if (APP && window.tcFindPlaces) window.tcFindPlaces("q:" + q2);
        },
        fuelNote,
        unreadN: APP ? (S.msgs || []).reduce((a, m) => a + (m[5] || 0), 0) + (LV.missed || 0) : 3,
        wsTitle: S.wsEdit != null ? "S\u1EEDa Workspace" : "T\u1EA1o Workspace",
        wsAny: S.wsList.length > 0,
        wsEmpty: !S.wsList.length,
        wsCards,
        wsName: S.wsName,
        setWsName: (e) => self.setState({ wsName: e.target.value }),
        saveWs,
        exitHard: () => {
          self.setState({ exitOpen: false });
          tcn("exit", "hard");
        },
        exitRetro: fxRetro,
        exitFlat: !fxRetro,
        exitStop: (e) => {
          if (e && e.stopPropagation) e.stopPropagation();
        },
        // 0.9.19 (#206): Retro — slide the red knob all the way right to quit for good
        exitDrag: (e) => {
          const kn = e.currentTarget, tr = kn.parentNode;
          if (!tr) return;
          if (e.preventDefault) e.preventDefault();
          if (e.stopPropagation) e.stopPropagation();
          const k0 = window.__stageScale || 1;
          const max = tr.clientWidth - kn.clientWidth - 8, x0 = e.clientX;
          let dx2 = 0;
          kn.style.transition = "none";
          const lb = tr.querySelector(".rxlbl");
          const mv = (ev) => {
            dx2 = Math.max(0, Math.min(max, (ev.clientX - x0) / k0));
            kn.style.transform = "translateX(" + dx2 + "px)";
            if (lb) lb.style.opacity = String(1 - dx2 / max);
          };
          const up = () => {
            window.removeEventListener("pointermove", mv);
            window.removeEventListener("pointerup", up);
            window.removeEventListener("pointercancel", up);
            kn.style.transition = "transform .25s";
            if (dx2 >= max - 4) {
              self.__rv.exitHard();
            } else {
              kn.style.transform = "translateX(0)";
              if (lb) lb.style.opacity = "1";
            }
          };
          window.addEventListener("pointermove", mv);
          window.addEventListener("pointerup", up);
          window.addEventListener("pointercancel", up);
        },
        exitBg: () => {
          self.setState({ exitOpen: false });
          tcn("exit", "bg");
        },
        // 0.9.25 (#300): one tap hides Tom's Car (moves to the background) — music, voice guidance and GPS keep running
        hideApp: () => {
          if (APP) tcn("exit", "bg");
          else self.toast("B\u1EA3n m\u1EABu: tr\xEAn m\xE1y th\u1EADt app s\u1EBD thu xu\u1ED1ng, v\u1EABn ch\u1EA1y n\u1EC1n");
        },
        addQ: S.addQ,
        setAddQ: (e) => {
          const v = e.target.value;
          self.setState({ addQ: v, addLink: "" });
          addSearch(v);
        },
        addResOn: (S.addRes || []).length > 0,
        addRetryOn: !!S.addRetry,
        addRes: (S.addRes || []).slice(0, 6).map((p) => {
          const pg = NV && NV.pict ? NV.pict(p.kind || "", p.house) : null;
          const lg = p.logo || "";
          return { name: p.name, sub: p.sub || p.addr || "", km: p.km != null ? (p.km < 10 ? String(Math.round(p.km * 10) / 10).replace(".", ",") : Math.round(p.km)) + " km" : "", img: lg || (pg ? pg.url : ""), icBg: lg ? "#FFFFFF" : pg ? pg.bg : "#1F5FAE", pick: () => addPick(p) };
        }),
        addLink: S.addLink,
        setAddLink: (e) => self.setState({ addLink: e.target.value }),
        addHere,
        addFind,
        addMsg: S.addMsg,
        // 0.9.19 (#199): assistant loudness popup (🗣 next to the arrival time)
        av: (() => {
          const now = Date.now(), p = Math.max(5, Math.min(100, C2.asVol == null ? 100 : +C2.asVol));
          const on = !!self.__avDrag || S.avOpen && now - (S.avTouch || 0) < 4e3;
          if (on) {
            clearTimeout(self.__avT);
            self.__avT = setTimeout(() => self.setState({ avTick: Date.now() }), 4100);
          }
          let sayT = 0;
          const setP = (v) => {
            v = Math.max(5, Math.min(100, Math.round(v / 5) * 5));
            self.setS("asVol", v);
            self.setState({ avOpen: true, avTouch: Date.now() });
            clearTimeout(self.__avSay);
            self.__avSay = setTimeout(() => {
              if (APP) tcn("say", C2.lang === "en" ? "Assistant volume" : "\xC2m l\u01B0\u1EE3ng tr\u1EE3 l\xFD");
            }, 450);
          };
          return {
            on,
            onA: on ? "true" : "false",
            p,
            pL: p + "%",
            x: Math.max(20, (window.__stageW || 1280) - 714),
            tap: () => self.setState({ avOpen: !on, avTouch: Date.now(), volOpen: false }),
            touch: () => self.setState({ avTouch: Date.now(), avOpen: true }),
            up: () => setP(p + 10),
            down: () => setP(p - 10),
            drag: (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              if (!r.width) return;
              if (e.preventDefault) e.preventDefault();
              if (e.stopPropagation) e.stopPropagation();
              const val = (x) => Math.max(5, Math.round(Math.max(0, Math.min(1, (x - r.left) / r.width)) * 20) * 5);
              self.__avDrag = true;
              setP(val(e.clientX));
              const mv = (ev) => {
                const v = val(ev.clientX);
                if (v !== self.state.set.asVol) setP(v);
              };
              const up = () => {
                self.__avDrag = false;
                window.removeEventListener("pointermove", mv);
                window.removeEventListener("pointerup", up);
                window.removeEventListener("pointercancel", up);
                self.setState({ avTouch: Date.now() });
              };
              window.addEventListener("pointermove", mv);
              window.addEventListener("pointerup", up);
              window.addEventListener("pointercancel", up);
            }
          };
        })(),
        vo: (() => {
          const now = Date.now(), nat = typeof LV.vol === "number" ? LV.vol : S.volDemo != null ? S.volDemo : 60;
          const p0 = S.volSet != null && now - (S.volSetAt || 0) < 1500 ? S.volSet : nat;
          const bK = boostKey(), bv = boostEff();
          const p = p0 >= 100 ? 100 + (bv - 100) : p0;
          const extAt = LV.volAt || 0;
          const on = !!self.__volDrag || S.volOpen && now - (S.volTouch || 0) < 4e3 || extAt > (S.volSeenAt || 0) && now - extAt < 4e3 && !S.idleOn;
          const icon = p <= 0 ? "\u{1F507}" : p < 50 ? "\u{1F508}" : "\u{1F50A}";
          const setP0 = (v) => {
            v = Math.max(0, Math.min(100, Math.round(v)));
            if (APP) tcn("media", "vol:" + v);
            self.setState({ volSet: v, volSetAt: Date.now(), volDemo: APP ? S.volDemo : v, volOpen: true, volTouch: Date.now() });
          };
          const setBoost = (v) => {
            const per = Object.assign({}, C2.boostPer || {});
            if (v === (C2.boostMus || 100)) delete per[bK];
            else per[bK] = v;
            self.setS("boostPer", per);
          };
          const setP = (v) => {
            v = Math.max(0, Math.min(200, Math.round(v)));
            if (v <= 100) {
              setP0(v);
              if (bv !== 100) setBoost(100);
            } else {
              if (p0 < 100) setP0(100);
              setBoost(v);
              self.setState({ volOpen: true, volTouch: Date.now() });
            }
          };
          return {
            on,
            onA: on ? "true" : "false",
            p,
            pL: p + "%",
            icon,
            x: 640,
            aria: "\xC2m l\u01B0\u1EE3ng nh\u1EA1c " + p + "%",
            pw: (p / 2).toFixed(1),
            bw: (Math.max(0, p - 100) / 2).toFixed(1),
            boosted: p > 100,
            reset: () => {
              setBoost(100);
              self.toast("\xC2m l\u01B0\u1EE3ng v\u1EC1 m\u1EB7c \u0111\u1ECBnh (kh\xF4ng t\u0103ng \xE2m)");
            },
            muteA: p <= 0 ? "B\u1EADt ti\u1EBFng" : "T\u1EAFt ti\u1EBFng",
            tap: () => self.setState({ volOpen: !on, volTouch: Date.now(), volSeenAt: on ? Date.now() : S.volSeenAt || 0, srcMenu: false }),
            touch: () => self.setState({ volTouch: Date.now(), volOpen: true }),
            up: () => setP(p + 10),
            down: () => setP(p - 10),
            mute: () => {
              if (APP) {
                tcn("media", "mute");
                self.setState({ volTouch: Date.now(), volOpen: true, volSet: null });
              } else setP(p > 0 ? 0 : S.volMuteFrom || 40);
              if (!APP && p > 0) self.setState({ volMuteFrom: p });
            },
            // 0.9.12 (#104): the finger is followed on the whole window until it lifts, so a redraw of the bar cannot drop it
            drag: (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              if (!r.width) return;
              if (e.preventDefault) e.preventDefault();
              if (e.stopPropagation) e.stopPropagation();
              const val = (x) => Math.round(Math.max(0, Math.min(1, (x - r.left) / r.width)) * 40) * 5;
              self.__volDrag = true;
              self.__volLast = val(e.clientX);
              setP(self.__volLast);
              const mv = (ev) => {
                const v = val(ev.clientX);
                if (v !== self.__volLast) {
                  self.__volLast = v;
                  setP(v);
                }
              };
              const up = () => {
                window.removeEventListener("pointermove", mv);
                window.removeEventListener("pointerup", up);
                window.removeEventListener("pointercancel", up);
                self.__volDrag = false;
                self.setState({ volTouch: Date.now(), volOpen: true });
              };
              window.addEventListener("pointermove", mv);
              window.addEventListener("pointerup", up);
              window.addEventListener("pointercancel", up);
            }
          };
        })(),
        srcL: S.src === "music" ? "NH\u1EA0C" : S.src === "radio" ? "RADIO" : "PODCAST",
        cycleSrc: () => {
          const n = { music: "radio", radio: "podcast", podcast: "music" }[S.src];
          self.setState({ src: n, mpTab: TABS[n][0][0], nowT: "", nowS: "" });
        },
        togglePanel: () => self.setState({ mpOpen: !mpOpen, panelAt: Date.now() }),
        panelExp: mpOpen ? "true" : "false",
        startListen: () => {
          self.setState({ va: true, vaHeard: "", vaHint: "", vaRetry: 0 });
          tcn("voice", "start");
        },
        micOff: APP && PM.mic === false,
        micCls: APP && PM.mic === false ? "" : S.va ? "mic-listen" : S.now - (S.replyAt || 0) < 3e3 ? "mic-reply" : C2.hotOn === false ? "" : drive ? "mic-idle mic-calm" : "mic-idle",
        // 0.9.13 (#122): ear button — turn listening for "Hey Tom" off/on right from Màn Hình Chính (the mic button still works)
        earOn: C2.hotOn === false ? "false" : "true",
        earC: C2.hotOn === false ? "#8A9AA6" : "#5FD4F0",
        earSlash: C2.hotOn === false ? 1 : 0,
        earL: C2.hotOn === false ? "T\u1EAET" : "HEY TOM",
        earA: C2.hotOn === false ? "B\u1EADt nghe Hey Tom" : "T\u1EAFt nghe Hey Tom",
        earTap: () => {
          const on = C2.hotOn === false;
          self.setS("hotOn", on);
          self.toast(on ? '\u0110\xE3 b\u1EADt nghe "Hey Tom"' : '\u0110\xE3 t\u1EAFt nghe "Hey Tom" \u2014 b\u1EA5m n\xFAt mic \u0111\u1EC3 g\u1ECDi tr\u1EE3 l\xFD');
        },
        gearTap: tapNoHold("gear", () => self.__rv.goSettings()),
        gearDown: holdDown("gear", () => {
          if (window.tcArrange) window.tcArrange();
        }),
        gearUp: holdUp,
        micTap: tapNoHold("mic", () => self.__rv.startListen()),
        micDown: holdDown("mic", () => self.__rv.earTap()),
        micUp: holdUp,
        earDot: C2.hotOn === false ? "#6B7A84" : "#3CD07A",
        obdOn: !APP || !!(OB && (OB.coolant != null || OB.volt != null)),
        micBg: APP && PM.mic === false ? "#5E6B73" : "#FBB040",
        micW: APP && PM.mic === false ? "#5E6B73" : S.va ? "#FBB040" : "#5FD4F0",
        micA: APP && PM.mic === false ? "ch\u01B0a c\u1EA5p quy\u1EC1n micro" : S.va ? "\u0111ang nghe" : "s\u1EB5n s\xE0ng",
        hzv: (() => {
          const h = window.NAV && window.NAV.hzView ? window.NAV.hzView() : {};
          const b = h.banner, o = h.offer, ok = shell && mapShow;
          const BG = { emergency: "rgba(150,18,24,0.97)", watch: "rgba(170,84,0,0.97)", advice: "rgba(20,56,82,0.97)", yellow: "rgba(176,128,0,0.97)" };
          const IC2 = { crash: "\u{1F4A5}", works: "\u{1F6A7}", closed: "\u26D4", broke: "\u{1F697}", flood: "\u{1F30A}", hazard: "\u26A0\uFE0F", event: "\u{1F3AA}", jam: "\u{1F422}", fire: "\u{1F525}", storm: "\u26C8", other: "\u2757", cam: "\u{1F4F7}", red: "\u{1F6A6}", roo: "\u{1F998}", rest: "\u2615", wind: "\u{1F4A8}", rain: "\u{1F327}", heat: "\u{1F525}", border: "\u{1F5FA}", low: "\u{1F6A7}", tun: "\u{1F687}", curve: "\u21AA\uFE0F", glare: "\u{1F60E}", dirt: "\u{1F7EB}" };
          return {
            bannerOn: ok && !!b,
            text: b ? b.text : "",
            sub: b ? b.sub : "",
            ic: b ? IC2[b.kind] || "\u26A0\uFE0F" : "",
            bg: b ? BG[b.lvl] || BG.advice : "",
            top: 92,
            left: Math.round(((window.__stageW || 1280) - 130) / 2),
            w: Math.max(300, Math.min(440, (window.__stageW || 1280) - 890)),
            x: () => window.NAV && window.NAV.hzBannerX(),
            offerOn: ok && !!o,
            offerL: o ? o.text : "",
            offerTop: b ? 162 : 92,
            yes: () => window.NAV && window.NAV.hzAccept(),
            no: () => window.NAV && window.NAV.hzDismiss()
          };
        })(),
        pvx: { peek: !!S.peek, nav: !!(S.pv && S.pv.k === "navBanner"), navL: { auto: "G\u1ECCN, T\u1EF0 TO KHI G\u1EA6N CH\u1ED6 QU\u1EB8O", big: "LU\xD4N L\u1EDAN", hide: "\u1EA8N, CH\u1EC8 \u0110\u1ECCC GI\u1ECCNG" }[C2.navBanner || "auto"], navBig: (C2.navBanner || "auto") !== "hide", navMini: (C2.navBanner || "auto") === "auto", navHide: C2.navBanner === "hide" },
        rn,
        ml,
        layA,
        hdrBtns: !layA,
        hdrR: goTop ? 20 + goW + 12 : 20,
        hdrGap: layA ? 12 : 10,
        mpPvOn: !nar && S.scr === "settings" && S.grp === "nhac" && !(S.setQ && S.setQ.trim()),
        /* 0.9.30 (#340) */
        pvOn: !nar && S.scr === "settings" && PVG[S.grp] != null && !(S.setQ && S.setQ.trim()),
        pvMode: PVG[S.grp] || "home",
        pvW: 520,
        pvH: Math.round(520 * (typeof window !== "undefined" ? window.innerHeight / Math.max(1, window.innerWidth) : 0.5625)),
        pvHint: { idle: "\u0110\u1ED5i ki\u1EC3u \u0111\u1ED3ng h\u1ED3, ch\u1EEF, 3D, n\u1EC1n l\xE0 th\u1EA5y li\u1EC1n", speed: "B\u1EA3ng t\u1ED1c \u0111\u1ED9 khi \u0111ang ch\u1EA1y 58 km/g, b\u1EA3ng 60", home: S.grp === "map" ? "\u0110\u1ED5i ki\u1EC3u b\u1EA3n \u0111\u1ED3, \u0111\u1ED9 s\xE1ng, 3D l\xE0 th\u1EA5y li\u1EC1n" : 'B\u1ED1 c\u1EE5c, icon, n\u1EC1n c\xE1c \xF4, thanh "\u0110ang ch\u1EA1y tr\xEAn", hi\u1EC7u \u1EE9ng m\u1EDF app \u2014 \u0111\u1ED5i l\xE0 th\u1EA5y li\u1EC1n' }[PVG[S.grp] || "home"],
        isHome: shell,
        isSettings: !nar && S.scr === "settings",
        isTheme: !nar && S.scr === "theme",
        th,
        isRt: false,
        tp,
        od,
        dk,
        spdDisp: "none",
        mpL: mpLay.L,
        mpR: mpLay.R,
        mpT: mpLay.T,
        mpB: mpLay.B,
        mpW: barW,
        mpH: barH,
        mpCls: mpPos && ["theme", "glass"].indexOf(C2.mpSkin || "cover") >= 0 ? "gl" : "",
        mpBarOn: !discOn,
        srcMenuOn: !!S.srcMenu,
        srcMenuOnA: S.srcMenu ? "true" : "false",
        srcCurL: (() => {
          const pk = MD && MD.builtin && MD.kind ? { radio: "radio", podcast: "podcast", track: "music" }[MD.kind] || S.src : playing && window.__tcPlaySrc ? window.__tcPlaySrc : APP && LV.radio && LV.radio.playing ? "radio" : S.src;
          return { music: "Nh\u1EA1c", radio: "Radio", podcast: "Podcast" }[pk] || "Nh\u1EA1c";
        })(),
        srcMenuX: 760,
        srcMenuTap: () => self.setState({ srcMenu: !S.srcMenu }),
        srcMenu: [["music", "Nh\u1EA1c"], ["radio", "Radio"], ["podcast", "Podcast"]].map(([k, l]) => {
          const pk = MD && MD.builtin && MD.kind ? { radio: "radio", podcast: "podcast", track: "music" }[MD.kind] || S.src : playing && window.__tcPlaySrc ? window.__tcPlaySrc : APP && LV.radio && LV.radio.playing ? "radio" : S.src, on = pk === k;
          return { label: l, on: on ? "true" : "false", bg: on ? "#FBB040" : "#0D2C40", fg: on ? "#2A1A00" : "#E8F1F5", fw: on ? 700 : 400, tc: on ? "#FFD08A" : "#8FC3D3", ul: on ? "underline" : "none", pick: () => (APP && k === "podcast" && !BI && 0, self.setState({ src: k, srcMenu: false, mpOpen: true, mpQ: "", musDrill: null, musPod: null, mpTab: BI ? k === "radio" ? auSt === "SA" ? "adl" : "mel" : biTabs[k][0][0] : k === "radio" ? "near" : k === "music" ? "lists" : self.state.mpTab, panelAt: Date.now() })) };
        }),
        townOn: !!(S.townSign && S.now - S.townSign.at < 6e3 && S.scr === "home"),
        townL: S.townSign ? S.townSign.name : "",
        isSplit: !nar && S.scr === "split",
        isSearch: !nar && S.scr === "search",
        isDex: !nar && S.scr === "dex",
        isContacts: !nar && S.scr === "contacts",
        isCompact: nar,
        appTop: APP ? 0 : 40,
        appW: nar || APP ? "100%" : "1280px",
        appH: nar || APP ? "100%" : "680px",
        appBg: APP ? "transparent" : "linear-gradient(180deg,#0D2C40 0%,#103550 55%,#14405E 100%)",
        touch: () => {
          if (!S.dragging && !S.panning) self.setState({ last: Date.now() });
        },
        drive,
        drivePressed: drive ? "true" : "false",
        driveBg: drive ? "#7BD88F" : "#0D2C40",
        driveFg: drive ? "#03111C" : "#CFF6FF",
        driveLabel: drive ? "\u0110ang Ch\u1EA1y" : "\u0110\u1EADu Xe",
        toggleDrive: () => self.setState({ drive: !S.drive, statsOpen: false }),
        spdVal: S.speed,
        parkedNow: !drive,
        setSpeed: (e) => self.setState({ speed: Number(e.target.value) }),
        spdHint: drive ? S.speed + " km/g" : 'b\u1EA5m "\u0110\u1EADu Xe" tr\xEAn thanh b\u1EA3n m\u1EABu \u0111\u1EC3 ch\u1EA1y',
        toggleGps: () => self.setState({ noGps: !S.noGps }),
        gpsPressed: S.noGps ? "true" : "false",
        gpsBg: S.noGps ? "#FF9A9E" : "#0D2C40",
        gpsFg: S.noGps ? "#2A0A0A" : "#CFE6EE",
        tint: drive && C2.rainFx && !nv.mapOn ? "rgba(10,40,70,0.35)" : "transparent",
        rainOn,
        drops: DROPS,
        glass: GLASS,
        opBottom,
        opMusic,
        dimmedAny: idle,
        dimHint: idle && (() => {
          try {
            if (!window.__dimHintUntil) {
              const n = +(localStorage.getItem("tc-dimhint") || 0);
              if (n >= 3) {
                window.__dimHintUntil = 1;
              } else {
                localStorage.setItem("tc-dimhint", String(n + 1));
                window.__dimHintUntil = Date.now() + 6e3;
              }
            }
          } catch (e) {
            window.__dimHintUntil = 1;
          }
          return Date.now() < window.__dimHintUntil;
        })(),
        jb,
        musicW: drive ? 600 : 660,
        togglePlay: () => {
          if (APP) {
            if (BI) tcn("media", "toggle");
            else if (S.src === "radio") tcn("radio", playing ? "stop" : JSON.stringify({ url: LV.radio && LV.radio.url || "", name: LV.radio && LV.radio.name || "" }));
            else tcn("media", playing ? "pause" : "play");
          } else self.setState({ playing: !S.playing, perm: S.playing ? S.perm : true });
        },
        playLabel: playing ? "D\u1EEBng" : "Ph\xE1t",
        prevF: () => {
          if (!APP) return;
          if (BI) {
            if (MD && MD.kind === "podcast") tcn("mus", JSON.stringify({ cmd: "skip", ms: -15e3 }));
            else tcn("media", "prev");
            return;
          }
          if (S.src === "podcast") tcn("media", "jb:" + JSON.stringify({ kind: "seek", name: "-15000" }));
          else tcn(S.src === "radio" ? "radio" : "media", "prev");
        },
        nextF: () => {
          if (!APP) return;
          if (BI) {
            if (MD && MD.kind === "podcast") tcn("mus", JSON.stringify({ cmd: "skip", ms: 3e4 }));
            else tcn("media", "next");
            return;
          }
          if (S.src === "podcast") tcn("media", "jb:" + JSON.stringify({ kind: "seek", name: "30000" }));
          else tcn(S.src === "radio" ? "radio" : "media", "next");
        },
        prevLabel: S.src === "podcast" ? "L\xF9i 15 gi\xE2y" : S.src === "radio" ? "\u0110\xE0i tr\u01B0\u1EDBc" : "B\xE0i tr\u01B0\u1EDBc",
        nextLabel: S.src === "podcast" ? "T\u1EDBi 30 gi\xE2y" : S.src === "radio" ? "\u0110\xE0i k\u1EBF" : "B\xE0i k\u1EBF",
        playIcon: playing && !inCall ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5l11 7-11 7z",
        songTitle: APP ? BI ? (MD && MD.kind === "radio" && MD.now ? (MD.station || MD.title) + " \xB7 \u266A " + MD.now : MD && MD.title) || "" : S.src === "radio" ? LV.radio && LV.radio.name || DEF_NOW.radio[2] : MD && MD.title || DEF_NOW.music[2] : S.playing ? S.nowT || DEF_NOW[S.src][0] : DEF_NOW[S.src][2],
        songSub: inCall && playing ? "T\u1EA1m d\u1EEBng v\xEC c\xF3 cu\u1ED9c g\u1ECDi" : APP && BI ? MD ? MD.buffering ? "\u0110ang t\u1EA3i\u2026" : MD.rec ? "\u23FA \u0110ang th\xE2u \xB7 " + fmtT(MD.recSec * 1e3) : MD.err || [MD.artist, MD.kind === "radio" ? "Radio \xB7 tr\u1EF1c ti\u1EBFp" + (MD.q ? " \xB7 " + MD.q : "") : MD.kind === "podcast" ? "Podcast" : ""].filter(Boolean).join(" \xB7 ") : "B\u1EA5m \u25B6 \u0111\u1EC3 ph\xE1t nh\u1EA1c trong m\xE1y" : APP ? S.src === "radio" ? playing ? "Radio \xB7 tr\u1EF1c ti\u1EBFp" : LV.radio && LV.radio.err || "" : MD ? [MD.artist, MD.app].filter(Boolean).join(" \xB7 ") : "B\u1EA5m \u25B6 \u0111\u1EC3 ph\xE1t " + ({ "com.spotify.music": "Spotify", "com.google.android.apps.youtube.music": "YouTube Music" }[C2.musicApp] || "Tom's Car") : S.playing ? S.nowS || DEF_NOW[S.src][1] : S.perm ? "B\u1EA5m \u25B6 \u0111\u1EC3 ph\xE1t" : "",
        showWave,
        waveBars,
        prog: APP ? MD && MD.pos != null && MD.dur ? Math.round(MD.pos / MD.dur * 100) : 0 : 38,
        needPerm: APP ? S.src === "music" && !PM.notif : !S.perm && !S.playing,
        showSkip: playing,
        grantPerm: () => {
          if (APP) tcn("perm", "notif");
          else self.setState({ perm: true });
        },
        goSettings: go("settings"),
        goHome: go("home"),
        goRt: go("rt"),
        goSplit: () => {
          go("split")();
          if (APP) tcn("split", JSON.stringify({ frac: S.split, side: C2.mapSide, map: C2.mapApp }));
        },
        goSearch: go("search"),
        goContacts: () => {
          go("contacts")();
          if (APP) {
            tcn("calllog");
            tcn("msgs");
          }
        },
        togglePrivacy: () => self.setS("privacy", !priv),
        privPressed: priv ? "true" : "false",
        privC: priv ? "#7BD88F" : "#CFF6FF",
        privRing: priv ? "inset 0 0 0 2px #7BD88F" : "inset 0 0 0 1px rgba(95,212,240,0.55)",
        privIcon: priv ? "M3 3l18 18" : "",
        openExit: () => self.setState({ exitOpen: true }),
        closeExit: () => self.setState({ exitOpen: false }),
        exitOpen: S.exitOpen,
        openCreate: () => {
          self.setState({ createOpen: true, wsSel: [], wsName: "", wsPct: null, wsEdit: null, rtCheck: false });
          if (APP && !S.apps) tcn("apps");
        },
        closeCreate: () => self.setState({ createOpen: false }),
        createOpen: S.createOpen,
        toggleRtCheck: () => self.setState({ rtCheck: !S.rtCheck }),
        rtCheck: S.rtCheck ? "true" : "false",
        rtCheckBg: S.rtCheck ? "#FBB040" : "transparent",
        rtCheckMark: S.rtCheck ? "\u2713" : "",
        ws,
        groups,
        grpTitle: G.label,
        grpDesc: G.desc,
        rows,
        setQ: S.setQ || "",
        setQOn: !!S.setQ,
        setFind: (e) => self.setState({ setQ: e.target.value }),
        setQX: () => self.setState({ setQ: "" }),
        rt,
        pos,
        setPos: (e) => self.setState({ pos: Number(e.target.value) }),
        openAdd: () => self.setState({ dlg: "add" }),
        openPick: () => self.setState({ dlg: "pick" }),
        closeDlg: () => self.setState({ dlg: null, delId: null, stopId: null }),
        addOpen: S.dlg === "add",
        pickOpen: S.dlg === "pick",
        delOpen: S.dlg === "del",
        stopOpen: S.dlg === "stop",
        replyOpen: S.dlg === "reply",
        delName: delP ? delP.name : "",
        sd,
        rp,
        confirmDel: () => {
          const arr = (isGo ? S.goList : S.backList).filter((x) => x !== S.delId);
          self.save(Object.assign({ dlg: null, delId: null }, isGo ? { goList: arr } : { backList: arr }));
        },
        saved,
        legName: isGo ? "ch\u1EB7ng \u0111i" : "ch\u1EB7ng v\u1EC1",
        sp,
        dragStart: (e) => {
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch (x) {
          }
          self.setState({ dragging: true });
        },
        dragMove: (e) => {
          if (!S.dragging) return;
          const r = e.currentTarget.getBoundingClientRect();
          let f = (e.clientX - r.left) / r.width;
          if (C2.mapSide === "left") f = 1 - f;
          self.setState({ split: Math.min(0.75, Math.max(0.05, f)) });
        },
        dragEnd: () => {
          if (!S.dragging) return;
          self.setState({ dragging: false, lastSplit: S.split, split: snapTo(S.split) });
        },
        dragSwap: () => self.setState({ split: Math.abs(S.lastSplit - S.split) < 0.01 ? S.split === 0.5 ? 1 / 3 : 0.5 : S.lastSplit, lastSplit: S.split }),
        swapSide: () => self.setS("mapSide", C2.mapSide === "left" ? "right" : "left"),
        cats,
        catTitle,
        results,
        searchPh: drive ? 'Kho\xE1 g\xF5 khi xe ch\u1EA1y \u2014 b\u1EA5m n\xFAt b\xEAn d\u01B0\u1EDBi ho\u1EB7c n\xF3i "Hey Tom, t\xECm\u2026"' : "G\xF5 t\xEAn ho\u1EB7c \u0111\u1ECBa ch\u1EC9 (vd: Hungry Jack\u2019s Horsham)",
        searchBg: drive ? "#0A1822" : "#0D2C40",
        dx,
        dexApps: () => self.setState({ dexTwo: !S.dexTwo }),
        dexTask: () => self.setState({ dexTask: !S.dexTask }),
        cb,
        simCall: () => self.setState({ call: "ring", mute: false }),
        toastOn,
        toastText: S.toast,
        ct,
        aboutNote: C2.autoBoot ? "T\u1EF1 v\xE0o H\xE0nh Tr\xECnh sau 4 gi\xE2y \u2014 kh\xF4ng c\u1EA7n b\u1EA5m" : "T\u1EF1 chuy\u1EC3n \u0111ang t\u1EAFt (C\xE0i \u0110\u1EB7t \u2192 Chung) \u2014 b\u1EA5m V\xE0o Ngay",
        bootSplash: S.boot === "splash",
        bootDur: Math.max(0.6, (C2.splashSec == null ? 3 : +C2.splashSec) - 0.4),
        bootAbout: S.boot === "about",
        skipBoot: () => {
          clearTimeout(self.b2);
          self.setState({ boot: null, scr: S.boot === "about" ? S.scr : self.startScr(), last: Date.now() });
        },
        restart: () => self.startBoot(),
        listOpen: S.listOpen,
        openList: () => self.setState({ listOpen: true }),
        closeList: () => self.setState({ listOpen: false }),
        items
      };
      return RV;
    }
  }
  return Component;
})();
window.__APP_TPL = '\n<helmet>\n<style>\n:root{color-scheme:only light}\n.jbbtn{border:0;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;background:rgba(3,17,28,0.55);box-shadow:inset 0 0 0 2.5px #48C8C0,inset 0 0 0 3.5px rgba(251,176,64,0.75),0 0 10px rgba(72,200,192,0.35)}\n.jbbtn:active{transform:scale(.94)}\n@keyframes tf-spin{to{transform:rotate(360deg)}}\n.disc-on{animation:tf-spin 6s linear infinite;transform-origin:50% 50%}\n@keyframes tf-silk{from{transform:translateX(0)}to{transform:translateX(-200px)}}\n.jbwave .w1{animation:tf-silk 9s linear infinite}.jbwave .w2{animation:tf-silk 13s linear infinite reverse}\n.jbpill.calm .jbwave path{animation-duration:40s}\n/* 0.9.18 (#179/#182): music bar skins, waves, drag, mini disc */\n.jbpill.drag,.tcdisc.drag{box-shadow:inset 0 0 0 2.5px #FBB040,0 10px 28px rgba(0,0,0,.45)!important;transition:none!important}\n/* ===== 0.9.19 (#203/#204/#206): 3D looks \u2014 Modern (raised glass, buttons sink when pressed) and Retro (glossy, mirror shelf) ===== */\nbody.fx-modern .pnl,body.fx-modern .gl,body.fx-modern .glb,body.fx-modern .glc,body.fx-modern .btn,body.fx-modern .glr,body.fx-modern .pill,body.fx-modern .jbpill,body.fx-retro .pnl,body.fx-retro .gl,body.fx-retro .glb,body.fx-retro .glc,body.fx-retro .btn,body.fx-retro .glr,body.fx-retro .pill,body.fx-retro .jbpill{clip-path:none!important}\nbody.fx-modern .pnl{border-radius:16px}\nbody.fx-modern .pnl,body.fx-modern .gl,body.fx-modern .glb,body.fx-modern .glc{background-image:linear-gradient(180deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.05) 42%,rgba(0,0,0,.18) 100%)!important;box-shadow:0 12px 24px rgba(0,0,0,.42),0 2px 4px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.42),inset 0 -2px 6px rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.12)!important}\nbody.fx-modern .gl.wxp,body.fx-modern .gl.ckp,body.fx-modern .gl.rdp{position:relative}\nbody.fx-modern .gl.wxp::after,body.fx-modern .gl.ckp::after,body.fx-modern .gl.rdp::after,body.fx-modern .jbpill::after{content:"";position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;background:linear-gradient(var(--sa,112deg),rgba(255,255,255,.24) 0%,rgba(255,255,255,.06) 30%,rgba(255,255,255,0) 52%);pointer-events:none}\nbody.fx-modern .btn,body.fx-modern .glr,body.fx-modern .jbbtn{background-image:radial-gradient(circle at 35% 25%,rgba(255,255,255,.32),rgba(255,255,255,.06) 45%,rgba(0,0,0,.28) 100%)!important;box-shadow:0 6px 12px rgba(0,0,0,.48),inset 0 1px 1px rgba(255,255,255,.55),inset 0 -3px 5px rgba(0,0,0,.5)!important;transition:transform .08s,box-shadow .08s}\nbody.fx-modern .btn:not(.glr){border-radius:12px}\nbody.fx-modern .btn:active,body.fx-modern .glr:active,body.fx-modern .jbbtn:active,body.fx-modern .pill:active{transform:translateY(2px) scale(.97);box-shadow:0 2px 4px rgba(0,0,0,.5),inset 0 2px 6px rgba(0,0,0,.6)!important}\nbody.fx-modern .btn-o{background-image:radial-gradient(circle at 35% 25%,#ffd98a,#FBB040 50%,#b86f0c)!important;color:#2A1A00}\nbody.fx-modern .pill{background-image:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,0) 50%,rgba(0,0,0,.22))!important;box-shadow:0 5px 10px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.4),inset 0 -2px 4px rgba(0,0,0,.4)!important;transition:transform .08s}\nbody.fx-modern .tab3[aria-pressed="true"]{background-image:linear-gradient(180deg,#c87a14,#FBB040 60%,#ffcf7a)!important;box-shadow:inset 0 3px 7px rgba(0,0,0,.5),inset 0 -1px 0 rgba(255,255,255,.45),0 1px 0 rgba(255,255,255,.25)!important;transform:translateY(1px)}\nbody.fx-modern .gobox input,body.fx-retro .gobox input{border-radius:10px;padding:0 10px;background:linear-gradient(180deg,rgba(0,0,0,.42),rgba(0,0,0,.18))!important;box-shadow:inset 0 3px 7px rgba(0,0,0,.7),inset 0 -1px 0 rgba(255,255,255,.16)!important}\nbody.fx-modern .gobox input:focus{box-shadow:inset 0 3px 7px rgba(0,0,0,.7),0 0 0 2px #48B0C8!important}\nbody.fx-modern .jbpill{box-shadow:0 12px 26px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.4),inset 0 -3px 8px rgba(0,0,0,.4),inset 0 0 0 1.5px rgba(255,255,255,.14)!important}\nbody.fx-modern .jbtrk,body.fx-retro .jbtrk{height:7px!important;background:linear-gradient(180deg,#0b1218,#1f2c36)!important;box-shadow:inset 0 2px 3px rgba(0,0,0,.85),0 1px 0 rgba(255,255,255,.2)}\nbody.fx-modern .jbfill{background-image:linear-gradient(180deg,#ffd27a,#d98a1f)!important}\nbody.fx-modern .jbknob,body.fx-retro .jbknob{top:-5px!important;width:16px!important;height:16px!important;background:radial-gradient(circle at 38% 30%,#fff,#cfd5da 60%,#8e979f)!important;box-shadow:0 2px 4px rgba(0,0,0,.65)}\nbody.fx-modern .jbcov{box-shadow:0 5px 10px rgba(0,0,0,.6)!important}\nbody.fx-modern #tcspp>*{filter:drop-shadow(0 10px 14px rgba(0,0,0,.45))}\nbody.fx-modern .wxt,body.fx-modern .ckbig,body.fx-modern .rdp span{text-shadow:0 2px 3px rgba(0,0,0,.55)}\n/* --- Retro --- */\nbody.fx-retro .pnl,body.fx-retro .gl,body.fx-retro .glb,body.fx-retro .glc{border-radius:14px;background-image:linear-gradient(180deg,rgba(255,255,255,.26) 0%,rgba(255,255,255,.08) 49%,rgba(0,0,0,.32) 50%,rgba(255,255,255,.06) 100%)!important;box-shadow:0 4px 10px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(0,0,0,.65)!important}\nbody.fx-retro .gl{border-radius:16px!important}\nbody.fx-retro .tab3{color:#2f363d!important;text-shadow:0 1px 0 rgba(255,255,255,.85);background:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 1px,rgba(0,0,0,.05) 1px 3px),linear-gradient(180deg,#f4f6f8,#c9ced3 50%,#aeb5bc 51%,#d5dade)!important;box-shadow:0 2px 4px rgba(0,0,0,.5),inset 0 1px 0 #fff,inset 0 0 0 1px #6f777f!important;border-radius:7px!important}\nbody.fx-retro .tab3[aria-pressed="true"]{color:#fff!important;text-shadow:0 -1px 0 rgba(0,0,0,.5);background:linear-gradient(180deg,#6fa0e0,#3b72c4 50%,#2a62b4 51%,#4b86d4)!important;box-shadow:0 2px 4px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.45),inset 0 0 0 1px #1d3f75!important}\nbody.fx-retro .btn,body.fx-retro .glr{background-image:linear-gradient(180deg,rgba(255,255,255,.34) 0%,rgba(255,255,255,.1) 49%,rgba(0,0,0,.28) 50%,rgba(255,255,255,.1) 100%)!important;box-shadow:0 3px 6px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(0,0,0,.6)!important}\nbody.fx-retro .btn:not(.glr){border-radius:10px}\nbody.fx-retro .btn:active,body.fx-retro .glr:active,body.fx-retro .pill:active,body.fx-retro .jbbtn:active{filter:brightness(.75)}\nbody.fx-retro .btn-o{background:linear-gradient(180deg,#ffd27a,#f0a020 50%,#e08a0a 51%,#f7b84a)!important;color:#3a2000;text-shadow:0 1px 0 rgba(255,255,255,.5)}\nbody.fx-retro .btn-r{background:linear-gradient(180deg,#ff6b5e,#d0281b 50%,#b51a0e 51%,#e2463a)!important;color:#fff}\nbody.fx-retro .pill:not(.tab3){background-image:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.08) 49%,rgba(0,0,0,.3) 50%,rgba(255,255,255,.06))!important;box-shadow:0 2px 4px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(0,0,0,.6)!important}\nbody.fx-retro .jbpill{background-image:linear-gradient(180deg,rgba(90,100,112,.55),rgba(26,30,36,.6) 50%,rgba(8,10,14,.75) 51%,rgba(30,34,40,.7))!important;box-shadow:0 4px 10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(0,0,0,.7)!important}\nbody.fx-retro .jbbtn{background:linear-gradient(180deg,#eef1f3,#b9c0c6 50%,#9ea6ad 51%,#cfd4d8)!important;box-shadow:0 2px 4px rgba(0,0,0,.6),inset 0 1px 0 #fff,inset 0 0 0 1px #5b636a!important}\nbody.fx-retro .jbbtn svg path,body.fx-retro .jbbtn svg rect{fill:#2b3138}\nbody.fx-retro .jbfill{background:linear-gradient(180deg,#8cc4ff,#2f78d6 50%,#1e62bd 51%,#4b8fe0)!important}\nbody.fx-retro .navchip{background:transparent!important;box-shadow:none!important;overflow:visible}\nbody.fx-retro .navchip .rico{width:52px;height:52px;margin:-3px}\nbody.fx-retro .navchiprow{gap:12px!important;-webkit-box-reflect:below 4px linear-gradient(transparent 58%,rgba(255,255,255,.32))}\nbody.fx-retro .navchiprow::after{content:"";position:absolute;left:-10px;right:-10px;top:42px;height:22px;background:linear-gradient(180deg,rgba(255,255,255,.45),rgba(200,212,224,.14));transform:perspective(260px) rotateX(58deg);border:1px solid rgba(255,255,255,.55);border-radius:3px;box-shadow:0 6px 10px rgba(0,0,0,.4);z-index:-1;pointer-events:none}\nbody.fx-retro .chip3{color:#fff;text-shadow:0 -1px 0 rgba(0,0,0,.5)}\nbody.fx-retro .wxt,body.fx-retro .ckbig,body.fx-retro .rdp span{text-shadow:0 -1px 0 rgba(0,0,0,.7),0 1px 0 rgba(255,255,255,.18)}\nbody.fx-retro .gobox input{border-radius:16px;background:#fff!important;color:#1d2a33!important;box-shadow:inset 0 2px 4px rgba(0,0,0,.45)!important}\nbody.fx-retro .gobox input::placeholder{color:#8a9097}\n/* lighter phones: flat again */\nbody.fx-lite.fx-modern .pnl,body.fx-lite.fx-modern .gl,body.fx-lite.fx-modern .glb,body.fx-lite.fx-modern .glc,body.fx-lite.fx-retro .pnl,body.fx-lite.fx-retro .gl,body.fx-lite.fx-retro .glb{box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)!important}\nbody.fx-lite .btn,body.fx-lite .glr,body.fx-lite .glc,body.fx-lite .pill,body.fx-lite .jbpill,body.fx-lite .jbbtn,body.fx-lite .jbcov,body.fx-lite .gobox input{box-shadow:inset 0 0 0 1px rgba(255,255,255,.22)!important}\nbody.fx-lite #tcspp>*{filter:none!important}\nbody.fx-lite .gl.wxp::after,body.fx-lite .gl.ckp::after,body.fx-lite .gl.rdp::after,body.fx-lite .jbpill::after,body.fx-lite .navchiprow::after{display:none!important}\nbody.fx-lite .navchiprow{-webkit-box-reflect:none!important}\nbody.fx-lite .wxt,body.fx-lite .ckbig,body.fx-lite .rdp span{text-shadow:none!important}\n.retroexit{position:absolute;top: 0; right: 0; bottom: 0; left: 0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:40px 0 36px;background:rgba(0,0,0,.72);font-family:\'Helvetica Neue\',Helvetica,Arial,sans-serif;z-index:2}\n.rxtrack{position:relative;width:420px;height:70px;border-radius:14px;background:linear-gradient(180deg,#151a20,#2c333b);box-shadow:inset 0 2px 6px rgba(0,0,0,.9),0 1px 0 rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center}\n.rxlbl{color:#c8ced4;font-size:21px;margin-left:70px;pointer-events:none}\n.rxknob{position:absolute;left:4px;top:4px;width:86px;height:62px;border-radius:11px;display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none;background:linear-gradient(180deg,#ff6b5e,#d0281b 50%,#b51a0e 51%,#e2463a);box-shadow:0 1px 3px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.55)}\n.rxnote{color:#c8ced4;font-size:14px;max-width:420px;text-align:center}\n.rxbtn{width:420px;height:60px;border-radius:12px;border:1px solid rgba(0,0,0,.6);color:#fff;font-size:19px;font-weight:600;font-family:inherit;cursor:pointer;text-shadow:0 -1px 0 rgba(0,0,0,.45);background:linear-gradient(180deg,#6d757d,#3d444b 50%,#2c3238 51%,#474e55);box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}\n.rxbtn.rxg{background:linear-gradient(180deg,#78e07f,#2fa83b 50%,#1f9a2c 51%,#46b952)}\n.rxbtn:active{filter:brightness(.8)}\nbody.fx-retro [data-call="ok"]{background:linear-gradient(180deg,#78e07f,#2fa83b 50%,#1f9a2c 51%,#46b952)!important;box-shadow:0 2px 4px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(0,0,0,.55)!important;text-shadow:0 -1px 0 rgba(0,0,0,.4)}\nbody.fx-retro [data-call="no"]{background:linear-gradient(180deg,#ff6b5e,#d0281b 50%,#b51a0e 51%,#e2463a)!important;box-shadow:0 2px 4px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(0,0,0,.55)!important;text-shadow:0 -1px 0 rgba(0,0,0,.4)}\nbody.fx-modern [data-call]{background-image:radial-gradient(circle at 35% 25%,rgba(255,255,255,.35),rgba(255,255,255,.05) 45%,rgba(0,0,0,.25))!important;box-shadow:0 6px 12px rgba(0,0,0,.45),inset 0 1px 1px rgba(255,255,255,.5),inset 0 -3px 5px rgba(0,0,0,.4)!important}\n.wxalert{box-shadow:inset 0 0 0 1.5px #FBB040,0 0 14px rgba(251,176,64,.45)!important;animation:wxPulse 2.4s ease-in-out infinite}\n@keyframes wxPulse{50%{box-shadow:inset 0 0 0 1.5px #FBB040,0 0 4px rgba(251,176,64,.2)}}\n.maplibregl-ctrl-bottom-left{left:22px!important;bottom:0!important}.maplibregl-ctrl-bottom-left .maplibregl-ctrl-attrib{margin:0 0 2px!important;font-size:9px;line-height:1.3;background:rgba(8,22,34,.55)!important;color:#CFE6EE}.maplibregl-ctrl-attrib a{color:#CFE6EE!important}.maplibregl-ctrl-attrib.maplibregl-compact{min-height:20px!important}.maplibregl-ctrl-attrib-button{width:20px!important;height:20px!important;background-size:16px!important}\n.leaflet-bottom.leaflet-left .leaflet-control-attribution{margin:0 0 0 22px!important;font-size:9px!important;background:rgba(8,22,34,.55)!important;color:#CFE6EE!important;max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n[data-tcbar],[data-tcdisc]{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n[data-tcbar] img,[data-tcdisc] img{-webkit-user-drag:none;user-drag:none;pointer-events:none}\n.jbgrip{position:relative;z-index:2;flex-shrink:0;width:14px;height:34px;margin-right:-6px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;cursor:grab;border-radius:7px;touch-action:none}\n.jbgrip i{display:block;width:8px;height:3px;border-radius:2px;background:rgba(255,255,255,.55);pointer-events:none}\n.jbgrip:hover{background:rgba(255,255,255,.12)}\n.jbgrip.dg{position:absolute;left:50%;top:-12px;margin:0 0 0 -14px;width:28px;height:16px;flex-direction:row;gap:3px;background:rgba(8,22,34,.75);box-shadow:0 0 0 1px rgba(255,255,255,.25);z-index:3}\n.jbgrip.dg i{width:3px;height:8px}\n.jbpill{clip-path:none!important}\n.jbpill.sk-glass{}\n.jbpill.sk-glass.gl{background:rgba(20,44,60,.28)!important}\n.jbpill.sk-wood{background-image:repeating-linear-gradient(92deg,rgba(255,255,255,.05) 0 2px,transparent 2px 9px),linear-gradient(180deg,#6B4426,#3E2614)!important}\n.jbpill.sk-neon{box-shadow:inset 0 0 0 1.5px #7CF3FF,0 0 14px rgba(124,243,255,.55),0 0 28px rgba(160,90,255,.35)!important}\n.jbpill.sk-neon .jbbtn{box-shadow:inset 0 0 0 2px #7CF3FF,0 0 10px rgba(124,243,255,.5)}\n.jbpill.sk-wood .jbbtn{box-shadow:inset 0 0 0 2px #C98A4B,inset 0 0 0 3px rgba(255,214,150,.5)}\n.jbpill.sk-dark .jbbtn{box-shadow:inset 0 0 0 2px #FBB040}\n.jbcov{position:relative;width:58px;height:58px;border-radius:50%;flex-shrink:0;border:0;padding:0;cursor:pointer;background:transparent}\n.jbcov img,.tcdisc img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}\n.jbdot{position:absolute;right:0;top:0;width:14px;height:14px;border-radius:7px;background:#FBB040;box-shadow:0 0 0 2px #0B1E2C}\n.jbsrc{width:28px;height:28px;border-radius:8px;flex-shrink:0;border:0;padding:0;cursor:pointer;background:rgba(0,0,0,.25);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;overflow:hidden}\n.jbsrc img{width:22px;height:22px;border-radius:5px}\n.jbpre{min-width:0;flex:1;height:22px;border:0;padding:0;border-radius:6px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:800;color:#CFF6FF;background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px rgba(88,211,184,.65)}\n.jbpre.on{color:#2A1A00;background:#FBB040;box-shadow:none}\n.jbpre.empty{color:#7FA3B3;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}\n@keyframes tf-eq{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}\n.jbeq rect{transform-box:fill-box;transform-origin:50% 100%;animation:tf-eq 1.6s ease-in-out infinite}\n.jbpill.calm .jbeq rect{animation-duration:4.5s}\n@keyframes tf-aur{0%{transform:translateX(-12%) scaleY(.9)}50%{transform:translateX(10%) scaleY(1.15)}100%{transform:translateX(-12%) scaleY(.9)}}\n.jbaur{position:absolute;left:-10%;right:-10%;bottom:-8px;height:52px;filter:blur(8px);pointer-events:none;animation:tf-aur 14s ease-in-out infinite}\n.jbpill.calm .jbaur{animation-duration:40s}\n@keyframes tf-dot{0%{transform:translateY(0);opacity:0}20%{opacity:.9}100%{transform:translateY(-58px);opacity:0}}\n.jbdots i{position:absolute;bottom:2px;width:5px;height:5px;border-radius:3px;box-shadow:0 0 6px currentColor;animation:tf-dot 5s linear infinite;pointer-events:none}\n.jbpill.calm .jbdots i{animation-duration:12s}\n.jbsea .crest{animation:tf-silk 9s linear infinite}\n.tcdisc{position:absolute;width:88px;height:88px;border-radius:50%;z-index:7;touch-action:none;cursor:pointer;pointer-events:auto}\n@keyframes tf-halo{0%,100%{transform:scale(1);opacity:.45}50%{transform:scale(1.22);opacity:.85}}\n.tcdisc .halo{position:absolute;inset:-14px;border-radius:50%;pointer-events:none;animation:tf-halo 3.6s ease-in-out infinite}\n.tcdisc .halo.off{animation:none;opacity:0;transition:opacity 1.2s}\n.tcdisc .rec{position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:50%;overflow:hidden;box-shadow:0 8px 18px rgba(0,0,0,.5),0 0 0 2px rgba(255,255,255,.12)}\n.tcdisc .sheen{position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,255,255,0) 0deg,rgba(255,255,255,.22) 40deg,rgba(255,255,255,0) 80deg,rgba(255,255,255,0) 180deg,rgba(255,255,255,.14) 220deg,rgba(255,255,255,0) 260deg);pointer-events:none}\n.tcdisc .ctr{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;pointer-events:none}\n.tcdisc.slow .disc-on{animation-duration:14s}\n@keyframes tf-breathe{0%,100%{opacity:.35}50%{opacity:1}}\n@keyframes tf-jump{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1.25)}}\n.gl{background:rgba(8,22,34,.5)!important;box-shadow:0 8px 28px rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.22)!important;border-radius:999px!important;clip-path:none!important}\n.glc{background:rgba(8,22,34,.5);box-shadow:0 8px 28px rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.22);border-radius:26px}\n.glr{background:rgba(8,22,34,.5)!important;box-shadow:0 8px 28px rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.22)!important;border-radius:50%!important;clip-path:none!important}\n.glt{}\n.glb{background:rgba(8,22,34,.55)!important;box-shadow:0 8px 28px rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.22)!important;border-radius:18px!important;clip-path:none!important}\n#ui .lbl{text-shadow:0 1px 3px rgba(0,0,0,.45)}\n.flipc{position:relative;width:250px;height:230px;border-radius:22px;background:linear-gradient(#1d2a36 0 50%,#16212b 50%);box-shadow:0 18px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;font-family:Overpass,sans-serif;font-size:190px;font-weight:300;line-height:1;letter-spacing:-6px;color:#fff}\n.flipc:after{content:\'\';position:absolute;left:0;right:0;top:50%;height:3px;background:rgba(0,0,0,.55)}\n.flipc.flp{animation:tf-flip .6s ease-in-out}\n@keyframes tf-flip{0%{transform:perspective(600px) rotateX(0)}50%{transform:perspective(600px) rotateX(-12deg)}100%{transform:perspective(600px) rotateX(0)}}\n@keyframes tf-tapf{0%,70%{opacity:.9}100%{opacity:0}}\n.tapfade{animation:tf-tapf 7s forwards}\n.sw2{width:64px;height:36px;border-radius:18px;position:relative;flex-shrink:0;transition:background .2s}\n.sw2 .kn{position:absolute;top:4px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;color:#E08A00;font-size:15px;font-weight:800;transition:left .2s}\n.odo-d{display:inline-block;height:1.15em;overflow:hidden;vertical-align:top}.odo-c{display:flex;flex-direction:column;transition:transform .6s cubic-bezier(.3,1.3,.5,1)}.odo-c span{height:1.15em;line-height:1.15em;text-align:center}\n.mic-idle .mw{animation:tf-breathe 2.4s ease-in-out infinite}\n.mic-listen .mw{animation:tf-jump .45s ease-in-out infinite;transform-box:fill-box;transform-origin:center}\n.mic-listen .mw2{animation-delay:.15s}\n.mic-reply .mw{stroke:#3FD17A!important;animation:tf-breathe .8s ease-in-out infinite}\n.mic-calm .mw{animation:none;opacity:.7}\n@keyframes tf-cloud{from{transform:translateX(-6px)}to{transform:translateX(6px)}}\n.wx-anim .cl{animation:tf-cloud 4s ease-in-out infinite alternate}\n@keyframes tf-sunr{to{transform:rotate(360deg)}}\n.wx-anim .sr{animation:tf-sunr 24s linear infinite;transform-box:fill-box;transform-origin:center}\n@keyframes tf-rd{from{transform:translateY(-3px);opacity:0}50%{opacity:1}to{transform:translateY(7px);opacity:0}}\n.wx-anim .rd{animation:tf-rd 1.4s linear infinite}\n@keyframes tf-fl{0%,92%,100%{opacity:0}94%{opacity:1}}\n.wx-anim .fl{animation:tf-fl 5s linear infinite}\n.wx-calm *{animation-duration:20s!important}\nbody{margin:0}\na{color:#5FD4F0}a:hover{color:#CFF6FF}\n.pnl{background:rgba(3,17,28,0.82);box-shadow:inset 0 0 0 1px rgba(95,212,240,0.55);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)}\n.btn{border:0;cursor:pointer;font-family:inherit;color:#E8F1F5;background:rgba(18,56,82,0.9);box-shadow:inset 0 0 0 1px rgba(95,212,240,0.55);clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:14px;padding:0 14px;height:44px;flex-shrink:0}\n.btn:hover{filter:brightness(1.25)}\n.btn-o{background:#FBB040;color:#2A1A00;box-shadow:0 0 14px rgba(251,176,64,0.45)}\n.btn-r{background:#5A1418;color:#FFD9DB;box-shadow:inset 0 0 0 1px #E5484D}\n.pill{border:0;cursor:pointer;font-family:inherit;height:34px;padding:0 12px;border-radius:9px;font-size:13px;font-weight:700;flex-shrink:0}\n.lbl{font-size:11px;letter-spacing:1.2px;color:#8FC3D3;font-weight:700}\n.drop{position:absolute;top:0;width:3px;height:3px;border-radius:50%;background:rgba(207,246,255,0.5);animation:tf-drop linear infinite}\n@keyframes tf-drop{from{transform:translateY(-10px)}to{transform:translateY(690px)}}\n.glass{position:absolute;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,0.5),rgba(160,210,230,0.12) 60%,rgba(255,255,255,0) 72%);animation:tf-glass ease-in infinite}\n@keyframes tf-glass{0%{transform:translateY(0);opacity:0}15%{opacity:0.85}100%{transform:translateY(150px);opacity:0}}\n.wv{transform-origin:50% 100%;animation:tf-wv 1.1s ease-in-out infinite alternate}\n@keyframes tf-wv{from{transform:scaleY(0.25)}to{transform:scaleY(1)}}\n.nxt{animation:tf-nxt 2.6s ease-in-out infinite}\n@keyframes tf-nxt{0%,100%{box-shadow:0 0 0 2px #FBB040}50%{box-shadow:0 0 0 6px rgba(251,176,64,0.22)}}\n.bootbar{animation:tf-bar 2.6s linear both}\n.aboutbar{animation:tf-bar 4s linear both}\n@keyframes tf-bar{from{width:0}to{width:100%}}\n.fadein{animation:tf-fade .5s ease-out both}\n@keyframes tf-fade{from{opacity:0}to{opacity:1}}\n.dimbox{transition:opacity .6s ease}\n.scrl{overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(95,212,240,0.6) transparent}\n@keyframes spbl{50%{transform:scale(1.07);filter:brightness(1.25)}}.spblink{animation:spbl 1s steps(1) infinite}\n.scrl::-webkit-scrollbar{width:5px}.scrl::-webkit-scrollbar-thumb{background:rgba(95,212,240,0.6);border-radius:3px}\n.rtlist{scrollbar-width:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}.rtlist::-webkit-scrollbar{width:12px}.rtlist::-webkit-scrollbar-track{background:rgba(255,255,255,0.05);border-radius:6px}.rtlist::-webkit-scrollbar-thumb{background:rgba(251,176,64,0.75);border-radius:6px;min-height:40px}\ninput[type=range]{accent-color:#FBB040}\n.tnum{font-variant-numeric:tabular-nums}\n.orb{animation:tf-orb 1.6s ease-in-out infinite}\n@keyframes tf-orb{0%,100%{transform:scale(1);opacity:.45}50%{transform:scale(1.3);opacity:.95}}\n.bigsign{animation:tf-pop .35s ease-out both}\n@keyframes limup{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}.limpop{animation:limup .35s ease-out both}\n@keyframes tf-pop{from{transform:translate(-50%,-50%) scale(.6);opacity:0}to{transform:translate(-50%,-50%) scale(1);opacity:1}}\n.fcard{position:relative;display:inline-flex;align-items:center;justify-content:center;width:24px;height:34px;border-radius:5px;background:linear-gradient(180deg,#1C2B36 0 49%,#0B141B 51% 100%);color:#F3F7FA;font-size:24px;font-weight:700;font-family:\'Chakra Petch\',sans-serif;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06)}\n.fcard::after{content:\'\';position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,0.7)}\n.fbig{width:120px;height:170px;font-size:120px;border-radius:14px}\n.fa{animation:tf-fa .45s ease-out}.fb{animation:tf-fb .45s ease-out}\n@keyframes tf-fa{from{transform:perspective(200px) rotateX(-80deg)}to{transform:none}}\n@keyframes tf-fb{from{transform:perspective(200px) rotateX(-80deg)}to{transform:none}}\n.ph{background:linear-gradient(135deg,#2B4A5E,#132A38);display:flex;align-items:center;justify-content:center;color:#8FC3D3}\n/* 0.9.20 (#210): the three top bars are soft frosted glass; the road sign is green with a thin white edge, one line */\n.gl.ckp,.gl.rdp,.gl.wxp{background:rgba(14,30,40,0.34)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.20),inset 0 1px 0 rgba(255,255,255,0.28),0 6px 18px rgba(0,0,0,0.22)!important}\n.gl.ckp.ckp-dash{background:linear-gradient(180deg,rgba(38,44,48,0.72),rgba(10,14,16,0.72))!important}\n.gl.rdp.rdp-sign,body .gl.rdp.rdp-sign::after{background:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none;backdrop-filter:none;padding:0!important}\n.rdp-sign .aussign{box-shadow:inset 0 0 0 1.5px #FFFFFF,0 3px 10px rgba(0,0,0,0.28)!important;justify-content:center;text-align:center;max-width:300px}\n.rdp-sign .aussign *{white-space:nowrap}\nbody.fx-moving .gl.ckp,body.fx-moving .gl.rdp:not(.rdp-sign),body.fx-moving .gl.wxp,body.fx-lite .gl.ckp,body.fx-lite .gl.rdp:not(.rdp-sign),body.fx-lite .gl.wxp{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(14,30,40,0.62)!important}\n/* 0.9.20 (#211): the weather icon never covers the temperature */\n.wxp .wxic{margin-right:6px;z-index:1}\n.wxp .wxt{position:relative;z-index:3;text-shadow:0 1px 4px rgba(0,0,0,0.55)}\n.wxp > span:not(.wxic):not(.wxshade){z-index:2}\n/* 0.9.20 (#212): direction banner style 4 \u2014 frosted glass, the arrow on a green tile */\n.nvb{background:rgba(10,34,30,0.42)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.22),inset 0 1px 0 rgba(255,255,255,0.3),0 10px 28px rgba(0,0,0,0.35)!important;text-shadow:0 1px 3px rgba(0,0,0,0.5)}\n.nvb .nvbic{background:linear-gradient(180deg,#14A06E,#0B6E4B);border-radius:12px;padding:4px;box-sizing:border-box;box-shadow:inset 0 1px 0 rgba(255,255,255,0.35),0 2px 6px rgba(0,0,0,0.3)}\n.nvtop .nvbic{background:linear-gradient(180deg,#14A06E,#0B6E4B);border-radius:12px;padding:4px;box-sizing:border-box;box-shadow:inset 0 1px 0 rgba(255,255,255,0.35),0 2px 6px rgba(0,0,0,0.3)}\nbody.fx-moving .nvb,body.fx-lite .nvb{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(10,34,30,0.82)!important}\n/* 0.9.20 (#217): 12 icon sets for the main buttons \u2014 tabs (blue), map (teal), system (silver), music (coral).\n   Separate from the 3D look; press = shrink then bounce back; an orange dot under the active tab. */\nheader .glr{--g:#B9C6CE;--gl:#E7EDF1;--gd:#5D6E78}\n.glr{--g:#2CC2B5;--gl:#D3F4F0;--gd:#137A72}\n.tab3,.tabmini{--g:#3E82F7;--gl:#DCEBFF;--gd:#1F5FAE}\n.jbbtn{--g:#FF7A66;--gl:#FFE1DB;--gd:#B4432F}\nbody[class*="ics-"] .glr,body[class*="ics-"] .tab3,body[class*="ics-"] .jbbtn{transition:transform .28s cubic-bezier(.34,1.8,.5,1),box-shadow .2s;-webkit-backdrop-filter:none;backdrop-filter:none}\nbody[class*="ics-"] .glr:active,body[class*="ics-"] .tab3:active,body[class*="ics-"] .jbbtn:active{transform:scale(.88)!important;transition-duration:.08s}\nbody[class*="ics-"] .tab3[aria-pressed="true"]{position:relative}\nbody[class*="ics-"] .tab3[aria-pressed="true"]::before{content:"";position:absolute;left:50%;bottom:-7px;width:6px;height:6px;margin-left:-3px;border-radius:3px;background:#FBB040;box-shadow:0 0 6px rgba(251,176,64,.8)}\nbody[class*="ics-"] .glr svg,body[class*="ics-"] .jbbtn svg{display:block;margin:auto}\n/* \u0110\xE8n n\u1EC1n t\xE1p l\xF4 */\nbody.ics-den .glr,body.ics-den .tab3,body.ics-den .jbbtn{background:radial-gradient(circle at 50% 40%,#18242C,#070D11)!important;color:var(--g)!important;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08),inset 0 0 14px rgba(0,0,0,.8),0 0 0 1px rgba(0,0,0,.6),0 4px 12px rgba(0,0,0,.4)!important;text-shadow:0 0 8px var(--g)}\nbody.ics-den .glr svg,body.ics-den .jbbtn svg{filter:drop-shadow(0 0 4px var(--g))}\nbody.ics-den .tab3[aria-pressed="true"]{box-shadow:inset 0 0 0 1.5px var(--g),inset 0 0 12px rgba(0,0,0,.6),0 0 12px var(--g)!important}\n/* Kim lo\u1EA1i x\u01B0\u1EDBc */\nbody.ics-kimloai .glr,body.ics-kimloai .tab3,body.ics-kimloai .jbbtn{background:repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,rgba(0,0,0,.05) 1px 3px),linear-gradient(180deg,#E9EEF1,#AEB9C0 55%,#8E9AA2)!important;color:#1E2A30!important;box-shadow:inset 0 1px 0 #fff,inset 0 -2px 3px rgba(0,0,0,.25),0 0 0 1px #6C7880,0 5px 12px rgba(0,0,0,.35)!important;text-shadow:0 1px 0 rgba(255,255,255,.6)}\nbody.ics-kimloai .tab3[aria-pressed="true"]{color:var(--gd)!important;box-shadow:inset 0 1px 0 #fff,inset 0 -2px 3px rgba(0,0,0,.25),0 0 0 2px var(--g),0 5px 12px rgba(0,0,0,.35)!important}\n/* K\xEDnh n\u1ED5i */\nbody.ics-kinh .glr,body.ics-kinh .tab3,body.ics-kinh .jbbtn{background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.08))!important;color:#FFFFFF!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 0 0 1px rgba(255,255,255,.3),0 10px 22px rgba(0,0,0,.3)!important;text-shadow:0 1px 3px rgba(0,0,0,.45)}\nbody.ics-kinh .tab3[aria-pressed="true"]{background:linear-gradient(180deg,var(--g),var(--gd))!important}\nbody.fx-moving.ics-kinh .glr,body.fx-moving.ics-kinh .tab3,body.fx-moving.ics-kinh .jbbtn{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(40,60,72,.75)!important}\n/* \u0110\u1EA5t s\xE9t m\u1EC1m */\nbody.ics-datset .glr,body.ics-datset .tab3,body.ics-datset .jbbtn{background:var(--gl)!important;color:var(--gd)!important;box-shadow:inset 3px 3px 6px rgba(255,255,255,.9),inset -4px -5px 8px rgba(0,0,0,.14),0 6px 12px rgba(0,0,0,.25)!important}\nbody.ics-datset .tab3[aria-pressed="true"]{background:var(--g)!important;color:#fff!important}\n/* G\u1ED1m s\u1EE9 tr\u1EAFng */\nbody.ics-gom .glr,body.ics-gom .tab3,body.ics-gom .jbbtn{background:radial-gradient(circle at 35% 25%,#FFFFFF 0 30%,#F1F1EC 60%,#D9DAD3)!important;color:var(--gd)!important;box-shadow:inset 0 -3px 5px rgba(0,0,0,.12),inset 0 2px 2px #fff,0 0 0 1px rgba(0,0,0,.08),0 6px 14px rgba(0,0,0,.3)!important}\nbody.ics-gom .tab3[aria-pressed="true"]{color:#fff!important;background:radial-gradient(circle at 35% 25%,var(--gl) 0 10%,var(--g) 60%,var(--gd))!important}\n/* Neon \u0111\xEAm */\nbody.ics-neon .glr,body.ics-neon .tab3,body.ics-neon .jbbtn{background:rgba(4,8,14,.72)!important;color:var(--g)!important;box-shadow:inset 0 0 0 2px var(--g),0 0 10px var(--g),inset 0 0 10px rgba(0,0,0,.6)!important;text-shadow:0 0 6px var(--g)}\nbody.ics-neon .glr svg,body.ics-neon .jbbtn svg{filter:drop-shadow(0 0 3px var(--g))}\nbody.ics-neon .tab3[aria-pressed="true"]{background:var(--g)!important;color:#04080E!important;text-shadow:none}\n/* T\u1ED1i li\u1EC1n kh\u1ED1i (Quite Dark) */\nbody.ics-toi .glr,body.ics-toi .tab3,body.ics-toi .jbbtn{background:linear-gradient(180deg,#3A3E44,#2B2E33)!important;color:#E9ECEF!important;box-shadow:0 4px 0 #141619,0 6px 10px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.1)!important;border-radius:12px!important}\nbody.ics-toi .jbbtn,body.ics-toi .glr{border-radius:14px!important}\nbody.ics-toi .glr:active,body.ics-toi .tab3:active,body.ics-toi .jbbtn:active{transform:translateY(3px)!important;box-shadow:0 1px 0 #141619,0 2px 4px rgba(0,0,0,.4)!important}\nbody.ics-toi .tab3[aria-pressed="true"]{color:var(--g)!important}\n/* G\u1ED7 phong (Just Wood) */\nbody.ics-go .tab3,body.ics-go .glr:not(header .glr){background:repeating-linear-gradient(100deg,rgba(120,80,40,.07) 0 2px,rgba(255,255,255,.05) 2px 7px),linear-gradient(180deg,#EED9B3,#D3B283)!important;color:#4A3220!important;box-shadow:0 3px 0 #9C7447,0 5px 10px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.6)!important;border-radius:10px!important}\nbody.ics-go header .glr,body.ics-go .jbbtn{background:repeating-linear-gradient(100deg,rgba(0,0,0,.08) 0 2px,rgba(255,255,255,.04) 2px 7px),linear-gradient(180deg,#9A6A40,#74492A)!important;color:#FFFFFF!important;box-shadow:0 3px 0 #4E2F18,0 5px 10px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.25)!important;border-radius:10px!important}\nbody.ics-go .tab3[aria-pressed="true"]{box-shadow:0 3px 0 #9C7447,0 0 0 2px #FBB040,0 5px 10px rgba(0,0,0,.35)!important}\n/* One UI tinh th\u1EA7n \u2014 icon c\u1EE7a Tom\'s Car */\nbody.ics-oneA .glr,body.ics-oneA .tab3,body.ics-oneA .jbbtn{background:linear-gradient(160deg,var(--g),var(--gd))!important;color:#FFFFFF!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -3px 6px rgba(0,0,0,.25),0 8px 16px rgba(0,0,0,.35)!important}\nbody.ics-oneA .tab3:not([aria-pressed="true"]){opacity:.82}\nbody.ics-oneB .glr,body.ics-oneB .tab3,body.ics-oneB .jbbtn{background:#F2F5F8!important;color:var(--gd)!important;box-shadow:0 6px 14px rgba(0,0,0,.22),inset 0 -2px 4px rgba(0,0,0,.06)!important;border-radius:22px!important}\nbody.ics-oneB .jbbtn,body.ics-oneB .glr{border-radius:50%!important}\nbody.ics-oneB .tab3[aria-pressed="true"]{background:var(--g)!important;color:#fff!important}\nbody.ics-oneC .glr,body.ics-oneC .tab3,body.ics-oneC .jbbtn{background:linear-gradient(180deg,rgba(255,255,255,.72),rgba(255,255,255,.45))!important;color:var(--gd)!important;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.95),inset 0 1px 0 #fff,0 10px 22px rgba(0,0,0,.25)!important}\nbody.ics-oneC .tab3[aria-pressed="true"]{background:linear-gradient(180deg,var(--g),var(--gd))!important;color:#fff!important}\nbody.fx-moving.ics-oneC .glr,body.fx-moving.ics-oneC .tab3,body.fx-moving.ics-oneC .jbbtn{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(240,244,247,.92)!important}\nbody.ics-oneD .glr,body.ics-oneD .tab3,body.ics-oneD .jbbtn{background:#000000!important;color:var(--g)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),0 6px 14px rgba(0,0,0,.5)!important}\nbody.ics-oneD .tab3[aria-pressed="true"]{background:var(--g)!important;color:#000!important}\n/* 0.9.20 (#216): 4 tabs \u2014 horizontal or vertical (left edge under the logo); while driving they shrink to 56 px icon squares */\n.tabrow .tab3{transition:width .25s ease,height .25s ease,padding .25s ease}\n.tabrow .tab3 .tbic{flex-shrink:0;display:block}\nbody.tabs-v .tabrow{flex-direction:column;top:92px!important;gap:8px!important}\nbody.tabs-v .tabrow .tab3{flex-direction:column;width:72px;height:62px;padding:4px 2px!important;gap:4px;font-size:11px;line-height:1.1;white-space:normal;text-align:center}\nbody.tabs-v .tabrow .tab3 .tbic{width:22px;height:22px}\nbody.tabs-v section[aria-label="Workspace"]{left:104px!important}\nbody.tabs-mini .tabrow .tab3{width:56px!important;height:56px!important;padding:0!important;border-radius:16px!important;gap:0}\nbody.tabs-mini .tabrow .tab3 .tbl{display:none}\nbody.tabs-mini .tabrow .tab3 .tbic{width:28px;height:28px;margin:auto}\nbody.tabs-mini.tabs-v section[aria-label="Workspace"]{left:88px!important}\n/* 0.9.20 (#214): round 3D assistant button \u2014 orange mic; thin green ring = Hey Tom on, orange ring running = listening, orange waves = speaking */\n.asb .asball{position:relative;z-index:2;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 34% 26%,#3B5566 0,#1A2C38 42%,#0A151D 100%);box-shadow:inset 0 2px 1px rgba(255,255,255,.28),inset 0 -4px 8px rgba(0,0,0,.55),0 6px 16px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.5);transition:transform .25s cubic-bezier(.34,1.8,.5,1)}\n.asb:active .asball{transform:scale(.9);transition-duration:.08s}\n.asb .asmic{fill:#FBB040;stroke:#FBB040}\n.asb .asmicl{stroke:#FBB040}\n.asb .asring{position:absolute;top: 0; right: 0; bottom: 0; left: 0;z-index:1;overflow:visible}\n.asb .asr-hot,.asb .asr-run{stroke:transparent}\n.asb.mic-idle .asr-hot{stroke:#3FD27A;opacity:.9}\n.asb.mic-listen .asr-run{stroke:#FBB040;transform-origin:33px 33px;animation:asspin 1.1s linear infinite}\n.asb.mic-listen .asr-hot{stroke:rgba(251,176,64,.25)}\n@keyframes asspin{to{transform:rotate(360deg)}}\n.asb .asw{position:absolute;left:6px;top:6px;width:54px;height:54px;box-sizing:border-box;border-radius:50%;border:2px solid #FBB040;opacity:0;pointer-events:none}\n.asb.mic-reply .asw{animation:aswave 1.6s ease-out infinite}\n.asb.mic-reply .asw2{animation-delay:.8s}\n@keyframes aswave{0%{transform:scale(1);opacity:.75}100%{transform:scale(1.45);opacity:0}}\nbody.fx-lite .asb.mic-listen .asr-run{animation-duration:2s}\n/* 0.9.20 (#213): moving weather icons \u2014 slow in the top bar, a little livelier on the idle screen; still when the phone is hot, battery low or weak */\n.wxp.wx-anim .sr{animation-duration:48s}\n.wxp.wx-anim .cl{animation-duration:8s}\nbody:not(.fx-lite) .isr{animation:tf-sunr 20s linear infinite;transform-box:fill-box;transform-origin:center}\nbody:not(.fx-lite) .isn{animation:iglow 4s ease-in-out infinite alternate}\nbody:not(.fx-lite) .icl{animation:tf-cloud 6s ease-in-out infinite alternate}\nbody:not(.fx-lite) .ird{animation:tf-rd 1.4s linear infinite}\nbody:not(.fx-lite) .ibl{animation:iflash 3.5s steps(1) infinite}\nbody:not(.fx-lite) .imn{animation:iglow 6s ease-in-out infinite alternate}\nbody:not(.fx-lite) .ifg{animation:tf-cloud 7s ease-in-out infinite alternate}\n@keyframes iglow{from{filter:drop-shadow(0 0 1px rgba(255,210,90,.3))}to{filter:drop-shadow(0 0 6px rgba(255,210,90,.75))}}\n@keyframes iflash{0%,88%,100%{opacity:1}90%,94%{opacity:.2}}\nbody.fx-lite .wx-anim *{animation:none!important}\n/* 0.9.21 (#215/#235/#236): S\u1EAFp x\u1EBFp m\xE0n h\xECnh \u2014 wiggle by selector (a redraw can\'t restart it), grips in their own layer */\nbody.arranging :is(.ckp,#tcdevpill,.wxp,#tcspp,#tcasb,.tabrow > .tab3){animation:arrwig .5s ease-in-out infinite alternate;outline:2px dashed rgba(251,176,64,.85);outline-offset:5px;cursor:grab;touch-action:none}\nbody.arranging[data-arrlift="ckp"] .ckp,body.arranging[data-arrlift="rdp"] #tcdevpill,body.arranging[data-arrlift="wxp"] .wxp,body.arranging[data-arrlift="spp"] #tcspp,body.arranging[data-arrlift="asb"] #tcasb,body.arranging[data-arrlift="t0"] .tabrow > .tab-home,body.arranging[data-arrlift="t1"] .tabrow > .tab-ws,body.arranging[data-arrlift="t2"] .tabrow > .tab-rt,body.arranging[data-arrlift="t3"] .tabrow > .tab-search{animation:none;scale:1.04;filter:drop-shadow(0 14px 18px rgba(0,0,0,.45));cursor:grabbing;z-index:30}\nbody.arranging.arr-bad[data-arrlift] :is(.ckp,#tcdevpill,.wxp,#tcspp,#tcasb,.tabrow > .tab3){outline-color:#FF5A5F}\nbody.arranging[data-arrsel="ckp"] .ckp,body.arranging[data-arrsel="rdp"] #tcdevpill,body.arranging[data-arrsel="wxp"] .wxp,body.arranging[data-arrsel="spp"] #tcspp,body.arranging[data-arrsel="asb"] #tcasb,body.arranging[data-arrsel="t0"] .tabrow > .tab-home,body.arranging[data-arrsel="t1"] .tabrow > .tab-ws,body.arranging[data-arrsel="t2"] .tabrow > .tab-rt,body.arranging[data-arrsel="t3"] .tabrow > .tab-search{outline-color:#FFFFFF}\n@keyframes arrwig{from{rotate:-0.6deg}to{rotate:0.6deg}}\n.arrgrips{position:absolute;top: 0; right: 0; bottom: 0; left: 0;pointer-events:none;z-index:42}\n.arrgrips i{position:absolute;width:22px;height:22px;border-radius:11px;background:#FBB040;color:#2A1A00;font:800 12px/22px sans-serif;font-style:normal;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.45)}\n.arrgrips i.on{background:#FFFFFF}\n.arrguides{position:absolute;top: 0; right: 0; bottom: 0; left: 0;pointer-events:none;z-index:40;background-image:linear-gradient(rgba(30,40,50,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(30,40,50,.13) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:40px 40px,40px 40px,40px 40px;background-position:0 0,0 0,0 1px}\n.arrbar{font-family:Overpass,\'Segoe UI\',sans-serif;color:#E8F1F5;position:absolute;left:50%;bottom:104px;transform:translateX(-50%);z-index:41;display:flex;align-items:center;gap:8px;padding:10px 12px;pointer-events:auto;white-space:nowrap}\n.arrbar span{font-size:13px;color:#CFE6EE;padding:0 6px;white-space:nowrap}\n.arrbar .btn{height:44px;padding:0 14px;display:flex;align-items:center;justify-content:center;white-space:nowrap}\nbody.fx-lite.arranging :is(.ckp,#tcdevpill,.wxp,#tcspp,#tcasb,.tabrow > .tab3){animation:none}\nbody.arranging .gl::before{display:none!important}\n/* 0.9.20 (#233): new looks \u2014 K\xEDnh N\u1ED5i (One UI 9.5 spirit), K\xEDnh L\u1ECFng, Gi\u1EA5y X\u1EBFp L\u1EDBp, Carbon Th\u1EC3 Thao, G\u1ED7 & Da. While driving the glass is lighter (no blur). */\nbody.fx-glass .pnl,body.fx-glass .glb,body.fx-glass .gl{border-radius:22px!important}\nbody.fx-kinhnoi .pnl,body.fx-kinhnoi .glb{background:rgba(16,28,38,.40)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.26),inset 0 1px 0 rgba(255,255,255,.45),0 18px 40px rgba(0,0,0,.36)!important}\nbody.fx-kinhnoi .btn,body.fx-kinhnoi .pill{background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.07))!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),inset 0 1px 0 rgba(255,255,255,.5),0 6px 14px rgba(0,0,0,.25)!important;border-radius:14px;transition:transform .3s cubic-bezier(.34,1.9,.5,1)}\nbody.fx-kinhnoi .btn:active,body.fx-kinhnoi .pill:active{transform:scale(.92);transition-duration:.08s}\nbody.fx-kinhnoi .btn-o{background:linear-gradient(180deg,#FFC870,#F29A1E)!important;color:#2A1A00!important}\n/* K\xEDnh N\u1ED5i: the 4 tabs sit in a floating glass pill at the bottom; the bottom edge of the screen fades into blur */\nbody.fx-kinhnoi:not(.obd-on) .tabrow{top:auto!important;bottom:22px!important;left:112px!important;flex-direction:row!important;padding:6px;border-radius:30px;background:rgba(16,28,38,.42);box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),inset 0 1px 0 rgba(255,255,255,.5),0 18px 40px rgba(0,0,0,.36);pointer-events:auto}\nbody.fx-kinhnoi:not(.obd-on) .tabrow .tab3{border-radius:24px!important;flex-direction:row!important;width:auto;height:44px;font-size:14px}\nbody.fx-kinhnoi.tabs-mini:not(.obd-on) .tabrow .tab3{width:48px!important;height:48px!important;border-radius:24px!important}\nbody.fx-kinhnoi.tabs-v:not(.obd-on) section[aria-label="Workspace"]{left:20px!important}\nbody.fx-kinhnoi:not(.obd-on) .limpop{display:none!important}\nbody.fx-kinhnoi #stage::after{content:"";position:absolute;left:0;right:0;bottom:0;height:86px;pointer-events:none;z-index:1;-webkit-mask-image:linear-gradient(transparent,#000);mask-image:linear-gradient(transparent,#000)}\n/* K\xEDnh L\u1ECFng: thicker, less see-through so words stay readable */\nbody.fx-kinhlong .pnl,body.fx-kinhlong .glb{background:linear-gradient(160deg,rgba(40,58,72,.72),rgba(14,24,32,.70))!important;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.18),inset 0 2px 1px rgba(255,255,255,.35),inset 0 -2px 6px rgba(0,0,0,.35),0 14px 34px rgba(0,0,0,.4)!important}\nbody.fx-kinhlong .btn,body.fx-kinhlong .pill{background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.04) 60%,rgba(0,0,0,.12))!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),inset 0 2px 1px rgba(255,255,255,.4),0 4px 10px rgba(0,0,0,.3)!important;border-radius:16px}\nbody.fx-moving.fx-glass .pnl,body.fx-moving.fx-glass .glb,body.fx-moving.fx-kinhnoi .tabrow{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(16,28,38,.84)!important}\nbody.fx-moving.fx-kinhnoi #stage::after{display:none}\n/* Gi\u1EA5y X\u1EBFp L\u1EDBp: ivory paper sheets with soft stacked shadows, dark ink */\nbody.fx-giay .pnl,body.fx-giay .glb{background:linear-gradient(180deg,#FFFCF4,#F6F0E2)!important;color:#2B2A26!important;border-radius:14px!important;box-shadow:0 1px 0 #fff inset,0 2px 0 #E7DFCC,0 4px 0 #DCD2BC,0 10px 22px rgba(60,40,10,.25)!important;-webkit-backdrop-filter:none;backdrop-filter:none}\nbody.fx-giay .pnl [style*="color: #E8F1F5"],body.fx-giay .glb [style*="color: #E8F1F5"],body.fx-giay .pnl [style*="color: #FFFFFF"],body.fx-giay .glb [style*="color: #FFFFFF"]{color:#2B2A26!important}\nbody.fx-giay .pnl [style*="color: #CFE6EE"],body.fx-giay .glb [style*="color: #CFE6EE"],body.fx-giay .pnl [style*="color: #CFE3EA"]{color:#4A463E!important}\nbody.fx-giay .pnl [style*="color: #8FC3D3"],body.fx-giay .glb [style*="color: #8FC3D3"],body.fx-giay .pnl .lbl,body.fx-giay .glb .lbl{color:#7A6F5C!important}\nbody.fx-giay .pnl .btn:not(.btn-o),body.fx-giay .glb .btn:not(.btn-o),body.fx-giay .pnl .pill,body.fx-giay .glb .pill{background:#FFFFFF!important;color:#2B2A26!important;box-shadow:0 1px 0 #E2D9C4,0 3px 6px rgba(60,40,10,.18),inset 0 0 0 1px #E8E0CC!important}\nbody.fx-giay .pnl input,body.fx-giay .glb input{background:#FFFFFF!important;color:#2B2A26!important;box-shadow:inset 0 1px 3px rgba(60,40,10,.2)!important}\nbody.fx-giay .btn,body.fx-giay .pill{border-radius:12px}\n/* Carbon Th\u1EC3 Thao */\nbody.fx-carbon .pnl,body.fx-carbon .glb{background:repeating-linear-gradient(45deg,#1B1D20 0 4px,#232629 4px 8px),#1B1D20!important;box-shadow:inset 0 0 0 1px #3A3E43,inset 0 1px 0 rgba(255,255,255,.12),0 0 0 1px rgba(224,49,43,.35),0 12px 28px rgba(0,0,0,.5)!important;border-radius:12px!important}\nbody.fx-carbon .btn,body.fx-carbon .pill{background:linear-gradient(180deg,#34383D,#1E2124)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 0 #E0312B,0 4px 10px rgba(0,0,0,.45)!important;border-radius:10px}\nbody.fx-carbon .btn-o{background:linear-gradient(180deg,#F0473F,#B51E18)!important;color:#FFFFFF!important}\n/* G\u1ED7 & Da Sang Tr\u1ECDng */\nbody.fx-goda .pnl,body.fx-goda .glb{background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.06),transparent 60%),linear-gradient(180deg,#4A3326,#32221A)!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.5),inset 0 0 0 6px rgba(0,0,0,0),0 12px 28px rgba(0,0,0,.45)!important;outline:1.5px dashed rgba(240,210,160,.35);outline-offset:-6px;border-radius:16px!important}\nbody.fx-goda .btn,body.fx-goda .pill{background:repeating-linear-gradient(100deg,rgba(120,80,40,.08) 0 2px,rgba(255,255,255,.05) 2px 7px),linear-gradient(180deg,#C99A62,#9C6C3E)!important;color:#FFF8EE!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 3px 0 #5E3E22,0 5px 10px rgba(0,0,0,.4)!important;border-radius:10px;text-shadow:0 1px 1px rgba(0,0,0,.4)}\nbody.fx-goda .btn-o{background:linear-gradient(180deg,#E7B65F,#B37A22)!important;color:#2A1A00!important;text-shadow:none}\n/* 0.9.20 (#232): shadows follow the real sun (moon at night); edge glow by time of day; weather on the 3D glass; 3D flip digits */\nbody{--edge:rgba(255,255,255,.24)}\nbody.tod-dawn,body.tod-dusk{--edge:rgba(255,170,90,.5)}\nbody.tod-night{--edge:rgba(160,190,230,.36)}\n.gl.ckp,.gl.rdp:not(.rdp-sign),.gl.wxp{box-shadow:inset 0 0 0 1px var(--edge),inset 0 1px 0 rgba(255,255,255,0.28),var(--shx,0px) var(--shy,6px) 18px rgba(0,0,0,0.24)!important}\n#tcspp>*{filter:drop-shadow(var(--shx,0px) var(--shy,10px) 12px rgba(0,0,0,.4))}\n.asb .asball{box-shadow:inset 0 2px 1px rgba(255,255,255,.28),inset 0 -4px 8px rgba(0,0,0,.55),var(--shx,0px) var(--shy,6px) 14px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.5)}\nbody[class*="wxg-"] .gl.ckp,body[class*="wxg-"] .gl.wxp,body[class*="wxg-"] .gl.rdp:not(.rdp-sign){overflow:hidden}\nbody.wxg-rain .gl.ckp::before,body.wxg-rain .gl.wxp::before,body.wxg-rain .gl.rdp:not(.rdp-sign)::before{content:"";position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;pointer-events:none;z-index:4;background-image:radial-gradient(circle at 12% 30%,rgba(255,255,255,.55) 0 1.4px,transparent 2.4px),radial-gradient(circle at 38% 70%,rgba(255,255,255,.5) 0 1.1px,transparent 2px),radial-gradient(circle at 63% 22%,rgba(255,255,255,.45) 0 1.6px,transparent 2.6px),radial-gradient(circle at 86% 64%,rgba(255,255,255,.5) 0 1.2px,transparent 2.2px),radial-gradient(circle at 74% 88%,rgba(255,255,255,.35) 0 .9px,transparent 1.8px);background-size:70px 40px;opacity:.75}\nbody.wxg-fog .gl.ckp::before,body.wxg-fog .gl.wxp::before,body.wxg-fog .gl.rdp:not(.rdp-sign)::before{content:"";position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;pointer-events:none;z-index:4;background:linear-gradient(180deg,rgba(230,236,240,.16),rgba(230,236,240,.06))}\nbody.wxg-clear.tod-day .gl.ckp::before,body.wxg-clear.tod-day .gl.wxp::before,body.wxg-clear.tod-day .gl.rdp:not(.rdp-sign)::before{content:"";position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;pointer-events:none;z-index:4;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.22) 45%,transparent 60%);background-size:300% 100%;animation:glare 9s ease-in-out infinite}\n@keyframes glare{0%{background-position:120% 0}60%,100%{background-position:-60% 0}}\n.fcard{perspective:300px;background:linear-gradient(180deg,#2A3640 0,#1B252D 49%,#0F171D 51%,#1A242B 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -1px 0 rgba(0,0,0,.5),0 3px 6px rgba(0,0,0,.45)!important;border-radius:5px;position:relative}\n.fcard::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.55)}\n.fcard.flip{animation:fcflip .45s ease-in}\n@keyframes fcflip{0%{transform:rotateX(0)}50%{transform:rotateX(-88deg)}100%{transform:rotateX(0)}}\n/* 0.9.21 (#234): nothing that can be moved uses real blur \u2014 WebView on DeX draws the blur in the wrong place once a bar moves; a "fake glass" gradient instead */\n.jbpill.sk-glass{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n.jbpill.sk-glass.gl,.jbpill.sk-glass{background:linear-gradient(180deg,rgba(44,66,82,.80),rgba(14,28,38,.86))!important}\n.gl.ckp,.gl.rdp,.gl.wxp{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n.gl.ckp,.gl.rdp:not(.rdp-sign),.gl.wxp{background:linear-gradient(180deg,rgba(46,66,80,.70),rgba(12,24,32,.78))!important}\n/* 0.9.21 (#239): background of the boxes on the main screen \u2014 K\xEDnh t\u1ED1i / K\xEDnh s\xE1ng / T\u1EF1 \u0111\u1ED5i theo b\u1EA3n \u0111\u1ED3 / \u0110\u1EB7c */\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb):not(.setscr):not(.setscr *),body.bx-light .gl.ckp,body.bx-light .gl.rdp:not(.rdp-sign),body.bx-light .gl.wxp{background:linear-gradient(180deg,rgba(255,253,248,.90),rgba(244,240,230,.88))!important;color:#22303A!important;text-shadow:none!important;box-shadow:0 0 0 1px rgba(40,50,60,.14),inset 0 1px 0 #FFFFFF,0 6px 16px rgba(0,0,0,.18)!important}\nbody.bx-light :is(.pnl,.glb,.glc):not(.setscr):not(.setscr *){}\nbody.bx-light.fx-moving :is(.pnl,.glb,.glc),body.bx-light.fx-lite :is(.pnl,.glb,.glc){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\nbody.bx-solid.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb):not(.setscr):not(.setscr *),body.bx-solid.bx-light .gl.ckp,body.bx-solid.bx-light .gl.rdp:not(.rdp-sign),body.bx-solid.bx-light .gl.wxp{background:#F7F4EC!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\nbody.bx-solid:not(.bx-light) :is(.pnl,.glb,.glc,.jbpill,.nvb):not(.setscr):not(.setscr *),body.bx-solid:not(.bx-light) .gl.ckp,body.bx-solid:not(.bx-light) .gl.rdp:not(.rdp-sign),body.bx-solid:not(.bx-light) .gl.wxp{background:#16222B!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #E8F1F5"],[style*="color: #FFFFFF"],[style*="color: #fff;"],[style*="color: white"],[style*="color: #F2F6F8"],[style*="color: #EEF3F6"]){color:#22303A!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #CFE6EE"],[style*="color: #CFE3EA"],[style*="color: #B9CCD6"],[style*="color: #AFC4D0"]){color:#3F4F5A!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #8FC3D3"],[style*="color: #9AAAB2"],[style*="color: #8FA9B6"],[style*="color: #7FA8B8"]),body.bx-light :is(.pnl,.glb,.gl) .lbl{color:#5A6B76!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #FBB040"],[style*="color: #FFC542"]){color:#A85A06!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #5FD4F0"],[style*="color: #48B0C8"]){color:#0B6E8A!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #7CE38B"],[style*="color: #6EE7A0"],[style*="color: #3FD27A"]){color:#1E7A3C!important}\nbody.bx-light :is(.pnl,.glb,.glc):not(.setscr):not(.setscr *) :is(.btn,.pill):not(.btn-o):not(.glr):not(.tab3):not(.jbbtn){background:#FFFFFF!important;color:#22303A!important;box-shadow:0 0 0 1px rgba(40,50,60,.16),0 2px 5px rgba(0,0,0,.12)!important;text-shadow:none!important}\nbody.bx-light :is(.pnl,.glb,.glc):not(.setscr):not(.setscr *) input{background:#FFFFFF!important;color:#22303A!important;box-shadow:inset 0 0 0 1px rgba(40,50,60,.18)!important}\nbody.bx-light :is(.pnl,.glb,.glc):not(.setscr):not(.setscr *) input::placeholder{color:#7A8A94!important}\nbody.bx-light .navchip,body.bx-light .chiprow .pill{background:rgba(255,253,248,.94)!important;color:#22303A!important;box-shadow:0 0 0 1px rgba(40,50,60,.16),0 3px 8px rgba(0,0,0,.14)!important}\nbody.bx-light .jbpill svg [stroke="#FFFFFF"],body.bx-light .jbpill svg [stroke="#E8F1F5"]{stroke:#22303A}\nbody:not(#x) .setscr .pvlbl{color:#FFFFFF!important;text-shadow:0 1px 2px rgba(0,0,0,.6)!important}\n/* 0.9.24 (#271/#273) M\u1EABu A: address box in the top row, same height as the clock bar and the road bar */\nbody.go-top .gobox{top:14px!important;height:72px!important;width:var(--gow,440px)!important;border-radius:24px!important;padding:0 10px 0 16px!important}\nbody.go-top .gobox input{height:56px!important;font-size:17px!important}\nbody.go-top .gobox .btn-o{height:48px!important;border-radius:16px!important}\nbody.go-top :is(#tcchiprow,#tcchipall){top:106px!important}\nbody.go-top .gobox ~ [role="menu"],body.go-top section[aria-label="Ch\u1ED7 hay \u0111i"],body.go-top .pnl[role="listbox"]{top:106px!important}\nbody.lay-a:not(#x) .tabrow{top:106px!important}\n/* the round buttons on the right step aside while the "\u0110i \u0111\xE2u?" list or the search results are open over them */\nbody.go-top:has(section[aria-label="Ch\u1ED7 hay \u0111i"],.pnl.fadein[role="listbox"]) [data-fly="r"][data-zone]{opacity:0;pointer-events:none;transition:opacity .2s}\nbody.lay-a:not(#x) .pnl.fadein[role="status"][style*="top: 80px"]{top:98px!important}\nbody.go-top:not(#x) :is(section[aria-label="Ch\u1ED7 hay \u0111i"],.pnl[role="listbox"],#tcchiprow){width:var(--gow,470px)!important;box-sizing:border-box}\n/* 0.9.25 (#278): 20 px under the top row \u2014 tabs, chips, menus, the panels under the tabs and the right column all move down together */\nbody.lay-a:not(#x) :is(section[aria-label="Workspace"],section[aria-label="H\xE0nh Tr\xECnh"],section[aria-label="Road Trip"]){top:150px!important}\nbody.lay-a:not(#x) button.pill.glb[style*="top: 140px"]{top:152px!important}\n\n/* 0.9.24 (#259 #260 #266 #274): one rule for every box, menu and pop-up \u2014 day: white with dark text, night: dark grey with white\n   text, the same as the address box. Background and text come from the same switch so they can never disagree. */\nbody.bx-light :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)){background:var(--bxW,rgba(255,255,255,.96))!important;color:#1C1C1E!important;text-shadow:none!important;box-shadow:0 0 0 1px rgba(40,50,60,.12),0 6px 16px rgba(0,0,0,.16)!important}\nbody.bx-light.bx-blue :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)){background:var(--bxB,rgba(221,236,255,.96))!important}\nbody.bx-light :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) :is([style*="color: #E8F1F5"],[style*="color: #FFFFFF"],[style*="color: #fff;"],[style*="color: white"],[style*="color: #F2F6F8"],[style*="color: #EEF3F6"],[style*="color: #DDEAF0"],[style*="color: #E6EEF2"]){color:#1C1C1E!important}\nbody.bx-light :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) :is([style*="color: #CFE6EE"],[style*="color: #CFE3EA"],[style*="color: #B9CCD6"],[style*="color: #AFC4D0"],[style*="color: #8FC3D3"],[style*="color: #9AAAB2"],[style*="color: #8FA9B6"],[style*="color: #7FA8B8"],[style*="color: #FFD08A"]){color:#55636D!important}\nbody.bx-light :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) .scrl[style*="background: rgba("],body.bx-light :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) [style*="background: rgba(255,255,255,0.0"]{background:#F2F2F4!important}\nbody.bx-light :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) :is(.btn,.pill):not(.btn-o):not(.glr):not(.tab3):not(.jbbtn):not([aria-pressed="true"]):not([aria-selected="true"]){background:#F2F2F4!important;color:#1C1C1E!important;box-shadow:none!important;text-shadow:none!important}\nbody:not(#x):is(.bx-light,.bx-grey) :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) :is(.pill,.btn)[aria-pressed="true"],body:not(#x):is(.bx-light,.bx-grey) :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) .pill[aria-selected="true"]{background:#3E82F7!important;color:#FFFFFF!important;box-shadow:none!important}\nbody.bx-grey :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)){background:var(--bxG,rgba(44,51,57,.96))!important;color:#F2F4F6!important;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 6px 16px rgba(0,0,0,.3)!important}\nbody.bx-grey :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) :is(.btn,.pill):not(.btn-o):not(.glr):not(.tab3):not(.jbbtn):not([aria-pressed="true"]):not([aria-selected="true"]){background:rgba(255,255,255,.10)!important;color:#F2F4F6!important;box-shadow:none!important}\nbody.bx-grey :is([style*="background: rgba(4,18,30"],[style*="background: rgba(6,25,42"],[style*="background: rgba(3,17,28"],[style*="background: rgba(8,24,36"],[style*="background: rgba(10,22,32"],[style*="background: rgba(13,44,64"],[style*="background: rgba(10,30,44"],[style*="background: rgba(16,28,38"],[style*="background: rgba(6,16,24"],[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],.pnl,.glb,.glc,.nvb,.scrpage):not(.setscr):not(.setscr *):where(:not(#tcdevpill):not(#tcdevpill *):not(.samwx):not(.samwx *):not(#tcspp *)) .scrl[style*="background: rgba("]{background:rgba(255,255,255,.06)!important}\nbody.bx-light .scrpage{background:#F2F2F4!important;box-shadow:none!important}\nbody.bx-grey .scrpage{background:#1E2328!important;box-shadow:none!important}\nbody.bx-light .scrpage [style*="color: #FBB040"]{color:#1C1C1E!important}\nbody:not(#x) .scrpage .cattile,body:not(#x) .scrpage .cattile *{color:#FFFFFF!important}\nbody:not(#x).bx-light .scrpage [style*="color: #7BD88F"]{color:#1E7A3C!important}\nbody:not(#x).bx-light .scrpage .lbl{color:#55636D!important}\nbody.bx-light .scrpage input{background:#FFFFFF!important;color:#1C1C1E!important;box-shadow:inset 0 0 0 1px rgba(40,50,60,.18)!important}\nbody:not(#x).bx-light .chipmore{background:#FFFFFF!important;color:#1C1C1E!important;box-shadow:0 1px 3px rgba(0,0,0,.18)!important}\nbody:not(#x).bx-grey .chipmore{background:#2C3339!important;color:#F2F4F6!important;box-shadow:0 1px 3px rgba(0,0,0,.35)!important}\n/* chips under the address box and the round "along the route" buttons: same colours, emoji untouched */\nbody.bx-light :is(.navchip,.chip3,.chiprow .pill):not([aria-pressed="true"]){background:#FFFFFF!important;color:#1C1C1E!important;box-shadow:0 1px 3px rgba(0,0,0,.18)!important;text-shadow:none!important;filter:none!important;opacity:1!important}\nbody.bx-grey :is(.navchip,.chip3,.chiprow .pill):not([aria-pressed="true"]){background:#2C3339!important;color:#F2F4F6!important;box-shadow:0 1px 3px rgba(0,0,0,.35)!important;filter:none!important;opacity:1!important}\nbody:not(#x):is(.bx-light,.bx-grey) :is(.navchip,.chip3,.chiprow .pill)[aria-pressed="true"]{background:#3E82F7!important;color:#FFFFFF!important}\n/* 0.9.21 (#240): background of the C\xE0i \u0110\u1EB7t screen \u2014 \u0110en / K\xEDnh m\u1EDD t\u1ED1i / K\xEDnh m\u1EDD s\xE1ng / Theo m\xE0n h\xECnh ch\xEDnh, with "\u0110\u1ED9 m\u1EDD" */\nbody.sb-dark .setscr{background:rgba(30,35,40,var(--sbop,.9))!important;}\nbody.sb-light .setscr{background:rgba(248,246,240,var(--sbop,.88))!important;color:#22303A}\nbody.fx-moving:is(.sb-dark,.sb-light) .setscr,body.fx-lite:is(.sb-dark,.sb-light) .setscr{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\nbody.fx-moving.sb-dark .setscr,body.fx-lite.sb-dark .setscr{background:#1E2328!important}\nbody.fx-moving.sb-light .setscr,body.fx-lite.sb-light .setscr{background:#F4F1E8!important}\nbody.sb-light .setscr :is([style*="color: #E8F1F5"],[style*="color: #FFFFFF"],[style*="color: #fff;"],[style*="color: #F2F6F8"]){color:#22303A!important}\nbody.sb-light .setscr :is([style*="color: #CFE6EE"],[style*="color: #CFE3EA"],[style*="color: #B9CCD6"]){color:#3F4F5A!important}\nbody.sb-light .setscr :is([style*="color: #8FC3D3"],[style*="color: #9AAAB2"],[style*="color: #8FA9B6"],[style*="color: #7FA8B8"]),body.sb-light .setscr .lbl{color:#5A6B76!important}\nbody.sb-light .setscr :is([style*="color: #FBB040"]){color:#A85A06!important}\nbody.sb-light .setscr :is([style*="color: #5FD4F0"],[style*="color: #48B0C8"]){color:#0B6E8A!important}\nbody.sb-light .setscr :is(.pnl,.glb,.glc,[class*="srow"]){background:rgba(255,255,255,.86)!important;box-shadow:0 0 0 1px rgba(40,50,60,.10)!important;color:#22303A!important}\nbody.sb-light .setscr .btn:not(.btn-o),body.sb-light .setscr .pill:not([aria-pressed="true"]):not([aria-checked="true"]){background:#FFFFFF!important;color:#22303A!important;box-shadow:0 0 0 1px rgba(40,50,60,.18)!important}\nbody.sb-light .setscr input,body.sb-light .setscr select{background:#FFFFFF!important;color:#22303A!important}\nbody.sb-light .setscr aside{border-right-color:rgba(40,50,60,.14)!important}\nbody.sb-dark .setscr :is(.pnl,.glb,.glc,[class*="srow"]){background:#2C3339!important}\n/* 0.9.25 (#280/#284): C\xE0i \u0110\u1EB7t \'Xanh navy\' (was \u0110en) \u2014 never black */\nbody.sb-navy .setscr,body.sb-navy.fx-moving .setscr,body.sb-navy.fx-lite .setscr{background:radial-gradient(ellipse at 70% 0%,rgba(95,180,240,.14),transparent 60%),#0F2C42!important}\nbody.sb-navy .setscr :is(.pnl,.glb,.glc,[class*="srow"]){background:#173E59!important;color:#EEF5F9!important}\nbody.sb-navy .setscr aside{background:rgba(9,34,52,.6)}\nbody.sb-navy .setscr :is(input,select){background:#0F3550!important;color:#EEF5F9!important}\nbody.sb-navy .setscr .pill:not([aria-pressed="true"]):not([aria-checked="true"]),body.sb-navy .setscr .btn:not(.btn-o){background:#1F4C6B!important;color:#EEF5F9!important}\nbody.sb-dark .setscr :is(input,select){background:#3A4249!important;color:#F2F4F6!important}\nbody.sb-dark .setscr .pill:not([aria-pressed="true"]):not([aria-checked="true"]),body.sb-dark .setscr .btn:not(.btn-o){background:#3A4249!important;color:#F2F4F6!important}\nbody:is(.sb-dark,.sb-navy) .setscr [style*="background: rgba(3,17,28"],body:is(.sb-dark,.sb-navy) .setscr [style*="background: #03111C"]{background:transparent!important}\n/* 0.9.25 (#280): no black anywhere \u2014 dimmers behind dialogs are a navy veil, screen backgrounds navy */\nbody:not(#x) #ui [style*="background: rgba(1,6,10"]{background:rgba(12,40,62,.5)!important}\nbody.sam-night:not(#x) #ui [style*="background: rgba(1,6,10"]{background:rgba(8,30,48,.62)!important}\n.setscr .sgic{width:32px;height:32px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -2px 0 rgba(0,0,0,.14),0 1px 2px rgba(0,0,0,.18)}\nbody.sb-sam .setscr,body.sb-sam.fx-moving .setscr,body.sb-sam.fx-lite .setscr{background:#F2F2F4!important;color:#1C1C1E}\nbody.sb-sam .setscr aside{background:#F2F2F4;border-right:0!important}\nbody.sb-sam .setscr aside button[aria-pressed]{clip-path:none!important;border-radius:14px;height:48px!important;color:#1C1C1E!important;box-shadow:none!important;background:transparent!important}\nbody.sb-sam .setscr aside button[aria-pressed="true"]{background:#FFFFFF!important;box-shadow:0 1px 3px rgba(0,0,0,.08)!important;color:#3E82F7!important}\nbody.sb-sam .setscr aside button[aria-pressed] span[style*="font-weight: 700"]:not(.sgic){font-weight:600!important}\nbody.sb-sam .setscr aside > div span[style*="color: #FBB040"]{color:#1C1C1E!important;font-size:28px!important}\nbody.sb-sam .setscr input[type="text"]{background:#E4E4E9!important;border-radius:22px!important;color:#1C1C1E!important}\nbody.sb-sam .setscr main > div:first-child{color:#1C1C1E!important;font-size:30px!important}\nbody.sb-sam .setscr :is(.pnl,.glb,.glc,[class*="srow"]){background:#FFFFFF!important;border-radius:18px!important;clip-path:none!important;box-shadow:0 1px 2px rgba(0,0,0,.05)!important;color:#1C1C1E!important}\nbody.sb-sam:not(#x) .setscr .pill[aria-pressed="true"],body.sb-sam:not(#x) .setscr .pill[aria-checked="true"]{text-shadow:none!important;background:#3E82F7!important;color:#FFFFFF!important;box-shadow:none!important}\nbody.sb-sam .setscr .pill:not([aria-pressed="true"]):not([aria-checked="true"]){background:#F2F2F4!important;color:#1C1C1E!important;box-shadow:none!important}\nbody.sb-sam .setscr .pill,body.sb-sam .setscr .btn{border-radius:18px!important;clip-path:none!important}\nbody.sb-sam .setscr .sw2[aria-checked="true"]{background:#3E82F7!important}\nbody.sb-sam .setscr .sw2 .kn{color:#3E82F7!important}\nbody.sb-sam:not(#x) .setscr .btn-o{background:#3E82F7!important;color:#FFFFFF!important;text-shadow:none!important;box-shadow:0 1px 3px rgba(30,80,170,.25)!important;border-radius:20px!important}\nbody.sb-sam .setscr input[type="text"]{box-shadow:none!important;border:0!important}\nbody.sb-sam .setscr .sw2[aria-checked="false"]{background:#C7C7CC!important}\nbody.sb-sam .setscr input[type="range"]{accent-color:#3E82F7}\nbody.sb-sam .setscr [style*="color: #FFD08A"]{color:#3E82F7!important}\n/* 0.9.21 (#238): light icon sets stand out from a light map \u2014 tinted face, darker edge and shadow, dark icons; the active tab is always dark with white text */\nbody.ics-oneB .glr,body.ics-oneB .tab3,body.ics-oneB .jbbtn{background:linear-gradient(180deg,#E9EEF3,#D3DCE4)!important;color:var(--gd)!important;box-shadow:0 0 0 1.5px rgba(30,45,60,.32),inset 0 1px 0 #FFFFFF,inset 0 -2px 4px rgba(30,45,60,.12),0 6px 14px rgba(0,0,0,.32)!important}\nbody.ics-gom .glr,body.ics-gom .tab3,body.ics-gom .jbbtn{background:radial-gradient(circle at 35% 25%,#FBF8F0 0 25%,#E6E1D4 65%,#CFC8B7)!important;color:var(--gd)!important;box-shadow:0 0 0 1.5px rgba(80,65,40,.38),inset 0 -3px 5px rgba(80,65,40,.18),inset 0 2px 2px #FFFFFF,0 6px 14px rgba(0,0,0,.32)!important}\nbody.ics-oneC .glr,body.ics-oneC .tab3,body.ics-oneC .jbbtn{background:linear-gradient(180deg,rgba(214,226,236,.88),rgba(176,194,208,.84))!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:var(--gd)!important;box-shadow:0 0 0 1.5px rgba(255,255,255,.9),0 0 0 2.5px rgba(30,45,60,.34),inset 0 1px 0 #FFFFFF,0 8px 18px rgba(0,0,0,.30)!important}\nbody.ics-kinh .glr,body.ics-kinh .tab3,body.ics-kinh .jbbtn{background:linear-gradient(180deg,rgba(60,84,100,.72),rgba(24,40,52,.78))!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\nbody.ics-oneA header .glr{background:linear-gradient(160deg,#7D8C96,#46535C)!important}\n:is(.tab3,.tabmini){--gd:#1A4F8F}\nheader .glr{--gd:#3A4852}\n.glr{--gd:#0D5E57}\n.jbbtn{--gd:#9A3420}\nbody[class*="ics-"] .tabrow .tab3[aria-pressed="true"]{background:linear-gradient(180deg,#2A6CC0,#18498A)!important;color:#FFFFFF!important;text-shadow:none!important}\nbody.ics-neon .tabrow .tab3[aria-pressed="true"]{background:#4DA3FF!important;color:#04080E!important}\nbody.ics-toi .tabrow .tab3[aria-pressed="true"]{background:linear-gradient(180deg,#3A3E44,#2B2E33)!important;color:#7DBBFF!important;box-shadow:0 4px 0 #141619,0 0 0 2px #4DA3FF,0 6px 10px rgba(0,0,0,.45)!important}\nbody.ics-go .tabrow .tab3[aria-pressed="true"]{background:linear-gradient(180deg,#8A5A35,#6A4226)!important;color:#FFFFFF!important}\nbody.ics-den .tabrow .tab3[aria-pressed="true"]{background:radial-gradient(circle at 50% 40%,#1D3446,#0A1620)!important;color:#7DBBFF!important;box-shadow:inset 0 0 0 1.5px #4DA3FF,0 0 12px rgba(77,163,255,.6)!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #CFF6FF"],[style*="color: #DDF7FF"],[style*="color: #E6FAFF"]){color:#0B4F66!important;text-shadow:none!important}\nbody.bx-light .chip3{background:rgba(255,253,248,.94)!important;color:#22303A!important;box-shadow:0 0 0 1px rgba(40,50,60,.18),0 3px 8px rgba(0,0,0,.14)!important}\nbody.bx-light #tcspp [style*="background: #0E1C24"]{background:#FBF8F0!important;color:#22303A!important;box-shadow:inset 0 0 0 1px rgba(40,50,60,.14)}\nbody.bx-light .arrbar span{color:#3F4F5A}\nbody.bx-light .arrbar{color:#22303A}\nbody:is(.ics-oneB,.ics-gom,.ics-oneC,.ics-kimloai,.ics-datset) :is(.glr,.jbbtn,.tab3) svg :is([stroke="#FFFFFF"],[stroke="#fff"],[stroke="#E8F1F5"],[stroke="white"]){stroke:currentColor!important}\nbody:is(.ics-oneB,.ics-gom,.ics-oneC,.ics-kimloai,.ics-datset) :is(.glr,.jbbtn,.tab3) svg :is([fill="#FFFFFF"],[fill="#fff"],[fill="#E8F1F5"],[fill="white"]){fill:currentColor!important}\nbody:is(.ics-oneB,.ics-gom,.ics-oneC,.ics-kimloai,.ics-datset) :is(.glr,.jbbtn) svg[stroke="#FFFFFF"],body:is(.ics-oneB,.ics-gom,.ics-oneC,.ics-kimloai,.ics-datset) :is(.glr,.jbbtn) svg[fill="#FFFFFF"]{stroke:currentColor}\nbody.sb-light .setscr :is([style*="color: #FFD08A"],[style*="color: #FFE2A8"]){color:#A85A06!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #7BD88F"],[style*="color: #7CE38B"]),body.sb-light .setscr :is([style*="color: #7BD88F"],[style*="color: #7CE38B"],[style*="color: #6EE7A0"]){color:#1E7A3C!important}\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #FFD08A"],[style*="color: #FFE2A8"]){color:#A85A06!important}\nbody.sb-light .setscr :is([style*="color: #CFF6FF"],[style*="color: #DDF7FF"]){color:#0B4F66!important;text-shadow:none!important}\nbody:is(.ics-oneB,.ics-gom,.ics-oneC,.ics-kimloai,.ics-datset) .glr svg:is([stroke="#CFF6FF"],[stroke="#5FD4F0"]){stroke:currentColor!important}\n/* 0.9.22 (#241): Android WebView on Samsung (Mali GPU) draws backdrop-filter black or shifted on DeX \u2014 no real blur anywhere, fake glass only */\n*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n/* #247: the box classes (.pnl in K\xEDnh s\xE1ng / \u0110\u1EB7c) out-ranked the sign rule and drew a dark frame \u2014 an id rule wins over all of them */\n#tcdevpill.rdp-sign .aussign,#tcdevpill.rdp-sign .aussign *{color:#FFFFFF!important;text-shadow:none!important}\n#tcdevpill.rdp-sign,#tcdevpill.rdp-sign::before,#tcdevpill.rdp-sign::after{padding:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;outline:0!important;filter:none!important}\n/* 0.9.22 (#241): the chosen option must stand out in every look, and text must suit the C\xE0i \u0110\u1EB7t background */\nbody.fx-carbon .pill[aria-pressed="true"],body.fx-carbon .pill[aria-checked="true"]{background:linear-gradient(180deg,#F0473F,#B51E18)!important;color:#FFFFFF!important;text-shadow:none!important}\nbody.fx-goda .pill[aria-pressed="true"],body.fx-goda .pill[aria-checked="true"]{background:linear-gradient(180deg,#F2C778,#C48A2C)!important;color:#2A1A00!important;text-shadow:none!important;box-shadow:inset 0 0 0 2px #FFF3D6,0 3px 0 #5E3E22,0 5px 10px rgba(0,0,0,.4)!important}\nbody.fx-giay .pnl .pill[aria-pressed="true"],body.fx-giay .glb .pill[aria-pressed="true"],body.fx-giay .pnl .pill[aria-checked="true"],body.fx-giay .glb .pill[aria-checked="true"]{background:#FBB040!important;color:#2A1A00!important}\nbody.sb-light .setscr .pill[aria-pressed="true"],body.sb-light .setscr .pill[aria-checked="true"]{color:#2A1A00!important;text-shadow:none!important}\nbody.fx-carbon.sb-light .setscr .pill[aria-pressed="true"],body.fx-carbon.sb-light .setscr .pill[aria-checked="true"]{color:#FFFFFF!important}\nbody.sb-dark .setscr .pnl,body.sb-dark .setscr .glb,body.sb-dark .setscr .glc{color:#E8F1F5!important}\nbody.sb-dark .setscr [style*="color: #E8F1F5"],body.sb-dark .setscr [style*="color: #FFFFFF"]{color:#E8F1F5!important}\nbody.sb-dark .setscr [style*="color: #CFE6EE"],body.sb-dark .setscr [style*="color: #CFE3EA"],body.sb-dark .setscr [style*="color: #B9CCD6"]{color:#CFE3EA!important}\nbody.sb-dark .setscr [style*="color: #8FC3D3"],body.sb-dark .setscr [style*="color: #9AAAB2"],body.sb-dark .setscr [style*="color: #8FA9B6"],body.sb-dark .setscr .lbl{color:#9FB4C0!important}\nbody.fx-giay .pnl [style*="color: #CFF6FF"],body.fx-giay .glb [style*="color: #CFF6FF"],body.fx-giay .pnl [style*="color: #DDF7FF"],body.fx-giay .glb [style*="color: #DDF7FF"]{color:#0B4F66!important;text-shadow:none!important}\nbody.fx-giay .pnl [style*="color: #7BD88F"],body.fx-giay .glb [style*="color: #7BD88F"],body.fx-giay .pnl [style*="color: #7CE38B"],body.fx-giay .glb [style*="color: #7CE38B"]{color:#1E7A3C!important}\nbody.fx-giay.sb-dark .setscr .pill:not([aria-pressed="true"]):not([aria-checked="true"]),body.fx-giay.sb-dark .setscr .btn:not(.btn-o),body.fx-giay.sb-dark .setscr input{background:rgba(255,255,255,.10)!important;color:#E8F1F5!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22)!important}\nbody.sb-dark .setscr [style*="color: #CFF6FF"],body.sb-dark .setscr [style*="color: #DDF7FF"]{color:#CFF6FF!important}\nbody.sb-dark .setscr [style*="color: #7BD88F"],body.sb-dark .setscr [style*="color: #7CE38B"]{color:#7BD88F!important}\n/* 0.9.22 (#246): music bar following Tom\'s Jukebox */\n.jbpill.sk-jb .jbbtn{color:var(--jbbtn,#FFFFFF)!important}\n.jbpill.sk-jb .jbbtn svg [stroke="#FFFFFF"]{stroke:var(--jbbtn,#FFFFFF)}\n#tcbar.sk-jb{background:var(--jbbg)!important}\n#tcbar.sk-jb:not(.sk-jblight),#tcbar.sk-jb:not(.sk-jblight) [style*="color: #E8F1F5"],#tcbar.sk-jb:not(.sk-jblight) [style*="color: #FFFFFF"],#tcbar.sk-jb:not(.sk-jblight) [style*="color: #fff;"]{color:#F4F7F9!important}\n#tcbar.sk-jb:not(.sk-jblight) [style*="color: #CFE6EE"],#tcbar.sk-jb:not(.sk-jblight) [style*="color: #CFE3EA"],#tcbar.sk-jb:not(.sk-jblight) [style*="color: #B9CCD6"]{color:#DCE6EC!important}\n#tcbar.sk-jb:not(.sk-jblight) [style*="color: #8FC3D3"],#tcbar.sk-jb:not(.sk-jblight) [style*="color: #9AAAB2"],#tcbar.sk-jb:not(.sk-jblight) [style*="color: #8FA9B6"],#tcbar.sk-jb:not(.sk-jblight) [style*="color: #7FA8B8"]{color:#B8C8D2!important}\n#tcbar.sk-jb:not(.sk-jblight) [style*="color: #FBB040"]{color:#FBB040!important}\n#tcbar.sk-jblight,#tcbar.sk-jblight [style*="color: #E8F1F5"],#tcbar.sk-jblight [style*="color: #FFFFFF"],#tcbar.sk-jblight [style*="color: #fff;"]{color:#1B2A34!important;text-shadow:none!important}\n#tcbar.sk-jblight [style*="color: #9FB4C0"],#tcbar.sk-jblight [style*="color: #8FA9B6"],#tcbar.sk-jblight [style*="color: #8FC3D3"],#tcbar.sk-jblight [style*="color: #CFE6EE"]{color:#4F6B79!important}\n.jbpill.jbedge::before{content:"";position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;pointer-events:none;z-index:3;box-shadow:inset 0 0 0 2px var(--jbedge,#FBB040),0 0 10px var(--jbedge,#FBB040);animation:jbedge 3.2s ease-in-out infinite}\n@keyframes jbedge{0%,100%{opacity:.35}50%{opacity:1}}\nbody.fx-lite .jbpill.jbedge::before,.jbpill.jbedge.calm::before{animation:none;opacity:.7}\n/* 0.9.22: list rows in the music / radio / podcast panel on light boxes */\nbody.bx-light .pnl [style*="background: rgba(13,44,64,0.55)"]{background:rgba(255,255,255,.80)!important;box-shadow:0 0 0 1px rgba(40,50,60,.10)!important}\nbody.bx-light .pnl [style*="background: rgba(251,176,64,0.14)"]{background:rgba(251,176,64,.30)!important}\n/* 0.9.23 (#250/#258): the Samsung-style clock + weather bar */\n.samwx{transition:width .35s ease,height .35s ease,background-color .6s ease}\n.samwx .samwm{font-family:Bahnschrift,\'Barlow Semi Condensed\',sans-serif;font-weight:700;font-size:14px;letter-spacing:.5px;line-height:1;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;color:#FFFFFF}\n.samwx .samcar{color:#FBB040}\n.samwx .samwm-emb{color:#F4F8FC;text-shadow:0 -1px 0 rgba(255,255,255,.75),0 1px 0 #164E96,0 2px 0 #164E96,0 3px 4px rgba(0,0,0,.35)}\n.samwx .samwm-emb .samcar{color:#FFC25A;text-shadow:0 -1px 0 rgba(255,255,255,.6),0 1px 0 #8A4E06,0 2px 0 #8A4E06,0 3px 4px rgba(0,0,0,.35)}\n.samwx.sam-dark .samwm-emb{text-shadow:0 -1px 0 rgba(255,255,255,.35),0 1px 0 #061A33,0 2px 0 #061A33,0 3px 4px rgba(0,0,0,.5)}\n.samwx .samlogo{height:13px;width:auto;display:block;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25))}\n.samwx .samtag{position:absolute;left:22px;top:3px;z-index:2;background:#FBB040;color:#2A1A00;border-radius:7px;padding:2px 8px;font-family:Bahnschrift,\'Barlow Semi Condensed\',sans-serif;font-weight:700;font-size:11px;letter-spacing:.5px;box-shadow:0 2px 4px rgba(0,0,0,.25)}\n.samwx.sam-tagged .samL{padding-top:12px}\n.samwx .samwm-wo .samcar{text-shadow:0 1px 0 #7A3F00,0 0 3px rgba(60,25,0,.55)}\n.samwx .samvl{width:1px;height:26px;background:rgba(255,255,255,.45)}\n.samwx .samic{position:relative;flex-shrink:0;display:block;filter:drop-shadow(0 1px 1px rgba(0,0,0,.2))}\n.samwx .samsub{opacity:.95}\n.samwx.sam-dark .samsub{opacity:.88}\n.samwx .samL,.samwx .samR{text-shadow:0 1px 2px rgba(0,0,0,.18)}\n.samwx .samL:focus-visible,.samwx .samR:focus-visible{outline:2px solid #FFFFFF;outline-offset:-2px;border-radius:12px}\n/* 0.9.23 (#253): box backgrounds \u2014 solid colours, Tom sets how solid (80\u2013100 %) */\nbody.bx-light :is(.pnl,.glb,.glc,.jbpill,.nvb):not(.setscr):not(.setscr *){background:var(--bxW,rgba(255,255,255,.94))!important}\nbody.bx-light.bx-blue :is(.pnl,.glb,.glc,.jbpill,.nvb):not(.setscr):not(.setscr *){background:var(--bxB,rgba(221,236,255,.94))!important}\nbody.bx-light.bx-blue :is(.pnl,.glb,.glc,.jbpill,.nvb,.gl):not(.setscr):not(.setscr *) :is([style*="color: #E8F1F5"],[style*="color: #FFFFFF"],[style*="color: #fff;"]){color:#0C3D7A!important}\nbody.bx-grey :is(.pnl,.glb,.glc,.jbpill,.nvb):not(.setscr):not(.setscr *){background:var(--bxG,rgba(44,51,57,.94))!important;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 6px 16px rgba(0,0,0,.28)!important}\nbody.bx-grey .navchip,body.bx-grey .chiprow .pill,body.bx-grey .chip3{background:rgba(44,51,57,.96)!important;color:#EEF3F6!important}\n/* 0.9.23 (#251): the "\u0110ang ch\u1EA1y tr\xEAn" bar in Samsung looks; the address box is white (dark grey at night) */\nbody:not(#x) #tcdevpill.rdp:not(.rds-sign){border-radius:999px;color:#FFFFFF!important;text-shadow:none!important;box-shadow:0 4px 12px rgba(0,0,0,.22)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\nbody:not(#x) #tcdevpill.rdp::after,body:not(#x) #tcdevpill.rdp::before{display:none!important}\nbody:not(#x) #tcdevpill.rds-sign{box-shadow:none!important;background:transparent!important}\n#tcdevpill .rdlbl{font-size:13px;opacity:.88;white-space:nowrap}\n#tcdevpill .rdsub{font-size:12.5px;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nbody:not(#x) #tcdevpill.rdp{position:relative;overflow:hidden}\n#tcdevpill .rdname{font-size:20px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tcdevpill .rdic{flex-shrink:0}\n#tcdevpill .rdref{flex-shrink:0;background:#F2C230;color:#1B1B1B;font-weight:800;font-size:12px;padding:1px 6px;border-radius:4px;box-shadow:inset 0 0 0 1.5px #1B1B1B}\n#tcdevpill .rdlim{flex-shrink:0;width:52px;height:52px;font-size:19px!important;border-radius:50%;background:#FFFFFF;color:#111111;box-shadow:inset 0 0 0 5px #D7261E;display:flex;align-items:center;justify-content:center;font-weight:800;position:relative}\nbody:not(#x) #tcdevpill.rds-blue{background:#2F7FE0!important}\nbody:not(#x) #tcdevpill.rds-wblue{background:#FFFFFF!important;color:#0C3D7A!important;box-shadow:inset 0 0 0 2.5px #2F7FE0,0 4px 12px rgba(0,0,0,.18)!important}\nbody:not(#x) #tcdevpill.rds-wblue .rdic{color:#2F7FE0}\nbody:not(#x) #tcdevpill.rds-wblue .rdlbl{color:#4F6B79;opacity:1}\nbody:not(#x) #tcdevpill.rds-stuck{background:#1F64BD!important;height:30px!important;border-radius:0 0 18px 18px!important;position:absolute!important;left:22px;top:50px;z-index:-1;padding-top:8px!important;box-sizing:content-box}\nbody:not(#x) #tcdevpill.rds-stuck .rdname{font-size:13.5px}\nbody.rd-stuck .tabrow{top:102px!important}\n/* 0.9.25 (#296): M\u1EABu A \u2014 the stuck road strip hangs from the real bottom of the 72 px clock bar, as wide as the bar; tabs and panels move down */\nbody.lay-a:not(#x) #tcdevpill.rds-stuck{top:64px!important;left:22px!important;width:var(--stkW,600px)!important;max-width:none!important;height:30px!important;padding:8px 18px 0!important;box-sizing:content-box!important;justify-content:flex-start!important}\nbody.lay-a.rd-stuck:not(#x) .tabrow{top:130px!important}\nbody.lay-a.rd-stuck:not(#x) :is(section[aria-label="Workspace"],section[aria-label="H\xE0nh Tr\xECnh"],section[aria-label="Road Trip"]){top:174px!important}\nbody.lay-a.rd-stuck:not(#x) button.pill.glb[style*="top: 140px"]{top:176px!important}\nbody:not(#x) #tcdevpill.rds-type{background:#1F5FAE!important;box-shadow:inset 0 0 0 2px #FFFFFF,0 4px 12px rgba(0,0,0,.22)!important;border-radius:12px!important}\nbody:not(#x) #tcdevpill.rds-type.rdt-fwy{background:#0E6B3A!important}\nbody:not(#x) #tcdevpill.rds-type.rdt-tour{background:#7A4A25!important}\nbody:not(#x) #tcdevpill.rds-glass{background:rgba(47,127,224,.62)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.55),inset 0 1px 0 rgba(255,255,255,.6),0 4px 12px rgba(0,0,0,.18)!important}\nbody:not(#x) #tcdevpill.rds-txt{background:transparent!important;box-shadow:none!important}\nbody:not(#x) #tcdevpill.rds-txt{color:#FFFFFF!important}\nbody:not(#x) #tcdevpill.rds-txt .rdname{font-size:18px;text-shadow:0 0 3px #0B1A24,0 0 3px #0B1A24,0 1px 2px #0B1A24}\nbody:not(#x) #tcdevpill.rds-txt .rdlbl,body:not(#x) #tcdevpill.rds-txt .rdic{text-shadow:0 0 3px #0B1A24,0 0 3px #0B1A24;filter:drop-shadow(0 0 2px #0B1A24)}\nbody:not(#x) #tcdevpill.rds-speed{background:#2F7FE0!important}\nbody:not(#x) #tcdevpill.rdp:not(.rds-sign){transition:background-color .8s ease}\nbody:not(#x) #tcdevpill.rdp.rdh1{background:#E8862A!important}\nbody:not(#x) #tcdevpill.rdp.rdh2{background:#D7262E!important}\nbody:not(#x) #tcdevpill.rds-dark{background:#26323C!important;color:#F2F6F8!important;box-shadow:inset 0 0 0 2px #2F7FE0,0 4px 12px rgba(0,0,0,.25)!important}\nbody:not(#x) #tcdevpill.rds-dark .rdic{color:#5FA2F0}\nbody:not(#x) #tcdevpill.rdn.rds-blue,body:not(#x) #tcdevpill.rdn.rds-speed,body:not(#x) #tcdevpill.rdn.rds-stuck{background:#123A6B!important;color:#EDE6D6!important;box-shadow:inset 0 0 0 1.5px #3D8EF0,0 4px 12px rgba(0,0,0,.3)!important}\nbody:not(#x) #tcdevpill.rdn.rds-wblue{background:#2E363D!important;color:#EEF3F6!important}\nbody:not(#x) #tcdevpill.rdn.rds-wblue .rdlbl{color:#B9C6CE}\nbody:not(#x) .pnl.glb.gobox{background:#FFFFFF!important;color:#14232D!important;box-shadow:0 2px 8px rgba(0,0,0,.22),0 0 0 1px rgba(20,40,60,.08)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-radius:999px!important}\nbody:not(#x) .pnl.glb.gobox input{background:transparent!important;color:#14232D!important;box-shadow:none!important}\nbody:not(#x) .pnl.glb.gobox input::placeholder{color:#5B6B75!important}\nbody:not(#x) .pnl.glb.gobox .btn:not(.btn-o){background:transparent!important;color:#1B2A34!important;box-shadow:none!important}\nbody:not(#x) .pnl.glb.gobox .btn-o{border-radius:999px!important}\nbody.sam-night:not(#x) .pnl.glb.gobox{background:#2E363D!important;color:#EEF3F6!important;box-shadow:0 2px 8px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.12)!important}\nbody.sam-night:not(#x) .pnl.glb.gobox input{color:#EEF3F6!important}\nbody.sam-night:not(#x) .pnl.glb.gobox input::placeholder{color:#B9C6CE!important}\nbody.sam-night:not(#x) .pnl.glb.gobox .btn:not(.btn-o){color:#E8F1F5!important}\n/* 0.9.25 (#276): phone forces dark mode \u2192 address box dark grey like at night (white would be repainted black) */\nbody.dk-forced:not(#x) .pnl.glb.gobox{background:#2E363D!important;color:#EEF3F6!important;box-shadow:0 2px 8px rgba(0,0,0,.35),0 0 0 1px rgba(255,255,255,.12)!important}\nbody.dk-forced:not(#x) .pnl.glb.gobox input{color:#EEF3F6!important}\nbody.dk-forced:not(#x) .pnl.glb.gobox input::placeholder{color:#B9C6CE!important}\nbody.dk-forced:not(#x) .pnl.glb.gobox .btn:not(.btn-o){color:#E8F1F5!important}\n/* 0.9.23 (#256): the music bar in Samsung blue (navy at night, like the clock bar) */\nbody:not(#x) #tcbar.sk-sam{background:#2F7FE0!important;color:#FFFFFF!important;box-shadow:0 6px 16px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.2)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\nbody:not(#x) #tcbar.sk-sam.sk-sam-n{background:#123A6B!important;color:#EDE6D6!important}\nbody:not(#x) #tcbar.sk-sam.sk-sam-e{background:#0F2F57!important;box-shadow:inset 0 0 0 2px #3D8EF0,0 6px 16px rgba(0,0,0,.3)!important}\nbody:not(#x) #tcbar.sk-sam::after,body:not(#x) #tcbar.sk-sam::before{display:none!important}\nbody:not(#x) #tcbar.sk-sam [style*="color"]:not(button):not(.jbknob){color:inherit!important;text-shadow:none!important}\nbody:not(#x) #tcbar.sk-sam [style*="color: #8FC3D3"],body:not(#x) #tcbar.sk-sam [style*="color: #CFE6EE"]{opacity:.9}\nbody:not(#x) #tcbar.sk-sam .jbtrk{background:rgba(255,255,255,.3)!important}\nbody:not(#x) #tcbar.sk-sam .jbbtn{background:radial-gradient(circle at 38% 28%,#5B83AA,#345678 58%,#24425F)!important;color:#FFFFFF!important;border:0!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.35),inset 0 -3px 5px rgba(0,0,0,.25),0 3px 6px rgba(0,0,0,.3)!important}\nhtml.tcn body:not(#x) #tcbar.sk-sam .jbbtn{background:radial-gradient(circle at 38% 28%,#3D5F82,#223850 58%,#162840)!important}\nbody:not(#x) #tcbar.sk-sam.sk-sam-n .jbbtn{background:radial-gradient(circle at 38% 28%,#3D5F82,#223850 58%,#162840)!important;color:#FFFFFF!important}\nbody:not(#x) #tcbar.sk-sam .jbbtn svg [fill="#FBB040"],body:not(#x) #tcbar.sk-sam .jbbtn svg [fill="#FFFFFF"],body:not(#x) #tcbar.sk-sam .jbbtn svg [fill="#E8F1F5"]{fill:currentColor}\nbody:not(#x) #tcbar.sk-sam .jbbtn svg [stroke="#FBB040"],body:not(#x) #tcbar.sk-sam .jbbtn svg [stroke="#FFFFFF"],body:not(#x) #tcbar.sk-sam .jbbtn svg [stroke="#E8F1F5"]{stroke:currentColor}\nbody:not(#x) #tcbar.sk-sam [role="group"] button{color:inherit!important;border-radius:999px!important;padding:1px 7px!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.5)!important;text-decoration:none!important}\nbody:not(#x) #tcbar.sk-sam [role="group"] button[aria-pressed="true"]{background:#FBB040!important;color:#2A1A00!important;box-shadow:none!important}\nbody:not(#x) #tcbar.sk-sam.sk-sam-n [role="group"] button[aria-pressed="true"]{background:#FBB040!important;color:#2A1A00!important}\nbody:not(#x) #tcbar.sk-sam .jbcov{box-shadow:0 0 0 2px rgba(255,255,255,.65)!important}\n/* 0.9.23 (#255): speed panels */\n#tcspp .spsam{position:relative;width:96px;height:96px;border:0;border-radius:50%;color:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 4px 10px rgba(0,0,0,.28)}\n#tcspp .splim{position:absolute;left:-14px;top:-10px;width:40px;height:40px;border-radius:50%;background:#FFFFFF;color:#111111;box-shadow:inset 0 0 0 4px #D7261E,0 2px 6px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800}\n#tcspp .spau{display:flex;align-items:center;gap:10px;padding:10px 12px;border:0;border-radius:18px;cursor:pointer;font-family:inherit}\n#tcspp .spausign{width:52px;height:52px;border-radius:50%;background:#FFFFFF;color:#111111;box-shadow:inset 0 0 0 6px #D7261E;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800}\n#tcspp .sparc{position:relative;padding:4px 6px 6px;border:0;border-radius:20px;cursor:pointer;font-family:inherit}\n#tcspp .spmin{border:0;background:transparent;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;align-items:flex-end;color:#14232D;text-shadow:0 0 3px #FFFFFF,0 0 3px #FFFFFF,0 0 6px #FFFFFF}\nbody.sam-night #tcspp .spmin{color:#FFFFFF;text-shadow:0 0 3px #0B1A24,0 0 3px #0B1A24,0 0 6px #0B1A24}\n#tcspp .spschool{display:flex;flex-direction:column;align-items:center;gap:1px;background:#F5C518;color:#2A2000;border-radius:14px;padding:6px 12px;box-shadow:0 3px 8px rgba(0,0,0,.25)}\n#tcspp .spstats{background:#FFFFFF;color:#14232D;border-radius:12px;padding:6px 10px;font-size:12px;font-weight:600;white-space:nowrap;box-shadow:0 3px 8px rgba(0,0,0,.2)}\nbody.sam-night #tcspp .spstats{background:#2E363D;color:#EEF3F6}\n#tcspp .spcmp{display:flex;align-items:center;gap:6px;background:#FFFFFF;color:#14232D;border-radius:999px;padding:3px 10px 3px 3px;box-shadow:0 3px 8px rgba(0,0,0,.2)}\nbody.sam-night #tcspp .spcmp{background:#2E363D;color:#EEF3F6}\n/* 0.9.23 (#252/#256): every round button in the Samsung blue N\u1ED5i 3D */\nbody.ics-oneA .glr,body.ics-oneA header .glr{--g:#3778E0;--gd:#1F5FAE;background:linear-gradient(160deg,#3778E0,#1F5FAE)!important;color:#FFFFFF!important}\nbody.ics-oneA .glr svg [stroke]:not([stroke="none"]){stroke:currentColor}\nbody.ics-oneA .glr[aria-label^="Tho\xE1t"]{color:#FFE1E1!important}\nbody.ics-oneA .asb .asball{background:radial-gradient(circle at 34% 26%,#5AA0F0 0,#2F7FE0 45%,#1F5FAE 100%)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -3px 6px rgba(0,0,0,.25),0 6px 14px rgba(0,0,0,.3)!important}\nbody.ics-oneA .asb .asmic{fill:#FFFFFF;stroke:#FFFFFF}\nbody.ics-oneA .asb .asmicl{stroke:#FFFFFF}\nbody.ics-oneA.sam-night .glr,body.ics-oneA.sam-night header .glr{background:linear-gradient(160deg,#2C5C99,#123A6B)!important}\nbody.ics-oneA.sam-night .asb .asball{background:radial-gradient(circle at 34% 26%,#3A6CAA 0,#1C4C88 45%,#123A6B 100%)!important}\n/* 0.9.23 (#254): layout presets in arrange mode */\n.arrbar .arrpresets{position:absolute;left:0;right:0;bottom:calc(100% + 8px);display:flex;flex-wrap:wrap;gap:6px;padding:10px;border-radius:16px;background:#FFFFFF;box-shadow:0 8px 24px rgba(0,0,0,.3)}\n.arrbar .arrpresets .btn{height:38px;font-size:13px}\n.arrbar .arrslots{width:100%;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;color:#33414C;margin-top:4px}\n/* ===== 0.9.25 ===== */\n/* #279: quick chips (Nh\xE0, Ch\u1ED7 L\xE0m, Xe \u0110\u1EADu, C\xE2y X\u0103ng\u2026), the \u25BE button and the route chips look like the tab buttons \u2014 blue 3D, white text; emoji keep their colours */\nbody:not(#x):not(#y) :is(#tcchiprow,#tcchipall,#tcnavchips) :is(.pill,.chip3,.navchip,.chipmore,button):not([aria-pressed="true"]),body:not(#x):not(#y) .chipmore{background:linear-gradient(160deg,#3E82F7,#1A4F8F)!important;color:#FFFFFF!important;text-shadow:0 1px 1px rgba(0,0,0,.25)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -3px 6px rgba(0,0,0,.25),0 5px 10px rgba(0,0,0,.28)!important;border:0!important;filter:none!important;opacity:1!important}\nbody:not(#x):not(#y) :is(#tcchiprow,#tcchipall,#tcnavchips) :is(.pill,.chip3,.navchip,button)[aria-pressed="true"]{background:linear-gradient(180deg,#2A6CC0,#163F73)!important;color:#FFFFFF!important;box-shadow:inset 0 3px 6px rgba(0,0,0,.35),0 0 0 2px rgba(255,255,255,.8),0 4px 8px rgba(0,0,0,.25)!important}\nbody:not(#x):not(#y) :is(#tcchiprow,#tcchipall,#tcnavchips) :is(.pill,.chip3,.navchip,.chipmore,button) *{color:inherit}\nbody.dk-forced:not(#x):not(#y) :is(#tcchiprow,#tcchipall,#tcnavchips) :is(.pill,.chip3,.navchip,.chipmore,button){filter:none!important}\n/* #297: Bi\u1EC3n \u0111\u01B0\u1EDDng \xDAc a little bigger in M\u1EABu A */\nbody.lay-a #tcdevpill.rdp-sign .aussign{padding:8px 16px!important;border-radius:8px!important}\n/* road style "Ch\u1EC9 c\xF3 ch\u1EEF": dark text with a white halo by day (light map), white text at night */\nbody:not(.sam-night):not(#x) #tcdevpill.rds-txt,body:not(.sam-night):not(#x) #tcdevpill.rds-txt :is(.rdname,.rdlbl,.rdsub,.rdic){color:#0C2D4A!important;text-shadow:0 0 3px #FFFFFF,0 0 3px #FFFFFF,0 0 6px rgba(255,255,255,.9)!important;filter:none!important}\n\n/* #290: C\u1EE1 s\u1ED1 t\u1ED1c \u0111\u1ED9 slider scales the number in the speed panel */\n#tcspp .spv{display:inline-block;transform:scale(var(--spk,1));transform-origin:50% 60%}\n/* #289: Ki\u1EC3u s\u1ED1 t\u1ED1c \u0111\u1ED9 \u2014 the number in the speed panel; the panel colour (red when too fast) stays */\nbody.sps-led #tcspp .spv{font-family:\'Courier New\',monospace!important;font-style:italic;letter-spacing:2px}\nbody.sps-rally #tcspp .spv{font-family:\'Chakra Petch\',sans-serif!important;font-style:italic;letter-spacing:-1px}\nbody.sps-retro #tcspp .spv{font-family:Georgia,\'Times New Roman\',serif!important}\nbody.sps-minimal #tcspp .spv{font-weight:300!important}\nbody.sps-au #tcspp .spv{font-family:Overpass,sans-serif!important;font-weight:800!important}\nbody.sps-oneui3d #tcspp .spv{text-shadow:0 1px 0 rgba(220,235,255,.9),0 2px 0 rgba(170,200,240,.9),0 3px 0 rgba(120,160,220,.9),0 4px 0 rgba(80,120,190,.9),0 7px 9px rgba(0,0,0,.4)!important}\nbody.sps-glass3d #tcspp .spv{background:linear-gradient(180deg,#FFFFFF 0%,#EAF4FF 45%,#B9D8FF 55%,#FFFFFF 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(1px 2px 0 rgba(0,40,90,.35)) drop-shadow(2px 5px 6px rgba(0,0,0,.35))}\nbody.sps-metal #tcspp .spv{font-family:Bahnschrift,\'Barlow Semi Condensed\',sans-serif!important;background:repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 1px,rgba(0,0,0,.06) 1px 3px),linear-gradient(180deg,#FFFFFF 0%,#D9E2E8 40%,#8C9AA5 52%,#C9D3DA 70%,#F2F6F8 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 2px 1px rgba(0,0,0,.45))}\nbody.sps-led3d #tcspp .spv{font-family:\'Courier New\',monospace!important;font-style:italic;letter-spacing:2px;color:#B6FFC4!important;text-shadow:0 0 6px rgba(123,255,154,.9),0 0 14px rgba(123,255,154,.5)!important;transform:perspective(180px) rotateX(22deg) scale(var(--spk,1))}\nbody.sps-emboss #tcspp .spv{color:rgba(255,255,255,.9)!important;text-shadow:-1px -1px 0 rgba(255,255,255,.55),1px 1px 0 rgba(0,0,0,.5),2px 2px 3px rgba(0,0,0,.35)!important}\nbody.sps-gauge3d #tcspp :is(.spsam,.spau,.spmin){box-shadow:0 0 0 3px #E3E8EC,0 0 0 5px #7D8A94,0 0 0 7px #C9D1D7,inset 0 5px 12px rgba(0,0,0,.45),inset 0 -2px 4px rgba(255,255,255,.25),0 8px 16px rgba(0,0,0,.35)!important}\nbody.sps-gauge3d #tcspp .spv{text-shadow:0 2px 3px rgba(0,0,0,.5)!important}\n\n/* #294: music bar shapes and new looks */\nbody:not(#x) #tcbar.mps-pillc .jbcov{width:44px;height:44px}\nbody:not(#x) #tcbar.mps-pillc .jbcov > :not(.jbdot){width:44px!important;height:44px!important}\nbody:not(#x) #tcbar.mps-pillc span[style*="font-size: 15px"]{font-size:14px!important}\nbody:not(#x) #tcbar.mps-card{border-radius:24px!important}\nbody:not(#x) #tcbar.mps-card .jbcov{width:92px;height:92px;border-radius:16px}\nbody:not(#x) #tcbar.mps-card .jbcov > :not(.jbdot){width:92px!important;height:92px!important;border-radius:16px!important;animation:none!important}\nbody:not(#x) #tcbar.mps-card .jbcov img{border-radius:16px}\nbody:not(#x) #tcbar.mps-card span[style*="font-size: 15px"]{font-size:18px!important}\nbody:not(#x) #tcbar.mps-vinyl .jbcov{width:66px;height:66px;box-shadow:0 0 0 2px rgba(255,255,255,.6),0 4px 10px rgba(0,0,0,.35)!important}\nbody:not(#x) #tcbar.mps-vinyl .jbcov > :not(.jbdot){width:66px!important;height:66px!important}\nbody:not(#x) #tcbar.mps-vinyl .jbcov::after{content:"";position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:50%;pointer-events:none;background:repeating-radial-gradient(circle at 50% 50%,rgba(0,0,0,.0) 0 3px,rgba(0,0,0,.22) 3px 4px),radial-gradient(circle at 50% 50%,transparent 0 30%,rgba(0,0,0,.35) 31% 100%);mix-blend-mode:multiply}\nbody:not(#x) #tcbar.sk-sam.skx-oneui3d{background:linear-gradient(180deg,#5A9CF4,#1F5FAE)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -4px 8px rgba(0,0,0,.25),0 8px 18px rgba(0,0,0,.3)!important}\nbody:not(#x) #tcbar.sk-sam.skx-lglass,body:not(#x) #tcbar.sk-lglass{background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(236,243,250,.86))!important;color:#14232D!important;box-shadow:inset 0 1px 0 #FFFFFF,0 0 0 1px rgba(20,40,60,.12),0 8px 18px rgba(0,0,0,.22)!important}\nbody:not(#x) #tcbar:is(.skx-lglass,.sk-lglass) [style*="color"]:not(button):not(.jbknob){color:#14232D!important;text-shadow:none!important}\nbody:not(#x) #tcbar:is(.skx-lglass,.sk-lglass) .jbbtn{background:#2F7FE0!important;color:#FFFFFF!important}\nbody:not(#x) #tcbar:is(.skx-lglass,.sk-lglass) .jbtrk{background:rgba(20,40,60,.18)!important}\nbody:not(#x) #tcbar:is(.skx-lglass,.sk-lglass) [role="group"] button{box-shadow:inset 0 0 0 1px rgba(20,40,60,.35)!important}\nbody:not(#x) #tcbar:is(.skx-lglass,.sk-lglass) [role="group"] button[aria-pressed="true"]{background:#2F7FE0!important;color:#FFFFFF!important}\nbody:not(#x) #tcbar.sk-sam.skx-carbon,body:not(#x) #tcbar.sk-carbon{background:repeating-linear-gradient(45deg,#3A4046 0 4px,#30353A 4px 8px)!important;color:#F2F4F6!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 0 0 1px #59636B,0 8px 18px rgba(0,0,0,.35)!important}\nbody:not(#x) #tcbar.sk-sam.skx-sunset,body:not(#x) #tcbar.sk-sunset{background:linear-gradient(90deg,#FF7E5F,#C2477F 55%,#5B3A92)!important;color:#FFFFFF!important}\nbody:not(#x) #tcbar.sk-sam.skx-sunset .jbbtn,body:not(#x) #tcbar.sk-sunset .jbbtn{color:#B2457E!important}\n\n/* #298: six 3D looks shared by the clock bar, the road bar and the address box (C\xE0i \u0110\u1EB7t \u203A Giao Di\u1EC7n \u203A Ki\u1EC3u 3D h\xE0ng tr\xEAn c\xF9ng) */\nbody[class*="tl-ck-"]:not(.tl-ck-flat):not(#x):not(#y) .samwx{overflow:hidden}\nbody[class*="tl-ck-"]:not(.tl-ck-flat):not(#x):not(#y) .samwx::after{content:"";display:block!important;position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;pointer-events:none;z-index:0}\nbody.tl-ck-oneui3d:not(#x):not(#y) .samwx{box-shadow:inset 0 2px 0 rgba(255,255,255,.38),inset 0 -4px 8px rgba(0,0,0,.22),0 8px 18px rgba(0,0,0,.30)!important}\nbody.tl-ck-oneui3d:not(#x):not(#y) .samwx::after{background:linear-gradient(180deg,rgba(255,255,255,.20),rgba(255,255,255,0) 46%)!important}\nbody.tl-ck-glass3d:not(#x):not(#y) .samwx{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55),inset 0 -3px 6px rgba(0,0,0,.12),0 10px 22px rgba(0,0,0,.28)!important}\nbody.tl-ck-glass3d:not(#x):not(#y) .samwx::after{background:linear-gradient(180deg,rgba(255,255,255,.46) 0%,rgba(255,255,255,.14) 47%,rgba(255,255,255,0) 53%)!important}\nbody.tl-ck-puffy:not(#x):not(#y) .samwx{box-shadow:inset 0 4px 8px rgba(255,255,255,.30),inset 0 -7px 12px rgba(0,0,0,.26),0 12px 20px rgba(0,0,0,.28)!important}\nbody.tl-ck-puffy:not(#x):not(#y) .samwx::after{background:radial-gradient(120% 95% at 50% 0%,rgba(255,255,255,.38),rgba(255,255,255,0) 62%)!important}\nbody.tl-ck-metal:not(#x):not(#y) .samwx{box-shadow:inset 0 0 0 2px rgba(222,230,236,.85),inset 0 1px 0 #FFFFFF,0 8px 16px rgba(0,0,0,.30)!important}\nbody.tl-ck-metal:not(#x):not(#y) .samwx::after{background:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 1px,rgba(0,0,0,.05) 1px 3px),linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,0) 50%,rgba(0,0,0,.12))!important}\nbody.tl-ck-frame:not(#x):not(#y) .samwx{box-shadow:0 0 0 3px rgba(255,255,255,.92),0 0 0 5px rgba(20,60,110,.55),0 9px 16px rgba(0,0,0,.30)!important}\nbody.tl-ck-frame:not(#x):not(#y) .samwx::after{background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0) 50%)!important}\nbody.tl-ck-glow:not(#x):not(#y) .samwx{box-shadow:0 0 0 2px #8CCBFF,0 0 14px rgba(95,180,255,.85),0 0 30px rgba(95,180,255,.40)!important}\nbody.tl-ck-glow:not(#x):not(#y) .samwx::after{background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 50%)!important}\nbody[class*="tl-rd-"]:not(.tl-rd-flat):not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt){overflow:hidden}\nbody[class*="tl-rd-"]:not(.tl-rd-flat):not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt)::after{content:"";display:block!important;position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;pointer-events:none;z-index:0}\nbody.tl-rd-oneui3d:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt){box-shadow:inset 0 2px 0 rgba(255,255,255,.38),inset 0 -4px 8px rgba(0,0,0,.22),0 8px 18px rgba(0,0,0,.30)!important}\nbody.tl-rd-oneui3d:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt)::after{background:linear-gradient(180deg,rgba(255,255,255,.20),rgba(255,255,255,0) 46%)!important}\nbody.tl-rd-glass3d:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt){box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55),inset 0 -3px 6px rgba(0,0,0,.12),0 10px 22px rgba(0,0,0,.28)!important}\nbody.tl-rd-glass3d:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt)::after{background:linear-gradient(180deg,rgba(255,255,255,.46) 0%,rgba(255,255,255,.14) 47%,rgba(255,255,255,0) 53%)!important}\nbody.tl-rd-puffy:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt){box-shadow:inset 0 4px 8px rgba(255,255,255,.30),inset 0 -7px 12px rgba(0,0,0,.26),0 12px 20px rgba(0,0,0,.28)!important}\nbody.tl-rd-puffy:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt)::after{background:radial-gradient(120% 95% at 50% 0%,rgba(255,255,255,.38),rgba(255,255,255,0) 62%)!important}\nbody.tl-rd-metal:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt){box-shadow:inset 0 0 0 2px rgba(222,230,236,.85),inset 0 1px 0 #FFFFFF,0 8px 16px rgba(0,0,0,.30)!important}\nbody.tl-rd-metal:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt)::after{background:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 1px,rgba(0,0,0,.05) 1px 3px),linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,0) 50%,rgba(0,0,0,.12))!important}\nbody.tl-rd-frame:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt){box-shadow:0 0 0 3px rgba(255,255,255,.92),0 0 0 5px rgba(20,60,110,.55),0 9px 16px rgba(0,0,0,.30)!important}\nbody.tl-rd-frame:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt)::after{background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0) 50%)!important}\nbody.tl-rd-glow:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt){box-shadow:0 0 0 2px #8CCBFF,0 0 14px rgba(95,180,255,.85),0 0 30px rgba(95,180,255,.40)!important}\nbody.tl-rd-glow:not(#x):not(#y) #tcdevpill.rdp:not(.rds-sign):not(.rds-txt)::after{background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 50%)!important}\nbody[class*="tl-go-"]:not(.tl-go-flat):not(#x):not(#y) .pnl.glb.gobox{overflow:hidden}\nbody[class*="tl-go-"]:not(.tl-go-flat):not(#x):not(#y) .pnl.glb.gobox::after{content:"";display:block!important;position:absolute;top: 0; right: 0; bottom: 0; left: 0;border-radius:inherit;pointer-events:none;z-index:0}\nbody.tl-go-oneui3d:not(#x):not(#y) .pnl.glb.gobox{box-shadow:inset 0 2px 0 rgba(255,255,255,.38),inset 0 -4px 8px rgba(0,0,0,.22),0 8px 18px rgba(0,0,0,.30)!important}\nbody.tl-go-oneui3d:not(#x):not(#y) .pnl.glb.gobox::after{background:linear-gradient(180deg,rgba(255,255,255,.20),rgba(255,255,255,0) 46%)!important}\nbody.tl-go-glass3d:not(#x):not(#y) .pnl.glb.gobox{box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55),inset 0 -3px 6px rgba(0,0,0,.12),0 10px 22px rgba(0,0,0,.28)!important}\nbody.tl-go-glass3d:not(#x):not(#y) .pnl.glb.gobox::after{background:linear-gradient(180deg,rgba(255,255,255,.46) 0%,rgba(255,255,255,.14) 47%,rgba(255,255,255,0) 53%)!important}\nbody.tl-go-puffy:not(#x):not(#y) .pnl.glb.gobox{box-shadow:inset 0 4px 8px rgba(255,255,255,.30),inset 0 -7px 12px rgba(0,0,0,.26),0 12px 20px rgba(0,0,0,.28)!important}\nbody.tl-go-puffy:not(#x):not(#y) .pnl.glb.gobox::after{background:radial-gradient(120% 95% at 50% 0%,rgba(255,255,255,.38),rgba(255,255,255,0) 62%)!important}\nbody.tl-go-metal:not(#x):not(#y) .pnl.glb.gobox{box-shadow:inset 0 0 0 2px rgba(222,230,236,.85),inset 0 1px 0 #FFFFFF,0 8px 16px rgba(0,0,0,.30)!important}\nbody.tl-go-metal:not(#x):not(#y) .pnl.glb.gobox::after{background:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 1px,rgba(0,0,0,.05) 1px 3px),linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,0) 50%,rgba(0,0,0,.12))!important}\nbody.tl-go-frame:not(#x):not(#y) .pnl.glb.gobox{box-shadow:0 0 0 3px rgba(255,255,255,.92),0 0 0 5px rgba(20,60,110,.55),0 9px 16px rgba(0,0,0,.30)!important}\nbody.tl-go-frame:not(#x):not(#y) .pnl.glb.gobox::after{background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0) 50%)!important}\nbody.tl-go-glow:not(#x):not(#y) .pnl.glb.gobox{box-shadow:0 0 0 2px #8CCBFF,0 0 14px rgba(95,180,255,.85),0 0 30px rgba(95,180,255,.40)!important}\nbody.tl-go-glow:not(#x):not(#y) .pnl.glb.gobox::after{background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 50%)!important}\nbody.tl-go-glow:not(#x):not(#y) .pnl.glb.gobox{box-shadow:0 0 0 2px #FBB040,0 0 14px rgba(251,176,64,.7),0 0 28px rgba(251,176,64,.3)!important}\nbody[class*="tl-go-"]:not(.tl-go-flat):not(#x):not(#y) .pnl.glb.gobox > *{position:relative;z-index:1}\nbody[class*="tl-go-"]:not(.tl-go-flat):not(#x):not(#y) .pnl.glb.gobox .btn-o{clip-path:none!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.55),inset 0 -3px 6px rgba(0,0,0,.22),0 4px 9px rgba(0,0,0,.28)!important;background-image:linear-gradient(180deg,#FFC766,#F29A1E)!important}\nbody[class*="tl-rd-"]:not(.tl-rd-flat):not(#x):not(#y) #tcdevpill .rdsam{z-index:1}\n</style>\n</helmet>\n<div onPointerDown="{{touch}}" style="position: relative; width: {{rootW}}; height: {{rootH}}; overflow: hidden; background: {{rootBg}}; color: #E8F1F5; font-family: \'Chakra Petch\', \'Segoe UI\', system-ui, sans-serif">\n\n  <!-- ===== thanh demo (kh\xF4ng thu\u1ED9c app) ===== -->\n  <nav data-demo="1" aria-label="Ch\u1ECDn m\xE0n h\xECnh b\u1EA3n m\u1EABu" style="position: absolute; left: 0; right: 0; top: 0; height: 40px; display: flex; align-items: center; gap: 6px; padding: 0 10px; background: #0A1E2C; border-bottom: 1px solid rgba(95,212,240,0.35); z-index: 50">\n    <span style="font-size: 12px; font-weight: 700; color: #FBB040; letter-spacing: 1px; margin-right: 4px">B\u1EA2N M\u1EAAU</span>\n    <sc-for list="{{scrBtns}}" as="b" hint-placeholder-count="7"><button onClick="{{b.pick}}" aria-pressed="{{b.on}}" class="pill" style="height: 28px; font-size: 12px; background: {{b.bg}}; color: {{b.fg}}">{{b.label}}</button></sc-for>\n    <span style="margin-left: auto"></span>\n    <button onClick="{{toggleDrive}}" aria-pressed="{{drivePressed}}" class="pill" style="height: 28px; font-size: 12px; background: {{driveBg}}; color: {{driveFg}}">{{driveLabel}}</button>\n    <button onClick="{{simCall}}" class="pill" style="height: 28px; font-size: 12px; background: #0D2C40; color: #CFF6FF">G\u1ECDi Th\u1EED</button>\n    <button onClick="{{openList}}" class="pill" style="height: 28px; font-size: 12px; background: #0D2C40; color: #CFF6FF">Danh S\xE1ch 32 M\u1EE5c</button>\n    <button onClick="{{restart}}" class="pill" style="height: 28px; font-size: 12px; background: #0D2C40; color: #CFF6FF">M\u1EDF L\u1EA1i App</button>\n  </nav>\n\n  <!-- ===== m\xE0n h\xECnh app (1280 x 680) ===== -->\n  <div style="position: absolute; left: 0; top: {{appTop}}px; width: {{appW}}; height: {{appH}}; overflow: hidden; background: {{appBg}}">\n\n    <sc-if value="{{opaqueBg}}" hint-placeholder-val="{{ false }}"><div aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: radial-gradient(ellipse at 70% 0%, #1A4A6A, #0D2C40 70%)"></div></sc-if>\n    <!-- ========== 1. M\xC0N H\xCCNH CH\xCDNH ========== -->\n    <sc-if value="{{isHome}}" hint-placeholder-val="{{ true }}">\n      <svg data-demo="1" aria-hidden="true" viewBox="0 0 1280 680" width="1280" height="680" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: block">\n        <path d="M0 330 L1280 330" stroke="rgba(95,212,240,0.25)" stroke-width="1"></path>\n        <path d="M640 330 L-200 680 M640 330 L1480 680" stroke="#FBB040" stroke-width="3" opacity="0.55"></path>\n        <path d="M640 330 L640 680" stroke="#5FD4F0" stroke-width="2" stroke-dasharray="26 22" opacity="0.4"></path>\n        <path d="M0 330 L120 300 L210 312 L300 284 L380 300 L470 276 L560 296 L640 288 L740 300 L820 280 L930 298 L1030 276 L1130 300 L1280 286 L1280 330 Z" fill="#071A28" stroke="rgba(95,212,240,0.4)" stroke-width="1"></path>\n      </svg>\n      <div aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: {{tint}}; pointer-events: none"></div>\n\n      <!-- m\u01B0a: h\u1EA1t nh\u1ECF li ti + gi\u1ECDt \u0111\u1ECDng tr\xEAn k\xEDnh -->\n      <sc-if value="{{rainOn}}" hint-placeholder-val="{{ true }}">\n        <div aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; pointer-events: none">\n          <sc-for list="{{drops}}" as="d" hint-placeholder-count="40"><span class="drop" style="left: {{d.x}}px; animation-duration: {{d.dur}}s; animation-delay: {{d.del}}s; opacity: {{d.op}}"></span></sc-for>\n          <sc-for list="{{glass}}" as="g" hint-placeholder-count="12"><span class="glass" style="left: {{g.x}}px; top: {{g.y}}px; width: {{g.s}}px; height: {{g.s}}px; animation-duration: {{g.dur}}s; animation-delay: {{g.del}}s"></span></sc-for>\n        </div>\n      </sc-if>\n\n      <!-- thanh tr\xEAn c\xF9ng -->\n      <header data-zone="1" style="position: absolute; left: 20px; right: {{hdrR}}px; top: 14px; display: flex; align-items: center; gap: {{hdrGap}}px">\n        <!-- 0.9.23 (#250/#258): one Samsung-style bar \u2014 TOM\'S CAR, weather with its moving sky, date, \xC2m l\u1ECBch and time -->\n        <div data-fly="tl" class="samwx {{sam.cls}}" role="group" aria-label="{{sam.aria}}" style="position: relative; flex-shrink: 0; height: {{sam.h}}px; width: {{sam.w}}px; border-radius: 999px; overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 {{sam.padR}}px 0 {{sam.padL}}px; box-sizing: border-box; color: {{sam.fg}}; background: {{sam.bg}}; box-shadow: {{sam.ring}}">\n          <sc-if value="{{sam.fxOn}}" hint-placeholder-val="{{ true }}"><canvas id="wxmini" data-sam="1" aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none"></canvas></sc-if>\n          <sc-if value="{{sam.tagOn}}" hint-placeholder-val="{{ false }}"><span aria-hidden="true" class="samtag">TOM\'S CAR</span></sc-if>\n          <button onClick="{{sam.wxTap}}" onPointerDown="{{sam.down}}" onPointerUp="{{sam.up}}" aria-label="Th\u1EDDi ti\u1EBFt {{sam.aria}} \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u" class="samL" style="position: relative; z-index: 1; border: 0; background: transparent; color: inherit; font-family: inherit; padding: 0; cursor: pointer; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; min-width: 0; height: 100%">\n            <sc-if value="{{sam.wmTop}}" hint-placeholder-val="{{ true }}"><span class="samwm samwm-{{sam.wmSt}}"><sc-if value="{{sam.wmLogo}}" hint-placeholder-val="{{ false }}"><img src="{{sam.logoSrc}}" alt="" class="samlogo"></sc-if>TOM\'S <span class="samcar">CAR</span></span></sc-if>\n            <sc-if value="{{sam.tRowOn}}" hint-placeholder-val="{{ true }}"><span style="display: flex; align-items: center; gap: 6px; min-width: 0">\n              <span aria-hidden="true" class="samic" style="width: {{sam.icS}}px; height: {{sam.icS}}px"><svg viewBox="0 0 48 48" aria-hidden="true" style="width: 100%; height: 100%"><sc-for list="{{sam.parts}}" as="pp" hint-placeholder-count="3"><path d="{{pp.d}}" fill="{{pp.fill}}" stroke="{{pp.stroke}}" stroke-width="{{pp.sw}}" stroke-linecap="round"></path></sc-for></svg></span>\n              <span class="tnum" style="font-size: {{sam.tFs}}px; font-weight: 600; line-height: 1">{{sam.temp}}</span>\n              <sc-if value="{{sam.placeOn}}" hint-placeholder-val="{{ true }}"><span class="samsub" style="font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px">\u{1F4CD} {{sam.place}}</span></sc-if>\n            </span></sc-if>\n            <sc-if value="{{sam.wmBot}}" hint-placeholder-val="{{ false }}"><span class="samwm samwm-{{sam.wmSt}}" style="margin-top: 2px"><sc-if value="{{sam.wmLogo}}" hint-placeholder-val="{{ false }}"><img src="{{sam.logoSrc}}" alt="" class="samlogo"></sc-if>TOM\'S <span class="samcar">CAR</span></span></sc-if>\n          </button>\n          <sc-if value="{{sam.wmMid}}" hint-placeholder-val="{{ false }}"><span aria-hidden="true" style="position: relative; z-index: 1; display: flex; align-items: center; gap: 8px"><span class="samvl"></span><span class="samwm samwm-{{sam.wmSt}}"><sc-if value="{{sam.wmLogo}}" hint-placeholder-val="{{ false }}"><img src="{{sam.logoSrc}}" alt="" class="samlogo"></sc-if>TOM\'S <span class="samcar">CAR</span></span><span class="samvl"></span></span></sc-if>\n          <button onClick="{{sam.clkTap}}" onPointerDown="{{sam.down}}" onPointerUp="{{sam.up}}" aria-label="{{clk.aria}} \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u" class="samR" style="position: relative; z-index: 1; border: 0; background: transparent; color: inherit; font-family: inherit; padding: 0; cursor: pointer; display: flex; flex-direction: column; align-items: flex-end; justify-content: center; height: 100%; flex-shrink: 0">\n            <sc-if value="{{sam.dateOn}}" hint-placeholder-val="{{ true }}"><span class="samsub" style="font-size: 11px; white-space: nowrap; line-height: 1.2; display: flex; align-items: center; gap: 4px"><sc-if value="{{sam.dIcOn}}" hint-placeholder-val="{{ false }}"><span style="display: contents"><svg viewBox="0 0 48 48" aria-hidden="true" style="width: 17px; height: 17px"><sc-for list="{{sam.parts}}" as="pp" hint-placeholder-count="3"><path d="{{pp.d}}" fill="{{pp.fill}}" stroke="{{pp.stroke}}" stroke-width="{{pp.sw}}" stroke-linecap="round"></path></sc-for></svg><span class="tnum" style="font-weight: 600">{{sam.temp}} \xB7</span></span></sc-if>{{sam.date}}</span></sc-if>\n            <span class="tnum" style="font-size: {{sam.hFs}}px; font-weight: 600; line-height: 1.02; letter-spacing: 0.5px">{{clk.h}}<span style="opacity: {{clk.colonOp}}">:</span>{{clk.m}}<span style="font-size: 12px; margin-left: 2px">{{clk.ap}}</span></span>\n            <sc-if value="{{sam.subOn}}" hint-placeholder-val="{{ false }}"><span class="samsub" style="font-size: 11px; white-space: nowrap">{{sam.sub}}</span></sc-if>\n          </button>\n        </div>\n        <sc-if value="{{sam.oldTop}}" hint-placeholder-val="{{ false }}"><span style="display: contents">\n        <div style="display: flex; flex-direction: column; gap: 2px; flex-shrink: 0">\n          <div style="font-size: 28px; font-weight: 700; line-height: 1; font-family: Bahnschrift, \'Barlow Semi Condensed\', sans-serif; text-shadow: 0 0 12px rgba(95,212,240,0.6)"><span style="color: #48B0C8">TOM\'S</span> <span style="position: relative; display: inline-block; color: #FBB040">CAR<svg aria-hidden="true" viewBox="0 10 300 90" style="position: absolute; left: -0.5em; top: -0.56em; width: 2.7em; height: 1.1em; overflow: visible; pointer-events: none"><path d="M12 74 C60 46 104 22 160 20 C204 18 232 30 262 54 C236 36 206 28 162 30 C110 32 66 52 12 74 Z" fill="#FBB040"></path><path d="M96 58 C120 40 150 34 178 34 C204 34 222 42 236 54 C214 48 190 46 166 46 C140 46 118 50 96 58 Z" fill="#FBB040"></path><path d="M176 58 C214 54 256 56 290 64 C296 66 296 71 290 71 C254 63 216 60 176 58 Z" fill="#FBB040"></path><path d="M296 76 C292 82 286 86 276 88 C282 84 288 80 296 76 Z M200 86 C176 90 150 90 128 87 C150 87 176 87 200 86 Z M54 86 C40 86 26 82 16 76 C28 80 40 83 54 86 Z" fill="#FBB040"></path><path d="M58 86 C62 70 76 62 92 62 C108 62 120 72 124 86 C116 76 106 70 92 70 C78 70 66 76 58 86 Z" fill="#FBB040"></path><path d="M206 86 C210 70 224 62 240 62 C256 62 268 72 272 86 C264 76 254 70 240 70 C226 70 214 76 206 86 Z" fill="#FBB040"></path><path d="M281 63 L291 66 L282 67 Z" fill="#FFE9A8"></path></svg></span></div>\n          <div style="font-size: 11px; color: #CFE6EE">Focus On One Thing And Do It Well</div>\n        </div>\n        <!-- 0.9.16 (#153): \u0110\u1ED3ng h\u1ED3 k\u1EBF logo, \u0110ang Ch\u1EA1y Tr\xEAn \u1EDF gi\u1EEFa -->\n        <button data-fly="tl" onClick="{{ckp.tap}}" onPointerDown="{{ckp.down}}" onPointerUp="{{ckp.up}}" aria-label="{{clk.aria}} \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u" class="pnl gl ckp ckp-{{ckp.st}}" style="position: relative; border: 0; cursor: pointer; font-family: inherit; color: inherit; height: 58px; padding: 0 {{ckp.pad}}px; display: flex; align-items: center; gap: 8px; flex-shrink: 0; background: {{ckp.bg}}; opacity: {{clk.op}}; touch-action: none">\n          <sc-if value="{{ckp.big}}" hint-placeholder-val="{{ false }}"><span style="display: flex; flex-direction: column; align-items: center; line-height: 1"><span class="tnum ckbig" style="font-size: 31px; font-weight: 600; letter-spacing: 1px">{{clk.h}}<span style="opacity: {{clk.colonOp}}">:</span>{{clk.m}}</span><span style="font-size: 10.5px; color: #CFE6EE; margin-top: 3px; white-space: nowrap">{{ckp.dl}}</span></span></sc-if>\n          <sc-if value="{{ckp.dash}}" hint-placeholder-val="{{ false }}"><span style="display: flex; flex-direction: column; align-items: center; gap: 2px"><span class="ckled tnum" style="font-family: \'Barlow Semi Condensed\', monospace; font-size: 30px; font-weight: 700; letter-spacing: 3px; color: {{ckp.ledC}}; text-shadow: 0 0 6px {{ckp.ledG}}, 0 0 14px {{ckp.ledG2}}; padding: 0 8px; border-radius: 6px; background: #05080a; box-shadow: inset 0 3px 8px rgba(0,0,0,0.9)">{{clk.h}}<span style="opacity: {{clk.colonOp}}">:</span>{{clk.m}}</span><span style="font-family: \'Barlow Semi Condensed\', monospace; font-size: 10px; color: {{ckp.ledC}}; opacity: 0.8; white-space: nowrap">{{ckp.dl}}</span></span></sc-if>\n          <sc-if value="{{ckp.bloc}}" hint-placeholder-val="{{ false }}"><span class="ckbloc" style="display: flex; align-items: stretch; height: 46px; border-radius: 8px; overflow: hidden; background: #FBF6EA; color: #3A2A1E; box-shadow: 0 1px 3px rgba(0,0,0,0.35), inset 0 -2px 0 rgba(160,120,80,0.18)"><span style="display: flex; flex-direction: column; align-items: center; justify-content: flex-start; width: 56px"><span style="font-size: 8.5px; font-weight: 800; letter-spacing: 0.4px; color: #FFF8EE; background: #C2571A; width: 100%; text-align: center; line-height: 15px; padding-top: 1px; white-space: nowrap">{{ckp.moL}}</span><span style="font-size: 21px; font-weight: 800; line-height: 1; margin-top: 2px">{{ckp.dd}}</span><span style="font-size: 8.5px; line-height: 1.25; color: #6B5442; white-space: nowrap">{{ckp.wd}}</span></span><span style="display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 0 9px; border-left: 1px dashed #D8C8A8; gap: 1px"><sc-if value="{{ckp.mImgOn}}" hint-placeholder-val="{{ false }}"><img src="{{ckp.mImg}}" alt="" style="width: 14px; height: 14px"></sc-if><span style="font-size: 11px; font-weight: 800; color: #C2571A; white-space: nowrap">{{ckp.al}}</span><span class="tnum" style="font-size: 13px; font-weight: 800">{{clk.h}}:{{clk.m}}</span></span></span></sc-if>\n          <sc-if value="{{ckp.dual}}" hint-placeholder-val="{{ false }}"><span style="display: flex; align-items: center; gap: 12px"><span style="display: flex; flex-direction: column; align-items: center; line-height: 1.05"><span style="font-size: 9.5px; color: #9FC3D3">Melbourne</span><span class="tnum" style="font-size: 22px; font-weight: 600">{{clk.h}}:{{clk.m}}</span></span><span style="width: 1px; height: 32px; background: rgba(255,255,255,0.22)"></span><span style="display: flex; flex-direction: column; align-items: center; line-height: 1.05"><span style="font-size: 9.5px; color: #9FC3D3; white-space: nowrap">Vi\u1EC7t Nam {{ckp.vnI}}</span><span class="tnum" style="font-size: 22px; font-weight: 600">{{ckp.vn}}</span></span></span></sc-if>\n          <sc-if value="{{ckp.cur}}" hint-placeholder-val="{{ true }}"><span style="display: contents">\n          <sc-if value="{{clk.flip}}" hint-placeholder-val="{{ false }}"><span style="display: flex; align-items: center; gap: 2px"><sc-for list="{{clk.cards}}" as="cd" hint-placeholder-count="4"><span class="fcard {{cd.cls}}" style="margin-left: {{cd.gap}}px">{{cd.d}}</span></sc-for></span></sc-if>\n          <sc-if value="{{clk.analog}}" hint-placeholder-val="{{ false }}"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#0B141B" stroke="#A9C7D4" stroke-width="1.5"></circle><line x1="20" y1="20" x2="{{clk.hx}}" y2="{{clk.hy}}" stroke="#E8F1F5" stroke-width="2.6" stroke-linecap="round"></line><line x1="20" y1="20" x2="{{clk.mx}}" y2="{{clk.my}}" stroke="#FBB040" stroke-width="1.8" stroke-linecap="round"></line><circle cx="20" cy="20" r="2" fill="#FBB040"></circle></svg></sc-if>\n          <sc-if value="{{clk.text}}" hint-placeholder-val="{{ true }}"><span class="tnum" style="font-size: 24px; font-weight: {{clk.fw}}; font-family: {{clk.font}}; font-style: {{clk.fst}}; color: {{clk.c}}; text-shadow: {{clk.glow}}; letter-spacing: {{clk.ls}}">{{clk.h}}<span style="opacity: {{clk.colonOp}}">:</span>{{clk.m}}<span style="font-size: 12px; margin-left: 3px">{{clk.ap}}</span></span></sc-if>\n          <span style="display: flex; flex-direction: column; line-height: 1.25; text-align: left">\n            <sc-if value="{{clk.line1On}}" hint-placeholder-val="{{ true }}"><span style="font-size: 11px; color: #CFE6EE; white-space: nowrap">{{clk.line1}}</span></sc-if>\n            <sc-if value="{{clk.line2On}}" hint-placeholder-val="{{ false }}"><span style="font-size: 11px; color: {{clk.line2C}}; white-space: nowrap">{{clk.line2}}</span></sc-if>\n          </span>\n          </span></sc-if>\n        </button>\n        </span></sc-if>\n        <div id="tcdevpill" data-fly="tl" onClick="{{rdp.tap}}" onPointerDown="{{rdp.down}}" onPointerUp="{{rdp.up}}" role="button" aria-label="\u0110ang ch\u1EA1y tr\xEAn {{street}} \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u" class="pnl gl rdp rdp-{{rdp.st}} {{rdp.cls}}" style="margin: 0; height: {{rdp.h}}px; padding: 0 {{rdp.padR}}px 0 {{rdp.pad}}px; display: flex; flex-direction: {{rdp.dir}}; justify-content: center; align-items: {{rdp.al}}; gap: {{rdp.gap}}px; flex-shrink: {{rdp.shr}}; width: {{rdp.wCss}}; box-sizing: border-box; min-width: 0; max-width: {{rdp.maxW}}px; cursor: pointer; background: {{rdp.bg}}; touch-action: none">\n          <sc-if value="{{rdp.fxOn}}" hint-placeholder-val="{{ false }}"><canvas id="rdfx" aria-hidden="true" data-k="{{rdp.fxK}}" data-heat="{{rdp.heat}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; pointer-events: none; border-radius: inherit"></canvas></sc-if>\n          <sc-if value="{{rdp.sam}}" hint-placeholder-val="{{ true }}"><span class="rdsam" style="position: relative; display: flex; align-items: center; gap: 9px; min-width: 0; width: 100%">\n            <sc-if value="{{rdp.typeRef}}" hint-placeholder-val="{{ false }}"><span class="rdref">{{rdp.ref}}</span></sc-if>\n            <svg class="rdic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{rdp.icon}}"></path></svg>\n            <span style="display: flex; flex-direction: column; min-width: 0; flex: 1; line-height: 1.15"><sc-if value="{{rdp.lblOn}}" hint-placeholder-val="{{ true }}"><span class="rdlbl">{{rdp.lbl}}</span></sc-if><span class="rdname" style="font-size: {{rdp.nameFs2}}px">{{street}}</span><sc-if value="{{rdp.subOn}}" hint-placeholder-val="{{ true }}"><span class="rdsub">{{rdp.sub}}</span></sc-if></span>\n            <sc-if value="{{rdp.limOn}}" hint-placeholder-val="{{ false }}"><span class="rdlim tnum" aria-label="Gi\u1EDBi h\u1EA1n {{rdp.lim}} km/g">{{rdp.lim}}</span></sc-if>\n          </span></sc-if>\n          <sc-if value="{{rdp.text}}" hint-placeholder-val="{{ true }}"><span style="display: contents"><span class="lbl">\u0110ANG CH\u1EA0Y TR\xCAN</span><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{street}}</span>\n          <span role="group" aria-label="Pin thi\u1EBFt b\u1ECB" style="display: flex; gap: 10px; font-size: 11px; font-weight: 700; white-space: nowrap; overflow: hidden"><sc-for list="{{devList}}" as="dv" hint-placeholder-count="2"><span style="color: {{dv.c}}">{{dv.l}}</span></sc-for></span></span></sc-if>\n          <sc-if value="{{rdp.sign}}" hint-placeholder-val="{{ false }}"><span class="aussign" style="display: flex; align-items: center; gap: 8px; min-width: 0; padding: 6px 12px; border-radius: 7px; background: #0B6E3A; color: #FFFFFF; box-shadow: inset 0 0 0 2px #F4F4F4, inset 0 0 0 3px rgba(0,0,0,0.35)"><sc-if value="{{rdp.refOn}}" hint-placeholder-val="{{ false }}"><span style="flex-shrink: 0; background: #F2C200; color: #1A1A1A; font-weight: 800; font-size: 13px; padding: 1px 7px; border-radius: 4px; box-shadow: inset 0 0 0 1.5px #1A1A1A">{{rdp.ref}}</span></sc-if><span style="display: flex; flex-direction: column; min-width: 0; line-height: 1.15"><span style="font-size: {{rdp.nameFs}}px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{rdp.name}}</span><span class="signsub" style="font-size: 11.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0.9">{{rdp.signSub}}</span></span></span></sc-if>\n          <sc-if value="{{rdp.compact}}" hint-placeholder-val="{{ false }}"><span style="display: flex; align-items: center; gap: 8px; min-width: 0"><span style="font-size: 16px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{street}}</span><svg width="24" height="13" viewBox="0 0 24 13" aria-label="{{rdp.batA}}"><rect x="0.6" y="0.6" width="19.8" height="11.8" rx="2.4" fill="none" stroke="#B9C9D2" stroke-width="1.2"></rect><rect x="2" y="2" width="{{rdp.batW}}" height="9" rx="1.2" fill="{{rdp.batC}}"></rect><rect x="21" y="4" width="2.4" height="5" rx="1" fill="#B9C9D2"></rect></svg><sc-if value="{{rdp.btOn}}" hint-placeholder-val="{{ false }}"><svg width="14" height="18" viewBox="0 0 14 18" aria-label="Bluetooth"><path d="M2 5l9 8-4.5 4V1L11 5 2 13" fill="none" stroke="{{rdp.btC}}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></sc-if></span></sc-if>\n          <sc-if value="{{rdp.compass}}" hint-placeholder-val="{{ false }}"><span style="display: flex; align-items: center; gap: 10px; min-width: 0"><svg class="rdcmp" width="42" height="42" viewBox="-21 -21 42 42" aria-hidden="true"><circle r="19" fill="#0E1A22" stroke="#B8C7CF" stroke-width="1.6"></circle><g transform="rotate({{rdp.rot}})"><text y="-10" text-anchor="middle" font-size="8" font-weight="700" fill="#FF7A6B">{{rdp.cN}}</text><text y="15" text-anchor="middle" font-size="7" fill="#9FB5C1">{{rdp.cS}}</text><text x="13" y="3" text-anchor="middle" font-size="7" fill="#9FB5C1">{{rdp.cE}}</text><text x="-13" y="3" text-anchor="middle" font-size="7" fill="#9FB5C1">{{rdp.cW}}</text></g><path d="M0 -9 L4 6 L0 3 L-4 6Z" fill="#FBB040"></path></svg><span style="display: flex; flex-direction: column; min-width: 0; line-height: 1.2"><span style="font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{street}}</span><span style="font-size: 11px; color: #B9C9D2; white-space: nowrap">{{rdp.hdL}}</span></span></span></sc-if>\n          <sc-if value="{{rdp.info}}" hint-placeholder-val="{{ false }}"><span style="display: flex; flex-direction: column; min-width: 0; line-height: 1.25"><span style="font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{street}}</span><span class="tnum" style="font-size: 11px; color: #B9C9D2; white-space: nowrap">{{rdp.infoL}}</span></span></sc-if>\n        </div>\n        <sc-if value="{{sam.oldTop}}" hint-placeholder-val="{{ false }}">\n        <button data-fly="tr" onClick="{{wxc.open}}" onPointerDown="{{wxc.down}}" onPointerUp="{{wxc.up}}" aria-label="Th\u1EDDi ti\u1EBFt: {{wxc.aria}} \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u" class="pnl gl wxp wxs-{{wxc.st}} {{wxc.cls}} {{wxc.alertC}}" style="margin-left: auto; position: relative; border: 0; cursor: pointer; font-family: inherit; color: #FFFFFF; height: 58px; width: {{wxc.w}}px; min-width: {{wxc.minW}}px; flex-shrink: 1; padding: 0 {{wxc.padX}}px; overflow: hidden; display: flex; align-items: center; gap: 10px; background: {{wxc.sky}}; touch-action: none">\n          <sc-if value="{{wxc.canvasOn}}" hint-placeholder-val="{{ true }}"><canvas id="wxmini" aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none"></canvas></sc-if><span aria-hidden="true" class="wxshade" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: {{wxc.shade}}; pointer-events: none"></span>\n          <span aria-hidden="true" class="wxic" onClick="{{wxc.moonTap}}" style="position: relative; flex-shrink: 0; width: {{wxc.icS}}px; height: {{wxc.icS}}px; display: block">\n            <sc-if value="{{wxc.moonImgOn}}" hint-placeholder-val="{{ false }}"><img src="{{wxc.moonImg}}" alt="" style="position: absolute; left: {{wxc.mX}}%; top: {{wxc.mY}}%; width: {{wxc.mS}}%; height: {{wxc.mS}}%; filter: {{wxc.mF}}"></sc-if>\n            <svg viewBox="0 0 48 48" aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%"><sc-for list="{{wxc.parts}}" as="pp" hint-placeholder-count="3"><path class="{{pp.cls}}" d="{{pp.d}}" fill="{{pp.fill}}" stroke="{{pp.stroke}}" stroke-width="{{pp.sw}}" stroke-linecap="round"></path></sc-for></svg>\n          </span>\n          <sc-if value="{{wxc.dashOn}}" hint-placeholder-val="{{ false }}"><span class="tnum wxdash" style="position: relative; font-family: \'Barlow Semi Condensed\', monospace; font-size: 34px; font-weight: 700; letter-spacing: 2px; color: {{wxc.dashC}}; text-shadow: 0 0 8px {{wxc.dashG}}">{{wxc.dashT}}</span></sc-if>\n          <sc-if value="{{wxc.tempOn}}" hint-placeholder-val="{{ true }}"><span style="position: relative; display: flex; flex-direction: column; align-items: flex-start; line-height: 1.1; min-width: 0">\n            <span class="wxt" style="font-size: {{wxc.tFs}}px; font-weight: 300">{{wxT}}</span>\n            <sc-if value="{{wxc.hlOn}}" hint-placeholder-val="{{ true }}"><span style="font-size: 11px; white-space: nowrap">{{wxc.hl}}</span></sc-if>\n            <sc-if value="{{wxc.tfb}}" hint-placeholder-val="{{ false }}"><span style="font-size: 10px; font-weight: 800; color: #FFB199; white-space: nowrap">\u{1F525} C\u1EA5m \u0110\u1ED1t L\u1EEDa</span></sc-if>\n          </span></sc-if>\n          <sc-if value="{{wxc.hrsOn}}" hint-placeholder-val="{{ false }}"><span style="position: relative; display: flex; gap: 9px; padding-left: 9px; border-left: 1px solid rgba(255,255,255,0.22)"><sc-for list="{{wxc.hrs}}" as="h" hint-placeholder-count="4"><span style="display: flex; flex-direction: column; align-items: center; font-size: 10px; line-height: 1.15; color: #D6E6EF"><span>{{h.t}}</span><span style="font-size: 15px; line-height: 1.2">{{h.e}}</span><span style="font-size: 11px; color: #FFFFFF">{{h.v}}</span></span></sc-for></span></sc-if>\n          <sc-if value="{{wxc.alertOn}}" hint-placeholder-val="{{ false }}"><span style="position: relative; display: flex; flex-direction: column; line-height: 1.15; min-width: 0"><span style="font-size: 13px; font-weight: 800; color: #FFD08A; white-space: nowrap">{{wxc.alertT}}</span><span style="font-size: 11px; color: #FDE3B3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{wxc.alertS}}</span></span></sc-if>\n          <sc-if value="{{wxc.descOn}}" hint-placeholder-val="{{ true }}"><span style="position: relative; margin-left: auto; display: flex; flex-direction: column; align-items: flex-end; text-align: right; line-height: 1.2; max-width: 104px"><span style="font-size: 11px">{{wxc.desc}}</span><sc-if value="{{wxc.moonOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 10px; color: #F3EFDC; opacity: 0.85; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 104px">{{wxc.moonL}}</span></sc-if></span></sc-if>\n        </button>\n        </sc-if>\n        <span aria-hidden="true" style="flex: 1 1 0; min-width: 0"></span>\n        <sc-if value="{{clk.appt}}" hint-placeholder-val="{{ false }}"><button onClick="{{clk.apptNav}}" class="pill tcappt" style="height: 44px; background: rgba(12,22,34,0.9); color: #FFFFFF; box-shadow: inset 0 0 0 2px #FBB040, 0 6px 14px rgba(0,0,0,0.35); font-weight: 800; text-shadow: 0 1px 2px rgba(0,0,0,0.6); white-space: nowrap; flex-shrink: 0">\u{1F4C5} {{clk.apptL}}</button></sc-if>\n        <sc-if value="{{hdrBtns}}" hint-placeholder-val="{{ true }}">\n        <button data-fly="tr" onClick="{{gearTap}}" onPointerDown="{{gearDown}}" onPointerUp="{{gearUp}}" aria-label="C\xE0i \u0110\u1EB7t \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 s\u1EAFp x\u1EBFp m\xE0n h\xECnh" title="C\xE0i \u0110\u1EB7t" class="btn glr" style="width: 54px; height: 54px; padding: 0; color: #FBB040; touch-action: none"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg></button>\n        <button data-fly="tr" onClick="{{openExit}}" aria-label="Tho\xE1t ch\u01B0\u01A1ng tr\xECnh" title="Tho\xE1t" class="btn glr" style="width: 54px; height: 54px; padding: 0; color: #FF9A9E"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v9"></path><path d="M18.4 6.6a9 9 0 1 1-12.8 0"></path></svg></button>\n        </sc-if>\n      </header>\n\n      <!-- tab: H\xE0nh Tr\xECnh \xB7 Road Trip \xB7 Li\xEAn L\u1EA1c \xB7 T\xECm Ch\u1ED7 -->\n      <div data-zone="1" data-fly="tl" class="tabrow" style="position: absolute; left: 20px; top: 90px; display: flex; gap: 8px; z-index: 6">\n        <sc-for list="{{tabs}}" as="tb" hint-placeholder-count="3"><button onClick="{{tb.go}}" aria-pressed="{{tb.on}}" aria-label="{{tb.label}}" class="pill tab3 {{tb.cls}}" style="background: {{tb.bg}}; color: {{tb.fg}}; box-shadow: {{tb.ring}}; display: flex; align-items: center; justify-content: center; gap: 6px; white-space: nowrap"><svg class="tbic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{tb.ic}}"></path></svg><span class="tbl">{{tb.label}}</span><sc-if value="{{tb.badgeOn}}" hint-placeholder-val="{{ false }}"><span style="min-width: 18px; height: 18px; border-radius: 9px; background: #FBB040; color: #2A1A00; font-size: 11px; display: inline-flex; align-items: center; justify-content: center">{{tb.badge}}</span></sc-if></button></sc-for>\n      </div>\n\n      <!-- c\u1ED9t Workspace: tr\u1ED1ng l\u1EA7n \u0111\u1EA7u -->\n      <sc-if value="{{wsShow}}" hint-placeholder-val="{{ true }}">\n      <section data-zone="1" aria-label="Workspace" class="pnl glb" style="position: absolute; left: 20px; top: 138px; width: 392px; bottom: 92px; box-sizing: border-box; padding: 12px; display: flex; flex-direction: column; gap: 8px; z-index: 6; overflow: hidden">\n        <div style="display: flex; align-items: center; gap: 8px"><span class="lbl" style="flex: 1">WORKSPACE</span><button onClick="{{wsHide}}" aria-label="Thu g\u1ECDn Workspace" class="btn" style="width: 40px; height: 34px; padding: 0">\u25C2</button><sc-if value="{{wsAny}}" hint-placeholder-val="{{ false }}"><button onClick="{{openCreate}}" class="btn" style="height: 34px; font-size: 12px">+ T\u1EA1o</button></sc-if></div>\n        <sc-if value="{{wsEmpty}}" hint-placeholder-val="{{ true }}">\n        <div class="pnl glb" style="padding: 20px; display: flex; flex-direction: column; gap: 14px">\n          <button onClick="{{openCreate}}" class="btn btn-o" style="height: 64px; font-size: 18px; width: 100%">+ T\u1EA1o Workspace \u0110\u1EA7u Ti\xEAn</button>\n          <sc-if value="{{wsGuide}}" hint-placeholder-val="{{ true }}">\n          <div style="font-size: 13px; color: #CFE6EE; line-height: 1.55">\n            <div>1. Ch\u1ECDn 1, 2 ho\u1EB7c 3 app (Waze, nh\u1EA1c, YouTube\u2026)</div>\n            <div>2. \u0110\u1EB7t t\xEAn, ch\u1ECDn c\xF3 m\u1EDF Road Trip kh\xF4ng</div>\n            <div>3. L\xEAn xe b\u1EA5m m\u1ED9t c\xE1i l\xE0 c\xE1c app t\u1EF1 m\u1EDF</div>\n          </div>\n          <button onClick="{{wsLater}}" class="btn" style="height: 40px; font-size: 14px; color: #CFF6FF; align-self: flex-end; padding: 0 16px">\u0110\u1EC3 Sau</button>\n          </sc-if>\n        </div>\n        </sc-if>\n        <sc-if value="{{wsAny}}" hint-placeholder-val="{{ false }}">\n        <div class="scrl" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px">\n          <sc-for list="{{wsCards}}" as="w" hint-placeholder-count="2">\n            <div class="pnl glb" style="flex-shrink: 0; padding: 10px 12px; display: flex; flex-direction: column; gap: 8px">\n              <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 1; min-width: 0; font-size: 16px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{w.name}}</span><sc-if value="{{w.rt}}" hint-placeholder-val="{{ false }}"><span style="font-size: 11px; color: #2A1A00; background: #FBB040; border-radius: 4px; padding: 1px 6px">Road Trip</span></sc-if><button onClick="{{w.edit}}" aria-label="S\u1EEDa Workspace" class="btn" style="width: 34px; height: 34px; padding: 0; color: #CFF6FF">\u270E</button><button onClick="{{w.del}}" aria-label="Xo\xE1 Workspace" class="btn" style="width: 34px; height: 34px; padding: 0; color: #FF9A9E">\u2715</button></div>\n              <div aria-hidden="true" style="display: flex; gap: 4px; height: 30px"><sc-for list="{{w.boxes}}" as="b" hint-placeholder-count="2"><span style="flex: {{b.flex}}; min-width: 0; border-radius: 4px; background: {{b.bg}}; font-size: 11px; display: flex; align-items: center; justify-content: center; white-space: nowrap; overflow: hidden; padding: 0 4px">{{b.name}}</span></sc-for></div>\n              <button onClick="{{w.open}}" class="btn glb" style="height: 44px; color: #FFD08A; font-weight: 800; background: rgba(251,176,64,0.16); box-shadow: inset 0 0 0 1px rgba(251,176,64,0.7)">M\u1EDF Workspace</button>\n            </div>\n          </sc-for>\n        </div>\n        </sc-if>\n      </section>\n      </sc-if>\n      <!-- ===== 0.9.9: l\u1EDBp tr\xEAn b\u1EA3n \u0111\u1ED3 ===== -->\n      <!-- \xF4 "\u0110i \u0111\xE2u?" (M\xE0n H\xECnh Ch\xEDnh) -->\n      <sc-if value="{{nv.boxOn}}" hint-placeholder-val="{{ false }}">\n        <div data-zone="1" data-fly="tr" class="pnl glb gobox" style="position: absolute; right: 20px; top: 88px; width: 470px; height: 54px; box-sizing: border-box; padding: 0 6px 0 14px; display: flex; align-items: center; gap: 8px; z-index: 7">\n          <span aria-hidden="true" style="font-size: 20px; color: #FBB040">\u27A4</span>\n          <input type="text" aria-label="\u0110i \u0111\xE2u?" value="{{nv.q}}" placeholder="{{nv.ph}}" disabled="{{nv.lock}}" onClick="{{nv.boxTap}}" onInput="{{nv.typeGo}}" style="flex: 1; min-width: 0; height: 42px; border: 0; background: transparent; color: #FFFFFF; font-family: inherit; font-size: 18px; outline: none">\n          <button onClick="{{nv.micGo}}" aria-label="N\xF3i \u0111\u1ECBa ch\u1EC9" class="btn" style="width: 42px; height: 42px; padding: 0; background: transparent; font-size: 20px">\u{1F3A4}</button><sc-if value="{{nv.qOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{nv.clearQ}}" aria-label="Xo\xE1 ch\u1EEF" class="btn" style="width: 40px; height: 40px; padding: 0; background: transparent">\u2715</button></sc-if>\n          <button onClick="{{nv.menuTap}}" aria-label="Th\xEAm \u2014 Nh\u1EADt K\xFD chuy\u1EBFn \u0111i" aria-expanded="{{nv.menuOn}}" class="btn" style="width: 40px; height: 42px; padding: 0; background: transparent; font-size: 22px">\u22EF</button>\n          <button onClick="{{nv.goFirst}}" class="btn btn-o" style="height: 42px; padding: 0 20px; font-size: 17px">\u0110i</button>\n        </div>\n        <sc-if value="{{nv.menuOn}}" hint-placeholder-val="{{ false }}">\n          <div class="pnl" role="menu" style="position: absolute; right: 20px; top: 146px; width: 250px; padding: 6px; display: flex; flex-direction: column; gap: 4px; z-index: 9; background: rgba(4,18,30,0.97); box-shadow: 0 12px 30px rgba(0,0,0,0.55)">\n            <div style="display: flex; align-items: center; padding: 2px 2px 2px 10px"><span class="lbl" style="flex: 1">TH\xCAM</span><button onClick="{{nv.menuX}}" aria-label="\u0110\xF3ng" class="btn" style="width: 34px; height: 34px; padding: 0">\u2715</button></div>\n            <button onClick="{{nv.mapBad}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\u{1F5FA} B\xE1o B\u1EA3n \u0110\u1ED3 Sai</button>\n            <button onClick="{{nv.markIt}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\u2691 \u0110\xE1nh D\u1EA5u Ch\u1ED7 N\xE0y</button>\n            <button onClick="{{nv.openTrips}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\u{1F697} C\xE1c Chuy\u1EBFn \u0110i</button>\n            <button onClick="{{nv.openLog}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\u{1F4D2} Nh\u1EADt K\xFD Chuy\u1EBFn \u0110i</button>\n            <sc-if value="{{nv.parkBtnOn}}" hint-placeholder-val="{{ true }}"><button onClick="{{nv.parkNow}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\u{1F17F} \u0110\u1EADu Xe \u1EDE \u0110\xE2y</button></sc-if>\n            <button onClick="{{nv.openPark}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\u{1F17F} Ch\u1ED7 \u0110\u1EADu Xe</button>\n            <button onClick="{{nv.openHomeSet}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\u{1F3E0} \u0110\u1EB7t Nh\xE0 / Ch\u1ED7 L\xE0m</button>\n            <button onClick="{{nv.shClear}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px; color: #FF9A9E">\u{1F558} Xo\xE1 L\u1ECBch S\u1EED T\xECm</button>\n          </div>\n        </sc-if>\n      </sc-if>\n      <!-- 0.9.14 (#131): b\u1EA5m \xF4 "\u0110i \u0111\xE2u?" \u2192 Nh\xE0, Ch\u1ED7 L\xE0m, \u0110\xE3 L\u01B0u, Hay \u0110i, G\u1EA7n \u0110\xE2y (ph\u1EA7n c\u1EE7a H\xE0nh Tr\xECnh c\u0169) -->\n      <sc-if value="{{hj.dropOn}}" hint-placeholder-val="{{ false }}">\n        <section aria-label="Ch\u1ED7 hay \u0111i" class="pnl fadein gofollow" style="position: absolute; right: 20px; top: 148px; width: 470px; max-height: {{hj.dropH}}px; box-sizing: border-box; padding: 10px; display: flex; flex-direction: column; gap: 7px; z-index: 8; background: rgba(4,18,30,0.96); box-shadow: 0 16px 40px rgba(0,0,0,0.6)">\n          <div style="display: flex; align-items: center; gap: 8px"><span class="lbl" style="flex: 1">{{hj.dropTitle}}</span><button onClick="{{hj.dropClose}}" aria-label="\u0110\xF3ng" class="btn" style="width: 44px; height: 36px; padding: 0">\u25B4</button></div>\n          <sc-if value="{{hj.habitOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.habitGo}}" style="flex-shrink: 0; border: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; padding: 8px 12px; border-radius: 10px; background: rgba(251,176,64,0.14); box-shadow: inset 0 0 0 1px rgba(251,176,64,0.6); display: flex; align-items: center; gap: 8px"><span style="flex: 1; font-size: 14px">{{hj.habitL}}</span><span style="font-weight: 800; color: #FBB040">\u0110i \u27A4</span></button></sc-if>\n          <sc-if value="{{hj.quickOn}}" hint-placeholder-val="{{ true }}"><div style="flex-shrink: 0; display: flex; gap: 6px"><sc-for list="{{hj.quick}}" as="q" hint-placeholder-count="2"><button onClick="{{q.go}}" class="btn" style="flex: 1; height: 50px; font-size: 16px; justify-content: flex-start; padding: 0 12px; gap: 8px; overflow: hidden"><span style="font-size: 20px">{{q.ic}}</span><span style="display: flex; flex-direction: column; align-items: flex-start; min-width: 0"><span style="font-weight: 800">{{q.l}}</span><span style="font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 150px">{{q.sub}}</span></span></button></sc-for></div></sc-if>\n          <sc-if value="{{hj.parkOn}}" hint-placeholder-val="{{ false }}">\n            <div style="flex-shrink: 0; padding: 8px 10px; border-radius: 10px; background: rgba(47,107,245,0.14); box-shadow: inset 0 0 0 1px rgba(47,107,245,0.55); display: flex; flex-direction: column; gap: 6px">\n              <div style="display: flex; align-items: center; gap: 6px"><button onClick="{{hj.parkSee}}" style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">\u{1F17F} {{hj.parkL}}</button><button onClick="{{hj.parkX}}" aria-label="B\u1ECF ch\u1ED7 \u0111\u1EADu xe n\xE0y" class="btn" style="width: 30px; height: 30px; padding: 0; flex-shrink: 0">\u2715</button></div>\n              <div style="display: flex; gap: 6px; align-items: center"><span style="font-size: 11px; color: #8FC3D3">Nh\u1EAFc h\u1EBFt gi\u1EDD:</span><sc-for list="{{hj.parkRemind}}" as="k" hint-placeholder-count="3"><button onClick="{{k.tap}}" aria-pressed="{{k.on}}" class="pill" style="height: 28px; padding: 0 10px; font-size: 12px; background: {{k.bg}}; color: {{k.fg}}">{{k.l}}</button></sc-for><span style="font-size: 11px; color: #FFD08A">{{hj.parkR}}</span></div>\n            </div>\n          </sc-if>\n          <sc-if value="{{hj.shOn}}" hint-placeholder-val="{{ false }}">\n            <div style="flex-shrink: 0; display: flex; flex-direction: column; gap: 2px">\n              <span class="lbl">\u{1F558} T\xCCM G\u1EA6N \u0110\xC2Y</span>\n              <sc-for list="{{hj.sh}}" as="h" hint-placeholder-count="3"><div style="display: flex; align-items: center; gap: 6px"><button onClick="{{h.pick}}" style="flex: 1; min-width: 0; border: 0; background: rgba(255,255,255,0.04); border-radius: 8px; padding: 7px 10px; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; display: flex; align-items: center; gap: 8px"><span style="color: #8FC3D3">\u{1F558}</span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{h.name}}</span><span style="font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{h.sub}}</span></span></button><button onClick="{{h.del}}" aria-label="Xo\xE1 kh\u1ECFi l\u1ECBch s\u1EED" class="btn" style="width: 36px; height: 36px; padding: 0; color: #8FC3D3">\u2715</button></div></sc-for>\n            </div>\n          </sc-if>\n          <div role="tablist" style="flex-shrink: 0; display: flex; gap: 4px"><sc-for list="{{hj.tabs}}" as="t" hint-placeholder-count="3"><button onClick="{{t.tap}}" role="tab" aria-selected="{{t.on}}" class="pill" style="flex: 1; height: 36px; padding: 0 4px; font-size: 14px; background: {{t.bg}}; color: {{t.fg}}">{{t.l}}</button></sc-for></div>\n          <div class="scrl" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 4px">\n            <sc-if value="{{hj.emptyOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 13px; color: #8FC3D3; padding: 10px 4px; line-height: 1.45">{{hj.empty}}</span></sc-if>\n            <sc-if value="{{hj.workOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.workSet}}" class="btn" style="flex-shrink: 0; height: 36px; font-size: 13px">\u{1F4BC} L\u01B0u ch\u1ED7 \u0111ang \u0111\u1EADu l\xE0 Ch\u1ED7 L\xE0m</button></sc-if>\n            <sc-if value="{{hj.rowsOn}}" hint-placeholder-val="{{ false }}">\n              <sc-for list="{{hj.rows}}" as="r" hint-placeholder-count="4">\n                <div style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; background: rgba(255,255,255,0.04)">\n                  <span style="width: 38px; height: 38px; border-radius: 8px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; overflow: hidden"><sc-if value="{{r.logoOn}}" hint-placeholder-val="{{ false }}"><img src="{{r.logo}}" alt="" style="width: 32px; height: 32px; object-fit: contain"></sc-if><sc-if value="{{r.icOn}}" hint-placeholder-val="{{ true }}"><span>{{r.icon}}</span></sc-if></span>\n                  <button onClick="{{r.pick}}" style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; display: flex; flex-direction: column"><span style="font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{{r.name}}</span><span style="font-size: 12px; color: #8FC3D3">{{r.sub}}</span></button>\n                  <button onClick="{{r.addStop}}" aria-label="Th\xEAm l\xE0m \u0111i\u1EC3m d\u1EEBng" class="btn" style="width: 38px; height: 38px; padding: 0; font-size: 16px">\uFF0B</button>\n                  <sc-if value="{{r.actOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{r.act}}" aria-label="{{r.actA}}" class="btn" style="width: 38px; height: 38px; padding: 0">{{r.actL}}</button></sc-if>\n                  <button onClick="{{r.go}}" aria-label="\u0110i t\u1EDBi \u0111\xE2y" class="btn btn-o" style="width: 44px; height: 38px; padding: 0">\u27A4</button>\n                </div>\n              </sc-for>\n            </sc-if>\n            <sc-if value="{{hj.tr.list}}" hint-placeholder-val="{{ false }}">\n              <div style="flex-shrink: 0; display: flex; gap: 6px; align-items: center"><input value="{{hj.tr.q}}" onInput="{{hj.tr.setQ}}" disabled="{{hj.tr.qLock}}" placeholder="{{hj.tr.qPh}}" aria-label="T\xECm chuy\u1EBFn \u0111i" style="flex: 1; min-width: 0; height: 38px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(255,255,255,0.14); background: rgba(0,0,0,0.25); color: #E8F1F5; padding: 0 12px; font-size: 14px; font-family: inherit"><button onClick="{{hj.tr.selTap}}" class="btn" style="flex-shrink: 0; height: 38px; padding: 0 12px; font-size: 13px; display: flex; align-items: center; justify-content: center">{{hj.tr.selL}}</button></div>\n              <div style="flex-shrink: 0; display: flex; gap: 4px; flex-wrap: wrap"><sc-for list="{{hj.tr.chips}}" as="c" hint-placeholder-count="4"><button onClick="{{c.tap}}" aria-pressed="{{c.on}}" class="pill" style="height: 30px; padding: 0 10px; border: 0; border-radius: 15px; background: {{c.bg}}; color: {{c.fg}}; font-size: 12px; font-family: inherit; cursor: pointer; display: flex; align-items: center; justify-content: center">{{c.l}}</button></sc-for></div>\n              <sc-if value="{{hj.tr.sendSelOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.tr.sendSel}}" class="btn btn-o" style="flex-shrink: 0; height: 38px; font-size: 14px; display: flex; align-items: center; justify-content: center">\u{1F4E4} {{hj.tr.sendSelL}}</button></sc-if>\n              <sc-if value="{{hj.tr.none}}" hint-placeholder-val="{{ false }}"><span style="font-size: 13px; color: #8FC3D3; padding: 10px 4px; line-height: 1.45">{{hj.tr.empty}}</span></sc-if>\n              <sc-for list="{{hj.tr.rows}}" as="r" hint-placeholder-count="4">\n                <sc-if value="{{r.hdr}}" hint-placeholder-val="{{ false }}"><span class="lbl" style="flex-shrink: 0; padding: 6px 4px 0">{{r.day}}</span></sc-if>\n                <sc-if value="{{r.card}}" hint-placeholder-val="{{ true }}"><button onClick="{{r.open}}" style="flex-shrink: 0; display: flex; align-items: center; gap: 10px; padding: 6px 8px; border: 0; border-radius: 10px; background: {{r.bg}}; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left">\n                  <sc-if value="{{r.selOn}}" hint-placeholder-val="{{ false }}"><span style="width: 22px; font-size: 18px; text-align: center; flex-shrink: 0">{{r.selL}}</span></sc-if>\n                  <svg width="64" height="46" viewBox="0 0 64 46" style="flex-shrink: 0; border-radius: 8px; background: rgba(14,136,170,0.18)"><path d="{{r.d}}" fill="none" stroke="#48B0C8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n                  <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.line}}</span><span style="font-size: 12px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span>\n                  <span style="flex-shrink: 0; font-size: 13px; color: #FBB040">{{r.flag}}</span>\n                </button></sc-if>\n              </sc-for>\n              <span style="flex-shrink: 0; font-size: 11px; color: #8FC3D3; padding: 4px">{{hj.tr.count}}</span>\n            </sc-if>\n            <sc-if value="{{hj.tr.detail}}" hint-placeholder-val="{{ false }}">\n              <div style="flex-shrink: 0; display: flex; align-items: center; gap: 6px"><button onClick="{{hj.tr.t.back}}" aria-label="Quay l\u1EA1i danh s\xE1ch" class="btn" style="width: 38px; height: 38px; padding: 0; display: flex; align-items: center; justify-content: center">\u2190</button><span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{hj.tr.t.title}}</span></div>\n              <svg viewBox="0 0 520 230" style="flex-shrink: 0; width: 100%; height: auto; border-radius: 10px; background: rgba(14,136,170,0.14)"><path d="{{hj.tr.t.d}}" fill="none" stroke="#48B0C8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></path><sc-for list="{{hj.tr.t.marks}}" as="m" hint-placeholder-count="1"><circle cx="{{m.x}}" cy="{{m.y}}" r="9" fill="#FBB040" stroke="#2A1A00" stroke-width="2" onClick="{{m.go}}" style="cursor: pointer"></circle></sc-for><circle cx="{{hj.tr.t.dx}}" cy="{{hj.tr.t.dy}}" r="8" fill="#FFFFFF" stroke="#0E88AA" stroke-width="3"></circle></svg>\n              <sc-if value="{{hj.tr.t.loading}}" hint-placeholder-val="{{ false }}"><span style="font-size: 12px; color: #8FC3D3">\u0110ang m\u1EDF chuy\u1EBFn\u2026</span></sc-if>\n              <input type="range" min="0" max="{{hj.tr.t.dur}}" value="{{hj.tr.t.at}}" onInput="{{hj.tr.t.setAt}}" aria-label="Tua l\u1EA1i chuy\u1EBFn \u0111i" style="flex-shrink: 0; width: 100%; accent-color: #FBB040">\n              <span style="flex-shrink: 0; font-size: 13px; font-weight: 600">{{hj.tr.t.now}}</span>\n              <span style="flex-shrink: 0; font-size: 12px; color: #CFE3EA; line-height: 1.4; min-height: 34px">{{hj.tr.t.said}}</span>\n              <sc-if value="{{hj.tr.t.warnOn}}" hint-placeholder-val="{{ false }}"><span style="flex-shrink: 0; font-size: 12px; color: #FBB040">\u26A0 {{hj.tr.t.warn}}</span></sc-if>\n              <div style="flex-shrink: 0; display: flex; gap: 6px"><button onClick="{{hj.tr.t.send}}" class="btn btn-o" style="flex: 1; height: 40px; font-size: 14px; display: flex; align-items: center; justify-content: center">\u{1F4E4} G\u1EEDi</button><button onClick="{{hj.tr.t.keep}}" class="btn" style="flex: 1; height: 40px; font-size: 14px; display: flex; align-items: center; justify-content: center">{{hj.tr.t.keepL}}</button><button onClick="{{hj.tr.t.del}}" class="btn" style="width: 64px; height: 40px; font-size: 14px; color: #FF9A9E; display: flex; align-items: center; justify-content: center">Xo\xE1</button></div>\n            </sc-if>\n            <sc-if value="{{hj.logOn}}" hint-placeholder-val="{{ false }}">\n              <sc-for list="{{hj.logRows}}" as="l" hint-placeholder-count="3">\n                <div style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; background: {{l.bg}}">\n                  <button onClick="{{l.show}}" aria-pressed="{{l.on}}" style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; display: flex; flex-direction: column"><span style="font-size: 11px; color: #8FC3D3">{{l.when}}</span><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{{l.name}}</span><span style="font-size: 11px; color: #FFD08A">{{l.km}}</span></button>\n                  <button onClick="{{l.del}}" aria-label="Xo\xE1 chuy\u1EBFn n\xE0y" class="btn" style="width: 34px; height: 34px; padding: 0; color: #FF9A9E">\u2715</button>\n                </div>\n              </sc-for>\n            </sc-if>\n          </div>\n          <sc-if value="{{hj.logOn}}" hint-placeholder-val="{{ false }}"><div style="flex-shrink: 0; display: flex; gap: 6px; align-items: center"><span style="flex: 1; font-size: 11px; color: #8FC3D3">Ch\u1EC9 l\u01B0u trong m\xE1y n\xE0y</span><button onClick="{{hj.logToggle}}" class="btn" style="height: 34px; font-size: 12px">{{hj.logOnL}}</button><button onClick="{{hj.clear}}" class="btn" style="height: 34px; font-size: 12px; color: #FF9A9E">{{hj.clearL}}</button></div></sc-if>\n        </section>\n      </sc-if>\n      <sc-if value="{{nv.resOn}}" hint-placeholder-val="{{ false }}">\n        <div class="pnl fadein gofollow" role="listbox" style="position: absolute; right: 20px; top: 148px; width: 470px; max-height: 380px; box-sizing: border-box; padding: 6px; display: flex; flex-direction: column; gap: 2px; z-index: 8; background: rgba(4,18,30,0.96); box-shadow: 0 16px 40px rgba(0,0,0,0.6)">\n          <div class="scrl" style="display: flex; flex-direction: column; gap: 2px; max-height: 368px">\n            <sc-for list="{{nv.res}}" as="r" hint-placeholder-count="4"><button onClick="{{r.pick}}" style="flex-shrink: 0; width: 100%; border: 0; background: transparent; cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 8px; text-align: left"><span style="width: 38px; height: 38px; border-radius: 8px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; font-size: 19px; flex-shrink: 0; overflow: hidden"><sc-if value="{{r.logoOn}}" hint-placeholder-val="{{ false }}"><img src="{{r.logo}}" alt="" style="width: 32px; height: 32px; object-fit: contain"></sc-if><sc-if value="{{r.icOn}}" hint-placeholder-val="{{ true }}"><span>{{r.icon}}</span></sc-if></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 16px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span><span style="font-size: 12px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span><span style="font-size: 12px; color: #FFD08A; white-space: nowrap">{{r.km}}</span></button></sc-for>\n          </div>\n        </div>\n      </sc-if>\n      <sc-if value="{{nv.chipsOn}}" hint-placeholder-val="{{ false }}">\n        <!-- 0.9.18 (#177): one row of small chips (only whole chips) + \u25BE; \u25BE opens all chips on light frosted glass, closes after a pick or 8 s -->\n        <sc-if value="{{nv.chipRow}}" hint-placeholder-val="{{ true }}">\n        <div id="tcchiprow" class="gofollow" data-zone="1" data-fly="tr" style="position: absolute; right: 20px; top: 148px; width: 470px; height: 30px; display: flex; gap: 6px; z-index: 6; pointer-events: none">\n          <div style="flex: 0 1 {{nv.chipRowW}}px; max-width: 426px; min-width: 0; height: 30px; overflow: hidden; display: flex; flex-wrap: wrap; gap: 6px; position: relative; pointer-events: auto">\n            <sc-for list="{{nv.chips}}" as="c" hint-placeholder-count="3"><button onClick="{{c.go}}" aria-pressed="{{c.on}}" class="pill glt chip3" style="flex-shrink: 0; height: 30px; padding: 0 10px; background: rgba(8,22,34,0.72); color: #FFFFFF; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.22); font-size: 12px; white-space: nowrap; display: inline-flex; align-items: center; gap: 5px"><sc-if value="{{c.rOn}}" hint-placeholder-val="{{ false }}"><img src="{{c.img}}" alt="" style="width: 22px; height: 22px; margin-left: -6px"><span>{{c.t}}</span></sc-if><sc-if value="{{c.nOn}}" hint-placeholder-val="{{ true }}">{{c.l}}</sc-if></button></sc-for>\n          </div>\n          <!-- 0.9.35 (#424): on the main screen too the quick-search buttons sit behind one round "T\xECm nhanh" button -->\n          <button onClick="{{nv.chipMore}}" aria-label="T\xECm nhanh \u2014 hi\u1EC7n c\xE1c n\xFAt t\xECm nhanh" class="btn glr navchip qnbtn chipmore" style="pointer-events: auto; flex-shrink: 0; width: 46px; height: 46px; padding: 0; display: flex; align-items: center; justify-content: center"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.2" fill="none" stroke="currentColor" stroke-width="2.4"></circle><path d="M14.6 14.6L20.5 20.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path><path d="M10.9 6.2L8.2 10.4h2.6L9.4 13.9l3.3-4.7h-2.6z" fill="#FFD08A"></path></svg></button>\n        </div>\n        </sc-if>\n        <sc-if value="{{nv.chipAll}}" hint-placeholder-val="{{ false }}">\n        <div id="tcchipall" data-zone="1" role="group" aria-label="T\u1EA5t c\u1EA3 n\xFAt t\xECm nhanh" style="position: absolute; right: {{nv.chipAllR}}px; top: 148px; width: {{nv.chipAllW}}px; box-sizing: border-box; padding: 8px 8px 8px 8px; border-radius: 14px; background: rgba(8,22,34,0.26);   box-shadow: inset 0 0 0 1px rgba(255,255,255,0.20), 0 6px 18px rgba(0,0,0,0.18); display: flex; flex-wrap: wrap; gap: 6px; z-index: 7">\n          <sc-for list="{{nv.chips}}" as="c" hint-placeholder-count="3"><button onClick="{{c.go}}" aria-pressed="{{c.on}}" class="pill glt chip3" style="flex-shrink: 0; height: 30px; padding: 0 10px; background: rgba(8,22,34,0.72); color: #FFFFFF; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.22); font-size: 12px; white-space: nowrap; display: inline-flex; align-items: center; gap: 5px"><sc-if value="{{c.rOn}}" hint-placeholder-val="{{ false }}"><img src="{{c.img}}" alt="" style="width: 22px; height: 22px; margin-left: -6px"><span>{{c.t}}</span></sc-if><sc-if value="{{c.nOn}}" hint-placeholder-val="{{ true }}">{{c.l}}</sc-if></button></sc-for>\n          <button onClick="{{nv.chipLess}}" aria-label="Thu g\u1ECDn n\xFAt t\xECm nhanh" class="pill" style="flex-shrink: 0; width: 38px; height: 30px; padding: 0; margin-left: auto; font-size: 14px; color: #FFD08A; background: rgba(8,22,34,0.78); box-shadow: inset 0 0 0 1.5px rgba(251,176,64,0.75)">\u25B4</button>\n        </div>\n        </sc-if>\n      </sc-if>\n      <sc-if value="{{nv.navChipsOn}}" hint-placeholder-val="{{ false }}">\n        <div class="navchiprow" id="tcnavchips" style="position: absolute; left: var(--ncL, 20px); top: var(--ncT, 186px); display: flex; gap: 6px; z-index: 6">\n          <!-- 0.9.34 (#394): one round "T\xECm nhanh" button under the magnifier tab; a tap opens the 6 quick buttons beside it, they close after a pick or 6 s -->\n          <button onClick="{{nv.qnTap}}" aria-label="T\xECm nhanh d\u1ECDc \u0111\u01B0\u1EDDng" aria-pressed="{{nv.qnPressed}}" aria-expanded="{{nv.qnOpenA}}" class="btn glr navchip qnbtn" style="width: 46px; height: 46px; padding: 0; display: flex; align-items: center; justify-content: center"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.2" fill="none" stroke="currentColor" stroke-width="2.4"></circle><path d="M14.6 14.6L20.5 20.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path><path d="M10.9 6.2L8.2 10.4h2.6L9.4 13.9l3.3-4.7h-2.6z" fill="#FFD08A"></path></svg></button>\n          <sc-if value="{{nv.qnOpen}}" hint-placeholder-val="{{ false }}">\n          <sc-for list="{{nv.navChips}}" as="c" hint-placeholder-count="6"><button onClick="{{c.go}}" aria-label="{{c.a}}" aria-pressed="{{c.on}}" class="btn glr navchip" style="width: 46px; height: 46px; padding: 0; font-size: 20px"><sc-if value="{{c.rOn}}" hint-placeholder-val="{{ false }}"><img class="rico" src="{{c.img}}" alt=""></sc-if><sc-if value="{{c.nOn}}" hint-placeholder-val="{{ true }}">{{c.l}}</sc-if></button></sc-for>\n          </sc-if>\n        </div>\n      </sc-if>\n      <sc-if value="{{nv.qcOn}}" hint-placeholder-val="{{ false }}">\n        <div class="pnl fadein" style="position: absolute; left: 20px; top: 240px; width: 400px; max-height: 330px; box-sizing: border-box; padding: 8px; display: flex; flex-direction: column; gap: 4px; z-index: 8; background: rgba(4,18,30,0.94)">\n          <div style="display: flex; align-items: center; gap: 8px; padding: 0 4px"><span style="flex: 1; font-size: 16px; font-weight: 800">{{nv.qcTitle}}</span><button onClick="{{nv.qcClose}}" aria-label="\u0110\xF3ng" class="btn" style="width: 38px; height: 34px; padding: 0">\u2715</button></div>\n          <span style="font-size: 12px; color: #8FC3D3; padding: 0 4px">{{nv.qcMsg}}</span>\n          <div class="scrl" style="display: flex; flex-direction: column; gap: 2px; min-height: 0">\n            <sc-for list="{{nv.qcRows}}" as="r" hint-placeholder-count="3"><button onClick="{{r.pick}}" style="flex-shrink: 0; width: 100%; border: 0; background: transparent; cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; align-items: center; gap: 10px; padding: 6px; border-radius: 8px; text-align: left"><span style="width: 36px; height: 36px; border-radius: 8px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden"><img src="{{r.img}}" alt="" style="width: 32px; height: 32px; object-fit: contain"></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span><span style="font-size: 12px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span><span style="display: flex; flex-direction: column; align-items: flex-end"><span style="font-size: 13px; color: #FFD08A; white-space: nowrap">{{r.km}}</span><span style="font-size: 11px; color: {{r.openC}}">{{r.open}}</span></span></button></sc-for>\n          </div>\n        </div>\n      </sc-if>\n\n      <!-- 0.9.17 (#169): b\u1EA3ng ch\u1EC9 l\xE0n ki\u1EC3u freeway \xDAc (n\u1EC1n xanh l\xE1, ch\u1EEF tr\u1EAFng, s\u1ED1 \u0111\u01B0\u1EDDng ch\u1EEF v\xE0ng) -->\n      <sc-if value="{{nv.laneOn}}" hint-placeholder-val="{{ false }}">\n        <div data-hzcover="1" role="img" aria-label="B\u1EA3ng ch\u1EC9 l\xE0n: {{nv.laneDest}} \xB7 {{nv.laneDist}}" class="fadein" style="position: absolute; right: {{nv.laneR}}px; top: {{nv.laneT}}px; width: 400px; box-sizing: border-box; padding: 10px 12px 8px; border-radius: 10px; background: #006A43; box-shadow: inset 0 0 0 3px #FFFFFF, inset 0 0 0 6px #006A43, 0 10px 28px rgba(0,0,0,0.5); z-index: 7; color: #FFFFFF; font-family: \'Barlow Semi Condensed\', Overpass, sans-serif">\n          <div style="display: flex; align-items: center; gap: 8px; min-height: 34px">\n            <sc-if value="{{nv.laneExitOn}}" hint-placeholder-val="{{ false }}"><span style="flex-shrink: 0; display: flex; flex-direction: column; align-items: center; line-height: 1; padding: 3px 7px; border-radius: 5px; background: #FFFFFF; color: #006A43; font-weight: 700"><span style="font-size: 11px; letter-spacing: 1px">EXIT</span><span style="font-size: 20px">{{nv.laneExit}}</span></span></sc-if>\n            <sc-for list="{{nv.laneRefs}}" as="rf" hint-placeholder-count="1"><span style="flex-shrink: 0; padding: 2px 8px; border-radius: 4px; background: #006A43; box-shadow: inset 0 0 0 2px #FFFFFF; color: #FFD200; font-size: 22px; font-weight: 700">{{rf.r}}</span></sc-for>\n            <span style="flex: 1; min-width: 0; font-size: 24px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{nv.laneDest}}</span>\n          </div>\n          <sc-if value="{{nv.laneArrOn}}" hint-placeholder-val="{{ false }}"><div style="display: flex; justify-content: space-around; align-items: flex-end; margin-top: 6px; padding-top: 6px; border-top: 2px solid rgba(255,255,255,0.55)">\n            <sc-for list="{{nv.laneArr}}" as="la" hint-placeholder-count="3"><svg width="40" height="56" viewBox="0 0 40 56" aria-hidden="true" style="opacity: {{la.op}}"><path d="{{la.d}}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg></sc-for>\n          </div></sc-if>\n          <div style="text-align: right; font-size: 22px; font-weight: 700; margin-top: 2px">{{nv.laneDist}}</div>\n        </div>\n      </sc-if>\n      <!-- b\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng: G\u1ECDn / L\u1EDBn / \u1EA8n (#94) \u2014 ch\u1EA1m \u0111\u1EC3 \u0111\u1ED5i -->\n      <sc-if value="{{nv.bannerOn}}" hint-placeholder-val="{{ false }}">\n        <button data-zone="1" onClick="{{nv.bnTap}}" aria-label="B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng \u2014 ch\u1EA1m \u0111\u1EC3 \u0111\u1ED5i c\u1EE1" class="pnl fadein nvb" style="position: absolute; right: 20px; top: 88px; width: 430px; box-sizing: border-box; padding: 10px 14px 8px; display: flex; flex-direction: column; gap: 6px; background: rgba(12,92,66,0.94); box-shadow: 0 10px 30px rgba(0,0,0,0.5); z-index: 7; border: 0; cursor: pointer; font-family: inherit; color: #FFFFFF; text-align: left">\n          <span style="display: flex; align-items: center; gap: 12px; width: 100%">\n            <svg class="nvbic" width="58" height="58" viewBox="0 0 48 48" aria-hidden="true" style="flex-shrink: 0"><path d="{{nv.icoD}}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n            <span class="nvtx" style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span class="nvd1" style="display: flex; align-items: center; gap: 10px; min-width: 0"><span class="tnum" style="flex-shrink: 0; font-size: 32px; font-weight: 800; line-height: 1">{{nv.dist}}</span><sc-if value="{{nv.lnRoadOn}}" hint-placeholder-val="{{ false }}"><span class="nvrn">{{nv.lnRoad}}</span></sc-if></span><span style="font-size: 18px; font-weight: 700; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{nv.shortText}}</span></span>\n          </span>\n          <sc-if value="{{nv.lnOn}}" hint-placeholder-val="{{ false }}"><span class="nvln" role="img" aria-label="L\xE0n \u0111\u01B0\u1EDDng: {{nv.lnHint}}"><span class="nvll">L\xC0N \u0110\u01AF\u1EDCNG</span><sc-for list="{{nv.lnArr}}" as="la" hint-placeholder-count="3"><span class="{{la.c}}"><svg width="20" height="26" viewBox="0 0 40 56" aria-hidden="true"><path d="{{la.d}}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></sc-for><span class="nvlh">{{nv.lnHint}}</span></span></sc-if>\n          <span style="display: block; width: 100%; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.2); overflow: hidden"><span style="display: block; height: 100%; width: {{nv.bar}}%; background: #FFFFFF"></span></span>\n          <sc-if value="{{nv.thenIcoOn}}" hint-placeholder-val="{{ false }}"><span style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: #D8FFF0; white-space: nowrap; overflow: hidden"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path d="{{nv.thenIcoD}}" fill="none" stroke="#D8FFF0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>{{nv.thenDist}} \xB7 {{nv.thenShort}}</span></sc-if>\n        </button>\n      </sc-if>\n      <!-- 0.9.31 (#349): while guiding, the direction is a pill in the top row, the same size as the clock and road pills -->\n      <sc-if value="{{nv.topOn}}" hint-placeholder-val="{{ false }}">\n        <button data-zone="1" onClick="{{nv.bnTap}}" aria-label="B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng" class="pnl gl rdp rdp-blue rds-blue nvtop{{nv.topCls}}{{nv.thenCls}}" style="position: absolute; right: 20px; top: 14px; width: {{nv.topW}}px; min-height: {{nv.topH}}px; height: auto; box-sizing: border-box; padding: 0 18px 0 10px; display: flex; align-items: center; gap: 12px; z-index: 7; border: 0; border-radius: 36px; cursor: pointer; font-family: inherit; color: #FFFFFF; text-align: left; overflow: hidden">\n          <svg class="nvbic" width="52" height="52" viewBox="0 0 48 48" aria-hidden="true" style="flex-shrink: 0"><path d="{{nv.icoD}}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n          <span class="nvtx" style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span class="nvd1" style="display: flex; align-items: center; gap: 10px; min-width: 0"><span class="tnum" style="flex-shrink: 0; font-size: 28px; font-weight: 800; line-height: 1">{{nv.dist}}</span><sc-if value="{{nv.lnRoadOn}}" hint-placeholder-val="{{ false }}"><span class="nvrn">{{nv.lnRoad}}</span></sc-if></span><span class="nvins" style="font-size: 16px; font-weight: 700; line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{nv.shortText}}</span>\n            <sc-if value="{{nv.lnOn}}" hint-placeholder-val="{{ false }}"><span class="nvln" role="img" aria-label="L\xE0n \u0111\u01B0\u1EDDng: {{nv.lnHint}}"><sc-if value="{{nv.lnLab}}" hint-placeholder-val="{{ true }}"><span class="nvll">L\xC0N \u0110\u01AF\u1EDCNG</span></sc-if><sc-for list="{{nv.lnArr}}" as="la" hint-placeholder-count="3"><span class="{{la.c}}"><svg width="20" height="26" viewBox="0 0 40 56" aria-hidden="true"><path d="{{la.d}}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></sc-for><span class="nvlh">{{nv.lnHint}}</span></span></sc-if>\n            <sc-if value="{{nv.thenIcoOn}}" hint-placeholder-val="{{ false }}"><span class="nvthen"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path d="{{nv.thenIcoD}}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg><span class="nvthl">r\u1ED3i {{nv.thenDist}} \xB7 {{nv.thenShort}}</span></span></sc-if></span>\n          <span class="nvbar" style="position: absolute; left: 74px; right: 26px; bottom: 7px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.22); overflow: hidden"><span style="display: block; height: 100%; width: {{nv.bar}}%; background: #FFFFFF"></span></span>\n        </button>\n        <!-- 0.9.35 (#406): the "r\u1ED3i \u2026" line now sits inside the turn panel, no separate chip -->\n      </sc-if>\n      <sc-if value="{{nv.bnMini}}" hint-placeholder-val="{{ false }}">\n        <button data-zone="1" onClick="{{nv.bnTap}}" aria-label="B\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng g\u1ECDn \u2014 ch\u1EA1m \u0111\u1EC3 \u0111\u1ED5i c\u1EE1" class="pnl nvb" style="position: absolute; right: 20px; top: 88px; max-width: 430px; height: 52px; box-sizing: border-box; padding: 0 16px 0 10px; display: flex; align-items: center; gap: 10px; background: rgba(12,92,66,0.94); box-shadow: 0 8px 24px rgba(0,0,0,0.45); z-index: 7; border: 0; border-radius: 26px; cursor: pointer; font-family: inherit; color: #FFFFFF">\n          <svg class="nvbic" width="34" height="34" viewBox="0 0 48 48" aria-hidden="true" style="flex-shrink: 0"><path d="{{nv.icoD}}" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n          <span class="tnum" style="font-size: 22px; font-weight: 800; white-space: nowrap">{{nv.dist}}</span>\n          <span style="font-size: 16px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0.95">{{nv.shortText}}</span>\n        </button>\n      </sc-if>\n      <sc-if value="{{nv.bnTiny}}" hint-placeholder-val="{{ false }}">\n        <button onClick="{{nv.bnTap}}" aria-label="Ch\u1EC9 \u0111\u01B0\u1EDDng \u0111ang \u1EA9n \u2014 ch\u1EA1m \u0111\u1EC3 hi\u1EC7n" class="pnl" style="position: absolute; right: 20px; top: {{nv.tinyT}}px; width: 64px; height: 64px; box-sizing: border-box; padding: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(12,92,66,0.9); z-index: 7; border: 0; border-radius: 16px; cursor: pointer; font-family: inherit; color: #FFFFFF">\n          <svg width="30" height="30" viewBox="0 0 48 48" aria-hidden="true"><path d="{{nv.icoD}}" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n          <span class="tnum" style="font-size: 11px; font-weight: 700">{{nv.dist}}</span>\n        </button>\n      </sc-if>\n      <sc-if value="{{nv.waitGps}}" hint-placeholder-val="{{ false }}">\n        <div class="pnl" role="status" style="position: absolute; right: {{nv.gpsR}}px; top: {{nv.gpsTop}}px; height: 34px; box-sizing: border-box; padding: 0 12px; display: flex; align-items: center; gap: 8px; background: rgba(60,72,82,0.92); z-index: 7; border-radius: 17px; color: #E8F1F5; font-size: 13px"><span style="width: 8px; height: 8px; border-radius: 4px; background: #FFC46B; animation: tw 1s steps(1) infinite alternate"></span>{{nv.gpsL}}</div>\n      </sc-if>\n      <sc-if value="{{nv.stopOn}}" hint-placeholder-val="{{ false }}">\n        <div onClick="{{nv.stopNo}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.5); display: flex; align-items: center; justify-content: center; z-index: 22">\n          <div role="dialog" aria-label="D\u1EEBng ch\u1EC9 \u0111\u01B0\u1EDDng?" class="pnl fadein" style="width: 460px; box-sizing: border-box; padding: 18px; display: flex; flex-direction: column; gap: 14px; background: #06192A">\n            <span style="font-size: 22px; font-weight: 800">D\u1EEBng ch\u1EC9 \u0111\u01B0\u1EDDng?</span>\n            <div style="display: flex; gap: 10px"><button onClick="{{nv.stopNo}}" class="btn" style="flex: 1; height: 58px; font-size: 18px">Ch\u1EA1y Ti\u1EBFp</button><button onClick="{{nv.stopYes}}" class="btn btn-r" style="flex: 1; height: 58px; font-size: 18px">D\u1EEBng</button></div>\n          </div>\n        </div>\n      </sc-if>\n\n      <!-- th\u1EBB t\xF3m t\u1EAFt chuy\u1EBFn (xem tr\u01B0\u1EDBc, ch\u01B0a ch\u1EA1y) -->\n      <sc-if value="{{nv.prevOn}}" hint-placeholder-val="{{ false }}">\n        <div class="pnl glb fadein" role="dialog" aria-label="T\xF3m t\u1EAFt \u0111\u01B0\u1EDDng \u0111i" style="position: absolute; right: 84px; bottom: 96px; width: 420px; max-height: {{nv.prevH}}px; box-sizing: border-box; padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; z-index: 6">\n          <div style="display: flex; align-items: center; gap: 10px">\n            <span style="width: 40px; height: 40px; border-radius: 8px; background: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; font-size: 20px"><sc-if value="{{nv.destLogoOn}}" hint-placeholder-val="{{ false }}"><img src="{{nv.destLogo}}" alt="" style="width: 34px; height: 34px; object-fit: contain"></sc-if><sc-if value="{{nv.destIcOn}}" hint-placeholder-val="{{ true }}"><span style="color: #D0202E">\u2691</span></sc-if></span>\n            <div style="flex: 1; min-width: 0"><div style="font-size: 18px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{nv.dest}}</div><div style="font-size: 13px; color: #CFE6EE">{{nv.sum}}</div></div>\n            <button onClick="{{nv.cancel}}" aria-label="Hu\u1EF7 \u0111\u01B0\u1EDDng \u0111i" class="btn" style="width: 40px; height: 40px; padding: 0">\u2715</button>\n          </div>\n          <sc-if value="{{nv.stopsOn}}" hint-placeholder-val="{{ false }}">\n            <div class="scrl" style="max-height: 150px; flex-shrink: 0; display: flex; flex-direction: column; gap: 3px">\n              <sc-for list="{{hj.wps}}" as="w" hint-placeholder-count="2"><div style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; min-height: 36px"><span style="width: 24px; height: 24px; border-radius: 12px; background: {{w.bg}}; border: 2.5px solid #FFFFFF; box-sizing: border-box; flex-shrink: 0; color: #FFFFFF; font-size: 11px; font-weight: 800; display: flex; align-items: center; justify-content: center">{{w.n}}</span><span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{w.name}}</span><button onClick="{{w.up}}" aria-label="L\xEAn" class="btn" style="width: 34px; height: 32px; padding: 0; font-size: 11px; opacity: {{w.upOp}}">\u25B2</button><button onClick="{{w.down}}" aria-label="Xu\u1ED1ng" class="btn" style="width: 34px; height: 32px; padding: 0; font-size: 11px; opacity: {{w.downOp}}">\u25BC</button><button onClick="{{w.del}}" aria-label="B\u1ECF \u0111i\u1EC3m n\xE0y" class="btn" style="width: 34px; height: 32px; padding: 0; color: #FF9A9E">\u2715</button></div></sc-for>\n            </div>\n          </sc-if>\n          <sc-for list="{{nv.alts}}" as="a" hint-placeholder-count="2"><button onClick="{{a.pick}}" aria-pressed="{{a.on}}" style="border: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; border-radius: 8px; background: {{a.bg}}; box-shadow: {{a.ring}}"><span style="font-size: 14px; font-weight: 700; flex: 1; text-align: left">{{a.label}}</span><span style="font-size: 12px; color: #FFD08A">{{a.toll}}</span><span class="tnum" style="font-size: 14px">{{a.info}}</span></button></sc-for>\n          <div style="display: flex; gap: 6px; flex-wrap: wrap"><sc-for list="{{nv.avoid}}" as="v" hint-placeholder-count="3"><button onClick="{{v.tap}}" aria-pressed="{{v.on}}" class="pill" style="height: 32px; padding: 0 10px; font-size: 12px; background: {{v.bg}}; color: {{v.fg}}">{{v.l}}</button></sc-for></div>\n          <sc-if value="{{nv.tollOn}}" hint-placeholder-val="{{ false }}"><div style="font-size: 13px; color: #FFD08A">{{nv.tollL}}</div></sc-if>\n          <sc-if value="{{nv.fuelRtOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{nv.fuelRtGo}}" class="btn" style="justify-content: flex-start; text-align: left; height: auto; min-height: 40px; padding: 6px 10px; font-size: 13px; color: #BFF0CA; white-space: normal">{{nv.fuelRtL}}</button></sc-if>\n          <sc-if value="{{nv.offOn}}" hint-placeholder-val="{{ false }}"><div style="font-size: 12px; color: #8FC3D3">{{nv.offL}}</div></sc-if>\n          <sc-if value="{{nv.msgOn}}" hint-placeholder-val="{{ false }}"><div style="font-size: 13px; color: #FFD08A">{{nv.msg}}</div></sc-if>\n          <div style="display: flex; gap: 6px; flex-shrink: 0"><button onClick="{{nv.addStop}}" class="btn" style="height: 54px; font-size: 15px; padding: 0 14px">\uFF0B Th\xEAm Ch\u1EB7ng</button><sc-if value="{{hj.tidyOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.tidy}}" class="btn" style="height: 54px; font-size: 13px; padding: 0 10px">S\u1EAFp X\u1EBFp G\u1ECDn</button></sc-if><button onClick="{{nv.start}}" class="btn btn-o" style="flex: 1; height: 54px; font-size: 19px">\u0110i</button></div>\n          <div style="display: flex; gap: 6px"><span style="font-size: 12px; color: #9FB6C2; align-self: center; white-space: nowrap">M\u1EDF b\u1EB1ng</span><button onClick="{{nv.gmaps}}" class="btn" style="flex: 1; height: 38px; font-size: 13px">Google Maps</button><button onClick="{{nv.waze}}" class="btn" style="flex: 1; height: 38px; font-size: 13px">Waze</button><button onClick="{{nv.here}}" class="btn" style="flex: 1; height: 38px; font-size: 13px">HERE WeGo</button></div>\n          <div style="font-size: 11px; color: #8FC3D3">Th\u1EDDi gian \u01B0\u1EDBc t\xEDnh theo \u0111\u01B0\u1EDDng, ch\u01B0a t\xEDnh k\u1EB9t xe.</div>\n        </div>\n      </sc-if>\n\n      <!-- 0.9.31 (#350): the two round voice buttons sit stacked above the mic; the arrival pill and \u2715 are in the mic row -->\n      <sc-if value="{{nv.etaMini}}" hint-placeholder-val="{{ false }}">\n        <div class="etarnd" style="position: absolute; left: 30px; bottom: 96px; display: flex; flex-direction: column-reverse; gap: 8px; z-index: 6"><button onClick="{{av.tap}}" aria-label="\xC2m l\u01B0\u1EE3ng tr\u1EE3 l\xFD {{av.pL}}" aria-expanded="{{av.onA}}" class="pnl glb asvbtn" style="width: 46px; height: 46px; border: 0; border-radius: 23px; padding: 0; cursor: pointer; pointer-events: auto; display: flex; align-items: center; justify-content: center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFD08A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="9" r="3.2"></circle><path d="M2.5 20c.6-3.4 2.8-5.4 5.5-5.4s4.9 2 5.5 5.4"></path><path d="M16 8.5a3.5 3.5 0 0 1 0 5"></path><path d="M18.6 6a7 7 0 0 1 0 10"></path></svg></button><button onClick="{{nv.voice}}" aria-label="{{nv.voiceA}}" class="pnl glb" style="width: 46px; height: 46px; border: 0; border-radius: 23px; padding: 0; font-size: 20px; cursor: pointer; pointer-events: auto">{{nv.voiceIc}}</button></div>\n      </sc-if>\n      <!-- th\u1EBB gi\u1EDD t\u1EDBi (\u0111ang ch\u1EA1y) -->\n      <sc-if value="{{nv.etaOn}}" hint-placeholder-val="{{ false }}">\n        <div data-hzcover="1" class="pnl glb" style="position: absolute; left: 94px; bottom: 22px; width: {{nv.etaW}}px; height: 66px; box-sizing: border-box; padding: 0 8px 0 16px; display: flex; align-items: center; gap: 8px; z-index: 6">\n          <div style="flex: 1; min-width: 0"><div class="tnum" style="font-size: 24px; font-weight: 800; color: #7BD88F; line-height: 1.1; white-space: nowrap">{{nv.eta}} <span style="font-size: 13px; font-weight: 600; color: #CFE6EE">t\u1EDBi n\u01A1i</span></div><div style="font-size: 13px; color: #CFE6EE; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{nv.left}} \xB7 {{nv.km}} \xB7 {{nv.dest}}</div></div>\n          <button onClick="{{nv.etaTap}}" aria-label="Thu g\u1ECDn" class="btn" style="width: 40px; height: 48px; padding: 0">\u25BE</button>\n          <button onClick="{{av.tap}}" aria-label="\xC2m l\u01B0\u1EE3ng tr\u1EE3 l\xFD {{av.pL}}" aria-expanded="{{av.onA}}" class="btn asvbtn" style="width: 48px; height: 48px; padding: 0; cursor: pointer; pointer-events: auto; display: flex; align-items: center; justify-content: center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFD08A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="9" r="3.2"></circle><path d="M2.5 20c.6-3.4 2.8-5.4 5.5-5.4s4.9 2 5.5 5.4"></path><path d="M16 8.5a3.5 3.5 0 0 1 0 5"></path><path d="M18.6 6a7 7 0 0 1 0 10"></path></svg></button><button onClick="{{nv.voice}}" aria-label="{{nv.voiceA}}" class="btn" style="width: 48px; height: 48px; padding: 0; font-size: 20px">{{nv.voiceIc}}</button><button onClick="{{nv.vlTap}}" aria-label="\u0110\u1ED5i gi\u1ECDng ch\u1EC9 \u0111\u01B0\u1EDDng Vi\u1EC7t / English" class="btn" style="width: 46px; height: 48px; padding: 0; font-size: 14px; font-weight: 800; color: #FFD08A">{{nv.vlT}}</button>\n          <button onClick="{{nv.share}}" aria-label="G\u1EEDi gi\u1EDD t\u1EDBi b\u1EB1ng tin nh\u1EAFn" class="btn" style="height: 48px; font-size: 13px">G\u1EEDi ETA</button>\n          <button onClick="{{nv.stop}}" class="btn" style="height: 48px; font-size: 15px; color: #FFFFFF; background: #C8343A">D\u1EEBng</button>\n        </div>\n      </sc-if>\n      <sc-if value="{{nv.arrivedOn}}" hint-placeholder-val="{{ false }}">\n        <div class="pnl glb fadein arrdone" role="status" style="position: absolute; right: 20px; top: 88px; width: 470px; height: 70px; box-sizing: border-box; padding: 0 10px 0 18px; display: flex; align-items: center; gap: 10px; z-index: 7; background: rgba(12,92,66,0.94)">\n          <span style="flex: 1; font-size: 20px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{nv.arrivedL}}</span>\n          <button onClick="{{nv.done}}" class="btn btn-o" style="height: 48px">Xong</button>\n        </div>\n      </sc-if>\n\n      <!-- n\xFAt b\u1EA3n \u0111\u1ED3: + \u2212 v\u1ECB tr\xED, c\u1EA3 chuy\u1EBFn, h\u01B0\u1EDBng -->\n      <sc-if value="{{nv.ctlOn}}" hint-placeholder-val="{{ false }}">\n        <div data-zone="1" data-fly="r" style="position: absolute; right: 20px; top: {{nv.ctlTop}}px; display: flex; flex-direction: column; align-items: flex-end; gap: {{nv.cbG}}px; z-index: 5">\n          <sc-if value="{{hdrBtns}}" hint-placeholder-val="{{ false }}"><button onClick="{{hideApp}}" aria-label="\u1EA8n app xu\u1ED1ng \u2014 nh\u1EA1c v\xE0 ch\u1EC9 \u0111\u01B0\u1EDDng v\u1EABn ch\u1EA1y" title="\u1EA8n app" class="btn glr hidebtn" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; margin-bottom: 10px; padding: 0; color: #6FB4FF"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10"></path><path d="M7.5 10l4.5 4.5 4.5-4.5"></path><path d="M5 19.5h14"></path></svg></button></sc-if>\n          <sc-if value="{{layA}}" hint-placeholder-val="{{ false }}">\n        <button onClick="{{openExit}}" aria-label="Tho\xE1t ch\u01B0\u01A1ng tr\xECnh" title="Tho\xE1t" class="btn glr" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; margin-bottom: 6px; padding: 0; color: #FF9A9E"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v9"></path><path d="M18.4 6.6a9 9 0 1 1-12.8 0"></path></svg></button>\n        <button onClick="{{hideApp}}" aria-label="\u1EA8n app xu\u1ED1ng \u2014 nh\u1EA1c v\xE0 ch\u1EC9 \u0111\u01B0\u1EDDng v\u1EABn ch\u1EA1y" title="\u1EA8n app" class="btn glr hidebtn" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; margin-bottom: 10px; padding: 0; color: #6FB4FF"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10"></path><path d="M7.5 10l4.5 4.5 4.5-4.5"></path><path d="M5 19.5h14"></path></svg></button>\n        <button onClick="{{gearTap}}" onPointerDown="{{gearDown}}" onPointerUp="{{gearUp}}" aria-label="C\xE0i \u0110\u1EB7t \u2014 b\u1EA5m gi\u1EEF \u0111\u1EC3 s\u1EAFp x\u1EBFp m\xE0n h\xECnh" title="C\xE0i \u0110\u1EB7t" class="btn glr" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; padding: 0; color: #FBB040; touch-action: none"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg></button>\n          </sc-if>\n          <sc-if value="{{nv.zoomOn}}" hint-placeholder-val="{{ true }}"><button onClick="{{nv.zin}}" aria-label="Ph\xF3ng to" class="btn glr" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; padding: 0; font-size: 28px">+</button>\n          <button onClick="{{nv.zout}}" aria-label="Thu nh\u1ECF" class="btn glr" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; padding: 0; font-size: 28px">\u2212</button></sc-if>\n          <button onClick="{{nv.loc}}" aria-label="V\u1EC1 v\u1ECB tr\xED xe" class="btn glr" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; padding: 0; color: {{nv.locC}}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="7"></circle><circle cx="12" cy="12" r="2.5" fill="currentColor"></circle><path d="M12 1v4M12 19v4M1 12h4M19 12h4"></path></svg></button>\n          <sc-if value="{{nv.fitOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{nv.fit}}" aria-label="Xem c\u1EA3 chuy\u1EBFn" title="Xem c\u1EA3 chuy\u1EBFn" class="btn glr" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; padding: 0"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"></path></svg></button></sc-if>\n          <button onClick="{{nv.lyTap}}" aria-label="Ki\u1EC3u b\u1EA3n \u0111\u1ED3: {{nv.lyName}}" aria-expanded="{{nv.lyOpen}}" class="btn glr" style="width: {{nv.cbS}}px; height: {{nv.cbS}}px; padding: 0"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#CFF6FF" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5-10-5Z"></path><path d="m2 12 10 5 10-5"></path><path d="m2 16 10 5 10-5"></path></svg></button>\n          <sc-if value="{{nv.lyOpen}}" hint-placeholder-val="{{ false }}">\n            <div class="pnl glb" role="menu" aria-label="Ki\u1EC3u b\u1EA3n \u0111\u1ED3" style="position: absolute; right: 64px; top: 0; width: 190px; padding: 8px; display: flex; flex-direction: column; gap: 6px; z-index: 8">\n              <sc-for list="{{nv.lyOpts}}" as="o" hint-placeholder-count="5"><button onClick="{{o.pick}}" role="menuitemradio" aria-checked="{{o.on}}" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 16px; color: {{o.fg}}; background: {{o.bg}}">{{o.ic}} {{o.label}}</button></sc-for>\n            </div>\n          </sc-if>\n          <!-- 0.9.31 (#349): no compass button (Tom: cho g\u1ECDn) -->\n          <!-- 0.9.15 (#146): b\u1EA3ng t\u1ED1c \u0111\u1ED9 d\u01B0\u1EDBi La B\xE0n \u2014 3 ki\u1EC3u (b\u1EA5m \u0111\u1EC3 \u0111\u1ED5i ki\u1EC3u) \xB7 0.9.16 (#151): t\u1EF1 thu nh\u1ECF, kh\xF4ng \u0111\xE8 thanh nh\u1EA1c -->\n          <div id="tcspp" style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px; transform-origin: top right; transform: scale({{spp.k}}); margin-top: {{spp.mt}}px">\n          <sc-if value="{{spp.schoolOn}}" hint-placeholder-val="{{ false }}"><span class="spschool" role="status"><span style="font-size: 10px; font-weight: 800; letter-spacing: 0.5px">V\xD9NG TR\u01AF\u1EDCNG</span><span class="tnum" style="font-size: 26px; font-weight: 800; line-height: 1">40</span><span style="font-size: 10px">{{spp.schoolT}}</span></span></sc-if>\n          <sc-if value="{{spp.statsOn}}" hint-placeholder-val="{{ false }}"><span class="spstats">{{spp.statsL}}</span></sc-if>\n          <sc-if value="{{spp.sam}}" hint-placeholder-val="{{ false }}">\n            <button onClick="{{spp.cycle}}" onPointerDown="{{spp.down}}" onPointerUp="{{spp.up}}" onPointerLeave="{{spp.up}}" aria-label="{{spp.aria}}" class="spsam spst-{{spp.st}} {{spp.blink}}" style="background: {{spp.fill}}"><sc-if value="{{spp.ringOn}}" hint-placeholder-val="{{ false }}"><svg class="spring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="6"></circle><circle cx="60" cy="60" r="56" fill="none" stroke="{{spp.ringCol}}" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="{{spp.ringDash}}" transform="rotate(-90 60 60)"></circle></svg></sc-if><span class="tnum spv" style="font-size: 36px; font-weight: 700; line-height: 1">{{spp.v}}</span><span style="font-size: 11px">km/g</span>\n              <sc-if value="{{spp.limOn}}" hint-placeholder-val="{{ true }}"><span class="splim tnum">{{spp.lim}}</span></sc-if></button>\n          </sc-if>\n          <sc-if value="{{spp.au}}" hint-placeholder-val="{{ false }}">\n            <button onClick="{{spp.cycle}}" onPointerDown="{{spp.down}}" onPointerUp="{{spp.up}}" onPointerLeave="{{spp.up}}" aria-label="{{spp.aria}}" class="spau pnl {{spp.blink}}"><span style="display: flex; flex-direction: column; align-items: center"><span class="tnum spnum spv" style="font-size: 36px; font-weight: 700; line-height: 1; color: {{spp.numCol}}">{{spp.v}}</span><span style="font-size: 11px; opacity: 0.8">km/g</span></span>\n              <sc-if value="{{spp.limOn}}" hint-placeholder-val="{{ true }}"><span class="spausign tnum">{{spp.lim}}</span></sc-if></button>\n          </sc-if>\n          <sc-if value="{{spp.arcS}}" hint-placeholder-val="{{ false }}">\n            <button onClick="{{spp.cycle}}" onPointerDown="{{spp.down}}" onPointerUp="{{spp.up}}" onPointerLeave="{{spp.up}}" aria-label="{{spp.aria}}" class="sparc pnl {{spp.blink}}"><svg width="132" height="104" viewBox="0 0 120 94" aria-hidden="true"><path d="M15 80 A48 48 0 1 1 105 80" fill="none" stroke="rgba(120,140,160,0.28)" stroke-width="10" stroke-linecap="round"></path><path d="M15 80 A48 48 0 1 1 105 80" fill="none" stroke="{{spp.arcCol}}" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="{{spp.dash}}"></path><sc-if value="{{spp.limOn}}" hint-placeholder-val="{{ true }}"><line x1="{{spp.tkX1}}" y1="{{spp.tkY1}}" x2="{{spp.tkX2}}" y2="{{spp.tkY2}}" stroke="#D7261E" stroke-width="3.5"></line></sc-if></svg>\n              <span style="position: absolute; left: 0; right: 0; top: 38px; display: flex; flex-direction: column; align-items: center"><span class="tnum spnum spv" style="font-size: 30px; font-weight: 700; line-height: 1; color: {{spp.numCol}}">{{spp.v}}</span><span style="font-size: 11px; opacity: 0.8">km/g{{spp.limTxt}}</span></span></button>\n          </sc-if>\n          <sc-if value="{{spp.min}}" hint-placeholder-val="{{ false }}">\n            <button onClick="{{spp.cycle}}" onPointerDown="{{spp.down}}" onPointerUp="{{spp.up}}" onPointerLeave="{{spp.up}}" aria-label="{{spp.aria}}" class="spmin {{spp.blink}}"><span class="tnum spnum spv" style="font-size: 52px; font-weight: 700; line-height: 1; color: {{spp.numCol}}">{{spp.v}}</span><span style="font-size: 12px">km/g{{spp.limTxt}}</span></button>\n          </sc-if>\n          <sc-if value="{{spp.cmpOn}}" hint-placeholder-val="{{ false }}"><span class="spcmp" aria-label="H\u01B0\u1EDBng xe {{spp.cmpL}}"><svg width="44" height="44" viewBox="-22 -22 44 44" aria-hidden="true"><g transform="rotate({{spp.cmpRot}})"><path d="M0 -17 L6 2 L0 -2 L-6 2 Z" fill="#D7261E"></path><path d="M0 17 L6 -2 L0 2 L-6 -2 Z" fill="#9AA8B3"></path></g></svg><span style="font-size: 11px; font-weight: 700">{{spp.cmpL}}</span></span></sc-if>\n          <sc-if value="{{spp.a}}" hint-placeholder-val="{{ false }}">\n            <button onClick="{{spp.cycle}}" onPointerDown="{{spp.down}}" onPointerUp="{{spp.up}}" onPointerLeave="{{spp.up}}" aria-label="{{spp.aria}}" class="{{spp.blink}}" style="border: 0; padding: 0; cursor: pointer; font-family: inherit; width: 116px; border-radius: 18px; overflow: hidden; background: #FFFFFF; box-shadow: 0 8px 22px rgba(0,0,0,0.45); display: flex; flex-direction: column; align-items: center">\n              <sc-if value="{{spp.limOn}}" hint-placeholder-val="{{ true }}"><span style="padding: 9px 0 7px"><span style="width: 80px; height: 80px; border-radius: 40px; border: 9px solid #D6202A; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 800; color: #111111; font-family: Overpass, sans-serif">{{spp.lim}}</span></span></sc-if>\n              <span style="width: 100%; padding: 6px 0 9px; background: {{spp.bg}}; color: #FFFFFF; display: flex; flex-direction: column; align-items: center"><span class="tnum spv" style="font-size: 40px; font-weight: 800; line-height: 1">{{spp.v}}</span><span style="font-size: 12px; opacity: 0.85">km/g</span></span>\n            </button>\n          </sc-if>\n          <sc-if value="{{spp.b}}" hint-placeholder-val="{{ false }}">\n            <button onClick="{{spp.cycle}}" onPointerDown="{{spp.down}}" onPointerUp="{{spp.up}}" onPointerLeave="{{spp.up}}" aria-label="{{spp.aria}}" class="{{spp.blink}}" style="position: relative; border: 0; padding: 0; cursor: pointer; font-family: inherit; width: 140px; height: 140px; background: transparent">\n              <svg width="140" height="140" viewBox="0 0 120 120" aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0"><circle cx="60" cy="60" r="52" fill="#08161F"></circle><path d="M24.6 95.4A50 50 0 1 1 95.4 95.4" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="9" stroke-linecap="round"></path><path d="M24.6 95.4A50 50 0 1 1 95.4 95.4" fill="none" stroke="{{spp.arcC}}" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="{{spp.arc}} 100"></path></svg>\n              <span style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; color: {{spp.numC}}"><span class="tnum spv" style="font-size: 44px; font-weight: 800; line-height: 1">{{spp.v}}</span><span style="font-size: 12px; color: #CFE6EE">km/g</span></span>\n              <sc-if value="{{spp.limOn}}" hint-placeholder-val="{{ true }}"><span style="position: absolute; right: -6px; top: -6px; width: 50px; height: 50px; border-radius: 25px; background: #FFFFFF; border: 6px solid #D6202A; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; color: #111111">{{spp.lim}}</span></sc-if>\n            </button>\n          </sc-if>\n          <sc-if value="{{spp.c}}" hint-placeholder-val="{{ false }}">\n            <button onClick="{{spp.cycle}}" onPointerDown="{{spp.down}}" onPointerUp="{{spp.up}}" onPointerLeave="{{spp.up}}" aria-label="{{spp.aria}}" class="{{spp.blink}}" style="position: relative; border: 0; padding: 0; cursor: pointer; font-family: inherit; width: 136px; height: 136px; border-radius: 68px; box-sizing: border-box; border: 13px solid {{spp.cRing}}; background: {{spp.cBg}}; color: {{spp.cFg}}; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 8px 22px rgba(0,0,0,0.45)">\n              <sc-if value="{{spp.limOn}}" hint-placeholder-val="{{ true }}"><span style="position: absolute; top: -13px; background: {{spp.cRing}}; color: {{spp.cTag}}; font-size: 13px; font-weight: 800; padding: 0 8px; border-radius: 7px">{{spp.lim}}</span></sc-if>\n              <span class="tnum spv" style="font-size: 44px; font-weight: 800; line-height: 1">{{spp.v}}</span><span style="font-size: 12px; opacity: 0.75">km/g</span>\n            </button>\n          </sc-if>\n          <sc-if value="{{spp.aheadOn}}" hint-placeholder-val="{{ false }}"><span class="pnl glb" style="padding: 4px 10px; font-size: 13px; color: #FFD08A; white-space: nowrap">300 m n\u1EEFa: {{spp.ahead}}</span></sc-if>\n          </div>\n        </div>\n      </sc-if>\n\n      <!-- ===== H\xC0NH TR\xCCNH (#63, #66) ===== -->\n      <sc-if value="{{hj.min}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.toggle}}" class="pill glb" style="position: absolute; left: 20px; top: 140px; height: 44px; z-index: 6; background: rgba(4,18,30,0.8); color: #FFD08A">\u27A4 H\xE0nh Tr\xECnh \u25B8</button></sc-if>\n      <sc-if value="{{hj.on}}" hint-placeholder-val="{{ false }}">\n        <section aria-label="H\xE0nh Tr\xECnh" class="pnl glb" style="position: absolute; left: 20px; top: 138px; width: 392px; bottom: 92px; box-sizing: border-box; padding: 12px; display: flex; flex-direction: column; gap: 7px; z-index: 6; overflow: hidden">\n          <div style="display: flex; align-items: center; gap: 8px"><span class="lbl" style="flex: 1">H\xC0NH TR\xCCNH</span><button onClick="{{hj.toggle}}" aria-label="Thu g\u1ECDn b\u1EA3ng" class="btn" style="width: 38px; height: 34px; padding: 0">\u25C0</button></div>\n          <sc-if value="{{hj.habitOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.habitGo}}" style="border: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; padding: 8px 12px; border-radius: 10px; background: rgba(251,176,64,0.14); box-shadow: inset 0 0 0 1px rgba(251,176,64,0.6); display: flex; align-items: center; gap: 8px"><span style="flex: 1; font-size: 14px">{{hj.habitL}}</span><span style="font-weight: 800; color: #FBB040">\u0110i \u27A4</span></button></sc-if>\n          <sc-if value="{{hj.parkOn}}" hint-placeholder-val="{{ false }}">\n            <div style="padding: 8px 10px; border-radius: 10px; background: rgba(47,107,245,0.14); box-shadow: inset 0 0 0 1px rgba(47,107,245,0.55); display: flex; flex-direction: column; gap: 6px">\n              <div style="display: flex; align-items: center; gap: 6px"><button onClick="{{hj.parkSee}}" style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">\u{1F17F} {{hj.parkL}}</button><button onClick="{{hj.parkX}}" aria-label="B\u1ECF ch\u1ED7 \u0111\u1EADu xe n\xE0y" class="btn" style="width: 30px; height: 30px; padding: 0; flex-shrink: 0">\u2715</button></div>\n              <div style="display: flex; gap: 6px; align-items: center"><span style="font-size: 11px; color: #8FC3D3">Nh\u1EAFc h\u1EBFt gi\u1EDD:</span><sc-for list="{{hj.parkRemind}}" as="k" hint-placeholder-count="3"><button onClick="{{k.tap}}" aria-pressed="{{k.on}}" class="pill" style="height: 28px; padding: 0 10px; font-size: 12px; background: {{k.bg}}; color: {{k.fg}}">{{k.l}}</button></sc-for><span style="font-size: 11px; color: #FFD08A">{{hj.parkR}}</span></div>\n            </div>\n          </sc-if>\n          <div style="display: flex; flex-direction: column; gap: 0">\n            <div style="display: flex; align-items: center; gap: 10px; height: 32px"><span style="width: 22px; height: 22px; border-radius: 11px; background: #14A05A; border: 2.5px solid #FFFFFF; box-sizing: border-box; flex-shrink: 0"></span><span style="font-size: 14px; color: #CFE6EE">T\u1EEB: V\u1ECB tr\xED hi\u1EC7n t\u1EA1i</span></div>\n            <sc-for list="{{hj.wps}}" as="w" hint-placeholder-count="2">\n              <div style="display: flex; flex-direction: column">\n                <span aria-hidden="true" style="width: 0; height: 10px; margin-left: 10px; border-left: 2px dotted #A9C7D4"></span>\n                <div style="display: flex; align-items: center; gap: 8px; min-height: 34px">\n                  <span style="width: 22px; height: 22px; border-radius: 11px; background: {{w.bg}}; border: 2.5px solid #FFFFFF; box-sizing: border-box; flex-shrink: 0; color: #FFFFFF; font-size: 11px; font-weight: 800; display: flex; align-items: center; justify-content: center">{{w.n}}</span>\n                  <sc-if value="{{w.logoOn}}" hint-placeholder-val="{{ false }}"><img src="{{w.logo}}" alt="" style="width: 20px; height: 20px; border-radius: 4px; background: #FFFFFF"></sc-if>\n                  <span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{w.name}}</span>\n                  <button onClick="{{w.up}}" aria-label="L\xEAn" class="btn" style="width: 30px; height: 28px; padding: 0; font-size: 11px; opacity: {{w.upOp}}">\u25B2</button>\n                  <button onClick="{{w.down}}" aria-label="Xu\u1ED1ng" class="btn" style="width: 30px; height: 28px; padding: 0; font-size: 11px; opacity: {{w.downOp}}">\u25BC</button>\n                  <button onClick="{{w.del}}" aria-label="B\u1ECF \u0111i\u1EC3m n\xE0y" class="btn" style="width: 30px; height: 28px; padding: 0; color: #FF9A9E">\u2715</button>\n                </div>\n              </div>\n            </sc-for>\n          </div>\n          <div style="position: relative">\n            <input type="text" aria-label="\u0110i \u0111\xE2u?" value="{{hj.q}}" placeholder="{{hj.ph}}" disabled="{{hj.lock}}" onInput="{{hj.type}}" style="width: 100%; box-sizing: border-box; height: 46px; border: 0; border-radius: 10px; padding: 0 14px; font-family: inherit; font-size: 16px; background: rgba(13,44,64,0.92); color: #FFFFFF; box-shadow: inset 0 0 0 1px rgba(251,176,64,0.55); outline: none">\n          </div>\n          <sc-if value="{{hj.resOn}}" hint-placeholder-val="{{ false }}">\n            <div class="scrl" style="max-height: 220px; display: flex; flex-direction: column; gap: 2px; background: rgba(4,18,30,0.9); border-radius: 10px; padding: 4px">\n              <sc-for list="{{hj.res}}" as="r" hint-placeholder-count="3"><button onClick="{{r.pick}}" style="flex-shrink: 0; width: 100%; border: 0; background: transparent; cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; align-items: center; gap: 10px; padding: 6px 8px; border-radius: 8px; text-align: left"><span style="width: 34px; height: 34px; border-radius: 8px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; font-size: 17px; flex-shrink: 0; overflow: hidden"><sc-if value="{{r.logoOn}}" hint-placeholder-val="{{ false }}"><img src="{{r.logo}}" alt="" style="width: 28px; height: 28px; object-fit: contain"></sc-if><sc-if value="{{r.icOn}}" hint-placeholder-val="{{ true }}"><span>{{r.icon}}</span></sc-if></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span><span style="font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span><span style="font-size: 11px; color: #FFD08A; white-space: nowrap">{{r.km}}</span></button></sc-for>\n            </div>\n          </sc-if>\n          <sc-if value="{{hj.wpOn}}" hint-placeholder-val="{{ false }}"><div style="display: flex; gap: 6px"><sc-if value="{{hj.tidyOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.tidy}}" class="btn" style="flex: 1; height: 40px; font-size: 13px">S\u1EAFp X\u1EBFp G\u1ECDn</button></sc-if><button onClick="{{nv.start}}" class="btn btn-o" style="flex: 1; height: 40px; font-size: 15px">B\u1EAFt \u0110\u1EA7u</button></div></sc-if>\n          <div role="tablist" style="display: flex; gap: 4px"><sc-for list="{{hj.tabs}}" as="t" hint-placeholder-count="4"><button onClick="{{t.tap}}" role="tab" aria-selected="{{t.on}}" class="pill" style="flex: 1; height: 34px; padding: 0 4px; font-size: 13px; background: {{t.bg}}; color: {{t.fg}}">{{t.l}}</button></sc-for></div>\n          <div class="scrl" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 4px">\n            <sc-if value="{{hj.emptyOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 13px; color: #8FC3D3; padding: 10px 4px; line-height: 1.45">{{hj.empty}}</span></sc-if>\n            <sc-if value="{{hj.workOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.workSet}}" class="btn" style="flex-shrink: 0; height: 36px; font-size: 13px">\u{1F4BC} L\u01B0u ch\u1ED7 \u0111ang \u0111\u1EADu l\xE0 Ch\u1ED7 L\xE0m</button></sc-if>\n            <sc-if value="{{hj.rowsOn}}" hint-placeholder-val="{{ false }}">\n              <sc-for list="{{hj.rows}}" as="r" hint-placeholder-count="4">\n                <div style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; background: rgba(255,255,255,0.04)">\n                  <span style="width: 36px; height: 36px; border-radius: 8px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; overflow: hidden"><sc-if value="{{r.logoOn}}" hint-placeholder-val="{{ false }}"><img src="{{r.logo}}" alt="" style="width: 30px; height: 30px; object-fit: contain"></sc-if><sc-if value="{{r.icOn}}" hint-placeholder-val="{{ true }}"><span>{{r.icon}}</span></sc-if></span>\n                  <button onClick="{{r.pick}}" style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; display: flex; flex-direction: column"><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{{r.name}}</span><span style="font-size: 11px; color: #8FC3D3">{{r.sub}}</span></button>\n                  <button onClick="{{r.addStop}}" aria-label="Th\xEAm l\xE0m \u0111i\u1EC3m d\u1EEBng" class="btn" style="width: 34px; height: 34px; padding: 0; font-size: 16px">\uFF0B</button>\n                  <sc-if value="{{r.actOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{r.act}}" aria-label="{{r.actA}}" class="btn" style="width: 34px; height: 34px; padding: 0">{{r.actL}}</button></sc-if>\n                  <button onClick="{{r.go}}" aria-label="\u0110i t\u1EDBi \u0111\xE2y" class="btn btn-o" style="width: 40px; height: 34px; padding: 0">\u27A4</button>\n                </div>\n              </sc-for>\n            </sc-if>\n            <sc-if value="{{hj.tr.list}}" hint-placeholder-val="{{ false }}">\n              <div style="flex-shrink: 0; display: flex; gap: 6px; align-items: center"><input value="{{hj.tr.q}}" onInput="{{hj.tr.setQ}}" disabled="{{hj.tr.qLock}}" placeholder="{{hj.tr.qPh}}" aria-label="T\xECm chuy\u1EBFn \u0111i" style="flex: 1; min-width: 0; height: 38px; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(255,255,255,0.14); background: rgba(0,0,0,0.25); color: #E8F1F5; padding: 0 12px; font-size: 14px; font-family: inherit"><button onClick="{{hj.tr.selTap}}" class="btn" style="flex-shrink: 0; height: 38px; padding: 0 12px; font-size: 13px; display: flex; align-items: center; justify-content: center">{{hj.tr.selL}}</button></div>\n              <div style="flex-shrink: 0; display: flex; gap: 4px; flex-wrap: wrap"><sc-for list="{{hj.tr.chips}}" as="c" hint-placeholder-count="4"><button onClick="{{c.tap}}" aria-pressed="{{c.on}}" class="pill" style="height: 30px; padding: 0 10px; border: 0; border-radius: 15px; background: {{c.bg}}; color: {{c.fg}}; font-size: 12px; font-family: inherit; cursor: pointer; display: flex; align-items: center; justify-content: center">{{c.l}}</button></sc-for></div>\n              <sc-if value="{{hj.tr.sendSelOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{hj.tr.sendSel}}" class="btn btn-o" style="flex-shrink: 0; height: 38px; font-size: 14px; display: flex; align-items: center; justify-content: center">\u{1F4E4} {{hj.tr.sendSelL}}</button></sc-if>\n              <sc-if value="{{hj.tr.none}}" hint-placeholder-val="{{ false }}"><span style="font-size: 13px; color: #8FC3D3; padding: 10px 4px; line-height: 1.45">{{hj.tr.empty}}</span></sc-if>\n              <sc-for list="{{hj.tr.rows}}" as="r" hint-placeholder-count="4">\n                <sc-if value="{{r.hdr}}" hint-placeholder-val="{{ false }}"><span class="lbl" style="flex-shrink: 0; padding: 6px 4px 0">{{r.day}}</span></sc-if>\n                <sc-if value="{{r.card}}" hint-placeholder-val="{{ true }}"><button onClick="{{r.open}}" style="flex-shrink: 0; display: flex; align-items: center; gap: 10px; padding: 6px 8px; border: 0; border-radius: 10px; background: {{r.bg}}; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left">\n                  <sc-if value="{{r.selOn}}" hint-placeholder-val="{{ false }}"><span style="width: 22px; font-size: 18px; text-align: center; flex-shrink: 0">{{r.selL}}</span></sc-if>\n                  <svg width="64" height="46" viewBox="0 0 64 46" style="flex-shrink: 0; border-radius: 8px; background: rgba(14,136,170,0.18)"><path d="{{r.d}}" fill="none" stroke="#48B0C8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n                  <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.line}}</span><span style="font-size: 12px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span>\n                  <span style="flex-shrink: 0; font-size: 13px; color: #FBB040">{{r.flag}}</span>\n                </button></sc-if>\n              </sc-for>\n              <span style="flex-shrink: 0; font-size: 11px; color: #8FC3D3; padding: 4px">{{hj.tr.count}}</span>\n            </sc-if>\n            <sc-if value="{{hj.tr.detail}}" hint-placeholder-val="{{ false }}">\n              <div style="flex-shrink: 0; display: flex; align-items: center; gap: 6px"><button onClick="{{hj.tr.t.back}}" aria-label="Quay l\u1EA1i danh s\xE1ch" class="btn" style="width: 38px; height: 38px; padding: 0; display: flex; align-items: center; justify-content: center">\u2190</button><span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{hj.tr.t.title}}</span></div>\n              <svg viewBox="0 0 520 230" style="flex-shrink: 0; width: 100%; height: auto; border-radius: 10px; background: rgba(14,136,170,0.14)"><path d="{{hj.tr.t.d}}" fill="none" stroke="#48B0C8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></path><sc-for list="{{hj.tr.t.marks}}" as="m" hint-placeholder-count="1"><circle cx="{{m.x}}" cy="{{m.y}}" r="9" fill="#FBB040" stroke="#2A1A00" stroke-width="2" onClick="{{m.go}}" style="cursor: pointer"></circle></sc-for><circle cx="{{hj.tr.t.dx}}" cy="{{hj.tr.t.dy}}" r="8" fill="#FFFFFF" stroke="#0E88AA" stroke-width="3"></circle></svg>\n              <sc-if value="{{hj.tr.t.loading}}" hint-placeholder-val="{{ false }}"><span style="font-size: 12px; color: #8FC3D3">\u0110ang m\u1EDF chuy\u1EBFn\u2026</span></sc-if>\n              <input type="range" min="0" max="{{hj.tr.t.dur}}" value="{{hj.tr.t.at}}" onInput="{{hj.tr.t.setAt}}" aria-label="Tua l\u1EA1i chuy\u1EBFn \u0111i" style="flex-shrink: 0; width: 100%; accent-color: #FBB040">\n              <span style="flex-shrink: 0; font-size: 13px; font-weight: 600">{{hj.tr.t.now}}</span>\n              <span style="flex-shrink: 0; font-size: 12px; color: #CFE3EA; line-height: 1.4; min-height: 34px">{{hj.tr.t.said}}</span>\n              <sc-if value="{{hj.tr.t.warnOn}}" hint-placeholder-val="{{ false }}"><span style="flex-shrink: 0; font-size: 12px; color: #FBB040">\u26A0 {{hj.tr.t.warn}}</span></sc-if>\n              <div style="flex-shrink: 0; display: flex; gap: 6px"><button onClick="{{hj.tr.t.send}}" class="btn btn-o" style="flex: 1; height: 40px; font-size: 14px; display: flex; align-items: center; justify-content: center">\u{1F4E4} G\u1EEDi</button><button onClick="{{hj.tr.t.keep}}" class="btn" style="flex: 1; height: 40px; font-size: 14px; display: flex; align-items: center; justify-content: center">{{hj.tr.t.keepL}}</button><button onClick="{{hj.tr.t.del}}" class="btn" style="width: 64px; height: 40px; font-size: 14px; color: #FF9A9E; display: flex; align-items: center; justify-content: center">Xo\xE1</button></div>\n            </sc-if>\n            <sc-if value="{{hj.logOn}}" hint-placeholder-val="{{ false }}">\n              <sc-for list="{{hj.logRows}}" as="l" hint-placeholder-count="3">\n                <div style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; background: {{l.bg}}">\n                  <button onClick="{{l.show}}" aria-pressed="{{l.on}}" style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; display: flex; flex-direction: column"><span style="font-size: 11px; color: #8FC3D3">{{l.when}}</span><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{{l.name}}</span><span style="font-size: 11px; color: #FFD08A">{{l.km}}</span></button>\n                  <button onClick="{{l.del}}" aria-label="Xo\xE1 chuy\u1EBFn n\xE0y" class="btn" style="width: 34px; height: 34px; padding: 0; color: #FF9A9E">\u2715</button>\n                </div>\n              </sc-for>\n            </sc-if>\n          </div>\n          <sc-if value="{{hj.logOn}}" hint-placeholder-val="{{ false }}"><div style="display: flex; gap: 6px; align-items: center"><span style="flex: 1; font-size: 11px; color: #8FC3D3">Ch\u1EC9 l\u01B0u trong m\xE1y n\xE0y</span><button onClick="{{hj.logToggle}}" class="btn" style="height: 34px; font-size: 12px">{{hj.logOnL}}</button><button onClick="{{hj.clear}}" class="btn" style="height: 34px; font-size: 12px; color: #FF9A9E">{{hj.clearL}}</button></div></sc-if>\n        </section>\n      </sc-if>\n\n      <!-- ===== ROAD TRIP tr\xEAn b\u1EA3n \u0111\u1ED3 (#59) ===== -->\n      <sc-if value="{{rtp.min}}" hint-placeholder-val="{{ false }}"><button onClick="{{rtp.toggle}}" class="pill glb" style="position: absolute; left: 20px; top: 140px; height: 44px; z-index: 6; background: rgba(4,18,30,0.8); color: #FFD08A">\u{1F5FA} Road Trip \u25B8</button></sc-if>\n      <sc-if value="{{rtp.on}}" hint-placeholder-val="{{ false }}">\n        <section data-zone="1" aria-label="Road Trip" class="pnl glb" style="position: absolute; left: 20px; top: 138px; width: 392px; bottom: 92px; box-sizing: border-box; padding: 12px; display: flex; flex-direction: column; gap: 7px; z-index: 6; overflow: hidden">\n          <div style="display: flex; gap: 5px; flex-wrap: nowrap; flex-shrink: 0">\n            <sc-for list="{{rtp.legs}}" as="c" hint-placeholder-count="2"><button onClick="{{c.pick}}" aria-pressed="{{c.on}}" class="pill" style="height: 36px; padding: 0 9px; font-size: 13px; white-space: nowrap; flex-shrink: 1; min-width: 0; overflow: hidden; background: {{c.bg}}; color: {{c.fg}}">{{c.label}}</button></sc-for>\n            <button onClick="{{rtp.openTrips}}" class="btn" style="height: 36px; font-size: 13px; padding: 0 8px; white-space: nowrap; flex-shrink: 1; min-width: 0">Chuy\u1EBFn \u25BE</button>\n            <button onClick="{{rtp.newTrip}}" aria-label="{{rtp.newA}}" class="btn" style="height: 36px; min-width: 40px; font-size: 13px; padding: 0 10px; color: #FFD08A; white-space: nowrap; margin-left: auto">{{rtp.newL}}</button>\n          </div>\n          <sc-if value="{{rtp.formOn}}" hint-placeholder-val="{{ false }}">\n            <div style="padding: 10px; border-radius: 10px; background: rgba(4,18,30,0.75); box-shadow: inset 0 0 0 1px rgba(251,176,64,0.5); display: flex; flex-direction: column; gap: 6px">\n              <label style="display: flex; flex-direction: column; gap: 3px; font-size: 12px; color: #8FC3D3">T\u1EEB<input type="text" value="{{rtp.from}}" placeholder="{{rtp.fromPh}}" disabled="{{rtp.lock}}" onClick="{{rtp.focusFrom}}" onInput="{{rtp.typeFrom}}" style="height: 42px; border: 0; border-radius: 8px; padding: 0 12px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label>\n              <sc-if value="{{rtp.resFromOn}}" hint-placeholder-val="{{ false }}"><div class="scrl" style="max-height: 170px; display: flex; flex-direction: column; gap: 2px"><sc-for list="{{rtp.resFrom}}" as="r" hint-placeholder-count="2"><button onClick="{{r.pick}}" style="flex-shrink: 0; border: 0; background: rgba(255,255,255,0.04); cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; text-align: left"><span style="width: 28px; height: 28px; border-radius: 6px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden"><sc-if value="{{r.logoOn}}" hint-placeholder-val="{{ false }}"><img src="{{r.logo}}" alt="" style="width: 24px; height: 24px; object-fit: contain"></sc-if><sc-if value="{{r.icOn}}" hint-placeholder-val="{{ true }}"><span>{{r.icon}}</span></sc-if></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span><span style="font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span></button></sc-for></div></sc-if>\n              <label style="display: flex; flex-direction: column; gap: 3px; font-size: 12px; color: #8FC3D3">T\u1EDBi<input type="text" value="{{rtp.to}}" placeholder="Vd: Adelaide, Bunnings Sunshine\u2026" disabled="{{rtp.lock}}" onInput="{{rtp.typeTo}}" style="height: 42px; border: 0; border-radius: 8px; padding: 0 12px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label>\n              <sc-if value="{{rtp.resToOn}}" hint-placeholder-val="{{ false }}"><div class="scrl" style="max-height: 170px; display: flex; flex-direction: column; gap: 2px"><sc-for list="{{rtp.resTo}}" as="r" hint-placeholder-count="2"><button onClick="{{r.pick}}" style="flex-shrink: 0; border: 0; background: rgba(255,255,255,0.04); cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 8px; text-align: left"><span style="width: 28px; height: 28px; border-radius: 6px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden"><sc-if value="{{r.logoOn}}" hint-placeholder-val="{{ false }}"><img src="{{r.logo}}" alt="" style="width: 24px; height: 24px; object-fit: contain"></sc-if><sc-if value="{{r.icOn}}" hint-placeholder-val="{{ true }}"><span>{{r.icon}}</span></sc-if></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span><span style="font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span><span style="font-size: 11px; color: #FFD08A">{{r.km}}</span></button></sc-for></div></sc-if>\n              <label style="display: flex; flex-direction: column; gap: 3px; font-size: 12px; color: #8FC3D3">T\xEAn chuy\u1EBFn<input type="text" value="{{rtp.name}}" placeholder="{{rtp.namePh}}" onInput="{{rtp.setName}}" style="height: 40px; border: 0; border-radius: 8px; padding: 0 12px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label>\n              <button onClick="{{rtp.create}}" disabled="{{rtp.lock}}" class="btn btn-o" style="height: 44px; font-size: 16px">{{rtp.createL}}</button>\n              <span style="font-size: 12px; color: #FFD08A">{{rtp.lockL}}{{rtp.msg}}</span>\n            </div>\n          </sc-if>\n          <sc-if value="{{rtp.mainOn}}" hint-placeholder-val="{{ true }}">\n          <!-- 0.9.14 (#132): g\u1ECDn ph\xEDa tr\xEAn, \xF4 C\xE1c Ch\u1EB7ng Gh\xE9 chi\u1EBFm h\u1EBFt ch\u1ED7 c\xF2n l\u1EA1i -->\n          <button onClick="{{rtp.openLog}}" aria-label="Ti\u1EBFn \u0111\u1ED9 chuy\u1EBFn \u2014 b\u1EA5m xem nh\u1EADt k\xFD" style="flex-shrink: 0; border: 0; background: rgba(255,255,255,0.05); border-radius: 10px; padding: 6px 10px; cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; flex-direction: column; gap: 4px; text-align: left">\n            <span style="display: flex; align-items: center; gap: 8px; width: 100%"><span style="flex: 1; min-width: 0; font-size: 16px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{rtp.title}}</span><span onClick="{{rtp.toggleStop}}" role="button" aria-label="Thu g\u1ECDn b\u1EA3ng" style="flex-shrink: 0; width: 44px; height: 36px; border-radius: 10px; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 16px">\u25C0</span></span>\n            <span class="tnum" style="font-size: 13px; font-weight: 700; color: #CFE6EE; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{{rtp.sumL}}</span>\n            <span style="display: flex; align-items: center; gap: 8px; width: 100%"><span style="flex: 1; display: block; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.1); overflow: hidden"><span style="display: block; height: 100%; width: {{rtp.pct}}%; background: linear-gradient(90deg, #7BD88F, #FBB040)"></span></span><span class="tnum" style="font-size: 12px; color: #CFE6EE; white-space: nowrap">{{rtp.pctL}}</span></span>\n          </button>\n          <div style="flex-shrink: 0; position: relative; display: flex; align-items: center; gap: 6px">\n            <span class="lbl" style="flex: 1">C\xC1C CH\u1EB6NG GH\xC9 \xB7 {{rtp.count}}</span>\n            <button onClick="{{rtp.editTap}}" aria-pressed="{{rtp.editA}}" class="btn" style="height: 32px; padding: 0 12px; font-size: 13px; background: {{rtp.editBg}}; color: {{rtp.editFg}}">{{rtp.editL}}</button>\n            <button onClick="{{rtp.addTap}}" aria-label="Th\xEAm ch\u1EB7ng" aria-expanded="{{rtp.addOpen}}" class="btn" style="width: 40px; height: 32px; padding: 0; font-size: 20px; color: #FFD08A">\uFF0B</button>\n            <button onClick="{{rtp.moreTap}}" aria-label="Th\xEAm l\u1EF1a ch\u1ECDn" aria-expanded="{{rtp.moreOpen}}" class="btn" style="width: 40px; height: 32px; padding: 0; font-size: 20px">\u22EF</button>\n            <sc-if value="{{rtp.addOpen}}" hint-placeholder-val="{{ false }}">\n              <div class="pnl" role="menu" style="position: absolute; right: 46px; top: 40px; width: 220px; padding: 6px; display: flex; flex-direction: column; gap: 4px; z-index: 3; background: rgba(4,18,30,0.98); box-shadow: 0 12px 30px rgba(0,0,0,0.55)">\n                <button onClick="{{rtp.addStop}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\uFF0B Th\xEAm Ch\u1EB7ng</button>\n                <button onClick="{{rtp.pickStop}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 15px">\uFF0B T\u1EEB Danh S\xE1ch</button>\n              </div>\n            </sc-if>\n            <sc-if value="{{rtp.moreOpen}}" hint-placeholder-val="{{ false }}">\n              <div class="pnl" role="menu" style="position: absolute; right: 0; top: 40px; width: 270px; padding: 8px; display: flex; flex-direction: column; gap: 6px; z-index: 3; background: rgba(4,18,30,0.98); box-shadow: 0 12px 30px rgba(0,0,0,0.55)">\n                <button onClick="{{rtp.off}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 14px; color: #A9E3F2">{{rtp.offL}}</button>\n                <button onClick="{{rtp.fuelTog}}" role="menuitem" class="btn" style="height: 46px; justify-content: flex-start; padding: 0 12px; font-size: 14px">{{rtp.fuelTogL}}</button>\n                <div style="display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 6px; font-size: 14px; color: #CFE6EE"><span class="tnum" style="flex: 1">Trip A <b style="color: #FFFFFF">{{rtp.a}}</b> km</span><button onClick="{{rtp.resetA}}" aria-label="\u0110\u1EB7t l\u1EA1i Trip A" class="btn" style="height: 36px; font-size: 13px">\u21BA \u0110\u1EB7t l\u1EA1i</button></div>\n                <div style="display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 6px; font-size: 14px; color: #CFE6EE"><span class="tnum" style="flex: 1">Trip B <b style="color: #FFFFFF">{{rtp.b}}</b> km</span><button onClick="{{rtp.resetB}}" aria-label="\u0110\u1EB7t l\u1EA1i Trip B" class="btn" style="height: 36px; font-size: 13px">\u21BA \u0110\u1EB7t l\u1EA1i</button></div>\n              </div>\n            </sc-if>\n          </div>\n          <sc-if value="{{rtp.fuel.on}}" hint-placeholder-val="{{ true }}">\n            <div class="rtfuel" style="flex-shrink: 0; display: flex; flex-direction: column; gap: 3px; padding: 6px 10px; border-radius: 12px; background: rgba(31,95,174,0.16); box-shadow: inset 0 0 0 1px rgba(95,170,240,0.35); margin-bottom: 4px">\n              <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 700; color: #E8F1F5">{{rtp.fuel.line}}</span>\n                <sc-if value="{{rtp.fuel.hasList}}" hint-placeholder-val="{{ true }}"><button onClick="{{rtp.fuel.listTap}}" class="btn" style="height: 32px; font-size: 12px; padding: 0 10px; flex-shrink: 0">{{rtp.fuel.listL}}</button></sc-if></div>\n              <span class="ft" style="font-size: 12px; color: #A9E3F2">{{rtp.fuel.tags}}</span>\n              <sc-if value="{{rtp.fuel.gapOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 13px; font-weight: 700; color: #FFD08A">{{rtp.fuel.gap}}</span></sc-if>\n              <sc-if value="{{rtp.fuel.listOn}}" hint-placeholder-val="{{ false }}">\n                <div class="scrl" style="max-height: 200px; display: flex; flex-direction: column; gap: 2px; margin-top: 4px">\n                  <sc-for list="{{rtp.fuel.list}}" as="f" hint-placeholder-count="4">\n                    <button onClick="{{f.tap}}" style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 2px 6px; border: 0; border-radius: 8px; background: rgba(255,255,255,0.05); color: #E8F1F5; font-family: inherit; text-align: left; cursor: pointer; opacity: {{f.op}}">\n                      <span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 13px; font-weight: 700">{{f.name}}</span><span class="ft" style="font-size: 11px; color: #A9E3F2">{{f.tags}}</span></span>\n                      <span class="tnum" style="font-size: 13px; font-weight: 800; color: {{f.kmC}}; flex-shrink: 0">{{f.km}}</span>\n                    </button>\n                  </sc-for>\n                </div>\n              </sc-if>\n              <span class="ft" style="font-size: 10px; color: #8FC3D3">{{rtp.fuel.note}}</span>\n            </div>\n          </sc-if>\n          <sc-if value="{{rtp.rg.on}}" hint-placeholder-val="{{ false }}">\n            <div class="rtfuel" style="flex-shrink: 0; display: flex; flex-direction: column; gap: 2px; padding: 6px 10px; border-radius: 12px; background: rgba(31,95,174,0.16); box-shadow: inset 0 0 0 1px rgba(95,170,240,0.35); margin-bottom: 4px">\n              <sc-for list="{{rtp.rg.lines}}" as="l" hint-placeholder-count="3"><span class="ft" style="font-size: 12.5px; font-weight: 600; color: {{l.c}}; line-height: 1.3">{{l.t}}</span></sc-for>\n            </div>\n          </sc-if>\n          <div class="scrl rtlist" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 3px; padding-right: 4px">\n            <sc-for list="{{rtp.stops}}" as="s" hint-placeholder-count="6">\n              <div class="{{s.cls}}" onPointerDown="{{s.pdown}}" onPointerUp="{{s.pup}}" style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; min-height: 42px; padding: 2px 8px; border-radius: 10px; background: {{s.bg}}; box-shadow: {{s.ring}}; opacity: {{s.op}}">\n                <span class="tnum" style="width: 22px; text-align: center; font-size: 14px; font-weight: 800; color: {{s.numC}}; flex-shrink: 0">{{s.num}}</span>\n                <div style="width: 28px; height: 28px; border-radius: 5px; background: {{s.sign}}; border: 2px solid #FFFFFF; box-sizing: border-box; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="17" height="17" viewBox="0 0 24 24" fill="{{s.icF}}" stroke="{{s.icS}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{s.icon}}"></path></svg></div>\n                <button onClick="{{s.tap}}" aria-label="{{s.aria}}" style="flex: 1; min-width: 0; align-self: stretch; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; display: flex; align-items: center; gap: 8px"><span style="flex: 1; min-width: 0; font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-decoration: {{s.strike}}">{{s.name}}</span><sc-if value="{{s.infoOn}}" hint-placeholder-val="{{ true }}"><span style="flex-shrink: 0; display: flex; flex-direction: column; align-items: flex-end; line-height: 1.15"><span class="tnum" style="font-size: 13px; color: {{s.distC}}; font-weight: 800; white-space: nowrap">{{s.dist}}</span><span class="tnum" style="font-size: 11px; color: #8FC3D3; white-space: nowrap">{{s.etaS}}</span></span></sc-if></button>\n                <sc-if value="{{s.editOn}}" hint-placeholder-val="{{ false }}">\n                  <button onClick="{{s.up}}" aria-label="L\xEAn" class="btn" style="width: 36px; height: 36px; padding: 0; font-size: 11px">\u25B2</button>\n                  <button onClick="{{s.down}}" aria-label="Xu\u1ED1ng" class="btn" style="width: 36px; height: 36px; padding: 0; font-size: 11px">\u25BC</button>\n                  <button onClick="{{s.skip}}" aria-label="B\u1ECF qua chuy\u1EBFn n\xE0y" class="btn" style="width: 36px; height: 36px; padding: 0; font-size: 13px">{{s.skipL}}</button>\n                  <button onClick="{{s.del}}" aria-label="Xo\xE1 ch\u1EB7ng" class="btn" style="width: 36px; height: 36px; padding: 0; color: #FF9A9E; font-size: 13px">\u2715</button>\n                </sc-if>\n              </div>\n            </sc-for>\n          </div>\n          </sc-if>\n          <button onClick="{{rtp.start}}" class="btn" style="height: 50px; font-size: 16px; font-weight: 800; background: {{rtp.startBg}}; color: {{rtp.startFg}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{rtp.startL}}</button>\n        </section>\n      </sc-if>\n\n      <!-- s\u1ED1 t\u1ED1c \u0111\u1ED9 (canh gi\u1EEFa, \u0111\u1ED5i ki\u1EC3u \u0111\u01B0\u1EE3c) + bi\u1EC3n gi\u1EDBi h\u1EA1n theo v\xF9ng -->\n      <div style="display: {{spdDisp}}; position: absolute; left: 440px; top: 130px; width: 400px; height: 310px; flex-direction: column; align-items: center; justify-content: center; gap: 6px; border-radius: 50%; background: radial-gradient(closest-side, rgba(1,6,10,0.72), rgba(1,6,10,0.45) 60%, rgba(1,6,10,0))">\n        <button onClick="{{sb.tap}}" aria-label="{{sb.aria}}" style="position: relative; width: {{sb.ring}}px; height: {{sb.ring}}px; border: 0; padding: 0; background: transparent; cursor: pointer; color: inherit; font-family: inherit; display: flex; flex-direction: column; align-items: center; justify-content: center; flex-shrink: 0">\n          <sc-if value="{{sb.showRing}}" hint-placeholder-val="{{ true }}">\n            <svg aria-hidden="true" viewBox="0 0 200 200" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%"><path d="{{sb.arcBg}}" fill="none" stroke="rgba(95,212,240,0.18)" stroke-width="6" stroke-linecap="round"></path><path d="{{sb.arc}}" fill="none" stroke="{{sb.c}}" stroke-width="6" stroke-linecap="round"></path></svg>\n          </sc-if>\n          <sc-if value="{{sb.analog}}" hint-placeholder-val="{{ false }}">\n            <svg aria-hidden="true" viewBox="0 0 200 200" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%"><path d="{{sb.ticks}}" stroke="#A9C7D4" stroke-width="3" stroke-linecap="round"></path><line x1="100" y1="100" x2="{{sb.nx}}" y2="{{sb.ny}}" stroke="#FBB040" stroke-width="4" stroke-linecap="round"></line><circle cx="100" cy="100" r="7" fill="#FBB040"></circle></svg>\n          </sc-if>\n          <span class="tnum" style="position: relative; display: block; width: 100%; text-align: center; font-size: {{sb.fs}}px; line-height: 1; font-family: {{sb.font}}; font-weight: {{sb.fw}}; font-style: {{sb.fst}}; letter-spacing: {{sb.ls}}; color: {{sb.c}}; text-shadow: {{sb.glow}}; margin-top: {{sb.mt}}px">{{sb.num}}</span>\n          <span style="position: relative; display: block; width: 100%; text-align: center; font-size: 14px; color: #8FC3D3; margin-top: 4px">{{sb.unit}}</span>\n          <sc-if value="{{sb.rally}}" hint-placeholder-val="{{ false }}">\n            <span aria-hidden="true" style="position: relative; display: block; width: 70%; height: 8px; margin-top: 8px; border-radius: 4px; background: rgba(255,208,138,0.2); overflow: hidden"><span style="display: block; height: 100%; width: {{sb.barW}}%; background: {{sb.c}}"></span></span>\n          </sc-if>\n        </button>\n        <sc-if value="{{sb.parked}}" hint-placeholder-val="{{ true }}">\n          <div style="width: 100%; text-align: center; font-size: 16px; color: #CFE6EE">{{clock}} \xB7 <span style="color: #8FC3D3">ch\u1EA1m s\u1ED1: chuy\u1EBFn h\xF4m nay</span></div>\n        </sc-if>\n        <sc-if value="{{sb.ahead}}" hint-placeholder-val="{{ false }}">\n          <div class="pnl fadein" style="padding: 6px 14px; font-size: 14px; color: #FFD08A; text-align: center">Ph\xEDa tr\u01B0\u1EDBc 300 m: {{sb.aheadL}}</div>\n        </sc-if>\n        <sc-if value="{{sb.statsOpen}}" hint-placeholder-val="{{ false }}">\n          <div class="pnl fadein" style="padding: 8px 14px; font-size: 13px; color: #CFE6EE; text-align: center">{{sb.stats}}</div>\n        </sc-if>\n      </div>\n      <sc-if value="{{townOn}}" hint-placeholder-val="{{ false }}"><div class="fadein" aria-live="polite" style="position: absolute; left: 50%; top: 92px; transform: translateX(-50%); background: #1F5FAE; border: 3px solid #FFFFFF; border-radius: 8px; padding: 6px 22px; font-family: Overpass, sans-serif; font-weight: 800; font-size: 22px; color: #FFFFFF; box-shadow: 0 6px 20px rgba(0,0,0,0.5); white-space: nowrap">{{townL}}</div></sc-if>\n      <sc-if value="{{sb.limShow}}" hint-placeholder-val="{{ true }}">\n      <div style="display: {{spdDisp}}; position: absolute; left: 826px; top: 196px; flex-direction: column; align-items: center; gap: 4px">\n        <div aria-label="{{sb.limAria}}" style="width: 66px; height: 86px; background: #FFFFFF; border-radius: 6px; box-sizing: border-box; border: {{sb.limBorder}}; display: flex; align-items: center; justify-content: center"><div style="width: 54px; height: 54px; border-radius: 50%; border: 6px solid #D0202E; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-family: Overpass, sans-serif; font-weight: 800; font-size: 21px; color: #111111; text-align: center">{{sb.lim}}</div></div>\n        <span style="font-size: 11px; color: {{sb.limNoteC}}; text-align: center; white-space: nowrap">{{sb.limNote}}</span>\n      </div>\n      </sc-if>\n\n      <!-- \xF4 \u0111i\u1EC1u khi\u1EC3n ch\u1EC9 c\xF3 trong b\u1EA3n m\u1EABu -->\n      <div data-demo="1" class="pnl" style="position: absolute; left: 380px; top: 470px; width: 520px; padding: 8px 12px; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px; background: rgba(10,30,44,0.92); box-shadow: inset 0 0 0 1px #FBB040">\n        <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: #FFD08A"><b>B\u1EA2N M\u1EAAU</b><span style="color: #CFE6EE">V\xF9ng:</span>\n          <sc-for list="{{zones}}" as="zn" hint-placeholder-count="5"><button onClick="{{zn.pick}}" aria-pressed="{{zn.on}}" class="pill" style="height: 26px; padding: 0 8px; font-size: 11px; background: {{zn.bg}}; color: {{zn.fg}}">{{zn.label}}</button></sc-for>\n        </div>\n        <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: #CFE6EE">\n          <label style="flex: 1; display: flex; align-items: center; gap: 8px">T\u1ED1c \u0111\u1ED9<input type="range" min="0" max="130" step="1" value="{{spdVal}}" disabled="{{parkedNow}}" onChange="{{setSpeed}}" style="flex: 1"></label>\n          <button onClick="{{toggleGps}}" aria-pressed="{{gpsPressed}}" class="pill" style="height: 26px; padding: 0 8px; font-size: 11px; background: {{gpsBg}}; color: {{gpsFg}}">M\u1EA5t GPS</button>\n          <span style="color: #8FC3D3">{{spdHint}}</span>\n        </div>\n      </div>\n\n      <!-- thanh d\u01B0\u1EDBi c\xF9ng (l\xE0m m\u1EDD) -->\n      <div data-zone="1" data-fly="bl" class="dimbox" style="position: absolute; left: 20px; bottom: 22px; display: flex; gap: 8px; opacity: {{opBottom}}">\n        <button id="tcasb" onClick="{{micTap}}" onPointerDown="{{micDown}}" onPointerUp="{{micUp}}" aria-label="Tr\u1EE3 l\xFD gi\u1ECDng n\xF3i ({{micA}}) \u2014 b\u1EA5m \u0111\u1EC3 n\xF3i, b\u1EA5m gi\u1EEF \u0111\u1EC3 b\u1EADt/t\u1EAFt Hey Tom" class="asb {{micCls}}" style="position: relative; width: 66px; height: 66px; padding: 0; border: 0; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; touch-action: none"><span class="asw asw1" aria-hidden="true"></span><span class="asw asw2" aria-hidden="true"></span><svg class="asring" width="66" height="66" viewBox="0 0 66 66" aria-hidden="true"><circle class="asr-hot" cx="33" cy="33" r="31" fill="none" stroke-width="2"></circle><circle class="asr-run" cx="33" cy="33" r="31" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="48 147"></circle></svg><span class="asball"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="display: block"><rect x="9" y="2.5" width="6" height="11.5" rx="3" class="asmic"></rect><path d="M5 11a7 7 0 0 0 14 0M12 18v3.2M8.5 21.2h7" class="asmicl"></path><sc-if value="{{micOff}}" hint-placeholder-val="{{ false }}"><path d="M3 3l18 18" stroke="#FF9A9E" stroke-width="2.6"></path></sc-if></svg></span></button>\n        <sc-if value="{{nv.etaMini}}" hint-placeholder-val="{{ false }}"><div class="etarow" style="display: flex; gap: 8px; align-items: center"><button onClick="{{nv.etaTap}}" aria-label="Gi\u1EDD t\u1EDBi \u2014 ch\u1EA1m \u0111\u1EC3 hi\u1EC7n n\xFAt" class="pnl glb" style="position: relative; height: 56px; align-self: center; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; gap: 8px; border: 0; border-radius: 28px; cursor: pointer; font-family: inherit; color: #E8F1F5; white-space: nowrap"><span class="tnum" style="font-size: 20px; font-weight: 800; color: #7BD88F">{{nv.eta}}</span><span style="font-size: 14px">\xB7 {{nv.left}} \xB7 {{nv.km}}</span></button><button onClick="{{nv.stopAsk}}" aria-label="D\u1EEBng ch\u1EC9 \u0111\u01B0\u1EDDng" class="pnl glb" style="width: 56px; height: 56px; align-self: center; border: 0; border-radius: 28px; padding: 0; font-size: 22px; cursor: pointer; color: #FF9A9E">\u2715</button></div></sc-if>\n        <sc-if value="{{obdOn}}" hint-placeholder-val="{{ false }}">\n        <div class="pnl glb tlengT" style="width: 120px; height: 64px; display: flex; flex-direction: column; align-items: center; justify-content: center"><span class="lbl">NHI\u1EC6T M\xC1Y</span><span style="font-size: 20px; font-weight: 700">{{engT}}</span><sc-if value="{{obdHintOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 10px; font-weight: 700; color: #FBB040; white-space: nowrap">{{obdHint}}</span></sc-if></div>\n        <div class="pnl glb tlbatV" style="width: 120px; height: 64px; display: flex; flex-direction: column; align-items: center; justify-content: center"><span class="lbl">B\xCCNH \u0110I\u1EC6N</span><span style="font-size: 20px; font-weight: 700">{{voltT}}</span></div>\n        </sc-if>\n        <sc-if value="{{sb.pop}}" hint-placeholder-val="{{ false }}">\n        <div class="limpop" aria-live="polite" style="display: flex; align-items: center; gap: 8px; align-self: center">\n          <div style="width: 50px; height: 64px; background: #FFFFFF; border-radius: 6px; box-sizing: border-box; border: {{sb.limBorder}}; box-shadow: 0 6px 18px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center"><div style="width: 42px; height: 42px; border-radius: 50%; border: 5px solid #D0202E; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-family: Overpass, sans-serif; font-weight: 800; font-size: 17px; color: #111111">{{sb.lim}}</div></div>\n          <span class="pnl" style="padding: 4px 10px; font-size: 13px; color: #E8F1F5; white-space: nowrap">{{sb.zoneL}}</span>\n        </div>\n        </sc-if>\n      </div>\n      <sc-if value="{{upCardOn}}" hint-placeholder-val="{{ false }}">\n        <div class="pnl glb dimbox" style="position: absolute; right: {{upR}}px; bottom: 102px; width: 300px; height: 56px; padding: 0 16px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; opacity: {{opBottom}}"><span class="lbl">{{upL}}</span><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{upMain}}</span></div>\n      </sc-if>\n\n\n      <!-- \u0111\u1ED3ng h\u1ED3 t\u1ED1c \u0111\u1ED9 c\u1ED1 \u0111\u1ECBnh gi\u1EEFa \u0111\xE1y m\xE0n h\xECnh (#46) + bi\u1EC3n gi\u1EDBi h\u1EA1n s\xE1t b\xEAn -->\n      <sc-if value="{{dk.on}}" hint-placeholder-val="{{ true }}">\n        <button onClick="{{sb.tap}}" class="glr" aria-label="T\u1ED1c \u0111\u1ED9 {{sb.num}} {{sb.unit}} \u2014 ch\u1EA1m xem chuy\u1EBFn h\xF4m nay" style="position: absolute; left: 585px; bottom: 8px; width: 110px; height: 110px; border: 0; padding: 0; cursor: pointer; color: #FFFFFF; font-family: inherit; display: flex; align-items: center; justify-content: center">\n          <svg width="110" height="110" viewBox="0 0 150 150" aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0"><circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="9" stroke-dasharray="292 390" transform="rotate(135 75 75)" stroke-linecap="round"></circle><circle cx="75" cy="75" r="62" fill="none" stroke="{{dk.arcC2}}" stroke-width="9" stroke-dasharray="{{dk.arc2}}" transform="rotate(135 75 75)" stroke-linecap="round"></circle></svg>\n          <span style="text-align: center; position: relative"><span class="tnum" style="display: block; font-size: 38px; font-weight: 200; line-height: 1; color: {{dk.numC}}">{{sb.num}}</span><span style="display: block; font-size: 9px; letter-spacing: 2px; opacity: 0.85; margin-top: 2px">{{dk.unit}}</span></span>\n        </button>\n        <sc-if value="{{sb.limBottom}}" hint-placeholder-val="{{ true }}"><button onClick="{{sb.limTap}}" aria-label="{{sb.limAria}}" style="border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; position: absolute; left: 524px; bottom: 30px; display: flex; flex-direction: column; align-items: center; gap: 3px"><div style="width: 42px; height: 54px; background: #FFFFFF; border-radius: 5px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.35)"><div style="width: 36px; height: 36px; border-radius: 50%; border: 4px solid #D0202E; box-sizing: border-box; color: #111; font-family: Overpass, sans-serif; font-weight: 800; font-size: 14px; display: flex; align-items: center; justify-content: center">{{sb.lim}}</div></div><span style="font-size: 12px; font-weight: 700; color: {{sb.limNoteC}}; white-space: nowrap; text-shadow: 0 1px 3px #000">{{sb.limNote}}</span></button></sc-if>\n        <div style="position: absolute; left: 640px; bottom: {{sb.roadB}}px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 6px; pointer-events: none">\n          <sc-if value="{{sb.roadOn}}" hint-placeholder-val="{{ false }}"><div class="pnl glb" style="padding: 4px 12px; font-size: 13px; font-weight: 700; color: #E8F1F5; white-space: nowrap; max-width: 340px; overflow: hidden; text-overflow: ellipsis">{{sb.road}}</div></sc-if>\n          <sc-if value="{{sb.ahead}}" hint-placeholder-val="{{ false }}"><div class="pnl glb fadein" style="padding: 6px 14px; font-size: 14px; color: #FFD08A; text-align: center; white-space: nowrap">Ph\xEDa tr\u01B0\u1EDBc 300 m: {{sb.aheadL}}</div></sc-if>\n          <sc-if value="{{sb.statsOpen}}" hint-placeholder-val="{{ false }}"><div class="pnl glb fadein" style="padding: 8px 14px; font-size: 13px; color: #CFE6EE; text-align: center; white-space: nowrap">{{sb.stats}}</div></sc-if>\n        </div>\n      </sc-if>\n      <!-- thanh nh\u1EA1c: vi\xEAn thu\u1ED1c ki\u1EC3u Tom\'s Jukebox (\u0111\u0129a than tr\xE1i, t\xEAn gi\u1EEFa, \u23EE \u25B6 \u23ED b\xEAn ph\u1EA3i, thanh th\u1EDDi gian trong vi\xEAn thu\u1ED1c, s\xF3ng l\u1EE5a \u1EDF m\xE9p d\u01B0\u1EDBi) -->\n      <sc-if value="{{mpBarOn}}" hint-placeholder-val="{{ true }}">\n      <div id="tcbar" data-tcbar="1" data-fly="br" class="pnl dimbox jbpill {{mpCls}} {{jb.skin}} {{jb.calm}} {{jb.dragC}}" style="position: absolute; left: {{mpL}}; right: {{mpR}}; top: {{mpT}}; bottom: {{mpB}}; width: {{mpW}}px; height: {{mpH}}px; padding: 0 12px 0 7px; box-sizing: border-box; border-radius: 40px; overflow: hidden; display: flex; align-items: center; gap: 10px; opacity: {{opMusic}}; box-shadow: inset 0 0 0 1.5px {{jb.ring}}; background: {{jb.bg}}; --jbbtn: {{jb.btnC}}; --jbedge: {{jb.edgeC}}; --jbbg: {{jb.jbBg}}; touch-action: none; z-index: 7">\n        <span data-grip="1" class="jbgrip" aria-label="K\xE9o \u0111\u1EC3 d\u1EDDi thanh nh\u1EA1c" title="K\xE9o \u0111\u1EC3 d\u1EDDi"><i></i><i></i><i></i></span>\n        <sc-if value="{{jb.wSilk}}" hint-placeholder-val="{{ true }}"><svg aria-hidden="true" class="jbwave" viewBox="0 0 400 40" preserveAspectRatio="none" style="position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: {{jb.waveH}}px; pointer-events: none; opacity: {{jb.waveOp}}"><path class="w1" d="{{jb.w1}}" fill="{{jb.wc1}}" opacity="0.75"></path><path class="w2" d="{{jb.w2}}" fill="{{jb.wc2}}" opacity="0.6"></path></svg></sc-if>\n        <sc-if value="{{jb.wSea}}" hint-placeholder-val="{{ false }}"><svg aria-hidden="true" class="jbwave jbsea" viewBox="0 0 400 40" preserveAspectRatio="none" style="position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: {{jb.waveH2}}px; pointer-events: none; opacity: {{jb.waveOp}}"><path class="w2" d="{{jb.s2}}" fill="{{jb.wc2}}" opacity="0.55"></path><path class="w1" d="{{jb.s1}}" fill="{{jb.wc1}}" opacity="0.8"></path><path class="crest" d="{{jb.s1c}}" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity="0.7"></path></svg></sc-if>\n        <sc-if value="{{jb.wEq}}" hint-placeholder-val="{{ false }}"><svg aria-hidden="true" class="jbeq" viewBox="0 0 400 40" preserveAspectRatio="none" style="position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: {{jb.waveH}}px; pointer-events: none; opacity: {{jb.waveOp}}"><sc-for list="{{jb.eq}}" as="e" hint-placeholder-count="3"><rect x="{{e.x}}" y="{{e.y}}" width="9" height="{{e.h}}" rx="2" fill="{{e.c}}" style="animation-delay: {{e.d}}s"></rect></sc-for></svg></sc-if>\n        <sc-if value="{{jb.wAur}}" hint-placeholder-val="{{ false }}"><div aria-hidden="true" class="jbaur" style="opacity: {{jb.waveOp}}; background: radial-gradient(40% 70% at 25% 100%, {{jb.wc1}}, transparent 70%), radial-gradient(45% 80% at 70% 100%, {{jb.wc2}}, transparent 70%), radial-gradient(30% 60% at 50% 100%, #9B6BFF, transparent 70%)"></div></sc-if>\n        <sc-if value="{{jb.wDots}}" hint-placeholder-val="{{ false }}"><div aria-hidden="true" class="jbdots" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; pointer-events: none; opacity: {{jb.waveOp}}"><sc-for list="{{jb.dots}}" as="o" hint-placeholder-count="3"><i style="left: {{o.x}}%; background: {{o.c}}; animation-delay: {{o.d}}s"></i></sc-for></div></sc-if>\n        <sc-if value="{{jb.wCv}}" hint-placeholder-val="{{ false }}"><canvas id="mpfx" aria-hidden="true" data-k="{{jb.wK}}" data-c1="{{jb.wc1}}" data-c2="{{jb.wc2}}" data-play="{{jb.wPlay}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; pointer-events: none; opacity: {{jb.waveOp}}"></canvas></sc-if>\n        <button onClick="{{jb.covTap}}" aria-label="{{jb.covA}}" class="jbcov" style="box-shadow: 0 0 0 2px {{jb.covRing}}">\n          <sc-if value="{{jb.artOn}}" hint-placeholder-val="{{ false }}"><span class="{{jb.discCls}}" style="display: block; width: 58px; height: 58px; border-radius: 50%; overflow: hidden"><img src="{{jb.art}}" alt=""></span></sc-if>\n          <sc-if value="{{jb.artOff}}" hint-placeholder-val="{{ true }}"><svg viewBox="0 0 60 60" width="58" height="58" aria-hidden="true" class="{{jb.discCls}}"><circle cx="30" cy="30" r="29" fill="#1A1A1A"></circle><circle cx="30" cy="30" r="22" fill="none" stroke="#2C2C2C" stroke-width="1"></circle><circle cx="30" cy="30" r="17" fill="none" stroke="#2C2C2C" stroke-width="1"></circle><circle cx="30" cy="30" r="11" fill="{{jb.lbl}}"></circle><circle cx="30" cy="30" r="3" fill="#2A1A00"></circle></svg></sc-if>\n          <sc-if value="{{needPerm}}" hint-placeholder-val="{{ false }}"><span class="jbdot" aria-hidden="true"></span></sc-if>\n        </button>\n        <div style="position: relative; flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; align-items: center">\n          <span class="mqwrap" style="max-width: 100%; font-size: 15px; font-weight: 700; text-align: center"><span class="mq">{{songTitle}}</span></span>\n          <button class="jbsrcb" onClick="{{srcMenuTap}}" aria-haspopup="menu" aria-expanded="{{srcMenuOnA}}" aria-label="Ngu\u1ED3n \u0111ang nghe: {{srcCurL}} \u2014 b\u1EA5m \u0111\u1EC3 \u0111\u1ED5i">{{srcCurL}} \u25BE</button>\n          <sc-if value="{{jb.preOn}}" hint-placeholder-val="{{ false }}">\n          <div role="group" aria-label="6 n\xFAt nh\u1EDB \u0111\xE0i \u2014 b\u1EA5m \u0111\u1EC3 nghe, b\u1EA5m gi\u1EEF \u0111\u1EC3 l\u01B0u \u0111\xE0i \u0111ang nghe" style="width: 100%; display: flex; gap: 3px; margin-top: 2px"><sc-for list="{{jb.pre}}" as="r" hint-placeholder-count="6"><button data-ownhold="1" onClick="{{r.tap}}" onPointerDown="{{r.down}}" onPointerUp="{{r.up}}" aria-label="{{r.a}}" class="jbpre {{r.cls}}">{{r.n}}</button></sc-for></div>\n          </sc-if>\n          <sc-if value="{{jb.subOn}}" hint-placeholder-val="{{ true }}"><span style="max-width: 100%; font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center">{{songSub}}</span></sc-if>\n          <sc-if value="{{jb.seekOn}}" hint-placeholder-val="{{ true }}">\n          <div style="width: 100%; display: flex; align-items: center; gap: 8px; font-size: 11px; color: #CFE6EE" class="tnum">\n            <span>{{jb.posL}}</span>\n            <span class="jbtrk" style="position: relative; flex: 1; height: 4px; border-radius: 2px; background: rgba(0,0,0,0.45)"><span class="jbfill" style="position: absolute; left: 0; top: 0; bottom: 0; width: {{prog}}%; border-radius: 2px; background: {{jb.bar}}"></span><span class="jbknob" style="position: absolute; top: -4px; left: calc({{prog}}% - 6px); width: 12px; height: 12px; border-radius: 50%; background: #FFFFFF"></span></span>\n            <span>{{jb.durL}}</span>\n          </div>\n          </sc-if>\n          <sc-if value="{{jb.leftOn}}" hint-placeholder-val="{{ false }}"><span class="tnum" style="font-size: 12px; font-weight: 700; color: #FFD08A">{{jb.leftL}}</span></sc-if>\n        </div>\n        <sc-if value="{{jb.srcOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{jb.srcTap}}" aria-label="{{jb.srcA}}" class="jbsrc"><img src="{{jb.icon}}" alt=""></button></sc-if>\n        <button data-ownhold="1" onClick="{{jb.volTap}}" onPointerDown="{{jb.volDown}}" onPointerUp="{{jb.volUp}}" aria-label="{{vo.aria}}" aria-expanded="{{vo.onA}}" class="jbbtn" style="position: relative; width: 30px; height: 30px; flex-shrink: 0; font-size: 13px; line-height: 1">{{vo.icon}}</button>\n        <sc-if value="{{jb.rec}}" hint-placeholder-val="{{ false }}">\n          <button onClick="{{jb.recTap}}" aria-label="Th\xE2u \u0111\xE0i \u0111ang nghe" class="jbbtn" style="width: 40px; height: 40px; border-color: #E5484D"><span style="width: 14px; height: 14px; border-radius: 50%; background: #E5484D; display: block"></span></button>\n        </sc-if>\n        <div style="position: relative; display: flex; align-items: center; gap: 8px; flex-shrink: 0">\n          <sc-if value="{{jb.heartOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{jb.heartTap}}" aria-label="Y\xEAu th\xEDch" class="jbbtn jbheart" style="width: 36px; height: 36px; font-size: 19px; line-height: 1; color: {{jb.heartC}}">{{jb.heartL}}</button></sc-if><sc-if value="{{jb.listOn}}" hint-placeholder-val="{{ true }}"><button onClick="{{togglePanel}}" aria-label="Danh s\xE1ch ph\xE1t" aria-expanded="{{panelExp}}" class="jbbtn" style="width: 40px; height: 40px"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v2H4zM4 11h16v2H4zM4 16h10v2H4z" fill="#FBB040"></path></svg></button></sc-if>\n          <button onClick="{{prevF}}" aria-label="{{prevLabel}}" class="jbbtn" style="width: {{jb.bS}}px; height: {{jb.bS}}px"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="3" height="14" rx="1" fill="#FBB040"></rect><path d="M19 5v14L9 12z" fill="#FBB040"></path></svg></button>\n          <button onClick="{{togglePlay}}" aria-label="{{playLabel}}" class="jbbtn" style="width: {{jb.bP}}px; height: {{jb.bP}}px"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="{{playIcon}}" fill="#FBB040"></path></svg></button>\n          <button onClick="{{nextF}}" aria-label="{{nextLabel}}" class="jbbtn" style="width: {{jb.bS}}px; height: {{jb.bS}}px"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14l10-7z" fill="#FBB040"></path><rect x="16" y="5" width="3" height="14" rx="1" fill="#FBB040"></rect></svg></button>\n        </div>\n      </div>\n      </sc-if>\n      <!-- 0.9.18 (#182): the bar folded into a spinning disc \u2014 tap play/pause, double tap opens the bar, swipe = next/previous, hold + drag moves it -->\n      <sc-if value="{{jb.discOn}}" hint-placeholder-val="{{ false }}">\n      <div id="tcdisc" data-tcdisc="1" data-fly="br" role="button" aria-label="{{jb.discA}}" class="tcdisc dimbox {{jb.dragC}} {{jb.slowC}}" style="left: {{jb.dL}}px; top: {{jb.dT}}px; opacity: {{opMusic}}">\n        <span data-grip="1" class="jbgrip dg" aria-label="K\xE9o \u0111\u1EC3 d\u1EDDi \u0111\u0129a nh\u1EA1c" title="K\xE9o \u0111\u1EC3 d\u1EDDi"><i></i><i></i><i></i></span>\n        <span class="halo {{jb.haloC}}" style="background: radial-gradient(circle, {{jb.halo}} 0%, {{jb.halo2}} 45%, transparent 70%)"></span>\n        <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true" style="position: absolute; left: -4px; top: -4px; pointer-events: none"><circle cx="48" cy="48" r="46" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="3"></circle><circle cx="48" cy="48" r="46" fill="none" stroke="#FBB040" stroke-width="3" stroke-linecap="round" stroke-dasharray="{{jb.ringDash}} 289" transform="rotate(-90 48 48)"></circle></svg>\n        <span class="rec"><span class="{{jb.discCls2}}" style="display: block; width: 88px; height: 88px; border-radius: 50%; overflow: hidden">\n          <sc-if value="{{jb.artOn}}" hint-placeholder-val="{{ false }}"><img src="{{jb.art}}" alt=""></sc-if>\n          <sc-if value="{{jb.artOff}}" hint-placeholder-val="{{ true }}"><svg viewBox="0 0 60 60" width="88" height="88" aria-hidden="true"><circle cx="30" cy="30" r="30" fill="#141414"></circle><circle cx="30" cy="30" r="24" fill="none" stroke="#2C2C2C" stroke-width="0.8"></circle><circle cx="30" cy="30" r="19" fill="none" stroke="#2C2C2C" stroke-width="0.8"></circle><circle cx="30" cy="30" r="14" fill="none" stroke="#2C2C2C" stroke-width="0.8"></circle><circle cx="30" cy="30" r="10" fill="{{jb.lbl}}"></circle><circle cx="30" cy="30" r="2.4" fill="#2A1A00"></circle></svg></sc-if>\n          <span class="sheen"></span>\n        </span></span>\n        <sc-if value="{{jb.discPaused}}" hint-placeholder-val="{{ false }}"><span class="ctr"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="#FFFFFF"></path></svg></span></sc-if>\n        <sc-if value="{{needPerm}}" hint-placeholder-val="{{ false }}"><span class="jbdot" aria-hidden="true" style="right: 4px; top: 4px"></span></sc-if>\n      </div>\n      </sc-if>\n\n\n      <sc-if value="{{vo.on}}" hint-placeholder-val="{{ false }}">\n        <div class="glc fadein" role="group" aria-label="\xC2m l\u01B0\u1EE3ng nh\u1EA1c" onPointerDown="{{vo.touch}}" style="pointer-events: auto; position: absolute; left: {{jb.voL}}; right: {{jb.voR}}; top: {{jb.voT}}; bottom: {{jb.voB}}; z-index: 9; padding: 6px 10px; display: flex; align-items: center; gap: 8px">\n          <button onClick="{{vo.mute}}" aria-label="{{vo.muteA}}" class="jbbtn" style="width: 38px; height: 38px; font-size: 17px; line-height: 1">{{vo.icon}}</button>\n          <button onClick="{{vo.down}}" aria-label="Nh\u1ECF l\u1EA1i 10%" class="pill" style="width: 40px; height: 38px; font-size: 22px; font-weight: 700; background: #0D2C40; color: #FBB040">\u2212</button>\n          <div onPointerDown="{{vo.drag}}" role="slider" aria-label="K\xE9o \u0111\u1EC3 ch\u1EC9nh \xE2m l\u01B0\u1EE3ng" aria-valuenow="{{vo.p}}" aria-valuemin="0" aria-valuemax="200" onDoubleClick="{{vo.reset}}" style="pointer-events: auto; position: relative; width: 220px; height: 44px; touch-action: none; cursor: pointer">\n            <span style="position: absolute; left: 0; right: 0; top: 19px; height: 6px; border-radius: 3px; background: rgba(0,0,0,0.5)"></span>\n            <span style="position: absolute; left: 0; top: 19px; height: 6px; width: {{vo.pw}}%; border-radius: 3px; background: #FBB040"></span><span style="position: absolute; left: 50%; top: 19px; height: 6px; width: {{vo.bw}}%; border-radius: 0 3px 3px 0; background: #E8590C"></span><span style="position: absolute; left: calc(50% - 1px); top: 14px; width: 2px; height: 16px; background: rgba(255,255,255,0.7)"></span>\n            <span style="position: absolute; top: 10px; left: calc({{vo.pw}}% - 12px); width: 24px; height: 24px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 1px 4px rgba(0,0,0,0.5)"></span>\n          </div>\n          <button onClick="{{vo.up}}" aria-label="To l\xEAn 10%" class="pill" style="width: 40px; height: 38px; font-size: 20px; font-weight: 700; background: #0D2C40; color: #FBB040">+</button>\n          <span class="tnum" style="min-width: 44px; text-align: right; font-size: 15px; font-weight: 700; color: #FFFFFF">{{vo.pL}}</span>\n        </div>\n      </sc-if>\n      <!-- 0.9.19 (#199): assistant loudness, separate from the music -->\n      <sc-if value="{{av.on}}" hint-placeholder-val="{{ false }}">\n        <div class="glc fadein" role="group" aria-label="\xC2m l\u01B0\u1EE3ng tr\u1EE3 l\xFD" onPointerDown="{{av.touch}}" style="pointer-events: auto; position: absolute; left: {{av.x}}px; bottom: 156px; z-index: 9; padding: 6px 10px; display: flex; align-items: center; gap: 8px">\n          <span style="font-size: 13px; font-weight: 700; color: #FFD08A; white-space: nowrap">Tr\u1EE3 l\xFD</span>\n          <button onClick="{{av.down}}" aria-label="Nh\u1ECF l\u1EA1i 10%" class="pill" style="width: 40px; height: 38px; font-size: 22px; font-weight: 700; background: #0D2C40; color: #FBB040">\u2212</button>\n          <div onPointerDown="{{av.drag}}" role="slider" aria-label="K\xE9o \u0111\u1EC3 ch\u1EC9nh \xE2m l\u01B0\u1EE3ng tr\u1EE3 l\xFD" aria-valuenow="{{av.p}}" aria-valuemin="5" aria-valuemax="100" style="pointer-events: auto; position: relative; width: 200px; height: 44px; touch-action: none; cursor: pointer">\n            <span style="position: absolute; left: 0; right: 0; top: 19px; height: 6px; border-radius: 3px; background: rgba(0,0,0,0.5)"></span>\n            <span style="position: absolute; left: 0; top: 19px; height: 6px; width: {{av.p}}%; border-radius: 3px; background: #FFD08A"></span>\n            <span style="position: absolute; top: 10px; left: calc({{av.p}}% - 12px); width: 24px; height: 24px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 1px 4px rgba(0,0,0,0.5)"></span>\n          </div>\n          <button onClick="{{av.up}}" aria-label="To l\xEAn 10%" class="pill" style="width: 40px; height: 38px; font-size: 20px; font-weight: 700; background: #0D2C40; color: #FBB040">+</button>\n          <span class="tnum" style="min-width: 44px; text-align: right; font-size: 15px; font-weight: 700; color: #FFFFFF">{{av.pL}}</span>\n        </div>\n      </sc-if>\n      <sc-if value="{{srcMenuOn}}" hint-placeholder-val="{{ false }}">\n        <div class="glc fadein" role="menu" aria-label="Ch\u1ECDn ngu\u1ED3n nghe" style="position: absolute; left: {{srcMenuX}}px; bottom: 96px; z-index: 9; padding: 8px; display: flex; gap: 8px">\n          <sc-for list="{{srcMenu}}" as="o" hint-placeholder-count="3"><button onClick="{{o.pick}}" role="menuitem" aria-pressed="{{o.on}}" class="pill" style="height: 48px; padding: 0 18px; font-size: 15px; background: {{o.bg}}; color: {{o.fg}}">{{o.label}}</button></sc-for>\n        </div>\n      </sc-if>\n      <!-- b\u1EA3ng ch\u1ECDn b\xE0i / \u0111\xE0i (tr\u01B0\u1EE3t l\xEAn t\u1EEB thanh nh\u1EA1c) \u2014 0.9.15 (#141): nh\u1ECF g\u1ECDn, ch\u1EC9nh \u0111\u1ED9 m\u1EDD, b\u1EA5m ra ngo\xE0i l\xE0 \u0111\xF3ng -->\n      <sc-if value="{{mp.open}}" hint-placeholder-val="{{ false }}">\n        <section id="tcmp" aria-label="Ch\u1ECDn b\xE0i v\xE0 \u0111\xE0i" class="pnl fadein" onPointerDown="{{mp.touch}}" style="position: absolute; {{mp.pos}}; width: {{mp.w}}px; height: {{mp.h}}px; z-index: 8; display: flex; flex-direction: column; background: rgba(6,25,42,{{mp.alpha}}); --mpa: {{mp.alpha}}">\n          <sc-if value="{{mp.now.on}}" hint-placeholder-val="{{ false }}">\n            <div class="mpnow" aria-label="\u0110ang ph\xE1t" style="margin: 8px 10px 2px; padding: 8px; border-radius: 16px; display: flex; gap: 10px; align-items: center; background: rgba(255,255,255,0.08)">\n              <span style="width: 92px; height: 92px; border-radius: 14px; overflow: hidden; flex-shrink: 0; background: #2A4560; display: flex; align-items: center; justify-content: center; font-size: 34px">\n                <sc-if value="{{mp.now.artOn}}" hint-placeholder-val="{{ false }}"><img src="{{mp.now.art}}" alt="" style="width: 100%; height: 100%; object-fit: cover"></sc-if>\n                <sc-if value="{{mp.now.artOff}}" hint-placeholder-val="{{ true }}">\u266A</sc-if>\n              </span>\n              <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">\n                <span class="mqwrap" style="font-size: 16px; font-weight: 800"><span class="mq">{{mp.now.title}}</span></span>\n                <span style="font-size: 12px; color: #A9E3F2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{mp.now.sub}}</span>\n                <span style="display: flex; flex-wrap: wrap; gap: 4px">\n                  <button onClick="{{mp.now.prev}}" class="btn" style="height: 30px; padding: 0 8px; font-size: 12px">{{mp.now.prevL}}</button>\n                  <button onClick="{{mp.now.play}}" class="btn btn-o" style="height: 30px; padding: 0 10px; font-size: 12px">{{mp.now.playL}}</button>\n                  <button onClick="{{mp.now.next}}" class="btn" style="height: 30px; padding: 0 8px; font-size: 12px">{{mp.now.nextL}}</button>\n                  <sc-if value="{{mp.now.backOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{mp.now.back30}}" class="btn" aria-label="L\xF9i l\u1EA1i 30 gi\xE2y" style="height: 30px; padding: 0 8px; font-size: 12px">\u27F2 30 gi\xE2y</button></sc-if>\n                  <sc-if value="{{mp.now.liveOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{mp.now.live}}" class="btn" aria-label="V\u1EC1 tr\u1EF1c ti\u1EBFp" style="height: 30px; padding: 0 8px; font-size: 12px; color: #FF8A8A">\u25CF Tr\u1EF1c ti\u1EBFp</button></sc-if>\n                  <sc-if value="{{mp.now.heartOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{mp.now.heart}}" class="btn" style="height: 30px; padding: 0 8px; font-size: 12px">\u2661 Y\xEAu Th\xEDch</button></sc-if>\n                  <sc-if value="{{mp.now.recOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{mp.now.rec}}" class="btn" style="height: 30px; padding: 0 8px; font-size: 12px">{{mp.now.recL}}</button></sc-if>\n                  <button onClick="{{mp.now.log}}" class="btn" style="height: 30px; padding: 0 8px; font-size: 12px">{{mp.now.logL}}</button>\n                </span>\n              </span>\n            </div>\n          </sc-if>\n          <div style="padding: 8px 10px 6px; display: flex; align-items: center; gap: 5px">\n            <sc-for list="{{mp.srcs}}" as="o" hint-placeholder-count="3"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" class="pill" style="height: 28px; padding: 0 10px; font-size: 12px; background: {{o.bg}}; color: {{o.fg}}">{{o.label}}</button></sc-for>\n            <span class="p38h" role="button" aria-label="K\xE9o \u0111\u1EC3 d\u1EDDi b\u1EA3ng, b\u1EA5m 2 l\u1EA7n \u0111\u1EC3 v\u1EC1 ch\u1ED7 c\u0169" title="K\xE9o \u0111\u1EC3 d\u1EDDi b\u1EA3ng \xB7 b\u1EA5m 2 l\u1EA7n \u0111\u1EC3 v\u1EC1 ch\u1ED7 c\u0169" style="margin-left: auto">\u283F\u283F</span><!-- 0.9.38 (#483) -->\n            <span aria-hidden="true" style="margin-left: auto"></span><!-- 0.9.32 (#372): \u0110\u1ED9 m\u1EDD b\u1EA3ng moved to C\xE0i \u0110\u1EB7t \u203A Nh\u1EA1c -->\n            <button onClick="{{mp.close}}" aria-label="\u0110\xF3ng" class="btn" style="width: 30px; height: 30px; padding: 0">\u2715</button>\n          </div>\n          <div class="mptabs" style="padding: 0 10px 6px; display: flex; flex-wrap: wrap; align-items: center; gap: 4px">\n            <sc-for list="{{mp.tabs}}" as="t" hint-placeholder-count="4"><button onClick="{{t.pick}}" aria-pressed="{{t.on}}" class="pill mptab" style="height: 26px; padding: 0 9px; font-size: 11px; background: {{t.bg}}; color: {{t.fg}}">{{t.label}}</button></sc-for>\n          </div>\n          <sc-if value="{{mp.backOn}}" hint-placeholder-val="{{ false }}">\n            <div style="padding: 0 10px 6px; display: flex; align-items: center; gap: 6px">\n              <sc-if value="{{mp.backShow}}" hint-placeholder-val="{{ true }}"><button onClick="{{mp.back}}" class="btn" style="max-width: 180px; height: 28px; padding: 0 10px; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">\u25C0 {{mp.backL}}</button></sc-if>\n              <sc-for list="{{mp.acts}}" as="x" hint-placeholder-count="1"><button onClick="{{x.run}}" class="btn" style="height: 28px; padding: 0 10px; font-size: 12px; color: #FFD08A">{{x.label}}</button></sc-for>\n            </div>\n          </sc-if>\n          <sc-if value="{{mp.searchOn}}" hint-placeholder-val="{{ true }}">\n            <label style="padding: 0 10px 6px; display: flex"><span style="position: absolute; left: -9999px">T\xECm</span><input type="text" value="{{mp.q}}" onInput="{{mp.setQ}}" placeholder="{{mp.searchPh}}" disabled="{{kbLk}}" style="flex: 1; min-width: 0; height: 30px; padding: 0 10px; border: 0; border-radius: 6px; font-family: inherit; font-size: 13px; background: {{mp.searchBg}}; color: #E8F1F5"></label>\n          </sc-if>\n          <sc-if value="{{mp.regionOn}}" hint-placeholder-val="{{ false }}">\n            <div style="margin: 0 10px 6px; padding: 4px 8px; border-radius: 6px; background: rgba(123,216,143,0.12); font-size: 11px; color: #BFF0CA">{{mp.regionL}}</div>\n          </sc-if>\n          <div class="scrl" data-grid="{{mp.gridA}}" style="flex: 1; min-height: 0; padding: 0 6px 6px 10px; display: flex; flex-direction: column; gap: 4px">\n            <sc-for list="{{mp.rows}}" as="r" hint-placeholder-count="6">\n              <div class="mprow" data-cur="{{r.curA}}" data-flat="{{r.flatA}}" data-hdr="{{r.hdrA}}" style="flex-shrink: 0; display: flex; align-items: center; gap: 8px; padding: {{mp.rowPad}}; border-radius: 8px; background: {{r.bg}}">\n                <span aria-hidden="true" class="mptile" style="width: 32px; height: 32px; border-radius: {{r.rad}}; background: {{r.tile}}; color: #FFFFFF; font-size: 12px; font-weight: 700; display: {{r.tileShow}}; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden"><sc-if value="{{r.imgOn}}" hint-placeholder-val="{{ false }}"><img src="{{r.img}}" alt="" style="width: 100%; height: 100%; object-fit: contain; background: #FFFFFF"></sc-if><sc-if value="{{r.imgOff}}" hint-placeholder-val="{{ true }}">{{r.letter}}</sc-if></span>\n                <button onClick="{{r.play}}" style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; cursor: pointer; font-family: inherit; color: {{r.fg}}; text-align: {{r.align}}">\n                  <span style="display: block; font-size: {{mp.fs}}px; font-weight: 700; white-space: {{r.ws}}; overflow: hidden; text-overflow: ellipsis">{{r.t}}</span>\n                  <span style="display: block; font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.s}}</span>\n                </button>\n                <sc-if value="{{r.isRadio}}" hint-placeholder-val="{{ false }}"><button onClick="{{r.fav}}" aria-label="Y\xEAu th\xEDch" aria-pressed="{{r.favOn}}" class="btn" style="width: 32px; height: 32px; padding: 0; color: {{r.favC}}">\u2605</button></sc-if>\n                <sc-if value="{{r.a2On}}" hint-placeholder-val="{{ false }}"><button onClick="{{r.a2}}" class="btn" style="height: 30px; padding: 0 8px; font-size: 11px; color: {{r.a2C}}">{{r.a2L}}</button></sc-if>\n                <span style="font-size: 11px; font-weight: 700; color: {{r.stC}}; white-space: nowrap">{{r.st}}</span>\n              </div>\n            </sc-for>\n          </div>\n          <sc-if value="{{mp.footOn}}" hint-placeholder-val="{{ false }}"><div style="padding: 4px 10px 6px; font-size: 10px; color: #8FC3D3; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{mp.foot}}</div></sc-if>\n        </section>\n      </sc-if>\n\n      <!-- tr\u1EE3 l\xFD gi\u1ECDng n\xF3i: \u0111ang nghe -->\n      <sc-if value="{{va.on}}" hint-placeholder-val="{{ false }}">\n        <div role="dialog" aria-label="Tr\u1EE3 l\xFD \u0111ang nghe" class="pnl fadein" style="position: absolute; left: 50%; bottom: 96px; transform: translateX(-50%); width: 680px; z-index: 9; padding: 16px 18px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: #06192A">\n          <div style="display: flex; align-items: center; gap: 14px">\n            <span aria-hidden="true" style="position: relative; width: 46px; height: 46px; flex-shrink: 0"><span class="orb" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: 50%; border: 2px solid #5FD4F0"></span><span style="position: absolute; inset: 12px; border-radius: 50%; background: #5FD4F0; box-shadow: 0 0 18px #5FD4F0"></span></span>\n            <div style="flex: 1; min-width: 0"><div style="font-size: 18px; font-weight: 700">{{va.title}}</div><div style="font-size: 12px; color: #8FC3D3">Nh\u1EA1c t\u1EF1 nh\u1ECF l\u1EA1i trong l\xFAc nghe \xB7 "t\xEDt" nh\u1EB9 khi b\u1EAFt \u0111\u1EA7u</div></div>\n            <button onClick="{{va.close}}" aria-label="\u0110\xF3ng tr\u1EE3 l\xFD" class="btn" style="width: 40px; height: 40px; padding: 0">\u2715</button>\n          </div>\n          <sc-if value="{{va.heardOn}}" hint-placeholder-val="{{ false }}"><div style="font-size: 16px; color: #FFE2A8">"{{va.heard}}"</div></sc-if>\n          <div style="font-size: 12px; color: #CFE6EE">{{va.hint}}</div>\n          <div style="display: flex; gap: 6px; flex-wrap: wrap">\n            <sc-for list="{{va.cmds}}" as="c" hint-placeholder-count="6"><button onClick="{{c.run}}" class="pill" style="height: 34px; background: #0D2C40; color: #CFF6FF; box-shadow: inset 0 0 0 1px rgba(95,212,240,0.5)">"{{c.t}}"</button></sc-for>\n          </div>\n        </div>\n      </sc-if>\n\n      <sc-if value="{{dimHint}}" hint-placeholder-val="{{ false }}">\n        <div class="fadein" style="position: absolute; left: 50%; bottom: 196px; transform: translateX(-50%); font-size: 12px; color: #8FC3D3">Thanh d\u01B0\u1EDBi + thanh nh\u1EA1c t\u1EF1 m\u1EDD sau 5 gi\xE2y \u2014 ch\u1EA1m \u0111\u1EC3 s\xE1ng l\u1EA1i</div>\n      </sc-if>\n    </sc-if>\n\n    <!-- ========== 2. C\xC0I \u0110\u1EB6T TO\xC0N TRANG ========== -->\n    <sc-if value="{{isSettings}}" hint-placeholder-val="{{ false }}">\n      <div class="setscr" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: flex; background: radial-gradient(ellipse at 70% 0%,rgba(95,212,240,0.12),transparent 60%),#03111C">\n        <aside class="scrl" style="width: 300px; flex-shrink: 0; padding: 14px 14px; box-sizing: border-box; display: flex; flex-direction: column; gap: 3px; border-right: 1px solid rgba(95,212,240,0.3)">\n          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px">\n            <button onClick="{{goHome}}" aria-label="V\u1EC1 H\xE0nh Tr\xECnh" class="btn" style="width: 44px; padding: 0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>\n            <span style="font-size: 24px; font-weight: 700; color: #FBB040">C\xE0i \u0110\u1EB7t</span>\n          </div>\n          <div style="position: relative; margin-bottom: 6px; flex-shrink: 0"><input type="text" aria-label="T\xECm trong C\xE0i \u0110\u1EB7t" value="{{setQ}}" placeholder="\u{1F50D} T\xECm trong C\xE0i \u0110\u1EB7t" onInput="{{setFind}}" style="width: 100%; box-sizing: border-box; height: 42px; border: 0; border-radius: 10px; padding: 0 40px 0 12px; font-family: inherit; font-size: 15px; background: rgba(13,44,64,0.92); color: #FFFFFF; box-shadow: inset 0 0 0 1px rgba(95,212,240,0.45); outline: none"><sc-if value="{{setQOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{setQX}}" aria-label="Xo\xE1 ch\u1EEF t\xECm" class="btn" style="position: absolute; right: 3px; top: 3px; width: 36px; height: 36px; padding: 0">\u2715</button></sc-if></div>\n          <sc-for list="{{groups}}" as="g" hint-placeholder-count="8">\n            <button onClick="{{g.pick}}" aria-pressed="{{g.on}}" style="border: 0; cursor: pointer; font-family: inherit; height: 42px; flex-shrink: 0; padding: 0 12px; display: flex; align-items: center; gap: 12px; text-align: left; background: {{g.bg}}; color: {{g.fg}}; box-shadow: {{g.ring}}; clip-path: polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)">\n              <span class="sgic" aria-hidden="true" style="background: {{g.col}}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="{{g.icon}}"></path></svg></span>\n              <span style="flex: 1; font-size: 15px; font-weight: 700">{{g.label}}</span>\n              <span style="font-size: 14px; font-weight: 700; color: {{g.markC}}">{{g.mark}}</span>\n            </button>\n          </sc-for>\n        </aside>\n        <main class="scrl" style="flex: 1; min-width: 0; padding: 22px 30px; box-sizing: border-box">\n          <!-- 0.9.32 (#360 #362 #364 #365): a live copy of the app (pv.js puts it over this slot); it stays at the top while the list scrolls -->\n          <sc-if value="{{pvOn}}" hint-placeholder-val="{{ false }}"><div class="pvwrap" style="position: sticky; top: -22px; z-index: 5; margin: -22px -30px 12px; padding: 10px 30px 10px; background: #03111C; display: flex; align-items: flex-start; gap: 14px"><div id="tcpvslot" data-mode="{{pvMode}}" style="width: {{pvW}}px; height: {{pvH}}px; flex-shrink: 0; border-radius: 14px; background: #0b1620"></div><span style="font-size: 12px; font-weight: 800; letter-spacing: 0.5px; color: #FFD08A; line-height: 1.5">XEM TR\u01AF\u1EDAC<br><span style="font-weight: 600; letter-spacing: 0; color: #CFE6EE">{{pvHint}}</span></span></div></sc-if>\n          <sc-if value="{{mpPvOn}}" hint-placeholder-val="{{ false }}"><div id="tcmpv"><span class="mpvl">XEM TR\u01AF\u1EDAC THANH NH\u1EA0C \xB7 \u0110\u1ED4I KI\u1EC2U L\xC0 TH\u1EA4Y LI\u1EC0N</span><div class="mpvb" style="width: {{mpW}}px; height: {{mpH}}px">\n            <!-- 0.9.30 (#340): the same music bar as on the main screen (the real one is not on the page while C\xE0i \u0110\u1EB7t is open) -->\n      <div id="tcbar" data-tcbar="1" class="pnl dimbox jbpill {{mpCls}} {{jb.skin}} {{jb.calm}} {{jb.dragC}}" style="position: relative; pointer-events: none; width: {{mpW}}px; height: {{mpH}}px; padding: 0 12px 0 7px; box-sizing: border-box; border-radius: 40px; overflow: hidden; display: flex; align-items: center; gap: 10px; opacity: {{opMusic}}; box-shadow: inset 0 0 0 1.5px {{jb.ring}}; background: {{jb.bg}}; --jbbtn: {{jb.btnC}}; --jbedge: {{jb.edgeC}}; --jbbg: {{jb.jbBg}}; touch-action: none; z-index: 7">\n        <span data-grip="1" class="jbgrip" aria-label="K\xE9o \u0111\u1EC3 d\u1EDDi thanh nh\u1EA1c" title="K\xE9o \u0111\u1EC3 d\u1EDDi"><i></i><i></i><i></i></span>\n        <sc-if value="{{jb.wSilk}}" hint-placeholder-val="{{ true }}"><svg aria-hidden="true" class="jbwave" viewBox="0 0 400 40" preserveAspectRatio="none" style="position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: {{jb.waveH}}px; pointer-events: none; opacity: {{jb.waveOp}}"><path class="w1" d="{{jb.w1}}" fill="{{jb.wc1}}" opacity="0.75"></path><path class="w2" d="{{jb.w2}}" fill="{{jb.wc2}}" opacity="0.6"></path></svg></sc-if>\n        <sc-if value="{{jb.wSea}}" hint-placeholder-val="{{ false }}"><svg aria-hidden="true" class="jbwave jbsea" viewBox="0 0 400 40" preserveAspectRatio="none" style="position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: {{jb.waveH2}}px; pointer-events: none; opacity: {{jb.waveOp}}"><path class="w2" d="{{jb.s2}}" fill="{{jb.wc2}}" opacity="0.55"></path><path class="w1" d="{{jb.s1}}" fill="{{jb.wc1}}" opacity="0.8"></path><path class="crest" d="{{jb.s1c}}" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity="0.7"></path></svg></sc-if>\n        <sc-if value="{{jb.wEq}}" hint-placeholder-val="{{ false }}"><svg aria-hidden="true" class="jbeq" viewBox="0 0 400 40" preserveAspectRatio="none" style="position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: {{jb.waveH}}px; pointer-events: none; opacity: {{jb.waveOp}}"><sc-for list="{{jb.eq}}" as="e" hint-placeholder-count="3"><rect x="{{e.x}}" y="{{e.y}}" width="9" height="{{e.h}}" rx="2" fill="{{e.c}}" style="animation-delay: {{e.d}}s"></rect></sc-for></svg></sc-if>\n        <sc-if value="{{jb.wAur}}" hint-placeholder-val="{{ false }}"><div aria-hidden="true" class="jbaur" style="opacity: {{jb.waveOp}}; background: radial-gradient(40% 70% at 25% 100%, {{jb.wc1}}, transparent 70%), radial-gradient(45% 80% at 70% 100%, {{jb.wc2}}, transparent 70%), radial-gradient(30% 60% at 50% 100%, #9B6BFF, transparent 70%)"></div></sc-if>\n        <sc-if value="{{jb.wDots}}" hint-placeholder-val="{{ false }}"><div aria-hidden="true" class="jbdots" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; pointer-events: none; opacity: {{jb.waveOp}}"><sc-for list="{{jb.dots}}" as="o" hint-placeholder-count="3"><i style="left: {{o.x}}%; background: {{o.c}}; animation-delay: {{o.d}}s"></i></sc-for></div></sc-if>\n        <sc-if value="{{jb.wCv}}" hint-placeholder-val="{{ false }}"><canvas id="mpfx" aria-hidden="true" data-k="{{jb.wK}}" data-c1="{{jb.wc1}}" data-c2="{{jb.wc2}}" data-play="{{jb.wPlay}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; pointer-events: none; opacity: {{jb.waveOp}}"></canvas></sc-if>\n        <button onClick="{{jb.covTap}}" aria-label="{{jb.covA}}" class="jbcov" style="box-shadow: 0 0 0 2px {{jb.covRing}}">\n          <sc-if value="{{jb.artOn}}" hint-placeholder-val="{{ false }}"><span class="{{jb.discCls}}" style="display: block; width: 58px; height: 58px; border-radius: 50%; overflow: hidden"><img src="{{jb.art}}" alt=""></span></sc-if>\n          <sc-if value="{{jb.artOff}}" hint-placeholder-val="{{ true }}"><svg viewBox="0 0 60 60" width="58" height="58" aria-hidden="true" class="{{jb.discCls}}"><circle cx="30" cy="30" r="29" fill="#1A1A1A"></circle><circle cx="30" cy="30" r="22" fill="none" stroke="#2C2C2C" stroke-width="1"></circle><circle cx="30" cy="30" r="17" fill="none" stroke="#2C2C2C" stroke-width="1"></circle><circle cx="30" cy="30" r="11" fill="{{jb.lbl}}"></circle><circle cx="30" cy="30" r="3" fill="#2A1A00"></circle></svg></sc-if>\n          <sc-if value="{{needPerm}}" hint-placeholder-val="{{ false }}"><span class="jbdot" aria-hidden="true"></span></sc-if>\n        </button>\n        <div style="position: relative; flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; align-items: center">\n          <span class="mqwrap" style="max-width: 100%; font-size: 15px; font-weight: 700; text-align: center"><span class="mq">{{songTitle}}</span></span>\n          <button class="jbsrcb" onClick="{{srcMenuTap}}" aria-haspopup="menu" aria-expanded="{{srcMenuOnA}}" aria-label="Ngu\u1ED3n \u0111ang nghe: {{srcCurL}} \u2014 b\u1EA5m \u0111\u1EC3 \u0111\u1ED5i">{{srcCurL}} \u25BE</button>\n          <sc-if value="{{jb.preOn}}" hint-placeholder-val="{{ false }}">\n          <div role="group" aria-label="6 n\xFAt nh\u1EDB \u0111\xE0i \u2014 b\u1EA5m \u0111\u1EC3 nghe, b\u1EA5m gi\u1EEF \u0111\u1EC3 l\u01B0u \u0111\xE0i \u0111ang nghe" style="width: 100%; display: flex; gap: 3px; margin-top: 2px"><sc-for list="{{jb.pre}}" as="r" hint-placeholder-count="6"><button data-ownhold="1" onClick="{{r.tap}}" onPointerDown="{{r.down}}" onPointerUp="{{r.up}}" aria-label="{{r.a}}" class="jbpre {{r.cls}}">{{r.n}}</button></sc-for></div>\n          </sc-if>\n          <sc-if value="{{jb.subOn}}" hint-placeholder-val="{{ true }}"><span style="max-width: 100%; font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center">{{songSub}}</span></sc-if>\n          <sc-if value="{{jb.seekOn}}" hint-placeholder-val="{{ true }}">\n          <div style="width: 100%; display: flex; align-items: center; gap: 8px; font-size: 11px; color: #CFE6EE" class="tnum">\n            <span>{{jb.posL}}</span>\n            <span class="jbtrk" style="position: relative; flex: 1; height: 4px; border-radius: 2px; background: rgba(0,0,0,0.45)"><span class="jbfill" style="position: absolute; left: 0; top: 0; bottom: 0; width: {{prog}}%; border-radius: 2px; background: {{jb.bar}}"></span><span class="jbknob" style="position: absolute; top: -4px; left: calc({{prog}}% - 6px); width: 12px; height: 12px; border-radius: 50%; background: #FFFFFF"></span></span>\n            <span>{{jb.durL}}</span>\n          </div>\n          </sc-if>\n          <sc-if value="{{jb.leftOn}}" hint-placeholder-val="{{ false }}"><span class="tnum" style="font-size: 12px; font-weight: 700; color: #FFD08A">{{jb.leftL}}</span></sc-if>\n        </div>\n        <sc-if value="{{jb.srcOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{jb.srcTap}}" aria-label="{{jb.srcA}}" class="jbsrc"><img src="{{jb.icon}}" alt=""></button></sc-if>\n        <button data-ownhold="1" onClick="{{jb.volTap}}" onPointerDown="{{jb.volDown}}" onPointerUp="{{jb.volUp}}" aria-label="{{vo.aria}}" aria-expanded="{{vo.onA}}" class="jbbtn" style="position: relative; width: 30px; height: 30px; flex-shrink: 0; font-size: 13px; line-height: 1">{{vo.icon}}</button>\n        <sc-if value="{{jb.rec}}" hint-placeholder-val="{{ false }}">\n          <button onClick="{{jb.recTap}}" aria-label="Th\xE2u \u0111\xE0i \u0111ang nghe" class="jbbtn" style="width: 40px; height: 40px; border-color: #E5484D"><span style="width: 14px; height: 14px; border-radius: 50%; background: #E5484D; display: block"></span></button>\n        </sc-if>\n        <div style="position: relative; display: flex; align-items: center; gap: 8px; flex-shrink: 0">\n          <sc-if value="{{jb.listOn}}" hint-placeholder-val="{{ true }}"><button onClick="{{togglePanel}}" aria-label="Danh s\xE1ch ph\xE1t" aria-expanded="{{panelExp}}" class="jbbtn" style="width: 40px; height: 40px"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v2H4zM4 11h16v2H4zM4 16h10v2H4z" fill="#FBB040"></path></svg></button></sc-if>\n          <button onClick="{{prevF}}" aria-label="{{prevLabel}}" class="jbbtn" style="width: {{jb.bS}}px; height: {{jb.bS}}px"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="3" height="14" rx="1" fill="#FBB040"></rect><path d="M19 5v14L9 12z" fill="#FBB040"></path></svg></button>\n          <button onClick="{{togglePlay}}" aria-label="{{playLabel}}" class="jbbtn" style="width: {{jb.bP}}px; height: {{jb.bP}}px"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="{{playIcon}}" fill="#FBB040"></path></svg></button>\n          <button onClick="{{nextF}}" aria-label="{{nextLabel}}" class="jbbtn" style="width: {{jb.bS}}px; height: {{jb.bS}}px"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14l10-7z" fill="#FBB040"></path><rect x="16" y="5" width="3" height="14" rx="1" fill="#FBB040"></rect></svg></button>\n        </div>\n      </div>\n          </div></div></sc-if>\n          <div style="font-size: 26px; font-weight: 700; margin-bottom: 4px">{{grpTitle}}</div>\n          <div style="font-size: 13px; color: #8FC3D3; margin-bottom: 16px">{{grpDesc}}</div>\n          <div style="display: flex; flex-direction: column; gap: 8px">\n            <sc-for list="{{rows}}" as="r" hint-placeholder-count="6">\n              <div class="pnl" onClick="{{r.rowTap}}" style="min-height: 62px; padding: 10px 16px; box-sizing: border-box; display: flex; align-items: center; gap: 14px; cursor: {{r.rowCur}}">\n                <div style="flex: 1; min-width: 0"><div style="font-size: 15px; font-weight: 700">{{r.label}}</div><div style="font-size: 12px; color: #8FC3D3">{{r.hint}}</div></div>\n                <sc-if value="{{r.isToggle}}" hint-placeholder-val="{{ true }}">\n                  <button onClick="{{r.toggle}}" role="switch" aria-checked="{{r.on}}" aria-label="{{r.label}}" class="sw2" style="border: 0; padding: 0; cursor: pointer; background: {{r.trackBg}}"><span class="kn" style="left: {{r.knobX}}px">{{r.tick}}</span></button>\n                </sc-if>\n                <sc-if value="{{r.isChoice}}" hint-placeholder-val="{{ false }}">\n                  <div style="display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; max-width: 560px">\n                    <sc-for list="{{r.opts}}" as="o" hint-placeholder-count="3"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" class="pill" style="background: {{o.bg}}; color: {{o.fg}}">{{o.label}}</button></sc-for>\n                  </div>\n                </sc-if>\n                <sc-if value="{{r.isSlider}}" hint-placeholder-val="{{ false }}">\n                  <sc-if value="{{r.bp}}" hint-placeholder-val="{{ false }}"><span aria-hidden="true" style="position: relative; width: 150px; height: 40px; border-radius: 20px; overflow: hidden; flex-shrink: 0; margin-right: 6px; background: linear-gradient(180deg, rgba(40,62,80,{{r.bpA}}), rgba(9,26,38,{{r.bpA}})), repeating-linear-gradient(45deg,#8FA9B6 0 8px,#C9D6DC 8px 16px); box-shadow: inset 0 0 0 1.5px #FBB040"><svg viewBox="0 0 150 40" preserveAspectRatio="none" style="position: absolute; left: 0; right: 0; bottom: 0; width: 150px; height: {{r.bpH}}px; opacity: {{r.bpO}}"><path d="M0 40 L0 22 C20 10 40 30 60 18 S100 8 120 20 S145 26 150 18 L150 40 Z" fill="#5FD4F0" opacity="0.75"></path><path d="M0 40 L0 28 C25 20 45 36 75 26 S120 18 150 28 L150 40 Z" fill="#FBB040" opacity="0.6"></path></svg><span class="pvlbl" style="position: absolute; left: 12px; top: 6px; font-size: 11px; font-weight: 700; color: #FFFFFF">Xem tr\u01B0\u1EDBc</span></span></sc-if>\n                  <!-- 0.9.32 (#363 #372): samples on a map-like background that change while sliding -->\n                  <sc-if value="{{r.bpBot}}" hint-placeholder-val="{{ false }}"><span aria-hidden="true" style="position: relative; width: 190px; height: 48px; border-radius: 10px; overflow: hidden; flex-shrink: 0; margin-right: 6px; background: repeating-linear-gradient(90deg, transparent 0 34px, #FFFFFF 34px 38px), repeating-linear-gradient(0deg, transparent 0 26px, #F4E3A1 26px 30px), #DDE3E0"><span style="position: absolute; left: 8px; bottom: 6px; display: flex; gap: 5px; align-items: center; opacity: {{r.bpV}}"><i style="width: 34px; height: 34px; border-radius: 17px; background: #1F3446; display: flex; align-items: center; justify-content: center; font-style: normal; font-size: 16px">\u{1F399}</i><i style="height: 30px; padding: 0 8px; border-radius: 9px; background: rgba(13,44,64,0.92); color: #FFFFFF; font-style: normal; font-size: 12px; font-weight: 800; display: flex; align-items: center">86\xB0</i><i style="height: 30px; padding: 0 8px; border-radius: 9px; background: rgba(13,44,64,0.92); color: #FFFFFF; font-style: normal; font-size: 12px; font-weight: 800; display: flex; align-items: center">13,8V</i><i style="height: 30px; padding: 0 8px; border-radius: 9px; background: rgba(13,44,64,0.92); color: #FFD08A; font-style: normal; font-size: 12px; font-weight: 800; display: flex; align-items: center; white-space: nowrap">S\u1EAFp T\u1EDBi</i></span></span></sc-if>\n                  <sc-if value="{{r.bpMus}}" hint-placeholder-val="{{ false }}"><span aria-hidden="true" style="position: relative; width: 190px; height: 48px; border-radius: 10px; overflow: hidden; flex-shrink: 0; margin-right: 6px; background: repeating-linear-gradient(90deg, transparent 0 34px, #FFFFFF 34px 38px), repeating-linear-gradient(0deg, transparent 0 26px, #F4E3A1 26px 30px), #DDE3E0"><span style="position: absolute; left: 8px; right: 8px; top: 7px; height: 34px; border-radius: 17px; background: linear-gradient(180deg,#2E5A88,#1B3A5C); opacity: {{r.bpV}}; display: flex; align-items: center; gap: 8px; padding: 0 6px; box-sizing: border-box"><i style="width: 24px; height: 24px; border-radius: 12px; background: #111; box-shadow: 0 0 0 2px #FBB040"></i><i style="flex: 1; height: 7px; border-radius: 4px; background: rgba(255,255,255,0.75)"></i><i style="font-style: normal; color: #FFFFFF; font-size: 13px">\u23EE \u23EF \u23ED</i></span></span></sc-if>\n                  <sc-if value="{{r.bpPan}}" hint-placeholder-val="{{ false }}"><span aria-hidden="true" style="position: relative; width: 190px; height: 96px; border-radius: 10px; overflow: hidden; flex-shrink: 0; margin-right: 6px; background: repeating-linear-gradient(90deg, transparent 0 34px, #FFFFFF 34px 38px), repeating-linear-gradient(0deg, transparent 0 26px, #F4E3A1 26px 30px), #DDE3E0"><span style="position: absolute; left: 10px; right: 10px; top: 8px; bottom: 8px; border-radius: 12px; background: rgba(38,51,63,{{r.bpV}}); padding: 6px 8px; box-sizing: border-box; display: flex; flex-direction: column; gap: 5px"><span style="display: flex; gap: 4px"><i style="font-style: normal; font-size: 10px; font-weight: 800; color: #FFFFFF; padding: 2px 6px; border-radius: 8px; background: rgba(255,255,255,0.14)">Nh\u1EA1c</i><i style="font-style: normal; font-size: 10px; font-weight: 800; color: #FFFFFF; padding: 2px 6px; border-radius: 8px; background: rgba(255,255,255,0.14)">Radio</i><i style="font-style: normal; font-size: 10px; font-weight: 800; color: #FFFFFF; padding: 2px 6px; border-radius: 8px; background: #3D8FE0">Podcast</i></span><i style="height: 18px; border-radius: 6px; background: rgba(255,255,255,0.08)"></i><i style="height: 18px; border-radius: 6px; background: rgba(255,255,255,0.08)"></i></span></span></sc-if>\n                  <label style="display: flex; align-items: center; gap: 10px"><input type="range" min="{{r.min}}" max="{{r.max}}" step="1" value="{{r.val}}" onInput="{{r.slide}}" aria-label="{{r.label}}" style="width: 260px"><span class="tnum" style="min-width: 54px; text-align: right; font-size: 14px; font-weight: 700; color: #FFD08A">{{r.valL}}</span></label>\n                </sc-if>\n                <sc-if value="{{r.isStatus}}" hint-placeholder-val="{{ false }}">\n                  <span style="font-size: 14px; font-weight: 700; color: {{r.stC}}">{{r.stL}}</span>\n                  <sc-if value="{{r.hasAct}}" hint-placeholder-val="{{ false }}"><button onClick="{{r.act}}" class="btn btn-o" style="height: 38px">{{r.actL}}</button></sc-if>\n                </sc-if>\n                <sc-if value="{{r.isInfo}}" hint-placeholder-val="{{ false }}">\n                  <span style="font-size: 14px; font-weight: 700; color: #CFF6FF; text-align: right">{{r.val}}</span>\n                </sc-if>\n              </div>\n            </sc-for>\n          </div>\n        </main>\n      </div>\n    </sc-if>\n\n    <!-- ========== GIAO DI\u1EC6N: c\u1EA3nh, ki\u1EC3u v\u1EBD, bu\u1ED3ng l\xE1i, \u0111\u1ED3ng h\u1ED3 t\u1ED1c \u0111\u1ED9 ========== -->\n    <sc-if value="{{isTheme}}" hint-placeholder-val="{{ false }}">\n      <div class="scrl" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; overflow-y: auto; padding: 18px 24px 30px; box-sizing: border-box; background: radial-gradient(ellipse at 70% 0%,rgba(95,180,240,0.16),transparent 60%),#0F2C42">\n        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px">\n          <button onClick="{{goHome}}" aria-label="V\u1EC1 H\xE0nh Tr\xECnh" class="btn" style="width: 44px; padding: 0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>\n          <span style="font-size: 24px; font-weight: 700; color: #FBB040">Giao Di\u1EC7n</span>\n          <span style="flex: 1"></span>\n          <span class="lbl">KI\u1EC2U V\u1EBC</span>\n          <sc-for list="{{th.styles}}" as="o" hint-placeholder-count="2"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" class="pill" style="height: 38px; padding: 0 14px; background: {{o.bg}}; color: {{o.fg}}">{{o.label}}</button></sc-for>\n        </div>\n        <div style="display: flex; align-items: center; gap: 10px; margin: 4px 0 6px"><span class="lbl">N\u1EC0N M\xC0N H\xCCNH CH\xCDNH</span><sc-for list="{{th.homeBg}}" as="o" hint-placeholder-count="2"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" class="pill" style="height: 40px; padding: 0 16px; background: {{o.bg}}; color: {{o.fg}}">{{o.label}}</button></sc-for><span style="font-size: 12px; color: #8FC3D3">Ch\u1ECDn m\u1ED9t c\u1EA3nh b\xEAn d\u01B0\u1EDBi l\xE0 n\u1EC1n \u0111\u1ED5i sang low-poly \xB7 khi ch\u1EC9 \u0111\u01B0\u1EDDng lu\xF4n hi\u1EC7n b\u1EA3n \u0111\u1ED3</span></div>\n        <sc-for list="{{th.groups}}" as="gp" hint-placeholder-count="4">\n          <div style="margin: 10px 0 8px; font-size: 13px; font-weight: 800; letter-spacing: 1px; color: #FBB040">{{gp.label}}</div>\n          <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px">\n            <sc-for list="{{gp.items}}" as="it" hint-placeholder-count="6">\n              <button onClick="{{it.pick}}" aria-pressed="{{it.on}}" style="border: 0; padding: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; background: #0A1E2C; border-radius: 10px; overflow: hidden; box-shadow: {{it.ring}}; text-align: left">\n                <span style="position: relative; display: block"><img src="{{it.img}}" alt="" style="display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; background: {{it.sw}}"><sc-if value="{{it.badgeOn}}" hint-placeholder-val="{{ false }}"><span onClick="{{it.drop}}" style="position: absolute; right: 6px; top: 6px; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 700; background: {{it.badgeBg}}; color: {{it.badgeFg}}">{{it.badge}}</span></sc-if></span>\n                <span style="display: block; padding: 6px 8px; font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{it.label}}</span>\n              </button>\n            </sc-for>\n          </div>\n        </sc-for>\n        <button onClick="{{th.toggleMore}}" aria-pressed="{{th.more}}" class="pill" style="margin-top: 14px; height: 44px; padding: 0 20px; background: #0D2C40; color: #FFD08A; box-shadow: inset 0 0 0 1px #FBB040">{{th.moreL}}</button>\n        <div style="margin: 16px 0 8px; font-size: 13px; font-weight: 800; letter-spacing: 1px; color: #FBB040">M\xC0U TR\u1EE4 XE + TAPL\xD4</div>\n        <div style="display: flex; flex-wrap: wrap; gap: 8px">\n          <sc-for list="{{th.cockpits}}" as="o" hint-placeholder-count="12"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" class="pill" style="height: 40px; padding: 0 14px; background: {{o.bg}}; color: {{o.fg}}">{{o.label}}</button></sc-for>\n        </div>\n        <div style="margin-top: 16px; display: flex; flex-wrap: wrap; gap: 10px">\n          <sc-for list="{{th.toggles}}" as="o" hint-placeholder-count="4"><button onClick="{{o.pick}}" role="switch" aria-checked="{{o.on}}" class="pnl" style="border: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; height: 56px; padding: 0 14px; display: flex; align-items: center; gap: 12px; text-align: left"><span style="display: flex; flex-direction: column"><span style="font-size: 14px; font-weight: 700">{{o.label}}</span><span style="font-size: 11px; color: #8FC3D3">{{o.sub}}</span></span><span class="sw2" style="margin-left: 8px; background: {{o.swBg}}"><span class="kn" style="left: {{o.knobX}}px">{{o.tick}}</span></span></button></sc-for>\n        </div>\n        <div style="margin-top: 12px; font-size: 12px; color: #8FC3D3">{{th.note}}</div>\n      </div>\n    </sc-if>\n\n    <!-- ========== 3. ROAD TRIP ========== -->\n    <sc-if value="{{lf.open}}" hint-placeholder-val="{{ false }}">\n      <div role="dialog" aria-label="B\xE1o s\u1ED1 t\u1ED1c \u0111\u1ED9 sai" class="pnl glb fadein" style="position: absolute; left: 50%; bottom: 120px; transform: translateX(-50%); z-index: 14; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; background: rgba(4,18,30,0.95); box-shadow: 0 20px 60px rgba(0,0,0,0.7), inset 0 0 0 1.5px rgba(251,176,64,0.7)">\n        <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 18px; font-weight: 800; flex: 1">{{lf.title}}</span><button onClick="{{lf.close}}" class="btn" style="height: 38px">\u0110\xF3ng</button></div>\n        <span style="font-size: 13px; color: #8FC3D3">{{lf.sub}}</span>\n        <div style="display: flex; gap: 8px"><sc-for list="{{lf.opts}}" as="o" hint-placeholder-count="8"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" style="width: 64px; height: 64px; border-radius: 32px; border: 6px solid #D0202E; background: #FFFFFF; color: #111; font-family: inherit; font-size: 22px; font-weight: 800; cursor: pointer; box-shadow: {{o.ring}}">{{o.v}}</button></sc-for></div>\n        <sc-if value="{{lf.mineOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{lf.clearMine}}" class="btn" style="height: 40px; font-size: 14px; display: flex; align-items: center; justify-content: center">\u21BA B\u1ECF s\u1ED1 m\xECnh s\u1EEDa, l\u1EA5y l\u1EA1i theo b\u1EA3n \u0111\u1ED3</button></sc-if>\n      </div>\n    </sc-if>\n    <!-- 0.9.24 (#269): give a saved place Tom\'s own name ("CT Technology Solutions") so typing it finds it -->\n    <sc-if value="{{rn.open}}" hint-placeholder-val="{{ false }}">\n      <div role="dialog" aria-label="\u0110\u1EB7t t\xEAn ch\u1ED7 \u0111\xE3 l\u01B0u" class="pnl glb fadein" style="position: absolute; left: 50%; top: 120px; transform: translateX(-50%); z-index: 14; width: 520px; padding: 14px 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: rgba(4,18,30,0.96)">\n        <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 18px; font-weight: 800; flex: 1">\u0110\u1EB7t t\xEAn cho ch\u1ED7 n\xE0y</span><button onClick="{{rn.close}}" class="btn" style="height: 38px">\u0110\xF3ng</button></div>\n        <span style="font-size: 13px; color: #8FC3D3">{{rn.sub}}</span>\n        <input type="text" aria-label="T\xEAn ch\u1ED7" value="{{rn.txt}}" onInput="{{rn.type}}" placeholder="vd: CT Technology Solutions" style="height: 48px; border: 0; border-radius: 12px; padding: 0 14px; font-family: inherit; font-size: 17px; background: #FFFFFF; color: #1C1C1E">\n        <div style="display: flex; gap: 8px"><button onClick="{{rn.del}}" class="btn" style="height: 46px; font-size: 15px; flex: 1">B\u1ECF l\u01B0u ch\u1ED7 n\xE0y</button><button onClick="{{rn.save}}" class="btn btn-o" style="height: 46px; font-size: 16px; flex: 2">L\u01B0u t\xEAn</button></div>\n      </div>\n    </sc-if>\n    <sc-if value="{{ml.open}}" hint-placeholder-val="{{ false }}">\n      <div role="dialog" aria-label="{{ml.title}}" class="pnl glb fadein" style="position: absolute; left: 50%; top: 60px; transform: translateX(-50%); z-index: 60; width: 640px; max-height: 600px; padding: 14px 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: rgba(4,18,30,0.96)">\n        <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 18px; font-weight: 800; flex: 1">{{ml.title}} \xB7 {{ml.n}}</span><button onClick="{{ml.close}}" class="btn" style="height: 38px">\u0110\xF3ng</button></div>\n        <div class="scrl" style="flex: 1; min-height: 0; max-height: 330px; overflow-y: auto; display: flex; flex-direction: column; gap: 4px">\n          <sc-if value="{{ml.empty}}" hint-placeholder-val="{{ false }}"><span style="font-size: 14px; color: #8FC3D3; padding: 8px">Ch\u01B0a c\xF3 \u2014 th\xEAm \u1EDF d\u01B0\u1EDBi</span></sc-if>\n          <sc-for list="{{ml.rows}}" as="r" hint-placeholder-count="4"><div aria-pressed="{{r.on}}" style="display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 10px; background: rgba(255,255,255,0.05)"><span style="display: flex; flex-direction: column; flex: 1; min-width: 0"><span style="font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.t}}</span><span style="font-size: 11.5px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.s}}</span></span><button onClick="{{r.edit}}" class="btn" aria-label="S\u1EEDa {{r.t}}" style="height: 38px; width: 46px; padding: 0">\u270E</button><button onClick="{{r.del}}" class="btn" aria-label="Xo\xE1 {{r.t}}" style="height: 38px; width: 46px; padding: 0">\u{1F5D1}</button></div></sc-for>\n        </div>\n        <input type="text" aria-label="T\xEAn" value="{{ml.name}}" onInput="{{ml.typeN}}" placeholder="T\xEAn" style="height: 44px; border: 0; border-radius: 12px; padding: 0 14px; font-family: inherit; font-size: 16px; background: #FFFFFF; color: #1C1C1E">\n        <input type="text" aria-label="\u0110\u1ECBa ch\u1EC9" value="{{ml.url}}" onInput="{{ml.typeU}}" placeholder="{{ml.urlPh}}" style="height: 44px; border: 0; border-radius: 12px; padding: 0 14px; font-family: inherit; font-size: 15px; background: #FFFFFF; color: #1C1C1E">\n        <div style="display: flex; gap: 8px"><button onClick="{{ml.cancel}}" class="btn" style="height: 46px; font-size: 15px; flex: 1">Xo\xE1 \xF4</button><button onClick="{{ml.save}}" class="btn btn-o" style="height: 46px; font-size: 16px; flex: 2">{{ml.saveL}}</button></div>\n      </div>\n    </sc-if>\n    <sc-if value="{{mb.open}}" hint-placeholder-val="{{ false }}">\n      <div role="dialog" aria-label="B\xE1o b\u1EA3n \u0111\u1ED3 sai" class="pnl glb fadein" style="position: absolute; left: 50%; bottom: 120px; transform: translateX(-50%); z-index: 14; width: 560px; padding: 14px 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: rgba(8,24,36,0.96)">\n        <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 18px; font-weight: 800; flex: 1">B\u1EA3n \u0111\u1ED3 sai \u1EDF {{mb.where}}?</span><button onClick="{{mb.close}}" class="btn" style="height: 38px; display: flex; align-items: center; justify-content: center">\u0110\xF3ng</button></div>\n        <span style="font-size: 13px; color: #8FC3D3">App ghi l\u1EA1i ch\u1ED7 n\xE0y trong chuy\u1EBFn \u0111i (gi\u1EEF 30 ng\xE0y). G\u1EEDi chuy\u1EBFn \u0111i cho m\xECnh \u0111\u1EC3 s\u1EEDa.</span>\n        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px"><sc-for list="{{mb.opts}}" as="o" hint-placeholder-count="6"><button onClick="{{o.pick}}" class="btn" style="height: 48px; font-size: 15px; display: flex; align-items: center; justify-content: center; text-align: center">{{o.l}}</button></sc-for></div>\n      </div>\n    </sc-if>\n    <sc-if value="{{pe.open}}" hint-placeholder-val="{{ false }}">\n      <div role="dialog" aria-label="{{pe.title}}" class="pnl glb fadein" style="position: absolute; left: 50%; top: 90px; transform: translateX(-50%); width: 620px; z-index: 15; padding: 16px; display: flex; flex-direction: column; gap: 10px; background: rgba(4,18,30,0.97); box-shadow: 0 20px 50px rgba(0,0,0,0.6)">\n        <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 20px; font-weight: 800; flex: 1">{{pe.title}}</span><button onClick="{{pe.close}}" class="btn" style="height: 40px">\u0110\xF3ng</button></div>\n        <span style="font-size: 14px; color: #8FC3D3">{{pe.cur}}</span>\n        <input type="text" aria-label="G\xF5 \u0111\u1ECBa ch\u1EC9" value="{{pe.q}}" placeholder="G\xF5 \u0111\u1ECBa ch\u1EC9, v\xED d\u1EE5 12 Nova Ave Truganina" onInput="{{pe.type}}" style="height: 52px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.06); color: #FFFFFF; font-family: inherit; font-size: 18px; padding: 0 14px; outline: none">\n        <sc-if value="{{pe.busy}}" hint-placeholder-val="{{ false }}"><span style="font-size: 13px; color: #8FC3D3">{{pe.busyL}}</span></sc-if>\n        <div class="scrl" style="max-height: 230px; display: flex; flex-direction: column; gap: 6px">\n          <sc-for list="{{pe.res}}" as="r" hint-placeholder-count="3"><button onClick="{{r.pick}}" class="btn" style="flex-shrink: 0; height: auto; min-height: 52px; padding: 8px 12px; justify-content: flex-start; text-align: left; display: flex; flex-direction: column; align-items: flex-start; gap: 2px"><span style="font-size: 16px; font-weight: 700">\u{1F4CD} {{r.name}}</span><span style="font-size: 12px; color: #8FC3D3">{{r.sub}}</span></button></sc-for>\n        </div>\n        <div style="display: flex; gap: 8px; flex-wrap: wrap">\n          <button onClick="{{pe.here}}" class="btn btn-o" style="height: 50px; flex: 1">\u{1F4E1} D\xF9ng v\u1ECB tr\xED hi\u1EC7n t\u1EA1i</button>\n          <button onClick="{{pe.onMap}}" class="btn" style="height: 50px; flex: 1">\u{1F5FA} Ch\u1ECDn tr\xEAn b\u1EA3n \u0111\u1ED3</button>\n          <sc-if value="{{pe.has}}" hint-placeholder-val="{{ false }}"><button onClick="{{pe.del}}" class="btn" style="height: 50px; color: #FF9A8A">\u{1F5D1} Xo\xE1</button></sc-if>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value="{{pe.pickBar}}" hint-placeholder-val="{{ false }}">\n      <div class="pnl" role="status" style="position: absolute; left: 50%; top: 150px; transform: translateX(-50%); z-index: 15; padding: 10px 14px; display: flex; align-items: center; gap: 12px; background: rgba(12,92,66,0.95)"><span style="font-size: 16px; font-weight: 700">\u{1F446} Ch\u1EA1m l\xEAn b\u1EA3n \u0111\u1ED3 ch\u1ED7 {{pe.what}}</span><button onClick="{{pe.cancelPick}}" class="btn" style="height: 40px">Hu\u1EF7</button></div>\n    </sc-if>\n    <!-- c\xE1c h\u1ED9p tho\u1EA1i Road Trip (b\u1EA3ng Road Trip n\u1EB1m tr\xEAn b\u1EA3n \u0111\u1ED3 \u1EDF M\xE0n H\xECnh Ch\xEDnh) -->\n    <sc-if value="{{crashOn}}" hint-placeholder-val="{{ false }}">\n      <div role="alertdialog" aria-label="App v\u1EEBa b\u1ECB t\u1EAFt b\u1EA5t ng\u1EDD" class="pnl glb fadein" style="position: absolute; left: 50%; top: 120px; transform: translateX(-50%); width: 560px; z-index: 30; padding: 22px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; background: rgba(4,18,30,0.96); box-shadow: 0 20px 60px rgba(0,0,0,0.7), inset 0 0 0 1.5px rgba(251,176,64,0.7)">\n        <div style="font-size: 22px; font-weight: 800; color: #FBB040">App V\u1EEBa B\u1ECB T\u1EAFt B\u1EA5t Ng\u1EDD</div>\n        <div style="font-size: 15px; color: #CFE6EE; line-height: 1.5">Tom\'s Car \u0111\xE3 t\u1EF1 m\u1EDF l\u1EA1i. B\u1EA5m G\u1EEDi B\xE1o L\u1ED7i \u0111\u1EC3 g\u1EEDi l\xFD do cho Tom\'s Technology Solutions (kh\xF4ng k\xE8m d\u1EEF li\u1EC7u ri\xEAng).</div>\n        <div style="display: flex; gap: 10px; justify-content: flex-end"><button onClick="{{crashClose}}" class="btn" style="height: 48px; padding: 0 20px; font-size: 15px">\u0110\xF3ng</button><button onClick="{{crashSend}}" class="btn btn-o" style="height: 48px; padding: 0 22px; font-size: 15px; font-weight: 800">G\u1EEDi B\xE1o L\u1ED7i</button></div>\n      </div>\n    </sc-if>\n    <sc-if value="{{rtDlgOn}}" hint-placeholder-val="{{ false }}">\n      <sc-if value="{{tp.open}}" hint-placeholder-val="{{ false }}">\n        <div role="dialog" aria-label="C\xE1c Chuy\u1EBFn" class="pnl glb fadein" style="position: absolute; left: 50%; top: 70px; transform: translateX(-50%); width: 720px; max-height: 560px; z-index: 12; padding: 16px 18px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: rgba(4,18,30,0.94); box-shadow: 0 20px 60px rgba(0,0,0,0.7), inset 0 0 0 1.5px rgba(251,176,64,0.75)">\n          <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 22px; font-weight: 800; color: #FBB040; flex: 1">C\xE1c Chuy\u1EBFn</span><button onClick="{{tp.newTrip}}" class="btn" style="height: 40px; color: #FFD08A">+ Chuy\u1EBFn M\u1EDBi</button><button onClick="{{tp.close}}" class="btn" style="height: 40px">\u0110\xF3ng</button></div>\n          <div class="scrl" style="flex: 1; min-height: 0; max-height: 420px; display: flex; flex-direction: column; gap: 8px">\n            <sc-for list="{{tp.rows}}" as="t" hint-placeholder-count="2">\n              <div style="flex-shrink: 0; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; background: rgba(13,44,64,0.55); box-shadow: {{t.ring}}">\n                <div style="flex: 1; min-width: 0"><div style="font-size: 16px; font-weight: 700; line-height: 1.3; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere">{{t.name}}</div><div style="font-size: 12px; color: #8FC3D3">{{t.sub}}</div></div>\n                <button onClick="{{t.pick}}" aria-pressed="{{t.on}}" class="pill" style="flex-shrink: 0; background: {{t.curBg}}; color: {{t.curFg}}">{{t.curL}}</button>\n                <sc-if value="{{t.edit}}" hint-placeholder-val="{{ false }}"><div style="display: flex; gap: 4px; flex-shrink: 0"><button onClick="{{t.pin}}" class="btn" aria-label="Ghim" style="height: 36px; width: 40px; padding: 0">\u{1F4CC}</button><button onClick="{{t.rename}}" class="btn" style="height: 36px; font-size: 13px">S\u1EEDa T\xEAn</button><button onClick="{{t.copy}}" class="btn" style="height: 36px; font-size: 13px">Ch\xE9p</button><button onClick="{{t.del}}" class="btn" style="height: 36px; font-size: 13px; color: #FF9A9E">{{t.delL}}</button></div></sc-if>\n              </div>\n            </sc-for>\n          </div>\n          <sc-if value="{{tp.editing}}" hint-placeholder-val="{{ false }}"><div style="display: flex; gap: 8px; align-items: center"><label style="flex: 1; display: flex; gap: 8px; align-items: center; font-size: 13px; color: #8FC3D3">T\xEAn m\u1EDBi<input type="text" value="{{tp.editName}}" onInput="{{tp.setEditName}}" style="flex: 1; height: 40px; border: 0; border-radius: 8px; padding: 0 12px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label><button onClick="{{tp.saveName}}" class="btn btn-o" style="height: 40px">L\u01B0u</button></div></sc-if>\n        </div>\n      </sc-if>\n\n      <sc-if value="{{od.logOpen}}" hint-placeholder-val="{{ false }}">\n        <div role="dialog" aria-label="Nh\u1EADt k\xFD Road Trip" class="pnl fadein" style="position: absolute; left: 50%; top: 70px; transform: translateX(-50%); width: 820px; height: 560px; z-index: 12; padding: 16px 18px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px; background: #06192A; box-shadow: 0 20px 60px rgba(0,0,0,0.7)">\n          <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 22px; font-weight: 700; color: #FBB040; flex: 1">Nh\u1EADt K\xFD Road Trip</span><button onClick="{{od.closeLog}}" class="btn" style="height: 40px">\u0110\xF3ng</button></div>\n          <div style="display: flex; gap: 16px; font-size: 14px; color: #7BD88F"><span>{{od.totGo}}</span><span>{{od.totBack}}</span></div>\n          <span style="font-size: 12px; color: #8FC3D3">M\u1ED7i l\u1EA7n ch\u1EA1y r\u1ED3i \u0111\u1EADu xe h\u01A1n 10 ph\xFAt l\xE0 m\u1ED9t ch\u1EB7ng \u2014 km \u0111o b\u1EB1ng GPS, so v\u1EDBi km \u01B0\u1EDBc t\xEDnh tr\xEAn tuy\u1EBFn.</span>\n          <sc-if value="{{od.logEmpty}}" hint-placeholder-val="{{ false }}"><span style="font-size: 15px; color: #CFE6EE; padding: 20px 0">Ch\u01B0a c\xF3 ch\u1EB7ng n\xE0o \u2014 ch\u1EA1y xe l\xE0 app t\u1EF1 ghi.</span></sc-if>\n          <div class="scrl" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 4px">\n            <sc-for list="{{od.logRows}}" as="l" hint-placeholder-count="3"><div style="flex-shrink: 0; display: grid; grid-template-columns: 110px 90px 80px 120px 70px 70px 80px 1fr; gap: 8px; align-items: center; padding: 6px 8px; border-radius: 6px; background: rgba(13,44,64,0.55); font-size: 13px"><span>{{l.t}}</span><span style="color: #8FC3D3">{{l.dir}}</span><b style="color: #FFD08A">{{l.km}}</b><span style="color: #8FC3D3">{{l.est}}</span><span>{{l.diff}}</span><span>{{l.time}}</span><span>{{l.avg}}</span><span style="color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{l.place}}</span></div></sc-for>\n          </div>\n        </div>\n      </sc-if>\n    </sc-if>\n\n    <!-- ========== 4. ROAD TRIP + B\u1EA2N \u0110\u1ED2 (CHIA M\xC0N H\xCCNH) ========== -->\n    <sc-if value="{{isSplit}}" hint-placeholder-val="{{ false }}">\n      <div onPointerMove="{{dragMove}}" onPointerUp="{{dragEnd}}" onPointerLeave="{{dragEnd}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: flex; flex-direction: {{sp.dir}}">\n        <!-- b\u1EA3n \u0111\u1ED3 -->\n        <div data-demo="1" style="width: {{sp.mapW}}px; flex-shrink: 0; position: relative; overflow: hidden; background: #0D1720">\n          <svg aria-hidden="true" viewBox="0 0 900 680" preserveAspectRatio="xMidYMid slice" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%">\n            <path d="M0 120 L900 160 M0 300 L900 260 M0 480 L900 520 M150 0 L210 680 M480 0 L430 680 M720 0 L780 680 M0 600 L900 610" stroke="#1C2B36" stroke-width="10"></path>\n            <path d="M440 680 C430 560 470 470 520 380 C570 290 560 180 620 60 L650 0" fill="none" stroke="#33CCFF" stroke-width="12" stroke-linecap="round"></path>\n            <path d="M440 650 l-16 34 16 -9 16 9 z" fill="#FFFFFF"></path>\n          </svg>\n          <div style="position: absolute; left: 16px; right: 16px; top: 14px; display: flex; gap: 10px; align-items: center">\n            <div style="background: #1B6FD8; border-radius: 12px; padding: 10px 14px; display: flex; align-items: center; gap: 10px; min-width: 0"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6"></path></svg><div style="min-width: 0"><div style="font-size: 18px; font-weight: 700; white-space: nowrap">34 km</div><div style="font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Western Hwy (A8)</div></div></div>\n            <span style="margin-left: auto; font-size: 11px; color: #9FB7C4; background: rgba(0,0,0,0.45); padding: 4px 8px; border-radius: 6px; white-space: nowrap">{{sp.mapName}} (h\xECnh m\u1EABu)</span>\n          </div>\n          <div style="position: absolute; left: 16px; bottom: 14px; background: rgba(10,20,28,0.9); border-radius: 10px; padding: 8px 12px; font-size: 13px">T\u1EDBi The Flywheel Bar &amp; Cafe \xB7 09:35</div>\n        </div>\n        <!-- thanh k\xE9o gi\xE3n -->\n        <div data-demo="1" onPointerDown="{{dragStart}}" onDoubleClick="{{dragSwap}}" role="separator" aria-orientation="vertical" aria-label="K\xE9o \u0111\u1EC3 ch\u1EC9nh \u0111\u1ED9 r\u1ED9ng" style="width: 22px; flex-shrink: 0; cursor: col-resize; touch-action: none; background: {{sp.barBg}}; display: flex; align-items: center; justify-content: center; position: relative">\n          <span style="width: 8px; height: 90px; border-radius: 4px; background: #FBB040; box-shadow: 0 0 10px rgba(251,176,64,0.7)"></span>\n          <span style="position: absolute; top: 50%; margin-top: 56px; font-size: 11px; font-weight: 700; color: #FFD08A; white-space: nowrap">{{sp.pctL}}</span>\n        </div>\n        <!-- c\u1ED9t Road Trip g\u1ECDn -->\n        <div style="flex: 1; min-width: 0; position: relative; overflow: hidden; background: #03111C">\n          <sc-if value="{{sp.narrow}}" hint-placeholder-val="{{ false }}">\n            <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: flex; flex-direction: column; align-items: center; gap: 12px; padding-top: 18px">\n              <span style="font-size: 12px; font-weight: 700; color: #FBB040; writing-mode: vertical-rl">TOM\'S CAR</span>\n              <button class="btn" aria-label="V\u1EC1 Tom\'s Car" style="width: 44px; padding: 0">\u2302</button>\n              <button class="btn" aria-label="Tr\u1EE3 l\xFD" style="width: 44px; padding: 0; color: #5FD4F0">\u25CF</button>\n              <span style="font-size: 12px; color: #CFE6EE; writing-mode: vertical-rl">Keith \xB7 64 km</span>\n            </div>\n          </sc-if>\n          <sc-if value="{{sp.wide}}" hint-placeholder-val="{{ true }}">\n            <div class="scrl" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; padding: 16px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px">\n              <div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 18px; font-weight: 700; color: #FBB040">Road Trip</span><span style="font-size: 13px; color: #CFE6EE">Melbourne \u2192 Adelaide</span></div>\n              <div class="pnl nxt" style="padding: 14px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px"><span class="lbl">CH\u1EB6NG GH\xC9 K\u1EBE</span><span style="font-size: 20px; font-weight: 700">Keith (12810 Dukes Hwy)</span><span style="font-size: 14px; color: #FFD08A">c\xF2n 64 km \xB7 d\u1EF1 ki\u1EBFn 13:03 gi\u1EDD SA</span></div>\n              <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">\n                <div class="pnl" style="padding: 10px; text-align: center"><div class="lbl">C\xD2N L\u1EA0I</div><div style="font-size: 18px; font-weight: 700">301 km</div></div>\n                <div class="pnl" style="padding: 10px; text-align: center"><div class="lbl">T\u1EDAI N\u01A0I</div><div style="font-size: 18px; font-weight: 700">15:52</div></div>\n              </div>\n              <div class="pnl" style="padding: 10px; text-align: center; font-size: 14px; color: #CFE6EE">Ngh\u1EC9 ch\xE2n sau 35 ph\xFAt n\u1EEFa</div>\n              <div class="pnl" style="padding: 10px; display: flex; align-items: center; gap: 10px"><span style="width: 32px; height: 32px; border-radius: 50%; background: #FBB040; flex-shrink: 0"></span><span style="font-size: 13px; color: #CFE6EE">Ch\u01B0a ph\xE1t nh\u1EA1c</span></div>\n            </div>\n          </sc-if>\n        </div>\n      </div>\n      <!-- \u0111i\u1EC1u khi\u1EC3n chia m\xE0n h\xECnh -->\n      <div class="pnl" style="position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); padding: 8px 10px; display: flex; gap: 6px; align-items: center; z-index: 5">\n        <span style="font-size: 12px; color: #8FC3D3; margin-right: 4px">N\u1EA5c:</span>\n        <sc-for list="{{sp.snaps}}" as="n" hint-placeholder-count="4"><button onClick="{{n.pick}}" aria-pressed="{{n.on}}" class="pill" style="height: 30px; background: {{n.bg}}; color: {{n.fg}}">{{n.label}}</button></sc-for>\n        <button onClick="{{swapSide}}" class="pill" style="height: 30px; background: #0D2C40; color: #CFF6FF">\u0110\u1ED5i b\xEAn b\u1EA3n \u0111\u1ED3</button>\n        <button onClick="{{goRt}}" class="pill" style="height: 30px; background: #0D2C40; color: #CFF6FF">V\u1EC1 Road Trip</button>\n      </div>\n      <div style="position: absolute; left: 50%; top: 10px; transform: translateX(-50%); font-size: 12px; color: #FFD08A; background: rgba(3,17,28,0.85); padding: 4px 10px; border-radius: 6px">K\xE9o thanh cam (bu\xF4ng tay t\u1EF1 h\xEDt v\xE0o n\u1EA5c) \xB7 ch\u1EA1m 2 l\u1EA7n \u0111\u1EC3 \u0111\u1ED5i nhanh 2 c\u1EE1 hay d\xF9ng \xB7 \u0111ang ch\u1EA1y v\u1EABn k\xE9o \u0111\u01B0\u1EE3c</div>\n    </sc-if>\n\n    <!-- ========== 5. T\xCCM CH\u1ED6 G\u1EA6N \u0110\xC2Y ========== -->\n    <sc-if value="{{isSearch}}" hint-placeholder-val="{{ false }}">\n      <div class="scrpage" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0">\n      <div style="position: absolute; left: 20px; right: 20px; top: 14px; display: flex; align-items: center; gap: 10px">\n        <button onClick="{{goRt}}" aria-label="Quay l\u1EA1i" class="btn" style="width: 44px; padding: 0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>\n        <span style="font-size: 24px; font-weight: 700; color: #FBB040">T\xECm Ch\u1ED7 G\u1EA7n \u0110\xE2y</span>\n        <label style="flex: 1; display: flex"><span style="position: absolute; left: -9999px">T\xECm ch\u1ED7</span><input type="text" value="{{searchQ}}" onInput="{{setSearchQ}}" placeholder="{{searchPh}}" disabled="{{kbLk}}" style="flex: 1; height: 46px; box-sizing: border-box; padding: 0 14px; border: 0; border-radius: 8px; font-family: inherit; font-size: 15px; background: {{searchBg}}; color: #E8F1F5; box-shadow: inset 0 0 0 1px rgba(95,212,240,0.55)"></label>\n        <button onClick="{{doSearchQ}}" disabled="{{kbLk}}" class="btn btn-o" style="height: 46px">T\xECm</button>\n        <span style="font-size: 12px; color: #7BD88F">Ngu\u1ED3n: OpenStreetMap \xB7 logo: trang web c\xE1c h\xE3ng</span>\n      </div>\n      <div style="position: absolute; left: 20px; right: 20px; top: 76px; display: flex; gap: 10px; flex-wrap: wrap">\n        <sc-for list="{{cats}}" as="c" hint-placeholder-count="8">\n          <button onClick="{{c.pick}}" aria-pressed="{{c.on}}" class="cattile" style="border: 0; cursor: pointer; font-family: inherit; width: 126px; height: 96px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; border-radius: 8px; background: {{c.bg}}; color: #FFFFFF; box-shadow: {{c.ring}}">\n            <sc-if value="{{c.logoImg}}" hint-placeholder-val="{{ false }}"><span style="width: 52px; height: 44px; border-radius: 6px; background: #FFFFFF; display: flex; align-items: center; justify-content: center"><img src="{{c.logoUrl}}" alt="" style="max-width: 46px; max-height: 38px; object-fit: contain"></span></sc-if>\n            <sc-if value="{{c.sign}}" hint-placeholder-val="{{ true }}"><span style="width: 44px; height: 44px; border: 2px solid #FFFFFF; border-radius: 6px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; background: #1F5FAE"><svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="{{c.icon}}" fill="#FFFFFF" fill-rule="evenodd"></path></svg></span></sc-if>\n            <span style="font-size: 13px; font-weight: 700; font-family: Overpass, sans-serif">{{c.label}}</span>\n          </button>\n        </sc-for>\n        <button class="btn" style="width: 126px; height: 96px; font-size: 13px">+ Th\xEAm N\xFAt</button>\n      </div>\n      <div style="position: absolute; left: 20px; right: 20px; top: 194px; display: flex; align-items: center; gap: 10px">\n        <span class="lbl">{{catTitle}} \xB7 {{searchNote}}</span><sc-if value="{{searchRetry}}" hint-placeholder-val="{{ false }}"><button onClick="{{doRetry}}" class="btn btn-o" style="height: 40px; padding: 0 22px; font-size: 16px">\u21BB Th\u1EED L\u1EA1i</button></sc-if>\n        <span data-demo="1" style="font-size: 11px; color: #2A1A00; background: #FBB040; border-radius: 4px; padding: 1px 6px; font-weight: 700">S\u1ED0 LI\u1EC6U M\u1EAAU</span>\n      </div>\n      <div class="scrl" style="position: absolute; left: 20px; right: 20px; top: 222px; height: 370px; display: flex; flex-direction: column; gap: 8px">\n        <sc-for list="{{results}}" as="r" hint-placeholder-count="4">\n          <div class="pnl" style="flex-shrink: 0; min-height: 80px; padding: 10px 16px; box-sizing: border-box; display: flex; align-items: center; gap: 16px">\n            <span aria-hidden="true" style="width: 52px; height: 52px; flex-shrink: 0; border-radius: 8px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; overflow: hidden; background: {{r.logoBg}}; border: {{r.logoBd}}"><sc-if value="{{r.logoImg}}" hint-placeholder-val="{{ false }}"><img src="{{r.logoUrl}}" alt="" style="max-width: 46px; max-height: 46px; object-fit: contain"></sc-if><sc-if value="{{r.logoTxt}}" hint-placeholder-val="{{ true }}"><svg width="34" height="34" viewBox="0 0 24 24"><path d="{{r.sign}}" fill="#FFFFFF" fill-rule="evenodd"></path></svg></sc-if></span>\n            <div style="flex: 1; min-width: 0"><div style="font-size: 17px; font-weight: 700">{{r.name}}</div><div style="font-size: 13px; color: #8FC3D3">{{r.addr}}</div></div>\n            <div style="width: 90px; text-align: center"><div style="font-size: 20px; font-weight: 700; color: #FFD08A">{{r.km}}</div><div style="font-size: 11px; color: #8FC3D3">t\u1EDBi {{r.eta}}</div></div>\n            <div style="width: 110px; text-align: center; font-size: 13px; font-weight: 700; color: {{r.openC}}">{{r.open}}</div>\n            <div style="width: 90px; text-align: center; font-size: 13px; color: #CFE6EE">{{r.side}}</div>\n            <div style="width: 110px; text-align: center; font-size: 13px; color: #CFE6EE">{{r.price}}</div>\n            <button onClick="{{r.nav}}" class="btn btn-o" style="height: 40px">Ch\u1EC9 \u0110\u01B0\u1EDDng</button>\n            <button onClick="{{r.addStop}}" class="btn" style="height: 40px">+ Ch\u1EB7ng Gh\xE9</button>\n            <button onClick="{{r.save}}" class="btn" style="height: 40px">L\u01B0u</button>\n          </div>\n        </sc-for>\n      </div>\n      <div class="pnl" style="position: absolute; left: 20px; right: 20px; bottom: 16px; height: 52px; padding: 0 16px; display: flex; align-items: center; gap: 10px; box-shadow: inset 0 0 0 1px #FBB040">\n        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FBB040" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M4 20h11M7 8h5M14 9h2l2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3"></path></svg>\n        <span style="font-size: 14px">{{fuelNote}}</span>\n      </div>\n      </div>\n    </sc-if>\n\n    <!-- ========== 6. WORKSPACE TR\xCAN DEX ========== -->\n    <sc-if value="{{isDex}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; left: 20px; right: 20px; top: 12px; display: flex; align-items: center; gap: 8px">\n        <span style="font-size: 20px; font-weight: 700; color: #FBB040">Workspace tr\xEAn Samsung DeX</span>\n        <sc-for list="{{dx.modes}}" as="m" hint-placeholder-count="2"><button onClick="{{m.pick}}" aria-pressed="{{m.on}}" class="pill" style="background: {{m.bg}}; color: {{m.fg}}">{{m.label}}</button></sc-for>\n        <span style="margin-left: auto"></span>\n        <button onClick="{{dexApps}}" class="pill" style="background: #0D2C40; color: #CFF6FF">{{dx.appsL}}</button>\n        <button onClick="{{dexTask}}" class="pill" style="background: #0D2C40; color: #CFF6FF">{{dx.taskL}}</button>\n      </div>\n      <!-- m\xE0n h\xECnh DeX m\xF4 ph\u1ECFng -->\n      <div style="position: absolute; left: 20px; top: 60px; width: 1240px; height: 540px; background: #1A2733; border-radius: 6px; overflow: hidden; box-shadow: inset 0 0 0 1px #33495A">\n        <sc-if value="{{dx.before}}" hint-placeholder-val="{{ false }}">\n          <div style="position: absolute; left: 120px; top: 80px; width: 460px; height: 300px; background: #0D1720; border-radius: 6px; box-shadow: 0 6px 20px rgba(0,0,0,0.5)"><div style="height: 26px; background: #22313D; font-size: 12px; padding: 5px 10px; box-sizing: border-box">Waze</div></div>\n          <div style="position: absolute; left: 600px; top: 120px; width: 320px; height: 260px; background: #141018; border-radius: 6px; box-shadow: 0 6px 20px rgba(0,0,0,0.5)"><div style="height: 26px; background: #2A2030; font-size: 12px; padding: 5px 10px; box-sizing: border-box">Tom\'s Jukebox</div></div>\n          <div style="position: absolute; left: 50%; top: 420px; transform: translateX(-50%); font-size: 14px; color: #FF9A9E">0.9.0: app m\u1EDF ra nh\u1ECF, ch\u1EEBa kho\u1EA3ng tr\u1ED1ng \u2014 kh\xF4ng full m\xE0n h\xECnh</div>\n        </sc-if>\n        <sc-if value="{{dx.after}}" hint-placeholder-val="{{ true }}">\n          <div style="position: absolute; left: 0; top: 0; bottom: {{dx.taskH}}px; right: 56px; display: flex; gap: 4px">\n            <div style="flex: {{dx.f1}}; position: relative; background: #0D1720"><div style="height: 26px; background: #22313D; font-size: 12px; padding: 5px 10px; box-sizing: border-box">Waze</div><svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="none" style="position: absolute; left: 0; top: 26px; width: 100%; height: calc(100% - 26px)"><path d="M180 300 C175 240 200 190 230 150 C260 110 250 60 290 0" fill="none" stroke="#33CCFF" stroke-width="6"></path></svg></div>\n            <sc-if value="{{dx.two}}" hint-placeholder-val="{{ true }}"><div style="flex: 1; position: relative; background: #141018"><div style="height: 26px; background: #2A2030; font-size: 12px; padding: 5px 10px; box-sizing: border-box">Tom\'s Jukebox</div></div></sc-if>\n          </div>\n          <div style="position: absolute; right: 0; top: 0; bottom: {{dx.taskH}}px; width: 56px; background: #03111C; box-shadow: inset 1px 0 0 rgba(95,212,240,0.55); display: flex; flex-direction: column; align-items: center; gap: 10px; padding-top: 12px; box-sizing: border-box">\n            <span style="font-size: 11px; font-weight: 700; color: #FBB040; writing-mode: vertical-rl">TOM\'S CAR</span>\n            <button class="btn" aria-label="V\u1EC1 Tom\'s Car" style="width: 42px; padding: 0">\u2302</button>\n            <button class="btn" aria-label="Tr\u1EE3 l\xFD" style="width: 42px; padding: 0; color: #5FD4F0">\u25CF</button>\n            <button class="btn" aria-label="\u0110\u1ED5i Workspace" style="width: 42px; padding: 0">\u21C4</button>\n          </div>\n          <sc-if value="{{dx.showTask}}" hint-placeholder-val="{{ true }}">\n            <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 40px; background: #0B141B; display: flex; align-items: center; gap: 14px; padding: 0 14px; font-size: 12px; color: #9FB7C4">Thanh t\xE1c v\u1EE5 DeX</div>\n          </sc-if>\n        </sc-if>\n      </div>\n      <div class="pnl" style="position: absolute; left: 20px; right: 20px; bottom: 14px; min-height: 52px; padding: 8px 16px; box-sizing: border-box; display: flex; align-items: center; gap: 12px; box-shadow: inset 0 0 0 1px #FBB040">\n        <span style="font-size: 14px; flex: 1">M\u1EB9o: n\u1EBFu Waze kh\xF4ng ch\u1ECBu ph\xF3ng to, b\u1EADt <b style="color: #FFD08A">DeX Labs \u2192 "Bu\u1ED9c app thay \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc"</b>. Tom\'s Car s\u1EBD nh\u1EAFc khi c\u1EA7n. C\u1EA7n b\u1EA1n th\u1EED tr\xEAn Note 8.</span>\n        <button class="btn btn-o" style="height: 38px">M\u1EDF DeX Labs</button>\n      </div>\n    </sc-if>\n\n    <!-- ========== 7. LI\xCAN L\u1EA0C (cu\u1ED9c g\u1ECDi + tin nh\u1EAFn) ========== -->\n    <sc-if value="{{isContacts}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; left: 20px; right: 20px; top: 14px; display: flex; align-items: center; gap: 10px">\n        <button onClick="{{goHome}}" aria-label="V\u1EC1 H\xE0nh Tr\xECnh" class="btn" style="width: 44px; padding: 0"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>\n        <span style="font-size: 24px; font-weight: 700; color: #FBB040">Li\xEAn L\u1EA1c</span>\n        <sc-for list="{{ct.tabs}}" as="t" hint-placeholder-count="2"><button onClick="{{t.pick}}" aria-pressed="{{t.on}}" class="pill" style="background: {{t.bg}}; color: {{t.fg}}">{{t.label}}</button></sc-for>\n        <span style="font-size: 11px; color: #2A1A00; background: #FBB040; border-radius: 4px; padding: 1px 6px; font-weight: 700">S\u1ED0 LI\u1EC6U M\u1EAAU</span>\n        <span style="margin-left: auto; font-size: 12px; color: {{ct.modeC}}">{{ct.modeL}}</span>\n      </div>\n      <sc-if value="{{ct.msgs}}" hint-placeholder-val="{{ false }}">\n        <div style="position: absolute; left: 20px; right: 20px; top: 70px; display: flex; gap: 6px; flex-wrap: wrap">\n          <sc-for list="{{ct.apps}}" as="a" hint-placeholder-count="6"><button onClick="{{a.pick}}" aria-pressed="{{a.on}}" class="pill" style="display: flex; align-items: center; gap: 6px; background: {{a.bg}}; color: {{a.fg}}"><span aria-hidden="true" style="width: 20px; height: 20px; border-radius: 5px; background: {{a.tile}}; color: #FFFFFF; font-size: 10px; display: inline-flex; align-items: center; justify-content: center">{{a.letter}}</span>{{a.label}}</button></sc-for>\n        </div>\n      </sc-if>\n      <div class="scrl" style="position: absolute; left: 20px; right: 20px; top: {{ct.listTop}}px; bottom: 70px; display: flex; flex-direction: column; gap: 8px">\n        <sc-for list="{{ct.rows}}" as="r" hint-placeholder-count="5">\n          <div class="pnl" style="flex-shrink: 0; min-height: 70px; padding: 10px 16px; box-sizing: border-box; display: flex; align-items: center; gap: 14px">\n            <span aria-hidden="true" style="width: 42px; height: 42px; border-radius: 50%; background: {{r.avBg}}; color: #FFFFFF; font-weight: 700; font-size: 15px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{{r.av}}</span>\n            <div style="flex: 1; min-width: 0">\n              <div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 16px; font-weight: 700">{{r.name}}</span><span style="font-size: 11px; color: #2A1A00; background: {{r.tagBg}}; border-radius: 4px; padding: 0 6px">{{r.tag}}</span><span aria-hidden="true" style="width: 18px; height: 18px; border-radius: 4px; background: {{r.tile}}; color: #FFFFFF; font-size: 9px; display: {{r.tileShow}}; align-items: center; justify-content: center">{{r.letter}}</span></div>\n              <div style="font-size: 13px; color: {{r.subC}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</div>\n            </div>\n            <span style="font-size: 12px; color: #8FC3D3; white-space: nowrap">{{r.time}}</span>\n            <sc-if value="{{r.unread}}" hint-placeholder-val="{{ false }}"><span style="min-width: 22px; height: 22px; border-radius: 11px; background: #FBB040; color: #2A1A00; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">{{r.unreadN}}</span></sc-if>\n            <button onClick="{{r.act}}" class="btn {{r.actCls}}" style="height: 40px">{{r.actL}}</button>\n          </div>\n        </sc-for>\n      </div>\n      <div style="position: absolute; left: 20px; right: 20px; bottom: 16px; font-size: 12px; color: #8FC3D3; line-height: 1.5">{{ct.note}}</div>\n    </sc-if>\n\n    <!-- ===== 0.9.15 (#149): b\u0103ng cu\u1ED9c g\u1ECDi t\u1EDBi \u2014 5 ki\u1EC3u (C\xE0i \u0110\u1EB7t \u203A Cu\u1ED9c G\u1ECDi), gi\u1EA5u khi ra kh\u1ECFi xe ===== -->\n    <!-- 0.9.16 (#157/#158): b\u0103ng b\xE1o k\u1EB9t xe / tai n\u1EA1n / thi\xEAn tai + c\xE2u h\u1ECFi \u0111\u1ED5i \u0111\u01B0\u1EDDng -->\n    <sc-if value="{{hzv.bannerOn}}" hint-placeholder-val="{{ false }}">\n      <div class="pnl fadein" role="alert" style="position: absolute; left: {{hzv.left}}px; top: {{hzv.top}}px; transform: translateX(-50%); z-index: 40; width: {{hzv.w}}px; padding: 8px 8px 8px 14px; display: flex; align-items: center; gap: 10px; background: {{hzv.bg}}; box-shadow: 0 10px 26px rgba(0,0,0,0.5)">\n        <span style="font-size: 26px; line-height: 1">{{hzv.ic}}</span>\n        <span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 15px; font-weight: 800; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{hzv.text}}</span><span style="font-size: 12px; color: #FFE7C2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{hzv.sub}}</span></span>\n        <button onClick="{{hzv.x}}" aria-label="\u0110\xF3ng" class="btn" style="width: 36px; height: 36px; padding: 0; flex-shrink: 0">\u2715</button>\n      </div>\n    </sc-if>\n    <sc-if value="{{hzv.offerOn}}" hint-placeholder-val="{{ false }}">\n      <div class="pnl fadein" role="alertdialog" style="position: absolute; left: {{hzv.left}}px; top: {{hzv.offerTop}}px; max-width: {{hzv.w}}px; transform: translateX(-50%); z-index: 41; padding: 10px 10px 10px 16px; display: flex; align-items: center; gap: 10px; background: rgba(8,52,36,0.97); box-shadow: 0 10px 26px rgba(0,0,0,0.5)">\n        <span style="font-size: 15px; font-weight: 800; color: #FFFFFF">{{hzv.offerL}}</span>\n        <button onClick="{{hzv.yes}}" class="btn btn-o" style="height: 44px; padding: 0 18px">\u0110\u1ED5i</button>\n        <button onClick="{{hzv.no}}" class="btn" style="height: 44px; padding: 0 14px">Th\xF4i</button>\n      </div>\n    </sc-if>\n    <!-- 0.9.16 (#150): xem tr\u01B0\u1EDBc khi ch\u1ECDn trong C\xE0i \u0110\u1EB7t -->\n    <sc-if value="{{pvx.peek}}" hint-placeholder-val="{{ false }}">\n      <div class="pnl glb fadein" role="status" style="position: absolute; left: 50%; top: 260px; transform: translateX(-50%); z-index: 60; padding: 8px 18px; font-size: 15px; font-weight: 700; color: #FFD08A; white-space: nowrap; pointer-events: none">\u{1F441} Xem tr\u01B0\u1EDBc \u2014 ch\u1EA1m b\u1EA5t k\u1EF3 ch\u1ED7 n\xE0o \u0111\u1EC3 v\u1EC1 C\xE0i \u0110\u1EB7t</div>\n    </sc-if>\n    <sc-if value="{{pvx.nav}}" hint-placeholder-val="{{ false }}">\n      <div class="fadein" role="status" aria-label="Xem tr\u01B0\u1EDBc b\u0103ng ch\u1EC9 \u0111\u01B0\u1EDDng" style="position: absolute; right: 30px; top: 90px; z-index: 60; width: 470px; padding: 14px; border-radius: 16px; background: rgba(3,17,28,0.96); box-shadow: 0 12px 30px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(95,212,240,0.4); display: flex; flex-direction: column; gap: 10px">\n        <span class="lbl">XEM TR\u01AF\u1EDAC \xB7 {{pvx.navL}}</span>\n        <sc-if value="{{pvx.navBig}}" hint-placeholder-val="{{ false }}"><div style="display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 12px; background: #1E5A34"><span style="font-size: 44px; line-height: 1">\u21B0</span><span style="display: flex; flex-direction: column"><span class="tnum" style="font-size: 30px; font-weight: 800">150 m</span><span style="font-size: 18px; font-weight: 700">Qu\u1EB9o tr\xE1i v\xF4 Nova Ave</span></span></div></sc-if>\n        <sc-if value="{{pvx.navMini}}" hint-placeholder-val="{{ false }}"><div style="align-self: flex-end; display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 22px; background: #1E5A34; font-size: 17px; font-weight: 700"><span style="font-size: 22px">\u21B0</span>350 m \xB7 Nova Ave</div></sc-if>\n        <sc-if value="{{pvx.navHide}}" hint-placeholder-val="{{ false }}"><div style="display: flex; align-items: center; gap: 10px; font-size: 15px; color: #CFE6EE"><span style="font-size: 24px">\u{1F50A}</span>Kh\xF4ng hi\u1EC7n b\u0103ng \u2014 ch\u1EC9 \u0111\u1ECDc gi\u1ECDng "Qu\u1EB9o tr\xE1i v\xF4 Nova Avenue"</div></sc-if>\n      </div>\n    </sc-if>\n    <sc-if value="{{cb.ringA}}" hint-placeholder-val="{{ false }}">\n      <div role="alert" class="fadein" style="position: absolute; left: 20px; right: 20px; top: 8px; z-index: 26; border-radius: 14px; padding: 10px; background: #111A20; box-shadow: 0 12px 30px rgba(0,0,0,0.55)">\n        <div style="text-align: center; margin-bottom: 8px"><span style="font-size: 20px; font-weight: 800">{{cb.name}}</span> <span style="font-size: 13px; color: #A9B0B8">\xB7 {{cb.subS}}</span></div>\n        <div style="display: flex; gap: 10px"><button onClick="{{cb.decline}}" data-call="no" class="btn" style="flex: 1; height: 64px; font-size: 20px; background: #C8343A; color: #FFFFFF; box-shadow: none">\u2715 T\u1EEB Ch\u1ED1i</button><button onClick="{{cb.answer}}" data-call="ok" class="btn" style="flex: 1; height: 64px; font-size: 20px; background: #2F9E5B; color: #FFFFFF; box-shadow: none">\u{1F4DE} Nghe</button></div>\n      </div>\n    </sc-if>\n    <sc-if value="{{cb.ringG}}" hint-placeholder-val="{{ false }}">\n      <div role="alert" class="fadein cbx cbx-{{cb.gk}}">\n        <span class="cbav">{{cb.ini}}</span>\n        <span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span class="cbnm">{{cb.name}}</span><span class="cbsb">{{cb.subS}}</span></span>\n        <button onClick="{{cb.decline}}" data-call="no" aria-label="T\u1EEB ch\u1ED1i" class="cbno">\u2715</button>\n        <button onClick="{{cb.answer}}" data-call="ok" aria-label="Nghe" class="cbok">\u{1F4DE}</button>\n      </div>\n    </sc-if>\n    <sc-if value="{{cb.ringB}}" hint-placeholder-val="{{ false }}">\n      <div role="alert" class="fadein" style="position: absolute; left: 50%; transform: translateX(-50%); top: 10px; width: 600px; z-index: 26; display: flex; align-items: center; gap: 14px; padding: 10px 10px 10px 12px; border-radius: 999px; background: #16191D; box-shadow: 0 12px 30px rgba(0,0,0,0.55)">\n        <span style="width: 54px; height: 54px; border-radius: 27px; background: #4F7CFF; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; flex-shrink: 0">{{cb.ini}}</span>\n        <span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 19px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{cb.name}}</span><span style="font-size: 13px; color: #A9B0B8">{{cb.subS}}</span></span>\n        <button onClick="{{cb.decline}}" data-call="no" aria-label="T\u1EEB ch\u1ED1i" style="width: 60px; height: 60px; border-radius: 30px; border: 0; background: #FF4B4B; color: #FFFFFF; font-size: 24px; cursor: pointer">\u2715</button>\n        <button onClick="{{cb.answer}}" data-call="ok" aria-label="Nghe" style="width: 60px; height: 60px; border-radius: 30px; border: 0; background: #2FBF5B; color: #FFFFFF; font-size: 24px; cursor: pointer">\u{1F4DE}</button>\n      </div>\n    </sc-if>\n    <sc-if value="{{cb.ringC}}" hint-placeholder-val="{{ false }}">\n      <div role="alert" class="fadein" style="position: absolute; left: 20px; top: 10px; width: 640px; z-index: 26; display: flex; align-items: center; gap: 14px; padding: 12px 14px; border-radius: 14px; background: #0D2C40; border-left: 7px solid #FBB040; box-shadow: 0 12px 30px rgba(0,0,0,0.55)">\n        <span style="width: 52px; height: 52px; border-radius: 12px; background: #FBB040; color: #2A1A00; display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0">\u{1F4DE}</span>\n        <span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 12px; color: #48B0C8; font-weight: 800; letter-spacing: 1px">CU\u1ED8C G\u1ECCI \u0110\u1EBEN</span><span style="font-size: 20px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{cb.name}}</span></span>\n        <button onClick="{{cb.decline}}" data-call="no" class="btn btn-r" style="height: 56px; width: 130px; font-size: 18px">T\u1EEB Ch\u1ED1i</button>\n        <button onClick="{{cb.answer}}" data-call="ok" class="btn" style="height: 56px; width: 130px; font-size: 18px; background: #2F9E5B; color: #FFFFFF; box-shadow: none">Nghe</button>\n      </div>\n    </sc-if>\n    <sc-if value="{{cb.ringD}}" hint-placeholder-val="{{ false }}">\n      <div role="alert" class="fadein" style="position: absolute; left: 50%; transform: translateX(-50%); top: 8px; z-index: 26; display: flex; align-items: center; gap: 12px; padding: 6px 7px 6px 18px; border-radius: 999px; background: #000000; box-shadow: 0 10px 26px rgba(0,0,0,0.55)">\n        <span style="color: #2FBF5B; font-size: 18px">\u{1F4DE}</span><span style="font-size: 17px; font-weight: 700; max-width: 260px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{cb.name}}</span>\n        <button onClick="{{cb.decline}}" data-call="no" aria-label="T\u1EEB ch\u1ED1i" style="width: 48px; height: 48px; border-radius: 24px; border: 0; background: #FF4B4B; color: #FFFFFF; font-size: 20px; cursor: pointer">\u2715</button>\n        <button onClick="{{cb.answer}}" data-call="ok" aria-label="Nghe" style="width: 48px; height: 48px; border-radius: 24px; border: 0; background: #2FBF5B; color: #FFFFFF; font-size: 20px; cursor: pointer">\u{1F4DE}</button>\n      </div>\n    </sc-if>\n    <sc-if value="{{cb.ringE}}" hint-placeholder-val="{{ false }}">\n      <div role="alert" class="fadein" style="position: absolute; left: 20px; right: 20px; top: 8px; z-index: 26; border-radius: 12px; overflow: hidden; border: 1px solid #000000; box-shadow: 0 12px 30px rgba(0,0,0,0.55)">\n        <div style="background: #3B3B3B; padding: 10px 14px 6px; text-align: center"><div style="font-size: 21px; font-weight: 700">{{cb.name}}</div><div style="font-size: 13px; color: #CFCFCF">{{cb.subS}}</div></div>\n        <div style="background: #1C1C1C; padding: 10px 12px; display: flex; gap: 12px; align-items: center">\n          <button onClick="{{cb.decline}}" data-call="no" style="height: 54px; width: 160px; border-radius: 10px; border: 2px solid #D9D9D9; background: #C8302C; color: #FFFFFF; font-size: 18px; font-family: inherit; cursor: pointer">T\u1EEB Ch\u1ED1i</button>\n          <div onPointerDown="{{cb.slDown}}" onPointerUp="{{cb.slUp}}" style="flex: 1; height: 54px; border-radius: 10px; background: #0D0D0D; border: 1px solid #555555; display: flex; align-items: center; padding: 4px; gap: 14px; box-sizing: border-box; touch-action: none"><span style="width: 84px; height: 44px; border-radius: 8px; background: #D9D9D9; color: #2A8F2A; display: flex; align-items: center; justify-content: center; font-size: 22px">\u{1F4DE}</span><span style="color: #9A9A9A; font-size: 17px">tr\u01B0\u1EE3t \u0111\u1EC3 nghe</span></div>\n          <button onClick="{{cb.answer}}" data-call="ok" aria-label="Nghe" style="height: 54px; width: 100px; border-radius: 10px; border: 2px solid #D9D9D9; background: #2A8F2A; color: #FFFFFF; font-size: 18px; font-family: inherit; cursor: pointer">Nghe</button>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value="{{cb.talkOn}}" hint-placeholder-val="{{ false }}">\n      <div role="status" class="fadein" style="position: absolute; left: 50%; transform: translateX(-50%); top: 8px; z-index: 26; display: flex; align-items: center; gap: 12px; padding: 6px 8px 6px 18px; border-radius: 999px; background: rgba(10,30,20,0.96); box-shadow: 0 10px 26px rgba(0,0,0,0.5)">\n        <span style="color: #7BD88F; font-size: 16px">\u{1F4DE}</span><span style="font-size: 16px; font-weight: 700; max-width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{cb.name}}</span><span class="tnum" style="font-size: 15px; color: #9FE3B0">{{cb.state}}</span>\n        <button onClick="{{cb.mute}}" aria-pressed="{{cb.muteOn}}" class="btn" style="height: 44px; color: {{cb.muteC}}">{{cb.muteL}}</button>\n        <button onClick="{{cb.spk}}" class="btn" style="height: 44px">{{cb.spkL}}</button>\n        <button onClick="{{cb.hang}}" class="btn btn-r" style="height: 44px; width: 110px">G\xE1c M\xE1y</button>\n      </div>\n    </sc-if>\n    <!-- 0.9.15 (#149): tin nh\u1EAFn m\u1EDBi \u2014 ch\u1EC9 t\xEAn ng\u01B0\u1EDDi g\u1EEDi, kh\xF4ng n\u1ED9i dung; \u{1F50A} \u0110\u1ECDc, \u21A9 Tr\u1EA3 l\u1EDDi nhanh -->\n    <sc-if value="{{nm.on}}" hint-placeholder-val="{{ false }}">\n      <div role="status" onPointerDown="{{nm.touch}}" class="fadein nmb nmb-{{nm.sk}}" style="position: absolute; left: 50%; transform: translateX(-50%); top: 10px; z-index: 25; width: 560px; box-sizing: border-box; padding: 10px 12px; border-radius: 16px; background: rgba(10,22,32,0.97); box-shadow: 0 12px 30px rgba(0,0,0,0.55); display: flex; flex-direction: column; gap: 8px">\n        <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 22px">\u{1F4AC}</span><span style="flex: 1; min-width: 0; font-size: 17px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{nm.title}}</span>\n          <button onClick="{{nm.read}}" class="btn" style="height: 46px; font-size: 15px">\u{1F50A} \u0110\u1ECDc</button><button onClick="{{nm.replyTap}}" aria-expanded="{{nm.repOn}}" class="btn" style="height: 46px; font-size: 15px">\u21A9 Tr\u1EA3 L\u1EDDi</button><button onClick="{{nm.close}}" aria-label="\u0110\xF3ng" class="btn" style="width: 46px; height: 46px; padding: 0">\u2715</button></div>\n        <sc-if value="{{nm.repOn}}" hint-placeholder-val="{{ false }}"><div style="display: flex; gap: 6px; flex-wrap: wrap"><sc-for list="{{nm.quick}}" as="q" hint-placeholder-count="3"><button onClick="{{q.send}}" class="btn" style="height: 44px; font-size: 14px">{{q.t}}</button></sc-for></div></sc-if>\n      </div>\n    </sc-if>\n    <sc-if value="{{toastOn}}" hint-placeholder-val="{{ false }}">\n      <div class="pnl fadein" role="status" style="position: absolute; left: 50%; top: 80px; transform: translateX(-50%); z-index: 26; padding: 10px 18px; font-size: 14px; color: #E8F1F5; white-space: nowrap; background: #06192A">{{toastText}}</div>\n    </sc-if>\n\n\n    <!-- ===== m\xE0n h\xECnh ch\u1EDD ki\u1EC3u Th\u1EDDi Ti\u1EBFt Samsung (\u0111\u1EADu xe l\xE2u kh\xF4ng \u0111\u1EE5ng m\xE0n h\xECnh / ch\u1EA1m \xF4 th\u1EDDi ti\u1EBFt / ch\u1EA1m \u0111\u1ED3ng h\u1ED3) ===== -->\n    <!-- 0.9.11: m\xE0n h\xECnh ch\u1EDD v\u1EBD \u1EDF l\u1EDBp ri\xEAng (idle.js), kh\xF4ng n\u1EB1m trong trang n\xE0y n\u1EEFa -->\n\n    <!-- ===== \u0111i\u1EC7n tho\u1EA1i / c\u1EEDa s\u1ED5 h\u1EB9p (#44): vi\xEAn thu\u1ED1c tr\xEAn, \u0111\u1ED3ng h\u1ED3 k\xEDnh tr\xF2n, th\u1EBB chuy\u1EBFn ho\u1EB7c th\u1EDDi ti\u1EBFt, thanh nh\u1EA1c, 4 n\xFAt ===== -->\n    <sc-if value="{{isCompact}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; overflow: hidden; background: #050E18">\n        <canvas id="phsky" aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; opacity: 0.45; pointer-events: none"></canvas>\n        <div aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(180deg, rgba(3,10,18,0.35), rgba(3,10,18,0.75)); pointer-events: none"></div>\n        <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; padding: 14px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px">\n          <div class="glc" style="padding: 10px 16px; display: flex; align-items: center; gap: 10px; border-radius: 999px">\n            <span class="tnum" style="font-size: 26px; font-weight: 300; line-height: 1">{{clock}}</span>\n            <span style="display: flex; flex-direction: column; line-height: 1.2; min-width: 0"><span style="font-size: 11px; color: #CFE6EE; white-space: nowrap">{{ph.date}}</span><span style="font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{street}}</span></span>\n            <span style="flex: 1"></span>\n            <button onClick="{{wxc.open}}" aria-label="Th\u1EDDi ti\u1EBFt: {{wxc.aria}}" style="border: 0; background: transparent; cursor: pointer; color: #FFFFFF; font-family: inherit; display: flex; align-items: center; gap: 6px; padding: 0"><svg width="30" height="30" viewBox="0 0 48 48" aria-hidden="true"><sc-for list="{{wxc.parts}}" as="pp" hint-placeholder-count="3"><path d="{{pp.d}}" fill="{{pp.fill}}" stroke="{{pp.stroke}}" stroke-width="{{pp.sw}}" stroke-linecap="round"></path></sc-for></svg><span style="font-size: 22px; font-weight: 300">{{wxT}}</span></button>\n          </div>\n          <div style="display: flex; justify-content: center; gap: 10px; font-size: 11px; font-weight: 700"><sc-for list="{{devList}}" as="dv" hint-placeholder-count="2"><span style="color: {{dv.c}}">{{dv.l}}</span></sc-for></div>\n          <div style="position: relative; display: flex; justify-content: center; align-items: center; height: 200px; flex-shrink: 0">\n            <button onClick="{{sb.tap}}" class="glr" aria-label="T\u1ED1c \u0111\u1ED9 {{sb.num}} {{sb.unit}}" style="position: relative; width: 196px; height: 196px; border: 0; padding: 0; cursor: pointer; color: #FFFFFF; font-family: inherit; display: flex; align-items: center; justify-content: center">\n              <svg width="196" height="196" viewBox="0 0 150 150" aria-hidden="true" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0"><circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="7" stroke-dasharray="292 390" transform="rotate(135 75 75)" stroke-linecap="round"></circle><circle cx="75" cy="75" r="62" fill="none" stroke="{{dk.arcC2}}" stroke-width="7" stroke-dasharray="{{dk.arc2}}" transform="rotate(135 75 75)" stroke-linecap="round"></circle></svg>\n              <span style="position: relative; text-align: center"><span class="tnum" style="display: block; font-size: 70px; font-weight: 200; line-height: 1; color: {{dk.numC}}">{{sb.num}}</span><span style="display: block; font-size: 12px; letter-spacing: 3px; opacity: 0.85; margin-top: 4px">{{dk.unit}}</span></span>\n            </button>\n            <sc-if value="{{sb.limShow}}" hint-placeholder-val="{{ true }}"><div aria-label="{{sb.limAria}}" style="position: absolute; right: 6px; bottom: 10px; display: flex; flex-direction: column; align-items: center; gap: 3px"><div style="width: 50px; height: 64px; background: #FFFFFF; border-radius: 6px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.4)"><div style="width: 42px; height: 42px; border-radius: 50%; border: 5px solid #D0202E; box-sizing: border-box; color: #111; font-family: Overpass, sans-serif; font-weight: 800; font-size: 16px; display: flex; align-items: center; justify-content: center">{{sb.lim}}</div></div><span style="font-size: 10px; color: {{sb.limNoteC}}; white-space: nowrap">{{sb.limNote}}</span></div></sc-if>\n          </div>\n          <sc-if value="{{ph.trip}}" hint-placeholder-val="{{ false }}">\n            <div class="glc" style="padding: 12px 16px; display: flex; flex-direction: column; gap: 8px">\n              <div style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px"><span class="lbl">CH\u1EB6NG GH\xC9 K\u1EBE</span><span style="font-size: 18px; font-weight: 700">{{cp.next}}</span><span style="font-size: 13px; color: #FFD08A">{{cp.nextSub}}</span></div>\n              <div style="display: flex; gap: 8px"><div style="flex: 1; text-align: center"><div class="lbl">C\xD2N L\u1EA0I</div><div style="font-size: 17px; font-weight: 700">{{cp.left}}</div></div><div style="flex: 1; text-align: center"><div class="lbl">T\u1EDAI N\u01A0I</div><div style="font-size: 17px; font-weight: 700">{{cp.eta}}</div></div></div>\n              <div style="font-size: 12px; color: #CFE6EE; text-align: center">{{cp.rest}}</div>\n            </div>\n          </sc-if>\n          <sc-if value="{{ph.noTrip}}" hint-placeholder-val="{{ true }}">\n            <div class="glc" style="padding: 12px 10px; display: flex; flex-direction: column; gap: 10px">\n              <div style="display: flex; justify-content: space-between"><sc-for list="{{ph.hours}}" as="hh" hint-placeholder-count="6"><span style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px"><span style="font-size: 11px; color: #CFE6EE; white-space: nowrap">{{hh.t}}</span><svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true"><sc-for list="{{hh.icon}}" as="pp" hint-placeholder-count="2"><path d="{{pp.d}}" fill="{{pp.f}}" stroke="{{pp.s}}" stroke-width="{{pp.w}}" stroke-linecap="round"></path></sc-for></svg><span class="tnum" style="font-size: 14px; font-weight: 700">{{hh.v}}</span><span style="font-size: 10px; color: #9FD8FF; min-height: 12px">{{hh.p}}</span></span></sc-for></div>\n              <button onClick="{{ph.start}}" class="pill" style="height: 44px; background: #FBB040; color: #2A1A00; font-size: 15px">B\u1EAFt \u0110\u1EA7u Chuy\u1EBFn</button>\n            </div>\n          </sc-if>\n          <span style="flex: 1"></span>\n          <div class="glc" style="padding: 8px 10px 8px 8px; display: flex; align-items: center; gap: 8px; border-radius: 999px">\n            <button onClick="{{ph.list}}" aria-label="Danh s\xE1ch b\xE0i v\xE0 \u0111\xE0i" style="width: 44px; height: 44px; border: 0; padding: 0; border-radius: 50%; flex-shrink: 0; cursor: pointer; background: transparent"><svg viewBox="0 0 60 60" width="44" height="44" aria-hidden="true" class="{{jb.discCls}}"><circle cx="30" cy="30" r="29" fill="#1A1A1A"></circle><circle cx="30" cy="30" r="20" fill="none" stroke="#2C2C2C" stroke-width="1"></circle><circle cx="30" cy="30" r="11" fill="#FBB040"></circle><circle cx="30" cy="30" r="3" fill="#2A1A00"></circle></svg></button>\n            <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.25"><span style="font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{songTitle}}</span><span style="font-size: 11px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{songSub}}</span></span>\n            <button onClick="{{prevF}}" aria-label="{{prevLabel}}" class="jbbtn" style="width: 38px; height: 38px"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="3" height="14" rx="1" fill="#FBB040"></rect><path d="M19 5v14L9 12z" fill="#FBB040"></path></svg></button>\n            <button onClick="{{togglePlay}}" aria-label="{{playLabel}}" class="jbbtn" style="width: 48px; height: 48px"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="{{playIcon}}" fill="#FBB040"></path></svg></button>\n            <button onClick="{{nextF}}" aria-label="{{nextLabel}}" class="jbbtn" style="width: 38px; height: 38px"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14l10-7z" fill="#FBB040"></path><rect x="16" y="5" width="3" height="14" rx="1" fill="#FBB040"></rect></svg></button>\n          </div>\n          <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">\n            <sc-for list="{{ph.btns}}" as="bt" hint-placeholder-count="4"><button onClick="{{bt.go}}" aria-label="{{bt.l}}" class="glc" style="height: 62px; border: 0; cursor: pointer; font-family: inherit; color: {{bt.c}}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; border-radius: 22px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{bt.ic}}"></path></svg><span style="font-size: 11px; color: #E8F1F5; white-space: nowrap">{{bt.l}}</span></button></sc-for>\n          </div>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value="{{ph.backOn}}" hint-placeholder-val="{{ false }}">\n      <button onClick="{{ph.back}}" class="pill gl" style="position: absolute; left: 50%; top: 4px; transform: translateX(-50%); z-index: 30; height: 38px; color: #FFD08A; font-size: 14px">\u25C0 M\xE0n H\xECnh G\u1ECDn</button>\n    </sc-if>\n\n    <!-- ===== h\u1ED9p tho\u1EA1i: Tho\xE1t ===== -->\n    <sc-if value="{{exitOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.7); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <sc-if value="{{exitRetro}}" hint-placeholder-val="{{ false }}">\n        <div role="dialog" aria-label="Tho\xE1t Tom\'s Car" class="retroexit fadein" onClick="{{exitStop}}">\n          <div class="rxtrack" data-rxtrack="1"><span class="rxlbl">Tr\u01B0\u1EE3t \u0111\u1EC3 tho\xE1t h\u1EB3n</span><span class="rxknob" data-rxknob="1" onPointerDown="{{exitDrag}}" aria-label="K\xE9o qua ph\u1EA3i \u0111\u1EC3 tho\xE1t h\u1EB3n" role="slider"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"></path><path d="M18.4 6.6a9 9 0 1 1-12.8 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"></path></svg></span></div>\n          <div class="rxnote">Tho\xE1t h\u1EB3n s\u1EBD t\u1EAFt GPS v\xE0 OBD-II. Ch\u1EA1y n\u1EC1n th\xEC v\u1EABn \u0111o chuy\u1EBFn \u0111i v\xE0 nghe tr\u1EE3 l\xFD.</div>\n          <button onClick="{{exitBg}}" class="rxbtn rxg">Ch\u1EA1y N\u1EC1n</button>\n          <button onClick="{{closeExit}}" class="rxbtn">H\u1EE7y</button>\n        </div>\n        </sc-if>\n        <sc-if value="{{exitFlat}}" hint-placeholder-val="{{ true }}">\n        <div role="dialog" aria-label="Tho\xE1t Tom\'s Car" class="pnl fadein" style="width: 520px; padding: 26px; display: flex; flex-direction: column; gap: 14px; background: #06192A">\n          <div style="font-size: 22px; font-weight: 700">Tho\xE1t Tom\'s Car?</div>\n          <div style="font-size: 14px; color: #CFE6EE">Tho\xE1t h\u1EB3n s\u1EBD t\u1EAFt GPS v\xE0 OBD-II. Ch\u1EA1y n\u1EC1n th\xEC v\u1EABn \u0111o chuy\u1EBFn \u0111i v\xE0 nghe tr\u1EE3 l\xFD.</div>\n          <div style="display: flex; gap: 10px">\n            <button onClick="{{exitHard}}" class="btn btn-r" style="flex: 1; height: 56px; font-size: 16px">Tho\xE1t H\u1EB3n</button>\n            <button onClick="{{exitBg}}" class="btn" style="flex: 1; height: 56px; font-size: 16px">Ch\u1EA1y N\u1EC1n</button>\n            <button onClick="{{closeExit}}" class="btn" style="flex: 1; height: 56px; font-size: 16px">H\u1EE7y</button>\n          </div>\n        </div>\n        </sc-if>\n      </div>\n    </sc-if>\n\n    <!-- ===== 0.9.14 (#130): l\u1ECBch th\xE1ng \u2014 b\u1EA5m \u0111\u1ED3ng h\u1ED3 ===== -->\n    <sc-if value="{{cal.open}}" hint-placeholder-val="{{ false }}">\n      <div onClick="{{cal.close}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.28); display: flex; align-items: flex-start; justify-content: center; padding-top: 92px; box-sizing: border-box; z-index: 20">\n        <div role="dialog" aria-label="L\u1ECBch" onClick="{{cal.stop}}" class="pnl fadein" style="width: 860px; height: 500px; box-sizing: border-box; padding: 12px; display: flex; gap: 12px; background: rgba(6,25,42,0.97); box-shadow: 0 18px 50px rgba(0,0,0,0.6)">\n          <div onPointerDown="{{cal.down}}" onPointerUp="{{cal.up}}" style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; touch-action: pan-y">\n            <div style="display: flex; align-items: center; gap: 10px">\n              <sc-if value="{{cal.month}}" hint-placeholder-val="{{ true }}"><button onClick="{{cal.prev}}" aria-label="Th\xE1ng tr\u01B0\u1EDBc" class="btn" style="width: 46px; height: 42px; padding: 0; font-size: 22px">\u2039</button></sc-if>\n              <sc-if value="{{cal.year}}" hint-placeholder-val="{{ false }}"><button onClick="{{cal.prevY}}" aria-label="N\u0103m tr\u01B0\u1EDBc" class="btn" style="width: 46px; height: 42px; padding: 0; font-size: 22px">\u2039</button></sc-if>\n              <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center">\n                <div style="display: flex; align-items: baseline; gap: 10px"><sc-if value="{{cal.month}}" hint-placeholder-val="{{ true }}"><span style="font-size: 20px; font-weight: 800">{{cal.title}}</span></sc-if><button onClick="{{cal.yearTap}}" aria-label="Xem c\u1EA3 n\u0103m" style="border: 0; background: rgba(251,176,64,0.16); color: #FFD08A; border-radius: 10px; padding: 4px 12px; cursor: pointer; font-family: inherit; font-size: 18px; font-weight: 800">{{cal.yearL}} \u25BE</button></div>\n                <sc-if value="{{cal.month}}" hint-placeholder-val="{{ true }}"><span style="font-size: 13px; color: #8FC3D3">{{cal.lunTitle}}</span></sc-if>\n              </div>\n              <button onClick="{{cal.today}}" class="btn" style="height: 42px; font-size: 14px">H\xF4m Nay</button>\n              <sc-if value="{{cal.month}}" hint-placeholder-val="{{ true }}"><button onClick="{{cal.next}}" aria-label="Th\xE1ng sau" class="btn" style="width: 46px; height: 42px; padding: 0; font-size: 22px">\u203A</button></sc-if>\n              <sc-if value="{{cal.year}}" hint-placeholder-val="{{ false }}"><button onClick="{{cal.nextY}}" aria-label="N\u0103m sau" class="btn" style="width: 46px; height: 42px; padding: 0; font-size: 22px">\u203A</button></sc-if>\n            </div>\n            <sc-if value="{{cal.month}}" hint-placeholder-val="{{ true }}">\n              <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px"><sc-for list="{{cal.wk}}" as="w" hint-placeholder-count="7"><span style="text-align: center; font-size: 13px; font-weight: 700; color: #8FC3D3">{{w.l}}</span></sc-for></div>\n              <div style="flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); grid-template-rows: repeat(6, minmax(0, 1fr)); gap: 4px">\n                <sc-for list="{{cal.cells}}" as="c" hint-placeholder-count="42"><button onClick="{{c.pick}}" style="position: relative; min-width: 0; border: 0; border-radius: 10px; cursor: pointer; font-family: inherit; color: #E8F1F5; background: {{c.bg}}; box-shadow: {{c.ring}}; opacity: {{c.op}}; padding: 4px 6px; display: flex; flex-direction: column; align-items: flex-start; overflow: hidden; text-align: left">\n                  <span style="display: flex; width: 100%; align-items: baseline; gap: 4px"><span class="tnum" style="font-size: 17px; font-weight: 800; color: {{c.numC}}">{{c.n}}</span><span style="margin-left: auto; font-size: 10px; color: {{c.lunC}}">{{c.lun}}</span></span>\n                  <sc-if value="{{c.holOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 10px; line-height: 1.2; color: {{c.holC}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{{c.hol}}</span></sc-if>\n                  <sc-if value="{{c.evOn}}" hint-placeholder-val="{{ false }}"><span style="position: absolute; left: 6px; bottom: 5px; display: flex; align-items: center; gap: 3px; font-size: 10px; color: #5FD4F0"><span style="width: 7px; height: 7px; border-radius: 4px; background: #5FD4F0"></span>{{c.evN}}</span></sc-if>\n                </button></sc-for>\n              </div>\n            </sc-if>\n            <sc-if value="{{cal.year}}" hint-placeholder-val="{{ false }}">\n              <div style="flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 8px">\n                <sc-for list="{{cal.months}}" as="m" hint-placeholder-count="12"><button onClick="{{m.pick}}" style="min-width: 0; border: 0; border-radius: 10px; cursor: pointer; font-family: inherit; color: #E8F1F5; background: rgba(255,255,255,0.04); box-shadow: {{m.on}}; padding: 6px; display: flex; flex-direction: column; gap: 3px; overflow: hidden">\n                  <span style="font-size: 14px; font-weight: 800; color: #FFD08A">{{m.name}}</span>\n                  <span style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 1px; width: 100%"><sc-for list="{{m.days}}" as="x" hint-placeholder-count="42"><span class="tnum" style="font-size: 10px; line-height: 14px; text-align: center; border-radius: 7px; color: {{x.c}}; background: {{x.bg}}">{{x.n}}</span></sc-for></span>\n                </button></sc-for>\n              </div>\n            </sc-if>\n            <span style="font-size: 11px; color: #6F94A6; text-align: center">Vu\u1ED1t \u0111\u1EC3 \u0111\u1ED5i th\xE1ng \xB7 s\u1ED1 \u0111\u1ECF = ng\xE0y ngh\u1EC9 \xB7 xanh l\xE1 = l\u1EC5 \xDAc \xB7 h\u1ED3ng = l\u1EC5 Vi\u1EC7t</span>\n          </div>\n          <div style="width: 250px; flex-shrink: 0; display: flex; flex-direction: column; gap: 8px; padding-left: 12px; border-left: 1px solid rgba(255,255,255,0.1)">\n            <div style="display: flex; align-items: flex-start; gap: 8px"><span style="flex: 1; font-size: 16px; font-weight: 800; line-height: 1.25">{{cal.selTitle}}</span><button onClick="{{cal.close}}" aria-label="\u0110\xF3ng l\u1ECBch" class="btn" style="width: 42px; height: 42px; padding: 0; font-size: 18px">\u2715</button></div>\n            <span style="font-size: 14px; color: #FFD08A">{{cal.selLun}}</span>\n            <span style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #CFE6EE"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="rgba(200,210,235,0.18)"></circle><path d="{{cal.selMoon}}" fill="#F3EFDC"></path></svg>{{cal.selMoonL}}</span>\n            <sc-if value="{{cal.selHolOn}}" hint-placeholder-val="{{ false }}"><div style="display: flex; flex-direction: column; gap: 6px"><sc-for list="{{cal.selHol}}" as="h" hint-placeholder-count="1"><div style="display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 10px; background: rgba(255,255,255,0.05)"><span style="font-size: 11px; font-weight: 800; color: #06192A; background: {{h.c}}; border-radius: 4px; padding: 1px 6px">{{h.tag}}</span><span style="flex: 1; font-size: 15px; font-weight: 700">{{h.name}}</span><span style="font-size: 11px; color: #FF8A8A">{{h.off}}</span></div></sc-for></div></sc-if>\n            <span class="lbl">L\u1ECACH H\u1EB8N</span>\n            <div class="scrl" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 6px">\n              <sc-for list="{{cal.selEv}}" as="e" hint-placeholder-count="2"><div style="flex-shrink: 0; display: flex; gap: 10px; padding: 8px 10px; border-radius: 10px; background: rgba(95,212,240,0.1); box-shadow: inset 3px 0 0 #5FD4F0"><span class="tnum" style="font-size: 15px; font-weight: 800; color: #5FD4F0; white-space: nowrap">{{e.time}}</span><span style="display: flex; flex-direction: column; min-width: 0"><span style="font-size: 15px; font-weight: 700">{{e.title}}</span><sc-if value="{{e.locOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 12px; color: #8FC3D3">\u{1F4CD} {{e.loc}}</span></sc-if></span></div></sc-for>\n              <sc-if value="{{cal.noEvOn}}" hint-placeholder-val="{{ false }}"><span style="font-size: 14px; color: #8FC3D3">{{cal.noEv}}</span></sc-if>\n              <sc-if value="{{cal.permOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{cal.perm}}" class="btn btn-o" style="height: 46px">Cho Ph\xE9p \u0110\u1ECDc L\u1ECBch</button></sc-if>\n            </div>\n          </div>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== 0.9.15 (#149): s\u1EEDa c\xE2u tr\u1EA3 l\u1EDDi nhanh ===== -->\n    <sc-if value="{{qr.on}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.6); display: flex; align-items: center; justify-content: center; z-index: 30">\n        <div role="dialog" aria-label="Tr\u1EA3 l\u1EDDi nhanh" class="pnl fadein" style="width: 560px; box-sizing: border-box; padding: 16px; display: flex; flex-direction: column; gap: 10px; background: #06192A">\n          <span style="font-size: 18px; font-weight: 800">C\xE2u Tr\u1EA3 L\u1EDDi Nhanh</span>\n          <sc-for list="{{qr.rows}}" as="q" hint-placeholder-count="4"><input type="text" value="{{q.v}}" onInput="{{q.set}}" placeholder="\u0110\u1EC3 tr\u1ED1ng n\u1EBFu kh\xF4ng c\u1EA7n" aria-label="C\xE2u {{q.n}}" style="height: 46px; border-radius: 10px; border: 1px solid #2B4252; background: #0A1E2C; color: #E8F1F5; padding: 0 12px; font-size: 15px; font-family: inherit"></sc-for>\n          <div style="display: flex; gap: 8px; justify-content: flex-end"><button onClick="{{qr.cancel}}" class="btn" style="height: 46px">Hu\u1EF7</button><button onClick="{{qr.save}}" class="btn btn-o" style="height: 46px">L\u01B0u</button></div>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== 0.9.15 (#136): Thi\u1EBFt B\u1ECB \u0110ang K\u1EBFt N\u1ED1i \u2014 b\u1EA5m "\u0110ang Ch\u1EA1y Tr\xEAn" ===== -->\n    <sc-if value="{{dev.on}}" hint-placeholder-val="{{ false }}">\n      <div onClick="{{dev.close}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.28); z-index: 20">\n        <div role="dialog" aria-label="Thi\u1EBFt b\u1ECB \u0111ang k\u1EBFt n\u1ED1i" onClick="{{dev.stop}}" class="pnl fadein" style="position: absolute; left: 220px; top: 92px; width: 440px; box-sizing: border-box; padding: 14px; display: flex; flex-direction: column; gap: 8px; background: rgba(6,25,42,0.97); box-shadow: 0 18px 50px rgba(0,0,0,0.6)">\n          <div style="display: flex; align-items: center; gap: 8px"><span style="flex: 1; font-size: 18px; font-weight: 800">Thi\u1EBFt B\u1ECB \u0110ang K\u1EBFt N\u1ED1i</span><button onClick="{{dev.close}}" aria-label="\u0110\xF3ng" class="btn" style="width: 42px; height: 42px; padding: 0; font-size: 18px">\u2715</button></div>\n          <sc-for list="{{dev.rows}}" as="r" hint-placeholder-count="3">\n            <button onClick="{{r.tap}}" style="border: 0; cursor: pointer; font-family: inherit; color: #E8F1F5; text-align: left; display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 12px; background: rgba(255,255,255,0.05)">\n              <span style="width: 40px; height: 40px; border-radius: 10px; background: rgba(72,176,200,0.18); display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0">{{r.ic}}</span>\n              <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span><span style="font-size: 12px; color: #8FC3D3">{{r.sub}}</span></span>\n              <sc-if value="{{r.lvOn}}" hint-placeholder-val="{{ false }}"><span style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0"><span class="tnum" style="font-size: 18px; font-weight: 800; color: {{r.c}}">{{r.lv}}</span><span style="width: 56px; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.12); overflow: hidden"><span style="display: block; height: 100%; width: {{r.pct}}%; background: {{r.c}}"></span></span></span></sc-if>\n            </button>\n          </sc-for>\n          <span style="font-size: 11px; color: #6F94A6">B\u1EA5m v\xF4 thi\u1EBFt b\u1ECB Bluetooth \u0111\u1EC3 m\u1EDF ph\u1EA7n Bluetooth c\u1EE7a m\xE1y</span>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== 0.9.14 (#130): d\u1EF1 b\xE1o th\u1EDDi ti\u1EBFt \u2014 b\u1EA5m \xF4 th\u1EDDi ti\u1EBFt ===== -->\n    <sc-if value="{{fc.open}}" hint-placeholder-val="{{ false }}">\n      <div onClick="{{fc.close}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.72); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <div role="dialog" aria-label="D\u1EF1 b\xE1o th\u1EDDi ti\u1EBFt" onClick="{{fc.stop}}" class="pnl fadein" style="width: 1100px; max-height: 640px; box-sizing: border-box; padding: 20px; display: flex; flex-direction: column; gap: 14px; background: #06192A">\n          <div style="display: flex; align-items: center; gap: 16px">\n            <svg width="76" height="76" viewBox="0 0 64 64" aria-hidden="true"><sc-for list="{{fc.parts}}" as="pp" hint-placeholder-count="2"><path d="{{pp.d}}" fill="{{pp.f}}" stroke="{{pp.s}}" stroke-width="{{pp.w}}" stroke-linecap="round"></path></sc-for></svg>\n            <span class="tnum" style="font-size: 56px; font-weight: 300; line-height: 1">{{fc.temp}}</span>\n            <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">\n              <span style="font-size: 22px; font-weight: 800">{{fc.desc}} <span style="font-size: 16px; font-weight: 600; color: #CFE6EE">{{fc.hl}}</span></span>\n              <span style="font-size: 14px; color: #CFE6EE">{{fc.sub}}</span>\n              <span style="font-size: 13px; color: #8FC3D3">{{fc.placeL}}</span>\n            </div>\n            <button onClick="{{fc.close}}" aria-label="\u0110\xF3ng d\u1EF1 b\xE1o" class="btn" style="width: 52px; height: 52px; padding: 0; font-size: 22px">\u2715</button>\n          </div>\n          <sc-if value="{{fc.none}}" hint-placeholder-val="{{ false }}"><span style="font-size: 15px; color: #FFD08A">Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c th\u1EDDi ti\u1EBFt \u2014 c\u1EA7n m\u1EA1ng v\xE0 v\u1ECB tr\xED GPS.</span></sc-if>\n          <sc-if value="{{fc.hoursOn}}" hint-placeholder-val="{{ true }}">\n            <span class="lbl">H\xD4M NAY \xB7 THEO GI\u1EDC</span>\n            <div class="scrl" style="display: flex; gap: 6px; overflow-x: auto; overflow-y: hidden; padding-bottom: 6px">\n              <sc-for list="{{fc.hours}}" as="h" hint-placeholder-count="12"><div style="flex-shrink: 0; width: 66px; border-radius: 12px; background: rgba(255,255,255,0.05); padding: 8px 0; display: flex; flex-direction: column; align-items: center; gap: 4px"><span style="font-size: 12px; color: #8FC3D3; white-space: nowrap">{{h.t}}</span><svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true"><sc-for list="{{h.parts}}" as="pp" hint-placeholder-count="2"><path d="{{pp.d}}" fill="{{pp.f}}" stroke="{{pp.s}}" stroke-width="{{pp.w}}" stroke-linecap="round"></path></sc-for></svg><span class="tnum" style="font-size: 18px; font-weight: 800">{{h.v}}</span><span style="font-size: 11px; color: #7FD0FF; height: 14px">{{h.p}}</span></div></sc-for>\n            </div>\n          </sc-if>\n          <sc-if value="{{fc.daysOn}}" hint-placeholder-val="{{ true }}">\n            <span class="lbl">7 NG\xC0Y T\u1EDAI</span>\n            <div style="display: flex; flex-direction: column; gap: 4px">\n              <sc-for list="{{fc.days}}" as="x" hint-placeholder-count="7"><div style="display: flex; align-items: center; gap: 14px; height: 40px; padding: 0 12px; border-radius: 10px; background: rgba(255,255,255,0.04)"><span style="width: 110px; font-size: 16px; font-weight: 700">{{x.name}}</span><svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><sc-for list="{{x.parts}}" as="pp" hint-placeholder-count="2"><path d="{{pp.d}}" fill="{{pp.f}}" stroke="{{pp.s}}" stroke-width="{{pp.w}}" stroke-linecap="round"></path></sc-for></svg><span style="width: 70px; font-size: 13px; color: #7FD0FF">{{x.p}}</span><span class="tnum" style="width: 40px; text-align: right; font-size: 16px; color: #8FC3D3">{{x.lo}}</span><span style="flex: 1; position: relative; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.08)"><span style="position: absolute; top: 0; bottom: 0; left: {{x.l}}%; width: {{x.w}}%; border-radius: 4px; background: linear-gradient(90deg, #5FD4F0, #FBB040)"></span></span><span class="tnum" style="width: 40px; font-size: 16px; font-weight: 800">{{x.hi}}</span></div></sc-for>\n            </div>\n          </sc-if>\n          <span style="font-size: 11px; color: #6F94A6">D\u1EEF li\u1EC7u th\u1EDDi ti\u1EBFt: Open-Meteo.com</span>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== h\u1ED9p tho\u1EA1i: T\u1EA1o Workspace (ch\u1ECDn m\u1ECDi app trong m\xE1y + widget) ===== -->\n    <sc-if value="{{createOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.7); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <div role="dialog" aria-label="T\u1EA1o Workspace" class="pnl fadein" style="width: 1040px; height: 620px; padding: 20px 22px; box-sizing: border-box; display: flex; gap: 20px; background: #06192A">\n          <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px">\n            <div style="display: flex; align-items: center; gap: 12px"><span style="font-size: 22px; font-weight: 700">{{wsTitle}}</span><span style="font-size: 12px; color: #8FC3D3">Ch\u1ECDn t\u1ED1i \u0111a 3 \xF4 \u2014 app ho\u1EB7c widget</span></div>\n            <label style="display: flex"><span style="position: absolute; left: -9999px">T\xECm app</span><input type="text" value="{{ws.q}}" onChange="{{ws.setQ}}" placeholder="T\xECm app trong m\xE1y (vd: spo)" style="flex: 1; height: 42px; padding: 0 12px; border: 0; border-radius: 8px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label>\n            <div style="display: flex; gap: 6px; flex-wrap: wrap">\n              <sc-for list="{{ws.groups}}" as="g" hint-placeholder-count="8"><button onClick="{{g.pick}}" aria-pressed="{{g.on}}" class="pill" style="height: 30px; font-size: 12px; background: {{g.bg}}; color: {{g.fg}}">{{g.label}}</button></sc-for>\n            </div>\n            <div class="scrl" style="flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; align-content: start; padding-right: 4px">\n              <sc-for list="{{ws.apps}}" as="a" hint-placeholder-count="12">\n                <button onClick="{{a.pick}}" aria-pressed="{{a.on}}" style="position: relative; border: 0; cursor: pointer; font-family: inherit; height: 96px; border-radius: 10px; background: {{a.bg}}; box-shadow: {{a.ring}}; color: #E8F1F5; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 4px">\n                  <span aria-hidden="true" style="width: 44px; height: 44px; border-radius: {{a.radius}}; background: {{a.tile}}; background-size: cover; color: #FFFFFF; font-weight: 700; font-size: 16px; display: flex; align-items: center; justify-content: center">{{a.letter}}</span>\n                  <span style="font-size: 12px; line-height: 1.15; text-align: center">{{a.name}}</span>\n                  <sc-if value="{{a.sel}}" hint-placeholder-val="{{ false }}"><span style="position: absolute; right: 6px; top: 6px; width: 24px; height: 24px; border-radius: 50%; background: #FBB040; color: #2A1A00; font-weight: 700; font-size: 13px; display: flex; align-items: center; justify-content: center">{{a.n}}</span></sc-if>\n                </button>\n              </sc-for>\n            </div>\n            <div data-demo="1" style="font-size: 11px; color: #8FC3D3">\xD4 vu\xF4ng ch\u1EEF c\xE1i ch\u1EC9 l\xE0 h\xECnh m\u1EABu \u2014 app th\u1EADt hi\u1EC7n \u0111\xFAng icon c\u1EE7a t\u1EEBng app l\u1EA5y t\u1EEB m\xE1y.</div>\n          </div>\n          <div style="width: 300px; flex-shrink: 0; display: flex; flex-direction: column; gap: 12px">\n            <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #8FC3D3">T\xEAn Workspace<input type="text" value="{{wsName}}" onChange="{{setWsName}}" placeholder="vd: \u0110i Adelaide" style="height: 42px; padding: 0 12px; border: 0; border-radius: 8px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label>\n            <div class="lbl">C\xC1CH CHIA M\xC0N H\xCCNH</div>\n            <div aria-label="C\xE1ch chia \u2014 k\xE9o thanh gi\u1EEFa \u0111\u1EC3 ch\u1EC9nh" onPointerMove="{{ws.move}}" onPointerUp="{{ws.up}}" style="height: 150px; display: flex; padding: 4px; border-radius: 8px; background: #0A1B28; box-shadow: inset 0 0 0 1px rgba(95,212,240,0.4); touch-action: none">\n              <sc-for list="{{ws.thumb}}" as="b" hint-placeholder-count="2"><sc-if value="{{b.div}}" hint-placeholder-val="{{ false }}"><span role="separator" aria-orientation="vertical" aria-label="K\xE9o \u0111\u1EC3 ch\u1EC9nh \u0111\u1ED9 r\u1ED9ng" onPointerDown="{{b.drag}}" style="width: 16px; flex-shrink: 0; cursor: col-resize; touch-action: none; display: flex; align-items: center; justify-content: center"><span style="width: 6px; height: 46px; border-radius: 3px; background: #FBB040"></span></span></sc-if><div style="flex: {{b.flex}}; min-width: 0; border-radius: 5px; background: {{b.bg}}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 4px; text-align: center"><span style="width: 22px; height: 22px; border-radius: 50%; background: #FBB040; color: #2A1A00; font-weight: 700; font-size: 12px; display: flex; align-items: center; justify-content: center">{{b.n}}</span><span style="font-size: 12px">{{b.name}}</span><span class="tnum" style="font-size: 13px; font-weight: 700; color: #FFD08A">{{b.pctL}}</span></div></sc-for>\n            </div>\n            <sc-if value="{{ws.hasPresets}}" hint-placeholder-val="{{ true }}"><div style="display: flex; gap: 6px; flex-wrap: wrap"><sc-for list="{{ws.presets}}" as="o" hint-placeholder-count="3"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" class="pill" style="height: 30px; font-size: 12px; background: {{o.bg}}; color: {{o.fg}}">{{o.label}}</button></sc-for></div></sc-if>\n            <div style="font-size: 12px; color: {{ws.hintC}}">{{ws.hint}}</div>\n            <button onClick="{{toggleRtCheck}}" role="checkbox" aria-checked="{{rtCheck}}" style="border: 0; cursor: pointer; font-family: inherit; display: flex; align-items: center; gap: 10px; background: transparent; color: #E8F1F5; font-size: 14px; padding: 0; text-align: left">\n              <span style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 6px; box-shadow: inset 0 0 0 2px #FBB040; display: flex; align-items: center; justify-content: center; color: #2A1A00; background: {{rtCheckBg}}; font-weight: 700">{{rtCheckMark}}</span>\n              M\u1EDF Road Trip (chia b\u1EA3n \u0111\u1ED3 + Road Trip)\n            </button>\n            <span style="flex: 1"></span>\n            <div style="display: flex; gap: 10px; justify-content: flex-end">\n              <button onClick="{{closeCreate}}" class="btn">H\u1EE7y</button>\n              <button onClick="{{saveWs}}" class="btn btn-o">L\u01B0u Workspace</button>\n            </div>\n          </div>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== Road Trip: th\xEAm ch\u1EB7ng / th\xEAm t\u1EEB danh s\xE1ch / x\xE1c nh\u1EADn xo\xE1 ===== -->\n    <sc-if value="{{addOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.7); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <div role="dialog" aria-label="Th\xEAm ch\u1EB7ng" class="pnl fadein" style="width: 560px; padding: 24px; display: flex; flex-direction: column; gap: 12px; background: #06192A">\n          <div style="font-size: 22px; font-weight: 700">Th\xEAm Ch\u1EB7ng</div>\n          <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #8FC3D3">G\xF5 t\xEAn ho\u1EB7c \u0111\u1ECBa ch\u1EC9<input type="text" value="{{addQ}}" onInput="{{setAddQ}}" placeholder="vd: Bordertown Bakery" style="height: 44px; padding: 0 12px; border: 0; border-radius: 8px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label>\n          <label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #8FC3D3">Ho\u1EB7c d\xE1n link Google Maps<input type="text" value="{{addLink}}" onChange="{{setAddLink}}" placeholder="https://maps.app.goo.gl/\u2026" style="height: 44px; padding: 0 12px; border: 0; border-radius: 8px; font-family: inherit; font-size: 15px; background: #0D2C40; color: #E8F1F5"></label>\n          <sc-if value="{{addResOn}}" hint-placeholder-val="{{ false }}">\n            <div class="scrl" style="max-height: 230px; display: flex; flex-direction: column; gap: 4px; margin-top: -4px">\n              <sc-for list="{{addRes}}" as="r" hint-placeholder-count="3"><button onClick="{{r.pick}}" style="flex-shrink: 0; border: 0; background: rgba(255,255,255,0.06); border-radius: 10px; cursor: pointer; font-family: inherit; color: #E8F1F5; display: flex; align-items: center; gap: 10px; padding: 8px 10px; text-align: left"><span style="width: 34px; height: 34px; border-radius: 8px; background: {{r.icBg}}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden"><img src="{{r.img}}" alt="" style="width: 30px; height: 30px; object-fit: contain"></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 15px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.name}}</span><span style="font-size: 12px; color: #8FC3D3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{r.sub}}</span></span><span style="font-size: 13px; color: #FFD08A; white-space: nowrap">{{r.km}}</span></button></sc-for>\n            </div>\n          </sc-if>\n          <button onClick="{{addHere}}" class="btn" style="height: 50px">L\u01B0u Ch\u1ED7 \u0110ang \u0110\u1EE9ng</button>\n          <div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 12px; color: #FFD08A; flex: 1">{{addMsg}}</span><sc-if value="{{addRetryOn}}" hint-placeholder-val="{{ false }}"><button onClick="{{addFind}}" class="btn" style="height: 36px; font-size: 13px">\u21BB Th\u1EED L\u1EA1i</button></sc-if></div>\n          <div style="display: flex; gap: 10px; justify-content: flex-end"><button onClick="{{closeDlg}}" class="btn">H\u1EE7y</button><button onClick="{{addFind}}" class="btn btn-o">Th\xEAm</button></div>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value="{{pickOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.7); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <div role="dialog" aria-label="Th\xEAm t\u1EEB danh s\xE1ch" class="pnl fadein" style="width: 600px; height: 540px; padding: 22px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: #06192A">\n          <div style="font-size: 22px; font-weight: 700">Th\xEAm T\u1EEB Danh S\xE1ch</div>\n          <div style="font-size: 13px; color: #8FC3D3">B\u1EA5m l\xE0 app t\u1EF1 ch\xE8n v\xE0o \u0111\xFAng ch\u1ED7 tr\xEAn \u0111\u01B0\u1EDDng ({{legName}})</div>\n          <div class="scrl" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 6px">\n            <sc-for list="{{saved}}" as="p" hint-placeholder-count="8">\n              <button onClick="{{p.add}}" disabled="{{p.has}}" style="flex-shrink: 0; border: 0; cursor: pointer; font-family: inherit; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 8px; background: #0D2C40; color: #E8F1F5; text-align: left; opacity: {{p.op}}">\n                <span style="width: 30px; height: 30px; border-radius: 4px; background: {{p.sign}}; border: 2px solid #FFFFFF; box-sizing: border-box; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="16" height="16" viewBox="0 0 24 24" fill="{{p.icF}}" stroke="{{p.icS}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{p.icon}}"></path></svg></span>\n                <span style="flex: 1; min-width: 0"><span style="display: block; font-size: 14px; font-weight: 700">{{p.name}}</span><span style="display: block; font-size: 11px; color: #8FC3D3">{{p.town}} \xB7 km {{p.km}}</span></span>\n                <span style="font-size: 13px; font-weight: 700; color: {{p.stC}}">{{p.st}}</span>\n              </button>\n            </sc-for>\n          </div>\n          <div style="display: flex; justify-content: flex-end"><button onClick="{{closeDlg}}" class="btn btn-o">Xong</button></div>\n        </div>\n      </div>\n    </sc-if>\n    <sc-if value="{{delOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.7); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <div role="dialog" aria-label="Xo\xE1 ch\u1EB7ng" class="pnl fadein" style="width: 480px; padding: 24px; display: flex; flex-direction: column; gap: 14px; background: #06192A">\n          <div style="font-size: 20px; font-weight: 700">Xo\xE1 "{{delName}}"?</div>\n          <div style="font-size: 14px; color: #CFE6EE">Mu\u1ED1n ch\u1EC9 b\u1ECF qua chuy\u1EBFn n\xE0y th\xEC b\u1EA5m \u2298 thay v\xEC xo\xE1.</div>\n          <div style="display: flex; gap: 10px; justify-content: flex-end"><button onClick="{{closeDlg}}" class="btn">H\u1EE7y</button><button onClick="{{confirmDel}}" class="btn btn-r">Xo\xE1 H\u1EB3n</button></div>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== th\u1EBB chi ti\u1EBFt ch\u1EB7ng (h\xECnh \u0111\u1EA1i di\u1EC7n) ===== -->\n    <sc-if value="{{stopOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.7); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <div role="dialog" aria-label="{{sd.name}}" class="pnl fadein" style="width: 600px; padding: 0 0 20px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; background: #06192A">\n          <sc-if value="{{sd.hasPhoto}}" hint-placeholder-val="{{ false }}"><img src="{{sd.photo}}" alt="{{sd.name}}" style="display: block; width: 100%; height: 230px; object-fit: cover"></sc-if>\n          <sc-if value="{{sd.noPhoto}}" hint-placeholder-val="{{ true }}">\n          <div class="ph" style="height: 230px; flex-direction: column; gap: 8px; text-align: center; padding: 0 30px">\n            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z"></path></svg>\n            <span style="font-size: 13px">{{sd.photoNote}}</span>\n          </div>\n          </sc-if>\n          <div style="padding: 0 22px; display: flex; flex-direction: column; gap: 6px">\n            <div style="display: flex; align-items: center; gap: 10px"><span style="width: 30px; height: 30px; border-radius: 4px; background: {{sd.sign}}; border: 2px solid #FFFFFF; box-sizing: border-box; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="{{sd.icF}}" stroke="{{sd.icS}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{sd.icon}}"></path></svg></span><span style="font-size: 22px; font-weight: 700">{{sd.name}}</span></div>\n            <div style="font-size: 14px; color: #CFE6EE">{{sd.town}} \xB7 {{sd.info}}</div>\n          </div>\n          <div style="padding: 0 22px; display: flex; gap: 8px; flex-wrap: wrap">\n            <label class="btn" style="position: relative">Ch\u1EE5p H\xECnh Ch\u1ED7 N\xE0y<input type="file" accept="image/*" capture="environment" onChange="{{sd.onPhoto}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; opacity: 0; cursor: pointer"></label>\n            <label class="btn" style="position: relative">Ch\u1ECDn T\u1EEB Th\u01B0 Vi\u1EC7n<input type="file" accept="image/*" onChange="{{sd.onPhoto}}" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; opacity: 0; cursor: pointer"></label>\n            <button onClick="{{sd.nav}}" class="btn btn-o">Ch\u1EC9 \u0110\u01B0\u1EDDng</button>\n            <button onClick="{{closeDlg}}" class="btn" style="margin-left: auto">\u0110\xF3ng</button>\n          </div>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== tr\u1EA3 l\u1EDDi nhanh tin nh\u1EAFn ===== -->\n    <sc-if value="{{replyOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.7); display: flex; align-items: center; justify-content: center; z-index: 20">\n        <div role="dialog" aria-label="Tr\u1EA3 l\u1EDDi nhanh" class="pnl fadein" style="width: 560px; padding: 22px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: #06192A">\n          <div style="font-size: 20px; font-weight: 700">Tr\u1EA3 l\u1EDDi {{rp.name}} qua {{rp.app}}</div>\n          <sc-for list="{{rp.tpls}}" as="t" hint-placeholder-count="4"><button onClick="{{t.send}}" class="btn" style="height: 50px; justify-content: flex-start; font-size: 15px; font-weight: 600">{{t.text}}</button></sc-for>\n          <button class="btn" style="height: 50px; color: #5FD4F0">N\xF3i \u0111\u1EC3 tr\u1EA3 l\u1EDDi\u2026</button>\n          <div style="display: flex; justify-content: flex-end"><button onClick="{{closeDlg}}" class="btn">H\u1EE7y</button></div>\n        </div>\n      </div>\n    </sc-if>\n\n\n    <!-- ===== M\xE0n h\xECnh ch\xE0o (m\u1ED9t m\xE0n h\xECnh duy nh\u1EA5t, t\u1EF1 v\xE0o M\xE0n H\xECnh Ch\xEDnh, ch\u1EA1m \u0111\u1EC3 v\xE0o s\u1EDBm) ===== -->\n    <sc-if value="{{bootSplash}}" hint-placeholder-val="{{ false }}">\n      <button onClick="{{skipBoot}}" aria-label="V\xE0o H\xE0nh Tr\xECnh" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; z-index: 30; border: 0; padding: 0; cursor: pointer; color: inherit; font-family: inherit; background: radial-gradient(ellipse at 50% 45%,#0B2A3E,#020A12 70%); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px">\n        <div style="font-size: 72px; font-weight: 700; line-height: 1; font-family: Bahnschrift, \'Barlow Semi Condensed\', sans-serif; text-shadow: 0 0 20px rgba(95,212,240,0.7)"><span style="color: #48B0C8">TOM\'S</span> <span style="color: #FBB040">CAR</span></div>\n        <div style="font-size: 16px; color: #CFE6EE">Focus On One Thing And Do It Well</div>\n        <div style="width: 320px; height: 4px; background: rgba(95,212,240,0.2); border-radius: 2px; overflow: hidden"><div class="bootbar" style="height: 100%; background: #FBB040; animation-duration: {{bootDur}}s"></div></div>\n        <div style="font-size: 13px; color: #8FC3D3">{{verL}} \xB7 Tom\'s Technology Solutions</div>\n      </button>\n    </sc-if>\n    <sc-if value="{{bootAbout}}" hint-placeholder-val="{{ false }}">\n      <div class="fadein" style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; z-index: 30; background: #03111C; display: flex; align-items: center; justify-content: center">\n        <div class="pnl" style="width: 640px; padding: 30px; display: flex; flex-direction: column; gap: 12px; background: #06192A">\n          <div style="font-size: 30px; font-weight: 700; color: #FBB040">Tom\'s Car <span style="font-size: 16px; color: #CFE6EE">{{verL}}</span></div>\n          <div style="font-size: 14px; color: #CFE6EE; line-height: 1.6">M\xE0n h\xECnh xe cho Samsung DeX, \u0111i\u1EC7n tho\u1EA1i v\xE0 m\xE1y t\xEDnh b\u1EA3ng \xB7 Tom\'s Technology Solutions \xB7 Focus On One Thing And Do It Well</div>\n          <div style="display: flex; justify-content: flex-end"><button onClick="{{skipBoot}}" class="btn btn-o">\u0110\xF3ng</button></div>\n        </div>\n      </div>\n    </sc-if>\n\n    <!-- ===== Danh s\xE1ch 19 m\u1EE5c ===== -->\n    <sc-if value="{{listOpen}}" hint-placeholder-val="{{ false }}">\n      <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(1,6,10,0.75); display: flex; align-items: center; justify-content: center; z-index: 40">\n        <div role="dialog" aria-label="Danh s\xE1ch 32 m\u1EE5c" class="pnl fadein" style="width: 900px; height: 620px; padding: 22px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; background: #06192A">\n          <div style="display: flex; align-items: center"><span style="flex: 1; font-size: 22px; font-weight: 700">32 M\u1EE5c S\u1EEDa Sau Khi Th\u1EED 0.9.0</span><button onClick="{{closeList}}" class="btn">\u0110\xF3ng</button></div>\n          <div class="scrl" style="flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; align-content: start">\n            <sc-for list="{{items}}" as="it" hint-placeholder-count="32">\n              <button onClick="{{it.go}}" style="border: 0; cursor: pointer; font-family: inherit; text-align: left; display: flex; gap: 10px; align-items: flex-start; padding: 8px 10px; border-radius: 8px; background: #0D2C40; color: #E8F1F5">\n                <span style="width: 26px; height: 26px; border-radius: 50%; background: #FBB040; color: #2A1A00; font-weight: 700; font-size: 13px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{{it.n}}</span>\n                <span style="flex: 1; min-width: 0"><span style="display: block; font-size: 13px; font-weight: 700">{{it.t}}</span><span style="display: block; font-size: 11px; color: #8FC3D3">Xem \u1EDF: {{it.where}}</span></span>\n              </button>\n            </sc-for>\n          </div>\n        </div>\n      </div>\n    </sc-if>\n  </div>\n</div>\n';
window.__APP_PROPS = { "$preview": null };
