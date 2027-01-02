/* Hadija & Fox Academy — экраны Э1–Э8б (по документу «экраны и кнопки») */
(function(){
"use strict";
var H = window.Hadija || null;
var KEY = "hfa";
var S = {lang:"", age:"", name:"", av:"🦊", stars:0, coins:0, done:{}, words:{}, review:[], snd:true, mus:true, started:false, splash:false};
try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv) for (var k in sv) S[k] = sv[k]; } catch(e){}
/* В приложении вторая копия прогресса лежит в хранилище телефона: память веб-страницы система иногда очищает */
var prefs = window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.Preferences || null, fresh = !!prefs && !sv, wait = 0, last = "";
function copy(js){
  if (!prefs || fresh) return; last = js; if (wait) return;
  wait = setTimeout(function(){ wait = 0; prefs.set({key:KEY, value:last}).catch(function(){}); }, 400);
}
if (prefs) document.addEventListener("visibilitychange", function(){ if (document.hidden && wait){ clearTimeout(wait); wait = 0; prefs.set({key:KEY, value:last}).catch(function(){}); } });
function restore(next){
  if (!fresh){ next(); return; }
  prefs.get({key:KEY}).then(function(r){ var v = r && r.value ? JSON.parse(r.value) : null; if (v){ localStorage.setItem(KEY, r.value); location.reload(); return; } fresh = false; next(); }).catch(function(){ fresh = false; next(); });
}
function save(){
  if (window.Acc) Acc.changed();
  if (window.Live){ Live.opt.snd = S.snd; Live.opt.mus = S.mus; }
  if (window.Vox && Vox.rec(S.lang)) Vox.load(S.lang);
  var js = JSON.stringify(S); try { localStorage.setItem(KEY, js); } catch(e){}
  copy(js);
  if (H){ H.S.lang = S.lang || "ru"; H.S.name = S.name; H.S.grade = {"5-6":1, "7-8":2, "9-10":3, "11-12":3, "13-14":3, "15+":3}[S.age] || 1; H.S.started = true; H.save(); }
}
var app = document.getElementById("app");
var LANG = I18.cur;
var TX = {
 ru:{exit:"Выйти", islands:"Острова", exitApp:"Выйти на начальный экран? Прогресс и награды сохранятся.", skip:"Пропустить", next:"Далее", start:"Начать", cont:"Продолжить", s1:"Математика, языки и наука", s1b:"Учись · Играй · Открывай мир", s2:"Каждый день — новое приключение", s2b:"Fox и Hadija ждут тебя на островах", s3:"Звёзды, монеты и свой домик", s3b:"Учись и собирай награды",
     lang:"Выберите язык", save:"Сохранить", newLang:"Это новый перевод, его ещё проверяют. Интерфейс, математика 1–4 класса, логика и шахматы переведены. Алгебра, геометрия, олимпиады и пояснения IELTS пока на русском.", age:"Сколько лет ребёнку?", y56:"5–6 лет", y78:"7–8 лет", y910:"9–10 лет", y1112:"11–12 лет", y1314:"13–14 лет", y15:"15 лет и старше", sen:"5–8 класс", oly:"Олимпиада", nameQ:"Как тебя зовут?", namePh:"Напиши своё имя", avQ:"Выбери картинку", go:"Поехали!",
     lvl:"Уровень", hi:["Привет, {n}! Отправляемся в новое приключение?","С возвращением, {n}!","{n}, рад тебя видеть! Что откроем сегодня?"], adv:"Продолжить приключение",
     world:"Мой мир", ach:"Достижения", daily:"Задания дня", parents:"Родители", map:"Карта приключений", eng:"English", math:"Математика",
     lessons:"Уроки острова", of:"из", lesson:"Урок", locked:"Сначала пройди предыдущий урок", islLocked:"Сначала пройди остров «{i}»", soon:"скоро",
     learn:"Давай выучим новые слова!", topic:"Тема", startL:"Начать урок", pick:"Выбери правильную картинку", build:"Собери слово", match:"Соедини пары", listen:"Послушай и выбери", sent:"Собери предложение",
     tryAgain:"Почти! Давай подумаем вместе.", great:"Отлично!", good:"Молодец!", ok:"Хорошо!", got:"Твоя награда:", exitQ:"Выйти из урока? Прогресс этого урока не сохранится.", yes:"Выйти", no:"Остаться",
     mathT:"Математический архипелаг", mathS:"16 островов: сложение, задачи, часы, геометрия и другое", mathGo:"Открыть математику", soonT:"Скоро здесь", worldS:"Здесь появится домик Fox: украшай его за монеты.", achS:"Здесь появятся твои значки и достижения.", dailyS:"Здесь появятся 3 задания на каждый день.",
     free:"Бесплатно", phrase:"Фраза", newIsl:"Новый остров открыт!"},
 uz:{exit:"Chiqish", islands:"Orollar", exitApp:"Boshlang‘ich ekranga chiqasanmi? Natijalar va mukofotlar saqlanadi.", skip:"O‘tkazib yuborish", next:"Keyingi", start:"Boshlash", cont:"Davom etish", s1:"Matematika, tillar va fan", s1b:"O‘qi · O‘yna · Dunyoni kashf et", s2:"Har kuni yangi sarguzasht", s2b:"Fox va Hadija seni orollarda kutmoqda", s3:"Yulduzlar, tangalar va o‘z uying", s3b:"O‘qi va mukofotlar yig‘",
     lang:"Tilni tanlang", save:"Saqlash", age:"Bola necha yoshda?", y56:"5–6 yosh", y78:"7–8 yosh", y910:"9–10 yosh", y1112:"11–12 yosh", y1314:"13–14 yosh", y15:"15 yosh va katta", sen:"5–8-sinf", oly:"Olimpiada", nameQ:"Isming nima?", namePh:"Ismingni yoz", avQ:"Rasm tanla", go:"Ketdik!",
     lvl:"Daraja", hi:["Salom, {n}! Yangi sarguzashtga tayyormisan?","Xush kelibsan, {n}!","{n}, seni ko‘rganimdan xursandman! Bugun nimani kashf etamiz?"], adv:"Sarguzashtni davom ettirish",
     world:"Mening dunyom", ach:"Yutuqlar", daily:"Kunlik vazifalar", parents:"Ota-onalar", map:"Sarguzashtlar xaritasi", eng:"English", math:"Matematika",
     lessons:"Orol darslari", of:"/", lesson:"Dars", locked:"Avval oldingi darsni o‘t", islLocked:"Avval «{i}» orolini o‘t", soon:"tez orada",
     learn:"Keling, yangi so‘zlarni o‘rganamiz!", topic:"Mavzu", startL:"Darsni boshlash", pick:"To‘g‘ri rasmni tanla", build:"So‘zni yig‘", match:"Juftlarni ula", listen:"Tingla va tanla", sent:"Gap tuz",
     tryAgain:"Oz qoldi! Kel, birga o‘ylaymiz.", great:"Ajoyib!", good:"Barakalla!", ok:"Yaxshi!", got:"Sen oldingi:", exitQ:"Darsdan chiqasanmi? Bu dars natijasi saqlanmaydi.", yes:"Chiqish", no:"Qolish",
     mathT:"Matematika orollari", mathS:"16 ta orol: qo‘shish, masalalar, soat, geometriya va boshqalar", mathGo:"Matematikani ochish", soonT:"Tez orada", worldS:"Bu yerda Fox uychasi paydo bo‘ladi: uni tangalarga bezat.", achS:"Bu yerda nishonlaring va yutuqlaring paydo bo‘ladi.", dailyS:"Bu yerda har kuni 3 ta vazifa paydo bo‘ladi.",
     free:"Bepul", phrase:"Ibora", newIsl:"Yangi orol ochildi!"},
 en:{exit:"Exit", islands:"Islands", exitApp:"Go back to the start screen? Progress and rewards are kept.", skip:"Skip", next:"Next", start:"Start", cont:"Continue", s1:"Maths, languages and science", s1b:"Learn · Play · Explore the world", s2:"A new adventure every day", s2b:"Fox and Hadija are waiting on the islands", s3:"Stars, coins and your own house", s3b:"Learn and collect rewards",
     lang:"Choose a language", save:"Save", age:"How old is your child?", y56:"5–6 years", y78:"7–8 years", y910:"9–10 years", y1112:"11–12 years", y1314:"13–14 years", y15:"15 and older", sen:"Grades 5–8", oly:"Olympiad", nameQ:"What is your name?", namePh:"Type your name", avQ:"Pick a picture", go:"Let’s go!",
     lvl:"Level", hi:["Hi, {n}! Ready for a new adventure?","Welcome back, {n}!","{n}, good to see you! What shall we discover today?"], adv:"Continue the adventure",
     world:"My world", ach:"Achievements", daily:"Daily tasks", parents:"Parents", map:"Adventure map", eng:"English", math:"Maths",
     lessons:"Island lessons", of:"of", lesson:"Lesson", locked:"Finish the lesson before first", islLocked:"Finish “{i}” first", soon:"soon",
     learn:"Let’s learn new words!", topic:"Topic", startL:"Start the lesson", pick:"Pick the right picture", build:"Build the word", match:"Match the pairs", listen:"Listen and pick", sent:"Build the sentence",
     tryAgain:"Almost! Let’s think together.", great:"Excellent!", good:"Well done!", ok:"Good!", got:"You got:", exitQ:"Leave the lesson? This lesson’s progress won’t be saved.", yes:"Leave", no:"Stay",
     mathT:"Maths archipelago", mathS:"16 islands: adding, problems, clocks, shapes and more", mathGo:"Open maths", soonT:"Coming soon", worldS:"Fox’s house will be here: decorate it with coins.", achS:"Your badges and achievements will be here.", dailyS:"3 tasks for every day will be here.",
     free:"Free", phrase:"Phrase", newIsl:"New island unlocked!"}
};
function T(k){ return I18.tb(TX, k); }
function tr(o){ return I18.tr(o, LANG()); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* смысл слова на четырёх новых языках: по английскому слову; нет в списке, показываем английское (в уроке английского ничего) */
function wX(w){ var e = w[9] || w[1], t = I18.en(e); return t || (w[9] && LANG() !== VL ? w[9] : ""); }
function wTr(w){ return LANG() === "uz" ? w[3] : LANG() === "en" ? w[9] || "" : I18.isX(LANG()) ? wX(w) : I18.deep(w[2]); }
/* VL: язык слов открытого урока */
var VL = "en";
function say(t){ if (!S.snd) return; if (H && H.say) H.say(typeof t === "string" ? [[VL, t]] : t); }
/* задание на своём языке слышат дошкольники и 1–2 класс: они ещё плохо читают */
function prompt(title, word, more){ var q = []; if (title && (S.age === "5-6" || S.age === "7-8") && LANG() !== "en") q.push([LANG(), I18.deep(title)]); if (word) q.push([VL, word]); if (more) q.push(more); if (q.length) say(q); }
function reader(t){ return H && H.canSay && H.canSay(window.LANG, I18.deep(t)) ? ' <button class="rd" data-read="' + esc(t) + '" aria-label="🔊">🔊</button>' : ""; }
/* голоса подгружаются, пока ребёнок смотрит заставку */
if (window.Vox){ Vox.load("snd"); Vox.load("en"); if (LANG() === "ru") Vox.load("hadi"); if (Vox.rec(S.lang)) Vox.load(S.lang); }
/* до 4 класса Фокс хвалит и подсказывает вслух */
function little(){ return S.snd && H && /^(5-6|7-8|9-10)$/.test(S.age); }
/* задачу словами читаем вслух тем, кто ещё плохо читает */
function readQ(t){ if (S.age === "5-6" || S.age === "7-8") later(function(){ if (S.snd && H && H.canSay(window.LANG, I18.deep(t))) H.say([[window.LANG, I18.deep(t)]]); }, 350); }
/* отложенное действие отменяется, если экран уже сменился */
var tok = 0; function later(f, ms){ var my = tok; setTimeout(function(){ if (my === tok) f(); }, ms); }
var SUBJ = {kid: window.KID, eng: window.ISL, math: window.MATH, alg: window.ALG, geo: window.GEO, earth: window.EARTH, hist: window.HIST, sci: window.SCI, read: window.READ, gram: window.GRAM, rus: window.RUS, ozb: window.OZB, ment: window.MENT, chess: window.CHESS, logic: window.LOGIC, ola: window.OLA, olg: window.OLG, oly: window.OLY, ole: window.OLE, olr: window.OLR, olu: window.OLU, ielts: window.IELTS, ie6: window.IE6, ie7: window.IE7, ie8: window.IE8}, LG = window.LNGS, cur;
LG.all.forEach(function(k){ SUBJ["l-" + k] = LG.list[k]; });
cur = SUBJ[S.subj] ? S.subj : S.subj === "sen" ? "alg" : "eng";
/* разделы на экране выбора: ключ, значок, цвет, какие списки островов внутри */
var GR = [["kid","🧸","#ff8a5c"],["eng","🔤","#4a8cff"],["gram","🧱","#6a5be0"],["rus","🪆","#e5625a"],["ozb","🕌","#1fa3a3"],["read","📖","#e0559a"],["math","🔢","#e8873a"],["alg","📈","#2fbf71"],["geo","📐","#1fa3a3"],["sci","🔬","#2f9d8f"],["earth","🌍","#3b8fe0"],["hist","🏺","#c9762b"],["ment","🧮","#e0559a"],["logic","🧩","#7b4fd6"],["chess","♟️","#5b6ee1"],["oly","🏆","#d99a00"],["ielts","🎓","#3b4a9a"]].concat(LG.all.map(function(k){ return ["l-" + k, LG[k].ic, LG[k].c]; })).filter(function(g){ return SUBJ[g[0]]; });
/* курсы языков проходят по порядку: English и четыре раздела из langs.js. Слова их хранятся с приставкой «fr:» */
function courseOf(k){ return k === "eng" ? "en" : LG.of(k); }
function wkey(lg, w){ return lg === "en" ? w : lg + ":" + w; }
function parts(k){ return k === "ielts" ? ["ielts","ie6","ie7","ie8"] : k === "oly" ? ["ola","olg","oly","ole","olr","olu"] : [k]; }
function isIE(){ return /^ie/.test(cur); }
function isOl(x){ return /^ol/.test(x || cur); }
function sect(){ return isIE() ? "ielts" : isOl() ? "oly" : cur; }
function LIST(){ return SUBJ[cur]; }
function setSubj(x){ cur = x; S.subj = x; }
function lessonById(id){ for (var sb in SUBJ){ var A = SUBJ[sb]; if (!A) continue; for (var i = 0; i < A.length; i++) for (var j = 0; j < A[i].L.length; j++) if (A[i].L[j].id === id){ setSubj(sb); return {I:A[i], i:i, j:j, l:A[i].L[j], math:!courseOf(sb), lg:courseOf(sb) || "en", oly:isOl(sb), sb:sb, ie:/^ie/.test(sb), ch:sb === "chess", kn:/^(earth|hist|sci|read|gram|rus|ozb)$/.test(sb)}; } } }
/* Платные разделы: олимпиады и IELTS. Все обычные уроки бесплатны.
   Оплаты пока нет, поэтому открыто всё. Перед выпуском в магазины: OPEN_ALL = false. */
var OPEN_ALL = true;
function premium(){ return !OPEN_ALL && !(H && H.S.full) && (isOl() || isIE()); }
function islandDone(I){ return I.L.every(function(l){ return S.done[l.id]; }); }
function islandOpen(i){ return !courseOf(cur) || i === 0 || islandDone(LIST()[i - 1]); }
function lessonOpen(I, j){ return !courseOf(cur) || j === 0 || !!S.done[I.L[j - 1].id]; }
function nextLesson(){
  /* в алгебре и геометрии начинаем с острова своего класса, потом остальные */
  var n = LIST().length, at = 0; if ((cur === "alg" || cur === "geo") && S.cls > 4) LIST().forEach(function(I, k){ if (I.id === cur + S.cls) at = k; });
  if ((cur === "rus" || cur === "ozb") && S.cls > 0) at = Math.min(3, Math.ceil(S.cls / 2) - 1);
  for (var z = 0; z < n; z++){ var i = (at + z) % n; if (!islandOpen(i)) break; for (var j = 0; j < LIST()[i].L.length; j++) if (!S.done[LIST()[i].L[j].id]) return {i:i, j:j}; }
  return null;
}
function level(){ return 1 + Math.floor(S.stars / 100); }

/* ---------- каркас экрана ---------- */
var NT = false; /* олимпиады по языкам: сами задания не переводим */
function screen(cls, html, keep){
  if (!/intro|game/.test(cls)) NT = false; if (NT) document.body.dataset.nt = "1"; else delete document.body.dataset.nt;
  tok++; app.className = "scr s-" + cls + (keep ? "" : " go") + (VL === "ar" && /intro|game/.test(cls) ? " arl" : ""); app.innerHTML = html;
  if (window.Fx) Fx.screen(cls, app);
  if (!keep){ window.scrollTo(0, 0); app.style.animation = "none"; void app.offsetWidth; app.style.animation = ""; }
  if (!/intro|game/.test(cls)){ if (H && H.hush && cls !== "reward") H.hush(); }
  var gm = /\bgm\b/.test(cls); Live.music(gm || !/intro|game|reward|par/.test(cls), gm); if (!/isl|intro|game|reward/.test(cls)) Live.sky("");
}
function top(title, back){ return '<div class="bar"><button class="back" data-back="' + back + '" aria-label="←">←</button><h2>' + title + '</h2><span class="sp"></span></div>'; }
function wire(){
  app.querySelectorAll("[data-back]").forEach(function(b){ b.onclick = function(){ go(b.dataset.back); }; });
  app.querySelectorAll("[data-say]").forEach(function(b){ b.onclick = function(e){ e.stopPropagation(); say(b.dataset.say); Live.act(b, "hop"); }; });
  app.querySelectorAll("[data-read]").forEach(function(b){ b.onclick = function(e){ e.stopPropagation(); if (H) H.say([[window.LANG, b.dataset.read]]); }; });
}
function go(where, arg){ window.LANG = LANG(); ({splash:splash, lang:langScr, age:ageScr, name:nameScr, home:home, map:map, subj:subjScr, isl:islScr, world:W.world, ach:W.ach, daily:W.daily, par:W.parents})[where](arg || where); }

function duo(c){ return '<div class="duo ' + (c || "") + '">' + Live.pup("hd") + Live.pup("fh") + '</div>'; }
function pokes(){ app.querySelectorAll(".pup").forEach(function(p){ p.onclick = function(){ Live.act(p, p.classList.contains("p-hd") ? "shy" : "hop"); Live.sfx("giggle"); Live.burstAt(p, ["💛","✨","💜"], 9, 90); }; }); }
/* ---------- Э1 Заставка ---------- */
function splash(){
  var n = 0, sl = [["s1","s1b"],["s2","s2b"],["s3","s3b"]];
  function draw(){
    screen("splash", '<div class="logo">Hadija <b>&amp;</b> Fox<small>ACADEMY</small></div>' + duo("big") + '' +
      '<h1>' + T(sl[n][0]) + '</h1><p class="sub">' + T(sl[n][1]) + '</p>' +
      '<div class="dots">' + sl.map(function(_, i){ return '<i class="' + (i === n ? "on" : "") + '"></i>'; }).join("") + '</div>' +
      '<button class="cta" id="nx">' + (n < 2 ? T("next") : T("start")) + '</button>' + (n < 2 ? '<button class="link" id="sk">' + T("skip") + '</button>' : ""));
    document.getElementById("nx").onclick = function(){ if (n < 2){ n++; draw(); } else done(); };
    var sk = document.getElementById("sk"); if (sk) sk.onclick = done;
    var x0 = null; app.ontouchstart = function(e){ x0 = e.touches[0].clientX; };
    app.ontouchend = function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (dx < -40 && n < 2){ n++; draw(); } else if (dx > 40 && n > 0){ n--; draw(); } };
  }
  function done(){ app.ontouchstart = app.ontouchend = null; S.splash = true; save(); ageScr(); }
  draw();
}
/* ---------- Э2 Язык ---------- */
var LN = [["uz","O‘zbekcha","UZ"],["ru","Русский","RU"],["en","English","EN"],["tg","Тоҷикӣ","TJ"],["kk","Қазақша","KZ"],["ar","العربية","AR"],["fr","Français","FR"],["es","Español","ES"],["pt","Português","PT"]];
function langName(){ return LN.filter(function(x){ return x[0] === LANG(); })[0][1]; }
/* from: откуда открыли. При первом запуске пусто, потом "home" или "par", туда и возвращаемся */
function langScr(from){
  var cur = S.lang || LANG(), old = S.lang; from = from === "home" || from === "par" ? from : "";
  function draw(keep){
    screen("setup s-lang", (from ? top(T("lang"), "x") : '<div class="logo sm">Hadija <b>&amp;</b> Fox</div><h1>' + T("lang") + '</h1>') + '<div data-nt="1">' +
      LN.map(function(x){ return '<button class="opt' + (x[0] === cur ? " on" : "") + '" data-l="' + x[0] + '"><span class="flag f-' + x[0] + '">' + x[2] + '</span>' + x[1] + '<span class="ck">✓</span></button>'; }).join("") + '</div>' +
      (cur === "tg" || cur === "kk" || I18.isX(cur) ? '<p class="sub sm">' + T("newLang") + '</p>' : "") + '<button class="cta" id="ok">' + T(from ? "save" : "cont") + '</button>', keep);
    app.querySelectorAll("[data-l]").forEach(function(b){ b.onclick = function(){ cur = b.dataset.l; S.lang = cur; Live.sfx("tap"); draw(true); }; });
    var bk = app.querySelector("[data-back]"); if (bk) bk.onclick = function(){ S.lang = old; end(); };
    document.getElementById("ok").onclick = function(){ S.lang = cur; save(); end(); };
  }
  function end(){ if (from === "par") W.parents(); else if (from) home(); else if (!S.splash) splash(); else ageScr(); }
  draw();
}
/* ---------- Э3 Возраст ---------- */
/* ребёнок выбирает класс и видит только свои разделы, остальные открывает кнопка «Все разделы» */
var CL = {
 ru:{t:"В каком ты классе?", s:"Покажем только твои разделы. Остальные всегда под кнопкой «Все разделы».", c0:"Ещё не в школе", c12:"Уже окончил школу", n:"{n} класс", ch:"Сменить", ask:"Выбери класс, и здесь останется только твоё", all:"Все разделы", mine:"Только мои разделы", rest:"Остальные разделы", ok:"Готово"},
 uz:{t:"Nechanchi sinfda o‘qiysan?", s:"Faqat senga mos bo‘limlarni ko‘rsatamiz. Qolganlari doim «Hamma bo‘limlar» tugmasi ostida.", c0:"Hali maktabda emas", c12:"Maktabni tugatgan", n:"{n}-sinf", ch:"O‘zgartirish", ask:"Sinfingni tanla, bu yerda faqat senga mosi qoladi", all:"Hamma bo‘limlar", mine:"Faqat mening bo‘limlarim", rest:"Qolgan bo‘limlar", ok:"Tayyor"},
 en:{t:"Which grade are you in?", s:"We will show only your sections. The rest are always under “All sections”.", c0:"Not at school yet", c12:"Finished school", n:"Grade {n}", ch:"Change", ask:"Choose your grade and only your sections will stay here", all:"All sections", mine:"Only my sections", rest:"Other sections", ok:"Done"}
};
function C(k){ return I18.tb(CL, k); }
function hasCls(){ return typeof S.cls === "number"; }
function clsName(n){ return n === 0 ? C("c0") : n === 12 ? C("c12") : C("n").replace("{n}", n); }
function setCls(n){ S.cls = n; S.age = n === 0 ? "5-6" : n < 3 ? "7-8" : n < 5 ? "9-10" : n < 7 ? "11-12" : n < 9 ? "13-14" : "15+"; allSec = false; if (mySec().indexOf(sect()) < 0) setSubj(mySec()[0]); }
/* какие разделы видит класс; первый в списке открывается сразу */
function mySec(){ var mt = /^(ru|uz|tg|kk)$/.test(LANG()) ? LANG() === "uz" ? ["ozb","rus"] : ["rus","ozb"] : [], n = S.cls, A = !hasCls() ? GR.map(function(g){ return g[0]; }) : n === 0 ? ["kid","eng","math","chess"] : n < 5 ? ["math","eng","gram"].concat(mt, ["read","sci","earth","hist","logic","ment","oly","chess"]) : n < 9 ? ["alg","geo","eng","gram"].concat(mt, ["read","sci","earth","hist","logic","oly","chess"]) : n < 12 ? ["alg","geo","eng","gram","ielts","read","sci","earth","hist","oly","chess"] : ["ielts","eng","gram","read","sci","earth","hist","logic","chess"]; return A.filter(function(k){ return SUBJ[k]; }); }
var allSec = false;
function clsGrid(cur){ return '<div class="clsg">' + [0,1,2,3,4,5,6,7,8,9,10,11,12].map(function(n){ return '<button data-c="' + n + '" class="' + (n === cur ? "on" : "") + (n % 12 ? "" : " wide") + '">' + (n === 0 ? "🧸 " : n === 12 ? "🎓 " : "") + (n % 12 ? n : clsName(n)) + '</button>'; }).join("") + '</div>'; }
function ageScr(back){
  var cur = hasCls() ? S.cls : -1, later1 = back === "subj";
  function draw(){
    screen("setup", top("", later1 ? "subj" : "lang") + '<h1>' + C("t") + '</h1><p class="sub">' + C("s") + '</p>' + clsGrid(cur) + '<button class="cta" id="ok"' + (cur < 0 ? " disabled" : "") + '>' + (later1 ? C("ok") : T("cont")) + '</button>');
    wire();
    app.querySelectorAll("[data-c]").forEach(function(b){ b.onclick = function(){ cur = +b.dataset.c; Live.sfx("tap"); draw(); }; });
    document.getElementById("ok").onclick = function(){
      if (cur < 0) return;
      function done(){ setCls(cur); if (!later1) setSubj(mySec()[0]); save(); if (later1) subjScr(); else nameScr(); }
      /* младший не может сам записаться в старшие: от возраста зависит разрешение на микрофон */
      if (later1 && hasCls() && S.cls < 7 && cur > 6 && H && H.gate) H.gate(done, function(){}); else done();
    };
  }
  draw();
}
/* ---------- Э4 Имя ---------- */
var AVS = ["🦊","🐱","🐰","🐼","🦄","🐯"];
function nameScr(){
  screen("setup", top("", "age") + '<div class="duo sm"><img class="em" src="' + Live.hpic("h_wave") + '" alt="">' + Live.pup("fh") + '</div><h1>' + T("nameQ") + '</h1>' +
    '<input id="nm" maxlength="20" autocomplete="off" placeholder="' + T("namePh") + '" value="' + esc(S.name) + '">' +
    '<p class="lbl">' + T("avQ") + '</p><div class="avs">' + AVS.map(function(a){ return '<button class="av' + (a === S.av ? " on" : "") + '" data-av="' + a + '">' + a + '</button>'; }).join("") + '</div>' +
    '<button class="cta" id="ok">' + T("go") + '</button>');
  wire();
  var nm = document.getElementById("nm");
  app.querySelectorAll("[data-av]").forEach(function(b){ b.onclick = function(){ S.av = b.dataset.av; app.querySelectorAll(".av").forEach(function(x){ x.classList.toggle("on", x === b); }); }; });
  document.getElementById("ok").onclick = function(){
    var v = nm.value.trim(); if (!v){ nm.classList.remove("shake"); void nm.offsetWidth; nm.classList.add("shake"); nm.focus(); return; }
    S.name = v; S.started = true; save(); Pin.offer(home, true);
  };
}
/* ---------- Э5 Главный ---------- */
function greet(){
  var a = T("hi").slice(), n = toRepeat().length;
  if (n > 4) a.push(N("remind")); if (W.dailyLeft()) a.push(N("dayHi")); 
  var h = Live.hour(); if (h === "night") a = [N("nightHi")]; else if (h === "morning") a.push(N("mornHi"));
  return a[Math.floor(Math.random() * a.length)].replace("{n}", S.name);
}
/* то, что Хадича говорит живым голосом: на экране те же слова */
var HV = ["Привет! Меня зовут Хадича!", "Мы живём в Академии!", "Какой остров выбираем?", "Здесь мы играем и дружим!", "У тебя всё получается!"], hvi = 0;
var HO = ["Почти получилось!", "Попробуй ещё раз!", "Не спеши, подумай!"], hoi = 0, asked = false;
function home(){
  if (LANG() === "ru" && window.Vox) Vox.load("hadi");
  var nx = nextLesson(), nxt = nx ? tr(LIST()[nx.i].L[nx.j].t) : "", t = Live.hour();
  /* под главной кнопкой одна строка: новая история, а если её уже прошли, слова на повторение */
  var rp = toRepeat().length, extra = Quest.fits() && Quest.n() < 8 && !(rp > 4 && Quest.today()) ? Quest.card("hqs") : Story.fits() && !Story.done() ? Story.card("hst") : rp > 4 && cur !== "kid" ? '<button class="stcd" id="hrp"><span>🔁</span><b>' + N("rep") + '</b><small>' + N("repS").replace("{w}", rp) + '</small></button>' : "";
  var c = hasCls() ? S.cls : 0, k = c < 5 ? "k0" : c < 9 ? "k5" : c < 12 ? "k9" : "k12";
  screen("home " + k, '<div class="hud"><button class="me" id="me"><span class="avb">' + S.av + '</span><span><b>' + esc(S.name) + '</b><small>' + T("lvl") + ' ' + level() + '</small></span><i class="lvb"><i style="width:' + (S.stars % 100) + '%"></i></i></button>' +
    '<button class="pill" id="st" aria-label="' + T("ach") + '">⭐ ' + S.stars + '</button></div>' +
    '<div class="stage"><div class="bubble" id="bub">' + esc(greet()) + '</div><div class="scene t-' + t + '">' + Live.backdrop(t, false, k) + Live.pup("hd") + Live.pup("fh") + '</div></div>' +
    '<div class="hsheet"><button class="cta big" id="adv"><i aria-hidden="true">▶</i><b>' + T("adv") + '</b>' + (nxt ? '<small>' + esc(nxt) + '</small>' : "") + '</button>' + extra +
    '<nav class="menu' + (Games.fits() ? " m4" : "") + '"><button id="mp"><span>🗺️</span>' + T("islands") + '</button><button id="m1"><span>🏠</span>' + T("world") + '</button><button id="m3"><span>📅</span>' + T("daily") +  '</button>' + (Games.fits() ? Games.home() : "") + '</nav>' +
    '<div class="langs"><button id="m4">👨‍👩‍👧 ' + T("parents") + '</button><button id="lng" data-nt="1">🌐 ' + langName() + '</button>' + '<button id="mus" aria-label="music">' + (S.mus ? "🎵" : "🔇") + '</button></div></div>');
  app.querySelectorAll(".scene .pup").forEach(function(p){ p.onclick = function(){
    var hd = p.classList.contains("p-hd"); var live = hd && LANG() === "ru" && S.snd && window.VOX && VOX.hadi; Live.act(p, hd ? "shy" : "hop"); if (!live) Live.sfx("giggle"); Live.burstAt(p, hd ? ["💜","✨","🌸"] : ["🧡","✨","⭐"], 9, 100);
    var b = document.getElementById("bub"), L = N(hd ? "hadSay" : "foxSay"); if (live){ b.textContent = HV[hvi % HV.length]; H.say([["ru", HV[hvi++ % HV.length]]]); } else b.textContent = L[Math.floor(Math.random() * L.length)].replace("{n}", S.name); b.className = "bubble pop" + (hd ? "" : " fxs");
  }; });
  document.getElementById("adv").onclick = function(){ var n = nextLesson(); if (!Object.keys(S.done).length || !n) map(); else { var I = LIST()[n.i]; if (premium()) islScr(n.i); else start(I.L[n.j].id); } };
  document.getElementById("me").onclick = document.getElementById("st").onclick = function(){ W.ach(); };
  document.getElementById("mp").onclick = subjScr;
  document.getElementById("mus").onclick = function(){ S.mus = !S.mus; save(); this.textContent = S.mus ? "🎵" : "🔇"; Live.music(true); };
  var hq = document.getElementById("hqs"); if (hq) hq.onclick = function(){ Live.sfx("open"); Quest.map(); };
  var hs = document.getElementById("hst"), hr = document.getElementById("hrp"); if (hs) hs.onclick = function(){ Live.sfx("open"); Story.play(); }; if (hr) hr.onclick = function(){ Live.sfx("open"); reviewPlay(); };
  document.getElementById("m1").onclick = function(){ W.world(); };
  document.getElementById("m3").onclick = function(){ W.daily(); }; var gg = document.getElementById("mg"); if (gg) gg.onclick = function(){ Live.sfx("open"); Games.menu(); };
  document.getElementById("m4").onclick = function(){ if (H) H.parents(W.parents); };
  document.getElementById("lng").onclick = function(){ langScr("home"); };
  W.check();
}
function askExit(){
  var d = document.createElement("div"); d.className = "modal"; d.innerHTML = '<div class="mbox"><img src="' + Live.hpic("h_sad") + '" alt=""><p>' + T("exitApp") + '</p><button class="cta" id="stay">' + T("no") + '</button><button class="link" id="lv">' + T("yes") + '</button></div>';
  document.body.appendChild(d); d.querySelector("#stay").onclick = function(){ d.remove(); };
  d.querySelector("#lv").onclick = function(){ d.remove(); S.started = false; S.splash = false; save(); langScr(); };
}
/* ---------- выбор раздела ---------- */
function subjScr(){
  var mine = mySec(), rest = GR.filter(function(g){ return mine.indexOf(g[0]) < 0 && !LG.of(g[0]); });
  function card(g){
    var n = 0, d = 0; parts(g[0]).forEach(function(k){ SUBJ[k].forEach(function(I){ I.L.forEach(function(l){ n++; if (S.done[l.id]) d++; }); }); });
    return '<button class="sbj' + (parts(g[0]).indexOf(cur) >= 0 ? " on" : "") + '" data-s="' + g[0] + '" style="--c:' + g[2] + '"><span class="si">' + g[1] + '</span><b' + (/\S{12}/.test(I18.deep(M("S")[g[0]][0])) ? ' style="font-size:.86em"' : "") + '>' + M("S")[g[0]][0] + '</b><small>' + M("S")[g[0]][1] + '</small><span class="prog"><i style="width:' + d / n * 100 + '%"></i></span><em>' + d + ' ' + T("of") + ' ' + n + '</em></button>'; }
  screen("subj", top(M("pickS"), "home") +
    '<button class="clsb" id="cl"><span>' + (hasCls() ? "🎒" : "👋") + '</span><b>' + (hasCls() ? clsName(S.cls) : C("ask")) + '</b><em>' + (hasCls() ? C("ch") : "→") + '</em></button>' +
    (Quest.fits() ? Quest.card("sqs") : "") + '<div class="sgrid">' + mine.map(function(k){ return card(GR.filter(function(g){ return g[0] === k; })[0]); }).join("") + '</div>' +
    (true ? '<p class="lbl">🌍 ' + M("langs") + '</p><div class="sgrid">' + GR.filter(function(g){ return LG.of(g[0]); }).map(card).join("") + '</div>' : "") + (rest.length ? (allSec ? '<p class="lbl">' + C("rest") + '</p><div class="sgrid">' + rest.map(card).join("") + '</div>' : "") + '<button class="allb" id="als">' + (allSec ? C("mine") : "🗂️ " + C("all")) + '</button>' : ""));
  wire();
  document.getElementById("cl").onclick = function(){ Live.sfx("pop"); ageScr("subj"); }; var sq = document.getElementById("sqs"); if (sq) sq.onclick = function(){ Live.sfx("open"); Quest.map(); };
  var al = document.getElementById("als"); if (al) al.onclick = function(){ allSec = !allSec; Live.sfx("pop"); var y = scrollY; subjScr(); window.scrollTo(0, allSec ? y + 220 : 0); };
  app.querySelectorAll("[data-s]").forEach(function(b){ b.onclick = function(){ var k = b.dataset.s; if (parts(k).indexOf(cur) < 0) setSubj(k); save(); Live.sfx("open"); map(); }; });
}
/* ---------- Э6 Карта: архипелаг ---------- */
/* в арабском разделе на кубиках арабские буквы */
function isleOf(I){ var s = Live.isle(I.id); return I.id === "abc" && cur === "l-ar" ? s.replace(/>([ABC])</g, function(_, c){ return ">" + ({A:"ا", B:"ب", C:"ت"})[c] + "<"; }) : s; }
function map(){
  if (cur === "kid"){ Kid.home(); return; }
  var here = nextLesson(), hi = here ? here.i : -1, A = LIST();
  var html = top(M("S")[sect()][0], "subj") + (isIE() ? '<button class="mockb" id="mock"><span>📝</span><b>' + M("mock") + (premium() ? " 👑" : "") + '</b><small>' + M("mockS") + '</small></button><p class="lbl">' + IE.U("lvT") + '</p><div class="tabs t4">' + [["ielts","5"],["ie6","6"],["ie7","7"],["ie8","7,5+"]].map(function(x){ return '<button data-t="' + x[0] + '" class="' + (cur === x[0] ? "on" : "") + '">' + (LANG() === "en" ? x[1].replace(",", ".") : x[1]) + '</button>'; }).join("") + '</div>' : isOl() ? '<p class="lbl">' + M("olS") + '</p><div class="tabs t3 olt">' + [["ola","➗"],["olg","📐"],["oly","🏆"],["ole","🇬🇧"],["olr","🇷🇺"],["olu","🇺🇿"]].map(function(x){ return '<button data-t="' + x[0] + '" class="' + (cur === x[0] ? "on" : "") + '"><span>' + x[1] + '</span>' + M("olN")[x[0]] + '</button>'; }).join("") + '</div>' : "") + (A.some(function(_, i){ return !islandOpen(i); }) ? '<p class="tipc">☁️ ' + M("fogT") + '</p>' : "") + '<div class="sea"><span class="fish f1" aria-hidden="true">🐬</span><span class="fish f2" aria-hidden="true">🐟</span><span class="gull" aria-hidden="true">🕊️</span>';
  html += A.map(function(I, i){
    var open = islandOpen(i), d = I.L.filter(function(l){ return S.done[l.id]; }).length, r = i % 2, full = d === I.L.length;
    return '<button class="mrow' + (r ? " r" : "") + (open ? "" : " lk") + '" data-i="' + i + '" style="--c:' + I.c + ';z-index:' + (i + 1) + '">' +
      (i < A.length - 1 ? '<svg class="route" viewBox="0 0 360 200" aria-hidden="true"><path d="' + (r ? "M250 132C250 232 110 196 110 300" : "M110 132C110 232 250 196 250 300") + '"/></svg>' : "") +
      isleOf(I) + (open ? "" : '<span class="fog"><b class="cl"></b><b class="cl"></b><em>🔒</em></span>') + (i === hi ? Live.boat() : "") +
      '<span class="plate"><b>' + tr(I.t) + '</b><span class="prog"><i style="width:' + Math.round(d / I.L.length * 100) + '%"></i></span><small>' + (full ? "🏅 " : "") + (open ? d + ' ' + T("of") + ' ' + I.L.length : M("after").replace("{i}", tr(A[i - 1].t))) + '</small></span></button>';
  }).join("") + '</div>' + (isOl() ? '<div class="card olyn"><b>' + M("olyT") + '</b><p>' + M(/^ol[eru]$/.test(cur) ? "olyL" : "olyP") + '</p></div>' : isIE() ? IE.note() : "");
  if (LG.of(cur) && H && !H.canSay(LG.of(cur))) html = html.replace('<div class="sea">', function(x){ return '<p class="tipc">🔇 ' + M("noVo") + '</p>' + x; });
  if (cur === "eng" && Story.fits()) html = html.replace('<div class="sea">', function(x){ return Story.card("mst") + x; });
  screen("map", html); wire(); if (!asked && little() && H.live && H.live(LANG(), HV[2])){ asked = true; later(function(){ if (!H.busy()) H.say([[LANG(), HV[2]]]); }, 500); } var ms = document.getElementById("mst"); if (ms) ms.onclick = function(){ Live.sfx("open"); Story.play(); }; Live.calmMap(app.querySelector(".sea"));
  var mk = document.getElementById("mock"); if (mk) mk.onclick = function(){ if (premium()){ H.paywall(); return; } Live.sfx("open"); MK(); };
  app.querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ if (cur === b.dataset.t) return; setSubj(b.dataset.t); save(); map(); }; });
  app.querySelectorAll("[data-i]").forEach(function(b){ b.onclick = function(){ var i = +b.dataset.i; if (islandOpen(i)){ Live.sfx("open"); islScr(i); } else { Live.sfx("no"); Live.act(b.querySelector(".isle"), "shy"); toast(T("islLocked").replace("{i}", tr(LIST()[i - 1].t))); } }; });
  if (hi > 1){ var el = app.querySelectorAll(".mrow")[hi]; window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - innerHeight * .32)); }
}
/* ---------- Э7 Уроки острова ---------- */
function islScr(i){
  if (cur === "kid"){ Kid.home(); return; }
  var I = LIST()[i], d = I.L.filter(function(l){ return S.done[l.id]; }).length; Live.sky(I.id);
  screen("isl", top(tr(I.t), "map") + '<div class="banner">' + isleOf(I) + Live.boat() + '</div><div class="card slim"><b>' + tr(I.s) + '</b><div class="prog big"><i style="width:' + Math.round(d / I.L.length * 100) + '%;background:' + I.c + '"></i></div><small>' + d + ' ' + T("of") + ' ' + I.L.length + '</small></div>' +
    I.L.map(function(l, j){
      var st = S.done[l.id], open = lessonOpen(I, j), pr = premium(), dl = ' style="animation-delay:' + Math.min(j, 8) * 45 + 'ms"';
      var mark = st ? '<span class="ok">' + "⭐".repeat(st.stars) + '</span>' : pr ? '<span class="lk">👑</span>' : open ? '<span class="play">▶</span>' : '<span class="lk">🔒</span>';
      if (l.ie || l.ch || l.kn || l.toon) return '<button class="les' + (st ? " done" : "") + '" data-j="' + j + '"' + dl + '><span class="ic" style="background:' + I.c + '22">' + l.ic + '</span><span class="tx"><b>' + tr(l.t) + '</b><small>' + tr(l.s) + '</small></span>' + mark + '</button>';
      if (l.g){ var lv = mLevel(l.id); mark = pr ? '<span class="lk">👑</span>' : '<span class="play">▶</span>';
        return '<button class="les' + (st ? " done" : "") + '" data-j="' + j + '"' + dl + '><span class="ic" style="background:' + I.c + '22">' + l.ic + '</span><span class="tx"><b>' + tr(l.t) + '</b><small>' + tr(l.s) + '</small><small class="lv">' + (l.flat ? "" : T("lvl") + ' ' + lv + ' / 5 ') + (st ? "⭐".repeat(st.stars) : "") + '</small></span>' + mark + '</button>'; }
      return '<button class="les' + (st ? " done" : open ? " cur" : "") + '" data-j="' + j + '"' + dl + '><span class="ic" style="background:' + I.c + '22">' + l.w[0][0] + '</span><span class="tx"><b>' + tr(l.t) + '</b><small>' + T("lesson") + ' ' + (j + 1) + '</small><small class="mini">' + (l.letters && cur !== "eng" ? '<bdi>' + l.letters.join(" ") + '</bdi>' : l.w.slice(1).map(function(w){ return w[0]; }).join(" ")) + '</small></span>' + mark + '</button>';
    }).join(""));
  wire();
  app.querySelectorAll("[data-j]").forEach(function(b){ b.onclick = function(){
    var j = +b.dataset.j;
    if (premium()){ if (H) H.paywall(); return; }
    if (!lessonOpen(I, j) && !S.done[I.L[j].id]){ Live.sfx("no"); toast(T("locked")); return; }
    Live.sfx("pop"); start(I.L[j].id);
  }; });
}
/* ---------- реакция героев ---------- */
var combo = 0;
function count(ok){ if (window.Rep) Rep.count(ok);  S.stat = S.stat || {ok:0, err:0}; if (ok){ S.stat.ok++; } else { S.stat.err++; combo = 0; } S.best = Math.max(S.best || 0, combo); }
function buddy(){ return '<div class="buddy">' + Live.pup("fx") + '<p class="hint"></p></div>'; }
function cheer(first){
  if (first) combo++; else combo = 0; S.best = Math.max(S.best || 0, combo);
  Live.sfx("ok");
  var P = N("praise"), hv = H && H.live && H.live(LANG(), "Молодец!"); if (hv) P = ["Отлично!", "Молодец!", "Правильно!", "Ура, получилось!"]; var m = combo >= 3 ? N("combo").replace("{n}", combo) + " 🔥" : P[Math.floor(Math.random() * P.length)];
  if (little()) H.praise(LANG(), hv && combo >= 3 ? P[combo % 4] : H.pick(LANG(), P));
  var h = app.querySelector(".hint"); if (h){ h.innerHTML = '<img src="' + Live.hpic(combo >= 5 ? "h_excited" : combo >= 3 ? "h_wow" : "h_laugh") + '" alt="">' + m; h.className = "hint on yes"; }
  Live.act(app.querySelector(".buddy .pup"), combo >= 5 ? "spin" : "hop");
}
/* ошибка не провал: Fox наклоняет голову и помогает. msg: чем помочь, иначе общая фраза */
function oops(quiet, msg){
  if (!quiet){ Live.sfx("no"); Live.act(app.querySelector(".buddy .pup"), "nod"); if (little()){ var L = !msg || !/[<=]/.test(msg) ? [[LANG(), msg || T("tryAgain")]] : []; if (H.live && H.live(LANG(), HO[0])){ var o = HO[hoi++ % 3]; L.unshift([LANG(), o]); if (!msg){ msg = o; L.pop(); } } if (L.length) H.say(L); } }
  var h = app.querySelector(".hint"); if (h){ h.innerHTML = '<img src="' + Live.hpic("h_think") + '" alt=""><span>' + (msg || T("tryAgain")) + '</span>'; h.className = "hint on"; }
}
/* ---------- повторение слов через несколько дней ----------
   n: в сколько разных дней ребёнок вспомнил слово, nx: день, когда спросить снова.
   1 учит, 2 практикует, 3 и больше знает. */
