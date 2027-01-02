var LANG = "ru";
/* таджикский и казахский: задача составляется по-русски без падежей и родов, готовую фразу переводит i18n.js */
function NEWL(){ return LANG !== "ru" && LANG !== "uz" && LANG !== "en"; }
/* ===== помощники ===== */
function R(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function fmt(n){ var s = String(Math.abs(n)); if (s.length >= 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (n < 0 ? "−" : "") + s; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
function pl(n, f){ if (NEWL()) return f[2]; var a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return f[2]; if (b === 1) return f[0]; if (b >= 2 && b <= 4) return f[1]; return f[2]; }
function pn(n, f){ return fmt(n) + " " + pl(n, f); }
function X(ru, uz, en){ return LANG === "uz" ? uz : LANG === "en" ? en : ru; }
function enS(n, one, many){ return fmt(n) + " " + (n === 1 ? one : many); }
function art(w){ return (/^[aeiou]/i.test(w) ? "an " : "a ") + w; }
function num(q, ans, h){ return {t:"num", q:q, ans:ans, h:h}; }
function word(q, ans, u, h, extra){ var o = {t:"word", q:q, ans:ans, u:u || "", h:h}; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
function yn(q, truth, h, extra){ var o = {t:"yn", q:q, ans:truth ? "y" : "n", h:h}; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
function P_(e, t){ return {e:e, t:String(t)}; }
function near(v){ return Math.random() < 0.5 ? v : Math.max(1, v + pick([-3,-2,-1,1,2,3,4])); }

var NAMES = [ // ru, ru (у кого), женский, uz, en
  ["Мадина","Мадины",1,"Madina","Madina"],["Зарина","Зарины",1,"Zarina","Zarina"],["Малика","Малики",1,"Malika","Malika"],["Севара","Севары",1,"Sevara","Sevara"],
  ["Дильноза","Дильнозы",1,"Dilnoza","Dilnoza"],["Лола","Лолы",1,"Lola","Lola"],["Тимур","Тимура",0,"Timur","Timur"],["Алишер","Алишера",0,"Alisher","Alisher"],
  ["Рустам","Рустама",0,"Rustam","Rustam"],["Жасур","Жасура",0,"Jasur","Jasur"],["Бобур","Бобура",0,"Bobur","Bobur"],["Сардор","Сардора",0,"Sardor","Sardor"]];
var RU_NAMES = NAMES.map(function(x){ return [x[0], x[2], x[1]]; }), UZ_NAMES = NAMES.map(function(x){ return x[3]; }), EN_NAMES = NAMES.map(function(x){ return [x[4], x[2]]; });
function person(){
  var x = pick(NAMES);
  return { n:X(x[0], x[3], x[4]), f:NEWL() ? 0 : x[2], gen:x[1], uz:x[3], en:x[4],
    v:function(m, f){ return this.f ? f : m; },
    he:function(){ return X(this.f ? "она" : "он", "u", this.f ? "she" : "he"); },
    He:function(){ return X(this.f ? "Она" : "Он", "U", this.f ? "She" : "He"); } };
}

/* ===== рисунки ===== */
function svgWrap(inner, w, h){ return '<svg viewBox="0 0 ' + (w||260) + ' ' + (h||170) + '" class="figsvg" role="img" aria-hidden="true">' + inner + '</svg>'; }
function tx(x, y, s, sz, col){ return '<text x="' + (+x).toFixed(0) + '" y="' + (+y).toFixed(0) + '"' + (sz && sz !== 16 ? ' font-size="' + sz + '"' : '') + (col ? ' fill="' + col + '"' : '') + '>' + s + '</text>'; }
function rectFig(a, b, opt){ // a = длина (по горизонтали), b = ширина
  opt = opt || {};
  var k0 = Math.min(170 / a, 110 / b), W = Math.max(a * k0, 40), H = Math.max(b * k0, 30);
  var x = (260 - W) / 2, y = (170 - H) / 2 + 4, s = "";
  s += '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" fill="#fff3d6" stroke="#e38a32" stroke-width="3" rx="2"/>';
  if (opt.grid){ for (var i = 1; i < a; i++) s += '<line x1="' + (x + W*i/a) + '" y1="' + y + '" x2="' + (x + W*i/a) + '" y2="' + (y+H) + '" stroke="#f0c88a" stroke-width="1.2"/>'; for (var j = 1; j < b; j++) s += '<line x1="' + x + '" y1="' + (y + H*j/b) + '" x2="' + (x+W) + '" y2="' + (y + H*j/b) + '" stroke="#f0c88a" stroke-width="1.2"/>'; }
  if (a === b){ var tk = function(x1,y1,x2,y2){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#b15a12" stroke-width="3"/>'; };
    s += tk(x+W/2, y-6, x+W/2, y+6) + tk(x+W/2, y+H-6, x+W/2, y+H+6) + tk(x-6, y+H/2, x+6, y+H/2) + tk(x+W-6, y+H/2, x+W+6, y+H/2); }
  [[x,y],[x+W,y],[x,y+H],[x+W,y+H]].forEach(function(p){ s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#e38a32"/>'; });
  s += tx(x + W/2, y - 13, opt.top != null ? opt.top : a);
  s += tx(x - 18, y + H/2, opt.side != null ? opt.side : b);
  if (opt.inner) s += tx(x + W/2, y + H/2, opt.inner, 17, "#b15a12");
  return svgWrap(s);
}
function polyFig(n){
  var cx = 130, cy = 88, r = 62, pts = [], s = "";
  for (var i = 0; i < n; i++){ var ang = -Math.PI/2 + i * 2*Math.PI/n + (n === 4 ? Math.PI/4 : 0); pts.push([cx + r*Math.cos(ang), cy + r*Math.sin(ang)]); }
  s += '<polygon points="' + pts.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="#dff3ea" stroke="#2c9b72" stroke-width="3"/>';
  pts.forEach(function(p){ s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5" fill="#2c9b72"/>'; });
  return svgWrap(s);
}
function clockFig(h, m){
  var cx = 130, cy = 85, r = 72, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="#268eae" stroke-width="5"/>';
  for (var i = 1; i <= 12; i++){ var a = i * Math.PI/6 - Math.PI/2; s += tx(cx + (r-16)*Math.cos(a), cy + (r-16)*Math.sin(a), i, 13); }
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r-5) + '" fill="none" stroke="#9bb7c4" stroke-width="2.4" stroke-dasharray="1.2 ' + (2*Math.PI*(r-5)/60 - 1.2).toFixed(2) + '"/>';
  var ha = ((h % 12) + m/60) * Math.PI/6, ma = m * Math.PI/30;
  s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 36*Math.sin(ha)).toFixed(1) + '" y2="' + (cy - 36*Math.cos(ha)).toFixed(1) + '" stroke="#1d2f52" stroke-width="6" stroke-linecap="round"/>';
  s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 55*Math.sin(ma)).toFixed(1) + '" y2="' + (cy - 55*Math.cos(ma)).toFixed(1) + '" stroke="#d94c45" stroke-width="4" stroke-linecap="round"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#1d2f52"/>';
  return svgWrap(s);
}
function pizzaFig(d, eaten){
  var cx = 130, cy = 85, r = 70, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r+4) + '" fill="#e9b36a"/>';
  for (var i = 0; i < d; i++){
    var a0 = -Math.PI/2 + i*2*Math.PI/d, a1 = a0 + 2*Math.PI/d, gone = i < eaten;
    var p = "M" + cx + "," + cy + " L" + (cx + r*Math.cos(a0)).toFixed(1) + "," + (cy + r*Math.sin(a0)).toFixed(1) + " A" + r + "," + r + " 0 0 1 " + (cx + r*Math.cos(a1)).toFixed(1) + "," + (cy + r*Math.sin(a1)).toFixed(1) + " Z";
    s += '<path d="' + p + '" fill="' + (gone ? "#f4efe6" : "#f6c453") + '" stroke="#c9892e" stroke-width="2.5"' + (gone ? ' stroke-dasharray="5 4"' : '') + '/>';
    if (!gone){ var am = (a0 + a1)/2; s += '<circle cx="' + (cx + r*.55*Math.cos(am)).toFixed(1) + '" cy="' + (cy + r*.55*Math.sin(am)).toFixed(1) + '" r="6" fill="#d94c45"/>'; }
  }
  return svgWrap(s);
}
function barFig(d, a){
  var W = 220, x = 20, y = 60, h = 44, s = "";
  for (var i = 0; i < d; i++) s += '<rect x="' + (x + W*i/d).toFixed(1) + '" y="' + y + '" width="' + (W/d).toFixed(1) + '" height="' + h + '" fill="' + (i < a ? "#d65b85" : "#fff") + '" stroke="#b3416a" stroke-width="2.5"/>';
  s += tx(130, 35, a + "/" + d, 20, "#b3416a");
  return svgWrap(s, 260, 130);
}

/* ===== картинки к примерам ===== */
var FRUIT = ["🍎","🍐","🍊","🍓","🍋","🫐"];
function grpFig(parts){ // parts: {n,e} | "+" | "−" | "=" | "?"
  return '<div class="eqf">' + parts.map(function(p){
    if (typeof p === "string") return p === "?" ? '<span class="qbox">?</span>' : '<span class="op">' + p + '</span>';
    return '<span class="grp">' + new Array(p.n + 1).join('<i>' + p.e + '</i>') + '</span>';
  }).join("") + '</div>';
}
function arrayFig(rows, cols, col){
  col = col || "#e38a32";
  var r = Math.min(9, 150 / Math.max(rows, cols, 1)), gap = +(r * 2.4).toFixed(1), W = cols * gap, H = rows * gap, id = "d" + String(gap).replace(".", "_") + col.slice(1);
  return '<svg viewBox="0 0 ' + (W + 20).toFixed(0) + ' ' + (H + 20).toFixed(0) + '" width="' + (W + 20).toFixed(0) + '" height="' + (H + 20).toFixed(0) + '" class="figsvg arr" aria-hidden="true"><defs><pattern id="' + id + '" width="' + gap + '" height="' + gap + '" patternUnits="userSpaceOnUse"><circle cx="' + gap/2 + '" cy="' + gap/2 + '" r="' + r.toFixed(1) + '" fill="' + col + '"/></pattern></defs><rect x="0" y="0" width="' + W + '" height="' + H + '" transform="translate(10 10)" fill="url(#' + id + ')"/></svg>';
}
function gridFig(x, y, moves, pts){ // координатная сетка 0..10, ракета
  var c = 18, o = 30, s = "", N = 10;
  s += '<defs><pattern id="gp" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#cfe0f5"/></pattern></defs><rect x="' + o + '" y="' + o + '" width="' + (N*c) + '" height="' + (N*c) + '" fill="url(#gp)" stroke="#cfe0f5"/>';
  for (var i = 0; i <= N; i += 2){ s += tx(o + i*c, o + N*c + 13, i, 11, "#5f708b"); s += tx(o - 12, o + (N - i)*c, i, 11, "#5f708b"); }
  function P(px, py){ return [o + px*c, o + (N - py)*c]; }
  if (pts) pts.forEach(function(p){ var q = P(p[0], p[1]); s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7" fill="#4b78c9"/>'; s += tx(q[0], q[1] - 15, "(" + p[0] + "; " + p[1] + ")", 11, "#1d2f52"); });
  if (x != null){ var q0 = P(x, y); s += '<text x="' + q0[0] + '" y="' + q0[1] + '" text-anchor="middle" dominant-baseline="central" font-size="26">🚀</text>';
    if (moves) moves.forEach(function(m){ var q1 = P(m[0], m[1]), q2 = P(m[2], m[3]); s += '<line x1="' + q1[0] + '" y1="' + q1[1] + '" x2="' + q2[0] + '" y2="' + q2[1] + '" stroke="#d94c45" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#ah)"/>'; }); }
  return '<svg viewBox="0 0 240 240" class="figsvg" aria-hidden="true"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#d94c45"/></marker></defs>' + s + '</svg>';
}
function bars2Fig(a1, d1, a2, d2){
  var W = 220, x = 20, s = "";
  [[a1,d1,24],[a2,d2,88]].forEach(function(r){ for (var i = 0; i < r[1]; i++) s += '<rect x="' + (x + W*i/r[1]).toFixed(1) + '" y="' + r[2] + '" width="' + (W/r[1]).toFixed(1) + '" height="36" fill="' + (i < r[0] ? "#d65b85" : "#fff") + '" stroke="#b3416a" stroke-width="2.5"/>'; });
  return '<svg viewBox="0 0 260 140" class="figsvg" aria-hidden="true">' + s + '</svg>';
}
function clocks2Fig(h1, m1, h2, m2){ return '<div class="two">' + clockFig(h1, m1) + '<span class="op">→</span>' + clockFig(h2, m2) + '</div>'; }

function blk(n){ // сотни, десятки, единицы (символы #bH, #bT, #bO заданы в странице)
  var H = Math.floor(n/100), Tn = Math.floor(n/10) % 10, O = n % 10, x = 2, s = "";
  for (var i = 0; i < H; i++){ s += '<use href="#bH" x="' + x + '" y="2"/>'; x += 29; }
  for (i = 0; i < Tn; i++){ s += '<use href="#bT" x="' + x + '" y="2"/>'; x += 7; }
  if (O){ x += 2; for (i = 0; i < O; i++) s += '<use href="#bO" x="' + (x + (i % 2) * 7) + '" y="' + (23 - Math.floor(i/2) * 6) + '"/>'; x += O > 1 ? 14 : 7; }
  return '<svg viewBox="0 0 ' + Math.max(x, 8) + ' 32" width="' + Math.max(x, 8) * 1.3 + '" height="42" aria-hidden="true">' + s + '</svg>';
}
function blkFig(parts){ return '<div class="eqf blk">' + parts.map(function(p){ return typeof p === "number" ? '<span class="bg">' + blk(p) + '<small>' + fmt(p) + '</small></span>' : p === "?" ? '<span class="qbox">?</span>' : '<span class="op">' + p + '</span>'; }).join("") + '</div>'; }
/* ===== 1. Город чисел: сложение и вычитание трёх чисел ===== */
function gAddsub(l){
  var c = [null,{add:[1,9],sum:20,sub:null},{add:[5,40],sum:100,sub:[30,100]},{add:[40,450],sum:1000,sub:[300,1000]},
           {add:[300,4500],sum:10000,sub:[3000,10000]},{add:[2000,45000],sum:100000,sub:[30000,100000]}][l];
  var plus = !c.sub || Math.random() < 0.5, n, ans;
  if (plus){ do { n = [R(c.add[0],c.add[1]),R(c.add[0],c.add[1]),R(c.add[0],c.add[1])]; ans = n[0]+n[1]+n[2]; } while (ans > c.sum); }
  else { var a = R(c.sub[0], c.sub[1]), lo = Math.max(1, Math.floor(a/12)), b = R(lo, Math.floor(a*.55)), d = R(lo, Math.max(lo, a-b-1)); n = [a,b,d]; ans = a-b-d; }
  var first = plus ? n[0] + n[1] : n[0] - n[1];
  if (l === 1){ var o1 = num(n.map(fmt).join(" + ") + " =", ans, X("Посчитай все фрукты вместе.", "Barcha mevalarni birga sana.", "Count all the fruit together.")); o1.svg = grpFig([{n:n[0], e:"🍎"}, "+", {n:n[1], e:"🍐"}, "+", {n:n[2], e:"🍊"}]); return o1; }
  if (l === 2 || l === 3){ var ob = num(n.map(fmt).join(plus ? " + " : " − ") + " =", ans, X("Сначала посчитай " + fmt(n[0]) + (plus ? " + " : " − ") + fmt(n[1]) + " = " + fmt(first) + ", потом " + (plus ? "прибавь " : "вычти ") + fmt(n[2]) + ".", "Avval " + fmt(n[0]) + (plus ? " + " : " − ") + fmt(n[1]) + " = " + fmt(first) + ", keyin " + fmt(n[2]) + (plus ? " ni qo‘sh." : " ni ayir."), "First " + fmt(n[0]) + (plus ? " + " : " − ") + fmt(n[1]) + " = " + fmt(first) + ", then " + (plus ? "add " : "subtract ") + fmt(n[2]) + ".")); ob.svg = blkFig([n[0], plus ? "+" : "−", n[1], plus ? "+" : "−", n[2]]); return ob; }
  return num(n.map(fmt).join(plus ? " + " : " − ") + " =", ans,
    X("Сначала посчитай " + fmt(n[0]) + (plus ? " + " : " − ") + fmt(n[1]) + ", потом " + (plus ? "прибавь " : "вычти ") + fmt(n[2]) + ".",
      "Avval " + fmt(n[0]) + (plus ? " + " : " − ") + fmt(n[1]) + " ni hisobla, keyin " + fmt(n[2]) + (plus ? " ni qo‘sh." : " ni ayir."),
      "First work out " + fmt(n[0]) + (plus ? " + " : " − ") + fmt(n[1]) + ", then " + (plus ? "add " : "subtract ") + fmt(n[2]) + "."));
}

/* ===== 2. Пещера загадок: пропущенное число ===== */
function gMissing(l){
  var x, y, z, op;
  function pm(m){ op = pick(["+","−"]); if (op === "+"){ z = R(2,m); x = R(0,z); y = z-x; } else { x = R(2,m); y = R(0,x); z = x-y; } }
  function md(m){ op = pick(["×",":"]); var p = R(2,m), q = R(2,m); if (op === "×"){ x=p; y=q; z=p*q; } else { x=p*q; y=p; z=q; } }
  if (l === 1) pm(10); else if (l === 2) pm(20); else if (l === 3) pm(100); else if (l === 4) md(9); else { if (Math.random() < .5) pm(1000); else md(12); }
  var pos = R(0,2), parts = [fmt(x), op, fmt(y), "=", fmt(z)];
  parts[[0,2,4][pos]] = "□";
  var A_ = fmt(x), B_ = fmt(y), C_ = fmt(z), h;
  if (op === "+") h = pos === 2 ? X("Сложи " + A_ + " и " + B_ + ".", A_ + " va " + B_ + " ni qo‘sh.", "Add " + A_ + " and " + B_ + ".") : X("Из " + C_ + " вычти " + (pos === 0 ? B_ : A_) + ".", C_ + " dan " + (pos === 0 ? B_ : A_) + " ni ayir.", "Take " + (pos === 0 ? B_ : A_) + " away from " + C_ + ".");
  else if (op === "−") h = pos === 0 ? X("Сложи " + C_ + " и " + B_ + ".", C_ + " va " + B_ + " ni qo‘sh.", "Add " + C_ + " and " + B_ + ".") : pos === 1 ? X("Из " + A_ + " вычти " + C_ + ".", A_ + " dan " + C_ + " ni ayir.", "Take " + C_ + " away from " + A_ + ".") : X("Из " + A_ + " вычти " + B_ + ".", A_ + " dan " + B_ + " ni ayir.", "Take " + B_ + " away from " + A_ + ".");
  else if (op === "×") h = pos === 2 ? X("Умножь " + A_ + " на " + B_ + ".", A_ + " ni " + B_ + " ga ko‘paytir.", "Multiply " + A_ + " by " + B_ + ".") : X("Раздели " + C_ + " на " + (pos === 0 ? B_ : A_) + ".", C_ + " ni " + (pos === 0 ? B_ : A_) + " ga bo‘l.", "Divide " + C_ + " by " + (pos === 0 ? B_ : A_) + ".");
  else h = pos === 0 ? X("Умножь " + C_ + " на " + B_ + ".", C_ + " ni " + B_ + " ga ko‘paytir.", "Multiply " + C_ + " by " + B_ + ".") : pos === 1 ? X("Раздели " + A_ + " на " + C_ + ".", A_ + " ni " + C_ + " ga bo‘l.", "Divide " + A_ + " by " + C_ + ".") : X("Раздели " + A_ + " на " + B_ + ".", A_ + " ni " + B_ + " ga bo‘l.", "Divide " + A_ + " by " + B_ + ".");
  var o = {t:"inline", q:parts.join(" "), ans:[x,y,z][pos], h:h};
  if (l === 3){ var bp = [x, op, y, "=", z]; bp[[0,2,4][pos]] = "?"; o.svg = blkFig(bp); }
  if (l <= 2 && (op === "+" || op === "−")){ var e = pick(FRUIT), g = function(v){ return {n:v, e:e}; }, pp = [g(x), op, g(y), "=", g(z)]; pp[[0,2,4][pos]] = "?"; o.svg = grpFig(pp); }
  return o;
}

/* ===== 3. Фабрика чисел: умножение и деление ===== */
function gMultiply(l){
  var a, b, h = X("Вспомни таблицу умножения.", "Karra jadvalini esla.", "Remember the times table.");
  function cnt3(a, b){ return X("Считай по " + b + ": " + b + ", " + 2*b + ", " + 3*b + " … (" + a + " раз).", b + " dan sana: " + b + ", " + 2*b + ", " + 3*b + " … (" + a + " marta).", "Count in " + b + "s: " + b + ", " + 2*b + ", " + 3*b + " … (" + a + " times)."); }
  if (l === 1){ a = pick([2,3,4,5,10]); b = R(1,10); if (Math.random() < .5){ var t = a; a = b; b = t; } var o1 = num(a + " × " + b + " =", a*b, X(a + " рядов по " + b + " кружков.", a + " qator, har birida " + b + " ta doira.", a + " rows of " + b + " dots.")); o1.svg = arrayFig(a, b); return o1; }
  if (l === 2){ a = R(2,9); b = R(2,9); var o2 = num(a + " × " + b + " =", a*b, cnt3(a, b)); o2.svg = arrayFig(a, b); return o2; }
  if (l === 3){ a = R(2,10); b = R(2,10); return withSvg(num((a*b) + " : " + a + " =", b, X("Какое число умножить на " + a + ", чтобы получить " + (a*b) + "?", (a*b) + " hosil bo‘lishi uchun " + a + " ni nechaga ko‘paytirish kerak?", "What times " + a + " makes " + (a*b) + "?")), arrayFig(b, a, "#8b55d6")); }
  if (l === 4){
    var k = R(0,3); a = R(2,10); b = R(2,10);
    if (k === 0) return num(a + " × " + b + " =", a*b, cnt3(a, b));
    if (k === 1) return num((a*b) + " : " + b + " =", a, X("Сколько раз " + b + " помещается в " + (a*b) + "? " + b + " × ? = " + (a*b), (a*b) + " da " + b + " necha marta bor? " + b + " × ? = " + (a*b), "How many " + b + "s make " + (a*b) + "? " + b + " × ? = " + (a*b)));
    var p = pick([10,100]); a = R(2,99);
    var h2 = X("При умножении на " + p + " допиши " + (p === 10 ? "один ноль" : "два нуля") + ".", p + " ga ko‘paytirganda oxiriga " + (p === 10 ? "bitta nol" : "ikkita nol") + " qo‘sh.", "To multiply by " + p + ", add " + (p === 10 ? "one zero" : "two zeros") + ".");
    return k === 2 ? num(a + " × " + p + " =", a*p, h2) : num(fmt(a*p) + " : " + p + " =", a, h2);
  }
  if (Math.random() < .5){ a = R(12,49); b = R(2,9); var t1 = Math.floor(a/10)*10;
    return num(a + " × " + b + " =", a*b, X("Раздели: " + t1 + " × " + b + " и " + (a-t1) + " × " + b + ", потом сложи.", t1 + " × " + b + " va " + (a-t1) + " × " + b + " ni hisoblab, qo‘sh.", "Split it: " + t1 + " × " + b + " plus " + (a-t1) + " × " + b + ".")); }
  b = R(2,9); a = R(11, Math.floor(99/b)+10);
  return num((a*b) + " : " + b + " =", a, X("Проверь умножением: ответ × " + b + " = " + (a*b) + ".", "Ko‘paytirib tekshir: javob × " + b + " = " + (a*b) + ".", "Check: answer × " + b + " = " + (a*b) + "."));
}

function withSvg(o, s){ o.svg = s; return o; }
/* ===== 4. Долина сравнений ===== */
function sign(a, b){ return a < b ? "<" : a > b ? ">" : "="; }
function expr(max, mul){
  var k = mul ? R(0,3) : R(0,1), a, b;
  if (k === 0){ a = R(1,max); b = R(1,max); return {s:a + " + " + b, v:a+b}; }
  if (k === 1){ a = R(2,max*2); b = R(1,a); return {s:a + " − " + b, v:a-b}; }
  if (k === 2){ a = R(2,9); b = R(2,9); return {s:a + " × " + b, v:a*b}; }
  b = R(2,9); a = R(2,9); return {s:(a*b) + " : " + b, v:a};
}
function gCompare(l){
  var A, B, eq = Math.random() < .25;
  if (l <= 3){
    var mx = [0,20,100,1000][l], a = R(l === 1 ? 0 : 10, mx), b;
    if (eq) b = a;
    else if (l >= 2 && Math.random() < .35 && a >= 10 && a < 100){ var s = String(a); b = parseInt(s[1]+s[0],10); if (b === a || b < 1) b = a + R(1,9); }
    else { do { b = a + R(-Math.ceil(mx/8), Math.ceil(mx/8)); } while (b === a || b < 0 || b > mx); }
    A = {s:fmt(a), v:a}; B = {s:fmt(b), v:b};
  } else if (l === 4){
    A = expr(50, false); var n = eq ? A.v : Math.max(0, A.v + pick([-3,-2,-1,1,2,3])); B = {s:String(n), v:n};
    if (Math.random() < .5){ var t = A; A = B; B = t; }
  } else { A = expr(50, true); var tr = 0; do { B = expr(50, true); tr++; } while ((eq ? B.v !== A.v : Math.abs(B.v-A.v) > 6 || B.v === A.v) && tr < 400); }
  var cf = l === 1 ? grpFig([{n:A.v, e:"🔵"}, "?", {n:B.v, e:"🔴"}]) : l <= 3 ? blkFig([A.v, "?", B.v]) : undefined;
  var hc;
  if (l >= 4) hc = X("Сначала посчитай: " + A.s + " и " + B.s + ".", "Avval hisobla: " + A.s + " va " + B.s + ".", "First work out " + A.s + " and " + B.s + ".");
  else if (A.v >= 100 || B.v >= 100) hc = X("Сотни: у " + A.s + " — " + Math.floor(A.v/100) + ", у " + B.s + " — " + Math.floor(B.v/100) + ". Если равны, сравни десятки.", "Yuzliklar: " + A.s + " da " + Math.floor(A.v/100) + ", " + B.s + " da " + Math.floor(B.v/100) + ". Teng bo‘lsa, o‘nliklarni solishtir.", "Hundreds: " + A.s + " has " + Math.floor(A.v/100) + ", " + B.s + " has " + Math.floor(B.v/100) + ". If equal, compare the tens.");
  else hc = X("Десятки: у " + A.s + " — " + Math.floor(A.v/10) + ", у " + B.s + " — " + Math.floor(B.v/10) + ". Если равны, сравни единицы.", "O‘nliklar: " + A.s + " da " + Math.floor(A.v/10) + ", " + B.s + " da " + Math.floor(B.v/10) + ". Teng bo‘lsa, birliklarni solishtir.", "Tens: " + A.s + " has " + Math.floor(A.v/10) + ", " + B.s + " has " + Math.floor(B.v/10) + ". If equal, compare the ones.");
  return {t:"cmp", a:A.s, b:B.s, ans:sign(A.v, B.v), svg:cf, h:hc};
}

/* ===== 5. Лес чисел: числовые ряды ===== */
function gSeries(l){
  var q = [], i, s, d, c;
  if (l === 1){ s = R(1,10); d = pick([1,2]); for (i = 0; i < 8; i++) q.push(s+i*d); }
  else if (l === 2){ s = R(0,20); d = R(2,5); for (i = 0; i < 8; i++) q.push(s+i*d); }
  else if (l === 3){ d = R(3,10); if (Math.random() < .6){ s = R(0,30); for (i = 0; i < 8; i++) q.push(s+i*d); } else { s = 7*d + R(0,30); for (i = 0; i < 8; i++) q.push(s-i*d); } }
  else if (l === 4){ d = pick([8,9,11,12,15,20,25]); s = R(10,200); if (Math.random() < .6){ for (i = 0; i < 8; i++) q.push(s+i*d); } else { s += 7*d; for (i = 0; i < 8; i++) q.push(s-i*d); } }
  else { var k = R(0,3);
    if (k === 0){ s = R(1,4); for (i = 0; i < 8; i++) q.push(s*Math.pow(2,i)); }
    else if (k === 1){ s = R(1,9); d = R(1,3); c = s; for (i = 0; i < 8; i++){ q.push(c); c += d+i; } }
    else if (k === 2){ s = R(10,40); var up = R(4,9), dn = R(1,up-1); c = s; for (i = 0; i < 8; i++){ q.push(c); c += i % 2 === 0 ? up : -dn; } }
    else { s = R(0,3); for (i = 0; i < 8; i++) q.push((i+1+s)*(i+1+s)); } }
  var first = l === 5 ? 3 : 2;
  return {t:"ser", cells:q, blanks:shuffle([0,1,2,3,4,5,6,7].slice(first)).slice(0,3), h:X("Посмотри: " + q[0] + " → " + q[1] + " → " + q[2] + ". Как меняется число?", "Qara: " + q[0] + " → " + q[1] + " → " + q[2] + ". Son qanday o‘zgaryapti?", "Look: " + q[0] + " → " + q[1] + " → " + q[2] + ". How does it change?")};
}

/* ===== 6. Остров покупок ===== */
var RU_ITEMS = [["n","яблоко","яблоко","яблока","яблок"],["f","булочка","булочку","булочки","булочек"],["f","тетрадь","тетрадь","тетради","тетрадей"],
  ["m","карандаш","карандаш","карандаша","карандашей"],["m","банан","банан","банана","бананов"],["f","конфета","конфету","конфеты","конфет"],
  ["f","ручка","ручку","ручки","ручек"],["m","сок","сок","сока","соков"],["m","пирожок","пирожок","пирожка","пирожков"],["f","груша","грушу","груши","груш"],
  ["m","ластик","ластик","ластика","ластиков"],["f","игрушка","игрушку","игрушки","игрушек"]];
var UZ_ITEMS = ["olma","non","daftar","qalam","banan","konfet","ruchka","sharbat","somsa","nok","o‘chirg‘ich","o‘yinchoq"];
var EN_ITEMS = [["apple","apples"],["bun","buns"],["notebook","notebooks"],["pencil","pencils"],["banana","bananas"],["sweet","sweets"],["pen","pens"],["juice","juices"],["pie","pies"],["pear","pears"],["eraser","erasers"],["toy","toys"]];
var COIN = ["монета","монеты","монет"], COINA = ["монету","монеты","монет"];
function gShopping(l){
  var k = R(0,2), ix = shuffle([0,1,2,3,4,5,6,7,8,9,10,11]).slice(0,2), P = person(), a, b, n, p, q, m, tot, claim;
  var ri = [RU_ITEMS[ix[0]], RU_ITEMS[ix[1]]], ui = [UZ_ITEMS[ix[0]], UZ_ITEMS[ix[1]]], ei = [EN_ITEMS[ix[0]], EN_ITEMS[ix[1]]];
  function rcnt(n, it){ return n + " " + pl(n, [it[2], it[3], it[4]]); }
  function rone(it){ return {n:"Одно ", f:"Одна ", m:"Один "}[it[0]] + it[1]; }
  function ra(n){ return n + " " + pl(n, COINA); }
  function rn(n){ return n + " " + pl(n, COIN); }
  function ecnt(n, it){ return n + " " + (n === 1 ? it[0] : it[1]); }
  function ec(n){ return n + (n === 1 ? " coin" : " coins"); }
  var U = X("монет", "tanga", "coins");
  var EM = ["🍎","🥐","📓","✏️","🍌","🍬","🖊️","🧃","🥟","🍐","🧽","🧸"], em = [EM[ix[0]], EM[ix[1]]];
  function addPic(o){ var q = o.q, ps = [];
    [0,1].forEach(function(j){ if (q.indexOf(ri[j][1].slice(0,4)) >= 0 || q.indexOf(ri[j][2].slice(0,4)) >= 0 || q.indexOf(ui[j]) >= 0 || q.indexOf(ei[j][0]) >= 0) ps.push(P_(em[j], "")); });
    ps.push(P_("🪙", "")); o.pic = ps; return o; }
  function wS(q, a, u, h){ return addPic(word(q, a, u, h)); }
  function yS(q, tr, h){ return addPic(yn(q, tr, h)); }
  if (l === 1){
    if (k === 0){ n = R(2,5); p = R(2,4);
      return wS(X(rone(ri[0]) + " стоит " + ra(p) + ". Сколько монет нужно заплатить за " + rcnt(n, ri[0]) + "?", "Bitta " + ui[0] + " " + p + " tanga turadi. " + n + " ta " + ui[0] + " uchun necha tanga to‘lash kerak?", "One " + ei[0][0] + " costs " + ec(p) + ". How many coins do " + ecnt(n, ei[0]) + " cost?"), n*p, U, X("Умножь цену на количество.", "Narxni soniga ko‘paytir.", "Multiply the price by the number.")); }
    if (k === 1){ m = R(8,20); a = R(2,m-1);
      return wS(X("У " + P.gen + " было " + rn(m) + ". " + P.n + " " + P.v("потратил ", "потратила ") + ra(a) + ". Сколько монет у " + P.v("него", "неё") + " осталось?", P.n + "da " + m + " tanga bor edi. U " + a + " tanga sarfladi. Unda necha tanga qoldi?", P.n + " had " + ec(m) + " and spent " + ec(a) + ". How many coins are left?"), m-a, U, X("Из того, что было, вычти потраченное.", "Bor bo‘lganidan sarflanganini ayir.", "Take away what was spent.")); }
    a = R(2,9); b = R(2,9);
    return wS(X(P.n + " " + P.v("купил ", "купила ") + ri[0][2] + " за " + ra(a) + " и " + ri[1][2] + " за " + ra(b) + ". Сколько монет " + P.v("он потратил", "она потратила") + "?", P.n + " " + a + " tangaga " + ui[0] + " va " + b + " tangaga " + ui[1] + " sotib oldi. U necha tanga sarfladi?", P.n + " bought " + art(ei[0][0]) + " for " + ec(a) + " and " + art(ei[1][0]) + " for " + ec(b) + ". How many coins did " + P.he() + " spend?"), a+b, U, X("Сложи цены.", "Narxlarni qo‘sh.", "Add the prices."));
  }
  if (l === 2){
    if (k === 0){ a = R(3,15); b = R(3,15); m = a+b+R(2,25);
      return wS(X("У " + P.gen + " было " + rn(m) + ". " + P.He() + " " + P.v("купил ", "купила ") + ri[0][2] + " за " + ra(a) + " и " + ri[1][2] + " за " + ra(b) + ". Сколько монет у " + P.v("него", "неё") + " осталось?", P.n + "da " + m + " tanga bor edi. U " + a + " tangaga " + ui[0] + " va " + b + " tangaga " + ui[1] + " sotib oldi. Unda necha tanga qoldi?", P.n + " had " + ec(m) + ". " + P.He() + " bought " + art(ei[0][0]) + " for " + ec(a) + " and " + art(ei[1][0]) + " for " + ec(b) + ". How many coins are left?"), m-a-b, U, X("Сначала найди, сколько потрачено.", "Avval qancha sarflanganini top.", "First find how much was spent.")); }
    if (k === 1){ n = R(2,6); p = R(3,8);
      return wS(X(rone(ri[0]) + " стоит " + ra(p) + ". " + P.n + " " + P.v("купил ", "купила ") + rcnt(n, ri[0]) + ". Сколько монет " + P.v("он заплатил", "она заплатила") + "?", "Bitta " + ui[0] + " " + p + " tanga turadi. " + P.n + " " + n + " ta " + ui[0] + " sotib oldi. U necha tanga to‘ladi?", "One " + ei[0][0] + " costs " + ec(p) + ". " + P.n + " bought " + ecnt(n, ei[0]) + ". How many coins did " + P.he() + " pay?"), n*p, U, X("Умножь цену на количество.", "Narxni soniga ko‘paytir.", "Multiply the price by the number.")); }
    a = R(5,20); b = R(5,20); claim = near(a+b);
    return yS(X(P.n + " " + P.v("купил ", "купила ") + ri[0][2] + " за " + ra(a) + " и " + ri[1][2] + " за " + ra(b) + ". " + P.v("Он говорит, что потратил ", "Она говорит, что потратила ") + ra(claim) + ". Это верно?", P.n + " " + a + " tangaga " + ui[0] + " va " + b + " tangaga " + ui[1] + " sotib oldi. U jami " + claim + " tanga sarfladim, deydi. Bu to‘g‘rimi?", P.n + " bought " + art(ei[0][0]) + " for " + ec(a) + " and " + art(ei[1][0]) + " for " + ec(b) + ". " + P.He() + " says " + P.he() + " spent " + ec(claim) + ". Is that right?"), claim === a+b, X("Сложи цены и сравни.", "Narxlarni qo‘shib, solishtir.", "Add the prices and compare."));
  }
  if (l === 3){
    n = R(2,5); p = R(3,9); q = R(4,20); tot = n*p+q;
    var rb = P.n + " " + P.v("купил ", "купила ") + rcnt(n, ri[0]) + " по цене " + ra(p) + " за штуку и " + ri[1][2] + " за " + ra(q) + ".";
    var ub = P.n + " donasi " + p + " tangadan " + n + " ta " + ui[0] + " va " + q + " tangaga " + ui[1] + " sotib oldi.";
    var eb = P.n + " bought " + ecnt(n, ei[0]) + " at " + ec(p) + " each and " + art(ei[1][0]) + " for " + ec(q) + ".";
    var hh = X("Сначала умножь, потом прибавь.", "Avval ko‘paytir, keyin qo‘sh.", "Multiply first, then add.");
    if (k === 0) return wS(X(rb + " Сколько монет " + P.v("он потратил", "она потратила") + " всего?", ub + " U jami necha tanga sarfladi?", eb + " How many coins in total?"), tot, U, hh);
    if (k === 1){ claim = near(tot); return yS(X(rb + " " + P.v("Он думает, что потратил ", "Она думает, что потратила ") + ra(claim) + ". Это верно?", ub + " U jami " + claim + " tanga sarfladim, deb o‘ylaydi. Bu to‘g‘rimi?", eb + " " + P.He() + " thinks " + P.he() + " spent " + ec(claim) + ". Is that right?"), claim === tot, hh); }
    m = n*p + R(5,40);
    return wS(X("У " + P.gen + " было " + rn(m) + ". " + P.He() + " " + P.v("купил ", "купила ") + rcnt(n, ri[0]) + " по цене " + ra(p) + " за штуку. Сколько монет у " + P.v("него", "неё") + " осталось?", P.n + "da " + m + " tanga bor edi. U donasi " + p + " tangadan " + n + " ta " + ui[0] + " sotib oldi. Unda necha tanga qoldi?", P.n + " had " + ec(m) + " and bought " + ecnt(n, ei[0]) + " at " + ec(p) + " each. How many coins are left?"), m-n*p, U, hh);
  }
  if (l === 4){
    if (k === 0){ var kids = R(2,6), each = R(3,12);
      return wS(X("Мама дала " + ra(kids*each) + " и попросила поровну разделить их между " + kids + " детьми. Сколько монет получит каждый?", "Oyijon " + (kids*each) + " tangani " + kids + " ta bolaga teng bo‘lib berdi. Har bir bolaga necha tanga tegdi?", "Mum shared " + ec(kids*each) + " equally between " + kids + " children. How many coins does each child get?"), each, U, X("Раздели поровну — это деление.", "Teng bo‘lish — bu bo‘lish amali.", "Sharing equally means dividing.")); }
    if (k === 1){ p = R(3,12); n = R(3,9);
      return wS(X(rone(ri[0]) + " стоит " + ra(p) + ". Сколько " + ri[0][4] + " можно купить на " + ra(p*n) + "?", "Bitta " + ui[0] + " " + p + " tanga turadi. " + (p*n) + " tangaga nechta " + ui[0] + " sotib olish mumkin?", "One " + ei[0][0] + " costs " + ec(p) + ". How many " + ei[0][1] + " can you buy with " + ec(p*n) + "?"), n, X("штук", "ta", ""), X("Раздели деньги на цену.", "Pulni narxga bo‘l.", "Divide the money by the price.")); }
    p = R(4,15); n = R(3,7); m = n*p + pick([-6,-4,-2,-1,1,3,5,0]);
    return yS(X(rone(ri[0]) + " стоит " + ra(p) + ". У " + P.gen + " есть " + rn(m) + ". Хватит ли " + P.v("ему", "ей") + " денег, чтобы купить " + rcnt(n, ri[0]) + "?", "Bitta " + ui[0] + " " + p + " tanga turadi. " + P.n + "da " + m + " tanga bor. Unga " + n + " ta " + ui[0] + " sotib olishga puli yetadimi?", "One " + ei[0][0] + " costs " + ec(p) + ". " + P.n + " has " + ec(m) + ". Is it enough to buy " + ecnt(n, ei[0]) + "?"), m >= n*p, X("Найди стоимость покупки и сравни с деньгами.", "Xarid narxini topib, pul bilan solishtir.", "Find the total cost and compare."));
  }
  if (k === 0){ n = R(2,6); p = R(12,60); var kk = R(2,5); q = R(10,50); m = n*p + kk*q + R(10,200);
    return wS(X("У " + P.gen + " было " + rn(m) + ". " + P.He() + " " + P.v("купил ", "купила ") + rcnt(n, ri[0]) + " по цене " + ra(p) + " за штуку и " + rcnt(kk, ri[1]) + " по цене " + ra(q) + " за штуку. Сколько монет у " + P.v("него", "неё") + " осталось?", P.n + "da " + m + " tanga bor edi. U donasi " + p + " tangadan " + n + " ta " + ui[0] + " va donasi " + q + " tangadan " + kk + " ta " + ui[1] + " sotib oldi. Unda necha tanga qoldi?", P.n + " had " + ec(m) + ". " + P.He() + " bought " + ecnt(n, ei[0]) + " at " + ec(p) + " each and " + ecnt(kk, ei[1]) + " at " + ec(q) + " each. How many coins are left?"), m-n*p-kk*q, U, X("Найди стоимость каждой покупки, сложи и вычти из денег.", "Har bir xarid narxini topib, qo‘sh va puldan ayir.", "Find each cost, add them, then subtract.")); }
  if (k === 1){ var price = R(150,900), have = R(50,price-10), big = R(0,6);
    return wS(X(P.n + " хочет купить " + ["велосипед","самокат","рюкзак","конструктор","мяч","куклу","книгу"][big] + " за " + ra(price) + ". У " + P.v("него", "неё") + " есть " + rn(have) + ". Сколько монет " + P.v("ему", "ей") + " ещё не хватает?", P.n + " " + price + " tangaga " + ["velosiped","samokat","ryukzak","konstruktor","to‘p","qo‘g‘irchoq","kitob"][big] + " sotib olmoqchi. Unda " + have + " tanga bor. Yana necha tanga yetishmaydi?", P.n + " wants a " + ["bike","scooter","backpack","building set","ball","doll","book"][big] + " for " + ec(price) + " and has " + ec(have) + ". How many more coins are needed?"), price-have, U, X("Из цены вычти то, что есть.", "Narxdan bor pulni ayir.", "Subtract what you have from the price.")); }
  n = R(3,8); p = R(15,90); q = R(20,150); tot = n*p+q; claim = near(tot);
  return yS(X(P.n + " " + P.v("купил ", "купила ") + rcnt(n, ri[0]) + " по цене " + ra(p) + " за штуку и " + ri[1][2] + " за " + ra(q) + ". " + P.v("Он думает, что потратил ", "Она думает, что потратила ") + ra(claim) + ". Это верно?", P.n + " donasi " + p + " tangadan " + n + " ta " + ui[0] + " va " + q + " tangaga " + ui[1] + " sotib oldi. U jami " + claim + " tanga sarfladim, deb o‘ylaydi. Bu to‘g‘rimi?", P.n + " bought " + ecnt(n, ei[0]) + " at " + ec(p) + " each and " + art(ei[1][0]) + " for " + ec(q) + ". " + P.He() + " thinks " + P.he() + " spent " + ec(claim) + ". Is that right?"), claim === tot, X("Сначала умножь, потом прибавь и сравни.", "Avval ko‘paytir, keyin qo‘shib solishtir.", "Multiply, add, then compare."));
}

/* ===== 7. Часовая башня ===== */
var HOUR = ["час","часа","часов"], MIN = ["минута","минуты","минут"], MINA = ["минуту","минуты","минут"];
function hh(h, m){ return h + ":" + (m < 10 ? "0" : "") + m; }
function gClock(l){
  var h, d, m, a, b;
  if (l === 1){ h = R(1,8); d = R(1,4);
    return word(X("Сейчас " + hh(h,0) + ". Который час будет через " + pn(d, HOUR) + "?", "Hozir soat " + hh(h,0) + ". " + d + " soatdan keyin soat necha bo‘ladi?", "It is " + hh(h,0) + ". What time will it be in " + enS(d,"hour","hours") + "?"), h+d, X("часов", "soat", "o’clock"), X(h + " + " + d + " = ?", h + " + " + d + " = ?", h + " + " + d + " = ?"), {svg:clockFig(h, 0)}); }
  if (l === 2){ h = R(14,23); d = R(2,6); var r = (h+d) % 24, back = Math.random() < .4;
    if (back){ h = R(8,20); d = R(2,6);
      return word(X("Сейчас " + hh(h,0) + ". Который час был " + pn(d, HOUR) + " назад?", "Hozir soat " + hh(h,0) + ". " + d + " soat oldin soat necha edi?", "It is " + hh(h,0) + ". What time was it " + enS(d,"hour","hours") + " ago?"), h-d, X("часов", "soat", "o’clock"), X("Вычти часы.", "Soatlarni ayir.", "Subtract the hours."), {svg:clockFig(h, 0)}); }
    return word(X("Сейчас " + hh(h,0) + ". Который час будет через " + pn(d, HOUR) + "? (после 24:00 счёт начинается с 0)", "Hozir soat " + hh(h,0) + ". " + d + " soatdan keyin soat necha bo‘ladi? (24:00 dan keyin hisob 0 dan boshlanadi)", "It is " + hh(h,0) + ". What time will it be in " + enS(d,"hour","hours") + "? (after 24:00 we start again at 0)"), r, X("часов", "soat", "o’clock"), X("В сутках 24 часа.", "Bir sutkada 24 soat bor.", "A day has 24 hours.")); }
  if (l === 3){ var k = R(0,2);
    if (k === 0){ m = pick([10,15,20,25,30,35,40,45,50]); h = R(1,11);
      return word(X("Сейчас " + hh(h,m) + ". Сколько минут осталось до " + hh(h+1,0) + "?", "Hozir soat " + hh(h,m) + ". Soat " + hh(h+1,0) + " gacha necha daqiqa qoldi?", "It is " + hh(h,m) + ". How many minutes until " + hh(h+1,0) + "?"), 60-m, X("минут", "daqiqa", "minutes"), X("В часе 60 минут: 60 − " + m + ".", "Bir soatda 60 daqiqa: 60 − " + m + ".", "An hour has 60 minutes: 60 − " + m + "."), {svg:clockFig(h, m)}); }
    if (k === 1){ d = R(2,5); return word(X("Сколько минут в " + d + " часах?", d + " soatda necha daqiqa bor?", "How many minutes are in " + d + " hours?"), d*60, X("минут", "daqiqa", "minutes"), X("1 час = 60 минут.", "1 soat = 60 daqiqa.", "1 hour = 60 minutes.")); }
    h = R(7,16); m = pick([0,15,30]); d = pick([15,30,45]);
    var em = m + d, eh = h + Math.floor(em/60); em = em % 60;
    return word(X("Мультфильм начался в " + hh(h,m) + " и шёл " + pn(d, MINA) + ". Во сколько он закончился? Напиши минуты.", "Multfilm soat " + hh(h,m) + " da boshlanib, " + d + " daqiqa davom etdi. U soat nechada tugadi? Daqiqalarni yoz.", "A cartoon started at " + hh(h,m) + " and lasted " + d + " minutes. When did it end? Write the minutes."), em, X("минут (в " + eh + ":??)", "daqiqa (soat " + eh + ":??)", "minutes (" + eh + ":??)"), X("Прибавь минуты. 60 минут — это новый час.", "Daqiqalarni qo‘sh. 60 daqiqa — yangi soat.", "Add the minutes. 60 minutes make a new hour."), {svg:clockFig(h, m)}); }
  if (l === 4){ a = R(7,15); var am = pick([0,10,15,20,30,40,45]), dur = pick([25,30,35,40,45,50,55,70,80,90]);
    var tot = a*60+am+dur, bh = Math.floor(tot/60), bm = tot % 60;
    return word(X("Урок начался в " + hh(a,am) + " и закончился в " + hh(bh,bm) + ". Сколько минут длился урок?", "Dars soat " + hh(a,am) + " da boshlanib, " + hh(bh,bm) + " da tugadi. Dars necha daqiqa davom etdi?", "A lesson started at " + hh(a,am) + " and ended at " + hh(bh,bm) + ". How many minutes did it last?"), dur, X("минут", "daqiqa", "minutes"), (bh === a && am ? X("Часы те же, вычти минуты: " + bm + " − " + am + ".", "Soat o‘sha, daqiqalarni ayir: " + bm + " − " + am + ".", "The hour is the same. Subtract the minutes: " + bm + " − " + am + ".") : am === 0 ? X("От " + hh(a,0) + " до " + hh(bh,bm) + " — посчитай часы и минуты.", hh(a,0) + " dan " + hh(bh,bm) + " gacha soat va daqiqalarni sana.", "From " + hh(a,0) + " to " + hh(bh,bm) + ": count hours and minutes.") : X("До " + hh(a+1,0) + " — " + (60-am) + " мин, потом до " + hh(bh,bm) + ".", hh(a+1,0) + " gacha — " + (60-am) + " daqiqa, keyin " + hh(bh,bm) + " gacha.", "To " + hh(a+1,0) + " is " + (60-am) + " min, then on to " + hh(bh,bm) + ".")), {svg:clocks2Fig(a, am, bh, bm)}); }
  var k5 = R(0,2);
  if (k5 === 0){ h = R(1,4); m = pick([5,10,15,20,25,30,40,45,50]);
    return word(X("Сколько минут в " + h + " ч " + m + " мин?", h + " soat " + m + " daqiqada necha daqiqa bor?", "How many minutes are in " + h + " h " + m + " min?"), h*60+m, X("минут", "daqiqa", "minutes"), X("Часы умножь на 60 и прибавь минуты.", "Soatni 60 ga ko‘paytirib, daqiqani qo‘sh.", "Hours × 60, then add the minutes."), {pic:[P_("⏰", X(h + " ч", h + " soat", h + " h")), P_("⏱️", X(m + " мин", m + " daqiqa", m + " min"))]}); }
  if (k5 === 1){ d = R(2,7)*24; return word(X("Сколько суток в " + d + " часах?", d + " soatda necha sutka bor?", "How many days are in " + d + " hours?"), d/24, X("суток", "sutka", "days"), X("В сутках 24 часа.", "Bir sutkada 24 soat bor.", "A day has 24 hours."), {pic:[P_("🌞", "24"), P_("🌙", "")]}); }
  var w = R(2,6); return word(X("Сколько дней в " + w + " неделях?", w + " haftada necha kun bor?", "How many days are in " + w + " weeks?"), w*7, X("дней", "kun", "days"), X("В неделе 7 дней.", "Bir haftada 7 kun bor.", "A week has 7 days."), {pic:[P_("📅", "× " + w)]});
}

/* ===== 8. Остров геометрии ===== */
function gGeometry(l){
  var a, b, k = R(0,1), cm = X("см","sm","cm"), cm2 = X("см²","sm²","cm²");
  if (l === 1){
    if (k === 0){ var sh = R(0,3), sides = [3,4,5,6][sh];
      return word(X("Сколько углов у " + ["треугольника","квадрата","пятиугольника","шестиугольника"][sh] + "?", ["Uchburchakning","Kvadratning","Beshburchakning","Oltiburchakning"][sh] + " nechta burchagi bor?", "How many corners does a " + ["triangle","square","pentagon","hexagon"][sh] + " have?"), sides, "", X("Посчитай стороны — углов столько же.", "Tomonlarni sana — burchaklar ham shuncha.", "Count the sides — there are as many corners."), {svg:polyFig(sides)}); }
    a = R(1,9); return word(X("Сторона квадрата " + a + " " + cm + ". Найди его периметр.", "Kvadratning tomoni " + a + " " + cm + ". Uning perimetrini top.", "A square has sides of " + a + " " + cm + ". Find its perimeter."), 4*a, cm, X("У квадрата 4 равные стороны: " + a + " + " + a + " + " + a + " + " + a + ".", "Kvadratning 4 ta teng tomoni bor: " + a + " + " + a + " + " + a + " + " + a + ".", "4 equal sides: " + a + " + " + a + " + " + a + " + " + a + "."), {svg:rectFig(a, a, {side:""})});
  }
  if (l === 2){ a = R(2,12); b = R(2,12); return word(X("Длина прямоугольника " + a + " " + cm + ", ширина " + b + " " + cm + ". Найди периметр.", "To‘g‘ri to‘rtburchakning bo‘yi " + a + " " + cm + ", eni " + b + " " + cm + ". Perimetrini top.", "A rectangle is " + a + " " + cm + " long and " + b + " " + cm + " wide. Find the perimeter."), 2*(a+b), cm, X("Периметр = (" + a + " + " + b + ") × 2.", "Perimetr = (" + a + " + " + b + ") × 2.", "Perimeter = (" + a + " + " + b + ") × 2."), {svg:rectFig(a, b)}); }
  if (l === 3){ a = R(2,10); b = R(2,10); return word(X("Длина прямоугольника " + a + " " + cm + ", ширина " + b + " " + cm + ". Найди площадь.", "To‘g‘ri to‘rtburchakning bo‘yi " + a + " " + cm + ", eni " + b + " " + cm + ". Yuzini top.", "A rectangle is " + a + " " + cm + " long and " + b + " " + cm + " wide. Find the area."), a*b, cm2, X("Площадь = " + a + " × " + b + ". Можно посчитать клеточки.", "Yuza = " + a + " × " + b + ". Kataklarni sanash mumkin.", "Area = " + a + " × " + b + ". You can count the squares."), {svg:rectFig(a, b, {grid:true})}); }
  if (l === 4){
    if (k === 0){ a = R(2,15); return word(X("Периметр квадрата " + (4*a) + " " + cm + ". Найди его сторону.", "Kvadratning perimetri " + (4*a) + " " + cm + ". Uning tomonini top.", "A square has a perimeter of " + (4*a) + " " + cm + ". Find one side."), a, cm, X((4*a) + " : 4 = ?", (4*a) + " : 4 = ?", (4*a) + " ÷ 4 = ?"), {svg:rectFig(5, 5, {top:"?", side:"", inner:"P = " + (4*a)})}); }
    a = R(3,15); b = R(2,12); return word(X("Периметр прямоугольника " + (2*(a+b)) + " " + cm + ", длина " + a + " " + cm + ". Найди ширину.", "To‘g‘ri to‘rtburchakning perimetri " + (2*(a+b)) + " " + cm + ", bo‘yi " + a + " " + cm + ". Enini top.", "A rectangle has a perimeter of " + (2*(a+b)) + " " + cm + " and a length of " + a + " " + cm + ". Find the width."), b, cm, X((2*(a+b)) + " : 2 = " + (a+b) + ", потом " + (a+b) + " − " + a + ".", (2*(a+b)) + " : 2 = " + (a+b) + ", keyin " + (a+b) + " − " + a + ".", (2*(a+b)) + " ÷ 2 = " + (a+b) + ", then " + (a+b) + " − " + a + "."), {svg:rectFig(a, b, {side:"?", inner:"P = " + (2*(a+b))})});
  }
  if (k === 0){ a = R(3,20); b = R(2,12); return word(X("Площадь прямоугольника " + (a*b) + " " + cm2 + ", длина " + a + " " + cm + ". Найди ширину.", "To‘g‘ri to‘rtburchakning yuzi " + (a*b) + " " + cm2 + ", bo‘yi " + a + " " + cm + ". Enini top.", "A rectangle has an area of " + (a*b) + " " + cm2 + " and a length of " + a + " " + cm + ". Find the width."), b, cm, X((a*b) + " : " + a + " = ?", (a*b) + " : " + a + " = ?", (a*b) + " ÷ " + a + " = ?"), {svg:rectFig(a, b, {side:"?", inner:"S = " + (a*b)})}); }
  a = R(3,12); return word(X("Сторона квадрата " + a + " " + cm + ". Найди его площадь.", "Kvadratning tomoni " + a + " " + cm + ". Uning yuzini top.", "A square has sides of " + a + " " + cm + ". Find its area."), a*a, cm2, X("Площадь квадрата = " + a + " × " + a + ".", "Kvadrat yuzi = " + a + " × " + a + ".", "Area = " + a + " × " + a + "."), {svg:rectFig(a, a, {inner:"S = ?"})});
}

/* ===== 9. Остров дробей ===== */
var PART = ["равную часть","равные части","равных частей"];
function gFractions(l){
  var d, a, n, k = R(0,1);
  if (l === 1){ d = pick([2,3,4,5,6,8]); a = R(1,d-1);
    return word(X("Пиццу разрезали на " + pn(d, PART) + ". Съели " + pn(a, ["часть","части","частей"]) + ". Сколько частей осталось?", "Pitsa " + d + " ta teng bo‘lakka bo‘lindi. " + a + " ta bo‘lagi yeyildi. Necha bo‘lak qoldi?", "A pizza was cut into " + d + " equal slices. " + enS(a,"slice was","slices were") + " eaten. How many slices are left?"), d-a, X("частей", "bo‘lak", "slices"), X("Из всех частей вычти съеденные.", "Barcha bo‘laklardan yeyilganini ayir.", "Take the eaten slices away from all slices."), {svg:pizzaFig(d, a)}); }
  if (l === 2){ d = pick([2,3,4,5]); n = d*R(2,10);
    return word(X("Найди 1/" + d + " от " + n + ".", n + " ning 1/" + d + " qismini top.", "Find 1/" + d + " of " + n + "."), n/d, "", X("Чтобы найти 1/" + d + ", раздели: " + n + " : " + d + ".", "1/" + d + " ni topish uchun bo‘l: " + n + " : " + d + ".", "To find 1/" + d + ", divide: " + n + " ÷ " + d + "."), {svg:barFig(d, 1)}); }
  if (l === 3){ d = pick([3,4,5,6,8,10]); a = R(2,d-1); n = d*R(2,10);
    return word(X("Найди " + a + "/" + d + " от " + n + ".", n + " ning " + a + "/" + d + " qismini top.", "Find " + a + "/" + d + " of " + n + "."), n/d*a, "", X("Сначала " + n + " : " + d + " = " + (n/d) + ", потом умножь на " + a + ".", "Avval " + n + " : " + d + " = " + (n/d) + ", keyin " + a + " ga ko‘paytir.", "First " + n + " ÷ " + d + " = " + (n/d) + ", then multiply by " + a + "."), {svg:barFig(d, a)}); }
  if (l === 4){
    if (k === 0){ d = pick([5,6,7,8,9,10,12]); a = R(1,d-1); var b = R(1,d-1);
      return {t:"cmp", a:a + "/" + d, b:b + "/" + d, ans:sign(a,b), svg:bars2Fig(a, d, b, d), h:X("Знаменатели одинаковые — сравни числители.", "Maxrajlar bir xil — suratlarni solishtir.", "Same bottom numbers — compare the top numbers.")}; }
    var p = R(2,9), q = R(2,9); return {t:"cmp", a:"1/" + p, b:"1/" + q, ans:sign(q,p), svg:bars2Fig(1, p, 1, q), h:X("Чем на большее число частей делим, тем меньше каждая часть.", "Qancha ko‘p bo‘lakka bo‘linsa, har bo‘lak shuncha kichik.", "More slices means smaller slices.")};
  }
  if (k === 0){ d = pick([2,3,4,5,6]); a = R(2,12);
    return word(X("1/" + d + " числа равна " + a + ". Найди всё число.", "Sonning 1/" + d + " qismi " + a + " ga teng. Sonni top.", "1/" + d + " of a number is " + a + ". Find the number."), a*d, "", X("Всё число — это " + d + " таких частей: " + a + " × " + d + ".", "Butun son — " + d + " ta shunday qism: " + a + " × " + d + ".", "The whole is " + d + " such parts: " + a + " × " + d + ".")); }
  d = pick([5,7,8,9,10,12]); a = R(1,d-2); var c = R(1,d-1-a);
  return {t:"inline", q:a + "/" + d + " + " + c + "/" + d + " = □/" + d, ans:a+c, svg:bars2Fig(a, d, c, d), h:X("Сложи числители, знаменатель тот же.", "Suratlarni qo‘sh, maxraj o‘zgarmaydi.", "Add the top numbers; the bottom stays the same.")};
}

/* ===== 10. Лабиринт логики ===== */
function trainW(o, nums){ o.pic = nums.map(function(v){ return P_("🚃", v); }).concat([P_("🚃", "?")]); return o; }
function gLogic(l){ var o = gLogic0(l); if (!o.pic){ var m = o.q.match(/\d+/g) || []; if (/задумал|o‘yladim|thought/.test(o.q)) o.pic = [P_("🎁", "?")].concat(/умножил|ko‘paytirdim|multiplied/.test(o.q) ? [P_("➕", m[0]), P_("✖️", m[1]), P_("🟰", m[2])] : /вычел|ayirdim|took away/.test(o.q) ? [P_("➖", m[0]), P_("🟰", m[1])] : [P_("➕", m[0]), P_("🟰", m[1])]); else o.pic = [P_("🍬", m[0]), P_("🧒", "+" + m[1]), P_("👧", "?")]; } return o; }
function gLogic0(l){
  var s, d, x, a, b, k = R(0,1);
  if (l === 1){ s = R(1,20); d = R(1,5); return trainW(word(X("Продолжи ряд: ", "Qatorni davom ettir: ", "Continue: ") + [s, s+d, s+2*d, s+3*d].join(", ") + ", ?", s+4*d, "", X("Найди, на сколько растёт ряд.", "Qator qanchaga oshishini top.", "Find how much it grows each time.")), [s, s+d, s+2*d, s+3*d]); }
  if (l === 2){ d = R(2,9); s = R(5*d, 5*d+30); return trainW(word(X("Продолжи ряд: ", "Qatorni davom ettir: ", "Continue: ") + [s, s-d, s-2*d, s-3*d].join(", ") + ", ?", s-4*d, "", X("Ряд уменьшается на одно и то же число.", "Qator bir xil songa kamayadi.", "It goes down by the same amount.")), [s, s-d, s-2*d, s-3*d]); }
  if (l === 3){ x = R(2,40); a = R(2,20);
    if (k === 0) return word(X("Я задумал число, прибавил " + a + " и получил " + (x+a) + ". Какое число я задумал?", "Men son o‘yladim, unga " + a + " ni qo‘shdim va " + (x+a) + " hosil bo‘ldi. Qaysi sonni o‘yladim?", "I thought of a number, added " + a + " and got " + (x+a) + ". What was my number?"), x, "", X("Сделай обратное действие: вычти.", "Teskari amalni bajar: ayir.", "Do the opposite: subtract."));
    return word(X("Я задумал число, вычел " + a + " и получил " + x + ". Какое число я задумал?", "Men son o‘yladim, undan " + a + " ni ayirdim va " + x + " hosil bo‘ldi. Qaysi sonni o‘yladim?", "I thought of a number, took away " + a + " and got " + x + ". What was my number?"), x+a, "", X("Сделай обратное действие: прибавь.", "Teskari amalni bajar: qo‘sh.", "Do the opposite: add.")); }
  if (l === 4){ x = R(2,12); a = R(2,9); b = R(2,5);
    return word(X("Я задумал число, прибавил " + a + ", потом умножил на " + b + " и получил " + ((x+a)*b) + ". Какое число я задумал?", "Men son o‘yladim, unga " + a + " ni qo‘shdim, keyin " + b + " ga ko‘paytirdim va " + ((x+a)*b) + " hosil bo‘ldi. Qaysi sonni o‘yladim?", "I thought of a number, added " + a + ", multiplied by " + b + " and got " + ((x+a)*b) + ". What was my number?"), x, "", X("Иди с конца: раздели на " + b + ", потом вычти " + a + ".", "Oxiridan boshla: " + b + " ga bo‘l, keyin " + a + " ni ayir.", "Work backwards: divide by " + b + ", then subtract " + a + ".")); }
  if (k === 0){ var P1 = person(), P2 = person(); while (P2.gen === P1.gen || P2.uz === P1.uz || P2.en === P1.en) P2 = person(); var y = R(3,20), dd = R(1,10);
    return word(X("У " + P1.gen + " и " + P2.gen + " вместе " + pn(2*y+dd, ["конфета","конфеты","конфет"]) + ". У " + P1.gen + " на " + dd + " больше. Сколько конфет у " + P2.gen + "?", P1.n + " va " + P2.n + "da birgalikda " + (2*y+dd) + " ta konfet bor. " + P1.n + "da " + dd + " ta ko‘proq. " + P2.n + "da nechta konfet bor?", P1.n + " and " + P2.n + " have " + (2*y+dd) + " sweets together. " + P1.n + " has " + dd + " more. How many does " + P2.n + " have?"), y, X("конфет", "ta", "sweets"), X("Убери лишние " + dd + ", остальное раздели пополам.", "Ortiqcha " + dd + " tani olib tashla, qolganini teng bo‘l.", "Remove the extra " + dd + " and halve the rest.")); }
  s = R(1,5); var m = pick([2,3]); return trainW(word(X("Продолжи ряд: ", "Qatorni davom ettir: ", "Continue: ") + [s, s*m, s*m*m, s*m*m*m].join(", ") + ", ?", s*Math.pow(m,4), "", X("Каждое число в " + m + " раза больше предыдущего.", "Har bir son oldingisidan " + m + " marta katta.", "Each number is " + m + " times the one before.")), [s, s*m, s*m*m, s*m*m*m]);
}

/* ===== 11. Строительный остров: единицы измерения ===== */
function measFig(segs, segLabel, caption, extra){ // segs: число целых отрезков; extra: {w (0..1), label} дополнительный кусок
  var W = 230, x0 = 15, y = 70, n = segs + (extra ? extra.w : 0), sw = W / Math.max(n, 1), s = "";
  s += tx(130, 22, caption, 15, "#b15a12");
  for (var i = 0; i < segs; i++){
    var x = x0 + i * sw;
    s += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + sw.toFixed(1) + '" height="26" fill="' + (i % 2 ? "#ffe2b3" : "#ffd08a") + '" stroke="#c97a1e" stroke-width="2"/>';
    if (sw > 40){ var dpath = ""; for (var k = 1; k < 10; k++) dpath += "M" + (x + sw*k/10).toFixed(0) + " " + y + "v" + (k === 5 ? 13 : 8); s += '<path d="' + dpath + '" stroke="#c97a1e" stroke-width="1.2"/>'; }
    if (sw > 28) s += tx(x + sw/2, y + 44, segLabel, sw > 50 ? 13 : 10);
  }
  if (extra){ var xe = x0 + segs * sw, ew = Math.max(sw * extra.w, 18);
    s += '<rect x="' + xe.toFixed(1) + '" y="' + y + '" width="' + ew.toFixed(1) + '" height="26" fill="#d9ecff" stroke="#3976db" stroke-width="2"/>';
    s += tx(Math.min(xe + ew/2, 225), y - 12, extra.label, 12, "#3976db"); }
  if (sw <= 28) s += tx(130, y + 44, segs + " × " + segLabel, 14);
  return svgWrap(s, 260, 130);
}
function weightsFig(kg, g, cap, kgL, gL){
  var s = tx(130, 18, cap, 15, "#b15a12"), n = Math.min(kg, 9), w = Math.min(40, 200 / (n + (g ? 1 : 0))), x0 = 130 - (w * (n + (g ? .8 : 0)) + 4 * n) / 2;
  for (var i = 0; i < n; i++){ var x = x0 + i * (w + 4);
    s += '<path d="M' + (x + w*.3).toFixed(1) + ',48 a' + (w*.2).toFixed(1) + ',' + (w*.2).toFixed(1) + ' 0 0 1 ' + (w*.4).toFixed(1) + ',0" fill="none" stroke="#5f708b" stroke-width="4"/>';
    s += '<path d="M' + (x + w*.1).toFixed(1) + ',100 L' + (x + w*.2).toFixed(1) + ',50 L' + (x + w*.8).toFixed(1) + ',50 L' + (x + w*.9).toFixed(1) + ',100 Z" fill="#5f708b"/>';
    if (w >= 36) s += tx(x + w/2, 80, kgL, 10, "#fff"); }
  if (w < 36) s += tx(130, 116, n + " × " + kgL, 13);
  if (g){ var xg = x0 + n * (w + 4); s += '<rect x="' + xg.toFixed(1) + '" y="72" width="' + (w*.8).toFixed(1) + '" height="28" rx="4" fill="#3976db"/>' + tx(Math.min(xg + w*.4, 225), 60, g + " " + gL, 11, "#3976db"); }
  return svgWrap(s, 260, 128);
}
function boardFig(a, b, cut, cap){
  var tot = a*100 + b, W = 220, x0 = 20, cw = W * cut / tot, s = tx(130, 22, cap, 14, "#b15a12");
  s += '<rect x="' + x0 + '" y="50" width="' + (W - cw).toFixed(1) + '" height="30" fill="#e2b77a" stroke="#9a6a2c" stroke-width="2"/>';
  s += '<rect x="' + (x0 + W - cw).toFixed(1) + '" y="50" width="' + cw.toFixed(1) + '" height="30" fill="#fff" stroke="#9a6a2c" stroke-width="2" stroke-dasharray="5 4"/>';
  s += tx(x0 + W - cw/2, 100, cut + " " + X("см","sm","cm"), 12, "#d94c45");
  s += tx(x0 + (W - cw)/2, 100, "?", 18);
  return svgWrap(s, 260, 120);
}
function gMeasure(l){
  var a, b, k = R(0,1);
  var U = {cm:X("см","sm","cm"), dm:X("дм","dm","dm"), m:X("м","m","m"), km:X("км","km","km"), g:X("г","g","g"), kg:X("кг","kg","kg")};
  var FULL = {cm:X("сантиметров","santimetr","centimetres"), dm:X("дециметров","detsimetr","decimetres"), m:X("метров","metr","metres"), g:X("граммов","gramm","grams")};
  function q(from, to){ return X("Сколько " + FULL[to] + " в " + from + "?", from + " da necha " + FULL[to] + " bor?", "How many " + FULL[to] + " are in " + from + "?"); }
  if (l === 1){ a = R(1,9); return word(q(a + " " + U.dm, "cm"), a*10, U.cm, X("1 дм = 10 см.", "1 dm = 10 sm.", "1 dm = 10 cm."), {svg:measFig(a, "1 " + U.dm, "1 " + U.dm + " = 10 " + U.cm)}); }
  if (l === 2){ a = R(1,9); return k ? word(q(a + " " + U.m, "cm"), a*100, U.cm, X("1 м = 100 см.", "1 m = 100 sm.", "1 m = 100 cm."), {svg:measFig(a, "1 " + U.m, "1 " + U.m + " = 100 " + U.cm)})
                                     : word(q(a + " " + U.m, "dm"), a*10, U.dm, X("1 м = 10 дм.", "1 m = 10 dm.", "1 m = 10 dm."), {svg:measFig(a, "1 " + U.m, "1 " + U.m + " = 10 " + U.dm)}); }
  if (l === 3){ a = R(1,9); b = R(1,99);
    return k ? word(q(a + " " + U.m + " " + b + " " + U.cm, "cm"), a*100+b, U.cm, X("Метры переведи в сантиметры и прибавь.", "Metrni santimetrga aylantirib, qo‘sh.", "Change metres to centimetres, then add."), {svg:measFig(a, "1 " + U.m, "1 " + U.m + " = 100 " + U.cm, {w:b/100, label:b + " " + U.cm})})
             : word(q(a + " " + U.kg, "g"), a*1000, U.g, X("1 кг = 1000 г.", "1 kg = 1000 g.", "1 kg = 1000 g."), {svg:weightsFig(a, 0, "1 " + U.kg + " = 1000 " + U.g, "1 " + U.kg, U.g)}); }
  if (l === 4){ a = R(2,9); b = R(1,999);
    return k ? word(q(fmt(a*100) + " " + U.cm, "m"), a, U.m, X("Раздели на 100.", "100 ga bo‘l.", "Divide by 100."), {svg:measFig(a, "100 " + U.cm, "100 " + U.cm + " = 1 " + U.m)})
             : word(q(a + " " + U.kg + " " + b + " " + U.g, "g"), a*1000+b, U.g, X("Килограммы переведи в граммы и прибавь.", "Kilogrammni grammga aylantirib, qo‘sh.", "Change kg to g, then add."), {svg:weightsFig(a, b, "1 " + U.kg + " = 1000 " + U.g, "1 " + U.kg, U.g)}); }
  if (k === 0){ a = R(1,4); b = R(10,90); var cut = R(15, a*100+b-5);
    return word(X("Доска длиной " + a + " м " + b + " см. От неё отпилили " + cut + " см. Сколько сантиметров осталось?", "Taxtaning uzunligi " + a + " m " + b + " sm. Undan " + cut + " sm arralab olindi. Necha santimetr qoldi?", "A board is " + a + " m " + b + " cm long. " + cut + " cm was cut off. How many centimetres are left?"), a*100+b-cut, U.cm, X("Переведи всё в сантиметры.", "Hammasini santimetrga aylantir.", "Change everything to centimetres."), {svg:boardFig(a, b, cut, a + " " + U.m + " " + b + " " + U.cm)}); }
  a = R(1,9); b = R(1,999); return word(q(a + " " + U.km + " " + b + " " + U.m, "m"), a*1000+b, U.m, X("1 км = 1000 м.", "1 km = 1000 m.", "1 km = 1000 m."), {svg:measFig(a, "1 " + U.km, "1 " + U.km + " = 1000 " + U.m, {w:Math.max(b/1000, .15), label:b + " " + U.m})});
}
/* ===== 12. Банк сокровищ ===== */
function gBank(l){
  var S = X("сум","so‘m","soum"), a, b, n, p, k = R(0,1);
  if (l === 1){ a = R(1,9)*100; b = R(1,9)*100; return word(X("В копилке " + fmt(a) + " сум и " + fmt(b) + " сум. Сколько всего?", "Cho‘chqachada " + fmt(a) + " so‘m va " + fmt(b) + " so‘m bor. Jami qancha?", "A piggy bank has " + fmt(a) + " soum and " + fmt(b) + " soum. How much in total?"), a+b, S, X("Сложи сотни.", "Yuzliklarni qo‘sh.", "Add the hundreds."), {pic:[P_("💵", fmt(a)), P_("💵", fmt(b)), P_("🐷", "")]}); }
  if (l === 2){ p = R(2,9)*100; var pay = 1000; if (p >= 1000) p = 900;
    return word(X("Тетрадь стоит " + fmt(p) + " сум. Дали 1 000 сум. Сколько сдачи?", "Daftar " + fmt(p) + " so‘m turadi. 1 000 so‘m berildi. Qancha qaytim?", "A notebook costs " + fmt(p) + " soum. You pay 1 000 soum. How much change?"), pay-p, S, X("Из 1000 вычти цену.", "1000 dan narxni ayir.", "Take the price away from 1000."), {pic:[P_("📓", fmt(p)), P_("💵", "1 000")]}); }
  if (l === 3){ p = R(5,30)*100; n = R(2,5); var paid = p*n + R(1,5)*100;
    return word(X("Одна игрушка стоит " + fmt(p) + " сум. Купили " + pn(n, ["игрушку","игрушки","игрушек"]) + " и дали " + fmt(paid) + " сум. Сколько сдачи?", "Bitta o‘yinchoq " + fmt(p) + " so‘m turadi. " + n + " ta o‘yinchoq sotib olib, " + fmt(paid) + " so‘m berildi. Qancha qaytim?", "One toy costs " + fmt(p) + " soum. You buy " + n + " toys and pay " + fmt(paid) + " soum. How much change?"), paid-p*n, S, X("Найди стоимость, потом вычти из данных денег.", "Narxni topib, berilgan puldan ayir.", "Find the cost, then subtract it."), {pic:[P_("🧸", fmt(p) + " × " + n), P_("💵", fmt(paid))]}); }
  if (l === 4){ p = R(2,9)*100; n = R(3,12);
    var BP = person();
    return k ? word(X("Каждый день " + BP.n + " откладывает " + fmt(p) + " сум. Сколько накопится за " + pn(n, ["день","дня","дней"]) + "?", "Har kuni " + BP.n + " " + fmt(p) + " so‘m yig‘adi. " + n + " kunda qancha yig‘iladi?", BP.n + " saves " + fmt(p) + " soum every day. How much after " + n + " days?"), p*n, S, X("Умножь на число дней.", "Kunlar soniga ko‘paytir.", "Multiply by the number of days."), {pic:[P_("🐷", fmt(p)), P_("📅", "× " + n)]})
             : word(X("Нужно накопить " + fmt(p*n) + " сум, откладывая по " + fmt(p) + " сум в день. Сколько дней понадобится?", fmt(p*n) + " so‘m yig‘ish kerak, har kuni " + fmt(p) + " so‘mdan. Necha kun kerak?", "You need " + fmt(p*n) + " soum and save " + fmt(p) + " soum a day. How many days?"), n, X("дней","kun","days"), X("Раздели сумму на дневной вклад.", "Summani kunlik yig‘imga bo‘l.", "Divide the total by the daily amount."), {pic:[P_("🎯", fmt(p*n)), P_("🐷", fmt(p))]}); }
  a = R(20,90)*1000; var s1 = R(3,15)*1000, s2 = R(2,10)*1000;
  return word(X("На счёте было " + fmt(a) + " сум. Сняли " + fmt(s1) + " сум, потом положили " + fmt(s2) + " сум. Сколько стало?", "Hisobda " + fmt(a) + " so‘m bor edi. " + fmt(s1) + " so‘m yechildi, keyin " + fmt(s2) + " so‘m qo‘yildi. Qancha bo‘ldi?", "An account had " + fmt(a) + " soum. " + fmt(s1) + " soum was taken out, then " + fmt(s2) + " soum was put in. How much now?"), a-s1+s2, S, X("Сначала вычти, потом прибавь.", "Avval ayir, keyin qo‘sh.", "Subtract first, then add."), {pic:[P_("🏦", fmt(a)), P_("➖", fmt(s1)), P_("➕", fmt(s2))]});
}

/* ===== 13. Космическая станция ===== */
var CELL = ["клетку","клетки","клеток"];
function gSpace(l){
  var x = R(1,6), y = R(1,6), d = R(1,4), k = R(0,1);
  if (l === 1) return fixSpace(x, y, d, k, 0);
  if (l === 2) return fixSpace(x, y, d, k, 1);
  if (l === 3){ var dx = R(1,4), dy = R(1,4), ask = R(0,1);
    return word(X("Ракета в точке (" + x + "; " + y + "). Она сдвинулась на " + pn(dx, CELL) + " вправо и на " + pn(dy, CELL) + " вверх. Какой стала " + (ask ? "вторая" : "первая") + " координата?", "Raketa (" + x + "; " + y + ") nuqtada. U " + dx + " katak o‘ngga va " + dy + " katak yuqoriga siljidi. " + (ask ? "Ikkinchi" : "Birinchi") + " koordinata nechaga teng?", "A rocket at (" + x + "; " + y + ") moves " + dx + " right and " + dy + " up. What is the " + (ask ? "second" : "first") + " number now?"), ask ? y+dy : x+dx, "", X("Первая координата — вправо/влево, вторая — вверх/вниз.", "Birinchi koordinata — o‘ng/chap, ikkinchisi — yuqori/past.", "First number: left/right. Second: up/down."), {svg:gridFig(x, y, [[x, y, x+dx, y], [x+dx, y, x+dx, y+dy]])}); }
  if (l === 4){ var a = R(1,8), b = a + R(2,9);
    return word(X("Сколько клеток между точками (" + a + "; " + y + ") и (" + b + "; " + y + ")?", "(" + a + "; " + y + ") va (" + b + "; " + y + ") nuqtalar orasida necha katak bor?", "How many squares apart are (" + a + "; " + y + ") and (" + b + "; " + y + ")?"), b-a, X("клеток","katak","squares"), X("Вычти меньшую координату из большей.", "Kattasidan kichigini ayir.", "Subtract the smaller number from the bigger one."), {svg:gridFig(null, null, null, [[a, y], [b, y]])}); }
  var v = R(2,9)*10, t = R(2,9);
  return k ? word(X("Ракета пролетает " + v + " км за минуту. Сколько километров она пролетит за " + pn(t, MINA) + "?", "Raketa bir daqiqada " + v + " km uchadi. " + t + " daqiqada necha km uchadi?", "A rocket flies " + v + " km a minute. How far in " + t + " minutes?"), v*t, X("км","km","km"), X("Скорость × время.", "Tezlik × vaqt.", "Speed × time."), {pic:[P_("🚀", v + X(" км/мин", " km/daq", " km/min")), P_("⏱️", t + X(" мин", " daq", " min"))]})
           : word(X("Ракете нужно пролететь " + (v*t) + " км. Она летит " + v + " км в минуту. Сколько минут займёт полёт?", "Raketa " + (v*t) + " km uchishi kerak. U bir daqiqada " + v + " km uchadi. Necha daqiqa kerak?", "A rocket must fly " + (v*t) + " km at " + v + " km a minute. How many minutes?"), t, X("минут","daqiqa","minutes"), X("Расстояние : скорость.", "Masofa : tezlik.", "Distance ÷ speed."), {pic:[P_("🪐", (v*t) + X(" км", " km", " km")), P_("🚀", v + X(" км/мин", " km/daq", " km/min"))]});
}
function fixSpace(x, y, d, k, axis){
  if (!k && (axis ? y : x) - d < 0) k = 1;
  var v = axis ? y : x, ans = k ? v + d : v - d, nx = axis ? x : ans, ny = axis ? ans : y;
  var dirR = axis ? (k ? "вверх" : "вниз") : (k ? "вправо" : "влево"), dirU = axis ? (k ? "yuqoriga" : "pastga") : (k ? "o‘ngga" : "chapga"), dirE = axis ? (k ? "up" : "down") : (k ? "right" : "left");
  return word(X("Ракета стоит в точке (" + x + "; " + y + "). Она сдвинулась на " + pn(d, CELL) + " " + dirR + ". Какой стала " + (axis ? "вторая" : "первая") + " координата?", "Raketa (" + x + "; " + y + ") nuqtada. U " + d + " katak " + dirU + " siljidi. " + (axis ? "Ikkinchi" : "Birinchi") + " koordinata nechaga teng bo‘ldi?", "A rocket is at (" + x + "; " + y + "). It moves " + enS(d,"square","squares") + " " + dirE + ". What is the " + (axis ? "second" : "first") + " number now?"), ans, "",
    axis ? X("Вверх — прибавляем, вниз — вычитаем.", "Yuqoriga — qo‘shamiz, pastga — ayiramiz.", "Up adds, down subtracts.") : X("Вправо — прибавляем, влево — вычитаем.", "O‘ngga — qo‘shamiz, chapga — ayiramiz.", "Right adds, left subtracts."), {svg:gridFig(x, y, [[x, y, nx, ny]])});
}

/* ===== 14. Остров диаграмм ===== */
function gCharts(l){
  var names = shuffle([[X("Яблоки","Olma","Apples"),"#e2533f"],[X("Груши","Nok","Pears"),"#8cbf3f"],[X("Сливы","Olxo‘ri","Plums"),"#7a4fc2"],[X("Бананы","Banan","Bananas"),"#e8b923"],[X("Апельсины","Apelsin","Oranges"),"#f08a24"]]).slice(0, l >= 3 ? 4 : 3);
  var scale = l === 5 ? pick([2,5,10]) : 1, max = l === 1 ? 10 : l === 2 ? 15 : 20;
  var vals = names.map(function(){ return R(2, max) * scale; });
  if (l === 4){ var mx = Math.max.apply(null, vals); if (vals.filter(function(v){ return v === mx; }).length > 1){ vals[0] = mx + scale; } }
  var chart = {rows:names.map(function(n, i){ return [n[0], vals[i], n[1]]; }), max:Math.max.apply(null, vals)};
  var i = R(0, names.length-1), j = (i + 1 + R(0, names.length-2)) % names.length, k = R(0,1);
  var low = function(s){ return LANG === "en" ? s.toLowerCase() : LANG === "uz" ? s.toLowerCase() : s.toLowerCase(); };
  if (l === 1) return word(X("Сколько фруктов в столбике «" + names[i][0] + "»?", "«" + names[i][0] + "» ustunida nechta meva bor?", "How many " + low(names[i][0]) + " are there?"), vals[i], "", X("Найди столбик и прочитай число.", "Ustunni topib, sonni o‘qi.", "Find the bar and read the number."), {chart:chart});
  if (l === 2 && k === 1) return word(X("Сколько фруктов в столбике «" + names[i][0] + "»?", "«" + names[i][0] + "» ustunida nechta meva bor?", "How many " + low(names[i][0]) + " are there?"), vals[i], "", X("Найди столбик и прочитай число.", "Ustunni topib, sonni o‘qi.", "Find the bar and read the number."), {chart:chart});
  if (l === 2) return word(X("Сколько всего фруктов на диаграмме?", "Diagrammada jami nechta meva bor?", "How many fruits are there in total?"), vals.reduce(function(a, b){ return a+b; }, 0), "", X("Сложи все числа.", "Barcha sonlarni qo‘sh.", "Add all the numbers."), {chart:chart});
  if (l === 3){ var big = vals[i] >= vals[j] ? i : j, sm = big === i ? j : i;
    return word(X("На сколько фруктов в столбике «" + names[big][0] + "» больше, чем в столбике «" + names[sm][0] + "»?", "«" + names[big][0] + "» ustunida «" + names[sm][0] + "» ustunidagidan nechta ko‘p meva bor?", "How many more " + low(names[big][0]) + " than " + low(names[sm][0]) + "?"), vals[big]-vals[sm], "", X("Из большего вычти меньшее.", "Kattasidan kichigini ayir.", "Subtract the smaller from the bigger."), {chart:chart}); }
  if (l === 4){ var mx2 = Math.max.apply(null, vals);
    return word(X("Сколько фруктов в самом высоком столбике?", "Eng baland ustunda nechta meva bor?", "How many fruits are in the tallest bar?"), mx2, "", X("Найди самый высокий столбик.", "Eng baland ustunni top.", "Find the tallest bar."), {chart:chart}); }
  chart.hideNums = true; chart.scale = scale;
  return word(X("Одна клеточка = " + scale + ". Сколько фруктов в столбиках «" + names[i][0] + "» и «" + names[j][0] + "» вместе?", "Bitta katak = " + scale + ". «" + names[i][0] + "» va «" + names[j][0] + "» ustunlarida birgalikda nechta meva bor?", "One square = " + scale + ". How many " + low(names[i][0]) + " and " + low(names[j][0]) + " together?"), vals[i]+vals[j], "", X("Посчитай клеточки и умножь на " + scale + ".", "Kataklarni sanab, " + scale + " ga ko‘paytir.", "Count the squares and multiply by " + scale + "."), {chart:chart});
}

/* ===== 15. Ферма чисел ===== */
var AN = [ // им. ед., 2–4, 5+, uz, en ед., en мн., ноги
  ["корова","коровы","коров","sigir","cow","cows",4,"🐄"],["лошадь","лошади","лошадей","ot","horse","horses",4,"🐎"],["овца","овцы","овец","qo‘y","sheep","sheep",4,"🐑"],
  ["коза","козы","коз","echki","goat","goats",4,"🐐"],["курица","курицы","куриц","tovuq","hen","hens",2,"🐔"],["утка","утки","уток","o‘rdak","duck","ducks",2,"🦆"],["гусь","гуся","гусей","g‘oz","goose","geese",2,"🪿"]];
function an(n, a){ return X(pn(n, [a[0], a[1], a[2]]), n + " ta " + a[3], enS(n, a[4], a[5])); }
function gFarm(l){
  var A = shuffle(AN.slice()), a, b, n, k;
  if (l === 1){ a = R(2,9); b = R(2,9);
    return word(X("На ферме " + an(a, A[0]) + " и " + an(b, A[1]) + ". Сколько всего животных?", "Fermada " + an(a, A[0]) + " va " + an(b, A[1]) + " bor. Jami nechta hayvon bor?", "A farm has " + an(a, A[0]) + " and " + an(b, A[1]) + ". How many animals in total?"), a+b, "", X("Сложи.", "Qo‘sh.", "Add them."), {pic:[P_(A[0][7], a), P_(A[1][7], b)]}); }
  if (l === 2){ n = R(2,8); k = R(2,9);
    return word(X("На ферме " + pn(n, ["загон","загона","загонов"]) + ". В каждом загоне по " + pn(k, [A[0][0], A[0][1], A[0][2]]) + ". Сколько всего животных?", "Fermada " + n + " ta qo‘ra bor. Har bir qo‘rada " + k + " tadan " + A[0][3] + " bor. Jami nechta?", "A farm has " + n + " pens with " + enS(k, A[0][4], A[0][5]) + " in each. How many in total?"), n*k, "", X("Одинаковые группы — умножай.", "Bir xil guruhlar — ko‘paytir.", "Equal groups — multiply."), {pic:[P_("🛖", n), P_(A[0][7], X("по " + k, k + " tadan", k + " each"))]}); }
  if (l === 3){ var two = AN.filter(function(x){ return x[6] === 2; }), four = AN.filter(function(x){ return x[6] === 4; }), p2 = pick(two), p4 = pick(four); a = R(2,9); b = R(2,6);
    return word(X("Сколько ног у " + fmt(a) + " " + p2[2] + " и " + fmt(b) + " " + p4[2] + "?", a + " ta " + p2[3] + " va " + b + " ta " + p4[3] + "ning jami nechta oyog‘i bor?", "How many legs do " + enS(a, p2[4], p2[5]) + " and " + enS(b, p4[4], p4[5]) + " have?"), a*2+b*4, X("ног","ta","legs"), X("У птиц 2 ноги, у зверей 4.", "Qushlarning 2 ta, hayvonlarning 4 ta oyog‘i bor.", "Birds have 2 legs, animals have 4."), {pic:[P_(p2[7], a), P_(p4[7], b)]}); }
  if (l === 4){ k = pick([6,10,12]); n = R(2,9);
    return word(X(pn(n*k, ["яйцо","яйца","яиц"]) + " разложили по " + k + " в коробку. Сколько получилось коробок?", (n*k) + " ta tuxum qutilarga " + k + " tadan joylandi. Nechta quti bo‘ldi?", (n*k) + " eggs were packed " + k + " to a box. How many boxes?"), n, X("коробок","quti","boxes"), X("Раздели яйца на " + k + ".", "Tuxumlarni " + k + " ga bo‘l.", "Divide the eggs by " + k + "."), {pic:[P_("🥚", n*k), P_("📦", X("по " + k, k + " tadan", k + " each"))]}); }
  n = R(3,9); k = R(3,7); var days = 2;
  return word(X("На ферме " + pn(n, ["курица","курицы","куриц"]) + ". Каждая несёт " + pn(k, ["яйцо","яйца","яиц"]) + " в неделю. Сколько яиц будет за 2 недели?", "Fermada " + n + " ta tovuq bor. Har biri haftasiga " + k + " tadan tuxum qo‘yadi. 2 haftada nechta tuxum bo‘ladi?", "A farm has " + n + " hens. Each lays " + k + " eggs a week. How many eggs in 2 weeks?"), n*k*days, X("яиц","ta","eggs"), X("Сначала за неделю, потом × 2.", "Avval bir haftada, keyin × 2.", "One week first, then × 2."), {pic:[P_("🐔", n), P_("🥚", X(k + " в неделю", "haftasiga " + k, k + " a week")), P_("📅", X("2 недели", "2 hafta", "2 weeks"))]});
}

/* ===== 16. Замок дракона: смешанные испытания ===== */
function gDragon(l){
  var a, b, c;
  if (l === 1){ return Math.random() < .5 ? gAddsub(1) : gMissing(1); }
  if (l === 2){ return pick([gAddsub, gMultiply, gMissing])(2); }
  if (l === 3){ a = R(2,20); b = R(2,9); c = R(2,9);
    return Math.random() < .5 ? num(a + " + " + b + " × " + c + " =", a+b*c, X("Сначала умножение, потом сложение.", "Avval ko‘paytirish, keyin qo‘shish.", "Multiply first, then add."))
                              : num((b*c+a) + " − " + b + " × " + c + " =", a, X("Сначала умножение, потом вычитание.", "Avval ko‘paytirish, keyin ayirish.", "Multiply first, then subtract.")); }
  if (l === 4){ b = R(2,9); c = R(2,9); a = b*c - R(1, b*c-1); var s = a + (b*c - a);
    return Math.random() < .5 ? num("(" + a + " + " + (b*c-a) + ") : " + b + " =", c, X("Сначала действие в скобках.", "Avval qavs ichidagi amal.", "Brackets first."))
                              : num(b + " × (" + (c+3) + " − 3) =", b*c, X("Сначала действие в скобках.", "Avval qavs ichidagi amal.", "Brackets first.")); }
  a = R(5,15); b = R(2,9); c = a*b + R(10,400);
  return Math.random() < .5 ? num(c + " − " + a + " × " + b + " =", c-a*b, X("Сначала умножение.", "Avval ko‘paytirish.", "Multiply first."))
                            : num("(" + c + " + " + (a*b) + ") − " + (a*b) + " × 2 =", c-a*b, X("Скобки, потом умножение, потом вычитание.", "Qavs, keyin ko‘paytirish, keyin ayirish.", "Brackets, then multiply, then subtract."));
}
