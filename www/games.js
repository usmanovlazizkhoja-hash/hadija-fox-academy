/* Hadija & Fox Academy — мини-игры: шарики, река, поезд, пары, корзинки.
   Задания берутся из тех же уроков (Quest.fromGen), здесь только способ ответить. Времени и проигрыша нет.
   Урок математики тоже можно пройти игрой: тогда результат идёт в сам урок. Тексты: [ru, uz, en, tg, kk, ar, fr, es, pt]. */
(function(){
"use strict";
var A, S;
var U = {
 name:["Мини-игры", "Mini o‘yinlar", "Mini games", "Бозичаҳо", "Шағын ойындар", "ألعاب صغيرة", "Mini-jeux", "Minijuegos", "Minijogos"],
 sub:["Лови, прыгай, собирай", "Tut, sakra, yig‘", "Catch, jump, collect", "Дошт, ҷаҳ, ҷамъ кун", "Ұста, секір, жина", "التقط واقفز واجمع", "Attrape, saute, range", "Atrapa, salta, junta", "Pegue, pule, junte"],
 pick:["Во что сыграем?", "Nima o‘ynaymiz?", "What shall we play?", "Чӣ бозӣ мекунем?", "Не ойнаймыз?", "ماذا نلعب؟", "On joue à quoi ?", "¿A qué jugamos?", "Vamos brincar de quê?"],
 as:["Пройти игрой", "O‘yin qilib o‘tish", "Play it as a game", "Бо бозӣ гузаштан", "Ойынмен өту", "العبه كلعبة", "Faire en jouant", "Hacerlo jugando", "Fazer brincando"],
 bal:["Шарики", "Sharlar", "Balloons", "Пуфакҳо", "Шарлар", "البالونات", "Les ballons", "Globos", "Balões"],
 balS:["Лопни шарик с верным ответом", "To‘g‘ri javobli sharni yor", "Pop the balloon with the right answer", "Пуфаки ҷавоби дурустро каф", "Дұрыс жауабы бар шарды жар", "فرقع البالون ذا الجواب الصحيح", "Éclate le ballon qui a la bonne réponse", "Explota el globo con la respuesta correcta", "Estoure o balão com a resposta certa"],
 riv:["Через реку", "Daryo orqali", "Across the river", "Аз дарё гузар", "Өзеннен өту", "عبور النهر", "Traverse la rivière", "Cruza el río", "Atravesse o rio"],
 rivS:["Веди Fox по верным камням", "Fox’ni to‘g‘ri toshlardan olib o‘t", "Lead Fox over the right stones", "Fox-ро аз сангҳои дуруст гузарон", "Fox-ты дұрыс тастармен өткіз", "قُد Fox فوق الأحجار الصحيحة", "Guide Fox sur les bonnes pierres", "Guía a Fox por las piedras correctas", "Leve Fox pelas pedras certas"],
 tra:["Поезд чисел", "Sonlar poyezdi", "Number train", "Қатораи ададҳо", "Сандар пойызы", "قطار الأعداد", "Le train des nombres", "El tren de los números", "O trem dos números"],
 traS:["Прицепи вагоны от меньшего к большему", "Vagonlarni kichigidan kattasiga ula", "Hook the wagons from smallest to largest", "Вагонҳоро аз хурд ба калон пайваст кун", "Вагондарды кішісінен үлкеніне қарай тірке", "اربط العربات من الأصغر إلى الأكبر", "Accroche les wagons du plus petit au plus grand", "Engancha los vagones de menor a mayor", "Engate os vagões do menor para o maior"],
 traH:["Найди самое маленькое число из оставшихся.", "Qolganlardan eng kichik sonni top.", "Find the smallest number that is left.", "Аз боқимондаҳо адади хурдтаринро ёб.", "Қалғандарынан ең кіші санды тап.", "ابحث عن أصغر عدد متبقٍّ.", "Trouve le plus petit nombre qui reste.", "Busca el número más pequeño que queda.", "Ache o menor número que sobrou."],
 par:["Найди пару", "Juftini top", "Find the pair", "Ҷуфташро ёб", "Жұбын тап", "ابحث عن الزوج", "Trouve la paire", "Busca la pareja", "Ache o par"],
 parS:["Открой пример и его ответ или картинку и слово", "Misol va javobini yoki rasm va so‘zni och", "Turn over an example and its answer, or a picture and its word", "Мисол ва ҷавобаш ё расм ва калимаро кушо", "Мысал мен жауабын немесе сурет пен сөзді аш", "اقلب عملية وجوابها، أو صورة وكلمتها", "Retourne un calcul et son résultat, ou une image et son mot", "Voltea una cuenta y su resultado, o un dibujo y su palabra", "Vire uma conta e seu resultado, ou uma figura e sua palavra"],
 bas:["Корзинки", "Savatlar", "Baskets", "Сабадҳо", "Себеттер", "السلال", "Les paniers", "Cestas", "Cestas"],
 basS:["Перетащи карточку в нужную корзинку", "Kartani kerakli savatga tashla", "Drag the card into the right basket", "Кортро ба сабади лозима каш", "Картаны керекті себетке сүйре", "اسحب البطاقة إلى السلة المناسبة", "Glisse la carte dans le bon panier", "Arrastra la tarjeta a la cesta correcta", "Arraste o cartão para a cesta certa"],
 even:["чётные", "juft", "even", "ҷуфт", "жұп", "زوجي", "pairs", "pares", "pares"],
 odd:["нечётные", "toq", "odd", "тоқ", "тақ", "فردي", "impairs", "impares", "ímpares"],
 yes:["верно", "to‘g‘ri", "true", "дуруст", "дұрыс", "صحيح", "vrai", "verdadero", "verdadeiro"],
 no:["неверно", "noto‘g‘ri", "false", "нодуруст", "бұрыс", "خطأ", "faux", "falso", "falso"],
 less:["меньше {n}", "{n} dan kichik", "less than {n}", "аз {n} хурд", "{n} санынан кіші", "أصغر من {n}", "moins de {n}", "menos de {n}", "menos de {n}"],
 more:["больше {n}", "{n} dan katta", "more than {n}", "аз {n} калон", "{n} санынан үлкен", "أكبر من {n}", "plus de {n}", "más de {n}", "mais de {n}"],
 div:["делятся на {n}", "{n} ga bo‘linadi", "divisible by {n}", "ба {n} тақсим мешавад", "{n} санына бөлінеді", "يقبل القسمة على {n}", "divisibles par {n}", "divisibles entre {n}", "divisíveis por {n}"],
 ndiv:["не делятся на {n}", "{n} ga bo‘linmaydi", "not divisible by {n}", "ба {n} тақсим намешавад", "{n} санына бөлінбейді", "لا يقبل القسمة على {n}", "non divisibles par {n}", "no divisibles entre {n}", "não divisíveis por {n}"],
 ani:["животные", "hayvonlar", "animals", "ҳайвонҳо", "жануарлар", "حيوانات", "animaux", "animales", "animais"],
 eat:["еда", "ovqat", "food", "хӯрок", "тағам", "طعام", "nourriture", "comida", "comida"],
 try:["Почти! Попробуй ещё.", "Oz qoldi! Yana urinib ko‘r.", "Almost! Try again.", "Қариб! Боз кӯшиш кун.", "Сәл қалды! Тағы байқап көр.", "اقتربت! حاول مرة أخرى.", "Presque ! Essaie encore.", "¡Casi! Prueba otra vez.", "Quase! Tente de novo."],
 wow:["Отлично!", "Ajoyib!", "Great!", "Олӣ!", "Тамаша!", "رائع!", "Super !", "¡Genial!", "Ótimo!"]
};
function u(k, n){ var s = U[k][I18.ix(A.LANG())]; return n === undefined ? s : s.replace("{n}", n); }
function $(i){ return document.getElementById(i); }
function esc(s){ return A.esc(String(s)); }
function R(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function rnd(a){ return a[R(0, a.length - 1)]; }
function all(q){ return [].slice.call(A.app.querySelectorAll(q)); }
var K = [["bal", "🎈", "#ff8fb1"], ["riv", "🦊", "#4bb3ea"], ["bas", "🧺", "#e8a04a"], ["tra", "🚂", "#7bcf66"], ["par", "🎴", "#a78bf0"]];
function lang(){ window.LANG = A.LANG(); }
function menu(){
  lang(); A.screen("subj gmm", A.top(u("name"), "home") + '<div data-nt="1"><p class="lbl gml">' + u("pick") + '</p>' + K.map(function(k){ var d = S.done["gm-" + k[0]]; return '<button class="gmc" data-k="' + k[0] + '" style="--c:' + k[2] + '"><span class="gmi">' + k[1] + '</span><b>' + u(k[0]) + '</b><small>' + u(k[0] + "S") + '</small><em>' + (d ? "★★★".slice(0, d.stars) : "▶") + '</em></button>'; }).join("") + '</div>');
  A.wire(); all(".gmc").forEach(function(b){ b.onclick = function(){ Live.sfx("open"); play(b.dataset.k); }; });
}
function say(t){ if (S.snd && t && A.H && A.H.canSay && A.H.canSay(A.LANG(), t)) A.say([[A.LANG(), t]]); }
/* id: урок, который проходим игрой; без него задания разные, по классу */
function play(kind, id){
  var X = id ? A.lesson(id) : null, lv = id ? A.mLevel(id) : 0, n = id ? 10 : 8, i = 0, ok = 0, sc = 0, hp = 0, off = 0, row = 0, bad = 0, was = {}, miss, busy;
  function leave(){ Live.sfx("tap"); if (X) A.isl(X.I.id); else menu(); }
  function frame(q, field, cls){
    A.screen("game mgame sty gm " + (cls || ""), '<div class="gbar"><button class="x" id="ex" aria-label="✕">✕</button><button class="snd" id="snd">' + (S.snd ? "🔊" : "🔇") + '</button><span class="gprog"><i style="width:' + Math.round(i / n * 100) + '%"></i></span><small>' + Math.min(n, i + 1) + '/' + n + '</small></div>' + q + '<div class="gf ' + (cls || "") + '">' + field + '</div><p class="hint" data-nt="1"></p>', i > 0);
    $("ex").onclick = leave; $("snd").onclick = function(){ S.snd = !S.snd; A.save(); this.textContent = S.snd ? "🔊" : "🔇"; Live.music(true, true); }; Live.sky(X ? X.I.id : "adv"); miss = 0; busy = false;
  }
  function tell(m, bd){ var h = A.app.querySelector(".hint"); if (!h) return; h.className = "hint on" + (bd ? "" : " yes"); h.innerHTML = '<img src="' + Live.hpic(bd ? "h_think" : "h_laugh") + '" alt=""><span>' + esc(m) + '</span>'; }
  function wrong(m){ miss++; A.count(false); Live.sfx("no"); if (miss < 2 && window.Vox && Vox.has(A.LANG(), u("try"))) say(u("try")); tell(m || u("try"), true); }
  function good(el){ busy = true; A.count(!miss); A.cheer(!miss); if (!miss){ ok++; sc++; row++; bad = 0; } else { hp++; sc += miss < 2 ? .6 : .4; row = 0; bad++; } if (row >= 3){ row = 0; if (lv + off < 5) off++; } if (bad >= 2){ bad = 0; if (lv + off > 1) off--; } if (el) Live.burstAt(el, ["⭐", "✨", "💛"], 12, 100); i++; }
  function next(f, ms){ A.later(function(){ if (i >= n) end(); else f(); }, ms || 1000); }
  function end(){
    var r = {back:function(){ if (X) A.isl(X.I.id); else menu(); }, again:function(){ play(kind, id); }}, note = "", p = Math.round(ok / n * 100);
    if (X){ var nl = p >= 70 ? Math.min(5, Math.max(lv + 1, lv + off)) : Math.max(1, Math.min(5, lv + off)); if (nl !== lv){ S.mlv[id] = nl; if (nl > lv) note = "🚀 " + A.M("lvlUp").replace("{l}", nl); }
      A.reward({l:X.l, I:X.I, i:X.i, j:X.j, sb:X.sb, math:X.math, oly:X.oly, again:r.again}, ok, n, null, note, null, sc, hp); return; }
    var l = {id:"gm-" + kind, L:[]}; A.reward({l:l, I:{id:"adv", L:[l]}, i:0, j:0, story:true, back:r.back, again:r.again}, ok, n, null, "", null, sc, hp);
  }
  function task(){
    var t, g = 0, key; do { t = id ? Quest.fromGen(id, Math.max(1, Math.min(5, lv + off))) : Quest.any(off); key = t && t.q + (t.x || "") + t.o[t.a] + (t.svg || "").length; } while (g++ < 60 && (!t || !fit(t) || was[key])); lang(); if (!t || !fit(t)) return Quest.fromGen("m-addsub", 2); was[key] = 1; window.__gt = t; return t;
  }
  function ask(t){ var h = t.svg && !/qem/.test(t.svg); return '<div' + (t.kn ? ' data-nt="1"' : "") + ' class="mq word gq' + (t.big ? " big" : "") + '">' + (t.svg ? '<div class="' + (h ? "fig qfg" : "gem") + '">' + t.svg + '</div>' : "") + '<p>' + esc(t.q) + '</p></div>'; }
  function errOf(t, j){ Errs.add(t.id, t.q, t.o[j], t.o[t.a], !!t.svg); if (miss > 1 || t.o.length < 3) return Quest.u("show"); var y = t.raw && t.v ? Why.find(t.raw, +t.v[j], +t.v[t.a]) : null; return y ? Why.say(y, A.LANG()) : t.h ? I18.deep(t.h) : u("try"); }
  /* ---------- шарики ---------- */
  function bal(){
    var t = task(), C = ["#ff6b8a", "#4a9ff0", "#3cc27a", "#ffa62b", "#a07bf0"], c0 = R(0, 4), m = t.o.length;
    frame(ask(t), '<i class="gcl a"></i><i class="gcl b"></i>' + t.o.map(function(o, j){ return '<button class="gb" data-v="' + j + '" style="--c:' + C[(j + c0) % 5] + ';left:' + (100 / m * (j + .5)) + '%;--d:-' + (R(0, 40) / 10) + 's;--t:' + (R(38, 56) / 10) + 's;--y:' + (12 + (j * 37 + c0 * 11) % 26) + '%"' + (t.kn ? ' data-nt="1"' : "") + '><span dir="ltr">' + esc(o) + '</span></button>'; }).join(""), "bal m" + m + sm(t));
    all(".gb").forEach(function(b){ b.onclick = function(){
      if (busy || b.classList.contains("off")) return; var j = +b.dataset.v;
      if (j !== t.a){ wrong(); tell(errOf(t, j), true); b.classList.add("off"); if (miss > 1 || m < 3) all(".gb")[t.a].classList.add("glow"); return; }
      good(b); if (t.say) A.say(t.say); if (miss) Errs.ok(t.id, t.q); b.classList.add("pop"); all(".gb").forEach(function(x){ if (x !== b) x.classList.add("up"); }); next(bal, 1150);
    }; });
  }
  /* ---------- через реку ---------- */
  function riv(){
    var t = task(), m = t.o.length;
    frame(ask(t), '<i class="grw"></i><i class="grw b"></i>' + (i === n - 1 ? '<i class="gbk"><b>🏁</b></i>' : "") + '<i class="gst0"></i>' + t.o.map(function(o, j){ return '<button class="gst" data-v="' + j + '" style="left:' + (100 / m * (j + .5)) + '%;top:' + (i === n - 1 ? 34 : 24 + (j + i) % 2 * 13) + '%"' + (t.kn ? ' data-nt="1"' : "") + '><span dir="ltr">' + esc(o) + '</span></button>'; }).join("") + '<span class="gfx">' + Live.pup("fh") + '</span>', "riv m" + m + sm(t) + (i ? " in" : ""));
    all(".gst").forEach(function(b){ b.onclick = function(){
      if (busy || b.classList.contains("off")) return; var j = +b.dataset.v;
      if (j !== t.a){ wrong(); tell(errOf(t, j), true); b.classList.add("off"); if (miss > 1 || m < 3) all(".gst")[t.a].classList.add("glow"); return; }
      var f = A.app.querySelector(".gfx"); f.classList.add("go"); f.style.left = b.style.left; f.style.bottom = (100 - parseFloat(b.style.top) - 6) + "%"; Live.sfx("pop"); good(b); if (t.say) A.say(t.say); if (miss) Errs.ok(t.id, t.q); next(riv, 1200);
    }; });
  }
  /* ---------- поезд: пять вагонов по порядку ---------- */
  function cars(){
    var b = Quest.band(), o = Math.max(0, Math.min(3, (S.gtr || 0))), L = [], f, g = 0;
    var F = [
      [function(){ var a = R(1, 10 + o * 15); return [a, a]; }, function(){ var a = R(1, 9), c = R(1, 9); return [a + " + " + c, a + c]; }],
      [function(){ var a = R(10, 300 + o * 900); return [a, a]; }, function(){ var a = R(2, 9), c = R(2, 9); return [a + " × " + c, a * c]; }, function(){ var a = R(30, 99), c = R(5, 29); return [a + " − " + c, a - c]; }],
      [function(){ var d = rnd([10, 100]), a = R(1, 6 * d); return [String(a / d), a / d]; }, function(){ var c = rnd([2, 3, 4, 5, 6, 8]), a = R(1, c - 1); return [a + "/" + c, a / c]; }, function(){ var a = R(3, 12), c = R(3, 9); return [a + " × " + c, a * c]; }],
      [function(){ var a = R(-20, 20); return [String(a), a]; }, function(){ var a = R(2, 6), c = R(2, 3); return [a + (c === 2 ? "²" : "³"), Math.pow(a, c)]; }, function(){ var a = R(2, 12); return ["√" + a * a, a]; }, function(){ var a = R(-9, 9), c = R(-9, 9); return [a + " + " + (c < 0 ? "(" + c + ")" : c), a + c]; }]
    ][b]; f = rnd(F);
    while (L.length < 5 && g++ < 300){ var z = b === 3 && g % 2 ? rnd(F)() : f(); if (!L.some(function(x){ return Math.abs(x[1] - z[1]) < 1e-9; })) L.push(z); }
    return L.map(function(x){ return [A.LANG() === "en" ? String(x[0]).replace(/-/g, "−") : String(x[0]).replace(/-/g, "−").replace(".", ","), x[1]]; });
  }
  function tra(){
    var L = cars(), P = L.slice().sort(function(a, b){ return a[1] - b[1]; }), k = 0, C = ["#ff8a5c", "#4a9ff0", "#3cc27a", "#ffb21e", "#a07bf0"]; window.__gt = {tra:P};
    function car(t, c, x){ return '<span class="gwg" style="--c:' + c + '"' + (x || "") + '><b dir="ltr"' + (String(t).length > 6 ? ' class="s"' : "") + '>' + esc(t) + '</b></span>'; }
    frame('<div class="mq word gq" data-nt="1"><p>' + u("traS") + '</p></div>', '<i class="gcl a"></i><div class="grl" data-nt="1" dir="ltr"><span class="glc">' + LOCO + '</span></div><div class="gyd" data-nt="1" dir="ltr">' + L.map(function(x, j){ return '<button class="gw" data-v="' + j + '">' + car(x[0], C[j]) + '</button>'; }).join("") + '</div>', "tra");
    all(".gw").forEach(function(b){ b.onclick = function(){
      if (busy || b.classList.contains("off")) return; var j = +b.dataset.v;
      if (L[j][1] !== P[k][1]){ wrong(u("traH")); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); if (miss > 1) all(".gw").forEach(function(x){ x.classList.toggle("glow", L[+x.dataset.v][1] === P[k][1]); }); return; }
      b.classList.remove("glow"); b.classList.add("off"); Live.sfx("pop"); k++; A.app.querySelector(".grl").insertAdjacentHTML("beforeend", car(L[j][0], C[j])); 
      if (k === 5){ good(A.app.querySelector(".glc")); Live.sfx("open"); A.app.querySelector(".grl").classList.add("go"); next(tra, 1900); }
    }; });
  }
  /* ---------- найди пару ---------- */
  function par(){
    var b = Quest.band(), m = b < 1 ? 4 : 6, eng = id ? false : Math.random() < .5, P = [], g = 0, open = null, left, seen = {};
    while (P.length < m && g++ < 400){
      var t = eng ? Quest.eng() : Quest.fromGen(rnd(b < 1 ? ["m-addsub", "m-ten"] : b < 2 ? ["m-addsub", "m-table"] : ["m-table", "m-addsub", "m-table", "s-pow"]), b < 1 ? 1 : R(1, 4)); if (!t) continue; if (!eng && (!t.raw || !t.big || t.q.length > 13 || /\?.*=/.test(t.q))) continue;
      var a = eng ? t.svg : esc(t.q.replace(/\s*=\s*\?$/, "")), c = t.o[t.a]; if (P.some(function(x){ return x[0] === a || x[1] === c; })) continue; P.push([a, c]);
    }
    if (P.length < m){ eng = true; } lang(); n = m; left = m;
    var D = []; P.forEach(function(p, j){ D.push([j, p[0], 1], [j, p[1], 0]); }); D = A.shuffle(D); window.__gt = {par:D.map(function(x){ return x[0]; })};
    frame('<div class="mq word gq" data-nt="1"><p>' + u("parS") + '</p></div>', '<div class="gpr c' + m + '" data-nt="1" dir="ltr">' + D.map(function(d, j){ return '<button class="gp" data-j="' + j + '" aria-label="' + (j + 1) + '"><span class="in"><i class="bk">' + BACK + '</i><i class="fr' + (d[2] ? " q" : "") + '">' + d[1] + '</i></span></button>'; }).join("") + '</div>', "par");
    all(".gp").forEach(function(x){ x.onclick = function(){
      var d = D[+x.dataset.j]; if (busy || x.classList.contains("on")) return; x.classList.add("on"); Live.sfx("tap"); if (eng && !d[2]) A.say(d[1]);
      if (!open){ open = x; return; } var y = open, e = D[+y.dataset.j]; open = null;
      if (e[0] === d[0]){ miss = 0; if (seen["m" + d[0]] > 1){ hp++; sc += .6; } else { ok++; sc++; } i++; A.count(true); A.cheer(true); [x, y].forEach(function(z){ z.classList.add("ok"); Live.burstAt(z, ["⭐", "✨"], 7, 70); }); A.app.querySelector(".gprog i").style.width = i / n * 100 + "%"; A.app.querySelector(".gbar small").textContent = i + "/" + n; if (!--left){ busy = true; next(par, 1300); } return; }
      /* ошибкой считается только карта, которую уже открывали дважды */
      seen["c" + x.dataset.j] = 1 + (seen["c" + x.dataset.j] || 0); seen["c" + y.dataset.j] = 1 + (seen["c" + y.dataset.j] || 0); if (seen["c" + x.dataset.j] > 2) seen["m" + d[0]] = 2; if (seen["c" + y.dataset.j] > 2) seen["m" + e[0]] = 2;
      busy = true; A.later(function(){ x.classList.remove("on"); y.classList.remove("on"); busy = false; }, 1100);
    }; });
  }
  /* ---------- корзинки: перетащить или нажать на корзинку ---------- */
  var RL = null;
  function rules(){
    var b = Quest.band(), W = {}, L = [];
    ISL.forEach(function(I){ I.L.forEach(function(l){ if (/^(w1|w2|zo1|zo2)$/.test(l.id)) l.w.forEach(function(w){ (W.a = W.a || []).push(w); }); if (/^(w3|w4|fo1|fo2)$/.test(l.id)) l.w.forEach(function(w){ (W.e = W.e || []).push(w); }); }); });
    var par2 = [u("even"), u("odd"), function(s){ var a = 2 * R(1, b < 1 ? 9 : 49) + s; return a; }], c = b < 1 ? 10 : 100, cmp = [u("less", c), u("more", c), function(s){ if (b < 1) return s ? R(11, 20) : R(1, 9); var x = R(2, 9) * 10 + R(1, 9); if (!s && x > 95) x -= 10; var y = s ? R(101 - x, 99) : R(3, Math.max(4, 99 - x)); return s ? x + " + " + y : x + " + " + y; }];
    var words = [u("ani"), u("eat"), function(s){ var w = rnd(s ? W.e : W.a); return {t:w[1], e:w[0]}; }], k = rnd([3, 4, 9]), dv = [u("div", k), u("ndiv", k), function(s){ var a = k * R(3, 12); return s ? a + R(1, k - 1) : a; }];
    var tf = [u("yes"), u("no"), function(s){ var x, y, a, d = s ? rnd([1, -1, 2, 10]) : 0; if (b < 1){ x = R(2, 9); y = R(2, 9); return x + " + " + y + " = " + Math.max(1, x + y + (s ? rnd([1, -1, 2]) : 0)); } if (b < 3){ x = R(3, 9); y = R(3, 9); return x + " × " + y + " = " + (x * y + d); } x = R(-9, 9) || 4; y = R(-9, 9) || -5; a = x * y + d; return x + " · " + (y < 0 ? "(" + y + ")" : y) + " = " + a; }];
    var sg = [u("less", 0), u("more", 0), function(s){ var x = R(2, 15), y = R(1, 9); return s ? (Math.random() < .5 ? -x + " + " + (x + y) : (x + y) + " − " + x) : (Math.random() < .5 ? x + " − " + (x + y) : -(x + y) + " + " + x); }], hf = [u("less", "½"), u("more", "½"), function(s){ var q = R(5, 12), p = s ? R(Math.floor(q / 2) + 1, q - 1) : R(1, Math.ceil(q / 2) - 1); return p + "/" + q; }];
    L = [[par2, cmp, words, tf], [par2, cmp, words, tf, dv], [dv, hf, tf, words], [sg, dv, tf, hf]][b]; return A.shuffle(L).slice(0, 2);
  }
  function bas(){
    RL = RL || rules(); n = 12; var Q = RL[i < 6 ? 0 : 1], s = R(0, 1), v, g = 0; do { v = Q[2](s); } while (was[v.t || v] && g++ < 30); was[v.t || v] = 1; var tx = String(v.t || v).replace(/-/g, "−"); window.__gt = {bas:s, tx:tx, r:Q[0]};
    frame('<div class="mq word gq" data-nt="1"><p>' + u("basS") + '</p></div>', '<div class="gbs" data-nt="1" dir="ltr">' + [0, 1].map(function(j){ return '<button class="gk" data-v="' + j + '">' + BASK(j ? "#4a9ff0" : "#ff8a5c") + '<b>' + esc(Q[j]) + '</b></button>'; }).join("") + '</div><div class="gcd" id="cd" data-nt="1" dir="ltr">' + (v.e && Quest.band() < 1 ? '<i>' + v.e + '</i>' : "") + '<b>' + esc(tx) + '</b></div>', "bas");
    var cd = $("cd"), x0 = 0, y0 = 0, dr = false, B = all(".gk"); if (v.t) A.later(function(){ A.say(v.t); }, 250);
    function drop(j){
      if (busy) return; cd.style.transition = "transform .3s";
      if (j !== s){ wrong(); if (v.e && miss < 2 && !cd.querySelector("i")) cd.insertAdjacentHTML("afterbegin", "<i>" + v.e + "</i>"); cd.style.transform = ""; if (miss > 1) B[s].classList.add("glow"); return; }
      var z = B[j].getBoundingClientRect(), c = cd.getBoundingClientRect(), m = /translate\(([-\d.]+)px,\s*([-\d.]+)px/.exec(cd.style.transform) || [0, 0, 0]; cd.style.transform = "translate(" + (+m[1] + z.left + z.width / 2 - c.left - c.width / 2) + "px," + (+m[2] + z.top + z.height * .45 - c.top - c.height / 2) + "px) scale(.3)"; cd.style.opacity = 0; B[j].classList.add("yum"); good(B[j]); next(bas, 850);
    }
    function hit(e){ return B.map(function(k){ var z = k.getBoundingClientRect(); return e.clientX > z.left - 12 && e.clientX < z.right + 12 && e.clientY > z.top - 34 && e.clientY < z.bottom + 20; }).indexOf(true); }
    cd.onpointerdown = function(e){ if (busy) return; dr = true; x0 = e.clientX; y0 = e.clientY; cd.style.transition = "none"; cd.classList.add("up"); try { cd.setPointerCapture(e.pointerId); } catch(x){} e.preventDefault(); };
    cd.onpointermove = function(e){ if (!dr) return; cd.style.transform = "translate(" + (e.clientX - x0) + "px," + (e.clientY - y0) + "px) scale(1.06)"; var h = hit(e); B.forEach(function(k, j){ k.classList.toggle("ov", j === h); }); };
    cd.onpointerup = cd.onpointercancel = function(e){ if (!dr) return; dr = false; cd.classList.remove("up"); B.forEach(function(k){ k.classList.remove("ov"); }); var h = e.type === "pointerup" ? hit(e) : -1; if (h < 0){ cd.style.transition = "transform .3s"; cd.style.transform = ""; } else drop(h); };
    B.forEach(function(k, j){ k.onclick = function(){ drop(j); }; });
  }
  if (kind === "tra") n = 4; if (id) S.mlv = S.mlv || {};
  ({bal:bal, riv:riv, tra:tra, par:par, bas:bas})[kind](); A.later(function(){ if (kind !== "bas") say(u(kind + "S")); }, 300);
}
/* помещается ли задание на шарик: короткие ответы, короткий вопрос */
function sm(t){ var n = Math.max.apply(null, t.o.map(function(x){ return x.length; })); return n > 6 ? " sm" : n > 4 ? " md" : ""; }
function fit(t){ return t.q.length < 120 && t.o.length > 1 && t.o.length < 5 && t.o.every(function(x){ return x.length <= (t.o.length > 3 ? 7 : 9); }); }
/* есть ли смысл предлагать урок игрой: пробуем составить несколько заданий */
function can(id){ var g = 0, k = 0; for (; g < 8; g++){ var t = Quest.fromGen(id, A.mLevel(id)); if (t && fit(t)) k++; } window.LANG = A.LANG(); return k > 3; }
var LOCO = '<svg viewBox="0 0 96 70" aria-hidden="true"><path d="M10 44h56V26H40V8H12z" fill="#ef5b5b"/><rect x="18" y="14" width="16" height="16" rx="3" fill="#bfe9ff"/><path d="M66 44V30q18 0 20 14z" fill="#d9434f"/><rect x="56" y="10" width="11" height="17" rx="2" fill="#4a5672"/><rect x="53" y="6" width="17" height="6" rx="3" fill="#2b3550"/><path d="M6 44h82v8H6z" fill="#2b3550"/><g fill="#4a5672" stroke="#ffd35a" stroke-width="4"><circle cx="24" cy="55" r="10"/><circle cx="50" cy="55" r="10"/><circle cx="74" cy="57" r="8"/></g></svg>';
var BACK = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 16l8 8h16l8 -8v20q0 14 -16 16q-16 -2 -16 -16z" fill="#ffffff55"/><circle cx="24" cy="34" r="3" fill="#fff"/><circle cx="36" cy="34" r="3" fill="#fff"/><path d="M27 41h6l-3 4z" fill="#fff"/></svg>';
function BASK(c){ return '<svg viewBox="0 0 120 84" aria-hidden="true"><path d="M22 34Q60 -22 98 34" fill="none" stroke="#9a6234" stroke-width="7"/><path d="M8 32h104l-14 48H22z" fill="' + c + '"/><path d="M12 46h96M16 60h88M34 34l6 44M60 34v44M86 34l-6 44" stroke="#ffffff66" stroke-width="4"/><path d="M6 32h108" stroke="#9a6234" stroke-width="9" stroke-linecap="round"/></svg>'; }
window.Games = {init:function(a){ A = a; S = a.S; }, menu:menu, play:play, can:can, fits:function(){ return S.cls !== 0; }, home:function(){ return '<button id="mg" data-nt="1"><span>🎮</span>' + u("name") + '</button>'; },
  btn:function(id){ return S.tmr ? "" : can(id) ? '<button class="cta gmb" id="gm" data-nt="1">🎮 ' + u("as") + '</button>' : ""; },
  /* игра урока чередуется: шарики или река */
  start:function(id){ play(Math.random() < .5 ? "bal" : "riv", id); }};
})();
