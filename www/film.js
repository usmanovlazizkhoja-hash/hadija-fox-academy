/* Hadija & Fox Academy — мультик при открытии. Рисуется на canvas по кадрам: у героев двигаются голова, руки, ноги, хвост, уши и веки.
   Не зависит от CSS-анимаций, поэтому идёт и при включённом Reduce Motion. Части героев лежат в img/film.webp. */
(function(){
"use strict";
var A = {"htor":[0,0,220,358,121,461,440,716],"hrs":[224,0,118,320,328,1453,235,640],"hls":[346,0,108,316,124,1453,217,633],"fhead":[458,0,337,290,0,41,544,468],"hhead":[799,0,199,248,133,0,398,495],"ftor":[0,362,198,236,117,487,319,381],"hlt":[202,362,105,192,132,1148,210,384],"hrt":[311,362,108,192,339,1148,215,384],"flegl":[423,362,95,184,119,743,154,297],"flegr":[522,362,97,184,288,743,157,296],"hand":[623,362,106,182,0,440,212,363],"ftail":[733,362,146,175,0,346,235,283],"farmr":[883,362,60,169,396,570,97,273],"farml":[947,362,63,167,59,573,102,270],"sleeve":[0,602,100,165,0,0,200,330],"fearl":[104,602,104,155,25,0,167,250],"fearr":[212,602,95,148,344,1,153,238],"fore":[311,602,100,130,0,0,200,260],"pony":[415,602,90,112,406,406,180,225],"flid":[509,602,187,79,136,239,301,127],"hlid":[700,602,128,32,191,232,257,63]}, LEN = 7.6, PI = Math.PI;
var boot = document.getElementById("boot"); if (!boot) return;
var cv = boot.querySelector("canvas"), g = cv.getContext("2d"), im = new Image(), W, V, t = 0, last = 0, over = false, ready = false, said = false;
function cl(x){ return x < 0 ? 0 : x > 1 ? 1 : x; }
function seg(a, b){ return cl((t - a) / (b - a)); }
function ease(x){ return x * x * (3 - 2 * x); }
function out(x){ return 1 - Math.pow(1 - x, 3); }
function back(x){ var c = 2.2; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
function mix(a, b, k){ return a + (b - a) * k; }
function sn(f, p){ return Math.sin(t * f * 2 * PI + (p || 0)); }
function part(n){ var a = A[n]; g.drawImage(im, a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]); }
function rot(px, py, r, f){ g.save(); g.translate(px, py); g.rotate(r); g.translate(-px, -py); f(); g.restore(); }
function size(){ var d = Math.min(window.devicePixelRatio || 1, 2); W = boot.clientWidth || innerWidth; V = boot.clientHeight || innerHeight; cv.width = Math.round(W * d); cv.height = Math.round(V * d); g.setTransform(d, 0, 0, d, 0, 0); }

/* моргание: закрыто на 0,12 секунды */
function lid(list){ return list.some(function(b){ return t > b && t < b + .13; }); }

/* Хадиджа. p: head наклон, al/ar [плечо, локоть], ll/lr [бедро, колено], pony, lid */
function arm(side, a, w){
  g.save(); g.translate(side < 0 ? 158 : 528, 618); if (side > 0) g.scale(-1, 1); g.rotate(a[0]);
  g.save(); g.translate(0, 205); g.rotate(a[1]);
  g.save(); g.translate(0, 190); g.rotate(PI + (w || 0)); g.scale(.8, .8); g.translate(-78, -742); part("hand"); g.restore();
  g.translate(-100, -60); part("fore"); g.restore();
  g.translate(-100, -60); part("sleeve"); g.restore();
}
function leg(n, x, a){ g.save(); g.translate(x, 1160); g.rotate(a[0]); g.translate(-x, -1160); rot(x, 1480, a[1], function(){ part(n + "s"); }); part(n + "t"); g.restore(); }
function hadija(p){
  rot(330, 470, p.head * .7, function(){ rot(440, 425, p.pony, function(){ part("pony"); }); });
  leg("hl", 235, p.ll); leg("hr", 452, p.lr);
  part("htor");
  rot(332, 455, p.head, function(){ part("hhead"); if (p.lid) part("hlid"); });
  arm(-1, p.al, p.wl); arm(1, p.ar, p.wr);
}
/* Фокс */
function fox(p){
  g.save(); g.translate(250, 850); g.rotate(p.tail); g.scale(1.45, 1.45); g.translate(-187, -542); part("ftail"); g.restore();
  rot(200, 790, p.ll, function(){ part("flegl"); }); rot(355, 790, p.lr, function(){ part("flegr"); });
  rot(140, 606, p.al, function(){ part("farml"); }); rot(410, 606, -p.ar, function(){ part("farmr"); });
  part("ftor");
  rot(275, 500, p.head, function(){
    rot(110, 170, p.ear, function(){ part("fearl"); }); rot(440, 170, -p.ear, function(){ part("fearr"); });
    part("fhead"); if (p.lid) part("flid");
  });
}
/* поставить героя: x, y ступней, высота на экране, сжатие, поворот вокруг середины */
function put(who, p, x, y, h, sq, spin){
  var H = who === hadija ? 2080 : 1036, cx = who === hadija ? 341 : 275, s = h / H;
  g.save(); g.translate(x, y); g.scale(s * (1 + (1 - sq) * .7), s * sq);
  if (spin){ g.translate(0, -H * .5); g.rotate(spin); g.translate(0, H * .5); }
  g.translate(-cx, -H); who(p); g.restore();
}

/* ---------- мир ---------- */
function grad(y0, y1, a){ var q = g.createLinearGradient(0, y0, 0, y1); a.forEach(function(c, i){ q.addColorStop(i / (a.length - 1), c); }); return q; }
function ell(x, y, a, b, c, r){ g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); }
function cloud(x, y, s, o){ g.globalAlpha = o; g.fillStyle = "#fff"; g.beginPath(); [[0, 0, 26], [28, -12, 30], [60, -4, 25], [86, 4, 18], [-22, 6, 17]].forEach(function(c){ g.moveTo(x + (c[0] + c[2]) * s, y + c[1] * s); g.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, 7); }); g.rect(x - 24 * s, y + 2 * s, 112 * s, 20 * s); g.fill(); g.globalAlpha = 1; }
function star(x, y, r, c, a){ g.save(); g.translate(x, y); g.rotate(a || 0); g.beginPath(); for (var i = 0; i < 10; i++){ var q = i * PI / 5 - PI / 2, k = i % 2 ? r * .46 : r; g.lineTo(Math.cos(q) * k, Math.sin(q) * k); } g.closePath(); g.fillStyle = c; g.fill(); g.restore(); }
function wave(y, amp, len, sp, c, foam){
  g.beginPath(); g.moveTo(-10, V + 10);
  for (var x = -10; x <= W + 10; x += 8) g.lineTo(x, y + Math.sin(x / len + t * sp) * amp + Math.sin(x / len * .43 - t * sp * .7) * amp * .6);
  g.lineTo(W + 10, V + 10); g.closePath(); g.fillStyle = c; g.fill();
  if (foam){ g.beginPath(); for (x = -10; x <= W + 10; x += 8) g.lineTo(x, y + 3 + Math.sin(x / len + t * sp) * amp + Math.sin(x / len * .43 - t * sp * .7) * amp * .6); g.strokeStyle = foam; g.lineWidth = 3; g.stroke(); }
}
function castle(x, y, s){
  g.save(); g.translate(x, y); g.scale(s, s);
  ell(0, 10, 92, 16, "#e9d9a0"); g.fillStyle = "#6cc66a"; g.beginPath(); g.ellipse(0, 6, 84, 26, 0, PI, 0); g.fill();
  [[-34, 40, 18], [0, 66, 24], [32, 46, 18]].forEach(function(c, i){ g.fillStyle = i === 1 ? "#fff" : "#e8ebff"; g.fillRect(c[0] - c[2] / 2, -c[1] - 14, c[2], c[1] + 4); g.fillStyle = i === 1 ? "#ff6fa5" : "#8a6bd8"; g.beginPath(); g.moveTo(c[0] - c[2] * .75, -c[1] - 13); g.lineTo(c[0], -c[1] - 44); g.lineTo(c[0] + c[2] * .75, -c[1] - 13); g.fill(); });
  g.fillStyle = "#7a5a9a"; g.beginPath(); g.arc(0, -20, 6, PI, 0); g.lineTo(6, -11); g.lineTo(-6, -11); g.fill();
  g.fillStyle = "#ffb21e"; g.beginPath(); g.moveTo(0, -124); g.lineTo(17 + 2 * sn(1.4), -119); g.lineTo(0, -113); g.fill(); g.fillStyle = "#6a5a8a"; g.fillRect(-1, -125, 2, 17); g.restore();
}
function gull(x, y, s, p){ var f = Math.sin(t * 9 + p) * 7; g.strokeStyle = "#fff"; g.lineWidth = 3.2 * s; g.lineCap = "round"; g.beginPath(); g.moveTo(x - 15 * s, y - f * s); g.quadraticCurveTo(x - 6 * s, y - 7 * s, x, y); g.quadraticCurveTo(x + 6 * s, y - 7 * s, x + 15 * s, y - f * s); g.stroke(); }
function dolphin(){
  var k = seg(.9, 2); if (k <= 0 || k >= 1) return;
  var x = mix(W * 1.02, W * .62, k), y = V * .63 - Math.sin(k * PI) * V * .15, r = mix(.95, -.95, k), s = Math.min(W, 520) / 420;
  g.save(); g.translate(x, y); g.rotate(r); g.scale(-s, s); g.fillStyle = "#4d8fd6"; g.beginPath(); g.moveTo(56, 4); g.quadraticCurveTo(44, -3, 36, -9); g.quadraticCurveTo(4, -28, -40, -2); g.lineTo(-62, -15); g.lineTo(-55, 3); g.lineTo(-64, 15); g.lineTo(-40, 7); g.quadraticCurveTo(4, 20, 38, 8); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-2, -19); g.lineTo(-18, -36); g.lineTo(-20, -15); g.fill(); ell(10, 6, 28, 6, "#dcefff", -.08); g.fillStyle = "#4d8fd6"; g.beginPath(); g.moveTo(14, 6); g.lineTo(0, 24); g.lineTo(-2, 6); g.fill(); ell(32, -4, 2.8, 2.8, "#17324f"); g.restore();
  drops(W * 1.0, V * .63, .92); drops(W * .63, V * .635, 1.9);
}
function drops(x, y, t0){ var k = seg(t0, t0 + .6); if (k <= 0 || k >= 1) return; for (var i = 0; i < 9; i++){ var a = -PI * (.15 + .7 * i / 8); ell(x + Math.cos(a) * 60 * k, y + Math.sin(a) * 70 * k + 90 * k * k, 4 * (1 - k) + 1, 5 * (1 - k) + 1, "#e8f8ff"); } }
/* лодка: начало координат посередине борта, ватерлиния y = 0 */
function boatBack(){ g.fillStyle = "#8a5426"; g.beginPath(); g.moveTo(-122, -44); g.quadraticCurveTo(0, -28, 128, -50); g.lineTo(112, -26); g.lineTo(-108, -24); g.fill();
  g.fillStyle = "#9c6130"; g.fillRect(-7, -262, 9, 236);
  var b = 10 + 5 * sn(.5); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(5, -252); g.quadraticCurveTo(70 + b * 2, -178, 104 + b, -92); g.quadraticCurveTo(50, -80, 5, -90); g.fill(); g.fillStyle = "#ffe3ee"; g.beginPath(); g.moveTo(-10, -240); g.quadraticCurveTo(-54 + b, -170, -84 + b * .5, -96); g.quadraticCurveTo(-44, -86, -10, -94); g.fill(); star(44 + b * .5, -135, 19, "#ffb21e", .1 * sn(.5));
  g.fillStyle = "#ff5f9e"; g.beginPath(); g.moveTo(-3, -288); g.quadraticCurveTo(18, -292 + 4 * sn(1.6), 38, -280 + 5 * sn(1.6, 1)); g.quadraticCurveTo(16, -272 + 4 * sn(1.6), -3, -264); g.fill(); g.fillStyle = "#9c6130"; g.fillRect(-6, -290, 4, 32); }