var STEP = [1, 3, 7, 21, 60];
function dayN(){ return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); }
function wordRes(k, ok){
  var s = S.words[k] = S.words[k] || {ok:0, err:0}, d = dayN();
  if (ok) s.ok++; else s.err++;
  if (!ok){ s.n = Math.max(1, (s.n || 1) - 1); s.nx = d + 1; }
  else if (!s.n || d >= s.nx){ s.n = (s.n || 0) + 1; s.nx = d + STEP[Math.min(s.n, STEP.length) - 1]; }
}
/* слова из прежних версий спросим в ближайшие три дня, не все сразу */
Object.keys(S.words).forEach(function(k, i){ var s = S.words[k]; if (!s.n){ s.n = 1; s.nx = dayN() + i % 3; } });
function due(){ var d = dayN(); return Object.keys(S.words).filter(function(k){ return S.words[k].nx <= d; }).sort(function(a, b){ return S.words[a].nx - S.words[b].nx; }); }
/* повторяем слова того языка, который сейчас открыт */
/* у ß нет заглавной буквы: toUpperCase делает из неё SS */
function up(c){ return c === "ß" ? c : c.toUpperCase(); }
function revLg(){ return LG.of(cur) || "en"; }
function toRepeat(){ var m = {}, A = allWords(); S.review.concat(due()).forEach(function(k){ if (A[k]) m[k] = 1; }); return Object.keys(m); }
var AW = {};
function allWords(){ var g = revLg(), m = AW[g]; if (!m){ m = AW[g] = {}; courseL(g).forEach(function(I){ I.L.forEach(function(l){ if (l.k !== "s") l.w.forEach(function(w){ var k = wkey(g, w[1]); m[k] = m[k] || w; }); }); }); } return m; }
function courseL(g){ return g === "en" ? window.ISL : LG.list[g]; }
function toast(m, img){ var o = document.querySelector(".toast"); if (o) o.remove(); var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.innerHTML = '<img src="' + Live.hpic(img || "h_think") + '" alt="">' + esc(m); document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2800); }

