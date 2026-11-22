(function() {
  const DAY = 864e5;
  const mk = (y, m, d) => new Date(y, m - 1, d, 12);
  const add = (dt, n) => new Date(dt.getTime() + n * DAY);
  const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const diff = (a, b) => Math.round((mk(a.getFullYear(), a.getMonth() + 1, a.getDate()) - mk(b.getFullYear(), b.getMonth() + 1, b.getDate())) / DAY);
  const easter = (y) => {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return mk(y, Math.floor((h + l - 7 * m + 114) / 31), (h + l - 7 * m + 114) % 31 + 1);
  };
  const sundayOnOrAfter = (dt) => add(dt, (7 - dt.getDay()) % 7);
  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII", "XXXIII", "XXXIV"];
  const ORD = (n) => n + (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th");
  const DOWV = ["Ch\xFAa Nh\u1EADt", "Th\u1EE9 Hai", "Th\u1EE9 Ba", "Th\u1EE9 T\u01B0", "Th\u1EE9 N\u0103m", "Th\u1EE9 S\xE1u", "Th\u1EE9 B\u1EA3y"];
  const DOWE = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const COL = { w: ["Tr\u1EAFng", "White", "#FFFFFF"], v: ["T\xEDm", "Violet", "#8E5BC9"], g: ["Xanh l\xE1", "Green", "#2FA84F"], r: ["\u0110\u1ECF", "Red", "#D6202A"], p: ["H\u1ED3ng", "Rose", "#F28DB2"] };
  const FIXED = [
    [1, 1, 1, "w", "\u0110\u1EE9c Maria M\u1EB9 Thi\xEAn Ch\xFAa", "Mary, Mother of God"],
    [1, 25, 2, "w", "Th\xE1nh Phaol\xF4 T\xF4ng \u0110\u1ED3 Tr\u1EDF L\u1EA1i", "Conversion of St Paul"],
    [2, 2, 2, "w", "D\xE2ng Ch\xFAa Gi\xEAsu Trong \u0110\u1EC1n Th\xE1nh", "Presentation of the Lord", "lord"],
    [2, 22, 2, "w", "L\u1EADp T\xF4ng T\xF2a Th\xE1nh Ph\xEAr\xF4", "Chair of St Peter"],
    [3, 19, 1, "w", "Th\xE1nh Giuse, B\u1EA1n Tr\u0103m N\u0103m \u0110\u1EE9c Maria", "St Joseph, Spouse of Mary"],
    [3, 25, 1, "w", "Truy\u1EC1n Tin", "Annunciation of the Lord"],
    [5, 24, 1, "w", "\u0110\u1EE9c M\u1EB9 Ph\xF9 H\u1ED9 C\xE1c Gi\xE1o H\u1EEFu (B\u1ED5n M\u1EA1ng N\u01B0\u1EDBc \xDAc)", "Our Lady Help of Christians (Patron of Australia)"],
    [6, 24, 1, "w", "Sinh Nh\u1EADt Th\xE1nh Gioan T\u1EA9y Gi\u1EA3", "Birth of St John the Baptist"],
    [6, 29, 1, "r", "Th\xE1nh Ph\xEAr\xF4 v\xE0 Th\xE1nh Phaol\xF4 T\xF4ng \u0110\u1ED3", "Sts Peter and Paul, Apostles"],
    [8, 6, 2, "w", "Ch\xFAa Hi\u1EC3n Dung", "Transfiguration of the Lord", "lord"],
    [8, 8, 2, "w", "Th\xE1nh Mary MacKillop", "St Mary MacKillop"],
    [8, 15, 1, "w", "\u0110\u1EE9c M\u1EB9 L\xEAn Tr\u1EDDi", "Assumption of Mary", "oblig"],
    [8, 22, 3, "w", "\u0110\u1EE9c Maria N\u1EEF V\u01B0\u01A1ng", "Queenship of Mary"],
    [9, 8, 2, "w", "Sinh Nh\u1EADt \u0110\u1EE9c Maria", "Birth of Mary"],
    [9, 14, 2, "r", "Suy T\xF4n Th\xE1nh Gi\xE1", "Exaltation of the Holy Cross", "lord"],
    [10, 7, 3, "w", "\u0110\u1EE9c M\u1EB9 M\xE2n C\xF4i", "Our Lady of the Rosary"],
    [11, 1, 1, "w", "C\xE1c Th\xE1nh Nam N\u1EEF", "All Saints"],
    [11, 2, 1, "v", "C\u1EA7u Cho C\xE1c T\xEDn H\u1EEFu \u0110\xE3 Qua \u0110\u1EDDi", "All Souls"],
    [11, 21, 3, "w", "\u0110\u1EE9c M\u1EB9 D\xE2ng M\xECnh Trong \u0110\u1EC1n Th\u1EDD", "Presentation of Mary"],
    [11, 24, 1, "r", "C\xE1c Th\xE1nh T\u1EED \u0110\u1EA1o Vi\u1EC7t Nam", "Vietnamese Martyrs"],
    [12, 8, 1, "w", "\u0110\u1EE9c M\u1EB9 V\xF4 Nhi\u1EC5m Nguy\xEAn T\u1ED9i", "Immaculate Conception"],
    [12, 25, 1, "w", "L\u1EC5 Gi\xE1ng Sinh", "Christmas", "oblig"],
    [12, 26, 2, "r", "Th\xE1nh St\xEAphan\xF4 T\u1EED \u0110\u1EA1o Ti\xEAn Kh\u1EDFi", "St Stephen, First Martyr"],
    [12, 27, 2, "w", "Th\xE1nh Gioan T\xF4ng \u0110\u1ED3", "St John, Apostle"],
    [12, 28, 2, "r", "C\xE1c Th\xE1nh Anh H\xE0i", "Holy Innocents"]
  ];
  const cache = {};
  const yearInfo = (y) => {
    if (cache[y]) return cache[y];
    const E = easter(y), xmas = mk(y, 12, 25);
    const advent1 = add(xmas, -(xmas.getDay() || 7) - 21);
    const epi = sundayOnOrAfter(mk(y, 1, 2));
    const bapt = epi.getDate() >= 7 ? add(epi, 1) : add(epi, 7);
    const pxmas = mk(y - 1, 12, 25);
    const holyFam = pxmas.getDay() === 0 ? mk(y - 1, 12, 30) : sundayOnOrAfter(mk(y - 1, 12, 26));
    const holyFamThis = xmas.getDay() === 0 ? mk(y, 12, 30) : sundayOnOrAfter(mk(y, 12, 26));
    return cache[y] = {
      E,
      ash: add(E, -46),
      palm: add(E, -7),
      pent: add(E, 49),
      asc: add(E, 42),
      trin: add(E, 56),
      corp: add(E, 63),
      heart: add(E, 68),
      advent1,
      king: add(advent1, -7),
      epi,
      bapt,
      holyFam,
      holyFamThis
    };
  };
  const mov = (dt, Y, lang) => {
    const L = lang === "en";
    const t = [
      [Y.E, "Ch\xFAa Nh\u1EADt Ph\u1EE5c Sinh", "Easter Sunday", "w"],
      [add(Y.E, 7), "Ch\xFAa Nh\u1EADt II Ph\u1EE5c Sinh (L\xF2ng Ch\xFAa Th\u01B0\u01A1ng X\xF3t)", "2nd Sunday of Easter (Divine Mercy)", "w"],
      [Y.palm, "Ch\xFAa Nh\u1EADt L\u1EC5 L\xE1", "Palm Sunday", "r"],
      [add(Y.E, -3), "Th\u1EE9 N\u0103m Tu\u1EA7n Th\xE1nh", "Holy Thursday", "w"],
      [add(Y.E, -2), "Th\u1EE9 S\xE1u Tu\u1EA7n Th\xE1nh", "Good Friday", "r"],
      [add(Y.E, -1), "Th\u1EE9 B\u1EA3y Tu\u1EA7n Th\xE1nh", "Holy Saturday", "w"],
      [Y.ash, "Th\u1EE9 T\u01B0 L\u1EC5 Tro", "Ash Wednesday", "v"],
      [Y.asc, "Ch\xFAa Th\u0103ng Thi\xEAn", "Ascension of the Lord", "w"],
      [Y.pent, "Ch\xFAa Th\xE1nh Th\u1EA7n Hi\u1EC7n Xu\u1ED1ng", "Pentecost Sunday", "r"],
      [Y.trin, "Ch\xFAa Ba Ng\xF4i", "The Most Holy Trinity", "w"],
      [Y.corp, "M\xECnh M\xE1u Th\xE1nh Ch\xFAa", "Body and Blood of Christ", "w"],
      [Y.heart, "Th\xE1nh T\xE2m Ch\xFAa Gi\xEAsu", "Sacred Heart of Jesus", "w"],
      [Y.king, "Ch\xFAa Gi\xEAsu Kit\xF4 Vua V\u0169 Tr\u1EE5", "Christ the King", "w"],
      [Y.epi, "Ch\xFAa Hi\u1EC3n Linh", "Epiphany of the Lord", "w"],
      [Y.bapt, "Ch\xFAa Gi\xEAsu Ch\u1ECBu Ph\xE9p R\u1EEDa", "Baptism of the Lord", "w"],
      [Y.holyFamThis, "Th\xE1nh Gia Th\u1EA5t", "The Holy Family", "w"],
      [Y.holyFam, "Th\xE1nh Gia Th\u1EA5t", "The Holy Family", "w"]
    ];
    for (const [d, vi, en, c] of t) if (same(d, dt)) return { name: L ? en : vi, color: c, rank: 0 };
    return null;
  };
  const day = (date, lang) => {
    const dt = mk(date.getFullYear(), date.getMonth() + 1, date.getDate()), y = dt.getFullYear(), Y = yearInfo(y), L = lang === "en", dow = dt.getDay();
    let season, week = 0, color = "g";
    if (dt >= Y.advent1 && dt < mk(y, 12, 25)) {
      season = "adv";
      week = Math.floor(diff(dt, Y.advent1) / 7) + 1;
      color = "v";
      if (week === 3 && dow === 0) color = "p";
    } else if (dt >= mk(y, 12, 25) || dt <= Y.bapt) {
      season = "xmas";
      color = "w";
    } else if (dt >= Y.ash && dt < Y.E) {
      season = "lent";
      color = "v";
      week = dt < add(Y.ash, 4) ? 0 : Math.floor(diff(dt, add(Y.ash, 4)) / 7) + 1;
      if (week === 4 && dow === 0) color = "p";
      if (dt >= Y.palm) season = "holy";
    } else if (dt >= Y.E && dt <= Y.pent) {
      season = "east";
      color = "w";
      week = Math.floor(diff(dt, Y.E) / 7) + 1;
    } else if (dt > Y.bapt && dt < Y.ash) {
      season = "ot";
      week = Math.floor(diff(dt, add(Y.bapt, -Y.bapt.getDay())) / 7) + 1;
      if (Y.bapt.getDay() === 1) week = Math.floor(diff(dt, add(Y.bapt, -1)) / 7) + 1;
    } else {
      season = "ot";
      const kingSun = Y.king;
      week = 34 - Math.floor(diff(add(kingSun, 6), dt) / 7);
    }
    const seasonName = { adv: L ? "Advent" : "M\xF9a V\u1ECDng", xmas: L ? "Christmas" : "M\xF9a Gi\xE1ng Sinh", lent: L ? "Lent" : "M\xF9a Chay", holy: L ? "Holy Week" : "Tu\u1EA7n Th\xE1nh", east: L ? "Easter" : "M\xF9a Ph\u1EE5c Sinh", ot: L ? "Ordinary Time" : "M\xF9a Th\u01B0\u1EDDng Ni\xEAn" }[season];
    let name;
    const bigSunday = dow === 0 && (season === "adv" || season === "lent" || season === "holy" || season === "east");
    if (dow === 0) {
      if (season === "adv") name = L ? ORD(week) + " Sunday of Advent" : "Ch\xFAa Nh\u1EADt " + ROMAN[week] + " M\xF9a V\u1ECDng";
      else if (season === "lent") name = L ? ORD(week) + " Sunday of Lent" : "Ch\xFAa Nh\u1EADt " + ROMAN[week] + " M\xF9a Chay";
      else if (season === "east") name = L ? ORD(week) + " Sunday of Easter" : "Ch\xFAa Nh\u1EADt " + ROMAN[week] + " Ph\u1EE5c Sinh";
      else if (season === "ot") name = L ? ORD(week) + " Sunday in Ordinary Time" : "Ch\xFAa Nh\u1EADt " + ROMAN[week] + " Th\u01B0\u1EDDng Ni\xEAn";
      else name = L ? "Sunday of Christmas" : "Ch\xFAa Nh\u1EADt M\xF9a Gi\xE1ng Sinh";
    } else {
      const dn = L ? DOWE[dow] : DOWV[dow];
      if (season === "adv") name = L ? dn + ", week " + week + " of Advent" : dn + " Tu\u1EA7n " + ROMAN[week] + " M\xF9a V\u1ECDng";
      else if (season === "lent") name = week === 0 ? L ? dn + " after Ash Wednesday" : dn + " sau L\u1EC5 Tro" : L ? dn + ", week " + week + " of Lent" : dn + " Tu\u1EA7n " + ROMAN[week] + " M\xF9a Chay";
      else if (season === "holy") name = L ? dn + " of Holy Week" : dn + " Tu\u1EA7n Th\xE1nh";
      else if (season === "east") name = week === 1 ? L ? dn + " in the Octave of Easter" : dn + " Tu\u1EA7n B\xE1t Nh\u1EADt Ph\u1EE5c Sinh" : L ? dn + ", week " + week + " of Easter" : dn + " Tu\u1EA7n " + ROMAN[week] + " Ph\u1EE5c Sinh";
      else if (season === "ot") name = L ? dn + ", week " + week + " in Ordinary Time" : dn + " Tu\u1EA7n " + ROMAN[week] + " Th\u01B0\u1EDDng Ni\xEAn";
      else name = L ? dn + " of Christmas time" : dn + " M\xF9a Gi\xE1ng Sinh";
    }
    let feast = mov(dt, Y, lang), rankOut = feast ? 0 : 9;
    if (feast) {
      name = feast.name;
      color = feast.color;
    } else {
      const f = FIXED.find((x) => x[0] === dt.getMonth() + 1 && x[1] === dt.getDate());
      if (f) {
        const [, , rank, c, vi, en, tag] = f;
        const holyWeekOrOctave = season === "holy" || season === "east" && week === 1;
        const ok = !holyWeekOrOctave && (rank === 1 ? !bigSunday : rank === 2 ? dow !== 0 || tag === "lord" && season === "ot" : dow !== 0 && season !== "lent" && !(season === "adv" && dt.getDate() >= 17));
        if (ok) {
          name = L ? en : vi;
          color = c;
          rankOut = rank;
        }
      }
    }
    const oblig = dow === 0 || dt.getMonth() === 11 && dt.getDate() === 25 || dt.getMonth() === 7 && dt.getDate() === 15;
    const C = COL[color] || COL.g;
    return {
      name,
      season: seasonName,
      color: C[2],
      colorName: L ? C[1] : C[0],
      oblig,
      rank: rankOut,
      line: name + " \xB7 " + (L ? C[1] : C[0]) + (oblig && dow !== 0 ? L ? " \xB7 holy day of obligation" : " \xB7 l\u1EC5 bu\u1ED9c" : "")
    };
  };
  window.TCCath = { day, easter };
})();
