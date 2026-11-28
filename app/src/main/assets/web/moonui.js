(function() {
  let box = null, rot = 0, dragX = null, tmr = 0;
  const EN = () => window.TC_LANG === "en";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const css = "#tcmoon{position:fixed;inset:0;z-index:99996;background:rgba(2,6,14,.92);color:#E8F1F5;font-family:Overpass,sans-serif;display:flex;align-items:center;justify-content:center;gap:40px;animation:tcidlein .3s ease-out}#tcmoon .mb{position:relative;width:min(46vw,60vh);height:min(46vw,60vh);cursor:grab;touch-action:none}#tcmoon .mb img{width:100%;height:100%;pointer-events:none;filter:drop-shadow(0 0 40px rgba(220,230,255,.18))}#tcmoon .side{width:min(40vw,520px);display:flex;flex-direction:column;gap:12px}#tcmoon h2{margin:0;font-size:30px;font-weight:600}#tcmoon .sub{font-size:16px;color:#AFC4D0;line-height:1.45}#tcmoon .ecl{padding:10px 14px;border-radius:12px;background:rgba(180,60,40,.18);box-shadow:inset 0 0 0 1px rgba(255,140,110,.35);font-size:15px}#tcmoon .cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}#tcmoon .d{display:flex;flex-direction:column;align-items:center;gap:2px;padding:5px 0;border-radius:10px;background:rgba(255,255,255,.04);font-size:12px}#tcmoon .d img{width:34px;height:34px}#tcmoon .d.today{box-shadow:inset 0 0 0 2px #FBB040}#tcmoon .d.ram b{color:#FFD36B}#tcmoon .d.m1 b{color:#8FD3FF}#tcmoon .d small{color:#8FA9B6;font-size:10.5px}#tcmoon .x{position:absolute;right:24px;top:20px;width:54px;height:54px;border-radius:27px;border:0;background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center}#tcmoon .hint{position:absolute;left:0;right:0;bottom:-30px;text-align:center;font-size:13px;color:#8FA9B6}";
  const big = () => {
    const M = window.TCMoon;
    if (!M) return "";
    const p = M.age(Date.now()) / 29.530588853;
    return M.url(420, p, { halo: true, rot });
  };
  const paintMoon = () => {
    const im = box && box.querySelector(".mb img");
    if (im) {
      const u = big();
      if (u) im.src = u;
    }
  };
  const dd = (n) => String(n).padStart(2, "0");
  const cdown = (t) => {
    const s = Math.max(0, Math.round((t - Date.now()) / 1e3)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    return EN() ? d + " d " + h + " h " + m + " min" : d + " ng\xE0y " + h + " gi\u1EDD " + m + " ph\xFAt";
  };
  const build = () => {
    const M = window.TCMoon, now = Date.now(), I = M.info(now), L2 = window.__solar2lunar;
    const t0 = /* @__PURE__ */ new Date();
    t0.setHours(12, 0, 0, 0);
    let cells = "";
    for (let i = 0; i < 30; i++) {
      const t = t0.getTime() + i * 864e5, dt = new Date(t), lu = L2 ? L2(dt.getDate(), dt.getMonth() + 1, dt.getFullYear()) : null, p = M.age(t) / 29.530588853;
      const ram = lu && lu[0] === 15, m1 = lu && lu[0] === 1;
      cells += '<div class="d' + (i === 0 ? " today" : "") + (ram ? " ram" : "") + (m1 ? " m1" : "") + '"><b>' + dt.getDate() + "/" + (dt.getMonth() + 1) + '</b><img alt="" src="' + M.url(68, p) + '"><small>' + (ram ? EN() ? "Full (15th)" : "R\u1EB1m" : m1 ? EN() ? "1st" : "M\xF9ng 1" : lu ? (EN() ? "L" : "\xC2L ") + lu[0] + "/" + lu[1] : "") + "</small></div>";
    }
    const e = M.eclipseNext && M.eclipseNext(now), pos = M.pos(now, -37.74, 144.73), rise = pos.alt > 0 ? EN() ? "Up now, " + Math.round(pos.alt) + "\xB0 high" : "\u0110ang l\xEAn, cao " + Math.round(pos.alt) + "\xB0" : EN() ? "Below the horizon now" : "\u0110ang d\u01B0\u1EDBi ch\xE2n tr\u1EDDi";
    const ed = e ? new Date(e.t) : null;
    box.innerHTML = '<button class="x" aria-label="' + (EN() ? "Close" : "\u0110\xF3ng") + '">\u2715</button><div class="mb"><img alt="" src="' + big() + '"><div class="hint">' + (EN() ? "Drag to turn the moon" : "K\xE9o \u0111\u1EC3 xoay m\u1EB7t tr\u0103ng") + '</div></div><div class="side"><h2>' + esc(EN() ? I.nameEn : I.name) + '</h2><div class="sub">' + (EN() ? I.lit + "% lit \xB7 full moon in " + I.toFull + " days \xB7 " : "S\xE1ng " + I.lit + "% \xB7 c\xF2n " + I.toFull + " ng\xE0y t\u1EDBi tr\u0103ng tr\xF2n \xB7 ") + rise + (I.special.length ? " \xB7 " + esc((EN() ? I.specialEn : I.special).join(", ")) : "") + "</div>" + (e ? '<div class="ecl">' + (EN() ? "Next lunar eclipse seen from Melbourne: " + (e.kind === "total" ? "total" : "partial") + ", around " : "Nguy\u1EC7t th\u1EF1c k\u1EBF ti\u1EBFp th\u1EA5y \u1EDF Melbourne: " + (e.kind === "total" ? "to\xE0n ph\u1EA7n" : "m\u1ED9t ph\u1EA7n") + ", kho\u1EA3ng ") + dd(ed.getHours()) + ":" + dd(ed.getMinutes()) + " " + ed.getDate() + "/" + (ed.getMonth() + 1) + "/" + ed.getFullYear() + '<br><b class="cd">' + cdown(e.t) + "</b></div>" : "") + '<div class="cal">' + cells + "</div></div>";
    box.querySelector(".x").onclick = (ev) => {
      ev.stopPropagation();
      close();
    };
  };
  const close = () => {
    clearInterval(tmr);
    if (box) {
      box.remove();
      box = null;
    }
  };
  window.__moonOpen = () => {
    const M = window.TCMoon;
    if (!M || !M.ready()) return false;
    if (!document.getElementById("tcmooncss")) {
      const st = document.createElement("style");
      st.id = "tcmooncss";
      st.textContent = css;
      document.head.appendChild(st);
    }
    close();
    rot = 0;
    box = document.createElement("div");
    box.id = "tcmoon";
    box.setAttribute("role", "dialog");
    document.body.appendChild(box);
    build();
    box.addEventListener("click", (e) => {
      e.stopPropagation();
      if (e.target === box) close();
    });
    box.addEventListener("pointerdown", (e) => {
      if (!e.target.closest(".mb")) return;
      dragX = e.clientX;
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch (er) {
      }
    });
    box.addEventListener("pointermove", (e) => {
      if (dragX == null) return;
      const dx = e.clientX - dragX;
      if (Math.abs(dx) < 6) return;
      dragX = e.clientX;
      rot -= dx / 160;
      paintMoon();
    });
    box.addEventListener("pointerup", () => {
      dragX = null;
    });
    tmr = setInterval(() => {
      const c = box && box.querySelector(".cd"), e = M.eclipseNext && M.eclipseNext(Date.now());
      if (c && e) c.textContent = cdown(e.t);
    }, 3e4);
    return true;
  };
})();
