/* Hadija & Fox Academy — мультики-загадки: чем рисуем. Поле всегда 400 в ширину, высота H зависит от экрана, G это земля. */
(function(){
"use strict";
var PI = Math.PI, D = window.Draw = {w:{}, g:null, H:700, G:500, T:0}, im = new Image();
D.ready = new Promise(function(ok){ im.onload = function(){ ok(true); }; im.onerror = function(){ ok(false); }; });
/* картинка Фокса нужна только здесь, грузим при первом показе */
D.load = function(){ if (!im.src) im.src = "img/film.webp"; return D.ready; };
function g(){ return D.g; }
var cl = D.cl = function(x){ return x < 0 ? 0 : x > 1 ? 1 : x; };
var ease = D.ease = function(x){ x = cl(x); return x * x * (3 - 2 * x); };
D.back = function(x){ x = cl(x); return x <= 0 ? 0 : 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); };
var mix = D.mix = function(a, b, k){ return a + (b - a) * k; };
var sn = D.sn = function(f, p){ return Math.sin(D.T * f * 2 * PI + (p || 0)); };
D.grad = function(y0, y1, a){ var q = g().createLinearGradient(0, y0, 0, y1); a.forEach(function(c, i){ q.addColorStop(i / (a.length - 1), c); }); return q; };
var ell = D.ell = function(x, y, a, b, c, r){ var q = g(); q.fillStyle = c; q.beginPath(); q.ellipse(x, y, Math.max(0, a), Math.max(0, b), r || 0, 0, 7); q.fill(); };
var box = D.box = function(x, y, w, h, r, c){ var q = g(); q.fillStyle = c; q.beginPath(); q.roundRect(x, y, w, h, r); q.fill(); };
var path = D.path = function(c, f, w){ var q = g(); q.beginPath(); f(q); if (w){ q.strokeStyle = c; q.lineWidth = w; q.lineCap = q.lineJoin = "round"; q.stroke(); } else { q.fillStyle = c; q.fill(); } };
var at = D.at = function(x, y, s, r, f){ var q = g(); q.save(); q.translate(x, y); if (r) q.rotate(r); q.scale(s, s); f(); q.restore(); };
var text = D.text = function(t, x, y, s, c, o){ var q = g(); q.font = "900 " + s + "px ui-rounded,'SF Pro Rounded',Nunito,system-ui,sans-serif"; q.textAlign = "center"; q.textBaseline = "middle"; if (o){ q.lineJoin = "round"; q.lineWidth = s * .24; q.strokeStyle = o; q.strokeText(t, x, y); } q.fillStyle = c; q.fillText(t, x, y); };
D.shadow = function(x, y, w){ ell(x, y, w, w * .16, "#0000002e"); };

/* ---------- Фокс: те же части, что в заставке ---------- */
var A = {ftor:[0,362,198,236,117,487,319,381],flegl:[423,362,95,184,119,743,154,297],flegr:[522,362,97,184,288,743,157,296],fhead:[458,0,337,290,0,41,544,468],ftail:[733,362,146,175,0,346,235,283],farmr:[883,362,60,169,396,570,97,273],farml:[947,362,63,167,59,573,102,270],fearl:[104,602,104,155,25,0,167,250],fearr:[212,602,95,148,344,1,153,238],flid:[509,602,187,79,136,239,301,127]};
function part(n){ var a = A[n]; g().drawImage(im, a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]); }
function rot(px, py, r, f){ var q = g(); q.save(); q.translate(px, py); q.rotate(r); q.translate(-px, -py); f(); q.restore(); }
/* p: al, ar руки (0 вниз), head, mood: "" | "sad" | "wow" */
D.fox = function(x, y, h, p){
  var q = g(), s = h / 1036, tal = .12 * sn(1.2), nod = (p.head || 0) + .03 * sn(.5), b = 1 + .01 * sn(.8);
  q.save(); q.translate(x, y); q.scale(s, s * b); q.translate(-275, -1036);
  q.save(); q.translate(250, 850); q.rotate(tal); q.scale(1.45, 1.45); q.translate(-187, -542); part("ftail"); q.restore();
  part("flegl"); part("flegr");
  rot(140, 606, p.al || .1, function(){ part("farml"); }); rot(410, 606, -(p.ar || .1), function(){ part("farmr"); });
  part("ftor");
  rot(275, 500, nod, function(){
    var e = p.mood === "sad" ? -.32 : .05 * sn(.7); rot(110, 170, e, function(){ part("fearl"); }); rot(440, 170, -e, function(){ part("fearr"); }); part("fhead");
    if (D.T % 3.7 < .13) part("flid");
    if (p.mood){ /* грустный или удивлённый рот поверх улыбки */
      ell(278, 418, 116, 54, "#fdf6ee");
      if (p.mood === "sad"){ path("#4a2413", function(c){ c.moveTo(228, 440); c.quadraticCurveTo(278, 392, 328, 440); }, 12); path("#5a2c14", function(c){ c.moveTo(130, 222); c.lineTo(196, 188); c.moveTo(424, 222); c.lineTo(358, 188); }, 16); var w = (D.T * .8) % 1; ell(498, 230 + w * 90, 13 * (1 - w * .4), 19 * (1 - w * .4), "#8fdcff"); }
      else { ell(278, 420, 28, 36, "#5a1f1a"); ell(278, 438, 18, 14, "#f0776c"); }
    }
  });
  q.restore();
};

