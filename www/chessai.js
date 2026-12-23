/* Hadija & Fox Academy — шахматы: правила и компьютерный соперник. Без сети и без чужих библиотек.
   Доска 0x88: поле = ряд * 16 + вертикаль, a1 = 0. Фигуры: 1 пешка, 2 конь, 3 слон, 4 ладья, 5 ферзь, 6 король, чёрные со знаком минус. */
(function(){
"use strict";
var LET = " PNBRQK", N = [-33, -31, -18, -14, 14, 18, 31, 33], D = [-17, -15, 15, 17], O = [-16, -1, 1, 16], A = D.concat(O), START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
function sq(s){ return (s.charCodeAt(1) - 49) * 16 + s.charCodeAt(0) - 97; }
function name(i){ return String.fromCharCode(97 + (i & 7)) + ((i >> 4) + 1); }

/* позиция: b доска, s чей ход (1 или -1), c рокировки (1 K, 2 Q, 4 k, 8 q), e поле взятия на проходе или -1, h ходов без взятия и пешек, k короли */
function load(fen){
  var p = {b:new Int8Array(128), s:1, c:0, e:-1, h:0, n:1, k:{"1":-1, "-1":-1}}, f = (fen || START).split(" "), r = 7, x = 0;
  for (var i = 0; i < f[0].length; i++){ var ch = f[0][i]; if (ch === "/"){ r--; x = 0; } else if (ch >= "1" && ch <= "8") x += +ch; else { var t = LET.indexOf(ch.toUpperCase()), v = ch === ch.toUpperCase() ? t : -t; p.b[r * 16 + x] = v; if (t === 6) p.k[v > 0 ? 1 : -1] = r * 16 + x; x++; } }
  p.s = f[1] === "b" ? -1 : 1; "KQkq".split("").forEach(function(c, j){ if ((f[2] || "").indexOf(c) >= 0) p.c |= 1 << j; });
  if (f[3] && f[3] !== "-") p.e = sq(f[3]); p.h = +f[4] || 0; p.n = +f[5] || 1; return p;
}
function key(p){ /* доска, очередь хода и права: для правила трёх повторений */
  var s = ""; for (var r = 7; r >= 0; r--){ var e = 0; for (var x = 0; x < 8; x++){ var v = p.b[r * 16 + x]; if (!v) e++; else { if (e) s += e; e = 0; s += v > 0 ? LET[v] : LET[-v].toLowerCase(); } } if (e) s += e; if (r) s += "/"; }
  var c = ""; for (var j = 0; j < 4; j++) if (p.c >> j & 1) c += "KQkq"[j];
  return s + (p.s > 0 ? " w " : " b ") + (c || "-") + " " + (p.e >= 0 && epReal(p) ? name(p.e) : "-");
}
function epReal(p){ var a = p.e - 16 * p.s; return !((a - 1) & 0x88) && p.b[a - 1] === p.s || !((a + 1) & 0x88) && p.b[a + 1] === p.s; }
function fen(p){ return key(p) + " " + p.h + " " + p.n; }

/* бьёт ли сторона c поле t */
function hit(p, t, c){
  var b = p.b, i, u, v;
  u = t - 15 * c; if (!(u & 0x88) && b[u] === c) return true;
  u = t - 17 * c; if (!(u & 0x88) && b[u] === c) return true;
  for (i = 0; i < 8; i++){ u = t + N[i]; if (!(u & 0x88) && b[u] === 2 * c) return true; }
  for (i = 0; i < 8; i++){
    u = t + A[i]; if (!(u & 0x88) && b[u] === 6 * c) return true;
    while (!(u & 0x88)){ v = b[u]; if (v){ if (v === 5 * c || v === (i < 4 ? 3 : 4) * c) return true; break; } u += A[i]; }
  }
  return false;
}
function check(p, c){ c = c || p.s; return p.k[c] >= 0 && hit(p, p.k[c], -c); }

/* ход: {f откуда, t куда, m фигура, x взятая, q превращение, o: 1 двойной ход, 2 на проходе, 3 короткая рокировка, 4 длинная} */
function pseudo(p, caps){
  var b = p.b, s = p.s, L = [], i, u, v, m, f;
  function add(t, x, o, q){ L.push({f:f, t:t, m:m, x:x, o:o || 0, q:q || 0}); }
  function pawn(t, x, o){ var r = t >> 4; if (r === 0 || r === 7){ add(t, x, 0, 5); add(t, x, 0, 2); add(t, x, 0, 4); add(t, x, 0, 3); } else add(t, x, o); }
  for (f = 0; f < 128; f++){
    if (f & 0x88){ f += 7; continue; }
    m = b[f] * s; if (m <= 0) continue;
    if (m === 1){
      u = f + 16 * s;
      if (!b[u] && !(u & 0x88) && (!caps || u >> 4 === 0 || u >> 4 === 7)){ pawn(u, 0); v = u + 16 * s; if (!caps && f >> 4 === (s > 0 ? 1 : 6) && !b[v]) add(v, 0, 1); }
      for (i = 15; i < 18; i += 2){ u = f + i * s; if (u & 0x88) continue; if (b[u] * s < 0) pawn(u, -b[u] * s); else if (u === p.e && !b[u]) add(u, 1, 2); }
    } else {
      var W = m === 2 ? N : m === 3 ? D : m === 4 ? O : A;
      for (i = 0; i < W.length; i++) for (u = f + W[i]; !(u & 0x88); u += W[i]){ v = b[u] * s; if (v > 0) break; if (v < 0){ add(u, -v); break; } if (!caps) add(u, 0); if (m === 2 || m === 6) break; }
      if (m === 6 && !caps){
        var ks = s > 0 ? 1 : 4, h = s > 0 ? 4 : 116;
        if (f === h && p.c & (ks | ks << 1) && !hit(p, f, -s)){
          if (p.c & ks && b[h + 3] === 4 * s && !b[h + 1] && !b[h + 2] && !hit(p, h + 1, -s)) add(h + 2, 0, 3);
          if (p.c & ks << 1 && b[h - 4] === 4 * s && !b[h - 1] && !b[h - 2] && !b[h - 3] && !hit(p, h - 1, -s)) add(h - 2, 0, 4);
        }
      }
    }
  }
  return L;
}
function lose(p, i){ if (i === 7) p.c &= ~1; else if (i === 0) p.c &= ~2; else if (i === 119) p.c &= ~4; else if (i === 112) p.c &= ~8; }
function make(p, m){
  var b = p.b, s = p.s, u = {c:p.c, e:p.e, h:p.h};
  b[m.f] = 0; b[m.t] = (m.q || m.m) * s;
  if (m.o === 2) b[m.t - 16 * s] = 0;
  else if (m.o === 3){ b[m.t + 1] = 0; b[m.t - 1] = 4 * s; }
  else if (m.o === 4){ b[m.t - 2] = 0; b[m.t + 1] = 4 * s; }
  if (m.m === 6){ p.k[s] = m.t; p.c &= s > 0 ? ~3 : ~12; }
  if (p.c){ lose(p, m.f); lose(p, m.t); }
  p.e = m.o === 1 ? m.f + 16 * s : -1; p.h = m.x || m.m === 1 ? 0 : p.h + 1; if (s < 0) p.n++; p.s = -s; return u;
}
function undo(p, m, u){
  var b = p.b, s = -p.s; p.s = s; if (s < 0) p.n--; p.c = u.c; p.e = u.e; p.h = u.h;
  b[m.f] = m.m * s; b[m.t] = m.o === 2 ? 0 : -m.x * s;
  if (m.o === 2) b[m.t - 16 * s] = -s;
  else if (m.o === 3){ b[m.t + 1] = 4 * s; b[m.t - 1] = 0; }
  else if (m.o === 4){ b[m.t - 2] = 4 * s; b[m.t + 1] = 0; }
  if (m.m === 6) p.k[s] = m.f;
}
function moves(p){ return pseudo(p).filter(function(m){ var s = p.s, u = make(p, m), ok = !check(p, s); undo(p, m, u); return ok; }); }
/* чем закончилась партия: "" идёт, mate, stale, draw50, few, rep */
function over(p, hist){
  if (!moves(p).length) return check(p) ? "mate" : "stale";
  if (p.h >= 100) return "draw50";
  var min = 0, big = 0, col = {}; for (var i = 0; i < 128; i++) if (!(i & 0x88)){ var a = Math.abs(p.b[i]); if (a === 1 || a > 3 && a < 6) big++; else if (a === 2) { min++; col.n = 1; } else if (a === 3){ min++; col[((i >> 4) + i) & 1] = 1; } }
  if (!big && (min < 2 || !col.n && Object.keys(col).length < 2)) return "few";
  if (hist){ var k = key(p); if (hist.filter(function(x){ return x === k; }).length > 2) return "rep"; }
  return "";
}

/* ---------- оценка и поиск ---------- */
var VAL = [0, 100, 310, 325, 500, 950, 0];
/* бонусы за место, ряды от своего края к чужому, вертикали a–d зеркально h–e */
var PST = [null,
 [[0,0,0,0],[5,8,6,-14],[4,2,3,4],[2,4,10,22],[6,10,16,28],[14,20,30,36],[50,55,60,60],[0,0,0,0]],
 [[-45,-28,-22,-20],[-28,-12,0,4],[-22,4,14,16],[-18,6,18,24],[-18,8,20,26],[-22,6,18,20],[-30,-14,2,4],[-48,-30,-24,-22]],
 [[-16,-8,-12,-8],[-4,12,4,4],[0,10,10,8],[-4,4,10,14],[-4,8,10,14],[-6,2,6,8],[-10,0,2,2],[-16,-8,-8,-8]],
 [[-4,-2,4,8],[-6,0,2,4],[-6,0,0,2],[-6,0,0,2],[-4,0,2,4],[-2,2,4,6],[12,16,18,18],[4,6,8,8]],
 [[-14,-8,-6,2],[-8,-2,4,2],[-6,2,4,4],[-2,0,4,6],[-2,0,6,8],[-6,2,6,8],[-10,-8,2,4],[-10,-4,2,4]],
 [[20,32,8,-4],[16,14,-6,-14],[-10,-18,-22,-26],[-26,-34,-38,-44],[-36,-44,-48,-54],[-40,-48,-52,-58],[-44,-50,-54,-60],[-48,-54,-58,-62]]];
var KEND = [[-40,-26,-18,-14],[-22,-10,0,4],[-14,2,16,22],[-10,8,24,32],[-8,12,28,34],[-10,10,22,26],[-20,-4,6,8],[-40,-24,-16,-12]];
function evalp(p){
  var b = p.b, s = 0, mat = 0, i, v, a, r, x, bw = 0, bb = 0, W = [0,0,0,0,0,0,0,0], B = [0,0,0,0,0,0,0,0];
  for (i = 0; i < 128; i++){ if (i & 0x88){ i += 7; continue; } v = b[i]; if (!v) continue; a = v > 0 ? v : -v; if (a > 1 && a < 6) mat += VAL[a]; if (v === 1) W[i & 7]++; else if (v === -1) B[i & 7]++; else if (v === 3) bw++; else if (v === -3) bb++; }
  var end = mat < 2800;
  for (i = 0; i < 128; i++){
    if (i & 0x88){ i += 7; continue; } v = b[i]; if (!v) continue; a = v > 0 ? v : -v; r = v > 0 ? i >> 4 : 7 - (i >> 4); x = i & 7; var f = x > 3 ? 7 - x : x, w = VAL[a] + (a === 6 && end ? KEND : PST[a])[r][f];
    if (a === 1){ var own = v > 0 ? W : B, opp = v > 0 ? B : W; if (own[x] > 1) w -= 12; if (!(own[x - 1] || own[x + 1])) w -= 12; if (!(opp[x] || opp[x - 1] || opp[x + 1])) w += 6 + r * r * (end ? 4 : 2); }
    else if (a === 4 && !(v > 0 ? W : B)[x]) w += (v > 0 ? B : W)[x] ? 10 : 20;
    s += v > 0 ? w : -w;
  }
  if (bw > 1) s += 25; if (bb > 1) s -= 25;
  /* в выигранном окончании гоним чужого короля к краю и подводим своего */
  if (end && Math.abs(s) > 350 && p.k[1] >= 0 && p.k[-1] >= 0){ var c = s > 0 ? 1 : -1, k = p.k[-c], o = p.k[c], kr = k >> 4, kf = k & 7; s += c * (10 * (Math.max(3 - kr, kr - 4) + Math.max(3 - kf, kf - 4)) + 4 * (14 - Math.abs(kr - (o >> 4)) - Math.abs(kf - (o & 7)))); }
  return s * p.s;
}
var stop = 0, nodes = 0, out = false;
function order(L, best){ for (var i = 0; i < L.length; i++){ var m = L[i]; m.w = best && m.f === best.f && m.t === best.t && m.q === best.q ? 1e6 : (m.x ? VAL[m.x] * 10 - VAL[m.m] / 10 + 1e4 : 0) + (m.q ? VAL[m.q] : 0) + (m.o > 2 ? 60 : 0); } return L.sort(function(a, b){ return b.w - a.w; }); }
function quiet(p, a, b, d){
  if ((++nodes & 1023) === 0 && Date.now() > stop) out = true; if (out) return 0;
  var e = evalp(p); if (e >= b) return e; if (e > a) a = e; if (d < 1) return a;
  var L = order(pseudo(p, true)), s = p.s;
  for (var i = 0; i < L.length; i++){ var m = L[i]; if (e + VAL[m.x] + (m.q ? 800 : 0) + 150 < a) continue; var u = make(p, m); if (check(p, s)){ undo(p, m, u); continue; } var v = -quiet(p, -b, -a, d - 1); undo(p, m, u); if (out) return 0; if (v >= b) return v; if (v > a) a = v; }
  return a;
}
function search(p, d, a, b, ply){
  if ((++nodes & 1023) === 0 && Date.now() > stop) out = true; if (out) return 0;
  if (p.h >= 100) return 0; var s = p.s, ch = check(p); if (ch && ply < 12) d++;
  if (d < 1) return quiet(p, a, b, 8);
  var L = order(pseudo(p)), n = 0;
  for (var i = 0; i < L.length; i++){ var m = L[i], u = make(p, m); if (check(p, s)){ undo(p, m, u); continue; } n++; var v = -search(p, d - 1, -b, -a, ply + 1); undo(p, m, u); if (out) return 0; if (v >= b) return v; if (v > a) a = v; }
  return n ? a : ch ? -30000 + ply : 0;
}
/* оценка каждого хода на глубину d; список по убыванию */
function rank(p, d, ms, hist){
  var L = moves(p), best = null, res = L.map(function(m){ return {m:m, v:0}; }); stop = Date.now() + (ms || 1e4); out = false; nodes = 0;
  for (var z = 1; z <= d; z++){
    order(L, best); var cur = [], a = -1e6;
    for (var i = 0; i < L.length; i++){
      var m = L[i], u = make(p, m), v; if (hist && hist.indexOf(key(p)) >= 0) v = 0; else v = -search(p, z - 1, -1e6, -(a - 60), 1); /* запас 60: близкие ходы тоже оцениваются точно */
      undo(p, m, u); if (out) break; cur.push({m:m, v:v}); if (v > a) a = v;
    }
    if (out){ if (cur.length && z > 1){ cur.sort(function(x, y){ return y.v - x.v; }); if (!best || cur[0].v > res[0].v) res = cur.concat(res.filter(function(r){ return !cur.some(function(c){ return c.m === r.m; }); })); } break; }
    cur.sort(function(x, y){ return y.v - x.v; }); res = cur; best = cur[0] && cur[0].m; if (cur[0] && Math.abs(cur[0].v) > 29000 || L.length === 1) break;
  }
  return res;
}
/* пять уровней: чем ниже, тем чаще ошибается, но всегда по правилам */
var LV = [null, {d:1, rnd:.55, noise:260}, {d:1, rnd:.18, noise:110}, {d:2, rnd:.04, noise:50}, {d:3, rnd:0, noise:14}, {d:9, rnd:0, noise:0, ms:1100}];
function think(p, lv, hist){
  var c = LV[lv] || LV[3], L = moves(p); if (!L.length) return null;
  if (Math.random() < c.rnd) return L[Math.floor(Math.random() * L.length)];
  var r = rank(p, c.d, c.ms || 1500, hist), top = null, bv = -1e9;
  r.forEach(function(x){ var v = x.v + (Math.random() - .5) * 2 * c.noise; if (v > bv){ bv = v; top = x.m; } }); return top;
}
window.CH = {load:load, fen:fen, key:key, sq:sq, name:name, moves:moves, make:make, undo:undo, check:check, over:over, hit:hit, rank:rank, think:think, VAL:VAL, START:START};
})();