/* ---------- Э8 Начало урока: знакомство с 5 словами ---------- */
function intro(id){
  var X = lessonById(id), l = X.l, n = 0, speak = l.k === "s"; VL = X.lg; if (window.Vox && VL) Vox.load(VL); Live.sky(X.I.id);
  function voice(){ var w = l.w[n], a = l.letters && l.letters[n]; return (a && a !== "ß" ? a.toUpperCase() + ". " : "") + w[1]; }
  /* слово, а за ним настоящий голос животного */
  function sound(){ var a = window.Vox && Vox.of((l.w[n][9] || l.w[n][1]).replace(/^an? /, "")); return [[VL, voice()]].concat(a ? [["snd", a]] : []); }
  function card(w){
    var pron = LANG() === "en" || I18.isX(LANG()) ? "" : LANG() === "uz" ? w[6] : w[5], a = l.letters && l.letters[n];
    return '<div class="wcard">' + (a ? '<span class="ltr" style="background:' + X.I.c + '">' + (VL === "ar" || a === "ß" ? a : a.toUpperCase() + a) + '</span>' : "") + '<span class="em"><span class="' + Live.move(w[0]) + '">' + w[0] + '</span></span><b class="' + (speak || w[1].length > 11 ? "ph" : "") + '"><bdi>' + esc(w[1]) + '</bdi> <span class="spk">🔊</span></b>' + (wTr(w) ? '<span class="tr">' + esc(wTr(w)) + '</span>' : "") + (pron ? '<span class="pr">[' + esc(pron) + ']</span>' : "") + '</div>';
  }
  function draw(){
    var w = l.w[n];
    screen("intro", top(tr(X.I.t), "isl:" + X.i) + '<div class="fox-talk">' + Live.pup("fr") + '<div class="bubble">' + T("learn") + '<br><small>' + T("topic") + ': ' + esc(tr(l.t)) + '</small></div></div>' +
      card(w) + '<div class="dots">' + l.w.map(function(_, i){ return '<i class="' + (i === n ? "on" : i < n ? "was" : "") + '"></i>'; }).join("") + '</div>' +
      '<button class="cta" id="nx">' + (n < l.w.length - 1 ? T("next") + " →" : T("startL")) + '</button>' + (n ? '<button class="link" id="pv">←</button>' : ""), n > 0);
    app.querySelector("[data-back]").onclick = function(){ islScr(X.i); };
    app.querySelector(".wcard").onclick = function(){ say(sound()); Live.act(this.querySelector(".em"), "hop"); Live.burstAt(this.querySelector(".em"), [w[0], "✨"], 8, 110); };
    document.getElementById("nx").onclick = function(){ if (n < l.w.length - 1){ Live.sfx("pop"); n++; draw(); } else { Live.sfx("open"); play(id); } };
    var pv = document.getElementById("pv"); if (pv) pv.onclick = function(){ Live.sfx("tap"); n--; draw(); };
    pokes(); later(function(){ if (n) say(sound()); else prompt(T("learn"), voice(), sound()[1]); }, 300);
  }
  draw();
}

