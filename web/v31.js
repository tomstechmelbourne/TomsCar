/* Tom's Car 0.9.31 (#351) — the music wave sits behind every button, text and the disc in the music bar (all wave styles).
   The bar is its own layer (isolation) and the wave goes to the back of it (z-index -1): above the bar colour, under everything else. */
(function () {
  var W = ':is(.jbwave,.jbeq,.jbaur,.jbdots,#mpfx,canvas)';
  var css = '#tcbar,#tcmpv .jbpill{isolation:isolate}' +
    'html body #tcbar ' + W + ',html body #tcmpv .jbpill ' + W + '{z-index:-1!important;pointer-events:none!important}';
  var st = document.createElement('style'); st.id = 'tcv31'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
})();
