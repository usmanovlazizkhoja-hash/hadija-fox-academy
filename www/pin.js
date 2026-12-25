/* Hadija & Fox Academy — код родителя из 4 цифр. Он открывает раздел «Для родителей», покупки и микрофон.
   Код лежит только на этом телефоне (S.pin), в облако не уходит, «Сбросить прогресс» его не стирает.
   Кода ещё нет: взрослых, как раньше, проверяет пример из hadija.js. */
(function(){
"use strict";
var A, S;
/* порядок языков: ru, uz, en, tg, kk */
var U = {
 t0:["Теперь слово взрослому","Endi navbat kattalarga","Now a word for the grown-up","Акнун навбати калонсол","Енді ересектің кезегі"],
 p0:["Придумайте код из 4 цифр. Он открывает раздел «Для родителей», покупки и микрофон. Ребёнку его не говорите.","4 ta raqamdan iborat kod o‘ylab toping. U «Ota-onalar uchun» bo‘limi, xaridlar va mikrofonni ochadi. Uni bolaga aytmang.","Choose a 4-digit code. It opens the parents’ section, purchases and the microphone. Keep it from your child.","Рамзи 4-рақама фикр кунед. Он бахши волидайн, харидҳо ва микрофонро мекушояд. Онро ба кӯдак нагӯед.","4 таңбалы код ойлап табыңыз. Ол ата-аналар бөлімін, сатып алуды және микрофонды ашады. Оны балаға айтпаңыз."],
 make:["Придумать код","Kod o‘ylab topish","Choose a code","Гузоштани рамз","Код қою"], later:["Позже","Keyinroq","Later","Баъдтар","Кейін"],
 new1:["Новый код","Yangi kod","New code","Рамзи нав","Жаңа код"], new2:["Введите его ещё раз","Uni yana bir marta kiriting","Enter it once more","Онро бори дигар ворид кунед","Оны тағы бір рет енгізіңіз"],
 diff:["Коды не совпали. Начнём сначала.","Kodlar mos kelmadi. Boshidan boshlaymiz.","The codes do not match. Let’s start again.","Рамзҳо мувофиқ наомаданд. Аз нав сар мекунем.","Кодтар сәйкес келмеді. Қайта бастайық."], weak:["Слишком простой код, придумайте другой","Bu kod juda oson, boshqasini toping","That code is too easy, choose another","Ин рамз хеле осон аст, дигарашро гузоред","Бұл код тым оңай, басқасын қойыңыз"],
 ok:["Код сохранён. Запомните его!","Kod saqlandi. Uni eslab qoling!","The code is saved. Remember it!","Рамз нигоҳ дошта шуд. Онро дар хотир гиред!","Код сақталды. Оны есте сақтаңыз!"],
 ask:["Код родителя","Ota-ona kodi","Parent code","Рамзи волидайн","Ата-ана коды"], bad:["Неверный код","Kod noto‘g‘ri","Wrong code","Рамз нодуруст аст","Код қате"], wait:["Много ошибок. Подождите {n} мин.","Xatolar ko‘p. {n} daqiqa kuting.","Too many mistakes. Wait {n} min.","Хатоҳо зиёданд. {n} дақиқа интизор шавед.","Қате көп. {n} минут күтіңіз."],
 forgot:["Забыли код?","Kodni unutdingizmi?","Forgot the code?","Рамзро фаромӯш кардед?","Кодты ұмыттыңыз ба?"], close:["Закрыть","Yopish","Close","Пӯшидан","Жабу"],
 fp:["Введите пароль от аккаунта {m}, и вы поставите новый код.","{m} akkaunti parolini kiriting, so‘ng yangi kod qo‘yasiz.","Enter the password of the account {m} to set a new code.","Пароли аккаунти {m}-ро ворид кунед ва рамзи нав мегузоред.","{m} аккаунтының құпиясөзін енгізіп, жаңа код қойыңыз."], fmail:["Не помню пароль, прислать письмо","Parol esimda yo‘q, xat yuborilsin","I forgot the password, send an email","Паролро дар ёд надорам, мактуб фиристед","Құпиясөз есімде жоқ, хат жіберіңіз"], go:["Продолжить","Davom etish","Continue","Давом додан","Жалғастыру"],
 row:["Код для этого раздела","Bu bo‘lim uchun kod","Code for this section","Рамз барои ин бахш","Осы бөлімнің коды"], set:["поставить","qo‘yish","set","гузоштан","қою"], chg:["сменить","almashtirish","change","иваз кардан","ауыстыру"],
 log:["Код меняли через «Забыли код?»: {d}","Kod «Kodni unutdingizmi?» orqali almashtirilgan: {d}","The code was changed through “Forgot the code?”: {d}","Рамз тавассути «Рамзро фаромӯш кардед?» иваз шудааст: {d}","Код «Кодты ұмыттыңыз ба?» арқылы ауыстырылған: {d}"], del:["Стереть","O‘chirish","Delete","Нест кардан","Өшіру"]
};
function li(){ return Math.max(0, ["ru","uz","en","tg","kk"].indexOf(A.LANG())); }
function u(k, o){ var s = U[k][li()]; for (var x in o) s = s.replace("{" + x + "}", o[x]); return s; }
function has(){ return !!(S && /^\d{4}$/.test(S.pin || "")); }
function save(){ A.save(); }
function over(html, no){
  var d = document.createElement("div"); d.className = "hj-ov"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.innerHTML = '<div class="hj-box pnb" data-nt="1">' + html + '</div>'; document.body.appendChild(d);
  d.shut = function(){ document.removeEventListener("keydown", key); d.remove(); };
  function key(e){ if (!d.isConnected){ document.removeEventListener("keydown", key); return; } if (e.key === "Escape"){ d.shut(); if (no) no(); } else if (d.press && /^\d$/.test(e.key)) d.press(e.key); else if (d.press && e.key === "Backspace") d.press("<"); }
  document.addEventListener("keydown", key); return d;
}
/* клавиатура: full(код) возвращает текст ошибки или ничего */
function pad(o){
  var v = "", d = over('<div class="hj-big">🔐</div><h3>' + o.t + '</h3>' + (o.p ? '<p class="hj-note">' + o.p + '</p>' : "") + '<div class="pnd" role="status" aria-label="0 / 4"><i></i><i></i><i></i><i></i></div><div class="hj-err" role="alert"></div><div class="pnk">' +
    ["1","2","3","4","5","6","7","8","9","","0","<"].map(function(k){ return k ? '<button data-k="' + k + '"' + (k === "<" ? ' aria-label="' + u("del") + '"' : "") + '>' + (k === "<" ? "⌫" : k) + '</button>' : "<span></span>"; }).join("") + '</div>' + (o.forgot ? '<button class="hj-b hj-s" id="pnf">' + u("forgot") + '</button>' : "") + '<button class="hj-b hj-g" id="pnx">' + (o.x || u("close")) + '</button>', o.no);
  var dots = d.querySelector(".pnd"), err = d.querySelector(".hj-err"), busy = false;
  function draw(){ dots.querySelectorAll("i").forEach(function(i, n){ i.className = n < v.length ? "on" : ""; }); dots.setAttribute("aria-label", v.length + " / 4"); }
  d.say = function(x){ err.textContent = x || ""; };
  d.head = function(x){ d.querySelector("h3").textContent = x; };
  d.press = function(k){
    if (busy) return; if (k === "<"){ v = v.slice(0, -1); draw(); return; } if (v.length > 3) return;
    v += k; err.textContent = ""; Live.sfx("tap"); draw(); if (v.length < 4) return;
    busy = true; setTimeout(function(){ busy = false; var c = v; v = ""; if (!d.isConnected) return; var e = o.full(c, d); draw(); if (e){ err.textContent = e; Live.sfx("no"); dots.classList.remove("shake"); void dots.offsetWidth; dots.classList.add("shake"); } }, 160);
  };
  d.querySelectorAll("[data-k]").forEach(function(b){ b.onclick = function(){ d.press(b.dataset.k); }; });
  d.querySelector("#pnx").onclick = function(){ d.shut(); if (o.no) o.no(); };
  if (o.forgot) d.querySelector("#pnf").onclick = function(){ d.shut(); o.forgot(); };
  return d;
}
/* придумать новый код: ввести два раза */
function make(next, no){
  var one = "";
  pad({t:u("new1"), no:no, full:function(c, d){
    if (!one){ if (/^(\d)\1{3}$/.test(c) || c === "1234") return u("weak"); one = c; d.head(u("new2")); return; }
    if (c !== one){ one = ""; d.head(u("new1")); return u("diff"); }
    S.pin = c; S.pinF = 0; S.pinT = 0; save(); d.shut(); A.toast(u("ok")); Live.sfx("ok"); if (next) next();
  }});
}
function left(){ return Math.max(0, (S.pinT || 0) - Date.now()); }
function wait(){ return u("wait", {n:Math.ceil(left() / 60000)}); }
/* спросить код; после 5 ошибок пауза: 1, 2, 4 … 15 минут */
function ask(next, no, note){
  var d = pad({t:u("ask"), p:note, no:no, forgot:function(){ forgot(next, no); }, full:function(c, d){
    if (left()) return wait();
    if (c === S.pin){ S.pinF = 0; S.pinT = 0; save(); d.shut(); next(); return; }
    S.pinF = (S.pinF || 0) + 1; if (S.pinF % 5 === 0) S.pinT = Date.now() + Math.min(15, Math.pow(2, S.pinF / 5 - 1)) * 60000; save(); return left() ? wait() : u("bad");
  }});
  /* часы перевели назад: пауза не дольше 15 минут */
  if (left() > 900000) S.pinT = Date.now() + 900000; if (left()) d.say(wait());
}
/* забыли код: пароль аккаунта, а если аккаунта нет, пример для взрослых. Родитель увидит, что код меняли */
function forgot(next, no){
  function fresh(){ make(function(){ S.pinL = Date.now(); save(); next(); }, no); }
  var m = window.Acc && Acc.who(); if (!m){ A.H.quiz(fresh, no); return; }
  var d = over('<div class="hj-big">🔑</div><h3>' + u("forgot") + '</h3><p>' + u("fp", {m:"<b>" + A.esc(m) + "</b>"}) + '</p><input class="hj-in" type="password" autocomplete="current-password"><div class="hj-err" role="alert"></div><button class="hj-b hj-p">' + u("go") + '</button><button class="hj-b hj-s">' + u("fmail") + '</button><button class="hj-b hj-g">' + u("close") + '</button>', no), er = d.querySelector(".hj-err");
  d.querySelector(".hj-p").onclick = function(){ var b = this; b.disabled = true; er.textContent = ""; Acc.pass(d.querySelector("input").value).then(function(){ d.shut(); fresh(); }, function(t){ b.disabled = false; er.textContent = t; }); };
  d.querySelector(".hj-s").onclick = function(){ var b = this; b.disabled = true; er.textContent = ""; Acc.mail().then(function(t){ er.textContent = t; }, function(t){ b.disabled = false; er.textContent = t; }); };
  d.querySelector(".hj-g").onclick = function(){ d.shut(); if (no) no(); };
}
/* предложить код: в конце первой настройки и при первых трёх входах в «Для родителей» */
function offer(next, first){
  if (has() || (!first && (S.pinN || 0) >= 3)){ next(); return; } if (!first){ S.pinN = (S.pinN || 0) + 1; save(); }
  function show(){
    var d = over('<img class="hj-pic" src="' + Live.hpic("h_wave") + '" alt=""><h3>' + u("t0") + '</h3><p>' + u("p0") + '</p><button class="hj-b hj-p">' + u("make") + '</button><button class="hj-b hj-g">' + u("later") + '</button>', next);
    d.querySelector(".hj-p").onclick = function(){ d.shut(); make(next, show); }; d.querySelector(".hj-g").onclick = function(){ d.shut(); next(); };
  }
  show();
}
window.Pin = {init:function(a){ A = a; S = a.S; }, has:has, ask:ask, offer:offer,
  row:function(){ return '<button class="opt" id="pin" data-nt="1">🔐 ' + u("row") + '<b class="pnr">' + u(has() ? "chg" : "set") + '</b></button>' + (has() && S.pinL ? '<p class="sub sm" data-nt="1">' + u("log", {d:new Date(S.pinL).toLocaleString([], {day:"2-digit", month:"2-digit", hour:"2-digit", minute:"2-digit"})}) + '</p>' : ""); },
  wire:function(again){ var b = document.getElementById("pin"); if (b) b.onclick = function(){ make(function(){ delete S.pinL; save(); again(); }); }; }};
})();