/* ---------- Мини-игры ---------- */
function sentence(w, L){
  var en = w[1], k = L.k, id = L.id;
  if (w[7]) return w[7];
  if (/^g[12]$/.test(id)) return "I can " + en + ".";
  if (w[4] === "p") return "These are " + en + ".";
  if (/^g[56]$/.test(id)) return "I like " + (/^(sun|wind|rain|rainbow|cloud)$/.test(en) ? "the " : "") + en + ".";
  return "It is " + (/^[aeiou]/i.test(en) ? "an " : "a ") + en + ".";
}
function play(id){
  var X = typeof id === "object" ? id : lessonById(id), l = X.l, words = l.w, kind = l.k, young = S.age === "5-6";
  var rounds = [], lg = VL = X.lg || "en", bare = function(w){ return w[8] || w[1]; };
  shuffle(words).forEach(function(w){ rounds.push({g:"pick", w:w}); });
  if (kind !== "s") shuffle(words).forEach(function(w){ rounds.push({g:((lg === "en" ? /^[a-z]+$/i.test(w[1]) : /^[a-zß-ÿœ\u0620-\u064A]{2,11}$/i.test(bare(w))) && w[4] !== "s") ? "build" : "pick", w:w}); });
  rounds.push({g:"match"});
  if (kind === "g") shuffle(words).forEach(function(w){ rounds.push({g:"sent", w:w}); });
  else shuffle(words).forEach(function(w){ rounds.push({g:"listen", w:w}); });
  var r = 0, firstOk = 0, miss = 0, helped = 0, score = 0, review = {}, clean = {}, busy = false, lastG = "";
  function others(w, n){ var pool = words.filter(function(x){ return x !== w; }); return shuffle(pool).slice(0, n); }
  function head(title){
    return '<div class="gbar"><button class="x" id="ex">✕</button><button class="snd" id="snd">' + (S.snd ? "🔊" : "🔇") + '</button>' +
      '<span class="gprog"><i style="width:' + Math.round(r / rounds.length * 100) + '%"></i></span><small>' + (r + 1) + '/' + rounds.length + '</small></div><h3>' + title + '</h3>';
  }
  function common(){
    document.getElementById("ex").onclick = function(){
      var d = document.createElement("div"); d.className = "modal"; d.innerHTML = '<div class="mbox"><img src="' + Live.hpic("h_sad") + '" alt=""><p>' + T("exitQ") + '</p><button class="cta" id="stay">' + T("no") + '</button><button class="link" id="lv">' + T("yes") + '</button></div>';
      document.body.appendChild(d); d.querySelector("#stay").onclick = function(){ d.remove(); }; d.querySelector("#lv").onclick = function(){ d.remove(); if (X.rev) W.daily(); else islScr(X.i); };
    };
    document.getElementById("snd").onclick = function(){ S.snd = !S.snd; save(); this.textContent = S.snd ? "🔊" : "🔇"; };
  }
  var tried = false;
  /* запись в журнал ошибок: g что ответил ребёнок */
  function quest(w){ var R = rounds[r], t = R.g === "sent" ? sentence(w, l) : w[1]; return w[0] + " " + t; }
  function wrong(el, w, g){
    tried = true; miss++; count(false); if (w) Errs.add(l.id, quest(w), g !== undefined ? g : el && el.dataset.k, rounds[r].g === "sent" ? sentence(w, l) : w[1]); if (w) review[wkey(lg, w[1])] = 1; oops(false, msg());
    if (el && w && el.classList.contains("pic")){
      /* неверная картинка уходит; потом перевод; в третий раз Fox показывает ответ */
      el.disabled = true; el.classList.add("off"); later(function(){ say(w[1]); }, S.snd ? 3000 : 350);
      if (miss > 2) app.querySelectorAll(".t.pic").forEach(function(b){ if (b.dataset.k === w[1]) b.classList.add("tip"); });
    }
    if (el){ el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake", "bad"); setTimeout(function(){ el.classList.remove("bad"); }, 600); }
  }
  /* чем Fox помогает после первой, второй и третьей ошибки */
  function msg(){
    var R = rounds[r], w = R.w; if (!w) return miss > 1 ? N("hR") : "";
    if (R.g === "build" && young) return miss > 1 ? N("hR") : "";
    if (R.g === "build" || R.g === "sent") return N("hS");
    return miss > 2 ? N("hR") : miss > 1 && wTr(w) ? esc(w[1]) + " = " + esc(wTr(w)) : "";
  }
  function given(n){ return !miss ? 0 : miss > 2 ? n - 1 : Math.min(n - 1, Math.ceil(n * miss / 3)); }
  function mark(){ if (!tried){ firstOk++; score++; } else { helped++; score += miss < 2 ? .6 : miss < 3 ? .4 : 0; } }
  function right(el, w, text){
    busy = true; if (el){ el.classList.add("good"); Live.burstAt(el, ["⭐","✨","💛"], 10, 80); } cheer(!tried);
    if (text) later(function(){ say(text); }, 260);
    var ms = little() ? 1500 : 1000;
    count(true); if (lg === "en") W.track("okE"); mark(); if (w && tried) Errs.ok(l.id, quest(w));
    var k = w && w[1]; if (k) wordRes(wkey(lg, k), !tried);
    app.querySelectorAll("button.t").forEach(function(b){ b.disabled = true; });
    later(next, text && ms > 1000 ? 2600 : ms);
  }
  function next(){ r++; tried = false; miss = 0; busy = false; if (r >= rounds.length) finish(); else draw(); }
  function tiles(opts){
    return '<div class="grid4">' + opts.map(function(o){ return '<button class="t pic" data-k="' + esc(o[1]) + '"><span class="' + Live.move(o[0]) + '">' + o[0] + '</span></button>'; }).join("") + '</div>' + buddy();
  }
  function bindTiles(w, sayText){
    app.querySelectorAll("button.t.pic").forEach(function(b){ b.onclick = function(){ if (busy || b.classList.contains("off")) return; if (b.dataset.k === w[1]) right(b, w, sayText); else wrong(b, w); }; });
  }
  function draw(){
    var R = rounds[r], w = R.w, ttl = lastG === R.g ? "" : T(R.g); lastG = R.g; Live.sky(X.I.id);
    if (R.g === "pick"){
      var opts = shuffle([w].concat(others(w, 3)));
      screen("game", head(T("pick")) + '<button class="chip" data-say="' + esc(w[1]) + '">🔊 ' + esc(w[1]) + '</button>' + tiles(opts));
      common(); wire(); bindTiles(w, null); later(function(){ prompt(ttl, w[1]); }, 250);
    } else if (R.g === "listen"){
      var o2 = shuffle([w].concat(others(w, 3)));
      screen("game", head(T("listen")) + '<button class="chip big" data-say="' + esc(w[1]) + '">🔊</button>' + tiles(o2));
      common(); wire(); bindTiles(w, w[1]); later(function(){ prompt(ttl, w[1]); }, 250);
    } else if (R.g === "build"){
      var word = bare(w).toLowerCase(), letters = word.split(""), hole = young ? Math.floor(Math.random() * letters.length) : -1;
      var pool = young ? shuffle([letters[hole]].concat(shuffle((lg === "en" ? "abcdefghijklmnopqrstuvwxyz" : LG[lg].abc).split("").filter(function(c){ return word.indexOf(c) < 0; })).slice(0, 2))) : shuffle(letters);
      var filled = letters.map(function(c, i){ return young && i !== hole ? c : null; }), used = [], lock = 0;
      /* после ошибки начало слова уже стоит на месте */
      function restart(){
        filled = letters.map(function(c, i){ return young && i !== hole ? c : null; }); used = []; slotFrom = {};
        if (young) pool = pool.filter(function(c){ return c === word[hole] || miss < 2 && c !== lastC; });
        else { lock = given(letters.length); for (var i = 0; i < lock; i++) for (var p = 0; p < pool.length; p++) if (pool[p] === letters[i] && used.indexOf(p) < 0){ filled[i] = pool[p]; used.push(p); break; } }
      }
      var lastC = "", first = true, drawB = function(){
        screen("game", head(T("build")) + '<div class="bigpic" data-say="' + esc(w[1]) + '"><span class="' + Live.move(w[0]) + '">' + w[0] + '</span></div>' +
          '<div class="slots">' + filled.map(function(c, i){ return '<button class="slot' + (young && i !== hole || i < lock ? " fixed" : "") + (c ? " full" : "") + '" data-s="' + i + '">' + (c ? up(c) : "") + '</button>'; }).join("") + '</div>' +
          '<div class="letters">' + pool.map(function(c, i){ return '<button class="t lt' + (used.indexOf(i) >= 0 ? " used" : "") + '" data-p="' + i + '">' + up(c) + '</button>'; }).join("") + '</div>' + buddy(), !first); first = false;
        common(); wire();
        app.querySelectorAll(".lt").forEach(function(b){ b.onclick = function(){
          var p = +b.dataset.p; if (busy || used.indexOf(p) >= 0) return; Live.sfx("pop");
          var s = filled.indexOf(null); if (s < 0) return;
          filled[s] = lastC = pool[p]; used.push(p); (slotFrom[s] = p);
          if (filled.indexOf(null) < 0){
            if (filled.join("") === word){ drawB(); var sl = app.querySelector(".slots"); sl.classList.add("good"); right(null, w, w[1]); }
            else { drawB(); busy = true; wrong(app.querySelector(".slots"), w, filled.join("")); later(function(){ busy = false; restart(); drawB(); oops(true, msg()); }, 700); }
          } else drawB();
        }; });
        app.querySelectorAll(".slot.full:not(.fixed)").forEach(function(b){ b.onclick = function(){ if (busy) return; Live.sfx("tap"); var s = +b.dataset.s; var p = slotFrom[s]; filled[s] = null; used = used.filter(function(x){ return x !== p; }); delete slotFrom[s]; drawB(); }; });
      };
      var slotFrom = {};
      drawB(); later(function(){ prompt(ttl, w[1]); }, 250);
    } else if (R.g === "sent"){
      var sen = sentence(w, l), parts = sen.replace(/^[¿¡]/, "").replace(/\s*[.?!؟]$/, "").split(" "), sp = shuffle(parts.map(function(p, i){ return [p, i]; })), got = [], keep = 0;
      if (sp.map(function(x){ return x[1]; }).join() === parts.map(function(_, i){ return i; }).join() && parts.length > 1) sp.reverse();
      var first = true, drawS = function(){
        screen("game", head(T("sent")) + '<div class="bigpic sm" data-say="' + esc(sen) + '"><span class="' + Live.move(w[0]) + '">' + w[0] + '</span></div>' +
          '<div class="sline">' + (got.length ? got.map(function(g){ return '<button class="wtile in" data-g="' + g + '">' + esc(sp[g][0]) + '</button>'; }).join("") : '<span class="ph">…</span>') + '</div>' +
          '<div class="letters">' + sp.map(function(x, i){ return '<button class="t wtile' + (got.indexOf(i) >= 0 ? " used" : "") + '" data-i="' + i + '">' + esc(x[0]) + '</button>'; }).join("") + '</div>' + buddy(), !first); first = false;
        common(); wire();
        app.querySelectorAll(".letters .wtile").forEach(function(b){ b.onclick = function(){ var i = +b.dataset.i; if (busy || got.indexOf(i) >= 0) return; Live.sfx("pop"); got.push(i);
          if (got.length === sp.length){ var s2 = got.map(function(g){ return sp[g][0]; }).join(" "); drawS();
            if (s2 === parts.join(" ")){ app.querySelector(".sline").classList.add("good"); right(null, w, sen); }
            else { busy = true; wrong(app.querySelector(".sline"), w, s2); later(function(){ busy = false; got = []; keep = given(parts.length); for (var i = 0; i < keep; i++) for (var q = 0; q < sp.length; q++) if (sp[q][0] === parts[i] && got.indexOf(q) < 0){ got.push(q); break; } drawS(); oops(true, msg()); }, 700); }
          } else drawS(); }; });
        app.querySelectorAll(".sline .wtile").forEach(function(b){ b.onclick = function(){ if (busy) return; var g = +b.dataset.g; if (got.indexOf(g) < keep) return; Live.sfx("tap"); got = got.filter(function(x){ return x !== g; }); drawS(); }; });
      };
      drawS(); later(function(){ prompt(ttl, lg === "en" ? "" : sen); }, 250); /* в других языках порядок слов бывает разным, поэтому фразу сначала слышно */
    } else if (R.g === "match"){
      var ws = words.slice(0, 5), L1 = shuffle(ws), R1 = shuffle(ws), sel = null, gone = {}, bad = false;
      screen("game", head(T("match")) + '<div class="match"><div>' + L1.map(function(x){ return '<button class="t mw" data-k="' + esc(x[1]) + '">' + esc(x[1]) + '</button>'; }).join("") + '</div><div>' +
        R1.map(function(x){ return '<button class="t mp" data-k="' + esc(x[1]) + '">' + x[0] + '</button>'; }).join("") + '</div></div>' + buddy());
      common(); later(function(){ prompt(ttl, ""); }, 250);
      app.querySelectorAll(".mw").forEach(function(b){ b.onclick = function(){ if (gone[b.dataset.k]) return; app.querySelectorAll(".mw").forEach(function(x){ x.classList.remove("sel"); }); b.classList.add("sel"); sel = b; say(b.dataset.k); Live.act(b, "hop"); }; });
      app.querySelectorAll(".mp").forEach(function(b){ b.onclick = function(){
        if (gone[b.dataset.k]) return; if (!sel){ Live.sfx("tap"); Live.act(b, "hop"); return; }
        if (sel.dataset.k === b.dataset.k){ Errs.ok(l.id, sel.dataset.k); Live.sfx("pop"); Live.burstAt(b, ["⭐","✨"], 7, 60); gone[b.dataset.k] = 1; sel.classList.add("gone"); b.classList.add("gone"); b.classList.remove("tip"); sel.classList.remove("sel"); sel = null;
          if (Object.keys(gone).length === ws.length){ cheer(!tried); count(true); mark(); later(next, little() ? 1500 : 800); } }
        else { Errs.add(l.id, sel.dataset.k, b.textContent, (ws.filter(function(x){ return x[1] === sel.dataset.k; })[0] || [""])[0]); wrong(b, null); if (miss > 1){ var k9 = sel.dataset.k; app.querySelectorAll(".mp").forEach(function(x){ x.classList.toggle("tip", x.dataset.k === k9); }); } }
      }; });
    }
  }
  function finish(){ words.forEach(function(w){ var k = wkey(lg, w[1]); if (!review[k]) clean[k] = 1; }); reward(X, firstOk, rounds.length, review, "", clean, score, helped); }
  draw();
}

/* ---------- Э8б Награда (общая для English и математики) ---------- */
/* score: первый ответ 1, со второй попытки 0,6, с третьей 0,4. Разобраться тоже важно, поэтому звёзды по score */
function reward(X, firstOk, total, review, note, clean, score, helped){
  var l = X.l, pct = Math.round(firstOk / total * 100), sc = score === undefined ? pct : Math.round(score / total * 100), stars = sc >= 85 ? 3 : sc >= 60 ? 2 : 1;
  var prev = X.rev ? null : S.done[l.id], gainS = X.rev ? 5 * stars : Math.max(0, stars - (prev ? prev.stars : 0)) * 10, gainC = prev || X.rev ? 5 : 10;
  if (X.math && prev && sc >= 70) gainS = stars * 5;
  var wasIslandDone = X.rev || X.story || islandDone(X.I);
  if (!X.rev) S.done[l.id] = {stars: Math.max(stars, prev ? prev.stars : 0), pct: Math.max(pct, prev ? prev.pct : 0), at: Date.now()};
  S.stars += gainS; S.coins += gainC;
  var newIsland = !wasIslandDone && islandDone(X.I);
  if (newIsland) S.coins += 50;
  /* слово уходит из повторения, когда его угадали с первого раза */
  S.review = S.review.filter(function(k){ return !(clean && clean[k]); });
  Object.keys(review || {}).forEach(function(k){ if (S.review.indexOf(k) < 0) S.review.push(k); });
  W.track("lesson"); if (stars === 3) W.track("perf"); if (X.rev) W.track("rev"); if (!prev && !X.rev) W.track("fresh");
  save();
  screen("reward", '<div class="stars3">' + [1,2,3].map(function(i){ return '<span class="' + (i <= stars ? "on" : "") + '" style="animation-delay:' + (i * .35) + 's">★</span>'; }).join("") + '</div>' +
    '<h1 class="ribbon">' + (stars === 3 ? T("great") : stars === 2 ? T("good") : T("ok")) + '</h1>' +
    '<div class="duo win"><img class="em big" src="' + Live.hpic(stars === 3 ? "h_excited" : stars === 2 ? "h_joy" : "h_wink") + '" alt="">' + Live.pup("fw") + '</div>' +
    '<div class="card c"><p>' + T("got") + '</p><p class="big">⭐ +<span data-up="' + gainS + '">0</span> &nbsp; 🪙 +<span data-up="' + (gainC + (newIsland ? 50 : 0)) + '">0</span></p>' + (X.noAcc ? "" : '<p class="acc">' + N("firstTry").replace("{a}", firstOk).replace("{b}", total) + (helped ? '<br>🦊 ' + N("helped").replace("{w}", helped) : "") + '</p>') + (note ? '<p class="new">' + note + '</p>' : "") + (newIsland && !X.math && X.i + 1 < LIST().length ? '<p class="new">🏝️ ' + T("newIsl") + '</p>' : "") + '</div>' +
    '<button class="cta" id="ok">' + T("cont") + '</button>' + (stars < 3 ? '<button class="link" id="ag">↻ ' + N("again") + '</button>' : ""));
  Live.sky(X.I.id); pokes();
  for (var i = 1; i <= stars; i++) (function(k){ later(function(){ Live.sfx("star", k - 1); Live.burstAt(app.querySelectorAll(".stars3 span")[k - 1], ["✨","⭐"], 8, 70); }, k * 350 + 100); })(i);
  later(function(){ if (stars > 1){ Live.sfx("win"); Live.confetti(); } if (little()) H.praise(LANG(), stars === 3 ? T("great") : stars === 2 ? T("good") : H.live && H.live(LANG(), "У тебя всё получается!") ? "У тебя всё получается!" : T("ok"), stars > 1); }, stars * 350 + 350);
  later(function(){ Live.sfx("coin"); app.querySelectorAll("[data-up]").forEach(function(e){ var to = +e.dataset.up, k = 0; if (!to) return; var iv = setInterval(function(){ k++; e.textContent = Math.round(to * k / 14); if (k >= 14 || !e.isConnected) clearInterval(iv); }, 45); }); }, 900);
  if (LANG() !== "en" || !little()) later(function(){ var g = X.lg || "en"; if (S.snd && H) H.say([[g, (g === "en" ? ["Excellent!","Well done!","Good job!"] : LG[g].yes)[3 - stars]]]); }, 1700);
  later(W.check, 2600);
  document.getElementById("ok").onclick = function(){ if (X.rev) W.daily(); else if (X.back) X.back(); else if (X.story) map(); else if (newIsland && !X.math){ Live.sfx("open"); map(); } else islScr(X.i); };
  var ag = document.getElementById("ag"); if (ag) ag.onclick = function(){ combo = 0; if (X.rev) play(X); else if (X.again) X.again(); else if (X.story) Story.play(); else if (l.toon) Toon.play(l.id); else if (X.ie) IE.play(l.id); else if (X.ch) (l.k === "game" ? CP.start : CP.play)(l.id); else if (X.kn) KP.play(l.id); else if (X.math) mplay(l.id); else play(l.id); };
}
function start(id){ combo = 0; VL = "en"; if (/^k-/.test(id)){ Kid.play(id); return; } var X = lessonById(id); if (premium()){ H.paywall(); map(); return; } save(); if (X.l.toon) Toon.play(id); else if (X.ie) IE.intro(id); else if (X.ch) CP.start(id); else if (X.kn) KP.start(id); else if (X.math) mintro(id); else intro(id); }

/* ---------- Математика: уровень темы ---------- */
var LVN = {ru:["Разминка","Лёгкий","Средний","Сложный","Мастер"], uz:["Mashq","Oson","O‘rtacha","Qiyin","Usta"], en:["Warm-up","Easy","Medium","Hard","Master"]};
var MT = {
 ru:{olS:"Выбери предмет", olN:{ola:"Алгебра", olg:"Геометрия", oly:"Математика", ole:"English", olr:"Русский", olu:"Ona tili"}, olyL:"Вопросы и разбор всегда на языке предмета, даже если меню на другом языке. Сначала ответь сам, потом читай разбор.", tmT:"Время", tm:["Без таймера","С таймером","Быстро"], tmS:"{s} на задачу", over:"Время вышло!", total:"Время: {t}", rec:"Новый рекорд!", best:"рекорд {t}", watch:"Смотреть", rew:"Ещё раз", flash:"Приготовься: числа будут мелькать. Сложи их в уме.", aba:"Двигай косточки", qs:"{n} вопросов в банке", choose:"Выбери ответ", pickS:"Что учим сегодня?", mock:"Mock-экзамен", mockS:"Четыре части, время как на настоящем", S:{kid:["Малыши","Первые звуки и слова"], chess:["Шахматы","Уроки, задачи и игра"], eng:["English","Слова, фразы, предложения"], math:["Математика 1–4","Счёт, задачи, фигуры"], alg:["Алгебра","5–11 класс"], geo:["Геометрия","5–11 класс"], gram:["Английская грамматика","Правила и тысячи заданий"], rus:["Русский язык","Правила и задания, 1–8 класс"], ozb:["Узбекский язык","Правила и задания, 1–8 класс"], read:["Чтение","Рассказы с вопросами"], sci:["Наука","Космос, тело, природа, опыты"], earth:["География","Страны, флаги, карта мира"], hist:["История","11 стран в картинках"], ment:["Ментальная арифметика","Абакус и счёт в уме"], logic:["Логика","Загадки и закономерности"], oly:["Олимпиада","Математика, English, русский, ona tili"], ielts:["IELTS","Цели 5, 6, 7, 7,5+ и Mock"], "l-ar":["Арабский","Буквы, слова, предложения"], "l-fr":["Французский","Буквы, слова, предложения"], "l-es":["Испанский","Буквы, слова, предложения"], "l-pt":["Португальский","Буквы, слова, предложения"], "l-de":["Немецкий","Буквы, слова, предложения"]}, langs:"Другие языки", noVo:"На этом устройстве нет голоса для этого языка, уроки пройдут без звука. Голос можно скачать в настройках телефона.", mIntro:"Решим вместе задачи!", after:"Сначала пройди: {i}", fogT:"Облака разойдутся, когда ты пройдёшь предыдущий остров. Платить не нужно.", olyT:"Как заниматься", olyP:"Думай над задачей не спеша, минут 10. Не получилось? Открой разбор, а завтра реши похожую сам. Числа каждый раз новые.", sol:"Разбор", show:"Показать разбор", nextQ:"Дальше", lvlUp:"Новый уровень темы: {l} из 5!", check:"Проверить", yes:"Да", no:"Нет", answer:"Ответ", hint:"Подсказка Фокса", fill:"Впиши пропущенные числа"},
 uz:{olS:"Fanni tanla", olN:{ola:"Algebra", olg:"Geometriya", oly:"Matematika", ole:"English", olr:"Rus tili", olu:"Ona tili"}, olyL:"Savollar va yechimlar doim fan tilida, menyu boshqa tilda bo‘lsa ham. Avval o‘zing javob ber, keyin izohni o‘qi.", tmT:"Vaqt", tm:["Taymersiz","Taymer bilan","Tez"], tmS:"har masalaga {s}", over:"Vaqt tugadi!", total:"Vaqt: {t}", rec:"Yangi rekord!", best:"rekord {t}", watch:"Ko‘rish", rew:"Yana bir marta", flash:"Tayyorlan: sonlar chaqnaydi. Ularni ichingda qo‘sh.", aba:"Toshchalarni sur", qs:"bankda {n} ta savol", choose:"Javobni tanla", pickS:"Bugun nimani o‘rganamiz?", mock:"Mock imtihon", mockS:"To‘rt qism, vaqti haqiqiysidek", S:{kid:["Kichkintoylar","Birinchi tovush va so‘zlar"], chess:["Shaxmat","Darslar, masalalar va o‘yin"], eng:["English","So‘zlar, iboralar, gaplar"], math:["Matematika 1–4","Sanash, masalalar, shakllar"], alg:["Algebra","5–11-sinf"], geo:["Geometriya","5–11-sinf"], gram:["Ingliz tili grammatikasi","Qoidalar va minglab topshiriqlar"], rus:["Rus tili","Qoida va topshiriqlar, 1–8-sinf"], ozb:["Ona tili","Qoida va topshiriqlar, 1–8-sinf"], read:["O‘qish","Savolli hikoyalar"], sci:["Fan","Koinot, tana, tabiat, tajribalar"], earth:["Geografiya","Davlatlar, bayroqlar, dunyo xaritasi"], hist:["Tarix","Rasmlarda 11 mamlakat"], ment:["Mental arifmetika","Abakus va ichda hisoblash"], logic:["Mantiq","Topishmoq va qonuniyatlar"], oly:["Olimpiada","Matematika, English, rus tili, ona tili"], ielts:["IELTS","5, 6, 7, 7,5+ va Mock"], "l-ar":["Arab tili","Harflar, so‘zlar, gaplar"], "l-fr":["Fransuz tili","Harflar, so‘zlar, gaplar"], "l-es":["Ispan tili","Harflar, so‘zlar, gaplar"], "l-pt":["Portugal tili","Harflar, so‘zlar, gaplar"], "l-de":["Nemis tili","Harflar, so‘zlar, gaplar"]}, langs:"Boshqa tillar", noVo:"Bu qurilmada shu til uchun ovoz yo‘q, darslar ovozsiz o‘tadi. Ovozni telefon sozlamalaridan yuklab olish mumkin.", mIntro:"Keling, masalalarni birga yechamiz!", after:"Avval o‘t: {i}", fogT:"Oldingi orolni o‘tsang, bulutlar tarqaladi. To‘lash shart emas.", olyT:"Qanday shug‘ullanish kerak", olyP:"Masala ustida shoshmasdan, 10 daqiqacha o‘yla. Chiqmadimi? Yechimni och, ertaga esa o‘xshashini o‘zing yech. Sonlar har safar yangi.", sol:"Yechim", show:"Yechimni ko‘rsatish", nextQ:"Davom etish", lvlUp:"Mavzuning yangi darajasi: {l} / 5!", check:"Tekshirish", yes:"Ha", no:"Yo‘q", answer:"Javob", hint:"Fox maslahati", fill:"Tushib qolgan sonlarni yoz"},
 en:{olS:"Choose a subject", olN:{ola:"Algebra", olg:"Geometry", oly:"Maths", ole:"English", olr:"Russian", olu:"Uzbek"}, olyL:"Questions and explanations stay in the language of the subject, whatever the menu language. Answer first, then read the explanation.", tmT:"Time", tm:["No timer","Timer","Fast"], tmS:"{s} per problem", over:"Time is up!", total:"Time: {t}", rec:"New record!", best:"record {t}", watch:"Watch", rew:"Once more", flash:"Get ready: numbers will flash. Add them in your head.", aba:"Move the beads", qs:"{n} questions in the bank", choose:"Choose the answer", pickS:"What shall we learn today?", mock:"Mock exam", mockS:"Four parts, timed like the real one", S:{kid:["Little ones","First sounds and words"], chess:["Chess","Lessons, puzzles and games"], eng:["English","Words, phrases, sentences"], math:["Maths 1–4","Counting, problems, shapes"], alg:["Algebra","Grades 5–11"], geo:["Geometry","Grades 5–11"], gram:["English grammar","Rules and thousands of tasks"], rus:["Russian","Rules and tasks, grades 1–8"], ozb:["Uzbek","Rules and tasks, grades 1–8"], read:["Reading","Stories with questions"], sci:["Science","Space, the body, nature, experiments"], earth:["Geography","Countries, flags, the world map"], hist:["History","11 countries in pictures"], ment:["Mental arithmetic","Abacus and mental sums"], logic:["Logic","Puzzles and patterns"], oly:["Olympiad","Maths, English, Russian, Uzbek"], ielts:["IELTS","Goals 5, 6, 7, 7.5+ and a mock"], "l-ar":["Arabic","Letters, words, sentences"], "l-fr":["French","Letters, words, sentences"], "l-es":["Spanish","Letters, words, sentences"], "l-pt":["Portuguese","Letters, words, sentences"], "l-de":["German","Letters, words, sentences"]}, langs:"Other languages", noVo:"This device has no voice for this language, so lessons will be silent. You can download a voice in the phone settings.", mIntro:"Let’s solve problems together!", after:"First finish: {i}", fogT:"The clouds clear when you finish the island before. No payment needed.", olyT:"How to practise", olyP:"Take your time with a problem, about 10 minutes. Stuck? Open the solution, and tomorrow solve a similar one yourself. The numbers are new every time.", sol:"Solution", show:"Show the solution", nextQ:"Next", lvlUp:"New topic level: {l} of 5!", check:"Check", yes:"Yes", no:"No", answer:"Answer", hint:"Fox’s hint", fill:"Fill in the missing numbers"}
};
function M(k){ return I18.tb(MT, k); }
function mLevel(id){ S.mlv = S.mlv || {}; return S.mlv[id] || (id.slice(0, 2) !== "m-" ? 1 : S.cls < 5 ? Math.max(1, S.cls) : {"5-6":1, "7-8":2, "9-10":3, "11-12":4, "13-14":4, "15+":4}[S.age] || 1); }
/* подбор задач внутри урока, [ru, uz, en, tg, kk, ar, fr, es, pt] */
var AD = {
 dn:["Попробуем такую же, но полегче. Подсказка уже здесь!","Shunga o‘xshash, lekin osonroq masala. Maslahat shu yerda!","Let’s try one like it, but easier. The hint is right here!","Ҳамин хел, вале осонтарашро месанҷем. Маслиҳат ҳамин ҷост!","Осыған ұқсас, бірақ жеңілірегін көрейік. Кеңес осында!","لنجرّب مسألة مشابهة لكن أسهل. التلميح هنا!","Essayons un exercice semblable, mais plus facile. L’indice est ici !","Probemos uno parecido, pero más fácil. ¡La pista está aquí!","Vamos tentar um parecido, mas mais fácil. A dica está aqui!"],
 up:["Легко справляешься! Держи задачу поинтереснее.","Oson uddalayapsan! Mana qiziqroq masala.","You make it look easy! Here is a trickier one.","Ба осонӣ уҳда мекунӣ! Ана масъалаи шавқовартар.","Оңай шешіп жатырсың! Міне, қызығырақ есеп.","تحلّ بسهولة! إليك مسألة أكثر تشويقًا.","Tu y arrives facilement ! Voici un exercice plus corsé.","¡Te sale muy fácil! Aquí va uno más interesante.","Você resolve fácil! Aqui vai um mais desafiador."],
 rp:["Этот вопрос уже был. Теперь получится!","Bu savol bo‘lgan edi. Endi uddalaysan!","We have seen this one. Now you can do it!","Ин савол буд. Акнун метавонӣ!","Бұл сұрақ болған. Енді қолыңнан келеді!","مرّ بنا هذا السؤال. الآن ستنجح!","On a déjà vu cette question. Maintenant, tu vas y arriver !","Esta pregunta ya salió. ¡Ahora te saldrá!","Esta pergunta já apareceu. Agora você consegue!"]
};
function adt(k){ return AD[k][I18.ALL.indexOf(LANG())] || AD[k][2]; }
/* секунды на одну задачу: спокойный таймер, «быстро» вдвое меньше */
function limitOf(X, lv){ var m = S.tmr || 0; if (!m) return 0; var b = X.sb, g = +String(X.I.id).replace(/\D/g, ""); b = b === "math" ? 25 : b === "alg" || b === "geo" ? (g > 8 ? 90 : 60) : b === "ment" ? 20 : b === "logic" ? 45 : /^ol[eru]$/.test(b) ? 30 : 240; b = b * (.7 + lv * .1); return Math.max(5, Math.round(b / (m === 2 ? 2 : 1) / 5) * 5); }
function mmss(s){ return Math.floor(s / 60) + ":" + ("0" + Math.round(s % 60)).slice(-2); }
function mintro(id){
  var X = lessonById(id), l = X.l, lv = l.flat ? 3 : mLevel(id);
  NT = /^ol[eru]$/.test(X.sb); var way = X.sb === "ment" && !!window.SHOW; Live.sky(X.I.id);
  screen("intro", top(tr(X.I.t), "isl:" + X.i) + '<div class="fox-talk">' + Live.pup("fr") + '<div class="bubble">' + (way ? W2("hi") : M("mIntro")) + '<br><small>' + T("topic") + ': ' + esc(tr(l.t)) + '</small></div></div>' +
    '<div class="wcard"><span class="em"><span class="m-beat">' + l.ic + '</span></span><b class="ph">' + esc(tr(l.t)) + '</b><span class="tr">' + esc(tr(l.s)) + '</span><span class="pr">' + (l.flat ? M("qs").replace("{n}", l.n) : I18.tr(LVN, LANG())[lv - 1]) + '</span></div>' +
    (l.flat ? "" : '<p class="lbl">' + N("pickLv") + '</p><div class="lvpick">' + [1,2,3,4,5].map(function(n){ return '<button data-lv="' + n + '" class="' + (n <= lv ? "on" : "") + '">' + n + '</button>'; }).join("") + '</div>') +
    '<p class="lbl">⏱ ' + M("tmT") + (limitOf(X, lv) ? ': ' + M("tmS").replace("{s}", mmss(limitOf(X, lv))) : "") + '</p><div class="tabs t3 tmk">' + M("tm").map(function(x, i){ return '<button data-tm="' + i + '" class="' + ((S.tmr || 0) === i ? "on" : "") + '">' + x + '</button>'; }).join("") + '</div>' +
    (way ? '<button class="cta" id="nx">🦊 ' + W2("show") + '</button><button class="link" id="nt">' + W2("skip") + '</button>' : '<button class="cta" id="nx">' + T("startL") + '</button>') + (l.flat || X.oly ? "" : Games.btn(id)));
  var gm = document.getElementById("gm"); if (gm) gm.onclick = function(){ Live.sfx("open"); Games.start(id); };
  app.querySelectorAll("[data-lv]").forEach(function(b){ b.onclick = function(){ S.mlv[id] = +b.dataset.lv; save(); Live.sfx("pop"); mintro(id); }; });
  app.querySelectorAll("[data-tm]").forEach(function(b){ b.onclick = function(){ S.tmr = +b.dataset.tm; save(); Live.sfx("pop"); var y = scrollY; mintro(id); window.scrollTo(0, y); }; });
  pokes(); later(function(){ prompt(M("mIntro"), ""); }, 300);
  app.querySelector("[data-back]").onclick = function(){ islScr(X.i); };
  document.getElementById("nx").onclick = function(){ if (way) showWay(id); else mplay(id); };
  if (way) document.getElementById("nt").onclick = function(){ mplay(id); };
}
/* сначала способ, потом задачи: Фокс решает пример этого уровня по шагам */
var WAY = {
 ru:{hi:"Сначала покажу лёгкий способ, потом решишь сам!", show:"Показать способ", skip:"Я уже умею, сразу к задачам", ex:"Пример", you:"Теперь ты!", more:"Ещё пример"},
 uz:{hi:"Avval oson usulni ko‘rsataman, keyin o‘zing yechasan!", show:"Usulni ko‘rsat", skip:"Men bilaman, darrov masalalarga", ex:"Misol", you:"Endi sen!", more:"Yana bitta misol"},
 en:{hi:"First I will show you an easy way, then you try!", show:"Show me the way", skip:"I know it, go to the tasks", ex:"Example", you:"Now you!", more:"One more example"}
};
function W2(k){ return I18.tb(WAY, k); }
function showWay(id){
  var X = lessonById(id), n = 0, t, L; window.LANG = GL(X.sb);
  function pickT(){ t = window[X.l.g](mLevel(id)); L = SHOW(t); n = 0; }
  function draw(){
    var s = L[n], last = n === L.length - 1;
    screen("intro way", top(W2("ex"), "isl:" + X.i) + '<div class="fox-talk">' + Live.pup("fr") + '<div class="bubble">' + esc(s.x) + reader(s.x) + '</div></div>' +
      (s.b ? '<div class="wayb">' + s.b.map(function(b, i){ return '<p class="' + (i === s.b.length - 1 ? "nw" : "") + '">' + esc(b) + '</p>'; }).join("") + '</div>' : '<div class="wayb ab">' + Abacus(n ? L[n - 1].v : s.v, s.n) + '</div>') +
      '<div class="dots">' + L.map(function(_, i){ return '<i class="' + (i === n ? "on" : i < n ? "was" : "") + '"></i>'; }).join("") + '</div>' +
      '<button class="cta" id="nx">' + (last ? W2("you") : T("next") + " →") + '</button><div class="wayl">' + (n ? '<button class="link" id="pv">←</button>' : "") + (last ? '<button class="link" id="mr">↻ ' + W2("more") + '</button>' : "") + '</div>', n > 0);
    wire(); pokes();
    /* косточки едут на новое место у ребёнка на глазах */
    if (!s.b && n && L[n - 1].v !== s.v) later(function(){ var v = String(s.v); while (v.length < s.n) v = "0" + v; app.querySelectorAll(".wayb .bead").forEach(function(g){ var d = +v[+g.dataset.c], up = g.dataset.r === "u", i = +g.dataset.i, on = up ? d >= 5 : i < d % 5; g.classList.toggle("mv", on !== g.classList.contains("on")); g.classList.toggle("on", on); g.style.transform = "translateY(" + (up ? (on ? 44 : 23) : i * 25 + (on ? 78 : 103)) + "px)"; }); Live.sfx("tap"); }, 650);
    app.querySelector("[data-back]").onclick = function(){ mintro(id); };
    document.getElementById("nx").onclick = function(){ if (last){ Live.sfx("open"); mplay(id); } else { Live.sfx("pop"); n++; draw(); } };
    var pv = document.getElementById("pv"), mr = document.getElementById("mr"); if (pv) pv.onclick = function(){ Live.sfx("tap"); n--; draw(); }; if (mr) mr.onclick = function(){ Live.sfx("pop"); pickT(); draw(); };
  }
  pickT(); if (!L){ mplay(id); return; } draw();
}
/* на каком языке составлять задания: чего ещё нет в словаре dictx.js, на новых языках идёт по-английски */
function GL(sb){ return I18.isX(LANG()) && !/^(ment|chess|math|logic)$/.test(sb) ? "en" : LANG(); }
function mplay(id){
  var X = lessonById(id), l = X.l, lv = l.flat ? 3 : mLevel(id), gen = window[l.g], lim = limitOf(X, lv), clk = 0, left = 0, t0 = Date.now();
  window.LANG = GL(X.sb); NT = /^ol[eru]$/.test(X.sb);
  var tasks = [], seen = {}, guard = 0, want = l.flat ? 8 : X.oly ? 5 : 10;
  function fresh(n){ var t, k, g = 0; do { t = gen(n); k = JSON.stringify([t.q, t.a, t.b, t.cells, t.ans, t.s2, t.p]); } while (seen[k] && g++ < 60); seen[k] = 1; return t; }
  while (tasks.length < want) tasks.push(fresh(lv));
  /* cur: уровень прямо сейчас. Две задачи подряд с трудом: дальше похожие полегче и с подсказкой; три подряд с первого раза: сложнее. Число задач то же */
  var cur = lv, bad = 0, good = 0, tip = "", moved = false;
  function adapt(){
    tip = ""; if (l.flat || X.oly || r + 1 >= tasks.length) return;
    if (!tried){ bad = 0; if (paid !== r) good++; } else { good = 0; bad += miss === 1 ? .5 : 1; }
    var to = bad >= 1.5 ? cur - 1 : good >= 3 ? cur + 1 : cur; if (bad >= 1.5){ bad = 0; paid = r + 1; } else if (good >= 3) good = 0; if (to < 1 || to > 5 || to === cur) return;
    tip = to < cur ? "dn" : "up"; cur = to; moved = true; if (lim) lim = limitOf(X, cur);
    for (var i = r + 1; i < tasks.length; i++) if (!tasks[i].ag) tasks[i] = fresh(cur);
  }
  var r = 0, firstOk = 0, helped = 0, score = 0, tried = false, miss = 0, paid = -1;
  function head(){ return '<div class="gbar"><button class="x" id="ex">✕</button><button class="snd" id="snd">' + (S.snd ? "🔊" : "🔇") + '</button><span class="gprog"><i style="width:' + Math.round(r / tasks.length * 100) + '%"></i></span><small>' + (r + 1) + '/' + tasks.length + '</small></div>' + (lim ? '<div class="tbar" id="tbar" role="timer"><i></i><b></b></div>' : "") + (tip ? '<div class="adp ' + tip + '"><img src="img/face_fox.webp" alt=""><span>' + adt(tip) + '</span></div>' : ""); }
  /* таймер задачи. Во время показа чисел и разбора он стоит */
  function tick(){ clearInterval(clk); if (!lim) return; var end = Date.now() + left * 1000, my = r, e = document.getElementById("tbar");
    function show(){ if (!e.isConnected || my !== r){ clearInterval(clk); return; } if (document.querySelector(".modal")){ end += 200; return; } left = Math.max(0, (end - Date.now()) / 1000); e.firstChild.style.width = left / lim * 100 + "%"; e.lastChild.textContent = mmss(Math.ceil(left)); e.classList.toggle("low", left < lim * .25); if (!left){ clearInterval(clk); timeUp(); } }
    clk = setInterval(show, 200); show(); }
  function halt(){ clearInterval(clk); }
  function timeUp(){
    var t = tasks[r]; Live.sfx("no"); toast("⏱ " + M("over")); if (!tried){ tried = true; count(false); } slip("⏱"); miss = 3;
    solve(false, true);
  }
  function common(){
    document.getElementById("ex").onclick = function(){
      var d = document.createElement("div"); d.className = "modal"; d.innerHTML = '<div class="mbox"><img src="' + Live.hpic("h_sad") + '" alt=""><p>' + T("exitQ") + '</p><button class="cta" id="stay">' + T("no") + '</button><button class="link" id="lv">' + T("yes") + '</button></div>';
      document.body.appendChild(d); d.querySelector("#stay").onclick = function(){ d.remove(); }; d.querySelector("#lv").onclick = function(){ d.remove(); if (X.rev) W.daily(); else islScr(X.i); };
    };
    document.getElementById("snd").onclick = function(){ S.snd = !S.snd; save(); this.textContent = S.snd ? "🔊" : "🔇"; };
  }
  function pics(p){ return p && p.length ? '<div class="pics">' + p.map(function(x){ return '<span class="pc"><span class="pe">' + x.e + '</span>' + (x.t ? '<span class="pt">' + esc(x.t) + '</span>' : '') + '</span>'; }).join("") + '</div>' : ""; }
  function chart(c){ if (!c) return ""; return '<div class="chart">' + c.rows.map(function(rw){
      var bar = c.hideNums ? '<span class="sq">' + new Array(rw[1] / c.scale + 1).join('<i style="background:' + rw[2] + '"></i>') + '</span>' : '<span class="bb"><i style="width:' + Math.round(rw[1] * 100 / c.max) + '%;background:' + rw[2] + '"></i></span><b>' + rw[1] + '</b>';
      return '<div class="cr"><span class="cl">' + esc(rw[0]) + '</span>' + bar + '</div>'; }).join("") + '</div>'; }
  function fig(t){ return (t.svg ? '<div class="fig">' + t.svg + '</div>' : "") + pics(t.pic) + chart(t.chart); }
  /* кнопка подсказки: первая открывает подсказку, та же подсказка потом даёт и решение */
  function hintBtn(t){ return t.h || t.s ? Hints.btn("shs") : ""; }
  function wireHint(t){
    var b = document.getElementById("shs"); if (!b) return; if (paid === r) after();
    function after(){ var h = app.querySelector(".mhint"); if (h) h.hidden = false; if (t.s) b.textContent = "💡 " + M("show"); else b.remove(); }
    b.onclick = function(){
      if (paid === r){ Live.sfx("pop"); solve(false); return; }
      if (!Hints.use()) return; paid = r; Live.sfx("pop"); if (t.h) after(); else solve(false);
    };
  }
  function hintBox(t){ return t.h ? '<div class="mhint" hidden><img src="img/face_fox.webp" alt=""><span><b>' + M("hint") + '</b><br>' + esc(t.h) + '</span></div>' : ""; }
  /* первая ошибка: подсказка, вторая: точнее, третья: разбор. После ошибки помощь бесплатная.
     v: ответ ребёнка, a: верный (если это числа) */
  /* запись в журнал ошибок: вопрос словами и ответ так, как его видит ребёнок */
  function quest(t){ return t.t === "ser" ? t.cells.map(function(v, i){ return t.blanks.indexOf(i) < 0 ? v : "?"; }).join("  ") : t.t === "cmp" ? t.a + " ? " + t.b : t.t === "flash" ? t.s2.map(function(v, i){ return v < 0 ? "− " + -v : i ? "+ " + v : v; }).join(" ") : String(t.q).trim() + (t.t !== "num" ? "" : /=$/.test(String(t.q).trim()) ? " ?" : " = ?"); }
  function named(v){ var t = tasks[r]; return t.t === "yn" ? M(v === "y" ? "yes" : "no") : typeof v === "number" || /^-?\d+([.,]\d+)?$/.test(v) ? shown(v) + (t.u ? " " + t.u : "") : v; }
  function slip(v, a){ var t = tasks[r]; Errs.add(l.id, quest(t), v === undefined ? "" : /^[⏱💡]/.test(v) ? v : named(v), named(a === undefined ? t.t === "ser" ? t.blanks.slice().sort(function(x, y){ return x - y; }).map(function(i){ return t.cells[i]; }).join(", ") : t.ans : a), !!(t.svg || t.pic && t.pic.length || t.chart)); }
  function wrong(el, v, a){
    var t = tasks[r], first = !miss, m = ""; count(false); slip(v !== undefined ? v : el && el.dataset.v, t.t === "ser" ? undefined : a); tried = true; miss++;
    if (paid !== r){ paid = r; wireHint(t); }
    v = nn(v); a = nn(a); var y9 = v === null || a === null || t.t === "word" ? null : Why.find(t.q, v, a), sure = y9 && Why.grp[y9.k]; if (y9 && sure) { Errs.why(l.id, quest(t), y9.k); if (first) again(y9.k); }
    if (v !== null && a !== null && v !== a && (miss > 1 || !t.h)){
      var sp = Math.max(3, Math.ceil(Math.abs(a) * .15)), rn = function(){ return 1 + Math.floor(Math.random() * sp); };
      m = miss > 1 && a > 3 && a % 1 === 0 ? N("hB").replace("{a}", Math.max(0, a - rn())).replace("{b}", a + rn()) : N(a > v ? "hM" : "hL").replace("{a}", shown(v));
    } else if (first && t.h) m = N("hH");
    /* знаем, где ошибка: говорим это вместо общей подсказки */
    if (y9 && (first || sure)) m = Why.say(y9, LANG()); else y9 = null;
    oops(false, m); var hp = app.querySelector(".hint"); if (hp){ if (y9) hp.dataset.nt = "1"; else delete hp.dataset.nt; hp.classList.toggle("why", !!y9); }
    var op = app.querySelectorAll(".mcs .mopt:not(.off)"); if (miss > 1 && op.length > 3){ var bad = [].filter.call(op, function(b){ return b !== el && b.dataset.v !== String(t.ans); })[0]; if (bad){ bad.disabled = true; bad.classList.add("off"); } }
    if (el){ el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake", "bad"); setTimeout(function(){ el.classList.remove("bad"); }, 600); }
    /* ребёнок не застревает */
    if (miss >= 3) later(function(){ solve(false); }, 700);
  }
  /* ошибся в переносе: через одну задачу придёт похожий пример, и ребёнок проверит себя. Урок длиннее не становится */
  function again(k){
    var i = Math.min(r + 2, tasks.length - 1), n = 0, t; if (!/^(carry|borrow|order|table)$/.test(k) || i <= r || l.flat || X.oly) return;
    while (n++ < 120){ t = gen(cur); if (t.t === "num" && Why.risk(t.q) === k && !tasks.some(function(x){ return x.q === t.q; })){ t.ag = 1; tasks[i] = t; return; } }
  }
  function right(el){ halt(); if (el){ el.classList.add("good"); Live.burstAt(el, ["⭐","✨","💛"], 10, 80); } cheer(!tried); count(true); if (tried) Errs.ok(l.id, quest(tasks[r])); W.track("okM"); if (!tried){ firstOk++; score++; } else if (miss < 3){ helped++; score += miss < 2 ? .6 : .4; } app.querySelectorAll(".kp button,.mopt").forEach(function(b){ b.disabled = true; }); if (tasks[r].s) solve(true); else later(next, little() ? 1500 : 900); }
  /* разбор олимпиадной задачи: после верного ответа или по просьбе */
  function solve(ok){
    halt(); var t = tasks[r], kp = app.querySelector(".kp,.mopts,.mcs,.abok"), sh = document.getElementById("shs"), why = t.s || t.h || ""; if (sh) sh.remove(); if (!kp) return;
    app.querySelectorAll(".mhint").forEach(function(e){ e.remove(); });
    if (!ok){ if (!tried){ tried = true; count(false); slip("💡"); } var ab = document.getElementById("ab"); if (ab){ ab.textContent = shown(t.ans); ab.classList.add("full"); }
      if (t.t === "ser"){ var bl = app.querySelectorAll(".ser .sc"); t.cells.forEach(function(v, i){ bl[i].textContent = v; }); }
      if (t.t === "cmp") app.querySelector(".abox.q").textContent = t.ans;
      if (t.t === "aba"){ var fg = app.querySelector(".fig"); fg.innerHTML = Abacus(t.ans, t.n); }
      if (t.t === "yn") why = M("answer") + ": " + M(t.ans === "y" ? "yes" : "no") + ". " + why; }
    var d = document.createElement("div"); d.className = "solb"; d.innerHTML = '<div class="mhint"><img src="img/face_fox.webp" alt=""><span><b>' + M(t.s ? "sol" : "hint") + '</b><br>' + esc(why) + '</span></div><button class="cta" id="nq">' + M("nextQ") + '</button>'; if (!why) d.firstChild.remove();
    if (kp.classList.contains("mcs")){ kp.querySelectorAll("button").forEach(function(b){ b.disabled = true; if (b.dataset.v === String(t.ans)) b.classList.add("good"); }); kp.after(d); } else kp.replaceWith(d); if (d.getBoundingClientRect().bottom > innerHeight) d.scrollIntoView({block:"end", behavior:"smooth"}); document.getElementById("nq").onclick = function(){ this.disabled = true; next(); };
  }
  function nn(x){ x = String(x === undefined ? "" : x).replace("−", "-").replace(",", "."); return /^-?\d+(\.\d+)?$/.test(x) ? +x : null; }
  function shown(a){ a = String(a).replace("-", "−"); return window.LANG === "en" ? a : a.replace(".", ","); }
  function next(){ halt(); adapt(); r++; tried = false; miss = 0; if (r >= tasks.length) done(); else start1(); }
  function start1(){ left = lim; draw(); if (tasks[r].t !== "flash") tick(); }
  function keypad(sr){ if (sr){ var c = window.LANG === "en" ? "." : ","; return '<div class="kp k4">' + [1,2,3,"⌫",4,5,6,"−",7,8,9,"/",c,0,"✓"].map(function(k){ return '<button data-k="' + k + '" class="' + (k === "✓" ? "ok" : k === "⌫" ? "del" : typeof k === "string" ? "sg" : "") + '">' + k + '</button>'; }).join("") + '</div>'; } return '<div class="kp">' + [1,2,3,4,5,6,7,8,9,"⌫",0,"✓"].map(function(k){ return '<button data-k="' + k + '" class="' + (k === "✓" ? "ok" : k === "⌫" ? "del" : "") + '">' + k + '</button>'; }).join("") + '</div>'; }
  function bindPad(get, set, check){
    app.querySelectorAll(".kp button").forEach(function(b){ b.onclick = function(){
      var k = b.dataset.k, v = get();
      Live.sfx("tap"); if (k === "⌫") set(v.slice(0, -1)); else if (k === "✓"){ if (v !== "") check(v); } else if (v.length < (tasks[r].sr ? 8 : 6)) set(v + k);
    }; });
  }
  function draw(){
    var t = tasks[r], html = head(); window.__mt = t; Live.sky(X.I.id);
    if (t.t === "num" || t.t === "inline" || t.t === "word"){
      var box = '<span class="abox" id="ab"></span>', qq = String(t.q).trim();
      var q = t.t === "inline" ? esc(qq).replace("□", box) : t.t === "num" ? esc(qq) + (/=$/.test(qq) ? " " : " = ") + box : esc(qq) + reader(qq);
      html += '<div class="mq' + (t.t === "word" ? " word" : "") + (t.t !== "word" && qq.length > 14 ? " long" : "") + '"><p>' + q + '</p>' + fig(t) + (t.t === "word" ? '<div class="arow">' + M("answer") + ': <span class="abox" id="ab"></span>' + (t.u ? ' <span class="u">' + esc(t.u) + '</span>' : "") + '</div>' : "") + '</div>' + hintBox(t) + '<p class="hint"></p>' + hintBtn(t) + keypad(t.sr);
      screen("game mgame", html); common(); wire();
      var val = "", ab = document.getElementById("ab"); wireHint(t);
      bindPad(function(){ return val; }, function(v){ val = v; ab.textContent = v; ab.classList.toggle("full", !!v); },
        function(v){ if (t.sr ? numEq(v, t.ans) : +v === +t.ans) right(ab); else { wrong(ab, v, t.ans); val = ""; later(function(){ if (!val){ ab.textContent = ""; ab.classList.remove("full"); } }, 500); } });
      if (t.t === "word") readQ(qq);
    } else if (t.t === "mc"){
      var lng = t.o.some(function(o){ return o.length > 12; });
      html += '<div class="mq word"><p>' + esc(t.q) + (l.flat ? "" : reader(t.q)) + '</p>' + fig(t) + '</div>' + hintBox(t) + '<p class="hint"></p>' + '<div class="mcs' + (lng ? " long" : "") + '" aria-label="' + M("choose") + '">' + t.o.map(function(o){ return '<button class="mopt" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") + '</div>' + hintBtn(t);
      screen("game mgame", html); common(); wire();
      wireHint(t); if (!l.flat) readQ(t.q);
      app.querySelectorAll(".mopt").forEach(function(b){ b.onclick = function(){ if (b.dataset.v === String(t.ans)) right(b); else { wrong(b); b.disabled = true; b.classList.add("off"); } }; });
    } else if (t.t === "aba"){
      var beads = String(t.start || 0).padStart(t.n, "0").split("").map(Number);
      html += '<div class="mq word"><p>' + esc(t.q) + reader(t.q) + '</p><div class="fig aba-l"></div></div>' + hintBox(t) + '<p class="hint"></p>' + hintBtn(t) + '<button class="cta abok">✓ ' + M("check") + '</button>';
      screen("game mgame", html); common(); wire(); wireHint(t); readQ(t.q);
      var box9 = app.querySelector(".aba-l"), paint = function(first){
        if (first) box9.innerHTML = Abacus(+beads.join(""), t.n, 1);
        app.querySelectorAll(".aba-l .bead").forEach(function(g){ var c = +g.dataset.c, v = beads[c], up = g.dataset.r === "u"; var on = up ? v >= 5 : +g.dataset.i < v % 5, i = +g.dataset.i; g.classList.toggle("on", on); g.style.transform = "translateY(" + (up ? (on ? 44 : 23) : i * 25 + (on ? 78 : 103)) + "px)"; });
        box9.setAttribute("aria-label", beads.join(""));
      };
      paint(true);
      app.querySelectorAll(".aba-l .bead").forEach(function(g){ g.onclick = function(){ var c = +g.dataset.c, v = beads[c], i = +g.dataset.i; if (g.dataset.r === "u") v = v >= 5 ? v - 5 : v + 5; else { var lo = v % 5; v = v - lo + (i < lo ? i : i + 1); } beads[c] = v; Live.sfx("tap"); paint(); }; });
      app.querySelector(".abok").onclick = function(){ if (+beads.join("") === +t.ans){ this.disabled = true; right(app.querySelector(".fig")); } else wrong(app.querySelector(".fig"), +beads.join(""), t.ans); };
    } else if (t.t === "flash"){
      html += '<div class="mq word"><p>' + (t.q ? esc(t.q) : M("flash")) + '</p><div class="flash" id="fl" aria-live="off"><button class="cta sm" id="fw">▶ ' + M("watch") + '</button></div><div class="arow" hidden>' + M("answer") + ': <span class="abox" id="ab"></span></div></div>' + hintBox(t) + '<p class="hint"></p>' + '<div class="after" hidden><button class="link" id="fa">↻ ' + M("rew") + '</button>' + hintBtn(t) + keypad() + '</div>';
      screen("game mgame", html); common();
      wireHint(t); var fl = document.getElementById("fl"), my = r, run = function(again){
        halt(); if (again && !tried){ tried = true; miss = 1; }
        app.querySelector(".after").hidden = true; var k = 0;
        (function one(){ if (!fl.isConnected || my !== r) return; if (k >= t.s2.length){ fl.innerHTML = '<b class="q">?</b>'; app.querySelector(".arow").hidden = false; app.querySelector(".after").hidden = false; tick(); return; }
          var v = t.s2[k++]; fl.innerHTML = '<b>' + (v < 0 ? "−" + -v : k > 1 ? "+" + v : v) + '</b>'; Live.sfx("tap"); later(one, t.ms); })();
      };
      document.getElementById("fw").onclick = function(){ run(); }; document.getElementById("fa").onclick = function(){ run(true); };
      var v9 = "", a9 = document.getElementById("ab"); bindPad(function(){ return v9; }, function(v){ v9 = v; a9.textContent = v; a9.classList.toggle("full", !!v); }, function(v){ if (+v === +t.ans){ document.getElementById("fa").remove(); right(a9); } else { wrong(a9, v, t.ans); v9 = ""; later(function(){ if (!v9){ a9.textContent = ""; a9.classList.remove("full"); } }, 500); } });
    } else if (t.t === "cmp"){
      html += '<div class="mq"><p class="cmpq"><span>' + esc(t.a) + '</span><span class="abox q">?</span><span>' + esc(t.b) + '</span></p>' + fig(t) + '</div>' + hintBox(t) + '<p class="hint"></p>' +
        '<div class="mopts">' + ["<","=",">"].map(function(s2){ return '<button class="mopt" data-v="' + esc(s2) + '">' + esc(s2) + '</button>'; }).join("") + '</div>' + hintBtn(t);
      screen("game mgame", html); common(); wireHint(t);
      app.querySelectorAll(".mopt").forEach(function(b){ b.onclick = function(){ if (b.dataset.v === t.ans){ app.querySelector(".abox.q").textContent = t.ans; right(b); } else wrong(b); }; });
    } else if (t.t === "yn"){
      html += '<div class="mq word"><p>' + esc(t.q) + reader(t.q) + '</p>' + fig(t) + '</div>' + hintBox(t) + '<p class="hint"></p><div class="mopts yn"><button class="mopt" data-v="y">✅ ' + M("yes") + '</button><button class="mopt" data-v="n">❌ ' + M("no") + '</button></div>' + hintBtn(t);
      screen("game mgame", html); common(); wire(); wireHint(t); readQ(t.q);
      app.querySelectorAll(".mopt").forEach(function(b){ b.onclick = function(){ if (b.dataset.v === t.ans) right(b); else wrong(b); }; });
    } else if (t.t === "ser"){
      var blanks = t.blanks.slice().sort(function(a, b){ return a - b; }), bi = 0, val2 = "", fresh = true;
      var drawSer = function(){
        screen("game mgame", head() + '<h3>' + M("fill") + '</h3><div class="mq"><div class="ser">' + t.cells.map(function(v, j){
          var bx = blanks.indexOf(j); if (bx < 0) return '<span class="sc">' + v + '</span>';
          return '<span class="sc blank' + (bx < bi ? " done" : bx === bi ? " act" : "") + '">' + (bx < bi ? v : bx === bi ? val2 : "?") + '</span>'; }).join("") + '</div></div>' + hintBox(t) + '<p class="hint"></p>' + hintBtn(t) + keypad(), !fresh); fresh = false;
        common(); wireHint(t);
        bindPad(function(){ return val2; }, function(v){ val2 = v; app.querySelector(".sc.act").textContent = v; },
          function(v){ var want = t.cells[blanks[bi]]; if (+v === +want){ bi++; val2 = ""; if (bi >= blanks.length){ drawSer(); right(app.querySelector(".ser")); } else drawSer(); } else { wrong(app.querySelector(".sc.act"), v, want); val2 = ""; later(function(){ var a2 = app.querySelector(".sc.act"); if (a2 && !val2) a2.textContent = ""; }, 500); } });
      };
      drawSer();
    }
  }
  function done(){
    var pct = Math.round(firstOk / tasks.length * 100), note = "";
    if (lim){ var sec = (Date.now() - t0) / 1000, key = id + "/" + lv + "/" + S.tmr, old = (S.tb = S.tb || {})[key], rec = pct >= 70 && !moved && (!old || sec < old); if (rec) S.tb[key] = Math.round(sec); note = "⏱ " + M("total").replace("{t}", mmss(sec)) + (rec ? " · " + M("rec") : old ? " · " + M("best").replace("{t}", mmss(old)) : "") + "<br>"; }
    /* уровень на следующий раз: выше, если урок вышел; ниже, если и к концу было трудно. Вниз тихо, без слов */
    var nl = l.flat ? lv : pct >= 70 ? Math.min(5, Math.max(lv + 1, cur)) : cur; if (nl !== lv){ S.mlv = S.mlv || {}; S.mlv[id] = nl; if (nl > lv) note += "🚀 " + M("lvlUp").replace("{l}", nl); }
    reward(X, firstOk, tasks.length, null, note, null, score, helped);
  }
  start1();
}
/* ---------- новые тексты ---------- */
var NX = {
 ru:{hS:"Я поставил начало, дальше ты!", hR:"Смотри, вот ответ. Нажми, и запомним!", hH:"Почти! Вот подсказка.", hM:"Ответ больше, чем {a}.", hL:"Ответ меньше, чем {a}.", hB:"Ответ между {a} и {b}.", helped:"Разобрались вместе: {w}", rep:"Повторить слова", repS:"Пора вспомнить: {w}", remind:"{n}, вспомним слова, которые мы учили?", dayHi:"Загляни в задания дня, там подарок!", coinHi:"У тебя хватает монет! Украсим наш мир?", nightHi:"Уже поздно, {n}. Ещё один урок, и спать!", mornHi:"Доброе утро, {n}! Начнём день с приключения?",
     foxSay:["Хи-хи, щекотно!","Я умею махать хвостом!","Hello! Это значит «привет»!","Мои очки видят все острова!","{n}, ты мой лучший друг!"], hadSay:["Привет, {n}!","Вместе учиться веселее!","Я люблю математику!","Какой остров выберем?","У тебя всё получится!"],
     praise:["Ура!","Молодец!","Отлично!","Супер!","Точно!","Так держать!"], combo:"{n} подряд!", firstTry:"С первого раза: {a} из {b}", again:"Пройти ещё раз", pickLv:"Уровень можно выбрать"},
 uz:{hS:"Boshini men qo‘ydim, davomini sen!", hR:"Qara, mana javob. Bosgin, eslab qolamiz!", hH:"Oz qoldi! Mana maslahat.", hM:"Javob {a} dan katta.", hL:"Javob {a} dan kichik.", hB:"Javob {a} va {b} orasida.", helped:"Birga tushunib oldik: {w}", rep:"So‘zlarni takrorlash", repS:"Eslash vaqti keldi: {w}", remind:"{n}, o‘rgangan so‘zlarimizni eslaymizmi?", dayHi:"Kunlik vazifalarga qara, u yerda sovg‘a bor!", coinHi:"Tangalaring yetarli! Dunyomizni bezaymizmi?", nightHi:"Kech bo‘ldi, {n}. Yana bitta dars va uxlaymiz!", mornHi:"Xayrli tong, {n}! Kunni sarguzashtdan boshlaymizmi?",
     foxSay:["Hi-hi, qitig‘im keldi!","Men dumimni silkita olaman!","Hello! Bu «salom» degani!","Ko‘zoynagim hamma orollarni ko‘radi!","{n}, sen eng yaxshi do‘stimsan!"], hadSay:["Salom, {n}!","Birga o‘qish qiziqroq!","Men matematikani yaxshi ko‘raman!","Qaysi orolni tanlaymiz?","Sen albatta uddalaysan!"],
     praise:["Ura!","Barakalla!","Ajoyib!","Zo‘r!","To‘g‘ri!","Shunday davom et!"], combo:"Ketma-ket {n} ta!", firstTry:"Birinchi urinishda: {b} tadan {a} ta", again:"Yana bir marta", pickLv:"Darajani tanlash mumkin"},
 en:{hS:"I put the beginning, now you!", hR:"Look, here is the answer. Tap it and let’s remember!", hH:"Almost! Here is a hint.", hM:"The answer is more than {a}.", hL:"The answer is less than {a}.", hB:"The answer is between {a} and {b}.", helped:"Worked out together: {w}", rep:"Practise words", repS:"Time to remember: {w}", remind:"{n}, shall we remember the words we learned?", dayHi:"Look at the daily tasks, there is a gift!", coinHi:"You have enough coins! Shall we decorate our world?", nightHi:"It is late, {n}. One more lesson, then sleep!", mornHi:"Good morning, {n}! Shall we start with an adventure?",
     foxSay:["Hee-hee, that tickles!","I can wag my tail!","My goggles see every island!","{n}, you are my best friend!"], hadSay:["Hi, {n}!","Learning together is more fun!","I love maths!","Which island shall we pick?","You can do it!"],
     praise:["Hooray!","Well done!","Great!","Super!","Exactly!","Keep it up!"], combo:"{n} in a row!", firstTry:"Right first time: {a} of {b}", again:"Play again", pickLv:"You can choose the level"}
};
function N(k){ return I18.tb(NX, k); }
/* повторение: слова с ошибками, потом те, которым пришёл срок, потом знакомые */
function reviewPlay(){
  var all = allWords(), know = [], g = revLg(); courseL(g).forEach(function(I){ I.L.forEach(function(l){ if (l.k !== "s" && S.done[l.id]) l.w.forEach(function(w){ know.push(wkey(g, w[1])); }); }); });
  var pick = [], em = {};
  shuffle(S.review).slice(0, 3).concat(due(), shuffle(S.review), shuffle(know)).forEach(function(k){ var w = all[k]; if (w && pick.length < 6 && !em[w[0]] && pick.indexOf(w) < 0){ em[w[0]] = 1; pick.push(w); } });
  if (pick.length < 5) return false;
  combo = 0; play({rev:true, lg:g, I:courseL(g)[1], i:1, j:0, l:{id:"rev", k:"w", w:pick}}); return true;
}
/* back "isl:N" */

var _go = go; go = function(w){ if (/^isl:/.test(w)) islScr(+w.split(":")[1]); else _go(w); };

var IE = window.IEPlay({S:S, T:T, LANG:LANG, tr:tr, esc:esc, screen:screen, top:top, app:app, save:save, H:H, shuffle:shuffle, pokes:pokes, islScr:islScr, lessonById:lessonById, reward:reward, cheer:cheer, oops:oops, count:count, track:function(k){ W.track(k); }, toast:toast, mock:function(){ MK("back"); }}), MK = window.IEMock({S:S, T:T, LANG:LANG, esc:esc, screen:screen, top:top, app:app, save:save, wire:wire, shuffle:shuffle, IE:IE, toast:toast, track:function(k){ W.track(k); }});
var CP = window.ChessPlay({S:S, T:T, tr:tr, esc:esc, screen:screen, top:top, wire:wire, app:app, save:save, pokes:pokes, islScr:islScr, lessonById:lessonById, reward:reward, cheer:cheer, count:count, toast:toast, later:later, reader:reader, praise:function(){ var P = N("praise"); return P[Math.floor(Math.random() * P.length)]; }});
var KP = window.KnowPlay({S:S, save:save, LANG:LANG, tr:tr, esc:esc, screen:screen, top:top, wire:wire, app:app, pokes:pokes, islScr:islScr, lessonById:lessonById, reward:reward, cheer:cheer, count:count, reader:reader, adt:adt, praise:function(){ var P = N("praise"); return P[Math.floor(Math.random() * P.length)]; }});
/* ---------- старт ---------- */
var WA = {S:S, langScr:langScr, langName:langName, H:H, T:T, M:M, LANG:LANG, tr:tr, esc:esc, screen:screen, top:top, wire:wire, save:save, app:app, toast:toast, home:function(){ home(); }, review:reviewPlay, pokes:pokes, level:level, mLevel:mLevel, clsGrid:clsGrid, setCls:setCls, C:C, SUBJ:SUBJ, askExit:askExit, dayN:dayN, toRepeat:toRepeat, icon:function(k){ for (var i = 0; i < GR.length; i++) if (GR[i][0] === k) return GR[i][1]; return ""; }, later:later, say:say, reward:reward, wordRes:wordRes, count:count, cheer:cheer, GL:GL, shuffle:shuffle, map:map, setSubj:setSubj, lesson:lessonById, isl:function(id){ LIST().forEach(function(I, i){ if (I.id === id) islScr(i); }); }};
Pets.init(WA); Acc.init(WA); Pin.init(WA); Errs.init(WA); Rep.init(WA); W.init(WA); Kid.init(WA); Story.init(WA); Quest.init(WA); Games.init(WA); Toon.init(WA); if (window.I18) I18.start(S);
save();
function begin(){ if (!S.lang || (!S.started && !S.splash)) langScr(); else if (!S.splash) splash(); else if (!S.age) ageScr(); else if (!S.started || !S.name) nameScr(); else if (S.res && Date.now() - S.res.at < 40000){ var id = S.res.id; S.res = null; save(); if (id === "mock") MK("back"); else IE.intro(id); } else home(); }
/* до первого экрана: по HFA.S герои узнают класс и выбирают одежду */
window.HFA = {LANG:LANG, IE:IE, CP:CP, mock:function(n){ MK(n); }, subj:subjScr, S:S, go:go, map:map, islScr:islScr, intro:intro, play:play, save:save, start:start, mplay:mplay, showWay:showWay, setSubj:setSubj, home:home, review:reviewPlay, reward:reward, byId:lessonById};
restore(begin);
/* кнопка «Назад» на Android */
if (window.Capacitor && Capacitor.getPlatform && Capacitor.getPlatform() === "android"){
  history.pushState({hf:1}, "");
  addEventListener("popstate", function(){
    var m = document.querySelector(".modal,.hj-ov"), x = document.getElementById("ex"), b = app.querySelector("[data-back]");
    if (m) m.remove(); else if (x) x.click(); else if (b) b.click(); else if (app.classList.contains("s-home")){ history.back(); return; } else if (app.classList.contains("s-reward")) document.getElementById("ok").click();
    history.pushState({hf:1}, "");
  });
}
})();
