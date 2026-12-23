/* Hadija & Fox Academy — особые игрушки для «Моего мира» и счёт подсказок.
   Без игрушки 2 подсказки в день, с любой особой игрушкой 10.
   Оплата подключается в store.js. Пока она выключена, взрослый берёт игрушку бесплатно на пробу. */
(function(){
"use strict";
var A, S, FREE = 2, PLUS = 10, PRICE = "$1.99";
var TX = {
 ru:{sp:"Особые игрушки", spP:"С любой такой игрушкой 10 подсказок в день вместо 2.", mine:"Живёт у тебя", try:"На пробу", play:"Пожми её!", per:"{n} подсказок в день", ask:"Позвать взрослого", close:"Закрыть",
     fur:"Пушистый зверёк. Хихикает, когда его гладят.", squ:"Мягкий сквиш. Сожми, и он медленно расправится.",
     pT:"Игрушка «{t}»", p1:"Покупка один раз, навсегда. Подписки нет.", p2:"С игрушкой ребёнок получает 10 подсказок в день. Без неё 2 подсказки в день, а все уроки открыты и так.", p3:"Случайных призов и повторных покупок нет: видно сразу, что вы берёте.", soon:"Оплата заработает, когда приложение появится в App Store и Google Play. Сейчас игрушку можно взять на пробу бесплатно.", take:"Взять на пробу бесплатно", p4:"Вторая игрушка просто для радости: подсказок остаётся 10 в день.", buy:"Купить за {p}", wait:"Секунду…", noshop:"Магазин сейчас недоступен. Проверьте интернет и попробуйте позже.", pend:"Покупка ждёт подтверждения. Игрушка появится сама.", fail:"Покупка не прошла. Попробуйте ещё раз.", back:"Вернуть пробную игрушку", got:"{t} теперь живёт в твоём мире!", gone:"Игрушка вернулась в магазин.",
     hint:"Подсказка", left:"Подсказок сегодня: {n}", outT:"Подсказки на сегодня закончились", outP:"Попробуй ещё, у тебя получится! После трёх ошибок я всё равно покажу решение. Завтра будут новые подсказки.", outB:"Попробую ещё", see:"Посмотреть игрушки"},
 uz:{sp:"Maxsus o‘yinchoqlar", spP:"Shunday o‘yinchoq bo‘lsa, kuniga 2 ta emas, 10 ta maslahat beriladi.", mine:"Senda yashaydi", try:"Sinov uchun", play:"Uni siqib ko‘r!", per:"Kuniga {n} ta maslahat", ask:"Kattalarni chaqirish", close:"Yopish",
     fur:"Momiq jonivor. Silasang, kuladi.", squ:"Yumshoq skvish. Siqsang, sekin asliga qaytadi.",
     pT:"«{t}» o‘yinchog‘i", p1:"Bir marta olinadi va doim qoladi. Obuna yo‘q.", p2:"O‘yinchoq bilan bola kuniga 10 ta maslahat oladi. Usiz kuniga 2 ta, hamma darslar esa baribir ochiq.", p3:"Tasodifiy sovg‘alar va takroriy to‘lovlar yo‘q: nima olayotganingiz darhol ko‘rinadi.", soon:"To‘lov ilova App Store va Google Play’da chiqqanda ishlaydi. Hozir o‘yinchoqni bepul sinab ko‘rish mumkin.", take:"Bepul sinab ko‘rish", p4:"Ikkinchi o‘yinchoq shunchaki quvonch uchun: maslahatlar kuniga 10 ta bo‘lib qoladi.", buy:"{p} ga sotib olish", wait:"Bir soniya…", noshop:"Do‘kon hozir ishlamayapti. Internetni tekshirib, keyinroq urinib ko‘ring.", pend:"Xarid tasdiqlanishini kutmoqda. O‘yinchoq o‘zi paydo bo‘ladi.", fail:"Xarid amalga oshmadi. Yana urinib ko‘ring.", back:"Sinov o‘yinchog‘ini qaytarish", got:"{t} endi sening dunyoingda yashaydi!", gone:"O‘yinchoq do‘konga qaytdi.",
     hint:"Maslahat", left:"Bugungi maslahatlar: {n}", outT:"Bugungi maslahatlar tugadi", outP:"O‘zing urinib ko‘r, uddalaysan! Uch marta xato qilsang, yechimni baribir ko‘rsataman. Ertaga yangi maslahatlar bo‘ladi.", outB:"O‘zim urinaman", see:"O‘yinchoqlarni ko‘rish"},
 en:{sp:"Special toys", spP:"With any of these toys you get 10 hints a day instead of 2.", mine:"Lives with you", try:"On trial", play:"Give it a squeeze!", per:"{n} hints a day", ask:"Ask a grown-up", close:"Close",
     fur:"A fluffy little creature. It giggles when you stroke it.", squ:"A soft squishy. Squeeze it and it slowly puffs back up.",
     pT:"The toy “{t}”", p1:"You buy it once and keep it. There is no subscription.", p2:"With the toy your child gets 10 hints a day. Without it there are 2 hints a day, and every lesson is open anyway.", p3:"No random prizes and no repeat purchases: you see exactly what you get.", soon:"Payment will work once the app is in the App Store and Google Play. For now you can try the toy for free.", take:"Try it for free", p4:"A second toy is just for fun: it stays at 10 hints a day.", buy:"Buy for {p}", wait:"One second…", noshop:"The store is not available right now. Check the internet and try again later.", pend:"The purchase is waiting for approval. The toy will appear by itself.", fail:"The purchase did not go through. Please try again.", back:"Return the trial toy", got:"{t} now lives in your world!", gone:"The toy went back to the shop.",
     hint:"Hint", left:"Hints today: {n}", outT:"No more hints today", outP:"Try it yourself, you can do it! After three mistakes I will show the solution anyway. New hints come tomorrow.", outB:"I will try", see:"See the toys"}
};
function u(k){ var v = (TX[A.LANG()] || TX.ru)[k]; return window.I18 ? I18.deep(v) : v; }

/* ---------- рисунки ---------- */
function fur(r, k, d){ var p = "", i, a, n = k * 2; for (i = 0; i < n; i++){ a = i / n * Math.PI * 2; var q = i % 2 ? r : r + d; p += (i ? "L" : "M") + (60 + q * Math.cos(a)).toFixed(1) + " " + (68 + q * .94 * Math.sin(a)).toFixed(1); } return p + "Z"; }
function eyes(x, y, g, r){ return [-g, g].map(function(d){ return '<g class="eye"><ellipse cx="' + (x + d) + '" cy="' + y + '" rx="' + r + '" ry="' + r * 1.15 + '" fill="#2b2350"/><circle cx="' + (x + d + r * .3) + '" cy="' + (y - r * .4) + '" r="' + r * .36 + '" fill="#fff"/><circle cx="' + (x + d - r * .35) + '" cy="' + (y + r * .4) + '" r="' + r * .18 + '" fill="#fff"/></g>'; }).join(""); }
var ART = {
 /* пушистый зверёк с листиком на макушке и звездой на животе */
 puf:'<ellipse cx="60" cy="112" rx="34" ry="5" fill="#0002"/><path d="M60 30C58 20 60 12 66 7" stroke="#3f9a55" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M65 9C72 0 86 2 90 9C82 17 70 17 65 9Z" fill="#6fd07f" stroke="#3f9a55" stroke-width="2"/>' +
   '<path d="M25 48C12 36 14 22 22 20C32 20 38 30 40 40Z" fill="#37b8b0"/><path d="M95 48C108 36 106 22 98 20C88 20 82 30 80 40Z" fill="#37b8b0"/><path d="M27 41C20 34 20 28 24 26C30 27 33 33 34 38Z" fill="#ffd0dd"/><path d="M93 41C100 34 100 28 96 26C90 27 87 33 86 38Z" fill="#ffd0dd"/>' +
   '<ellipse cx="42" cy="108" rx="13" ry="8" fill="#2fa39c"/><ellipse cx="78" cy="108" rx="13" ry="8" fill="#2fa39c"/><path d="' + fur(39, 26, 5) + '" fill="#4fd0c7" stroke="#2fa39c" stroke-width="2" stroke-linejoin="round"/><ellipse cx="60" cy="66" rx="31" ry="24" fill="#d8fbf5"/>' +
   eyes(60, 60, 13, 7.5) + '<ellipse cx="37" cy="72" rx="5.5" ry="3.6" fill="#ff9db8"/><ellipse cx="83" cy="72" rx="5.5" ry="3.6" fill="#ff9db8"/><path d="M57.5 68h5l-2.5 3z" fill="#ff7f9f"/><path d="M52 74q4 5 8 0q4 5 8 0" fill="none" stroke="#2b2350" stroke-width="2.4" stroke-linecap="round"/><path d="M60 86l3 5.6 6.2 1-4.4 4.4 1 6.2-5.8-2.8-5.8 2.8 1-6.2-4.4-4.4 6.2-1z" fill="#ffd84a" stroke="#e8a90c" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 74q-9 5 -7 13q8 1 13-6zM98 74q9 5 7 13q-8 1-13-6z" fill="#4fd0c7" stroke="#2fa39c" stroke-width="2" stroke-linejoin="round"/>',
 /* сквиш-дынька */
 dyn:'<ellipse cx="60" cy="111" rx="42" ry="5" fill="#0002"/><path d="M60 34C58 24 62 16 70 14" stroke="#5c8f3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M62 27C50 16 40 18 36 25C44 33 55 34 62 27Z" fill="#8ccf57" stroke="#5c8f3a" stroke-width="2"/>' +
   '<ellipse cx="60" cy="72" rx="47" ry="38" fill="#ffd45e" stroke="#e5a52c" stroke-width="2.5"/><path d="M60 34C36 40 30 100 58 110M60 34C84 40 90 100 62 110M60 34C18 38 6 92 40 105M60 34C102 38 114 92 80 105" fill="none" stroke="#f2b638" stroke-width="3"/><ellipse cx="42" cy="50" rx="13" ry="6" fill="#fff" opacity=".55" transform="rotate(-24 42 50)"/>' +
   eyes(60, 72, 15, 7) + '<ellipse cx="34" cy="84" rx="6.5" ry="4" fill="#ff9d7a"/><ellipse cx="86" cy="84" rx="6.5" ry="4" fill="#ff9d7a"/><path d="M53 82q7 8 14 0" fill="#d95368" stroke="#2b2350" stroke-width="2.4" stroke-linejoin="round"/>',
 /* сквиш-мантик */
 man:'<ellipse cx="60" cy="110" rx="42" ry="5" fill="#0002"/><path d="M14 92C10 66 34 58 44 40C48 30 72 30 76 40C86 58 110 66 106 92C104 108 16 108 14 92Z" fill="#fff6ec" stroke="#dcbfa4" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 28C54 30 50 38 44 42M60 28C66 30 70 38 76 42M60 28V44M52 36C46 46 36 54 28 62M68 36C74 46 84 54 92 62" fill="none" stroke="#dcbfa4" stroke-width="2.5" stroke-linecap="round"/><circle cx="60" cy="28" r="5.5" fill="#ffe9d2" stroke="#dcbfa4" stroke-width="2.5"/>' +
   eyes(60, 77, 14, 6.6) + '<ellipse cx="35" cy="88" rx="6.5" ry="4" fill="#ffb3c1"/><ellipse cx="85" cy="88" rx="6.5" ry="4" fill="#ffb3c1"/><path d="M54 87q6 6 12 0" fill="none" stroke="#2b2350" stroke-width="2.4" stroke-linecap="round"/><g class="steam" fill="none" stroke="#c9d8ea" stroke-width="3" stroke-linecap="round"><path d="M44 20q-5-5 0-10"/><path d="M76 20q-5-5 0-10"/></g>'
};
/* ключ, вид, место, названия */
var PETS = [["puf","fur",13,97,{ru:"Пуффи", uz:"Puffi", en:"Puffy"}], ["dyn","squ",88,98,{ru:"Дынька", uz:"Qovuncha", en:"Melly"}], ["man","squ",49,99,{ru:"Мантик", uz:"Mantivoy", en:"Dumpling"}]];
function pet(id){ return PETS.filter(function(p){ return p[0] === id; })[0]; }
function name(p){ return A.tr(p[4]); }
function svg(id){ return '<svg viewBox="0 0 120 118" aria-hidden="true">' + ART[id] + '</svg>'; }
function mine(){ return S.pets = S.pets || {}; }
function any(){ return Object.keys(mine()).length > 0; }

/* ---------- оплата: сюда подключается магазин App Store или Google Play ---------- */
var Pay = window.Pay = {provider:null,
  /* done("ok"), "stop" (передумали), "wait" (ждёт взрослого), "fail" */
  buy:function(id, done){ if (!Pay.provider){ give(id, "trial"); done("ok"); return; } Pay.provider.buy(id).then(function(){ give(id, "own"); done("ok"); }).catch(function(e){ done(typeof e === "string" ? e : "fail"); }); },
  restore:function(done){ if (!Pay.provider){ done(0); return; } Pay.provider.restore().then(function(w){ done(take(w)); }).catch(function(){ done(0); }); }
};
/* отметить купленное; возвращает, сколько всего нашлось */
function take(w){ w.toys.forEach(function(id){ give(id, "own"); }); if (w.full && A.H){ A.H.S.full = true; A.H.save(); } return w.toys.length + (w.full ? 1 : 0); }
function give(id, how){ var p = pet(id); if (!p) return; var o = mine()[id] || {x:p[2], y:p[3]}; o.how = how; mine()[id] = o; A.save(); }

/* ---------- подсказки ---------- */
function today(){ var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function cap(){ return A.H && A.H.S.full ? 999 : any() ? PLUS : FREE; }
function left(){ var h = S.hin, k = today(); return Math.max(0, cap() - (h && h.k === k ? h.n : 0)); }
/* true, если подсказку можно показать; иначе объясняет, почему нет */
function use(){
  var k = today(); if (!S.hin || S.hin.k !== k) S.hin = {k:k, n:0};
  if (S.hin.n >= cap()){ out(); return false; }
  S.hin.n++; A.save(); return true;
}
function out(){
  Live.sfx("no"); var d = document.createElement("div"); d.className = "modal"; d.innerHTML = '<div class="mbox"><img src="img/h_think.webp" alt=""><h3>' + u("outT") + '</h3><p>' + u("outP") + '</p><button class="cta" id="oh">' + u("outB") + '</button></div>';
  document.body.appendChild(d); d.querySelector("#oh").onclick = function(){ d.remove(); };
}
function btn(id){ return '<button class="link hnt" id="' + id + '">💡 ' + u("hint") + ' <em>' + (cap() > 99 ? "∞" : left()) + '</em></button>'; }

/* ---------- полка в магазине и игрушка в мире ---------- */
function shelf(){
  return '<div class="shoph"><b>✨ ' + u("sp") + '</b><span class="pill">💡 ' + (cap() > 99 ? "∞" : left() + "/" + cap()) + '</span></div><p class="sub sm">' + u("spP") + '</p><div class="petsh">' +
    PETS.map(function(p){ var o = mine()[p[0]]; return '<button class="petc' + (o ? " own" : "") + '" data-pet="' + p[0] + '">' + svg(p[0]) + '<b>' + name(p) + '</b><small>' + (o ? "✓ " + u("mine") : "💡 " + PLUS) + '</small></button>'; }).join("") + '</div>';
}
function things(){ return PETS.filter(function(p){ return mine()[p[0]]; }).map(function(p){ var o = mine()[p[0]]; return '<button class="thing petw" data-id="' + p[0] + '" aria-label="' + name(p) + '" style="left:' + o.x + '%;top:' + o.y + '%;z-index:' + Math.round(o.y) + '"><span>' + svg(p[0]) + '</span></button>'; }).join(""); }
function squeeze(el, id){
  if (!el) return; var p = pet(id), s = el.querySelector("svg"); s.classList.remove("sq-fur", "sq-squ"); void s.getBoundingClientRect(); s.classList.add("sq-" + p[1]);
  Live.sfx(p[1] === "fur" ? "giggle" : "pop"); Live.burstAt(el, p[1] === "fur" ? ["💚","✨"] : ["💛","🫧"], 7, 70);
}
function wire(again){ A.app.querySelectorAll("[data-pet]").forEach(function(b){ b.onclick = function(){ card(b.dataset.pet, again); }; }); }
function sheet(h){ var d = document.createElement("div"); d.className = "modal petm"; d.innerHTML = '<div class="mbox">' + h + '</div>'; d.onclick = function(e){ if (e.target === d) d.remove(); }; document.body.appendChild(d); return d; }
/* карточка для ребёнка: можно поиграть, купить может только взрослый */
function card(id, again){
  var p = pet(id), o = mine()[id]; Live.sfx("pop");
  var d = sheet('<button class="petb" aria-label="' + name(p) + '">' + svg(id) + '</button><small>' + u("play") + '</small><h3>' + name(p) + '</h3><p>' + u(p[1]) + '</p><p class="petp">💡 ' + u("per").replace("{n}", PLUS) + '</p>' +
    (o ? (o.how === "trial" ? '<button class="link" id="pk">' + u("back") + '</button>' : "") : '<button class="cta" id="pa">👨‍👩‍👧 ' + u("ask") + '</button>') + '<button class="link" id="px">' + u("close") + '</button>');
  d.querySelector(".petb").onclick = function(){ squeeze(this, id); };
  d.querySelector("#px").onclick = function(){ d.remove(); };
  var pa = d.querySelector("#pa"), pk = d.querySelector("#pk");
  if (pa) pa.onclick = function(){ d.remove(); A.H.gate(function(){ adult(id, again); }); };
  if (pk) pk.onclick = function(){ d.remove(); A.H.gate(function(){ delete mine()[id]; A.save(); A.toast(u("gone")); again(); }); };
}
function adult(id, again){
  var p = pet(id), shop = Pay.provider, d = sheet('<div class="petb">' + svg(id) + '</div><h3>' + u("pT").replace("{t}", name(p)) + '</h3><b class="big" id="pp">' + (shop ? "…" : PRICE) + '</b><ul class="petl"><li>' + u("p1") + '</li><li>' + u("p2") + '</li><li>' + u("p4") + '</li><li>' + u("p3") + '</li></ul><p class="sub sm" id="pn">' + u(shop ? "wait" : "soon") + '</p>' +
    '<button class="cta" id="pt"' + (shop ? " disabled" : "") + '>' + u(shop ? "wait" : "take") + '</button><button class="link" id="px">' + u("close") + '</button>');
  var b = d.querySelector("#pt"), n = d.querySelector("#pn"), cost = "";
  function ready(x){ b.disabled = false; b.textContent = cost ? u("buy").replace("{p}", cost) : u("take"); n.textContent = x || (cost ? "" : u("soon")); }
  if (shop) shop.price(id).then(function(x){ cost = x; d.querySelector("#pp").textContent = x; ready(); }).catch(function(){ d.querySelector("#pp").textContent = ""; b.remove(); n.textContent = u("noshop"); });
  d.querySelector("#px").onclick = function(){ d.remove(); };
  b.onclick = function(){
    b.disabled = true; if (shop) b.textContent = u("wait");
    Pay.buy(id, function(r){ if (r !== "ok"){ ready(r === "wait" ? u("pend") : r === "stop" ? "" : u("fail")); return; } d.remove(); again(); Live.sfx("win"); Live.confetti(); A.toast(u("got").replace("{t}", name(p)), "h_excited"); });
  };
}
/* при запуске: что уже куплено и что взрослый подтвердил позже */
function boot(){
  Pay.provider = window.Store ? Store.provider() : null; if (!Pay.provider) return;
  Pay.provider.later(take);
  Pay.provider.owned().then(function(w){ take(w); if (!w.full && A.H && A.H.S.full){ A.H.S.full = false; A.H.save(); } Object.keys(mine()).forEach(function(k){ if (mine()[k].how === "own" && w.toys.indexOf(k) < 0) delete mine()[k]; }); A.save(); }).catch(function(){});
}
window.Pets = {init:function(a){ A = a; S = a.S; boot(); }, shelf:shelf, things:things, wire:wire, squeeze:squeeze, has:function(id){ return !!pet(id); }, pos:function(id){ return mine()[id]; }};
window.Hints = {use:use, left:left, cap:cap, btn:btn};
})();
