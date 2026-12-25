/* Hadija & Fox Academy — вышли из приложения: всё замолкает. Вернулись: продолжаем с той же фразы.
   Away.on: приложение свёрнуто; Away.n: сколько раз выходили; back(f): выполнить, когда вернутся; hide(f): вызвать при выходе.
   Away.ctx(use): создать звук и следить за ним. iPhone после возврата иногда не оживляет старый звук (WebKit 263627, 240646):
   он молчит, хотя выглядит включённым. Поэтому на iPhone после возврата звук создаём заново, в остальных местах проверяем, идёт ли его время.
   use(c) вызывается с каждым новым звуком. Away.fix(): проверить сейчас. */
(function(){
"use strict";
var A = window.Away = {on:!!document.hidden, n:0}, q = [], hs = [], cs = [], P = (window.AudioContext || window.webkitAudioContext || {}).prototype, R = P && P.resume, paused = false, fixing = null;
/* пока приложение свёрнуто, никто не может снова включить звук */
if (R) P.resume = function(){ return A.on ? Promise.reject(new Error("away")) : R.call(this); };
A.back = function(f){ if (A.on || fixing) q.push(f); else f(); };
A.hide = function(f){ hs.push(f); };
A.ctx = function(use){ var e = {use:use, c:null}; if (!make(e)) return null; cs.push(e); if (A.on) hush(e.c); return e.c; };
function make(e){
  var X = window.AudioContext || window.webkitAudioContext, old = e.c, c; if (!X) return null;
  try { c = new X(); } catch(x){ return null; }
  e.c = c; e.use(c); if (old) try { old.close().catch(function(){}); } catch(x){}
  return c;
}
function ios(){ try { return Capacitor.getPlatform() === "ios"; } catch(e){ return false; } }
/* звук жив, если он включён и его часы идут; ждём не дольше ms */
function alive(c, ms){ return new Promise(function(ok){
  var t = c.currentTime, end = Date.now() + ms; c.resume().catch(function(){});
  (function look(){ if (c.state === "running" && c.currentTime > t) return ok(true); if (A.on || Date.now() > end) return ok(false); setTimeout(look, 40); })();
}); }
function revive(e, fresh){
  if (fresh) make(e);
  return alive(e.c, 600).then(function(ok){ return ok || A.on ? ok : (make(e), alive(e.c, 600)); });
}
A.fix = function(fresh){
  if (A.on) return Promise.resolve(false); if (fixing) return fixing;
  var me = fixing = Promise.all(cs.map(function(e){ return revive(e, fresh); })).then(function(l){ if (fixing === me) fixing = null; return l.every(Boolean); });
  return me;
};
/* касание доказывает, что приложение на экране; заодно проверяем, жив ли звук */
document.addEventListener("pointerdown", function(e){ if (!e.isTrusted) return; if (A.on){ paused = false; look(false); return; } if (cs.length && !fixing) cs.forEach(function(x){ alive(x.c, 600).then(function(ok){ if (!ok) A.fix(); }); }); }, true);
function hush(c){ try { if (c.state !== "closed") c.suspend().catch(function(){}); } catch(e){} }
function look(hid){
  var v = (hid === undefined ? document.hidden : hid) || paused; if (v === A.on) return; A.on = v;
  if (v){ A.n++; hs.forEach(function(f){ try { f(); } catch(e){} }); document.querySelectorAll("audio,video").forEach(function(m){ m.pause(); }); cs.forEach(function(e){ hush(e.c); }); fixing = null; return; }
  var n = A.n; A.fix(ios()).then(function(){ if (A.on || A.n !== n) return; var l = q; q = []; l.forEach(function(f){ f(); }); });
}
document.addEventListener("visibilitychange", function(){ if (!document.hidden) paused = false; look(); });
window.addEventListener("pagehide", function(){ paused = true; look(); });
window.addEventListener("pageshow", function(){ paused = false; look(); });
/* события самого приложения на iPhone и Android */
document.addEventListener("pause", function(){ paused = true; look(); });
document.addEventListener("resume", function(){ paused = false; look(); });
})();
