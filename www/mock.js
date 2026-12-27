/* Hadija & Fox Academy — Mock-экзамен IELTS: четыре части, время как на экзамене, ответы и разбор в конце. */
(function(){
"use strict";
var X = {
 ru:{pick:"Полных экзаменов: {n}, все с разными заданиями. Проходи по одному: например, один в неделю.", ex:"Экзамен", list:"Все экзамены", t:"Mock-экзамен IELTS", p:"Как на настоящем: идёт время, подсказок нет, запись звучит один раз. Ответы и разбор откроются в конце. Части можно пройти в разные дни.", min:"мин", q:"вопросов", go:"Начать", cont:"Продолжить", again:"Пройти заново", res:"Смотреть разбор", L:"4 записи", R:"3 текста", W:"2 задания", S:"3 части, ответ голосом", rL:"Сначала прочитай вопросы, потом нажми «Слушать». Каждая запись звучит только один раз. Приготовь наушники и тихое место.", rR:"60 минут на три текста. Не застревай: оставь трудный вопрос и вернись к нему позже. За неверный ответ баллы не снимают, поэтому не оставляй пустых мест.", rW:"60 минут на два задания. На Task 1 трать около 20 минут, на Task 2 около 40: он весит больше. Подсказок по словам и грамматике не будет.", rS:"Вопросы звучат голосом. Отвечай сразу, вслух и развёрнуто. На карточку в Part 2 дают минуту подумать и до двух минут говорить.",
  play:"Слушать", played:"Запись уже звучала", playing:"Запись началась", novoice:"На этом устройстве нет английского голоса, поэтому запись можно прочитать.", ans:"Отвечено", fin:"Закончить", sure:"Без ответа осталось: {n}. Закончить эту часть?", sure0:"Закончить эту часть?", yes:"Закончить", no:"Вернуться", over:"Время вышло!", score:"Верных ответов", band:"Примерно соответствует баллу", low:"ниже 5", bandN:"Оценка примерная: она посчитана по опубликованной таблице перевода, но задания наши, а не официальные. Настоящий балл ставят только на экзамене.", you:"Твой ответ", right:"Верно", none:"нет ответа", script:"Текст записи", text:"Тексты", next:"Дальше", back:"К списку частей", noband:"Балл за эту часть приложение не ставит. Сравни с примером и покажи учителю.", mine:"Твой текст", words:"слов", need:"нужно не меньше", sample:"Пример сильного ответа", crit:"Что оценивает экзаменатор", showQ:"Показать вопрос", choose:"Выбери", note:"Приложение не связано с организаторами экзамена IELTS. Все задания составлены нами.", ph:"Ответ"},
 uz:{pick:"Turli topshiriqli {n} ta to‘liq imtihon. Bittadan topshir: masalan, haftada bitta.", ex:"Imtihon", list:"Hamma imtihonlar", t:"IELTS Mock imtihoni", p:"Haqiqiysidek: vaqt ketadi, maslahat yo‘q, yozuv bir marta eshittiriladi. Javoblar va tahlil oxirida ochiladi. Qismlarni turli kunlarda topshirsa bo‘ladi.", min:"daq", q:"savol", go:"Boshlash", cont:"Davom etish", again:"Qaytadan topshirish", res:"Tahlilni ko‘rish", L:"4 ta yozuv", R:"3 ta matn", W:"2 ta topshiriq", S:"3 qism, ovozli javob", rL:"Avval savollarni o‘qi, keyin «Tinglash» ni bos. Har bir yozuv faqat bir marta eshittiriladi. Quloqchin va tinch joy tayyorla.", rR:"Uchta matnga 60 daqiqa. To‘xtab qolma: qiyin savolni qoldirib, keyin qayt. Noto‘g‘ri javob uchun ball ayrilmaydi, shuning uchun bo‘sh joy qoldirma.", rW:"Ikki topshiriqqa 60 daqiqa. Task 1 ga taxminan 20, Task 2 ga 40 daqiqa sarfla: uning og‘irligi kattaroq. So‘z va grammatika bo‘yicha maslahat bo‘lmaydi.", rS:"Savollar ovozda beriladi. Darhol, ovoz chiqarib va batafsil javob ber. Part 2 kartochkasiga bir daqiqa o‘ylash va ikki daqiqagacha gapirish beriladi.",
  play:"Tinglash", played:"Yozuv eshittirilgan", playing:"Yozuv boshlandi", novoice:"Bu qurilmada inglizcha ovoz yo‘q, shuning uchun yozuvni o‘qish mumkin.", ans:"Javob berildi", fin:"Tugatish", sure:"Javobsiz qoldi: {n}. Bu qismni tugatasanmi?", sure0:"Bu qismni tugatasanmi?", yes:"Tugatish", no:"Qaytish", over:"Vaqt tugadi!", score:"To‘g‘ri javoblar", band:"Taxminan shu ballga mos", low:"5 dan past", bandN:"Baho taxminiy: u e’lon qilingan jadval bo‘yicha hisoblangan, lekin topshiriqlar rasmiy emas, o‘zimizniki. Haqiqiy ball faqat imtihonda qo‘yiladi.", you:"Sening javobing", right:"To‘g‘ri", none:"javob yo‘q", script:"Yozuv matni", text:"Matnlar", next:"Davom etish", back:"Qismlar ro‘yxatiga", noband:"Bu qism uchun ilova ball qo‘ymaydi. Namuna bilan solishtir va o‘qituvchingga ko‘rsat.", mine:"Sening matning", words:"so‘z", need:"kamida", sample:"Kuchli javob namunasi", crit:"Imtihon oluvchi nimani baholaydi", showQ:"Savolni ko‘rsatish", choose:"Tanla", note:"Ilova IELTS imtihoni tashkilotchilari bilan bog‘liq emas. Barcha topshiriqlarni o‘zimiz tuzganmiz.", ph:"Javob"},
 en:{pick:"{n} full exams with different tasks. Take them one at a time: for example, one a week.", ex:"Exam", list:"All exams", t:"IELTS mock exam", p:"Like the real one: the clock runs, there are no hints and each recording plays once. Answers and explanations open at the end. You can take the parts on different days.", min:"min", q:"questions", go:"Start", cont:"Continue", again:"Take it again", res:"See the review", L:"4 recordings", R:"3 passages", W:"2 tasks", S:"3 parts, spoken answers", rL:"Read the questions first, then press Listen. Each recording plays only once. Find headphones and a quiet place.", rR:"60 minutes for three passages. Don’t get stuck: leave a hard question and come back. Wrong answers cost nothing, so leave no gaps.", rW:"60 minutes for two tasks. Spend about 20 minutes on Task 1 and 40 on Task 2, which carries more weight. There is no help with spelling or grammar.", rS:"You hear the questions. Answer at once, aloud and in full. For the Part 2 card you have one minute to think and up to two minutes to speak.",
  play:"Listen", played:"Already played", playing:"The recording has started", novoice:"This device has no English voice, so you can read the recording instead.", ans:"Answered", fin:"Finish", sure:"Unanswered: {n}. Finish this part?", sure0:"Finish this part?", yes:"Finish", no:"Go back", over:"Time is up!", score:"Correct answers", band:"Roughly equal to band", low:"below 5", bandN:"This is an estimate. It uses the published conversion table, but the tasks are ours, not official. Only the exam gives a real score.", you:"Your answer", right:"Correct", none:"no answer", script:"Script", text:"Passages", next:"Next", back:"Back to the parts", noband:"The app gives no score for this part. Compare with the sample and show it to a teacher.", mine:"Your text", words:"words", need:"at least", sample:"A strong sample answer", crit:"What the examiner marks", showQ:"Show the question", choose:"Choose", note:"This app is not connected with the organisers of the IELTS exam. We wrote all the tasks ourselves.", ph:"Answer"}
};
var CR = {
 W:{ru:["Ответ на задание полностью","Логика и абзацы","Словарь","Грамматика"], uz:["Topshiriqqa to‘liq javob","Mantiq va abzaslar","Lug‘at","Grammatika"], en:["Answering the whole task","Logic and paragraphs","Vocabulary","Grammar"]},
 S:{ru:["Беглость и связность","Словарь","Грамматика","Произношение"], uz:["Ravonlik va bog‘liqlik","Lug‘at","Grammatika","Talaffuz"], en:["Fluency and coherence","Vocabulary","Grammar","Pronunciation"]}
};
var PARTS = [["L","🎧","Listening",32],["R","📚","Reading",60],["W","✍️","Writing",60],["S","🗣️","Speaking",14]];
/* перевод числа верных ответов: нижние границы. Половинки стоят между опубликованными значениями */
var BAND = {L:[[39,"9"],[37,"8,5"],[35,"8"],[32,"7,5"],[30,"7"],[26,"6,5"],[23,"6"],[18,"5,5"],[16,"5"]], R:[[39,"9"],[37,"8,5"],[35,"8"],[33,"7,5"],[30,"7"],[27,"6,5"],[23,"6"],[19,"5,5"],[15,"5"]]};
window.ieBand = function(sec, n){ for (var i = 0; i < BAND[sec].length; i++) if (n >= BAND[sec][i][0]) return BAND[sec][i][1]; return ""; };

window.IEMock = function(A){
  var S = A.S, esc = A.esc, app = A.app, IE = A.IE, M = window.MOCKS[0], cur = 0, tick = 0;
  function U(k){ return (X[A.LANG()] || X[I18.isX(A.LANG()) ? "en" : "ru"])[k]; }
  /* первый экзамен хранится в S.mk, остальные в S.mks по номеру */
  function stOf(i){ if (!i) return S.mk = S.mk || {}; S.mks = S.mks || {}; return S.mks[i] = S.mks[i] || {}; }
  function st(){ return stOf(cur); }
  function use(i){ cur = window.MOCKS[i] ? i : 0; M = window.MOCKS[cur]; S.mx = cur; clips = []; MKan = null; }
  function each(sec, f){ var n = 0; M[sec].forEach(function(p, i){ (p.q || []).forEach(function(q){ f(q, n++, i); }); }); return n; }
  function right(q, v){ if (v === undefined || v === "") return false; return q.k === "gap" ? q.a.some(function(a){ return ieNorm(a) === ieNorm(v); }) : q.k === "mc" ? +v === 0 : q.k === "sel" ? +v === q.a : v === q.a; }
  function shown(q, v){ if (v === undefined || v === "") return U("none"); return q.k === "gap" ? v : q.k === "mc" || q.k === "sel" ? q.o[+v] : {T:q.k === "yn" ? "YES" : "TRUE", F:q.k === "yn" ? "NO" : "FALSE", N:"NOT GIVEN"}[v]; }
  function correct(q){ return q.k === "gap" ? q.a[0] : shown(q, q.k === "mc" ? 0 : q.a); }
  function score(sec, ans){ var n = 0; each(sec, function(q, i){ if (right(q, ans[i])) n++; }); return n; }
  function stop(){ clearInterval(tick); IE.hush(); }

  /* ---- список экзаменов ---- */
  function count(P, x){ var k = 0, n = 0; P.forEach(function(p){ p.q.forEach(function(q){ if (right(q, x.ans[n++])) k++; }); }); return k; }
  function list(){
    stop();
    A.screen("mock", A.top(U("t"), "map") + '<p class="sub">' + U("pick").replace("{n}", window.MOCKS.length) + '</p><div class="mxl">' + window.MOCKS.map(function(m, i){
      var x = expire(i ? (S.mks || {})[i] || {} : S.mk || {}), done = 0;
      var h = PARTS.map(function(p){ var y = x[p[0]] || {}; if (y.done) done++; return '<i class="' + (y.done ? "y" : y.end || y.part ? "r" : "") + '">' + p[1] + (y.done ? '<u>' + (p[0] === "L" || p[0] === "R" ? count(m[p[0]], y) : "✓") + '</u>' : "") + '</i>'; }).join("");
      return '<button class="mxb' + (done === 4 ? " full" : "") + '" data-x="' + i + '"><b>' + U("ex") + ' ' + (i + 1) + '</b><span>' + h + '</span></button>';
    }).join("") + '</div><p class="fine">' + U("note") + '</p>');
    A.wire();
    app.querySelectorAll("[data-x]").forEach(function(b){ b.onclick = function(){ Live.sfx("open"); use(+b.dataset.x); A.save(); menu(); }; });
  }
  /* ---- список частей ---- */
  /* время вышло, пока экран был закрыт: часть закончена, ответы остаются */
  function expire(x){ var ch = false; ["L", "R", "W"].forEach(function(k){ var y = x[k]; if (y && y.end && !y.done && y.end <= Date.now()){ y.done = y.end; ch = true; } }); if (ch) A.save(); return x; }
  function menu(){
    stop(); expire(st());
    A.screen("mock", '<div class="bar"><button class="back" id="bk" data-back aria-label="←">←</button><h2>' + U("ex") + ' ' + (cur + 1) + '</h2><span class="sp"></span></div><p class="sub">' + U("p") + '</p>' + PARTS.map(function(p){
      var x = st()[p[0]] || {}, run = !!x.part || x.end && !x.done, info = p[3] + ' ' + U("min") + ' · ' + U(p[0]) + (p[0] === "L" || p[0] === "R" ? ' · ' + each(p[0], function(){}) + ' ' + U("q") : "");
      var got = x.done ? (p[0] === "L" || p[0] === "R" ? '<em class="gotb">' + score(p[0], x.ans) + '/40</em>' : '<em class="gotb">✓</em>') : "";
      return '<div class="card mkc"><div class="mkh"><span>' + p[1] + '</span><div><b>' + p[2] + '</b><small>' + info + '</small></div>' + got + '</div><div class="mkb">' + (x.done ? '<button class="abtn2" data-r="' + p[0] + '">' + U("res") + '</button><button class="abtn2" data-g="' + p[0] + '">' + U("again") + '</button>' : '<button class="cta sm" data-' + (run ? "c" : "g") + '="' + p[0] + '">' + (run ? U("cont") : U("go")) + '</button>') + '</div></div>';
    }).join("") + '<p class="fine">' + U("note") + '</p>');
    document.getElementById("bk").onclick = list;
    app.querySelectorAll("[data-g]").forEach(function(b){ b.onclick = function(){ rules(b.dataset.g); }; });
    app.querySelectorAll("[data-c]").forEach(function(b){ b.onclick = function(){ if (b.dataset.c === "S") rules("S", true); else open(b.dataset.c); }; });
    app.querySelectorAll("[data-r]").forEach(function(b){ b.onclick = function(){ review(b.dataset.r); }; });
  }
  function rules(sec, more){
    var p = PARTS.filter(function(x){ return x[0] === sec; })[0], part = more && (st()[sec] || {}).part;
    A.screen("mock", '<div class="bar"><button class="back" id="bk" aria-label="←">←</button><h2>' + p[2] + '</h2><span class="sp"></span></div><div class="fox-talk">' + Live.pup("fr") + '<div class="bubble">⏱ ' + p[3] + ' ' + U("min") + '</div></div><div class="card ietips"><p>' + U("r" + sec) + '</p></div>' +
      (sec === "S" && IE.needMic() ? '<div class="card mic"><b>🎤 ' + IE.U("micT") + '</b><p>' + IE.U("micP") + '</p></div>' : "") + '<button class="cta" id="go">' + U(part ? "cont" : "go") + '</button>');
    document.getElementById("bk").onclick = menu;
    document.getElementById("go").onclick = function(){
      var b = this; b.disabled = true;
      if (sec !== "S"){ st()[sec] = {ans:{}, end:Date.now() + p[3] * 60000, tab:0, pl:{}}; A.save(); open(sec); return; }
      if (!IE.needMic()){ speaking(part); return; }
      IE.askMic("mock", function(){ if (b.isConnected) speaking(part); });
    };
  }
  function keep(said){ return said.map(function(x){ return [M.S.indexOf(x[0]), x[1], x[2], x[3]]; }); }
  /* part: ответы уже пройденных вопросов, чтобы после выхода продолжить с того же места */
  function speaking(part){ IE.play({I:{id:"ispk"}, l:{id:"mock", q:M.S, r0:part ? part.r : 0, said0:part ? part.said.map(function(x){ return [M.S[x[0]], x[1], x[2], x[3]]; }) : [], part:function(r, said){ st().S = {part:{r:r, said:keep(said)}}; A.save(); }, mock:function(said, an){ st().S = {done:Date.now(), said:keep(said)}; A.save(); clips = said.map(function(x){ return x[4] || ""; }); MKan = an; review("S"); }}}); }
  var MKan = null, clips = [];

  /* ---- экран части ---- */
  function field(q, n, v){
    var h = '<div class="mkq" data-q="' + n + '"><p><b class="qn">' + (n + 1) + '</b>' + esc(q.q).replace("___", '<span class="ibl">…</span>') + '</p>';
    if (q.k === "gap") return h + '<input class="gi" data-n="' + n + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="30" placeholder="' + U("ph") + '" aria-label="' + (n + 1) + '" value="' + esc(v || "") + '"></div>';
    if (q.k === "sel") return h + '<select class="gs" data-n="' + n + '" aria-label="' + (n + 1) + '"><option value="">' + U("choose") + '</option>' + q.o.map(function(o, i){ return '<option value="' + i + '"' + (String(v) === String(i) ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("") + '</select></div>';
    var L = q.k === "mc" ? perm(q, n).map(function(i){ return [i, q.o[i]]; }) : [["T", q.k === "yn" ? "YES" : "TRUE"], ["F", q.k === "yn" ? "NO" : "FALSE"], ["N", "NOT GIVEN"]];
    return h + '<div class="mko' + (q.k === "mc" ? "" : " t3x") + '">' + L.map(function(o){ return '<button class="iopt' + (String(v) === String(o[0]) ? " pick" : "") + '" aria-pressed="' + (String(v) === String(o[0])) + '" data-n="' + n + '" data-v="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join("") + '</div></div>';
  }
  /* порядок вариантов постоянный внутри экзамена, но верный стоит на разных местах */
  function perm(q, n){ var m = q.o.length, s = (n * 7 + 3) % m, r = []; for (var i = 0; i < m; i++) r.push((i + s) % m); if (n % 2) r.reverse(); return r; }
  function bar(x, extra){ return '<div class="mkbar"><button class="x" id="ex">✕</button><b id="clk"></b>' + (extra || "") + '<button class="cta sm" id="fin">' + U("fin") + '</button></div>'; }
  function run(sec, x){
    clearInterval(tick);
    function show(){ var e = document.getElementById("clk"); if (!e){ clearInterval(tick); return; } var s = Math.max(0, Math.ceil((x.end - Date.now()) / 1000)); e.textContent = "⏱ " + IE.mmss(s); e.classList.toggle("low", s < 300); if (!s){ clearInterval(tick); A.toast(U("over")); done(sec); } }
    tick = setInterval(show, 500); show();
  }
  function done(sec){ stop(); var x = st()[sec]; x.done = Date.now(); A.track("lesson"); A.save(); var m = document.querySelector(".modal"); if (m) m.remove(); Live.sfx("win"); review(sec); }
  function ask(sec, left){
    var d = document.createElement("div"); d.className = "modal"; d.innerHTML = '<div class="mbox"><p>' + (left ? U("sure").replace("{n}", left) : U("sure0")) + '</p><button class="cta" id="stay">' + U("no") + '</button><button class="link" id="lv">' + U("yes") + '</button></div>';
    document.body.appendChild(d); d.querySelector("#stay").onclick = function(){ d.remove(); }; d.querySelector("#lv").onclick = function(){ d.remove(); done(sec); };
  }
  function open(sec){
    var x = st()[sec]; if (!x || x.end <= Date.now()){ if (x && !x.done) done(sec); else menu(); return; }
    if (sec === "W") writing(x); else paper(sec, x);
    run(sec, x);
  }
  function paper(sec, x){
    var n0 = 0, P = M[sec][x.tab], total = each(sec, function(){}); for (var i = 0; i < x.tab; i++) n0 += M[sec][i].q.length;
    function cnt(){ var c = 0; each(sec, function(q, i){ if (x.ans[i] !== undefined && x.ans[i] !== "") c++; }); return c; }
    var src = "";
    if (sec === "R") src = '<div class="pass mkp"><h3>' + esc(P.h) + '</h3>' + P.p.map(function(t){ return '<p>' + esc(t).replace(/^([A-F])  /, "<b>$1</b>&nbsp; ") + '</p>'; }).join("") + '</div>';
    else src = '<div class="card audio">' + (IE.canEn() ? '<button class="cta sm" id="pl"' + (x.pl[x.tab] ? " disabled" : "") + '>' + (x.pl[x.tab] ? "✓ " + U("played") : "▶ " + U("play")) + '</button>' : '<p class="tipn">' + U("novoice") + '</p><div class="scr">' + P.a.map(line).join("") + '</div>') + '</div><h3 class="mkt">' + esc(P.h) + '</h3>';
    A.screen("game mk", bar(x, '<small id="cn">' + cnt() + '/' + total + '</small>') + '<div class="tabs t' + M[sec].length + '">' + M[sec].map(function(p, i){ return '<button data-t="' + i + '" class="' + (i === x.tab ? "on" : "") + '">' + (i + 1) + '</button>'; }).join("") + '</div>' + src + '<p class="mkd">' + esc(P.d) + '</p>' + P.q.map(function(q, i){ return field(q, n0 + i, x.ans[n0 + i]); }).join("") + (x.tab < M[sec].length - 1 ? '<button class="cta" id="nt">' + U("next") + '</button>' : ""));
    function put(n, v){ x.ans[n] = v; A.save(); document.getElementById("cn").textContent = cnt() + '/' + total; }
    app.querySelectorAll(".gi").forEach(function(e){ e.oninput = function(){ put(e.dataset.n, e.value.trim()); }; });
    app.querySelectorAll(".gs").forEach(function(e){ e.onchange = function(){ put(e.dataset.n, e.value); }; });
    app.querySelectorAll(".iopt").forEach(function(b){ b.onclick = function(){ b.parentNode.querySelectorAll(".iopt").forEach(function(o){ o.classList.toggle("pick", o === b); o.setAttribute("aria-pressed", o === b); }); put(b.dataset.n, b.dataset.v); }; });
    function tab(i){ x.tab = i; if (sec === "L") IE.hush(); A.save(); open(sec); }
    app.querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ if (+b.dataset.t !== x.tab) tab(+b.dataset.t); }; });
    var nt = document.getElementById("nt"); if (nt) nt.onclick = function(){ tab(x.tab + 1); };
    var pl = document.getElementById("pl"); if (pl) pl.onclick = function(){ if (x.pl[x.tab]) return; x.pl[x.tab] = 1; A.save(); pl.disabled = true; pl.textContent = "🔊 " + U("playing"); IE.voice(P.a); };
    document.getElementById("ex").onclick = menu;
    document.getElementById("fin").onclick = function(){ ask(sec, total - cnt()); };
  }
  function line(a){ return '<p><b>' + (a[0] === "m" ? "👨" : "👩") + '</b> ' + esc(a[1]) + '</p>'; }
  function wc(t){ return (String(t || "").match(/[A-Za-z0-9%£][A-Za-z0-9%£'’.,-]*/g) || []).length; }
  function writing(x){
    var T = M.W[x.tab];
    A.screen("game mk", bar(x) + '<div class="tabs t2">' + M.W.map(function(p, i){ return '<button data-t="' + i + '" class="' + (i === x.tab ? "on" : "") + '">' + p.t + '</button>'; }).join("") + '</div><div class="iq"><p>' + esc(T.q) + '</p></div>' + (T.g ? '<div class="fig ieg">' + T.g + '</div>' : "") + '<textarea id="wt" rows="14" autocapitalize="sentences" autocorrect="off" spellcheck="false" aria-label="' + T.t + '"></textarea><p class="wc" id="wc"></p>');
    var t = document.getElementById("wt"); t.value = x.ans[x.tab] || "";
    function c(){ document.getElementById("wc").textContent = wc(t.value) + " " + U("words") + " · " + U("need") + " " + T.min; }
    t.oninput = function(){ x.ans[x.tab] = t.value.slice(0, 9000); A.save(); c(); }; c();
    app.querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ x.tab = +b.dataset.t; A.save(); open("W"); }; });
    document.getElementById("ex").onclick = menu;
    document.getElementById("fin").onclick = function(){ ask("W", 0); };
  }

  /* ---- разбор ---- */
  function review(sec){
    var x = st()[sec], p = PARTS.filter(function(y){ return y[0] === sec; })[0], h = '<div class="bar"><button class="back" id="bk" aria-label="←">←</button><h2>' + p[2] + '</h2><span class="sp"></span></div>';
    if (sec === "L" || sec === "R"){
      var n = score(sec, x.ans), b = ieBand(sec, n); if (A.LANG() === "en") b = b.replace(",", ".");
      h += '<div class="card c"><p>' + U("score") + '</p><p class="big">' + n + ' / 40</p><p>' + U("band") + ' <b>' + (b || U("low")) + '</b></p><small>' + U("bandN") + '</small></div>';
      M[sec].forEach(function(P, i){
        h += '<details class="card dts"><summary>' + (sec === "L" ? U("script") : U("text")) + ' ' + (i + 1) + '</summary><div class="scr tall">' + (sec === "L" ? P.a.map(line).join("") : P.p.map(function(t){ return '<p>' + esc(t) + '</p>'; }).join("")) + '</div></details>';
        each(sec, function(q, j, k){ if (k !== i) return; var ok = right(q, x.ans[j]); h += '<div class="rvq ' + (ok ? "y" : "n") + '"><p><b class="qn">' + (j + 1) + '</b>' + esc(q.q).replace("___", "…") + '</p><p>' + (ok ? "✅ " + esc(shown(q, x.ans[j])) : "❌ " + U("you") + ": " + esc(shown(q, x.ans[j])) + '<br><b>' + U("right") + ": " + esc(correct(q)) + '</b>') + '</p>' + (q.e ? '<small>“' + esc(q.e) + '”</small>' : "") + '</div>'; });
      });
    } else {
      h += '<div class="card"><p>' + U("noband") + '</p><b>' + U("crit") + '</b><ul class="crl">' + (CR[sec][A.LANG()] || CR[sec][I18.isX(A.LANG()) ? "en" : "ru"]).map(function(c){ return '<li>' + c + '</li>'; }).join("") + '</ul></div>';
      if (sec === "W") M.W.forEach(function(T, i){ h += '<h3 class="mkt">' + T.t + '</h3><div class="card smp"><b>' + U("mine") + ' · ' + wc(x.ans[i]) + ' ' + U("words") + '</b><p>' + (esc(x.ans[i] || "") || U("none")) + '</p></div><div class="card smp"><b>' + U("sample") + '</b><p>' + esc(T.m) + '</p></div>'; });
      else x.said.forEach(function(s, k){ var q = M.S[s[0]]; h += '<h3 class="mkt">' + esc(q.q) + '</h3>' + IE.clip(clips[k]) + (MKan ? MKan(s[1], s[2], s[3]) : '<div class="card smp"><p>' + (esc(s[1]) || U("none")) + '</p></div>') + IE.sample(q); });
    }
    A.screen("mock", h + '<button class="cta" id="ok">' + U("back") + '</button>');
    document.getElementById("bk").onclick = document.getElementById("ok").onclick = menu;
  }
  function start(n){ if (n === "back") n = S.mx || 0; if (typeof n === "number"){ use(n); menu(); } else list(); }
  start.review = review; start.open = open; return start;
};
})();
