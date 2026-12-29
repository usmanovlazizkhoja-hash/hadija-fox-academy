/* Hadija & Fox Academy — отчёт для родителей: сколько времени ребёнок учился, чем занимался и что повторить.
   S.tm: {номер дня: {s: секунды, l: уроки, o: верные ответы, e: ошибки, b: {раздел: секунды}}}, хранится 62 дня.
   Время считается, пока приложение открыто на экране и ребёнок нажимал не раньше двух минут назад; страница родителей не считается.
   Записи остаются на этом устройстве: в списке KEEP (account.js) их нет, в облако они не уходят. */
(function(){
"use strict";
var A, S, STEP = 5, IDLE = 12e4, KEEPD = 62, act = 0, prev = 0, unsaved = 0, mode = 7, sel = -1;
/* ru, uz, en, tg, kk, ar, fr, es, pt */
var U = {
 t:["Время занятий", "O‘qish vaqti", "Learning time", "Вақти машғулият", "Оқу уақыты", "وقت التعلّم", "Temps d’étude", "Tiempo de estudio", "Tempo de estudo"],
 d1:["Сегодня", "Bugun", "Today", "Имрӯз", "Бүгін", "اليوم", "Aujourd’hui", "Hoy", "Hoje"],
 d7:["За 7 дней", "7 kunda", "In 7 days", "Дар 7 рӯз", "7 күнде", "خلال 7 أيام", "En 7 jours", "En 7 días", "Em 7 dias"],
 d30:["За 30 дней", "30 kunda", "In 30 days", "Дар 30 рӯз", "30 күнде", "خلال 30 يومًا", "En 30 jours", "En 30 días", "Em 30 dias"],
 w:["Неделя", "Hafta", "Week", "Ҳафта", "Апта", "أسبوع", "Semaine", "Semana", "Semana"],
 m:["Месяц", "Oy", "Month", "Моҳ", "Ай", "شهر", "Mois", "Mes", "Mês"],
 min:["{n} мин", "{n} daq", "{n} min", "{n} дақ", "{n} мин", "{n} د", "{n} min", "{n} min", "{n} min"],
 hm:["{h} ч {n} мин", "{h} soat {n} daq", "{h} h {n} min", "{h} соат {n} дақ", "{h} сағ {n} мин", "{h} س {n} د", "{h} h {n} min", "{h} h {n} min", "{h} h {n} min"],
 none:["Здесь появятся минуты, когда ребёнок начнёт заниматься.", "Bola shug‘ullana boshlasa, daqiqalar shu yerda ko‘rinadi.", "The minutes will show here once your child starts learning.", "Вақте кӯдак ба машғулият сар мекунад, дақиқаҳо ин ҷо пайдо мешаванд.", "Бала оқи бастағанда, минуттар осында көрінеді.", "ستظهر الدقائق هنا عندما يبدأ طفلك التعلّم.", "Les minutes apparaîtront ici quand votre enfant commencera.", "Los minutos aparecerán aquí cuando su hijo empiece.", "Os minutos aparecerão aqui quando a criança começar."],
 up:["На {n} больше, чем за 7 дней до этого", "Oldingi 7 kundan {n} ko‘p", "{n} more than the 7 days before", "Аз 7 рӯзи пештар {n} зиёд", "Алдыңғы 7 күннен {n} көп", "أكثر بـ {n} من الأيام السبعة السابقة", "{n} de plus que les 7 jours d’avant", "{n} más que los 7 días anteriores", "{n} a mais que nos 7 dias anteriores"],
 dn:["На {n} меньше, чем за 7 дней до этого", "Oldingi 7 kundan {n} kam", "{n} less than the 7 days before", "Аз 7 рӯзи пештар {n} кам", "Алдыңғы 7 күннен {n} аз", "أقل بـ {n} من الأيام السبعة السابقة", "{n} de moins que les 7 jours d’avant", "{n} menos que los 7 días anteriores", "{n} a menos que nos 7 dias anteriores"],
 by:["Чем занимался ребёнок", "Bola nima bilan shug‘ullandi", "What your child did", "Кӯдак бо чӣ машғул шуд", "Бала немен айналысты", "ماذا فعل طفلك", "Ce que votre enfant a fait", "Qué hizo su hijo", "O que a criança fez"],
 les:["Уроков: {n}", "Darslar: {n}", "Lessons: {n}", "Дарсҳо: {n}", "Сабақтар: {n}", "الدروس: {n}", "Leçons : {n}", "Lecciones: {n}", "Lições: {n}"],
 ok:["верно {n}%", "to‘g‘ri {n}%", "{n}% correct", "дуруст {n}%", "дұрыс {n}%", "صحيح {n}%", "{n} % juste", "{n} % correcto", "{n}% certo"],
 gm:["Игры", "O‘yinlar", "Games", "Бозиҳо", "Ойындар", "الألعاب", "Jeux", "Juegos", "Jogos"],
 st:["Истории", "Hikoyalar", "Stories", "Ҳикояҳо", "Оқиғалар", "القصص", "Histoires", "Historias", "Histórias"],
 wd:["Мой мир", "Mening dunyom", "My world", "Ҷаҳони ман", "Менің әлемім", "عالمي", "Mon monde", "Mi mundo", "Meu mundo"],
 ot:["Меню и прочее", "Menyu va boshqa", "Menus and other", "Меню ва дигар", "Мәзір және басқа", "القوائم وغيرها", "Menus et autres", "Menús y otros", "Menus e outros"],
 rp:["Что повторить", "Nimani takrorlash kerak", "What to practise", "Чиро такрор кардан лозим", "Нені қайталау керек", "ما الذي يحتاج إلى مراجعة", "À réviser", "Qué repasar", "O que revisar"],
 rp0:["Пока повторять нечего: трудных тем не видно.", "Hozircha takrorlash shart emas: qiyin mavzu ko‘rinmayapti.", "Nothing to practise yet: no hard topics so far.", "Ҳоло чизи такрорӣ нест: мавзӯи душвор дида намешавад.", "Әзірге қайталайтын ештеңе жоқ: қиын тақырып байқалмайды.", "لا شيء للمراجعة الآن: لا مواضيع صعبة حتى الآن.", "Rien à réviser pour l’instant : aucun sujet difficile.", "Nada que repasar por ahora: no hay temas difíciles.", "Nada para revisar por enquanto: nenhum tema difícil."],
 rE:["ошибок за 30 дней: {n}", "30 kunda xatolar: {n}", "mistakes in 30 days: {n}", "хатоҳо дар 30 рӯз: {n}", "30 күндегі қателер: {n}", "أخطاء خلال 30 يومًا: {n}", "erreurs en 30 jours : {n}", "errores en 30 días: {n}", "erros em 30 dias: {n}"],
 r1:["урок пройден на одну звезду", "dars bitta yulduzga o‘tilgan", "finished with one star", "дарс бо як ситора гузашт", "сабақ бір жұлдызбен өтті", "أُنجز بنجمة واحدة", "terminé avec une étoile", "terminado con una estrella", "terminado com uma estrela"],
 rO:["давно не повторяли, дней: {n}", "anchadan beri takrorlanmagan, kun: {n}", "not practised for days: {n}", "кайҳо такрор нашудааст, рӯз: {n}", "көптен қайталанбаған, күн: {n}", "لم يُراجَع منذ أيام: {n}", "pas revu depuis, en jours : {n}", "sin repasar, días: {n}", "sem revisar, dias: {n}"],
 go:["Повторить", "Takrorlash", "Practise", "Такрор", "Қайталау", "مراجعة", "Réviser", "Repasar", "Revisar"],
 rest:["Напомнить об отдыхе", "Dam olishni eslatish", "Break reminder", "Ёдоварии истироҳат", "Демалысты еске салу", "تذكير بالراحة", "Rappel de pause", "Recordatorio de descanso", "Lembrete de pausa"],
 restP:["Fox предложит отдохнуть, когда ребёнок позанимается столько минут за день. Урок при этом не прервётся.", "Bola kuniga shuncha daqiqa shug‘ullansa, Fox dam olishni taklif qiladi. Dars uzilmaydi.", "Fox suggests a break after this many minutes in a day. It never interrupts a lesson.", "Вақте кӯдак дар як рӯз ҳамин қадар дақиқа машғул шавад, Fox истироҳат пешниҳод мекунад. Дарс қатъ намешавад.", "Бала күніне осынша минут айналысса, Fox демалуды ұсынады. Сабақ үзілмейді.", "يقترح Fox الراحة بعد هذا العدد من الدقائق في اليوم. لا يقاطع الدرس أبدًا.", "Fox propose une pause après ce nombre de minutes par jour. Il n’interrompt jamais une leçon.", "Fox propone un descanso tras estos minutos al día. Nunca interrumpe una lección.", "O Fox sugere uma pausa depois destes minutos por dia. Nunca interrompe uma lição."],
 off:["Нет", "Yo‘q", "Off", "Не", "Жоқ", "لا", "Non", "No", "Não"],
 rs1:["{x}! Ты уже занимаешься {n}.", "{x}! Sen bugun {n} shug‘ullanding.", "{x}! You have been learning for {n}.", "{x}! Ту имрӯз {n} машғул шудӣ.", "{x}! Сен бүгін {n} айналыстың.", "{x}! لقد تعلّمت اليوم {n}.", "{x} ! Tu as déjà travaillé {n}.", "¡{x}! Ya llevas {n}.", "{x}! Você já estudou {n}."],
 rs2:["Пора отдохнуть: посмотри в окно, попей воды и подвигайся.", "Dam olish vaqti: derazaga qara, suv ich va biroz harakat qil.", "Time for a break: look out of the window, drink some water and move about.", "Вақти истироҳат: ба тиреза нигоҳ кун, об нӯш ва каме ҳаракат кун.", "Демалатын кез: терезеге қара, су іш, сәл қозғал.", "حان وقت الراحة: انظر من النافذة واشرب الماء وتحرّك قليلًا.", "C’est l’heure de la pause : regarde par la fenêtre, bois de l’eau et bouge un peu.", "Hora de descansar: mira por la ventana, bebe agua y muévete.", "Hora da pausa: olhe pela janela, beba água e mexa-se."],
 rsY:["Отдохну", "Dam olaman", "I will take a break", "Истироҳат мекунам", "Демаламын", "سأرتاح", "Je fais une pause", "Voy a descansar", "Vou descansar"],
 rsN:["Ещё 10 минут", "Yana 10 daqiqa", "10 more minutes", "Боз 10 дақиқа", "Тағы 10 минут", "10 دقائق أخرى", "Encore 10 minutes", "10 minutos más", "Mais 10 minutos"],
 note:["Минуты считаются, только когда ребёнок что-то делает на экране. Записи хранятся на этом устройстве 62 дня.", "Daqiqalar faqat bola ekranda biror narsa qilganda hisoblanadi. Yozuvlar shu qurilmada 62 kun saqlanadi.", "Minutes count only while your child is active on the screen. Records stay on this device for 62 days.", "Дақиқаҳо танҳо вақте ҳисоб мешаванд, ки кӯдак дар экран коре мекунад. Сабтҳо дар ҳамин дастгоҳ 62 рӯз мемонанд.", "Минуттар бала экранда бірдеңе істегенде ғана саналады. Жазбалар осы құрылғыда 62 күн сақталады.", "تُحسب الدقائق فقط عندما يكون الطفل نشطًا على الشاشة. تبقى السجلات على هذا الجهاز 62 يومًا.", "Les minutes ne comptent que si l’enfant est actif à l’écran. Les données restent 62 jours sur cet appareil.", "Los minutos solo cuentan cuando el niño está activo en la pantalla. Los datos quedan 62 días en este dispositivo.", "Os minutos só contam quando a criança está ativa na tela. Os registros ficam 62 dias neste aparelho."]
};
var WD = {ru:["вс","пн","вт","ср","чт","пт","сб"], uz:["ya","du","se","ch","pa","ju","sh"], en:["Su","Mo","Tu","We","Th","Fr","Sa"], tg:["як","ду","се","чо","па","ҷу","ша"], kk:["жс","дс","сс","ср","бс","жм","сб"], ar:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"], fr:["di","lu","ma","me","je","ve","sa"], es:["do","lu","ma","mi","ju","vi","sá"], pt:["do","se","te","qu","qu","se","sá"]};
var LL = ["ru", "uz", "en", "tg", "kk", "ar", "fr", "es", "pt"];
function u(k, o){ var s = U[k][Math.max(0, LL.indexOf(A.LANG()))]; for (var x in o) s = s.replace("{" + x + "}", o[x]); return s; }
function day(d){ S.tm = S.tm || {}; d = d === undefined ? A.dayN() : d; if (!S.tm[d]){ S.tm[d] = {s:0, l:0, o:0, e:0, b:{}}; Object.keys(S.tm).forEach(function(k){ if (+k <= d - KEEPD || +k > d + 1) delete S.tm[k]; }); } return S.tm[d]; }
function got(d){ return S.tm && S.tm[d] || {s:0, l:0, o:0, e:0, b:{}}; }
/* чем сейчас занят ребёнок; пусто: не считаем */
function where(){
  var c = " " + A.app.className + " ", f = document.getElementById("boot"); if (f || !S.started) return "";
  if (/ s-par | s-setup | s-lang | s-splash /.test(c)) return "";
  if (/ gmm | gm /.test(c)) return "~gm"; if (/ s-world | s-ach /.test(c)) return "~wd"; if (/ s-qmap | sty | trd /.test(c)) return "~st";
  if (/ s-(home|subj|daily)[ -]/.test(c)) return "~ot";
  return S.subj || "~ot";
}
function tick(){
  var t = Date.now(), dt = (t - prev) / 1000; prev = t; if (document.hidden || t - act > IDLE) return;
  var w = where(); if (!w) return; dt = Math.min(dt, STEP * 2); if (!(dt > 0)) return;
  var d = day(); d.s += dt; d.b[w] = (d.b[w] || 0) + dt; unsaved += dt; if (unsaved > 55) flush(); rest();
}
function flush(){ if (unsaved > 0){ unsaved = 0; A.save(); } }
/* отдых: только на спокойном экране, не посреди урока */
function rest(){
  var lim = +S.rst || 0, d = day(); if (!lim || d.s < Math.max(lim * 60, d.rn || 0)) return;
  if (!/ s-(home|subj|map|isl|daily|world|ach|qmap)[ -]/.test(" " + A.app.className + " ") || document.querySelector(".modal,.hj-ov")) return;
  var m = document.createElement("div"); m.className = "modal"; m.dataset.nt = "1";
  var a = u("rs1", {x:A.esc(S.name), n:dur(d.s)}), b = u("rs2");
  m.innerHTML = '<div class="mbox"><img src="' + Live.hpic("h_wink") + '" alt=""><h3>' + a + '</h3><p>' + b + '</p><button class="cta" id="rsy">' + u("rsY") + '</button><button class="link" id="rsn">' + u("rsN") + '</button></div>';
  document.body.appendChild(m); Live.sfx("open"); d.rn = d.s + 600; A.say([[A.LANG(), b]]);
  m.querySelector("#rsy").onclick = function(){ Live.sfx("tap"); m.remove(); act = 0; flush(); A.home(); };
  m.querySelector("#rsn").onclick = function(){ Live.sfx("tap"); m.remove(); flush(); };
}
function dur(s){ var n = Math.round(s / 60), h = Math.floor(n / 60); return h ? u("hm", {h:h, n:n % 60}) : u("min", {n:s > 0 && !n ? 1 : n}); }
function sum(from, to){ var r = {s:0, l:0, o:0, e:0, b:{}}; for (var d = from; d <= to; d++){ var x = got(d); ["s","l","o","e"].forEach(function(k){ r[k] += x[k] || 0; }); for (var k in x.b) r.b[k] = (r.b[k] || 0) + x.b[k]; } return r; }
function secName(k){
  if (k[0] === "~") return {"~gm":"🎮 ", "~st":"📜 ", "~wd":"🏠 ", "~ot":"🗂️ "}[k] + u(k.slice(1));
  var M = A.M("S"), g = /^ie/.test(k) ? "ielts" : /^ol/.test(k) ? "oly" : k, m = M[g]; return m ? (A.icon(g) + " " + A.esc(m[0])) : "🗂️ " + u("ot");
}
function dateOf(d){ var x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - (A.dayN() - d)); return x; }
function dm(x){ return ("0" + x.getDate()).slice(-2) + "." + ("0" + (x.getMonth() + 1)).slice(-2); }
/* столбики: день за днём, справа сегодня; нажатие показывает минуты и уроки этого дня */
function bars(){
  var T = A.dayN(), n = mode, mx = 1, h = "", D = []; for (var d = T - n + 1; d <= T; d++) D.push(d); D.forEach(function(d){ mx = Math.max(mx, got(d).s); });
  D.forEach(function(d, i){ var x = got(d), dt = dateOf(d), v = x.s ? Math.max(1, Math.round(x.s / 60)) : 0; h += '<button class="rpb' + (sel === d ? " on" : "") + '" data-d="' + d + '" aria-label="' + dm(dt) + ': ' + dur(x.s) + '"><em>' + (n === 7 && v ? v : "") + '</em><i style="height:' + (x.s ? Math.max(4, Math.round(x.s / mx * 84)) : 0) + 'px"></i><small>' + (n === 7 ? WD[WD[A.LANG()] ? A.LANG() : "en"][dt.getDay()] : (n - 1 - i) % 7 === 0 ? dm(dt) : "") + '</small></button>'; });
  return '<div class="rpc n' + n + '" dir="ltr">' + h + '</div>';
}
function line(d){ var x = got(d), t = x.o + x.e; return dm(dateOf(d)) + ' · <b>' + dur(x.s) + '</b> · ' + u("les", {n:x.l}) + (t ? ' · ' + u("ok", {n:Math.round(x.o / t * 100)}) : ""); }
function body(){
  var T = A.dayN(), one = got(T), w = sum(T - 6, T), m = sum(T - 29, T), pw = sum(T - 13, T - 7), R = mode === 7 ? w : m, df = Math.round((w.s - pw.s) / 60), B = Object.keys(R.b).sort(function(a, b){ return R.b[b] - R.b[a]; }).slice(0, 6), top = B.length ? R.b[B[0]] : 1, t = R.o + R.e;
  if (!sum(T - KEEPD, T).s) return '<p class="ern2">' + u("none") + '</p>';
  return '<div class="rp3">' + [[one.s, "d1"], [w.s, "d7"], [m.s, "d30"]].map(function(x){ return '<div><b>' + dur(x[0]) + '</b><small>' + u(x[1]) + '</small></div>'; }).join("") + '</div>' +
    '<div class="seg rps">' + [[7, "w"], [30, "m"]].map(function(x){ return '<button data-rm="' + x[0] + '" class="' + (mode === x[0] ? "on" : "") + '">' + u(x[1]) + '</button>'; }).join("") + '</div>' + bars() +
    '<p class="rpl">' + (sel > T - mode && sel <= T ? line(sel) : u("les", {n:R.l}) + (t ? ' · ' + u("ok", {n:Math.round(R.o / t * 100)}) : "")) + '</p>' +
    (mode === 7 && pw.s && Math.abs(df) > 1 ? '<p class="ern2">' + u(df > 0 ? "up" : "dn", {n:dur(Math.abs(df) * 60)}) + '</p>' : "") +
    '<p class="ph">' + u("by") + '</p>' + B.map(function(k){ return '<div class="rpr"><span>' + secName(k) + '</span><small>' + dur(R.b[k]) + '</small><i style="width:' + Math.max(2, R.b[k] / top * 100) + '%"></i></div>'; }).join("");
}
/* ---------- что повторить: ошибки, одна звезда, давно не открывали ---------- */
function again(){
  var now = Date.now(), P = {}, c = typeof S.cls === "number" ? S.cls : 0;
  function put(id, p, why){ if (!P[id] || P[id].p < p) P[id] = {id:id, p:p, why:why}; }
  var E = Errs.count(); Object.keys(E).forEach(function(k){ if (E[k].w > 2) put(k, 100 + E[k].w, u("rE", {n:E[k].n})); });
  Object.keys(S.done).forEach(function(k){
    var d = S.done[k]; if (!d || !d.at || /^(qst|gm-)/.test(k) || !Errs.lesson(k)) return; var old = Math.floor((now - d.at) / 864e5);
    if (d.stars === 1) put(k, 60 - Math.min(old, 50), u("r1")); else if (old >= 21 && d.stars < 3) put(k, 5 + Math.min(old, 60) / 20, u("rO", {n:old}));
  });
  return Object.keys(P).map(function(k){ return P[k]; }).sort(function(a, b){ return b.p - a.p; }).slice(0, 5);
}
function repeat(){
  var L = again();
  return '<div class="card ercard"><b data-nt="1">🔁 ' + u("rp") + '</b>' + (L.length ? L.map(function(x){ return '<div class="erw"><span>' + Errs.name(x.id) + '<small class="rpw" data-nt="1">' + x.why + '</small></span><button class="goB" data-er="' + x.id + '" data-nt="1">' + u("go") + '</button></div>'; }).join("") : '<p class="ern2" data-nt="1">' + u("rp0") + '</p>') + '</div>';
}
function card(){ return '<div class="card ercard rpt" data-nt="1"><b>⏱️ ' + u("t") + '</b><div id="rpx">' + body() + '</div></div>' + repeat(); }
function restCard(){ return '<div class="card ercard" data-nt="1"><b>🌿 ' + u("rest") + '</b><div class="seg rps rst">' + [0, 20, 30, 45, 60].map(function(n){ return '<button data-rst="' + n + '" class="' + ((+S.rst || 0) === n ? "on" : "") + '">' + (n || u("off")) + '</button>'; }).join("") + '</div><p class="ern2">' + u("restP") + '</p><p class="ern2 sm">' + u("note") + '</p></div>'; }
function wire(){
  var x = document.getElementById("rpx"); if (!x) return;
  function on(){
    x.querySelectorAll("[data-rm]").forEach(function(b){ b.onclick = function(){ mode = +b.dataset.rm; sel = -1; Live.sfx("pop"); x.innerHTML = body(); on(); }; });
    x.querySelectorAll(".rpb").forEach(function(b){ b.onclick = function(){ sel = sel === +b.dataset.d ? -1 : +b.dataset.d; Live.sfx("tap"); x.innerHTML = body(); on(); }; });
  }
  on(); A.app.querySelectorAll("[data-rst]").forEach(function(b){ b.onclick = function(){ S.rst = +b.dataset.rst; day().rn = 0; A.save(); Live.sfx("pop"); A.app.querySelectorAll("[data-rst]").forEach(function(z){ z.classList.toggle("on", z === b); }); }; });
}
window.Rep = {init:function(a){
  A = a; S = a.S; prev = act = Date.now();
  ["pointerdown", "keydown", "touchstart"].forEach(function(e){ document.addEventListener(e, function(){ act = Date.now(); }, {capture:true, passive:true}); });
  setInterval(tick, STEP * 1000);
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ tick0(); flush(); } else prev = act = Date.now(); });
}, lesson:function(){ day().l++; }, count:function(ok){ day()[ok ? "o" : "e"]++; }, card:card, restCard:restCard, wire:wire, tick:tick, again:again, clear:function(){ delete S.tm; sel = -1; }};
/* перед уходом с экрана дописываем последние секунды */
function tick0(){ var t = Date.now(), w = where(); if (w && t - act < IDLE){ var dt = Math.min((t - prev) / 1000, STEP * 2), d = day(); if (dt > 0){ d.s += dt; d.b[w] = (d.b[w] || 0) + dt; unsaved += dt; } } prev = t; }
})();
