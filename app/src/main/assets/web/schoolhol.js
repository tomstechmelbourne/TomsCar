(function() {
  const BUILT = {
    v: 1,
    until: "2028-01-23",
    src: "S\u1EDF Gi\xE1o D\u1EE5c c\xE1c bang, 28/11/2026",
    hol: {
      VIC: [["2026-12-19", "2027-01-26"], ["2027-03-26", "2027-04-11"], ["2027-06-26", "2027-07-11"], ["2027-09-18", "2027-10-03"], ["2027-12-18", "2028-01-27"]],
      NSW: [["2026-12-18", "2027-02-02"], ["2027-04-10", "2027-04-27"], ["2027-07-03", "2027-07-19"], ["2027-09-25", "2027-10-11"], ["2027-12-21", "2028-02-06"]],
      QLD: [["2026-12-12", "2027-01-26"], ["2027-03-26", "2027-04-11"], ["2027-06-26", "2027-07-11"], ["2027-09-18", "2027-10-04"], ["2027-12-11", "2028-01-23"]],
      SA: [["2026-12-12", "2027-01-26"], ["2027-04-10", "2027-04-25"], ["2027-07-03", "2027-07-18"], ["2027-09-25", "2027-10-10"], ["2027-12-11", "2028-01-30"]],
      WA: [["2026-12-18", "2027-01-31"], ["2027-04-10", "2027-04-25"], ["2027-07-03", "2027-07-18"], ["2027-09-25", "2027-10-10"], ["2027-12-17", "2028-01-31"]],
      TAS: [["2026-12-19", "2027-02-03"], ["2027-04-10", "2027-04-25"], ["2027-07-03", "2027-07-18"], ["2027-09-25", "2027-10-10"], ["2027-12-17", "2028-02-03"]],
      ACT: [["2026-12-19", "2027-01-31"], ["2027-04-10", "2027-04-27"], ["2027-07-03", "2027-07-19"], ["2027-09-25", "2027-10-11"], ["2027-12-18", "2028-02-07"]],
      NT: [["2026-12-11", "2027-01-26"], ["2027-04-03", "2027-04-12"], ["2027-06-19", "2027-07-12"], ["2027-09-18", "2027-10-04"], ["2027-12-10", "2028-01-24"]]
    }
  };
  const ST = {
    victoria: "VIC",
    vic: "VIC",
    "new south wales": "NSW",
    nsw: "NSW",
    queensland: "QLD",
    qld: "QLD",
    "south australia": "SA",
    sa: "SA",
    "western australia": "WA",
    wa: "WA",
    tasmania: "TAS",
    tas: "TAS",
    "australian capital territory": "ACT",
    act: "ACT",
    "northern territory": "NT",
    nt: "NT"
  };
  const ok = (d) => d && d.hol && typeof d.hol === "object" && Object.keys(d.hol).every((k) => Array.isArray(d.hol[k]) && d.hol[k].every((r) => Array.isArray(r) && /^\d{4}-\d\d-\d\d$/.test(r[0]) && /^\d{4}-\d\d-\d\d$/.test(r[1])));
  let DATA = BUILT;
  try {
    const own = JSON.parse(localStorage.getItem("tc-schoolhol") || "null");
    if (ok(own) && String(own.until || "") > BUILT.until) DATA = own;
  } catch (e) {
  }
  const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  window.tcSchoolDay = (stateName, now) => {
    now = now || /* @__PURE__ */ new Date();
    const wd = now.getDay();
    if (wd === 0 || wd === 6) return false;
    const k = ST[String(stateName || "").toLowerCase().trim()] || "VIC", L = DATA.hol && DATA.hol[k] || [], t = ymd(now);
    return !L.some((r) => t >= r[0] && t <= r[1]);
  };
  window.tcSchoolHolInfo = () => ({ until: DATA.until, src: DATA.src || "", own: DATA !== BUILT, stale: ymd(/* @__PURE__ */ new Date()) > DATA.until });
  window.tcSchoolHolLoad = (txt) => {
    let d;
    try {
      d = JSON.parse(txt);
    } catch (e) {
      return "File kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c (kh\xF4ng ph\u1EA3i JSON)";
    }
    if (!ok(d) || !d.until) return "File kh\xF4ng \u0111\xFAng d\u1EA1ng l\u1ECBch ngh\u1EC9 h\u1ECDc";
    DATA = d;
    try {
      localStorage.setItem("tc-schoolhol", JSON.stringify(d));
    } catch (e) {
    }
    return "";
  };
  window.__SCHOOLHOL = BUILT;
})();
