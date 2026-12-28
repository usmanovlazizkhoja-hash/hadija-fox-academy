/* Hadija & Fox Academy — живые голоса и звуки, всё лежит внутри приложения.
   voice/uz.js, tg.js, kk.js: фразы узбекского, таджикского и казахского голоса (в телефонах таких голосов почти нет).
   voice/snd.js: настоящие животные, вещи и детское «ура».
   Задача с числами собирается из кусочков: «Лолада» + «12» + «танга бор эди». */
(function(){
"use strict";
var P = window.VOX = {}, wait = {}, buf = {}, cur = [];
/* en.js: английские слова уроков, записаны весёлым голосом */
/* файл голоса: {k:{фраза:[начало, длина]}, b:"base64"} */
function load(l, f){
  if (P[l]){ if (f) f(); return; } if (wait[l]){ if (f) wait[l].push(f); return; }
  var q = wait[l] = f ? [f] : [], s = document.createElement("script"), end = function(){ delete wait[l]; q.forEach(function(g){ g(); }); };
  s.src = "voice/" + l + ".js"; s.onload = s.onerror = end; document.head.appendChild(s);
}
function own(l){ return l === "uz" || l === "tg" || l === "kk"; }
var PIC = /[\u2190-\u21FF\u2300-\u23FF\u2460-\u2BFF\uFE0F\u200D]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g;
function clean(s){ return String(s).replace(PIC, " ").replace(/[\u00a0\u202f\s]+/g, " ").trim(); }
function norm(s){ return clean(s).replace(/^[^0-9A-Za-z\u0400-\u04FF]+|[^0-9A-Za-z\u0400-\u04FF]+$/g, "").replace(/[‘’`]/g, "'").toLowerCase(); }
/* число по-таджикски связывается: саду бист */
function num(n, l){
  var o = [], u = l === "tg" ? "u" : ""; n = +n; if (n > 9999) return null; if (n <= 100) return ["#" + n];
  if (n >= 1000){ if (n >= 2000) o.push("#" + Math.floor(n / 1000)); n %= 1000; o.push("#1000" + (n ? u : "")); }
  if (n > 100 || n === 100 && o.length){ var h = Math.floor(n / 100) * 100; n %= 100; o.push("#" + h + (n ? u : "")); }
  if (n) o.push("#" + n); return o;
}
/* кусочки фразы; число внутри строкой, пауза: null */
function split(s, l){
  var o = [], bad = false; s = clean(s).replace(/(\d):00/g, "$1"); if (/[+×÷·=<>≤≥√²³%°^*/_□]|\d[.,]\d|\d\s*[−–-]\s*\d|\d:\d/.test(s)) return null;
  s.split(/[.!?:;…]+(?:\s+|$)|\s+[–—]\s*/).forEach(function(p){
    var any = false; p.split(/(\d+)/).forEach(function(x, i){ if (i % 2){ var n = num(x, l); if (!n) bad = true; else o = o.concat(n); any = true; } else { x = norm(x); if (x){ o.push(x); any = true; } } }); if (any) o.push(null);
  });
  o.pop(); return bad || !o.length ? null : o;
}
function plan(l, s){ var k = P[l] && P[l].k, n = norm(s), o; if (!k) return null; if (k[n]) return [n]; if (l === "en") return null; o = split(s, l); return o && o.every(function(x){ return x === null || k[x]; }) ? o : null; }
function has(l, s){ return !!plan(l, s); }
function ctx(){ return window.Live && Live.ctx ? Live.ctx() : null; }
function clip(l, k){
  var id = l + ":" + k; if (buf[id]) return Promise.resolve(buf[id]);
  return new Promise(function(ok){ try {
    var a = P[l].k[k], c = atob(P[l].b.substr(a[0], a[1])), u = new Uint8Array(c.length); for (var i = 0; i < c.length; i++) u[i] = c.charCodeAt(i);
    ctx().decodeAudioData(u.buffer, function(b){ even(b); buf[id] = b; ok(b); }, function(){ ok(null); });
  } catch(e){ ok(null); } });
}
/* пока звучит запись, iPhone играет её и с выключенным звонком; потом всё как было, чтобы не мешать микрофону */
var loud = 0; function session(on){ loud = Math.max(0, loud + (on ? 1 : -1)); try { if (navigator.audioSession) navigator.audioSession.type = loud ? "playback" : "auto"; } catch(e){} }
/* все записи одинаково громкие: усиление и мягкий ограничитель */
var out = null; function bus(c){ if (!out || out.context !== c){ var g = c.createGain(), e = c.createGain(), k = c.createDynamicsCompressor(); e.gain.value = .89; g.gain.value = 1.9; k.threshold.value = -9; k.ratio.value = 12; k.knee.value = 6; k.attack.value = .002; k.release.value = .12; g.connect(k); k.connect(e); e.connect(c.destination); out = g; } return out; }
/* тихую запись подтягиваем к остальным, громкую чуть убавляем */
function even(b){ var x = b.getChannelData(0), e = 0, n = 0; for (var i = 0; i < x.length; i++) if (x[i] > .02 || x[i] < -.02){ e += x[i] * x[i]; n++; } b.lift = n > 400 ? Math.min(1.9, Math.max(.8, .14 / Math.sqrt(e / n))) : 1; }
function awake(c){ return new Promise(function(ok){ if (c.state === "running") return ok(true); var t = setTimeout(function(){ ok(c.state === "running"); }, 700); c.resume().then(function(){ clearTimeout(t); ok(true); }).catch(function(){}); }); }
/* сыграть кусочки подряд; ответ true, если прозвучало */
function run(l, keys, vol, free){
  var c = ctx(); if (!c || Away.on) return Promise.resolve(false);
  var me = {src:[], off:false, end:null}; if (!free) cur.push(me); session(true);
  function fin(v){ if (!me) return v; session(false); cur = cur.filter(function(x){ return x !== me; }); me = null; return v; }
  return awake(c).then(function(on){ return on || Away.on ? on : Away.fix().then(function(ok){ c = ctx(); return ok; }); }).then(function(on){ return on && Promise.all(keys.map(function(k){ return k === null ? null : clip(l, k); })); }).then(function(bs){
    if (!bs || !me || me.off || Away.on || bs.every(function(b){ return !b; })) return fin(false);
    return new Promise(function(ok){
      var t = c.currentTime + .03, g = c.createGain(); g.gain.value = vol || 1;
      /* узбекский и казахский голоса глуховаты: добавляем звонкости */
      if (l === "uz" || l === "kk"){ var h = c.createBiquadFilter(); h.type = "highshelf"; h.frequency.value = 2600; h.gain.value = 5; g.connect(h); h.connect(bus(c)); } else g.connect(bus(c));
      bs.forEach(function(b){ if (!b){ t += .22; return; } var s = c.createBufferSource(), v = c.createGain(); s.buffer = b; v.gain.value = b.lift || 1; s.connect(v); v.connect(g); s.start(t); t += b.duration + .02; me.src.push(s); });
      var tm = setTimeout(function(){ ok(fin(true)); }, (t - c.currentTime) * 1000 + 30); me.end = function(){ clearTimeout(tm); ok(fin(false)); };
    });
  });
}
function stop(){ cur.slice().forEach(function(m){ m.off = true; m.src.forEach(function(s){ try { s.stop(); } catch(e){} }); if (m.end) m.end(); }); }
function say(l, s){ var p = plan(l, s); return p ? run(l, p) : Promise.resolve(false); }
/* hd1, hd2 …: живой голос Хадичи (voice/hadi.js). Файла может не быть: тогда вместо приветствия прежняя запись */
function hadi(n, vol, free){ return new Promise(function(ok){ load("hadi", function(){ ok(P.hadi && P.hadi.k[n] ? run("hadi", [n], vol, free) : n === "hd1" ? snd("hello", vol, free) : false); }); }); }
function snd(n, vol, free){ if (/^hd\d/.test(n)) return hadi(n, vol, free); return new Promise(function(ok){ load("snd", function(){ ok(P.snd && P.snd.k[n] ? run("snd", [n], vol, free) : false); }); }); }
/* английское слово или значок -> голос животного */
var AN = {cow:"cow", horse:"horse", dog:"dog", puppy:"dog", cat:"cat", kitten:"cat", duck:"duck", sheep:"sheep", pig:"pig", frog:"frog", chicken:"hen", hen:"hen", rooster:"rooster", bee:"bee", snake:"snake", bird:"bird", lion:"lion", elephant:"elephant", goat:"goat", "🐮":"cow", "🐴":"horse", "🐶":"dog", "🐱":"cat", "🦆":"duck", "🐑":"sheep", "🐷":"pig", "🐸":"frog", "🐔":"hen", "🐓":"rooster", "🐝":"bee", "🐍":"snake", "🐦":"bird", "🦁":"lion", "🐘":"elephant", "🚗":"car", "🚂":"train", "⏰":"clock", "💧":"drip", "🔔":"bell", "🥁":"drum", "🎈":"pop", "✈️":"plane", "⚽":"ball"};
Away.hide(function(){ stop(); loud = 0; session(false); });
window.Vox = {load:load, own:own, has:has, say:say, snd:snd, stop:stop, split:split, clean:clean, norm:norm, of:function(x){ return AN.hasOwnProperty(x) ? AN[x] : ""; }};
})();