/* ---------- лесные звери ----------
   o: k вид, x, y ступни, s размер, d куда смотрит (1 вправо), al/ar руки, mood, walk 0..1 */
var KIND = {
 raccoon:{c:"#8b93a8", c2:"#5d6478", m:"#f3f0ea", sh:"#3aa7a0"}, bear:{c:"#a86b3c", c2:"#7f4b25", m:"#e9c79b", sh:"#d8504d"},
 hare:{c:"#e9e4ee", c2:"#c6bdd2", m:"#ffffff", sh:"#5b8def"}, cat:{c:"#f3a64b", c2:"#d37f22", m:"#fff1dc", sh:"#7b4fd6"},
 pig:{c:"#ffb3c1", c2:"#f08aa0", m:"#ff97ac", sh:"#3f9fd0"}, frog:{c:"#7cc95a", c2:"#549a38", m:"#c9efa5", sh:"#e07a3a"},
 panda:{c:"#ffffff", c2:"#34313f", m:"#ffffff", sh:"#e0559a"}, beaver:{c:"#a56a3e", c2:"#6f4224", m:"#e7c49c", sh:"#f2b02e"}, hog:{c:"#d9b18a", c2:"#6d4a35", m:"#f6ddc0", sh:"#2fa06a"}
};
D.KIND = KIND;
function ears(k, z){
  if (k === "hare"){ [-1, 1].forEach(function(i){ at(i * 14, -30, 1, i * .16 + .04 * sn(.7, i), function(){ ell(0, -26, 10, 32, z.c); ell(0, -24, 5, 23, "#ffb9c9"); }); }); return; }
  if (k === "cat" || k === "raccoon" || k === "pig"){ [-1, 1].forEach(function(i){ path(z.c2, function(q){ q.moveTo(i * 34, -14); q.quadraticCurveTo(i * 38, -44, i * 29, -48); q.quadraticCurveTo(i * 12, -42, i * 8, -32); }); path(k === "raccoon" ? "#f3f0ea" : "#ffc7c7", function(q){ q.moveTo(i * 29, -20); q.quadraticCurveTo(i * 32, -36, i * 27, -40); q.quadraticCurveTo(i * 17, -36, i * 14, -30); }); }); return; }
  if (k === "frog"){ [-1, 1].forEach(function(i){ ell(i * 19, -32, 15, 15, z.c); }); return; }
  if (k === "hog"){ for (var j = -7; j <= 7; j++) at(0, 0, 1, j * .24, function(){ path(j % 2 ? "#6d4a35" : "#87604a", function(q){ q.moveTo(-9, -28); q.lineTo(0, -53); q.lineTo(9, -28); }); }); }
  [-1, 1].forEach(function(i){ ell(i * 28, -28, 13, 13, z.c2); ell(i * 28, -27, 7, 7, k === "panda" ? "#34313f" : z.m); });
}
var head = D.head = function(k, mood){
  var z = KIND[k], q = g(), bl = (D.T + k.length * .7) % 3.3 < .12, fy = k === "frog" ? -30 : -4, gap = k === "frog" ? 19 : 15;
  ears(k, z); var f = q.createRadialGradient(-12, -16, 6, 0, 0, 46); f.addColorStop(0, "#ffffff"); f.addColorStop(.35, z.c); f.addColorStop(1, z.c); ell(0, 0, 41, 37, z.c); q.globalAlpha = .35; ell(0, 0, 41, 37, f); q.globalAlpha = 1;
  if (k === "raccoon"){ ell(-19, -1, 20, 13, "#3d4356", -.35); ell(19, -1, 20, 13, "#3d4356", .35); path("#f3f0ea", function(c){ c.moveTo(-32, -16); c.quadraticCurveTo(-18, -24, -5, -13); c.moveTo(32, -16); c.quadraticCurveTo(18, -24, 5, -13); }, 6); }
  if (k === "panda"){ ell(-16, -3, 13, 16, "#34313f", .4); ell(16, -3, 13, 16, "#34313f", -.4); }
  if (k === "cat") path(z.c2, function(c){ c.moveTo(0, -35); c.lineTo(0, -24); c.moveTo(-10, -33); c.lineTo(-8, -24); c.moveTo(10, -33); c.lineTo(8, -24); }, 4);
  ell(0, 15, k === "frog" ? 30 : 21, k === "pig" ? 11 : 15, z.m);
  ell(-29, 12, 7, 5, "#ff7f7f55"); ell(29, 12, 7, 5, "#ff7f7f55");
  [-1, 1].forEach(function(i){
    if (bl){ path("#2b2136", function(c){ c.moveTo(i * gap - 7, fy); c.quadraticCurveTo(i * gap, fy + 4, i * gap + 7, fy); }, 3); return; }
    var big = mood === "wow" ? 11 : 9.5; ell(i * gap, fy, big, big + 1.5, "#fff"); ell(i * gap + 2.5, fy + 1, 5.6, 6.6, "#2b2136"); ell(i * gap + 4.3, fy - 1.6, 2, 2, "#fff");
    if (mood === "sly") path(k === "raccoon" ? "#3d4356" : z.c, function(c){ c.moveTo(i * gap - 12, fy - 13); c.lineTo(i * gap + 12, fy - 13); c.lineTo(i * gap + 12, fy - 3 + i * -2); c.lineTo(i * gap - 12, fy - 3 + i * 2); });
    if (mood === "mad") path("#3a2016", function(c){ c.moveTo(i * (gap + 9), fy - 17); c.lineTo(i * (gap - 8), fy - 9); }, 5);
  });
  if (k === "pig"){ ell(-6, 14, 2.6, 4, "#c4526c"); ell(6, 14, 2.6, 4, "#c4526c"); } else if (k !== "frog") ell(0, 7, 6.5, 4.6, "#2b2136");
  var my = k === "pig" ? 27 : 18;
  if (mood === "mad") path("#3a2016", function(c){ c.moveTo(-9, my + 5); c.quadraticCurveTo(0, my - 4, 9, my + 5); }, 3.4);
  else if (mood === "wow") ell(0, my + 2, 5, 7, "#7a2430");
  else if (mood === "sly") path("#2b2136", function(c){ c.moveTo(-8, my + 1); c.quadraticCurveTo(4, my + 7, 13, my - 4); }, 3);
  else if (k === "beaver"){ path("#2b2136", function(c){ c.moveTo(-10, my - 3); c.quadraticCurveTo(0, my + 4, 10, my - 3); }, 3); box(-6, my, 12, 10, 2, "#fff"); path("#cbbfae", function(c){ c.moveTo(0, my + 1); c.lineTo(0, my + 9); }, 1.5); }
  else path("#8a2b36", function(c){ c.moveTo(-10, my - 2); c.quadraticCurveTo(0, my + 1, 10, my - 2); c.quadraticCurveTo(6, my + 10, 0, my + 10); c.quadraticCurveTo(-6, my + 10, -10, my - 2); });
};
function limb(x, y, a, len, w, c, hand){ var hx = x + Math.sin(a) * len, hy = y + Math.cos(a) * len; path(c, function(q){ q.moveTo(x, y); q.lineTo(hx, hy); }, w); ell(hx, hy, w * .62, w * .62, hand); return [hx, hy]; }
D.beast = function(o){
  var z = KIND[o.k], q = g(), d = o.d || 1, s = o.s || 1, w = o.walk ? Math.sin(D.T * 11) : 0, fat = o.k === "bear" || o.k === "panda" ? 1.16 : 1;
  var up = o.walk ? Math.abs(w) * 4 : 1.2 * sn(.6, o.x);
  D.shadow(o.x, o.y, 40 * s);
  q.save(); q.translate(o.x, o.y); q.scale(s * d, s);
  if (o.k === "raccoon") at(-24, -40, 1, -.5 + .12 * sn(.9), function(){ [0, 1, 2, 3, 4].forEach(function(i){ ell(-10 - i * 11, -i * 5, 14 - i, 13 - i, i % 2 ? "#3d4356" : "#9aa2b6"); }); });
  if (o.k === "beaver") at(-34, -26, 1, -.5 + .1 * sn(1), function(){ ell(-14, 0, 27, 14, "#5b3620"); path("#7d4f30", function(c){ for (var i = -30; i < 10; i += 9){ c.moveTo(i, -8); c.lineTo(i + 6, 8); } }, 2); });
  if (o.k === "cat") path(z.c, function(c){ c.moveTo(-24, -36); c.quadraticCurveTo(-62, -36, -52, -74 + 6 * sn(.9)); }, 11);
  limb(-13, -24, w * .5, 18, 17, z.c2, z.c2); limb(13, -24, -w * .5, 18, 17, z.c2, z.c2);
  q.translate(0, -up);
  var bk = limb(-24 * fat, -86, -(o.al == null ? .35 - w * .4 : o.al), 42, 15, z.sh, z.c);
  ell(0, -56, 33 * fat, 42, z.c); q.save(); q.beginPath(); q.ellipse(0, -56, 33 * fat, 42, 0, 0, 7); q.clip(); box(-50, -110, 100, 76, 0, z.sh); box(-50, -46, 100, 7, 0, "#ffffff40"); q.restore();
  at(0, -122, 1, (o.tilt || 0) + .03 * sn(.55, o.x), function(){ head(o.k, o.mood); });
  limb(24 * fat, -86, o.ar == null ? .35 + w * .4 : o.ar, 42, 15, z.sh, z.c);
  q.restore();
};
/* где сейчас передняя рука зверя */
D.paw = function(o, a){ var s = o.s || 1, d = o.d || 1, f = o.k === "bear" ? 1.16 : 1; return [o.x + d * s * (24 * f + Math.sin(a) * 46), o.y + s * (-86 + Math.cos(a) * 46)]; };

