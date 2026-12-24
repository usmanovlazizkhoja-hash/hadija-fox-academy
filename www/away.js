/* Hadija & Fox Academy — вышли из приложения: всё замолкает. Вернулись: продолжаем с той же фразы.
   Away.on: приложение свёрнуто; Away.n: сколько раз выходили; back(f): выполнить, когда вернутся; hide(f): вызвать при выходе; ctx(c): звук, который надо остановить */
(function(){
"use strict";
var A = window.Away = {on:!!document.hidden, n:0}, q = [], hs = [], cs = [], P = (window.AudioContext || window.webkitAudioContext || {}).prototype, R = P && P.resume, paused = false;
/* пока приложение свёрнуто, никто не может снова включить звук */
if (R) P.resume = function(){ return A.on ? Promise.reject(new Error("away")) : R.call(this); };
A.back = function(f){ if (A.on) q.push(f); else f(); };
A.hide = function(f){ hs.push(f); };
A.ctx = function(c){ cs.push(c); if (A.on) hush(c); return c; };
function hush(c){ try { if (c.state !== "closed") c.suspend().catch(function(){}); } catch(e){} }
function look(){
  var v = document.hidden || paused; if (v === A.on) return; A.on = v;
  if (v){ A.n++; hs.forEach(function(f){ try { f(); } catch(e){} }); document.querySelectorAll("audio,video").forEach(function(m){ m.pause(); }); cs.forEach(hush); return; }
  cs.forEach(function(c){ if (c.state !== "closed") c.resume().catch(function(){}); }); var l = q; q = []; l.forEach(function(f){ f(); });
}
document.addEventListener("visibilitychange", function(){ if (!document.hidden) paused = false; look(); });
window.addEventListener("pagehide", function(){ paused = true; look(); });
window.addEventListener("pageshow", function(){ paused = false; look(); });
/* события самого приложения на iPhone и Android */
document.addEventListener("pause", function(){ paused = true; look(); });
document.addEventListener("resume", function(){ paused = false; look(); });
})();
