/* Tom's Car — school holidays for all 8 states and territories (0.9.20, #218).
   Government school term dates, from each state's education department (as listed 28/11/2026):
     NSW education.nsw.gov.au/schooling/calendars · VIC vic.gov.au/school-term-dates-and-holidays-victoria
     QLD education.qld.gov.au/about-us/calendar · WA education.wa.edu.au/future-term-dates
     SA education.sa.gov.au (term dates for SA state schools) · TAS decyp.tas.gov.au/learning/term-dates
     ACT act.gov.au (public holidays, school terms) · NT nt.gov.au (school term dates in NT)
   Each range = first and last day with NO school (inclusive). Where two sources differ by a day,
   the shorter holiday is kept, so the 40 km/h school zone is shown rather than missed.
   A newer list can be loaded in Cài Đặt › Bản Đồ › "Nạp lịch nghỉ học" (same JSON shape). */
(function () {
  const BUILT = {
    v: 1, until: '2028-01-23', src: 'Sở Giáo Dục các bang, 28/11/2026',
    hol: {
      VIC: [['2026-12-19', '2027-01-26'], ['2027-03-26', '2027-04-11'], ['2027-06-26', '2027-07-11'], ['2027-09-18', '2027-10-03'], ['2027-12-18', '2028-01-27']],
      NSW: [['2026-12-18', '2027-02-02'], ['2027-04-10', '2027-04-27'], ['2027-07-03', '2027-07-19'], ['2027-09-25', '2027-10-11'], ['2027-12-21', '2028-02-06']],
      QLD: [['2026-12-12', '2027-01-26'], ['2027-03-26', '2027-04-11'], ['2027-06-26', '2027-07-11'], ['2027-09-18', '2027-10-04'], ['2027-12-11', '2028-01-23']],
      SA: [['2026-12-12', '2027-01-26'], ['2027-04-10', '2027-04-25'], ['2027-07-03', '2027-07-18'], ['2027-09-25', '2027-10-10'], ['2027-12-11', '2028-01-30']],
      WA: [['2026-12-18', '2027-01-31'], ['2027-04-10', '2027-04-25'], ['2027-07-03', '2027-07-18'], ['2027-09-25', '2027-10-10'], ['2027-12-17', '2028-01-31']],
      TAS: [['2026-12-19', '2027-02-03'], ['2027-04-10', '2027-04-25'], ['2027-07-03', '2027-07-18'], ['2027-09-25', '2027-10-10'], ['2027-12-17', '2028-02-03']],
      ACT: [['2026-12-19', '2027-01-31'], ['2027-04-10', '2027-04-27'], ['2027-07-03', '2027-07-19'], ['2027-09-25', '2027-10-11'], ['2027-12-18', '2028-02-07']],
      NT: [['2026-12-11', '2027-01-26'], ['2027-04-03', '2027-04-12'], ['2027-06-19', '2027-07-12'], ['2027-09-18', '2027-10-04'], ['2027-12-10', '2028-01-24']]
    }
  };
  const ST = { victoria: 'VIC', vic: 'VIC', 'new south wales': 'NSW', nsw: 'NSW', queensland: 'QLD', qld: 'QLD', 'south australia': 'SA', sa: 'SA',
    'western australia': 'WA', wa: 'WA', tasmania: 'TAS', tas: 'TAS', 'australian capital territory': 'ACT', act: 'ACT', 'northern territory': 'NT', nt: 'NT' };
  const ok = (d) => d && d.hol && typeof d.hol === 'object' && Object.keys(d.hol).every((k) => Array.isArray(d.hol[k]) && d.hol[k].every((r) => Array.isArray(r) && /^\d{4}-\d\d-\d\d$/.test(r[0]) && /^\d{4}-\d\d-\d\d$/.test(r[1])));
  let DATA = BUILT;
  try { const own = JSON.parse(localStorage.getItem('tc-schoolhol') || 'null'); if (ok(own) && String(own.until || '') > BUILT.until) DATA = own; } catch (e) {}
  const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  // true = a school day here (Mon–Fri, not in a holiday). Unknown state or a date past the list → counted as a school day (safer).
  window.tcSchoolDay = (stateName, now) => {
    now = now || new Date(); const wd = now.getDay(); if (wd === 0 || wd === 6) return false;
    const k = ST[String(stateName || '').toLowerCase().trim()] || 'VIC', L = (DATA.hol && DATA.hol[k]) || [], t = ymd(now);
    return !L.some((r) => t >= r[0] && t <= r[1]);
  };
  window.tcSchoolHolInfo = () => ({ until: DATA.until, src: DATA.src || '', own: DATA !== BUILT, stale: ymd(new Date()) > DATA.until });
  window.tcSchoolHolLoad = (txt) => { let d; try { d = JSON.parse(txt); } catch (e) { return 'File không đọc được (không phải JSON)'; }
    if (!ok(d) || !d.until) return 'File không đúng dạng lịch nghỉ học';
    DATA = d; try { localStorage.setItem('tc-schoolhol', JSON.stringify(d)); } catch (e) {} return ''; };
  window.__SCHOOLHOL = BUILT;
})();