/* ---------- деньги и вещи ---------- */
D.note = function(x, y, n, o){ o = o || {}; at(x, y, o.s || 1, o.r || 0, function(){
  var c = o.fake ? ["#f79bb5", "#b8325f"] : o.big ? ["#8fe0a0", "#23754a"] : ["#9cc9ff", "#2b5fb0"];
  box(-29, -16, 58, 34, 6, "#00000030"); box(-29, -18, 58, 34, 6, "#fff"); box(-26, -15, 52, 28, 4, c[0]); ell(-13, -1, 9, 9, "#ffffff90"); at(-13, -1, .19, 0, function(){ D.head(o.fake ? "raccoon" : "bear", o.fake ? "sly" : ""); }); text(n, 11, 0, n > 99 ? 16 : 19, c[1]);
  if (o.cross) { D.g.globalAlpha = o.cross; path("#e5263a", function(q){ q.moveTo(-32, -19); q.lineTo(32, 17); q.moveTo(32, -19); q.lineTo(-32, 17); }, 7); D.g.globalAlpha = 1; }
}); };
D.fan = function(x, y, n, s, v){ for (var i = 0; i < n; i++) D.note(x + (i - (n - 1) / 2) * 9 * s, y - Math.abs(i - (n - 1) / 2) * -3 * s, v, {s:s, r:(i - (n - 1) / 2) * .13}); };
D.honey = function(x, y, s, tag){ at(x, y, s, 0, function(){ box(-20, -26, 40, 46, 13, "#f5a21c"); box(-15, -14, 11, 28, 6, "#ffd36b"); box(-22, -36, 44, 13, 5, "#d94f57"); box(-14, -9, 32, 19, 5, "#fff6df"); text(tag || D.w.honey, 2, 1, tag ? 16 : D.w.honey.length > 3 ? 10.5 : 12, "#8a4a00"); }); };
D.sign = function(x, y, a, b, c, k){ if (k <= 0) return; at(x, y, k, 0, function(){ var q = D.g; q.font = "900 25px ui-rounded,'SF Pro Rounded',Nunito,system-ui,sans-serif"; var w = Math.max(q.measureText(a).width, b ? 74 : 0) + 30; box(-w / 2, -24, w, b ? 62 : 48, 16, "#00000035"); box(-w / 2, -28, w, b ? 62 : 48, 16, c || "#fff"); text(a, 0, b ? -10 : -3, 25, "#2a1b52"); if (b) text(b, 0, 16, 14, "#2a1b52"); }); };
D.star = function(x, y, r, c, a){ at(x, y, 1, a || 0, function(){ path(c, function(q){ for (var i = 0; i < 10; i++){ var u = i * PI / 5 - PI / 2, k = i % 2 ? r * .46 : r; q.lineTo(Math.cos(u) * k, Math.sin(u) * k); } }); }); };
D.confetti = function(k){ if (k <= 0 || k >= 1) return; for (var i = 0; i < 34; i++){ var a = i * 2.4, r = (70 + i * 7 % 150) * (1 - Math.pow(1 - k, 3)); D.g.globalAlpha = 1 - k * k; D.star(200 + Math.cos(a) * r, D.H * .36 + Math.sin(a) * r * .9 + 190 * k * k, 6 + i % 4 * 2, ["#ffd34d", "#ff7fb0", "#7fe3ff", "#8dff9e"][i % 4], k * 6 + i); } D.g.globalAlpha = 1; };
D.cloud = function(x, y, s, c){ at(x, y, s, 0, function(){ path(c, function(q){ [[0, 0, 24], [26, -10, 28], [56, -2, 22], [-20, 5, 15], [78, 5, 14]].forEach(function(c){ q.moveTo(c[0] + c[2], c[1]); q.arc(c[0], c[1], c[2], 0, 7); }); q.rect(-20, 2, 98, 18); }); }); };
D.tree = function(x, y, s, a, b){ at(x, y, s, 0, function(){ box(-7, -44, 14, 46, 4, "#6b4030"); ell(0, -78, 38, 40, a); ell(-22, -58, 26, 26, a); ell(22, -60, 27, 27, a); ell(-10, -90, 18, 16, b); ell(20, -68, 12, 11, b); }); };
D.mixc = function(a, b, k){ function h(c, i){ return parseInt(c.substr(1 + i * 2, 2), 16); } return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(mix(h(a, i), h(b, i), k)); }).join(",") + ")"; };
})();
