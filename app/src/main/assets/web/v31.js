(function() {
  var W = ":is(.jbwave,.jbeq,.jbaur,.jbdots,#mpfx,canvas)";
  var css = "#tcbar,#tcmpv .jbpill{isolation:isolate}html body #tcbar " + W + ",html body #tcmpv .jbpill " + W + "{z-index:-1!important;pointer-events:none!important}";
  var st = document.createElement("style");
  st.id = "tcv31";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
