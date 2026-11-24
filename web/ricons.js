// 0.9.19 (#206): Retro look — glossy, solid icons drawn for Tom's Car (no outside pictures):
// a full object with body and shading, embossed on a textured tile, a sharp curved gloss, light rim, dark edge.
// TCRIcon(key, px) → data: URL of an <svg> (cached). Keys: fuel cafe food fast shop pharm parking wc atm ev hosp church hotel
// repair green post home work star park settings power locate layers compass full mic music list.
(function () {
  const C = {
    fuel: ['#ffb067', '#d9530f', '#7a2a05', 'lin'], cafe: ['#b9875c', '#6b3f1d', '#2e180a', 'leather'], food: ['#ff9f7a', '#d9442b', '#6e170c', 'lin'], fast: ['#ffe07a', '#e09a10', '#7a4c00', 'lin'],
    shop: ['#76d3ff', '#1683cf', '#08406e', 'brush'], pharm: ['#ffa0b6', '#d8325c', '#6e0d27', 'lin'], parking: ['#8fb0ff', '#2a56d6', '#0e2a7a', 'brush'], wc: ['#9fe0d0', '#159a86', '#05463c', 'lin'],
    atm: ['#9be08a', '#2f9a2b', '#0f4a10', 'lin'], ev: ['#9df0ff', '#11a7c9', '#04485a', 'brush'], hosp: ['#ffffff', '#d8dde2', '#8a949c', 'lin'], church: ['#c9b6ff', '#6d4fd0', '#2b1a6e', 'lin'],
    hotel: ['#b6c6ff', '#4a63c9', '#1c2a6e', 'lin'], repair: ['#d7dde2', '#7c8791', '#2c3238', 'brush'], green: ['#a9e98a', '#3c9a2b', '#164a0f', 'lin'], post: ['#ff9a8a', '#d9342b', '#6e110c', 'lin'],
    home: ['#ffcf8a', '#e08a1f', '#7a3f05', 'lin'], work: ['#c8a27a', '#7a5430', '#3a2410', 'leather'], star: ['#ffe98a', '#f0b000', '#7a5200', 'lin'], park: ['#8fb0ff', '#2a56d6', '#0e2a7a', 'brush'],
    settings: ['#d7dde2', '#7c8791', '#2c3238', 'brush'], power: ['#ff8a7e', '#d0281b', '#6e0b05', 'lin'], locate: ['#ffd27a', '#e59a12', '#7a4a00', 'lin'], layers: ['#9fd0ff', '#2a7fd6', '#0e3a7a', 'brush'],
    compass: ['#e8edf1', '#9aa6b0', '#3a444d', 'brush'], full: ['#c8d2da', '#6c7a86', '#26303a', 'brush'], mic: ['#ffd27a', '#e59a12', '#7a4a00', 'lin'], music: ['#ff9ad0', '#d02f8a', '#5e0b3c', 'lin'], list: ['#c8d2da', '#6c7a86', '#26303a', 'brush']
  };
  const M = 'url(#MET)', W = '#ffffff';
  const G = {
    fuel: `<rect x="15" y="13" width="18" height="30" rx="3" fill="${M}"/><rect x="18" y="16" width="12" height="9" rx="1.5" fill="#1b2a36"/><rect x="19" y="17" width="10" height="3" rx="1" fill="#7fe0ff" opacity=".8"/><rect x="13" y="42" width="22" height="4" rx="1.5" fill="#5b6570"/><path d="M33 20h4q4 0 4 4v12q0 3 3 3" fill="none" stroke="#2a2f35" stroke-width="2.6" stroke-linecap="round"/><path d="M40 16l4 3v6h-4z" fill="${M}" stroke="#3a4048" stroke-width=".8"/><circle cx="24" cy="33" r="3.2" fill="#d8352a"/>`,
    cafe: `<ellipse cx="28" cy="42" rx="17" ry="4.5" fill="url(#POR)"/><ellipse cx="28" cy="41" rx="12" ry="2.6" fill="#d9d4cc"/><path d="M15 23h24v4q0 13-12 13q-12 0-12-13z" fill="url(#POR)"/><path d="M39 26q7 0 7 6q0 6-8 5" fill="none" stroke="#e9e5de" stroke-width="3"/><ellipse cx="27" cy="23.5" rx="12" ry="2.6" fill="#4a2a14"/><g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".85"><path d="M22 18q-2-3 0-6q2-3 0-6"/><path d="M29 18q-2-3 0-6q2-3 0-6"/></g>`,
    food: `<path d="M10 28h36q-2 15-18 15q-16 0-18-15z" fill="url(#POR)"/><path d="M13 29q15 4 30 0" fill="none" stroke="#e7c36a" stroke-width="3"/><path d="M16 30q5-4 9 0t9 0t8 0" fill="none" stroke="#f3d27a" stroke-width="2"/><path d="M30 26L44 9M34 27L47 12" stroke="#7a4a1f" stroke-width="2.4" stroke-linecap="round"/><g fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"><path d="M18 23q-2-3 0-6"/><path d="M24 23q-2-3 0-6"/></g>`,
    fast: `<path d="M12 27q16-18 32 0z" fill="url(#BUN)"/><g fill="#fff6dc"><ellipse cx="22" cy="20" rx="1.4" ry=".8"/><ellipse cx="29" cy="17" rx="1.4" ry=".8"/><ellipse cx="35" cy="21" rx="1.4" ry=".8"/></g><path d="M11 28q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0q3 3 6 0v2h-30z" fill="#5fbf3a"/><rect x="12" y="30" width="32" height="2.6" rx="1" fill="#ffcf3a"/><rect x="12" y="32.5" width="32" height="5.5" rx="2.6" fill="#6b3416"/><path d="M12 39h32q0 6-6 6h-20q-6 0-6-6z" fill="url(#BUN)"/>`,
    shop: `<path d="M9 15h6l5 19h21l4-14h-27" fill="none" stroke="${M}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><g stroke="#cfd6dc" stroke-width="1.3"><path d="M21 24h22M22 29h19M26 20v14M31 20v14M36 20v14"/></g><circle cx="22" cy="41" r="3.6" fill="#24292e" stroke="#9aa3ab" stroke-width="1.2"/><circle cx="38" cy="41" r="3.6" fill="#24292e" stroke="#9aa3ab" stroke-width="1.2"/>`,
    pharm: `<g transform="rotate(-38 28 28)"><rect x="12" y="20" width="32" height="16" rx="8" fill="#fff"/><path d="M28 20h8a8 8 0 0 1 0 16h-8z" fill="#e8344f"/><rect x="12" y="20" width="32" height="16" rx="8" fill="none" stroke="rgba(0,0,0,.25)"/><rect x="16" y="22.5" width="24" height="4" rx="2" fill="#fff" opacity=".75"/></g>`,
    parking: `<rect x="13" y="11" width="30" height="34" rx="6" fill="url(#SIGN)" stroke="#e6eef8" stroke-width="2"/><text x="28" y="37" text-anchor="middle" font-size="26" font-weight="700" font-family="Helvetica,Arial,sans-serif" fill="#1f4fc2">P</text>`,
    park: `<rect x="13" y="11" width="30" height="34" rx="6" fill="url(#SIGN)" stroke="#e6eef8" stroke-width="2"/><text x="28" y="37" text-anchor="middle" font-size="26" font-weight="700" font-family="Helvetica,Arial,sans-serif" fill="#1f4fc2">P</text>`,
    wc: `<circle cx="19" cy="14" r="4" fill="${W}"/><path d="M14 20h10l1 12h-3v11h-6V32h-3z" fill="${W}"/><circle cx="37" cy="14" r="4" fill="${W}"/><path d="M32 20h10l4 15h-5v8h-8v-8h-5z" fill="${W}"/><rect x="27" y="11" width="2" height="34" fill="${W}" opacity=".7"/>`,
    atm: `<rect x="9" y="16" width="38" height="24" rx="4" fill="url(#POR)"/><rect x="9" y="21" width="38" height="5" fill="#2b3a44"/><rect x="13" y="30" width="12" height="4" rx="1" fill="#e7b43a"/><text x="40" y="37" text-anchor="end" font-size="9" font-weight="700" font-family="Helvetica,Arial" fill="#2f9a2b">$</text>`,
    ev: `<rect x="14" y="10" width="28" height="36" rx="6" fill="${M}"/><path d="M30 14l-9 16h7l-3 12 10-17h-7z" fill="#11a7c9" stroke="#04485a" stroke-width=".8"/>`,
    hosp: `<rect x="11" y="11" width="34" height="34" rx="8" fill="#ffffff"/><path d="M23 15h10v8h8v10h-8v8H23v-8h-8V23h8z" fill="#e0262f"/>`,
    church: `<path d="M28 6v10M24 10h8" stroke="#ffe7a0" stroke-width="3" stroke-linecap="round"/><path d="M14 46V28l14-11 14 11v18z" fill="url(#POR)"/><path d="M24 46v-9a4 4 0 0 1 8 0v9z" fill="#5a3d8a"/><circle cx="28" cy="28" r="3" fill="#ffd34d"/>`,
    hotel: `<rect x="9" y="27" width="38" height="11" rx="2" fill="url(#POR)"/><rect x="11" y="21" width="12" height="7" rx="3" fill="#ffffff"/><path d="M9 20v24M47 30v14" stroke="${M}" stroke-width="3" stroke-linecap="round"/><rect x="23" y="23" width="22" height="5" rx="2" fill="#c9d4ff"/>`,
    repair: `<path d="M40 10a9 9 0 0 0-11 11L12 38a4 4 0 0 0 6 6l17-17a9 9 0 0 0 11-11l-6 6-5-1-1-5z" fill="${M}" stroke="#3a4048" stroke-width="1"/>`,
    green: `<rect x="26" y="32" width="5" height="14" rx="1.5" fill="#7a4a1f"/><circle cx="28" cy="22" r="12" fill="#5ec43a"/><circle cx="20" cy="27" r="8" fill="#4caf2c"/><circle cx="36" cy="27" r="8" fill="#4caf2c"/><circle cx="24" cy="17" r="4" fill="#9ae67a" opacity=".8"/>`,
    post: `<rect x="9" y="15" width="38" height="26" rx="3" fill="url(#POR)"/><path d="M9 17l19 14 19-14" fill="none" stroke="#c94b3b" stroke-width="2.4"/>`,
    home: `<path d="M8 28L28 11l20 17" fill="none" stroke="#7a2a05" stroke-width="3" stroke-linejoin="round"/><path d="M14 26v19h28V26L28 14z" fill="url(#POR)"/><rect x="24" y="33" width="8" height="12" rx="1" fill="#a0521a"/><rect x="34" y="29" width="5" height="5" fill="#7fd0ff"/>`,
    work: `<rect x="10" y="19" width="36" height="24" rx="4" fill="url(#LEA)"/><path d="M21 19v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" fill="none" stroke="#3a2410" stroke-width="2.4"/><rect x="10" y="28" width="36" height="3" fill="#3a2410" opacity=".6"/><rect x="25" y="27" width="6" height="5" rx="1" fill="${M}"/>`,
    star: `<path d="M28 9l5.6 11.6 12.7 1.8-9.2 8.9 2.2 12.6L28 38l-11.3 6 2.2-12.7-9.2-8.9 12.7-1.8z" fill="#fff3b0" stroke="#b07a00" stroke-width="1.2"/>`,
    settings: `<g transform="translate(28 28)"><path d="M-3-17h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z" fill="${M}" stroke="#3a4048" stroke-width="1"/><circle r="6" fill="#4a535b"/><circle r="3.5" fill="#cfd6dc"/></g>`,
    power: `<path d="M28 10v16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M18 17a14 14 0 1 0 20 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    locate: `<circle cx="28" cy="28" r="12" fill="none" stroke="#fff" stroke-width="3.2"/><circle cx="28" cy="28" r="5" fill="#fff"/><path d="M28 8v8M28 40v8M8 28h8M40 28h8" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`,
    layers: `<path d="M28 12l18 9-18 9-18-9z" fill="#ffffff"/><path d="M10 29l18 9 18-9" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" opacity=".9"/><path d="M10 36l18 9 18-9" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" opacity=".7"/>`,
    compass: `<circle cx="28" cy="28" r="17" fill="url(#POR)" stroke="#5b6570" stroke-width="1.5"/><path d="M28 13l5 15h-10z" fill="#d8352a"/><path d="M28 43l-5-15h10z" fill="#3a444d"/><circle cx="28" cy="28" r="2.5" fill="#fff"/>`,
    full: `<path d="M12 21V12h9M44 21V12h-9M12 35v9h9M44 35v9h-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    mic: `<rect x="21" y="9" width="14" height="24" rx="7" fill="${M}"/><path d="M15 27a13 13 0 0 0 26 0M28 40v7M21 47h14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    music: `<path d="M22 38V15l18-4v22" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="18" cy="39" rx="6" ry="4.5" fill="#fff"/><ellipse cx="36" cy="34" rx="6" ry="4.5" fill="#fff"/>`,
    list: `<path d="M14 18h28M14 28h28M14 38h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
  };
  const DEFS = `<linearGradient id="MET" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c9d0d6"/><stop offset=".52" stop-color="#9ea7af"/><stop offset="1" stop-color="#dfe4e8"/></linearGradient>
<linearGradient id="POR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfc9bf"/></linearGradient>
<linearGradient id="BUN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b25a"/><stop offset="1" stop-color="#c26a1c"/></linearGradient>
<linearGradient id="LEA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a87a4e"/><stop offset="1" stop-color="#5a3a1c"/></linearGradient>
<linearGradient id="SIGN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e0ee"/></linearGradient>
<linearGradient id="GLS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
<filter id="EMB" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.1" flood-color="#000" flood-opacity=".55"/><feDropShadow dx="0" dy="-.6" stdDeviation=".3" flood-color="#fff" flood-opacity=".5"/></filter>
<filter id="NZlin"><feTurbulence type="fractalNoise" baseFrequency="1.4 .08" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0"/></filter>
<filter id="NZbrush"><feTurbulence type="fractalNoise" baseFrequency=".04 1.6" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0"/></filter>
<filter id="NZleather"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .6 0"/></filter>`;
  const cache = {};
  function svg(key) {
    const c = C[key] || C.star, g = G[key] || G.star;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 62 62"><defs>${DEFS}<clipPath id="cp"><rect width="56" height="56" rx="13"/></clipPath>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>
<radialGradient id="gw" cx="28" cy="60" r="34" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${c[0]}" stop-opacity=".9"/><stop offset="1" stop-color="${c[0]}" stop-opacity="0"/></radialGradient></defs>
<rect x="-1" y="1.5" width="58" height="58" rx="14" fill="#000" opacity=".35"/>
<g clip-path="url(#cp)"><rect width="56" height="56" fill="url(#bg)"/><rect width="56" height="56" filter="url(#NZ${c[3]})" opacity=".18"/><rect width="56" height="56" fill="url(#gw)"/>
<g filter="url(#EMB)">${g}</g><path d="M-2-2H58V21Q28 31-2 21Z" fill="url(#GLS)"/></g>
<rect x=".7" y=".7" width="54.6" height="54.6" rx="12.4" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1"/><rect x="-.4" y="-.4" width="56.8" height="56.8" rx="13.4" fill="none" stroke="rgba(0,0,0,.6)" stroke-width=".9"/></svg>`;
  }
  // weak or software-drawn screens: same icon without the noise texture and emboss filters (they are slow to draw there)
  const lite = () => !!(document.body && document.body.classList.contains('fx-lite')) || !!(window.TCBoot && TCBoot.weak && TCBoot.weak());
  const plain = (t) => t.replace(/<rect width="56" height="56" filter="url\(#NZ[a-z]+\)" opacity="\.18"\/>/, '').replace('<g filter="url(#EMB)">', '<g>');
  window.TCRIcon = (key) => { const L = lite(), k = (L ? 'L:' : '') + key; return cache[k] || (cache[k] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(L ? plain(svg(key)) : svg(key))); };
  window.TCRIcon.keys = Object.keys(C);
})();
