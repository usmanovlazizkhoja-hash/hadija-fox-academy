/* Hadija & Fox Academy — счёт подсказок: 2 в день. Помощь после ошибки их не тратит. */
(function(){
"use strict";
var A, S, FREE = 2;
var TX = {
 ru:{hint:"Подсказка", outT:"Подсказки на сегодня закончились", outP:"Попробуй ещё, у тебя получится! А если ошибёшься, я помогу. Завтра будут новые подсказки.", outB:"Попробую ещё"},
 uz:{hint:"Maslahat", outT:"Bugungi maslahatlar tugadi", outP:"O‘zing urinib ko‘r, uddalaysan! Xato qilsang, yordam beraman. Ertaga yangi maslahatlar bo‘ladi.", outB:"O‘zim urinaman"},
 en:{hint:"Hint", outT:"No more hints today", outP:"Try it yourself, you can do it! If you make a mistake, I will help. New hints come tomorrow.", outB:"I will try"}
};
function u(k){ return I18.tb(TX, k); }
function today(){ var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function cap(){ return FREE; }
function left(){ var h = S.hin, k = today(); return Math.max(0, cap() - (h && h.k === k ? h.n : 0)); }
/* true, если подсказку можно показать; иначе объясняет, почему нет */
function use(){
  var k = today(); if (!S.hin || S.hin.k !== k) S.hin = {k:k, n:0};
  if (S.hin.n >= cap()){ out(); return false; }
  S.hin.n++; A.save(); return true;
}
function out(){
  Live.sfx("no"); var d = document.createElement("div"); d.className = "modal"; d.innerHTML = '<div class="mbox"><img src="' + Live.hpic("h_think") + '" alt=""><h3>' + u("outT") + '</h3><p>' + u("outP") + '</p><button class="cta" id="oh">' + u("outB") + '</button></div>';
  document.body.appendChild(d); d.querySelector("#oh").onclick = function(){ d.remove(); };
}
function btn(id){ return '<button class="link hnt" id="' + id + '">💡 ' + u("hint") + ' <em>' + left() + '</em></button>'; }
window.Hints = {init:function(a){ A = a; S = a.S; }, use:use, left:left, cap:cap, btn:btn};
})();
