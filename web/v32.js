/* Tom's Car 0.9.32 — look fixes:
   #366 the "Tìm trong Cài Đặt" hint is bright and easy to read;
   #371 the music / radio / podcast panel: the sub-tabs are a thin text row (orange + underline = chosen, one line, slide sideways),
        rows on a calm dark grey, the playing row has an orange ring, the panel itself a calm dark slate. */
(function () {
  var Q = 'html body:not(#a):not(#b):not(#c)';
  var css =
    Q + ' .setscr input[aria-label="Tìm trong Cài Đặt"]::placeholder{color:#F2F8FB!important;opacity:1!important;font-weight:700}' +
    Q + '.sb-light .setscr input[aria-label="Tìm trong Cài Đặt"]::placeholder,' + Q + '.sb-sam .setscr input[aria-label="Tìm trong Cài Đặt"]::placeholder{color:#3A4650!important}' +
    Q + ' #tcmp{background:linear-gradient(180deg,rgba(38,51,63,var(--mpa,.92)),rgba(27,37,46,var(--mpa,.92)))!important}' +
    Q + ' #tcmp .mptabs{flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;gap:2px!important;padding:0 10px!important;margin:0 0 6px;border-bottom:1px solid rgba(255,255,255,.12);scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}' +
    Q + ' #tcmp .mptabs::-webkit-scrollbar{display:none}' +
    Q + ' #tcmp .mptab{flex-shrink:0;height:30px!important;padding:0 10px!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;border:0!important;border-bottom:3px solid transparent!important;color:rgba(255,255,255,.66)!important;font-size:12px!important;font-weight:700!important;white-space:nowrap}' +
    Q + ' #tcmp .mptab[aria-pressed="true"]{color:#FBB040!important;border-bottom-color:#FBB040!important}' +
    Q + ' #tcmp .mprow:not([data-flat="1"]){background:rgba(255,255,255,.055)!important;box-shadow:none!important}' +
    Q + ' #tcmp .mprow[data-cur="1"]{box-shadow:inset 0 0 0 2px #FBB040!important}' +
    Q + ' #tcmp .mprow span[style*="#8FC3D3"]{color:#B6C3CF!important}' +
    /* #368: an empty title line takes no room */
    Q + ' .mqwrap:has(> .mq:empty){display:none!important}';
  var st = document.createElement('style'); st.id = 'tcv32'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
})();
