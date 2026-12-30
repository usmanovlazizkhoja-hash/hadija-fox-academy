/* Hadija & Fox Academy — ещё пять мультиков-загадок: бревно, носки, куры и кролики, весы, рукопожатия.
   Устройство то же, что в toon.js: числа задач, рисунок draw(n, k, P, v), тексты [ru, uz, en, tg, kk]. */
(function(){
"use strict";
var D = window.Draw, mix = D.mix, sn = D.sn, box = D.box, ell = D.ell, path = D.path, ru = Toon.ru, up1 = Toon.up1;
function cl(x){ return D.cl(x); }
function sign(x, y, t, c, k){ D.sign(x, y, t, "", c, k); }
function quest(x, y){ D.text("?", x, y + 6 * sn(.6), 92, "#ffd34d", "#2a1b52"); }
function sky(a){ box(0, 0, 400, D.H, 0, D.grad(0, D.G, a)); }
function min(t){ return ru(t, "минута", "минуты", "минут"); }

/* ---------- бревно ---------- p части, t минут на распил; rev: известно всё время T, спрашиваем части */
function log(n, k, P, v){
  var G = D.G, H = D.H, i, W = 3, cuts = v.p - 1, L = 268, x0 = 22, y = G - 74, done = 0;
  sky(["#54c3e8", "#b9ecf2", "#fdf3c8"]); D.cloud(40 + 10 * sn(.03), 130, .9, "#fff"); D.cloud(270 + 10 * sn(.04), 190, .7, "#ffffffd0");
  ell(90, G + 40, 240, 150, "#8fd07a"); ell(340, G + 50, 230, 170, "#79c36c");
  [[24, 1.5], [88, 1.1], [320, 1.2], [378, 1.6]].forEach(function(t, i){ D.tree(t[0], G - 30, t[1], i % 2 ? "#3f9a63" : "#358a57", i % 2 ? "#62bb78" : "#52a96c"); });
  box(0, G - 34, 400, H, 0, D.grad(G - 34, H, ["#77c464", "#3b8f4d"])); path("#5fc3ea", function(q){ q.moveTo(0, G + 92); q.quadraticCurveTo(200, G + 58, 400, G + 96); q.lineTo(400, G + 150); q.quadraticCurveTo(200, G + 116, 0, G + 146); });
  [x0 + 50, x0 + L - 50].forEach(function(x){ path("#7a4a26", function(q){ q.moveTo(x - 22, G + 8); q.lineTo(x + 16, y + 6); q.moveTo(x + 22, G + 8); q.lineTo(x - 16, y + 6); }, 9); });
  if (n === W) done = Math.min(cuts, Math.max(0, (k - .7) / .75)); if (n > W) done = cuts;
  var gap = 7, s = L / v.p, sawing = n === 1 || n === 0 && v.rev;
  for (i = 0; i < v.p; i++){ var off = (i - (v.p - 1) / 2) * gap * D.ease(n > W ? 1 : done >= i + .9 || i === 0 ? done / cuts : done / cuts), x = x0 + i * s + off, w = s + .8; box(x, y - 27, w, 54, i === 0 || done > 0 ? 5 : 0, D.grad(y - 27, y + 27, ["#c08550", "#8a552b"])); path("#75451f", function(q){ q.moveTo(x + 8, y - 8); q.lineTo(x + w - 10, y - 8); q.moveTo(x + 14, y + 9); q.lineTo(x + w - 6, y + 9); }, 2);
    if (n > W && (v.rev || true)) D.text(i + 1, x + w / 2, y + 1, 22, "#fff", "#6b3d1b"); }
  ell(x0 + L + gap * (v.p - 1) / 2 * (done / cuts), y, 12, 27, "#f0c890"); ell(x0 + L + gap * (v.p - 1) / 2 * (done / cuts), y, 6, 15, "#d9a562");
  for (i = 1; i <= cuts; i++){ var on = n === W ? done >= i : false, cx = x0 + i * s; if (n === W && on){ path("#ff4f64", function(q){ q.moveTo(cx, y - 40); q.lineTo(cx, y + 34); }, 4); D.at(cx, y - 60, D.back((done - i) / .5 + .4), 0, function(){ ell(0, 0, 18, 18, "#ff4f64"); D.text(i, 0, 1, 20, "#fff"); }); } }
  var sx = n === W ? x0 + Math.min(cuts, Math.floor(done) + 1) * s : x0 + s, mv = sawing || n === W && done < cuts ? 13 * Math.sin(D.T * 11) : 0;
  if (n < W || done < cuts) D.at(sx + mv, y - 34, 1, 0, function(){ box(-54, -8, 108, 17, 3, "#e3e8f2"); path("#aab3c6", function(q){ for (var i = -52; i < 52; i += 8){ q.moveTo(i, 9); q.lineTo(i + 4, 15); q.lineTo(i + 8, 9); } }); box(46, -18, 24, 30, 9, "#e2543f"); });
  if (sawing) for (i = 0; i < 7; i++){ var u = (D.T * 1.6 + i / 7) % 1; ell(sx + (i - 3) * 9 * u, y + 30 + 40 * u, 3 * (1 - u) + 1, 3 * (1 - u) + 1, "#f0c890"); }
  D.beast({k:"beaver", x:n >= W ? 352 : Math.min(340, sx + 104), y:G + 34, s:1, d:-1, ar:n > W ? 2.4 + .3 * sn(2) : 1.5 + mv * .012, mood:""});
  if (n === 0) sign(150, G - 200, v.rev ? v.T + " " + D.w.minS : v.p + " " + D.w.pieces, "#ffd34d", D.back(P(0, 1.4, .5)));
  if (n === 1) sign(150, G - 200, "1 ✂ = " + v.t + " " + D.w.minS, "#fff", D.back(P(1, .6, .5)));
  if (n === 2) quest(120, G - 190);
  if (n > W){ D.confetti(cl((k - .8) / 2.4)); sign(200, G - 200, v.rev ? cuts + " + 1 = " + v.p : cuts + " × " + v.t + " = " + v.a, "#ffd34d", 1.2 * D.back(P(W + 1, .5, .5))); }
  else if (n === W && v.rev) sign(200, G - 200, v.T + " : " + v.t + " = " + cuts, "#fff", D.back(P(W, .3, .5)));
}

/* ---------- носки ---------- c цветов; red: нужна именно красная пара, m сколько каждого цвета */
var SOCK = ["#ef4d5f", "#4a8cff", "#ffc93d"];
function sock(x, y, s, c, r){ D.at(x, y, s, r || 0, function(){ path(c, function(q){ q.moveTo(-11, -30); q.lineTo(11, -30); q.lineTo(12, 2); q.quadraticCurveTo(34, 6, 34, 18); q.quadraticCurveTo(33, 29, 18, 29); q.lineTo(-2, 29); q.quadraticCurveTo(-13, 26, -12, 10); q.closePath(); }); box(-13, -38, 26, 13, 5, "#fff"); path("#ffffff90", function(q){ q.moveTo(-10, -12); q.lineTo(10, -12); q.moveTo(-11, -3); q.lineTo(11, -3); }, 4); }); }
function socks(n, k, P, v){
  var G = D.G, H = D.H, i, W = 3, light = n >= W ? 1 : n === 0 ? 1 - .72 * P(0, 2, .7) : .28, q = D.g;
  sky(["#6a55b8", "#8f6fce", "#b793de"]); for (i = 0; i < 6; i++) box(i * 80 - 10, 0, 34, G, 0, "#ffffff12");
  box(250, 120, 104, 120, 12, "#f4e6c8"); box(259, 129, 86, 102, 6, D.grad(129, 231, ["#1b1a55", "#4a3a92"])); ell(318, 158, 13, 13, "#fff3c4"); ell(324, 154, 11, 11, "#1f1c5a"); path("#f4e6c8", function(q){ q.moveTo(302, 129); q.lineTo(302, 231); q.moveTo(259, 180); q.lineTo(345, 180); }, 5);
  box(0, G - 6, 400, H, 0, D.grad(G - 6, H, ["#a8653c", "#6b3b25"])); ell(200, G + 44, 170, 34, "#e8697d"); ell(200, G + 42, 148, 27, "#f58b9b");
  /* комод */
  box(205, G - 148, 170, 160, 12, "#c98648"); box(215, G - 74, 150, 32, 7, "#dd9d5c"); box(215, G - 36, 150, 32, 7, "#dd9d5c"); ell(290, G - 58, 6, 6, "#7a4a22"); ell(290, G - 20, 6, 6, "#7a4a22");
  box(215, G - 134, 150, 52, 7, "#7a4a22"); for (i = 0; i < 8; i++) sock(232 + i * 17, G - 128 + (i % 2) * 5, .5, SOCK[i % v.c], (i % 3 - 1) * .4); box(207, G - 112, 166, 34, 7, "#dd9d5c"); ell(290, G - 95, 6, 6, "#7a4a22");
  var arm = n === 1 ? 1.35 + .25 * sn(1.4) : n >= W ? 1.1 : .35;
  D.beast({k:"cat", x:128, y:G + 26, s:1.12, d:1, ar:arm, mood:n === 2 ? "wow" : "", tilt:n === 1 ? .07 * sn(.8) : 0});
  if (light < 1){ q.globalAlpha = 1 - light; box(0, 0, 400, H, 0, "#120a33"); q.globalAlpha = 1; [111, 145].forEach(function(x){ if (n > 0 || light < .5){ ell(x + 1, G - 115, 9, 11, "#fff6a8"); ell(x + 4, G - 114, 4.5, 6.5, "#2b2136"); } }); }
  if (n === 0){ var a = D.back(P(0, .6, .5)) * (1 - P(0, 2.2, .4)); for (i = 0; i < v.c; i++) sock(200 + (i - (v.c - 1) / 2) * 62, G - 216, 1.1 * a, SOCK[i], .1 * sn(.6, i)); if (v.red && a > 0) for (i = 0; i < 2; i++) sign(200 + (i - .5) * 62, G - 156, "× " + v.m, "#fff", a * .8); }
  if (n === 1 && k > 1){ for (i = 0; i < 3; i++){ var u = cl((k - 1 - i * .7) / .6); if (u > 0) D.at(mix(250, 60 + i * 60, D.ease(u)), mix(G - 110, G - 210, D.ease(u)), .9, 0, function(){ sock(0, 0, 1, "#564a86"); D.text("?", 4, 0, 24, "#cfc4ff"); }); } }
  if (n === 2){ quest(200, G - 205); if (v.red){ sock(90, G - 208, .9, SOCK[0]); sock(312, G - 208, .9, SOCK[0]); } }
  if (n >= W){
    /* сначала самый невезучий случай, потом решающий носок */
    var bad = v.red ? v.m : v.c, list = [], need = v.a; for (i = 0; i < need; i++) list.push(i < bad ? v.red ? 1 : i : 0);
    var step = Math.min(60, 350 / need), sc = Math.min(1, step / 46);
    list.forEach(function(c, i){ var late = i >= bad, u = late ? P(W + 1, .4 + (i - bad) * .5, .5) : P(W, .5 + i * .35, .5); if (u > 0){ var x = 200 + (i - (need - 1) / 2) * step, pair = n > W && k > 1.4 + (need - bad) * .4 && (c === 0) ; sock(x, G - 216 - (pair ? 6 + 6 * Math.abs(sn(1)) : 0), sc * D.back(u), SOCK[c]); D.text(i + 1, x, G - 164, 19 * Math.min(1, u + .2), "#fff", "#2a1b52"); } });
    if (n > W) D.confetti(cl((k - 1.6) / 2.4));
  }
}

/* ---------- куры и кролики ---------- h голов, l ног, r кроликов; ask r или c (куры) */
function boots(x, y, c){ box(x - 6, y - 22, 12, 20, 4, c); box(x - 6, y - 9, 19, 11, 5, c); box(x - 7, y - 24, 14, 6, 3, "#ffffff70"); }
function hen(x, y, s){ D.at(x, y, s, .04 * sn(.7, x), function(){ [[-9, -34], [1, -38], [11, -33]].forEach(function(c){ ell(c[0], c[1], 7, 9, "#e8404f"); }); ell(0, 0, 30, 32, "#fff"); ell(0, 34, 30, 22, "#fff"); path("#ffb021", function(q){ q.moveTo(-9, 2); q.lineTo(9, 2); q.lineTo(0, 15); }); ell(0, 19, 6, 8, "#e8404f"); [-1, 1].forEach(function(i){ ell(i * 12, -7, 5.5, 6.5, "#2b2136"); ell(i * 12 + 2, -9, 2, 2, "#fff"); }); }); }
function farm(n, k, P, v){
  var G = D.G, H = D.H, i, W = 3, fy = G - 30, s = 372 / v.h, q = D.g;
  sky(["#49b6f2", "#a9e2fa", "#fff3c4"]); ell(330, 150, 32, 32, "#ffd84a"); D.cloud(40 + 10 * sn(.03), 150, .9, "#fff"); ell(80, G + 20, 230, 160, "#97d77c"); ell(340, G + 30, 230, 180, "#83cb6c");
  D.at(90, G - 118, .85, 0, function(){ box(-60, -70, 120, 90, 0, "#d9523f"); path("#a93a30", function(q){ q.moveTo(-74, -66); q.lineTo(0, -122); q.lineTo(74, -66); }); path("#fff", function(q){ q.moveTo(-70, -66); q.lineTo(0, -118); q.lineTo(70, -66); }, 7); box(-20, -36, 40, 56, 3, "#7a2a22"); path("#fff", function(q){ q.moveTo(-20, -36); q.lineTo(20, 20); q.moveTo(20, -36); q.lineTo(-20, 20); }, 4); });
  box(0, fy - 20, 400, H, 0, D.grad(fy, H, ["#74c862", "#3b9149"]));
  var show = n > W ? P(W + 1, .3, .8) : 0, per = [], legs = [], x;
  for (i = 0; i < v.h; i++){ var rb = (i * 3 + 1) % v.h < v.r; per.push(rb); }
  /* ровно r кроликов */ var c = per.filter(Boolean).length; for (i = 0; c !== v.r; i++){ if (c < v.r && !per[i]){ per[i] = true; c++; } else if (c > v.r && per[i]){ per[i] = false; c--; } }
  for (i = 0; i < v.h; i++){ x = 14 + s * (i + .5); var sc = Math.min(1, s / 74), hop = 3 * Math.abs(sn(.8, i)), y = fy - 98 - hop - 18 * show;
    if (show > 0){ if (per[i]) D.at(x, y - 4, sc, 0, function(){ D.head("hare", ""); }); else hen(x, y, sc); }
    if (show < 1){ q.globalAlpha = 1 - show; ell(x, y + 6, 27 * sc, 30 * sc, "#4b3a78"); [-1, 1].forEach(function(j){ ell(x + j * 10 * sc, y, 7 * sc, 8 * sc, "#fff"); ell(x + j * 10 * sc + 2 * sn(.3, i), y + 1, 3.5 * sc, 4.5 * sc, "#2b2136"); }); q.globalAlpha = 1; } }
  /* забор */
  for (i = 0; i < 14; i++) path(i % 2 ? "#e3a35f" : "#d8954f", function(q){ var x = i * 29 - 3; q.moveTo(x, fy + 6); q.lineTo(x, fy - 74); q.lineTo(x + 13, fy - 88); q.lineTo(x + 26, fy - 74); q.lineTo(x + 26, fy + 6); }); box(0, fy - 58, 400, 10, 0, "#b87738"); box(0, fy - 18, 400, 10, 0, "#b87738");
  /* сапоги под забором; в решении видно, где чьи */
  var ls = (374 - (n > W ? 0 : 0)) / v.l, extra = n >= W; for (i = 0; i < v.l; i++){ var more = extra && i >= v.h * 2, ju = more ? 5 * Math.abs(sn(1.2, i)) : 0; boots(14 + ls * (i + .5) - 3, fy + 32 - ju, more ? "#ff8a2b" : "#3f7de0"); }
  if (n === 0) return;
  if (n === 1){ sign(110, G - 236, v.h + " " + D.w.heads, "#fff", D.back(P(1, .4, .5))); sign(286, G - 236, v.l + " " + D.w.legs, "#ffd34d", D.back(P(1, 2, .5))); }
  if (n === 2){ quest(200, G - 226); }
  if (n === W){ sign(200, G - 236, v.h + " × 2 = " + v.h * 2, "#9cc9ff", D.back(P(W, 1.5, .5))); }
  if (n === W + 1){ sign(200, G - 236, v.l + " − " + v.h * 2 + " = " + (v.l - v.h * 2) + ",   " + (v.l - v.h * 2) + " : 2 = " + v.r, "#ffd34d", D.back(P(W + 1, .5, .5))); D.confetti(cl((k - 2.4) / 2.4)); }
}

/* ---------- весы ---------- g арбузов весят как p ананасов, ананас как y яблок */
function melon(x, y, s){ D.at(x, y, s, 0, function(){ ell(0, 0, 34, 30, "#2f9b4e"); [-22, -8, 8, 22].forEach(function(i){ path("#1c6e37", function(q){ q.moveTo(i * .5, -28); q.quadraticCurveTo(i * 1.5, 0, i * .5, 28); }, 4); }); ell(-12, -12, 7, 5, "#ffffff40"); }); }
function pine(x, y, s){ D.at(x, y, s, 0, function(){ [-1, 0, 1].forEach(function(i){ path("#3fa856", function(q){ q.moveTo(-6, -18); q.quadraticCurveTo(i * 22 - 4, -34, i * 18, -46); q.quadraticCurveTo(i * 8 + 8, -30, 6, -18); }); }); ell(0, 2, 18, 23, "#f5b52b"); path("#c98412", function(q){ for (var i = -1; i < 2; i++){ q.moveTo(-14, i * 11 - 4); q.lineTo(12, i * 11 + 9); q.moveTo(14, i * 11 - 4); q.lineTo(-12, i * 11 + 9); } }, 2); }); }
function apple(x, y, s){ D.at(x, y, s, 0, function(){ ell(-5, 0, 11, 12, "#ef3f4e"); ell(5, 0, 11, 12, "#ef3f4e"); path("#6b4030", function(q){ q.moveTo(0, -10); q.lineTo(2, -17); }, 3); ell(7, -15, 6, 3, "#5cc05a", -.4); ell(-7, -4, 3, 4, "#ffffff80"); }); }
function row(f, n, x, y, s, step, max){ for (var i = 0; i < n; i++){ var r = Math.floor(i / max), c = Math.min(n - r * max, max); f(x + (i % max - (c - 1) / 2) * step, y - r * step * .9, s); } }
function scale(x, y, s, tip, left, right){ D.at(x, y, s, 0, function(){
  path("#7c5bd0", function(q){ q.moveTo(-34, 0); q.quadraticCurveTo(0, -10, 0, -56); q.quadraticCurveTo(0, -10, 34, 0); }); box(-44, -5, 88, 12, 6, "#5a3fae"); box(-5, -96, 10, 90, 4, "#7c5bd0");
  D.g.save(); D.g.translate(0, -92); D.g.rotate(tip); box(-112, -5, 224, 10, 5, "#ffd34d"); ell(0, 0, 11, 11, "#f0a81c"); D.g.restore();
  [[-1, left], [1, right]].forEach(function(z){ var px = z[0] * 104 * Math.cos(tip), py = -92 + z[0] * 104 * Math.sin(tip); path("#fff", function(q){ q.moveTo(px, py); q.lineTo(px - 46, py + 46); q.moveTo(px, py); q.lineTo(px + 46, py + 46); }, 2.5); D.g.save(); D.g.translate(px, py + 44); z[1](); path("#fff1cf", function(q){ q.moveTo(-54, 0); q.lineTo(54, 0); q.quadraticCurveTo(46, 20, 0, 20); q.quadraticCurveTo(-46, 20, -54, 0); }); D.g.restore(); });
}); }
function scales(n, k, P, v){
  var G = D.G, H = D.H, W = 3, one = v.p / v.g, i;
  sky(["#ff9a76", "#ffc78a", "#ffeabf"]); for (i = 0; i < 5; i++){ box(i * 100 - 20, 0, 50, G, 0, "#ffffff1f"); }
  box(0, G - 20, 400, H, 0, D.grad(G - 20, H, ["#c4703f", "#84431f"])); box(0, G - 28, 400, 16, 0, "#e79a5c"); for (i = 0; i < 6; i++) box(i * 80 - 30, G + 26, 3, H, 0, "#00000020");
  var wob = .02 * sn(.5);
  if (n === 0) scale(200, G - 24, 1.14, mix(-.22, 0, P(0, 1, 1.2)) + wob, function(){ row(melon, v.g, 0, -24, v.g > 1 ? .68 : 1, 46, 3); }, function(){ var c = P(0, 1, 1.2); if (c > 0) row(pine, v.p, 0, -24, v.p > 3 ? .62 : .8, 27, 4); });
  if (n === 1) scale(200, G - 24, 1.14, mix(-.2, 0, P(1, 1, 1.2)) + wob, function(){ pine(0, -24, 1); }, function(){ if (k > .8) row(apple, v.y, 0, -13, .85, 21, 4); });
  if (n === 2){ scale(200, G - 24, 1.14, -.2 + wob, function(){ melon(0, -28, 1); }, function(){ D.text("?", 0, -34 + 4 * sn(.6), 58, "#e2354a", "#fff"); }); }
  if (n >= W){ var u = n > W ? 1 : cl((k - 1.6) / 2);
    scale(200, G - 24, 1.14, wob, function(){ melon(0, -28, 1); }, function(){ if (u < 1){ D.g.globalAlpha = 1 - u; row(pine, one, 0, -24, .8, 30, 4); } D.g.globalAlpha = u; row(apple, one * v.y, 0, -12, .7, 17, 6); D.g.globalAlpha = 1; });
    for (i = 0; i < one; i++) if (n === W && k > 1.6 + i * .5) sign(200 + (i - (one - 1) / 2) * 66, 0 + G - 262, "" + v.y, "#ff9aa5", D.back((k - 1.6 - i * .5) / .4));
    if (n > W){ sign(200, G - 262, one + " × " + v.y + " = " + v.a, "#ffd34d", 1.2 * D.back(P(W + 1, .4, .5))); D.confetti(cl((k - .8) / 2.4)); } }
  var f = {al:.2, ar:n > W ? 2.2 + .2 * sn(2) : .3, mood:""}; D.fox(52, G + 62, 122, f);
}

/* ---------- рукопожатия ---------- m друзей */
var PAL = ["bear", "hare", "cat", "pig", "panda"];
function shake(n, k, P, v){
  var G = D.G, H = D.H, i, j, W = 3, m = v.m, q = D.g, cx = 200, cy = G - 60, R = 124, pts = [];
  sky(["#2f2a75", "#7a4fb0", "#ff9fa8"]); for (i = 0; i < 9; i++){ var fx = i * 50, fy = 116 + 26 * Math.sin(i * .8 + 1); path(["#ffd34d", "#ff7fa0", "#7fe3ff"][i % 3], function(q){ q.moveTo(fx - 16, fy); q.lineTo(fx + 16, fy); q.lineTo(fx, fy + 30 + 2 * sn(.7, i)); }); } path("#ffffffa0", function(q){ q.moveTo(-10, 118); for (i = 0; i < 9; i++) q.lineTo(i * 50, 116 + 26 * Math.sin(i * .8 + 1)); }, 2.5);
  D.tree(16, G - 96, 1.3, "#3d6f7a", "#55909a"); D.tree(388, G - 100, 1.4, "#3d6f7a", "#55909a"); box(0, G - 130, 400, H, 0, D.grad(G - 130, H, ["#5fb46a", "#2d7a4e"])); ell(cx, G - 10, 186, 92, "#ffffff18");
  for (i = 0; i < m; i++){ var a = -Math.PI / 2 + i * 2 * Math.PI / m + (m === 4 ? Math.PI / 4 : 0); pts.push([cx + Math.cos(a) * R * 1.12, cy + Math.sin(a) * R * .72 + 8]); }
  /* все пары по порядку: первый со всеми, второй с остальными и так далее */
  var L = []; for (i = 0; i < m; i++) for (j = i + 1; j < m; j++) L.push([i, j]);
  var shown = n === 1 ? L.length * cl((k - .4) / 2.6) : n > W ? L.length : n === W ? (k - .8) / v.f : 0, act = [], wild = n === 1;
  var CC = ["#ffd34d", "#7fe3ff", "#ff9ccb", "#9dffa8"];
  L.forEach(function(l, x){ if (wild ? Math.floor(shown) !== x : shown < x) return; var A = pts[l[0]], B = pts[l[1]], u = wild ? 1 : D.ease(shown - x); act = Math.floor(shown) === x ? l : act; path(wild ? "#ffffff" : CC[l[0]], function(q){ q.moveTo(A[0], A[1] - 26); q.lineTo(mix(A[0], B[0], u), mix(A[1], B[1], u) - 26); }, wild ? 4 : 6); });
  var ord = pts.map(function(p, i){ return i; }).sort(function(a, b){ return pts[a][1] - pts[b][1]; });
  ord.forEach(function(i){ var x = pts[i][0], y = pts[i][1], on = act.indexOf(i) >= 0, en = n === 0 ? P(0, .2 + i * .35, .8) : 1; D.beast({k:PAL[i], x:mix(x < 200 ? -60 : 460, x, en), y:y + 40 - (on ? 4 * Math.abs(sn(2)) : 0), s:.68, d:x > 205 ? -1 : 1, walk:en > 0 && en < 1, ar:on ? 1.5 + .25 * sn(3) : .35}); });
  if (n === 0) sign(200, 196, v.m + " " + D.w.pals, "#fff", D.back(P(0, 2, .5)));
  if (n === 2) quest(cx, cy - 10);
  if (n >= W){ var t = 0; for (i = 0; i < m - 1; i++){ var c = m - 1 - i, st = t; t += c; if (n > W || shown >= st + .6) sign(200 + (i - (m - 2) / 2) * 62, 200, "" + c, CC[i], n > W ? 1 : D.back(cl((shown - st - .6) * v.f / .4))); } if (n > W){ sign(200, 262, "= " + v.a, "#fff", 1.15 * D.back(P(W + 1, .5, .5))); D.confetti(cl((k - .9) / 2.4)); } }
}

/* ---------- тексты ---------- */
function b(x){ return "*" + x + "*"; }
function join(a, last){ return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " " + last + " " + a[a.length - 1]; }
function down(m){ var o = []; for (var i = m - 1; i > 0; i--) o.push(b(i)); return o; }
var three = {min:[3.6, 3.6, 2.4], wmin:[4, 3.8]};
function story(draw, u, v, wm){ return {draw:draw, u:u, v:v, min:three.min, wmin:three.wmin, wm:wm}; }

Toon.add("log", story(log, function(v){ return v.rev ? "pieces" : "min"; }, [{p:4, t:2, a:6, o:[6, 8, 10]}, {p:6, t:3, a:15, o:[12, 15, 18]}, {rev:1, T:20, t:4, p:6, a:6, o:[4, 5, 6]}], function(v, n){ return n ? 3.8 : 1.4 + (v.p - 1) * .75; }), [
 function(v){ var c = v.p - 1; return {say:[v.rev ? "Бобёр взял длинное бревно и пилил его " + b(v.T) + " " + min(v.T) + "." : "Бобёр взял длинное бревно. Его надо распилить на " + b(v.p) + " " + ru(v.p, "часть", "части", "частей") + ".", "На один распил уходит " + b(v.t) + " " + min(v.t) + ".", v.rev ? "На сколько частей он распилил бревно?" : "За сколько минут бобёр распилит всё бревно?"],
   why:v.rev ? [v.T + " " + min(v.T) + ", по " + b(v.t) + " на распил: получилось " + b(c) + " " + ru(c, "распил", "распила", "распилов") + ".", "После " + b(c) + " распилов выходит " + b(v.p) + " " + ru(v.p, "часть", "части", "частей") + ". Частей всегда на одну больше!"] : ["Считаем распилы, а не части. Чтобы вышло " + b(v.p) + " " + ru(v.p, "часть", "части", "частей") + ", хватит " + b(c) + " " + ru(c, "распила", "распилов", "распилов") + ".", b(c) + " раза по " + b(v.t) + " " + min(v.t) + ", это " + b(v.a) + " " + min(v.a) + "!"].map(function(x){ return c === 5 ? x.replace("раза по", "раз по") : x; })}; },
 function(v){ var c = v.p - 1; return {say:[v.rev ? "Qunduz uzun yog‘ochni oldi va uni " + b(v.T) + " daqiqa arraladi." : "Qunduz uzun yog‘ochni oldi. Uni " + b(v.p) + " bo‘lakka arralash kerak.", "Bir marta arralashga " + b(v.t) + " daqiqa ketadi.", v.rev ? "U yog‘ochni nechta bo‘lakka arraladi?" : "Qunduz butun yog‘ochni necha daqiqada arralab bo‘ladi?"],
   why:v.rev ? [v.T + " daqiqa, har safar " + b(v.t) + " daqiqadan: " + b(c) + " marta arralagan.", b(c) + " marta arralasa, " + b(v.p) + " bo‘lak chiqadi. Bo‘laklar doim bittaga ko‘p!"] : ["Bo‘laklarni emas, necha marta arralashni sanaymiz. " + b(v.p) + " bo‘lak uchun " + b(c) + " marta arralash yetadi.", b(c) + " marta " + b(v.t) + " daqiqadan, bu " + b(v.a) + " daqiqa!"]}; },
 function(v){ var c = v.p - 1; return {say:[v.rev ? "The beaver took a long log and sawed it for " + b(v.T) + " minutes." : "The beaver took a long log. It must be cut into " + b(v.p) + " pieces.", "One cut takes " + b(v.t) + " minutes.", v.rev ? "How many pieces did he get?" : "How many minutes will the whole log take?"],
   why:v.rev ? [v.T + " minutes, " + b(v.t) + " for each cut: that is " + b(c) + " cuts.", b(c) + " cuts give " + b(v.p) + " pieces. There is always one piece more!"] : ["Count the cuts, not the pieces. For " + b(v.p) + " pieces you need only " + b(c) + " cuts.", b(c) + " times " + b(v.t) + " minutes is " + b(v.a) + " minutes!"]}; },
 function(v){ var c = v.p - 1; return {say:[v.rev ? "Қундуз чӯби дарозро гирифту онро " + b(v.T) + " дақиқа арра кард." : "Қундуз чӯби дарозро гирифт. Онро ба " + b(v.p) + " қисм арра кардан лозим.", "Барои як буриш " + b(v.t) + " дақиқа меравад.", v.rev ? "Ӯ чӯбро ба чанд қисм арра кард?" : "Қундуз тамоми чӯбро дар чанд дақиқа арра мекунад?"],
   why:v.rev ? [v.T + " дақиқа, барои ҳар буриш " + b(v.t) + " дақиқа: " + b(c) + " буриш шуд.", "Аз " + b(c) + " буриш " + b(v.p) + " қисм мешавад. Қисмҳо ҳамеша якто зиёданд!"] : ["Буришҳоро мешуморем, на қисмҳоро. Барои " + b(v.p) + " қисм " + b(c) + " буриш кифоя аст.", b(c) + " бор " + b(v.t) + " дақиқагӣ, ин " + b(v.a) + " дақиқа!"]}; },
 function(v){ var c = v.p - 1; return {say:[v.rev ? "Құндыз ұзын бөренені алып, оны " + b(v.T) + " минут аралады." : "Құндыз ұзын бөренені алды. Оны " + b(v.p) + " бөлікке аралау керек.", "Бір рет аралауға " + b(v.t) + " минут кетеді.", v.rev ? "Ол бөренені неше бөлікке аралады?" : "Құндыз бүкіл бөренені неше минутта аралап бітеді?"],
   why:v.rev ? [v.T + " минут, әр аралауға " + b(v.t) + " минуттан: " + b(c) + " рет аралаған.", b(c) + " рет араласа, " + b(v.p) + " бөлік шығады. Бөліктер әрқашан біреуге көп!"] : ["Бөліктерді емес, неше рет аралағанын санаймыз. " + b(v.p) + " бөлік үшін " + b(c) + " рет аралау жетеді.", b(c) + " рет " + b(v.t) + " минуттан, бұл " + b(v.a) + " минут!"]}; }
], {min:["минут", "daqiqa", "minutes", "дақиқа", "минут"], minS:["мин", "daq", "min", "дақ", "мин"], pieces:["частей", "bo‘lak", "pieces", "қисм", "бөлік"]}, "🪵", ["Бобёр и бревно", "Qunduz va yog‘och", "The beaver and the log"], ["Сколько минут пилить?", "Necha daqiqa arralaydi?", "How many minutes will it take?"]);

Toon.add("socks", story(socks, function(v){ return "sock"; }, [{c:2, a:3, o:[2, 3, 4]}, {c:3, a:4, o:[3, 4, 6]}, {c:2, red:1, m:5, a:7, o:[3, 7, 10]}], function(v, n){ return n ? 4 : 1.6 + (v.red ? v.m : v.c) * .35; }), [
 function(v){ return {say:[v.red ? "В ящике " + b(v.m) + " красных и " + b(v.m) + " синих носков." : v.c > 2 ? "В ящике лежат красные, синие и жёлтые носки." : "В ящике лежат красные и синие носки.", "Свет погас. Кот достаёт носки *не глядя*.", v.red ? "Сколько носков взять, чтобы точно была *красная* пара?" : "Сколько носков взять, чтобы точно вышла пара *одного* цвета?"],
   why:v.red ? ["Представим, что коту совсем не везёт: сначала попались все " + b(v.m) + " синих.", "Зато потом идут только красные. Ещё " + b(2) + ", и пара есть. Всего " + b(v.a) + "!"] : ["Представим, что коту совсем не везёт: первые " + b(v.c) + " носка все разные.", "Но следующий носок обязательно совпадёт с одним из них. Значит, " + b(v.a) + "!"]}; },
 function(v){ return {say:[v.red ? "Tortmada " + b(v.m) + " ta qizil va " + b(v.m) + " ta ko‘k paypoq bor." : v.c > 2 ? "Tortmada qizil, ko‘k va sariq paypoqlar bor." : "Tortmada qizil va ko‘k paypoqlar bor.", "Chiroq o‘chdi. Mushuk paypoqlarni *qaramasdan* oladi.", v.red ? "*Qizil* juft aniq chiqishi uchun nechta paypoq olish kerak?" : "*Bir xil* rangli juft aniq chiqishi uchun nechta paypoq olish kerak?"],
   why:v.red ? ["Tasavvur qil, mushukning omadi yo‘q: avval " + b(v.m) + " ta ko‘k paypoqning hammasi chiqdi.", "Keyin faqat qizillari qoladi. Yana " + b(2) + " ta olsa, juft tayyor. Jami " + b(v.a) + "!"] : ["Tasavvur qil, mushukning omadi yo‘q: dastlabki " + b(v.c) + " ta paypoq har xil rangda.", "Lekin keyingisi ulardan biriga albatta mos keladi. Demak, " + b(v.a) + " ta!"]}; },
 function(v){ return {say:[v.red ? "There are " + b(v.m) + " red and " + b(v.m) + " blue socks in the drawer." : v.c > 2 ? "There are red, blue and yellow socks in the drawer." : "There are red and blue socks in the drawer.", "The light went out. The cat takes socks *without looking*.", v.red ? "How many socks must he take to be sure of a *red* pair?" : "How many socks must he take to be sure of a pair of *one* colour?"],
   why:v.red ? ["Imagine the cat is very unlucky: first come all " + b(v.m) + " blue socks.", "After that only red ones are left. " + b(2) + " more make a pair. That is " + b(v.a) + "!"] : ["Imagine the cat is very unlucky: the first " + b(v.c) + " socks are all different.", "But the next sock must match one of them. So the answer is " + b(v.a) + "!"]}; },
 function(v){ return {say:[v.red ? "Дар ҷевон " + b(v.m) + " ҷӯроби сурх ва " + b(v.m) + " ҷӯроби кабуд аст." : v.c > 2 ? "Дар ҷевон ҷӯробҳои сурх, кабуд ва зард ҳастанд." : "Дар ҷевон ҷӯробҳои сурх ва кабуд ҳастанд.", "Чароғ хомӯш шуд. Гурба ҷӯробҳоро *нигоҳ накарда* мегирад.", v.red ? "Чанд ҷӯроб гирад, то ҳатман ҷуфти *сурх* шавад?" : "Чанд ҷӯроб гирад, то ҳатман ҷуфти *якранг* шавад?"],
   why:v.red ? ["Фарз кунем, ки кори гурба барор нагирифт: аввал ҳамаи " + b(v.m) + " ҷӯроби кабуд баромад.", "Баъд танҳо сурхҳо мемонанд. Боз " + b(2) + " ҷӯроб, ва ҷуфт тайёр. Ҳамагӣ " + b(v.a) + "!"] : ["Фарз кунем, ки кори гурба барор нагирифт: " + b(v.c) + " ҷӯроби аввал ҳар хел ранг доранд.", "Аммо ҷӯроби навбатӣ ҳатман ба яке аз онҳо мувофиқ меояд. Пас, " + b(v.a) + "!"]}; },
 function(v){ return {say:[v.red ? "Тартпада " + b(v.m) + " қызыл және " + b(v.m) + " көк шұлық бар." : v.c > 2 ? "Тартпада қызыл, көк және сары шұлықтар бар." : "Тартпада қызыл және көк шұлықтар бар.", "Жарық сөнді. Мысық шұлықтарды *қарамай* алады.", v.red ? "*Қызыл* жұп міндетті түрде шығуы үшін неше шұлық алу керек?" : "*Бір түсті* жұп міндетті түрде шығуы үшін неше шұлық алу керек?"],
   why:v.red ? ["Мысықтың жолы болмады делік: алдымен " + b(v.m) + " көк шұлықтың бәрі шықты.", "Содан кейін тек қызылдары қалады. Тағы " + b(2) + " шұлық алса, жұп дайын. Барлығы " + b(v.a) + "!"] : ["Мысықтың жолы болмады делік: алғашқы " + b(v.c) + " шұлықтың түсі әртүрлі.", "Бірақ келесі шұлық олардың біріне міндетті түрде сәйкес келеді. Демек, " + b(v.a) + "!"]}; }
], {sock:["носков", "paypoq", "socks", "ҷӯроб", "шұлық"]}, "🧦", ["Носки в темноте", "Qorong‘ida paypoqlar", "Socks in the dark"], ["Сколько достать, чтобы вышла пара?", "Juft chiqishi uchun nechta olish kerak?", "How many to get a pair?"]);

Toon.add("farm", story(farm, function(v){ return v.ask === "c" ? "hens" : "rabbits"; }, [{h:5, l:14, r:2, ask:"r", a:2, o:[2, 3, 4]}, {h:8, l:22, r:3, ask:"r", a:3, o:[3, 4, 5]}, {h:7, l:20, r:3, ask:"c", a:4, o:[3, 4, 5]}], function(v, n){ return n ? 5.4 : 4; }), [
 function(v){ var e = v.l - v.h * 2; return {say:["За забором спрятались *куры* и *кролики*. Все в сапожках!", "Сверху видно " + b(v.h) + " " + ru(v.h, "голову", "головы", "голов") + ", а снизу " + b(v.l) + " " + ru(v.l, "ногу", "ноги", "ног") + ".", v.ask === "c" ? "Сколько за забором *кур*?" : "Сколько за забором *кроликов*?"],
   why:["Представим, что там одни куры. У " + b(v.h) + " кур было бы " + b(v.h * 2) + " ног.", "Но ног " + b(v.l) + ", лишних " + b(e) + ". У кролика на две ноги больше, значит, кроликов " + b(v.r) + (v.ask === "c" ? ", а кур " + b(v.h - v.r) + "!" : "!")]}; },
 function(v){ var e = v.l - v.h * 2; return {say:["Panjara ortida *tovuqlar* va *quyonlar* yashirindi. Hammasi etik kiygan!", "Tepada " + b(v.h) + " ta bosh, pastda esa " + b(v.l) + " ta oyoq ko‘rinadi.", v.ask === "c" ? "Panjara ortida nechta *tovuq* bor?" : "Panjara ortida nechta *quyon* bor?"],
   why:["Tasavvur qilamiz, u yerda faqat tovuqlar. " + b(v.h) + " ta tovuqda " + b(v.h * 2) + " ta oyoq bo‘lardi.", "Oyoqlar esa " + b(v.l) + " ta, " + b(e) + " tasi ortiqcha. Quyonning oyog‘i ikkita ko‘p, demak, " + b(v.r) + " ta quyon" + (v.ask === "c" ? " va " + b(v.h - v.r) + " ta tovuq bor!" : " bor!")]}; },
 function(v){ var e = v.l - v.h * 2; return {say:["*Hens* and *rabbits* are hiding behind the fence. They all wear boots!", "You can see " + b(v.h) + " heads at the top and " + b(v.l) + " legs at the bottom.", v.ask === "c" ? "How many *hens* are behind the fence?" : "How many *rabbits* are behind the fence?"],
   why:["Imagine there are only hens. " + b(v.h) + " hens would have " + b(v.h * 2) + " legs.", "But there are " + b(v.l) + " legs, " + b(e) + " extra. A rabbit has two more, so there are " + b(v.r) + " rabbits" + (v.ask === "c" ? " and " + b(v.h - v.r) + " hens!" : "!")]}; },
 function(v){ var e = v.l - v.h * 2; return {say:["Паси девор *мурғҳо* ва *харгӯшҳо* пинҳон шуданд. Ҳама мӯза пӯшидаанд!", "Аз боло " + b(v.h) + " сар ва аз поён " + b(v.l) + " пой намоён аст.", v.ask === "c" ? "Паси девор чанд *мурғ* аст?" : "Паси девор чанд *харгӯш* аст?"],
   why:["Фарз кунем, ки он ҷо танҳо мурғҳоянд. " + b(v.h) + " мурғ " + b(v.h * 2) + " пой медошт.", "Аммо пойҳо " + b(v.l) + "-тоянд, " + b(e) + " пой зиёдатист. Харгӯш ду пой зиёд дорад, пас, " + b(v.r) + " харгӯш" + (v.ask === "c" ? " ва " + b(v.h - v.r) + " мурғ аст!" : " аст!")].map(function(x){ return x.replace("*-тоянд", "* адад аст"); })}; },
 function(v){ var e = v.l - v.h * 2; return {say:["Қоршаудың артына *тауықтар* мен *қояндар* тығылды. Бәрі етік киген!", "Жоғарыдан " + b(v.h) + " бас, төменнен " + b(v.l) + " аяқ көрінеді.", v.ask === "c" ? "Қоршаудың артында неше *тауық* бар?" : "Қоршаудың артында неше *қоян* бар?"],
   why:["Онда тек тауықтар бар делік. " + b(v.h) + " тауықта " + b(v.h * 2) + " аяқ болар еді.", "Ал аяқ саны " + b(v.l) + ", " + b(e) + " аяқ артық. Қоянның екі аяғы көп, демек, " + b(v.r) + " қоян" + (v.ask === "c" ? " және " + b(v.h - v.r) + " тауық бар!" : " бар!")]}; }
], {heads:["голов", "bosh", "heads", "сар", "бас"], legs:["ног", "oyoq", "legs", "пой", "аяқ"], hens:["кур", "tovuq", "hens", "мурғ", "тауық"], rabbits:["кроликов", "quyon", "rabbits", "харгӯш", "қоян"]}, "🐔", ["Куры и кролики", "Tovuqlar va quyonlar", "Hens and rabbits"], ["Кто прячется за забором?", "Panjara ortida kim bor?", "Who is behind the fence?"]);

Toon.add("scale", story(scales, "apples", [{g:1, p:3, y:4, a:12, o:[7, 10, 12]}, {g:1, p:4, y:5, a:20, o:[9, 20, 25]}, {g:2, p:6, y:5, a:15, o:[11, 15, 30]}], function(v, n){ return n ? 3.8 : 4.6; }), [
 function(v){ var c = v.p / v.g; return {say:[(v.g > 1 ? "*Два* арбуза весят" : "Один арбуз весит") + " как " + b(v.p) + " " + ru(v.p, "ананас", "ананаса", "ананасов") + ".", "Один ананас весит как " + b(v.y) + " " + ru(v.y, "яблоко", "яблока", "яблок") + ".", "Сколько яблок весят столько же, сколько *один* арбуз?"],
   why:[(v.g > 1 ? "Один арбуз весит как " + b(c) + " ананаса. " : "") + "Вместо каждого ананаса положим " + b(v.y) + " " + ru(v.y, "яблоко", "яблока", "яблок") + ".", b(c) + " раза по " + b(v.y) + ", это " + b(v.a) + " яблок!"]}; },
 function(v){ var c = v.p / v.g; return {say:[(v.g > 1 ? "*Ikkita*" : "Bitta") + " tarvuz " + b(v.p) + " ta ananasdek og‘ir.", "Bitta ananas " + b(v.y) + " ta olmadek og‘ir.", "*Bitta* tarvuz nechta olmadek og‘ir?"],
   why:[(v.g > 1 ? "Bitta tarvuz " + b(c) + " ta ananasdek og‘ir. " : "") + "Har bir ananas o‘rniga " + b(v.y) + " ta olma qo‘yamiz.", b(c) + " marta " + b(v.y) + " tadan, bu " + b(v.a) + " ta olma!"]}; },
 function(v){ var c = v.p / v.g; return {say:[(v.g > 1 ? "*Two* watermelons weigh" : "One watermelon weighs") + " as much as " + b(v.p) + " pineapples.", "One pineapple weighs as much as " + b(v.y) + " apples.", "How many apples weigh as much as *one* watermelon?"],
   why:[(v.g > 1 ? "One watermelon weighs as much as " + b(c) + " pineapples. " : "") + "Let’s put " + b(v.y) + " apples in place of each pineapple.", b(c) + " times " + b(v.y) + " is " + b(v.a) + " apples!"]}; },
 function(v){ var c = v.p / v.g; return {say:[(v.g > 1 ? "*Ду*" : "Як") + " тарбуз ба вазни " + b(v.p) + " ананас баробар аст.", "Як ананас ба вазни " + b(v.y) + " себ баробар аст.", "*Як* тарбуз ба вазни чанд себ баробар аст?"],
   why:[(v.g > 1 ? "Як тарбуз ба вазни " + b(c) + " ананас баробар аст. " : "") + "Ба ҷойи ҳар ананас " + b(v.y) + " себ мегузорем.", b(c) + " бор " + b(v.y) + "-тоӣ, ин " + b(v.a) + " себ!"].map(function(x){ return x.replace("*-тоӣ", "* себ").replace(" себ, ин *", " себ, ин *"); })}; },
 function(v){ var c = v.p / v.g; return {say:[(v.g > 1 ? "*Екі*" : "Бір") + " қарбыздың салмағы " + b(v.p) + " ананасқа тең.", "Бір ананастың салмағы " + b(v.y) + " алмаға тең.", "*Бір* қарбыздың салмағы неше алмаға тең?"],
   why:[(v.g > 1 ? "Бір қарбыздың салмағы " + b(c) + " ананасқа тең. " : "") + "Әр ананастың орнына " + b(v.y) + " алма қоямыз.", b(c) + " рет " + b(v.y) + " алмадан, бұл " + b(v.a) + " алма!"]}; }
], {apples:["яблок", "olma", "apples", "себ", "алма"]}, "⚖️", ["Арбуз на весах", "Tarozidagi tarvuz", "The watermelon on the scales"], ["Сколько весит арбуз в яблоках?", "Tarvuz nechta olmadek og‘ir?", "How many apples does it weigh?"]);

Toon.add("shake", story(shake, "", [{m:3, a:3, o:[3, 6, 9], f:1}, {m:4, a:6, o:[6, 8, 12], f:.75}, {m:5, a:10, o:[10, 20, 25], f:.55}], function(v, n){ return n ? 3.8 : 1.6 + v.a * v.f; }), [
 function(v){ return {say:["На празднике встретились " + b(v.m) + " " + ru(v.m, "друг", "друга", "друзей") + ".", "Каждый пожал лапу каждому *один* раз.", "Сколько всего было рукопожатий?"],
   why:["Первый поздоровался со всеми: " + b(v.m - 1) + ". Второму осталось уже меньше: " + down(v.m).slice(1).join(", ") + ".", "Складываем " + join(down(v.m), "и") + ". Всего " + b(v.a) + "!"]}; },
 function(v){ return {say:["Bayramda " + b(v.m) + " ta do‘st uchrashdi.", "Har biri har biri bilan *bir* marta qo‘l berib ko‘rishdi.", "Jami necha marta qo‘l berib ko‘rishishdi?"],
   why:["Birinchisi hamma bilan ko‘rishdi: " + b(v.m - 1) + ". Keyingilariga kamroq qoldi: " + down(v.m).slice(1).join(", ") + ".", join(down(v.m), "va") + " sonlarini qo‘shamiz. Jami " + b(v.a) + "!"]}; },
 function(v){ return {say:[b(v.m) + " friends met at a party.", "Everyone shook hands with everyone *once*.", "How many handshakes were there in total?"],
   why:["The first one greeted all the others: " + b(v.m - 1) + ". The next ones had fewer left: " + down(v.m).slice(1).join(", ") + ".", "Add " + join(down(v.m), "and") + ". That makes " + b(v.a) + "!"]}; },
 function(v){ return {say:["Дар ҷашн " + b(v.m) + " дӯст вохӯрданд.", "Ҳар яке бо ҳар кас *як* бор дастфишорӣ кард.", "Ҳамагӣ чанд дастфишорӣ шуд?"],
   why:["Якум бо ҳама салом кард: " + b(v.m - 1) + ". Ба дигарон камтар монд: " + down(v.m).slice(1).join(", ") + ".", "Ҷамъ мекунем: " + join(down(v.m), "ва") + ". Ҳамагӣ " + b(v.a) + "!"]}; },
 function(v){ return {say:["Мерекеде " + b(v.m) + " дос кездесті.", "Әрқайсысы бәрімен *бір* реттен қол алысты.", "Барлығы неше рет қол алысты?"],
   why:["Біріншісі бәрімен амандасты: " + b(v.m - 1) + ". Келесілеріне азырақ қалды: " + down(v.m).slice(1).join(", ") + ".", "Қосамыз: " + join(down(v.m), "және") + ". Барлығы " + b(v.a) + "!"]}; }
], {pals:["друзей", "do‘st", "friends", "дӯст", "дос"]}, "🤝", ["Рукопожатия", "Qo‘l berib ko‘rishish", "Handshakes"], ["Сколько раз поздоровались?", "Necha marta ko‘rishishdi?", "How many times did they shake hands?"]);
})();
