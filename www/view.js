/* Hadija & Fox Academy — планшет: вся страница крупнее, как на телефоне. Меняем только ширину страницы (viewport),
   поэтому высота, нажатия и перетаскивание считаются сами. На телефоне и в обычном браузере ничего не меняется. */
(function(){
"use strict";
var m = document.querySelector("meta[name=viewport]"), D = "width=device-width,initial-scale=1,viewport-fit=cover", was = "", t = 0;
function fit(){
  var w = window.innerWidth, h = window.innerHeight, o = w > h ? "l" : "p"; if (o === was) return; was = o;
  if (Math.min(w, h) < 600) return;
  var k = Math.min(w / 540, h / 780); if (k > 1.12) m.content = "width=" + Math.round(w / k) + ",viewport-fit=cover";
}
fit();
/* планшет повернули: сначала обычный размер, потом меряем заново */
window.addEventListener("resize", function(){ if ((window.innerWidth > window.innerHeight ? "l" : "p") === was || m.content === D) return; clearTimeout(t); m.content = D; t = setTimeout(function(){ was = ""; fit(); }, 120); });
})();