function boatFront(){ g.fillStyle = grad(-50, 26, ["#d9914a", "#a8622b"]); g.beginPath(); g.moveTo(-126, -46); g.quadraticCurveTo(0, -22, 134, -54); g.quadraticCurveTo(120, 8, 78, 26); g.lineTo(-74, 26); g.quadraticCurveTo(-116, 6, -126, -46); g.fill();
  g.strokeStyle = "#8a4f22"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-117, -22); g.quadraticCurveTo(0, 0, 124, -29); g.moveTo(-103, 1); g.quadraticCurveTo(0, 16, 108, -5); g.stroke();
  g.strokeStyle = "#ffd84a"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(-126, -46); g.quadraticCurveTo(0, -22, 134, -54); g.stroke(); }
function beach(k){
  var y = V * mix(1.16, .84, k); g.fillStyle = "#fff"; g.globalAlpha = .7; g.beginPath(); g.ellipse(W * .5, y + V * .16 + 3 * sn(.4), W * .95, V * .205, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  ell(W * .5, y + V * .17, W * .93, V * .2, "#f7dfa3"); ell(W * .5, y + V * .2, W * .9, V * .2, "#59bd55"); ell(W * .5, y + V * .212, W * .9, V * .2, "#7fd36b");
  [[.08, .1, "#ff8fc0"], [.2, .125, "#fff"], [.52, .1, "#ffd84a"], [.9, .1, "#ff8fc0"], [.8, .13, "#fff"], [.44, .135, "#ff8fc0"]].forEach(function(f, i){ var fx = W * f[0], fy = y + V * f[1], r = 4.2; for (var q = 0; q < 5; q++) ell(fx + Math.cos(q * 1.257 + .1 * sn(.5, i)) * r, fy + Math.sin(q * 1.257) * r, 3.3, 3.3, f[2]); ell(fx, fy, 2.6, 2.6, "#ffb21e"); });
}
/* ---------- название ---------- */
var FONT = '900 {s}px ui-rounded,"SF Pro Rounded","Arial Rounded MT Bold",Nunito,Inter,system-ui,sans-serif';
function line(txt, y, s, t0, c){
  g.font = FONT.replace("{s}", s); g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  var w = txt.split("").map(function(ch){ return g.measureText(ch).width + s * .035; }), sum = w.reduce(function(a, b){ return a + b; }, 0), x = W / 2 - sum / 2, L = [];
  txt.split("").forEach(function(ch, i){ L.push([ch, x + w[i] / 2, i]); x += w[i]; });
  [0, 1, 2].forEach(function(pass){ L.forEach(function(l){
    var k = seg(t0 + l[2] * .09, t0 + l[2] * .09 + .5); if (k <= 0 || l[0] === " ") return; var b = back(k);
    g.save(); g.translate(l[1], mix(-s, y, b) + (k >= 1 ? 3 * Math.sin(t * 5 + l[2] * .7) : 0)); g.rotate((l[2] % 2 ? .06 : -.06) * (2 - b)); 
    if (pass === 0){ g.strokeStyle = "#3a2470"; g.lineWidth = s * .27; g.strokeText(l[0], 0, s * .05); g.strokeText(l[0], 0, 0); }
    else if (pass === 1){ var q = g.createLinearGradient(0, -s * .75, 0, 0); q.addColorStop(0, l[0] === "&" ? "#ff9ccb" : "#fff06a"); q.addColorStop(1, l[0] === "&" ? "#f0408c" : "#ff9d14"); g.fillStyle = q; g.fillText(l[0], 0, 0); }
    else if (k >= 1){ var h = seg(5.55 + l[2] * .05, 5.85 + l[2] * .05); if (h > 0 && h < 1){ g.globalAlpha = Math.sin(h * PI) * .75; g.fillStyle = "#fff"; g.fillText(l[0], 0, 0); } }
    g.restore(); }); });
}
function title(){
  var s = Math.min(W * .235, V * .135), y = V * .165;
  line("Hadija", y, s, 4.35, 0); line("& Fox", y + s * .98, s, 4.75, 0);
  var k = back(seg(5.2, 5.6)); if (k > 0){ g.save(); g.translate(W / 2, y + s * 1.5); g.scale(k, k); g.rotate(-.025); var w = s * 2.5, h = s * .44; g.fillStyle = "#5a35b0"; g.beginPath(); g.moveTo(-w * .6, -h * .2); g.lineTo(-w * .4, -h * .2); g.lineTo(-w * .4, h * .7); g.lineTo(-w * .6, h * .7); g.lineTo(-w * .54, h * .25); g.closePath(); g.moveTo(w * .6, -h * .2); g.lineTo(w * .4, -h * .2); g.lineTo(w * .4, h * .7); g.lineTo(w * .6, h * .7); g.lineTo(w * .54, h * .25); g.closePath(); g.fill(); g.fillStyle = "#8a55e0"; g.fillRect(-w / 2, -h / 2, w, h); g.fillStyle = "#fff"; g.font = FONT.replace("{s}", s * .3); g.textBaseline = "middle"; g.fillText("Academy", 0, h * .04); g.restore(); }
  for (var i = 0; i < 16; i++){ var q = seg(5.15 + i % 5 * .12, 6.5 + i % 4 * .2); if (q <= 0 || q >= 1) continue; var a = i * 2.4, r = s * (1.1 + (i % 3) * .5) * out(q); g.globalAlpha = 1 - q * q; star(W / 2 + Math.cos(a) * r * 1.15, y + s * .5 + Math.sin(a) * r * .8 + q * q * 50, s * (.09 + i % 3 * .035), ["#ffe25a", "#fff", "#ff9ccb"][i % 3], q * 5 + i); g.globalAlpha = 1; }
}

/* ---------- кадр ---------- */
function frame(){
  g.fillStyle = grad(0, V * .6, ["#4aa9f5", "#9ad8ff", "#fdf0d0"]); g.fillRect(0, 0, W, V);
  g.save(); g.translate(W * .82, V * .13); g.rotate(t * .25); g.fillStyle = "#fff3b0"; g.globalAlpha = .5; for (var i = 0; i < 12; i++){ g.rotate(PI / 6); g.beginPath(); g.moveTo(-7, -40); g.lineTo(0, -66 - 5 * sn(.8, i)); g.lineTo(7, -40); g.fill(); } g.restore(); g.globalAlpha = 1; ell(W * .82, V * .13, 32, 32, "#ffe25a");
  var far = 1 - ease(seg(0, 3)); cloud(W * .1 + t * 7, V * .1, .9, .95); cloud(W * .55 + t * 4, V * .27, .7, .8); cloud(-60 + t * 10, V * .36, .8, .75);
  gull(W * .2 + t * 26, V * .3 - t * 4, .9, 0); gull(W * .3 + t * 24, V * .335 - t * 4, .65, 2);
  castle(W * .78 + far * W * .1, V * .525, Math.min(1.1, W / 420)); 
  wave(V * .53, 2, 34, 1.2, grad(V * .52, V, ["#5cc4f0", "#2f8fd8"]), "#ffffff80"); dolphin(); wave(V * .61, 4, 46, 1.7, "#3aa7e6e0", "#ffffff70");

  var H = Math.min(V * .42, W * 1.02), F = H * .73, bs = H / 300, sail = out(seg(0, 2.7)), bx = mix(-W * .45, W * .5, sail), by = V * .72 + 5 * sn(.55), br = .045 * sn(.55, .8) - .05 * (1 - sail);
  var land = ease(seg(2, 3)), gy = V * mix(1.24, .955, land);
  var jf = seg(2.95, 3.7), jh = seg(3.45, 4.2);
  /* Хадиджа */
  var wv = ease(seg(4.25, 4.55)), sea = 1 - jh, cheer = ease(seg(6.15, 6.35)) * (1 - ease(seg(7.2, 7.5)));
  var hp = {head:.05 * sn(.45) + .05 * sn(.9, 1) * wv - .1 * ease(seg(.9, 1.2)) * (1 - ease(seg(2, 2.3))) , pony:.1 * sn(.8) - .22 * (1 - sail) + (jh > 0 && jh < 1 ? .5 * Math.cos(jh * PI) : 0), lid:lid([.55, 2.35, 4.5, 6.05]), ll:[0, 0], lr:[0, 0], al:[.22, .1], ar:[.22, .1], wl:0, wr:0};
  /* в лодке показывает на дельфина, потом машет острову */
  var pt = ease(seg(.85, 1.1)) * (1 - ease(seg(2, 2.25)));
  hp.ar = [mix(.25, 1.75, pt), mix(.25, .1 + .1 * sn(2), pt)]; var hello = ease(seg(.1, .4)) * (1 - ease(seg(.8, 1))) + ease(seg(2.2, 2.45)) * (1 - ease(seg(3.3, 3.45)));
  hp.al = [mix(.2, 2.35, hello), mix(.15, .45 + .35 * sn(2.3), hello)]; hp.wl = .25 * sn(2.3, -.8) * hello;
  if (jh > 0){ var up = Math.sin(jh * PI); hp.al = [mix(.25, 2.5, up), .3 * up + .1]; hp.ar = [mix(.25, 2.5, up), .3 * up + .1]; hp.ll = [.35 * up, -.75 * up]; hp.lr = [-.2 * up, .55 * up]; }
  if (jh >= 1){ hp.al = [mix(.25, 2.4, wv), mix(.1, .5 + .42 * sn(2), wv)]; hp.wl = .3 * sn(2, -.8) * wv; hp.ar = [mix(.25, .75, wv), mix(.1, -1.5, wv)]; if (cheer > 0) hp.ar = [mix(hp.ar[0], 2.4, cheer), mix(hp.ar[1], .4 + .3 * sn(2, 1), cheer)]; }
  /* Фокс */
  var fw = ease(seg(3.95, 4.2)), look = sn(.42);
  var fp = {head:.07 * look + .05 * sn(1.8) * fw, ear:.05 * sn(.9) + .16 * (Math.sin(t * 3.1) > .93 ? 1 : 0), tail:.13 * sn(1.5), lid:lid([1.35, 2.7, 4.95, 6.7]), ll:0, lr:0, al:.1 + .05 * sn(.6), ar:.1 - .05 * sn(.6)};
  var fh = ease(seg(.3, .6)) * (1 - ease(seg(1.7, 1.95))); fp.ar = mix(fp.ar, 2.25 + .3 * sn(2.4), fh);
  if (jf > 0 && jf < 1){ var u2 = Math.sin(jf * PI); fp.al = 2.3 * u2 + .1; fp.ar = 2.3 * u2 + .1; fp.ll = .4 * u2; fp.lr = -.4 * u2; fp.tail = .6 * Math.cos(jf * PI); }
  if (jf >= 1){ fp.ar = mix(.1, 2.3 + .38 * sn(2.2), fw); fp.al = mix(.1, mix(.35 + .12 * sn(2.2), 2.4 + .3 * sn(2.2, 1), cheer), fw); fp.tail = .2 * sn(2.2); }

  function onBoat(who, p, x, h, a){ g.save(); g.translate(bx, by); g.rotate(br); g.beginPath(); g.rect(-W * 2, -V * 2, W * 4, V * 2 + 4 * bs); g.clip(); put(who, p, x * bs, 34 * bs + 2 * sn(1.1, x), h, 1 + .012 * sn(1.1, x)); g.restore(); }
  g.save(); g.translate(bx, by); g.rotate(br); g.scale(bs, bs); boatBack(); g.restore();
  if (jh <= 0) onBoat(hadija, hp, -56, H * .82); if (jf <= 0) onBoat(fox, fp, 62, F * .84);
  g.save(); g.translate(bx, by); g.rotate(br); g.scale(bs, bs); boatFront(); g.restore();
  for (i = 0; i < 6; i++){ var fk = (t * 1.1 + i / 6) % 1; g.globalAlpha = (1 - fk) * (1 - sail * .75); ell(bx + (118 - 10 * i % 3) * bs + fk * 30 * bs, by + 16 * bs - Math.sin(fk * PI) * 22 * bs, 8 * (1 - fk) + 2, 7 * (1 - fk) + 2, "#fff"); } g.globalAlpha = 1;
  wave(V * .735, 5, 60, 2.1, grad(V * .73, V, ["#2f96dfee", "#1f74c4"]), "#ffffff90");
  if (land > 0) beach(land);
  function jump(who, p, k, x0, y0, x1, h0, h1, spin, t1){
    var x = mix(x0, x1, ease(k)), y = mix(y0, gy, k) - Math.sin(k * PI) * V * .2, h = mix(h0, h1, k), sq = 1;
    if (k >= 1){ var a = seg(t1, t1 + .16), b = seg(t1 + .16, t1 + .5); sq = a < 1 ? 1 - .17 * Math.sin(a * PI / 2) : 1 - .17 * Math.cos(b * PI * 1.5) * (1 - b); var hop = cheer > 0 ? Math.abs(Math.sin((t - 6.15) * PI * 2.1)) * V * .035 * cheer : 0; y -= hop; sq += .012 * sn(.8, x1) + (hop ? .05 * (hop / (V * .035)) - .03 : 0);
      g.globalAlpha = .22 * (1 - hop / (V * .06)); ell(x, gy, h1 * .2, h1 * .035, "#1f5a2a"); g.globalAlpha = 1; dust(x, gy, t1); }
    else { g.globalAlpha = .18 * k; ell(x, gy, h1 * .16, h1 * .03, "#1f5a2a"); g.globalAlpha = 1; }
    put(who, p, x, y, h, sq, k < 1 ? spin * ease(k) : 0);
  }
  if (jh > 0) jump(hadija, hp, jh, bx - 56 * bs, by + 34 * bs, W * .33, H * .82, H, 0, 4.2);
  if (jf > 0) jump(fox, fp, jf, bx + 62 * bs, by + 34 * bs, W * .73, F * .84, F, PI * 2, 3.7);
  if (t > 4.3) title();
  var fi = 1 - seg(0, .35); if (fi > 0){ g.globalAlpha = fi; g.fillStyle = "#fff"; g.fillRect(0, 0, W, V); g.globalAlpha = 1; }
}
function dust(x, y, t0){ var k = seg(t0, t0 + .5); if (k <= 0 || k >= 1) return; g.globalAlpha = (1 - k) * .8; for (var i = 0; i < 8; i++) ell(x + (i - 3.5) * 22 * out(k) * W / 390, y - Math.sin(i) * 6 - 14 * k, 9 * (1 - k * .5), 7 * (1 - k * .5), "#fff6dc"); g.globalAlpha = 1; }

/* ---------- запуск ---------- */
function end(){ if (over) return; over = true; boot.classList.add("out"); setTimeout(function(){ boot.remove(); }, 450); }
function tick(now){
  if (over) return;
  if (last) t += Math.min(.05, (now - last) / 1000); else if (window.Live) Live.sfx("intro"); last = now;
  /* герои здороваются голосом телефона, когда появилось название */
  /* по-русски здоровается живой голос. Раз в день приветствие целиком: оно договаривается уже на главном экране */
  if (t > 4.35 && !said && st.lang === "ru"){ said = true; if (window.Hadija && loud() && (!window.Live || Live.opt.snd)){
    var day = new Date().toDateString(), full = false; try { full = localStorage.getItem("hfa_hi") !== day; localStorage.setItem("hfa_hi", day); } catch(e){}
    Hadija.say(full ? [["snd", "hd1"], ["snd", "hd2"], ["snd", "hd3"], ["snd", "yeah1"]] : [["snd", "hd1"], ["snd", "yeah1"]]); } }
  if (t > 5.7 && !said){ said = true; if (window.Hadija && loud() && (!window.Live || Live.opt.snd)) Hadija.say([["snd", "hello"], ["snd", "yeah1"]]); }
  if (t >= LEN){ end(); return; }
  frame(); requestAnimationFrame(tick);
}
function begin(){ if (last || over) return; boot.classList.add("run"); size(); requestAnimationFrame(tick); }
function poster(){ if (last || over) return; boot.classList.add("still"); setTimeout(end, 2500); }
window.addEventListener("resize", function(){ if (!over && last) size(); });
boot.onclick = tapped;
/* Мультик начинается сам. В приложении звук разрешён сразу; браузер включает его только после касания:
   там мультик идёт без звука, а первое касание начинает его сначала уже со звуком. */
var st = {}; try { st = JSON.parse(localStorage.getItem("hfa")) || {}; } catch(e){}
function word(o){ I18.grow(o); return o[I18.ALL.indexOf(st.lang)] || ""; }
function loud(){ var c = window.Live && Live.ctx && Live.ctx(); return !c || st.snd === false || c.state === "running"; }
function wait(){
  if (last || over || ready) return;
  if (st.res && Date.now() - st.res.at < 40000){ end(); return; }
  ready = true; boot.classList.add("run"); size(); t = 0; frame();
  if (st.snd === false && window.Live) Live.opt.snd = false;
  Away.back(function(){ if (window.Live && Live.ready && st.snd !== false) Live.ready(go); else go(); });
}
function go(){
  if (last || over) return;
  var b = document.createElement("button"); b.id = "skip"; b.innerHTML = "<span>" + (word(["Пропустить","O‘tkazish","Skip","Гузаштан","Өткізу"]) || "Skip") + "</span> ›"; b.onclick = function(e){ e.stopPropagation(); end(); }; boot.appendChild(b);
  if (!loud()){ mute = document.createElement("div"); mute.id = "mute"; mute.textContent = "🔇 " + (word(["Нажми, будет звук","Bos, ovoz chiqadi","Tap for sound","Пахш кун, садо мешавад","Бас, дыбыс шығады"]) || "Bos · Нажми · Tap"); boot.appendChild(mute); }
  begin();
}
var mute = null;
function tapped(){
  if (over) return;
  if (!last){ if (window.Live && Live.ready) Live.ready(go); return; }
  if (!mute){ end(); return; }
  mute.remove(); mute = null;
  Live.ready(function(){ if (over) return; t = 0; said = false; if (loud()) Live.sfx("intro"); });
}
im.onload = function(){ if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wait); else wait(); }; im.onerror = poster; im.src = "img/film.webp"; setTimeout(function(){ if (!im.complete) poster(); }, 6000);
window.Film = {at:function(x){ over = true; t = x; size(); frame(); }, len:LEN};
})();
