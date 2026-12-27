/* Hadija & Fox Academy — журнал ошибок для родителей.
   S.errs: последние ошибки, {t: когда, l: урок, q: вопрос, v: ответы ребёнка, a: верный ответ, g: 1, если потом получилось, p: 1, если был рисунок}.
   Журнал остаётся на этом устройстве: в списке KEEP (account.js) его нет, в облако он не уходит. */
(function(){
"use strict";
var A, S, MAX = 200, DAY = 864e5;
/* язык: ru, uz, en, tg, kk */
var U = {
 t:["Журнал ошибок", "Xatolar jurnali", "Mistakes journal", "Дафтари хатоҳо", "Қателер журналы"],
 sum:["За 7 дней ошибок: {n}. Потом получилось: {g}.", "7 kunda xatolar: {n}. Keyin to‘g‘ri chiqdi: {g}.", "Mistakes in 7 days: {n}. Solved later: {g}.", "Дар 7 рӯз хатоҳо: {n}. Баъд дуруст шуд: {g}.", "7 күнде қате: {n}. Кейін дұрыс шықты: {g}."],
 zero:["Ошибок пока нет. Когда ребёнок ошибётся, здесь будет видно, в каком задании и что он ответил.", "Hozircha xato yo‘q. Bola xato qilsa, qaysi topshiriqda va nima deb javob bergani shu yerda ko‘rinadi.", "No mistakes yet. When your child makes one, you will see the task and the answer here.", "Ҳоло хато нест. Агар кӯдак хато кунад, ин ҷо дида мешавад, ки дар кадом супориш ва чӣ ҷавоб дод.", "Әзірге қате жоқ. Бала қателессе, қай тапсырмада және не деп жауап бергені осында көрінеді."],
 week0:["За 7 дней ошибок не было.", "7 kunda xato bo‘lmadi.", "No mistakes in the last 7 days.", "Дар 7 рӯз хато набуд.", "7 күнде қате болған жоқ."],
 weak:["Где труднее всего", "Qayerda qiyinroq", "Where it is hardest", "Дар куҷо душвортар аст", "Қай жерде қиынырақ"],
 last:["Последние ошибки", "Oxirgi xatolar", "Latest mistakes", "Хатоҳои охирин", "Соңғы қателер"],
 all:["Весь журнал", "Butun jurnal", "Whole journal", "Ҳамаи дафтар", "Бүкіл журнал"],
 go:["Повторить", "Takrorlash", "Practise", "Такрор", "Қайталау"],
 you:["Ответ ребёнка", "Bolaning javobi", "Child’s answer", "Ҷавоби кӯдак", "Баланың жауабы"],
 ok:["Верно", "To‘g‘risi", "Correct", "Дуруст", "Дұрысы"],
 got:["потом получилось", "keyin to‘g‘ri chiqdi", "solved later", "баъд дуруст шуд", "кейін дұрыс шықты"],
 time:["не успел(а) вовремя", "vaqt yetmadi", "ran out of time", "вақт нарасид", "уақыт жетпеді"],
 peek:["открыто решение", "yechim ochildi", "opened the solution", "ҳал кушода шуд", "шешімі ашылды"],
 pic:["задание с рисунком", "rasmli topshiriq", "task with a picture", "супориш бо расм", "суретті тапсырма"],
 rev:["Повторение слов", "So‘zlarni takrorlash", "Word practice", "Такрори калимаҳо", "Сөздерді қайталау"],
 day:["Сегодня", "Bugun", "Today", "Имрӯз", "Бүгін"], yest:["Вчера", "Kecha", "Yesterday", "Дирӯз", "Кеше"],
 keep:["Ошибаться нормально, так и учатся. Журнал хранится только на этом устройстве, последние {n} записей.", "Xato qilish tabiiy, shunday o‘rganiladi. Jurnal faqat shu qurilmada saqlanadi, oxirgi {n} ta yozuv.", "Mistakes are normal, that is how we learn. The journal stays only on this device, the latest {n} entries.", "Хато кардан муқаррарӣ аст, ҳамин тавр меомӯзанд. Дафтар танҳо дар ҳамин дастгоҳ аст, {n} навишти охирин.", "Қателесу қалыпты, адам солай үйренеді. Журнал тек осы құрылғыда сақталады, соңғы {n} жазба."]
};
function u(k, o){ var s = I18.grow(U[k])[I18.ix(A.LANG())]; for (var x in o) s = s.replace("{" + x + "}", o[x]); return s; }
function list(){ return S.errs || (S.errs = []); }
function cut(x, n){ x = String(x === undefined || x === null ? "" : x).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); return x.length > n ? x.slice(0, n - 1) + "…" : x; }
/* та же задача ещё раз: дописываем ответ в ту же запись */
function find(l, q){ var L = list(), i = L.length; while (i-- && i >= L.length - 12) if (L[i].l === l && L[i].q === q && !L[i].g && Date.now() - L[i].t < 18e5) return L[i]; }
function add(l, q, v, a, pic){
  q = cut(q, 420); v = cut(v, 90); var e = find(l, q);
  if (!e){ e = {t:Date.now(), l:l, q:q, v:[], a:cut(a, 120)}; if (pic) e.p = 1; list().push(e); if (S.errs.length > MAX) S.errs.splice(0, S.errs.length - MAX); }
  if (v && e.v.indexOf(v) < 0 && e.v.length < 4) e.v.push(v);
}
function why(l, q, w){ var e = find(l, cut(q, 420)); if (e) e.w = w; }
function ok(l, q){ var e = find(l, cut(q, 420)); if (e) e.g = 1; }
/* урок по его номеру, не меняя выбранный раздел */
function lesson(id){ for (var k in A.SUBJ){ var T = A.SUBJ[k] || []; for (var i = 0; i < T.length; i++) for (var j = 0; j < T[i].L.length; j++) if (T[i].L[j].id === id) return {I:T[i], l:T[i].L[j]}; } return null; }
function name(id){ var x = lesson(id); return x ? '<span>' + x.I.ic + '</span> ' + A.tr(x.l.t) : '<span>🔁</span> <i data-nt="1">' + u("rev") + '</i>'; }
function ans(v){ return v === "⏱" ? "⏱ " + u("time") : v === "💡" ? "💡 " + u("peek") : A.esc(v); }
function row(e){
  return '<div class="erow' + (e.g ? " g" : "") + '"><small class="ern">' + name(e.l) + '</small><p>' + A.esc(e.q) + '</p>' + (e.p ? '<small data-nt="1">🖼 ' + u("pic") + '</small>' : "") +
    (e.v.length ? '<div class="erv" data-nt="1">' + u("you") + ': ' + e.v.map(function(v){ return '<b>' + ans(v) + '</b>'; }).join(", ") + '</div>' : "") + (e.a ? '<div class="era" data-nt="1">' + u("ok") + ': <b>' + A.esc(e.a) + '</b></div>' : "") + (e.g ? '<em data-nt="1">✓ ' + u("got") + '</em>' : "") + '</div>';
}
function weak(){
  var n = {}; list().forEach(function(e){ if (Date.now() - e.t < 30 * DAY && e.l && lesson(e.l)) n[e.l] = (n[e.l] || 0) + (e.g ? 1 : 2); });
  return Object.keys(n).filter(function(k){ return n[k] > 2; }).sort(function(a, b){ return n[b] - n[a]; }).slice(0, 3);
}
/* карточка на странице «Для родителей» */
function card(){
  var L = list(), w = L.filter(function(e){ return Date.now() - e.t < 7 * DAY; }), g = w.filter(function(e){ return e.g; }).length, k = weak(), top = Why.top(L);
  return '<div class="card ercard"><b data-nt="1">📒 ' + u("t") + '</b><p class="ern2" data-nt="1">' + (!L.length ? u("zero") : w.length ? u("sum", {n:w.length, g:g}) : u("week0")) + '</p>' +
    (k.length ? '<p class="ph" data-nt="1">' + u("weak") + '</p>' + k.map(function(id){ return '<div class="erw"><span>' + name(id) + '</span><button class="goB" data-er="' + id + '" data-nt="1">' + u("go") + '</button></div>'; }).join("") : "") +
    top.map(function(x, i){ return (i ? "" : '<p class="ph" data-nt="1">' + Why.name("h", A.LANG()) + '</p>') + '<div class="erw rep" data-nt="1"><span><b>' + Why.name(x.k, A.LANG()) + '</b><small>' + A.esc(x.e.q) + (x.e.v.length ? " → " + ans(x.e.v[0]) : "") + '</small></span><em>' + x.n + '×</em></div>'; }).join("") +
    (L.length ? '<p class="ph" data-nt="1">' + u("last") + '</p>' + L.slice(-3).reverse().map(row).join("") + '<button class="opt" id="erall" data-nt="1">' + u("all") + '<span class="ck">→</span></button>' : "") + '</div>';
}
function wire(){
  var b = document.getElementById("erall"); if (b) b.onclick = function(){ Live.sfx("pop"); all(); };
  A.app.querySelectorAll("[data-er]").forEach(function(b){ b.onclick = function(){ Live.sfx("open"); window.HFA.start(b.dataset.er); }; });
}
function dname(t){ var a = new Date(), b = new Date(t); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); var d = Math.round((a - b) / DAY); return d <= 0 ? u("day") : d === 1 ? u("yest") : ("0" + b.getDate()).slice(-2) + "." + ("0" + (b.getMonth() + 1)).slice(-2) + "." + b.getFullYear(); }
function all(){
  var h = "", was = ""; list().slice().reverse().forEach(function(e){ var d = dname(e.t); if (d !== was){ h += '<p class="erd" data-nt="1">' + d + '</p>'; was = d; } h += row(e); });
  A.screen("par errs", A.top('<span data-nt="1">' + u("t") + '</span>', "par") + '<p class="sub" data-nt="1">' + u("keep", {n:MAX}) + '</p>' + h);
  A.wire(); A.app.querySelector("[data-back]").onclick = function(){ Live.sfx("tap"); W.parents(); };
}
window.Errs = {init:function(a){ A = a; S = a.S; }, add:add, ok:ok, why:why, card:card, wire:wire, clear:function(){ delete S.errs; }};
})();
