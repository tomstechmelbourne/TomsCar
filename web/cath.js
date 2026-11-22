/* Tom's Car — Catholic liturgical calendar (0.9.17, #168), worked out on the phone, no network.
   General Roman Calendar with the Australian and Vietnamese days Tom asked for:
   Epiphany, Ascension and Corpus Christi on Sundays (as in Australia); Our Lady Help of Christians (24/5),
   St Mary MacKillop (8/8) and the Vietnamese Martyrs (24/11). Holy days of obligation in Australia:
   every Sunday, Christmas and the Assumption. Names in Vietnamese (Catholic usage in Vietnam) and English. */
(function () {
  const DAY = 86400000;
  const mk = (y, m, d) => new Date(y, m - 1, d, 12);
  const add = (dt, n) => new Date(dt.getTime() + n * DAY);
  const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const diff = (a, b) => Math.round((mk(a.getFullYear(), a.getMonth() + 1, a.getDate()) - mk(b.getFullYear(), b.getMonth() + 1, b.getDate())) / DAY);
  const easter = (y) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return mk(y, Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1); };
  const sundayOnOrAfter = (dt) => add(dt, (7 - dt.getDay()) % 7);
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII', 'XXVIII', 'XXIX', 'XXX', 'XXXI', 'XXXII', 'XXXIII', 'XXXIV'];
  const ORD = (n) => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
  const DOWV = ['Chúa Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const DOWE = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const COL = { w: ['Trắng', 'White', '#FFFFFF'], v: ['Tím', 'Violet', '#8E5BC9'], g: ['Xanh lá', 'Green', '#2FA84F'], r: ['Đỏ', 'Red', '#D6202A'], p: ['Hồng', 'Rose', '#F28DB2'] };
  // fixed days: [month, day, rank (1 solemnity, 2 feast, 3 memorial), colour, vi, en]
  const FIXED = [
    [1, 1, 1, 'w', 'Đức Maria Mẹ Thiên Chúa', 'Mary, Mother of God'],
    [1, 25, 2, 'w', 'Thánh Phaolô Tông Đồ Trở Lại', 'Conversion of St Paul'],
    [2, 2, 2, 'w', 'Dâng Chúa Giêsu Trong Đền Thánh', 'Presentation of the Lord', 'lord'],
    [2, 22, 2, 'w', 'Lập Tông Tòa Thánh Phêrô', 'Chair of St Peter'],
    [3, 19, 1, 'w', 'Thánh Giuse, Bạn Trăm Năm Đức Maria', 'St Joseph, Spouse of Mary'],
    [3, 25, 1, 'w', 'Truyền Tin', 'Annunciation of the Lord'],
    [5, 24, 1, 'w', 'Đức Mẹ Phù Hộ Các Giáo Hữu (Bổn Mạng Nước Úc)', 'Our Lady Help of Christians (Patron of Australia)'],
    [6, 24, 1, 'w', 'Sinh Nhật Thánh Gioan Tẩy Giả', 'Birth of St John the Baptist'],
    [6, 29, 1, 'r', 'Thánh Phêrô và Thánh Phaolô Tông Đồ', 'Sts Peter and Paul, Apostles'],
    [8, 6, 2, 'w', 'Chúa Hiển Dung', 'Transfiguration of the Lord', 'lord'],
    [8, 8, 2, 'w', 'Thánh Mary MacKillop', 'St Mary MacKillop'],
    [8, 15, 1, 'w', 'Đức Mẹ Lên Trời', 'Assumption of Mary', 'oblig'],
    [8, 22, 3, 'w', 'Đức Maria Nữ Vương', 'Queenship of Mary'],
    [9, 8, 2, 'w', 'Sinh Nhật Đức Maria', 'Birth of Mary'],
    [9, 14, 2, 'r', 'Suy Tôn Thánh Giá', 'Exaltation of the Holy Cross', 'lord'],
    [10, 7, 3, 'w', 'Đức Mẹ Mân Côi', 'Our Lady of the Rosary'],
    [11, 1, 1, 'w', 'Các Thánh Nam Nữ', 'All Saints'],
    [11, 2, 1, 'v', 'Cầu Cho Các Tín Hữu Đã Qua Đời', 'All Souls'],
    [11, 21, 3, 'w', 'Đức Mẹ Dâng Mình Trong Đền Thờ', 'Presentation of Mary'],
    [11, 24, 1, 'r', 'Các Thánh Tử Đạo Việt Nam', 'Vietnamese Martyrs'],
    [12, 8, 1, 'w', 'Đức Mẹ Vô Nhiễm Nguyên Tội', 'Immaculate Conception'],
    [12, 25, 1, 'w', 'Lễ Giáng Sinh', 'Christmas', 'oblig'],
    [12, 26, 2, 'r', 'Thánh Stêphanô Tử Đạo Tiên Khởi', 'St Stephen, First Martyr'],
    [12, 27, 2, 'w', 'Thánh Gioan Tông Đồ', 'St John, Apostle'],
    [12, 28, 2, 'r', 'Các Thánh Anh Hài', 'Holy Innocents']
  ];
  const cache = {};
  const yearInfo = (y) => {
    if (cache[y]) return cache[y];
    const E = easter(y), xmas = mk(y, 12, 25);
    const advent1 = add(xmas, -((xmas.getDay() || 7)) - 21);           // 4th Sunday before Christmas
    const epi = sundayOnOrAfter(mk(y, 1, 2));                           // Australia: Sunday between 2 and 8 January
    const bapt = epi.getDate() >= 7 ? add(epi, 1) : add(epi, 7);
    const pxmas = mk(y - 1, 12, 25);
    const holyFam = pxmas.getDay() === 0 ? mk(y - 1, 12, 30) : sundayOnOrAfter(mk(y - 1, 12, 26));
    const holyFamThis = xmas.getDay() === 0 ? mk(y, 12, 30) : sundayOnOrAfter(mk(y, 12, 26));
    return (cache[y] = { E, ash: add(E, -46), palm: add(E, -7), pent: add(E, 49), asc: add(E, 42), trin: add(E, 56), corp: add(E, 63), heart: add(E, 68),
      advent1, king: add(advent1, -7), epi, bapt, holyFam, holyFamThis });
  };
  const mov = (dt, Y, lang) => {   // moveable solemnities / feasts of the Lord
    const L = lang === 'en';
    const t = [[Y.E, 'Chúa Nhật Phục Sinh', 'Easter Sunday', 'w'], [add(Y.E, 7), 'Chúa Nhật II Phục Sinh (Lòng Chúa Thương Xót)', '2nd Sunday of Easter (Divine Mercy)', 'w'],
      [Y.palm, 'Chúa Nhật Lễ Lá', 'Palm Sunday', 'r'], [add(Y.E, -3), 'Thứ Năm Tuần Thánh', 'Holy Thursday', 'w'], [add(Y.E, -2), 'Thứ Sáu Tuần Thánh', 'Good Friday', 'r'], [add(Y.E, -1), 'Thứ Bảy Tuần Thánh', 'Holy Saturday', 'w'],
      [Y.ash, 'Thứ Tư Lễ Tro', 'Ash Wednesday', 'v'], [Y.asc, 'Chúa Thăng Thiên', 'Ascension of the Lord', 'w'], [Y.pent, 'Chúa Thánh Thần Hiện Xuống', 'Pentecost Sunday', 'r'],
      [Y.trin, 'Chúa Ba Ngôi', 'The Most Holy Trinity', 'w'], [Y.corp, 'Mình Máu Thánh Chúa', 'Body and Blood of Christ', 'w'], [Y.heart, 'Thánh Tâm Chúa Giêsu', 'Sacred Heart of Jesus', 'w'],
      [Y.king, 'Chúa Giêsu Kitô Vua Vũ Trụ', 'Christ the King', 'w'], [Y.epi, 'Chúa Hiển Linh', 'Epiphany of the Lord', 'w'], [Y.bapt, 'Chúa Giêsu Chịu Phép Rửa', 'Baptism of the Lord', 'w'],
      [Y.holyFamThis, 'Thánh Gia Thất', 'The Holy Family', 'w'], [Y.holyFam, 'Thánh Gia Thất', 'The Holy Family', 'w']];
    for (const [d, vi, en, c] of t) if (same(d, dt)) return { name: L ? en : vi, color: c, rank: 0 };
    return null;
  };
  const day = (date, lang) => {
    const dt = mk(date.getFullYear(), date.getMonth() + 1, date.getDate()), y = dt.getFullYear(), Y = yearInfo(y), L = lang === 'en', dow = dt.getDay();
    // season and its week
    let season, week = 0, color = 'g';
    if (dt >= Y.advent1 && dt < mk(y, 12, 25)) { season = 'adv'; week = Math.floor(diff(dt, Y.advent1) / 7) + 1; color = 'v'; if (week === 3 && dow === 0) color = 'p'; }
    else if (dt >= mk(y, 12, 25) || dt <= Y.bapt) { season = 'xmas'; color = 'w'; }
    else if (dt >= Y.ash && dt < Y.E) { season = 'lent'; color = 'v'; week = dt < add(Y.ash, 4) ? 0 : Math.floor(diff(dt, add(Y.ash, 4)) / 7) + 1; if (week === 4 && dow === 0) color = 'p'; if (dt >= Y.palm) season = 'holy'; }
    else if (dt >= Y.E && dt <= Y.pent) { season = 'east'; color = 'w'; week = Math.floor(diff(dt, Y.E) / 7) + 1; }
    else if (dt > Y.bapt && dt < Y.ash) { season = 'ot'; week = Math.floor(diff(dt, add(Y.bapt, -Y.bapt.getDay())) / 7) + 1; if (Y.bapt.getDay() === 1) week = Math.floor(diff(dt, add(Y.bapt, -1)) / 7) + 1; }
    else { season = 'ot'; const kingSun = Y.king; week = 34 - Math.floor(diff(add(kingSun, 6), dt) / 7); }
    const seasonName = { adv: L ? 'Advent' : 'Mùa Vọng', xmas: L ? 'Christmas' : 'Mùa Giáng Sinh', lent: L ? 'Lent' : 'Mùa Chay', holy: L ? 'Holy Week' : 'Tuần Thánh', east: L ? 'Easter' : 'Mùa Phục Sinh', ot: L ? 'Ordinary Time' : 'Mùa Thường Niên' }[season];
    let name;
    const bigSunday = dow === 0 && (season === 'adv' || season === 'lent' || season === 'holy' || season === 'east');
    if (dow === 0) {
      if (season === 'adv') name = L ? ORD(week) + ' Sunday of Advent' : 'Chúa Nhật ' + ROMAN[week] + ' Mùa Vọng';
      else if (season === 'lent') name = L ? ORD(week) + ' Sunday of Lent' : 'Chúa Nhật ' + ROMAN[week] + ' Mùa Chay';
      else if (season === 'east') name = L ? ORD(week) + ' Sunday of Easter' : 'Chúa Nhật ' + ROMAN[week] + ' Phục Sinh';
      else if (season === 'ot') name = L ? ORD(week) + ' Sunday in Ordinary Time' : 'Chúa Nhật ' + ROMAN[week] + ' Thường Niên';
      else name = L ? 'Sunday of Christmas' : 'Chúa Nhật Mùa Giáng Sinh';
    } else {
      const dn = L ? DOWE[dow] : DOWV[dow];
      if (season === 'adv') name = L ? dn + ', week ' + week + ' of Advent' : dn + ' Tuần ' + ROMAN[week] + ' Mùa Vọng';
      else if (season === 'lent') name = week === 0 ? (L ? dn + ' after Ash Wednesday' : dn + ' sau Lễ Tro') : (L ? dn + ', week ' + week + ' of Lent' : dn + ' Tuần ' + ROMAN[week] + ' Mùa Chay');
      else if (season === 'holy') name = L ? dn + ' of Holy Week' : dn + ' Tuần Thánh';
      else if (season === 'east') name = week === 1 ? (L ? dn + ' in the Octave of Easter' : dn + ' Tuần Bát Nhật Phục Sinh') : (L ? dn + ', week ' + week + ' of Easter' : dn + ' Tuần ' + ROMAN[week] + ' Phục Sinh');
      else if (season === 'ot') name = L ? dn + ', week ' + week + ' in Ordinary Time' : dn + ' Tuần ' + ROMAN[week] + ' Thường Niên';
      else name = L ? dn + ' of Christmas time' : dn + ' Mùa Giáng Sinh';
    }
    let feast = mov(dt, Y, lang), rankOut = feast ? 0 : 9;
    if (feast) { name = feast.name; color = feast.color; }
    else {
      const f = FIXED.find((x) => x[0] === dt.getMonth() + 1 && x[1] === dt.getDate());
      if (f) { const [, , rank, c, vi, en, tag] = f;
        const holyWeekOrOctave = season === 'holy' || (season === 'east' && week === 1);
        const ok = !holyWeekOrOctave && (rank === 1 ? !bigSunday : rank === 2 ? (dow !== 0 || (tag === 'lord' && season === 'ot')) : (dow !== 0 && season !== 'lent' && !(season === 'adv' && dt.getDate() >= 17)));
        if (ok) { name = L ? en : vi; color = c; rankOut = rank; } }
    }
    const oblig = dow === 0 || (dt.getMonth() === 11 && dt.getDate() === 25) || (dt.getMonth() === 7 && dt.getDate() === 15);
    const C = COL[color] || COL.g;
    return { name, season: seasonName, color: C[2], colorName: L ? C[1] : C[0], oblig, rank: rankOut,
      line: name + ' · ' + (L ? C[1] : C[0]) + (oblig && dow !== 0 ? (L ? ' · holy day of obligation' : ' · lễ buộc') : '') };
  };
  window.TCCath = { day, easter };
})();
