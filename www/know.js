/* Hadija & Fox Academy — разделы «География», «История», «Наука», «Чтение», «Английская грамматика»: карточки с картой, флагом или старым снимком, потом вопросы.
   Тексты, карта и флаги в earth.js, снимки в img/hi_*.webp. */
(function(){
"use strict";
var D = window.KNOWD, A, CN = {};
var LL = ["ru", "uz", "en", "tg", "kk", "ar", "fr", "es", "pt"];
function o5(s){ s = (s || "").split("~"); return {ru:s[0], uz:s[1], en:s[2], tg:s[3] || s[0], kk:s[4] || s[0], ar:s[5] || s[2], fr:s[6] || s[2], es:s[7] || s[2], pt:s[8] || s[2]}; }
D.cn.trim().split("\n").forEach(function(l){ var p = l.split(";"), c = p[2].split(","); CN[p[0]] = {id:p[0], k:p[1], x:+c[0], y:+c[1], n:o5(p[3]), cap:o5(p[4]), f:o5(p[5])}; });
/* одинаково на всех языках */
function all9(s){ var o = {}; LL.forEach(function(l){ o[l] = s; }); return o; }
function sub5(s){ return /~~/.test(s) ? all9(s.split("~")[0]) : o5(s); }
/* @I остров, @L карточки, @C страны, @F флаги; остальные строки это карточки урока */
function parse(t){
  var R = [], I, L;
  t.trim().split("\n").forEach(function(s){
    var p = s.split("|");
    if (p[0] === "@I"){ I = {id:p[1], ic:p[2], c:p[3], t:o5(p[4]), s:sub5(p[5]), L:[]}; R.push(I); }
    else if (p[0] === "@G"){ L = {id:p[1], ic:p[2], t:o5(p[3]), s:all9(p[4]), kn:"G", cards:[]}; I.L.push(L); }
    else if (L && L.kn === "G" && s[0] !== "@") L.cards.push({pic:"e:" + p[0], n:all9(p[1]), x:o5(p[2])});
    else if (s[0] === "@"){ L = {id:p[1], ic:p[2], t:o5(p[3]), s:o5(p.length > 5 || p[0] === "@L" ? p[4] : ""), kn:p[0][1]}; if (L.kn === "L") L.cards = []; else L.cc = p[p.length - 1].split(" "); if (!L.s.ru) L.s = L.kn === "F" ? o5("Узнай страну по флагу~Davlatni bayrog‘idan top~Guess the country by its flag~Кишварро аз парчамаш шинос~Елді туынан таны~خمّن البلد من علمه~Devine le pays par son drapeau~Adivina el país por su bandera~Adivinhe o país pela bandeira") : names(L.cc); I.L.push(L); }
    else if (/^[cpem]:/.test(p[0])) L.cards.push({pic:p[0], n:o5(p[1]), x:o5(p[2]), q:p[3] && o5(p[3]), r:p[4] && o5(p[4]), w:[p[5], p[6]].filter(Boolean).map(o5)});
    else L.cards.push({pic:/^e:/.test(p[0]) ? p[0] : "h:" + p[0], y:p[1], n:o5(p[2]), x:o5(p[3]), q:o5(p[4]), r:o5(p[5]), w:[o5(p[6]), o5(p[7])]});
  });
  return R;
}
function names(cc){ var r = {}; LL.forEach(function(l){ r[l] = cc.map(function(c){ return CN[c].n[l]; }).join(l === "ar" ? "، " : ", "); }); return r; }
/* в истории карточка начинается с картинки и года: год есть только там */
function parseH(t){ return parse(t.split("\n").map(function(s){ return s[0] === "@" ? s : s.replace(/^e:/, "E:"); }).join("\n")).map(function(I){ I.L.forEach(function(l){ l.h = 1; l.cards.forEach(function(c){ c.pic = c.pic.replace("h:E:", "e:"); }); }); return I; }); }
/* рассказы: текст на трёх языках, остальные языки меню читают по-русски или по-английски */
function parseR(t){
  var A = t.trim().split("\n"), R = [], i = 0;
  [["rd1", "🪁", "#2fbf71", "Короткие рассказы~Qisqa hikoyalar~Short stories~Ҳикояҳои кӯтоҳ~Қысқа әңгімелер~قصص قصيرة~Histoires courtes~Cuentos cortos~Histórias curtas", "Для 6–7 лет~6–7 yosh uchun~For ages 6–7~Барои 6–7-солаҳо~6–7 жасқа~للأعمار 6–7~Pour les 6–7 ans~Para 6–7 años~Para 6–7 anos"], ["rd2", "🚂", "#e8873a", "Рассказы подлиннее~Uzunroq hikoyalar~Longer stories~Ҳикояҳои дарозтар~Ұзағырақ әңгімелер~قصص أطول~Histoires plus longues~Cuentos más largos~Histórias mais longas", "Для 8–9 лет~8–9 yosh uchun~For ages 8–9~Барои 8–9-солаҳо~8–9 жасқа~للأعمار 8–9~Pour les 8–9 ans~Para 8–9 años~Para 8–9 anos"], ["rd3", "🌊", "#4a8cff", "Рассказы, чтобы подумать~O‘ylantiradigan hikoyalar~Stories to think about~Ҳикояҳо барои андеша~Ойландыратын әңгімелер~قصص للتفكير~Histoires pour réfléchir~Cuentos para pensar~Histórias para pensar", "Для 10+ лет~10+ yosh uchun~For ages 10+~Барои 10+-солаҳо~10+ жасқа~للأعمار 10+~Pour les 10+ ans~Para 10+ años~Para 10+ anos"]].forEach(function(x){ R.push({id:x[0], ic:x[1], c:x[2], t:o5(x[3]), s:sub5(x[4]), L:[]}); });
  while (i < A.length){
    var h = A[i++].split(" "), l = {id:"rd-" + h[1], ic:h[2], pics:h.slice(3), kn:"R", tx:{}, t:{}, s:o5("4 страницы и 5 вопросов~4 sahifa va 5 savol~4 pages and 5 questions~4 саҳифа ва 5 савол~4 бет және 5 сұрақ~4 صفحات و5 أسئلة~4 pages et 5 questions~4 páginas y 5 preguntas~4 páginas e 5 perguntas")};
    ["ru", "uz", "en"].forEach(function(g){ var p = A[i++].split(" / "); l.tx[g] = {t:p[0], p:p.slice(1), q:A.slice(i, i += 5).map(function(s){ return s.split("|"); })}; });
    LL.forEach(function(g){ l.t[g] = l.tx[txl(g)].t; }); R[h[0][1] - 1].L.push(l);
  }
  return R;
}
function txl(g){ return g === "uz" || g === "en" ? g : /^(ru|tg|kk)$/.test(g) ? "ru" : "en"; }
function rl(){ return A.S && /^(ru|uz|en)$/.test(A.S.rl) ? A.S.rl : txl(lg()); }
window.SCI = parse(D.sci); window.GRAM = parse(D.gram); window.READ = parseR(D.read); window.RUS = parse(D.rus); window.OZB = parse(D.ozb);
window.EARTH = parse(D.earth); window.HIST = parseH(D.hist);

var U = {
 hi:["Посмотри карточки, а потом отвечай на вопросы!", "Kartochkalarni ko‘r, keyin savollarga javob ber!", "Look at the cards, then answer the questions!", "Корточкаҳоро бин, баъд ба саволҳо ҷавоб деҳ!", "Карточкаларды қара, сосын сұрақтарға жауап бер!", "انظر إلى البطاقات ثم أجب عن الأسئلة!", "Regarde les cartes, puis réponds aux questions !", "¡Mira las tarjetas y luego responde a las preguntas!", "Veja os cartões e depois responda às perguntas!"],
 nx:["Дальше", "Keyingi", "Next", "Дигар", "Келесі", "التالي", "Suivant", "Siguiente", "Próximo"],
 go:["К вопросам", "Savollarga", "To the questions", "Ба саволҳо", "Сұрақтарға", "إلى الأسئلة", "Aux questions", "A las preguntas", "Às perguntas"],
 cap:["Столица", "Poytaxti", "Capital", "Пойтахт", "Астанасы", "العاصمة", "Capitale", "Capital", "Capital"],
 qFlag:["Чей это флаг?", "Bu qaysi davlat bayrog‘i?", "Whose flag is this?", "Ин парчами кадом кишвар аст?", "Бұл қай елдің туы?", "علم أي بلد هذا؟", "À quel pays est ce drapeau ?", "¿De qué país es esta bandera?", "De que país é esta bandeira?"],
 qFind:["{x}: найди флаг", "{x}: bayrog‘ini top", "{x}: find the flag", "{x}: парчамашро ёб", "{x}: туын тап", "{x}: أوجد العلم", "{x} : trouve le drapeau", "{x}: busca la bandera", "{x}: ache a bandeira"],
 qCap:["{x}: какая столица?", "{x}: poytaxti qaysi?", "{x}: what is the capital?", "{x}: пойтахташ кадом аст?", "{x}: астанасы қай қала?", "{x}: ما العاصمة؟", "{x} : quelle est la capitale ?", "{x}: ¿cuál es la capital?", "{x}: qual é a capital?"],
 qCapOf:["{x} это столица. Какой страны?", "{x} poytaxt. Qaysi davlatniki?", "{x} is a capital. Of which country?", "{x} пойтахт аст. Пойтахти кадом кишвар?", "{x} бұл астана. Қай елдің?", "{x} عاصمة. لأي بلد؟", "{x} est une capitale. De quel pays ?", "{x} es una capital. ¿De qué país?", "{x} é uma capital. De que país?"],
 qPin:["Какая страна отмечена на карте?", "Xaritada qaysi davlat belgilangan?", "Which country is marked on the map?", "Дар харита кадом кишвар нишон дода шудааст?", "Картада қай ел белгіленген?", "أي بلد محدد على الخريطة؟", "Quel pays est marqué sur la carte ?", "¿Qué país está marcado en el mapa?", "Que país está marcado no mapa?"],
 qFact:["Какая это страна?", "Bu qaysi davlat?", "Which country is it?", "Ин кадом кишвар аст?", "Бұл қай ел?", "أي بلد هذا؟", "Quel est ce pays ?", "¿Qué país es?", "Que país é este?"],
 qCont:["Что выделено на карте?", "Xaritada nima ajratilgan?", "What is highlighted on the map?", "Дар харита чӣ ҷудо шудааст?", "Картада не белгіленген?", "ما الذي أُبرز على الخريطة؟", "Qu’est-ce qui est coloré sur la carte ?", "¿Qué está destacado en el mapa?", "O que está destacado no mapa?"],
 qTap:["Найди на карте: {x}", "Xaritadan top: {x}", "Find on the map: {x}", "Аз харита ёб: {x}", "Картадан тап: {x}", "أوجد على الخريطة: {x}", "Trouve sur la carte : {x}", "Busca en el mapa: {x}", "Ache no mapa: {x}"],
 qWhere:["Что отмечено на карте?", "Xaritada nima belgilangan?", "What is marked on the map?", "Дар харита чӣ нишон дода шудааст?", "Картада не белгіленген?", "ما المحدد على الخريطة؟", "Qu’est-ce qui est marqué sur la carte ?", "¿Qué está marcado en el mapa?", "O que está marcado no mapa?"],
 qAbout:["О чём это?", "Bu nima haqida?", "What is it about?", "Ин дар бораи чист?", "Бұл не туралы?", "عمَّ يتحدث هذا؟", "De quoi s’agit-il ?", "¿De qué trata?", "De que se trata?"],
 qPic:["Что на картинке?", "Rasmda nima?", "What is in the picture?", "Дар расм чист?", "Суретте не бар?", "ماذا في الصورة؟", "Que voit-on sur l’image ?", "¿Qué hay en la imagen?", "O que há na imagem?"],
 qOld:["Что было раньше?", "Qaysi biri oldin bo‘lgan?", "Which came first?", "Кадомаш пештар буд?", "Қайсысы бұрын болған?", "أيهما كان أولًا؟", "Qu’est-ce qui était en premier ?", "¿Qué fue antes?", "O que veio primeiro?"],
 qGap:["Что подходит?", "Qaysi biri to‘g‘ri keladi?", "Which one fits?", "Кадомаш мувофиқ аст?", "Қайсысы сәйкес?", "ما المناسب؟", "Que faut-il mettre ?", "¿Cuál encaja?", "Qual completa?"],
 qOrd:["Какое предложение верное?", "Qaysi gap to‘g‘ri?", "Which sentence is right?", "Кадом ҷумла дуруст аст?", "Қай сөйлем дұрыс?", "أي جملة صحيحة؟", "Quelle phrase est correcte ?", "¿Qué frase es correcta?", "Qual frase está certa?"],
 qScl:["Сколько это на самом деле?", "Bu aslida qancha?", "How far is it really?", "Ин дар асл чӣ қадар аст?", "Бұл шын мәнінде қанша?", "كم يساوي هذا في الواقع؟", "Quelle est la distance réelle ?", "¿Cuánto es en realidad?", "Quanto é na realidade?"],
 qMap:["Сколько сантиметров это на карте?", "Bu xaritada necha santimetr?", "How many centimetres is it on the map?", "Ин дар харита чанд сантиметр аст?", "Бұл картада неше сантиметр?", "كم سنتيمترًا يساوي هذا على الخريطة؟", "Combien de centimètres sur la carte ?", "¿Cuántos centímetros son en el mapa?", "Quantos centímetros são no mapa?"],
 qTim:["Который час: {x}?", "Soat necha: {x}?", "What time is it: {x}?", "Соат чанд: {x}?", "Сағат неше: {x}?", "كم الساعة: {x}؟", "Quelle heure est-il : {x} ?", "¿Qué hora es: {x}?", "Que horas são: {x}?"],
 qDay:["На сколько градусов днём теплее, чем ночью?", "Kunduzi tundagidan necha daraja issiqroq?", "How many degrees warmer is it by day than at night?", "Рӯзона аз шабона чанд дараҷа гармтар аст?", "Күндіз түнгіден неше градусқа жылы?", "بكم درجة يكون النهار أدفأ من الليل؟", "De combien de degrés fait-il plus chaud le jour que la nuit ?", "¿Cuántos grados más hace de día que de noche?", "Quantos graus a mais faz de dia do que à noite?"],
 qTop:["Сколько градусов на вершине?", "Cho‘qqida necha daraja?", "What is the temperature at the top?", "Дар қулла чанд дараҷа аст?", "Шыңда неше градус?", "كم درجة الحرارة على القمة؟", "Quelle température fait-il au sommet ?", "¿Qué temperatura hay en la cima?", "Qual é a temperatura no topo?"],
 rule:["Правило", "Qoida", "The rule", "Қоида", "Ереже", "القاعدة", "La règle", "La regla", "A regra"],
 text:["Текст", "Matn", "The text", "Матн", "Мәтін", "النص", "Le texte", "El texto", "O texto"],
 hiG:["Прочитай правило, а потом выбирай ответы!", "Qoidani o‘qi, keyin javoblarni tanla!", "Read the rule, then choose the answers!", "Қоидаро хон, баъд ҷавобҳоро интихоб кун!", "Ережені оқы, сосын жауаптарды таңда!", "اقرأ القاعدة ثم اختر الإجابات!", "Lis la règle, puis choisis les réponses !", "¡Lee la regla y luego elige las respuestas!", "Leia a regra e depois escolha as respostas!"],
 hintT:["Подсказка", "Maslahat", "Hint", "Маслиҳат", "Кеңес", "تلميح", "Indice", "Pista", "Dica"],
 pic:["Открыть картинку", "Rasmni ochish", "Open the picture", "Расмро кушодан", "Суретті ашу", "افتح الصورة", "Ouvrir l’image", "Abrir la imagen", "Abrir a imagem"]
};
function lg(){ return A.LANG(); }
/* язык заданий: английская грамматика, русский язык, узбекский язык */
function tl(l){ return /^rs-/.test(l.id) ? "ru" : /^oz-/.test(l.id) ? "uz" : "en"; }
function ask(l){ return U.qGap[tl(l) === "uz" ? 1 : 0]; }
function u(k, x){ var s = U[k][LL.indexOf(lg())] || U[k][2]; return x === undefined ? s : s.replace("{x}", x); }
function t5(o){ return o[lg()] || o.ru; }
function year(y){
  var n = +y.replace("≈", ""), a = y[0] === "≈", bc = n < 0, l = lg(); n = Math.abs(n);
  if (l === "uz") return (a ? "taxminan " : "") + (bc ? "miloddan avvalgi " : "") + n + "-yil";
  if (l === "en") return (a ? "about " : "") + n + (bc ? " BC" : n < 1000 ? " AD" : "");
  if (l === "ar") return (a ? "نحو عام " : "عام ") + n + (bc ? " ق.م." : "");
  if (l === "fr") return (a ? "vers " : "") + n + (bc ? " av. J.-C." : n < 1000 ? " apr. J.-C." : "");
  if (l === "es") return (a ? "hacia " : "") + n + (bc ? " a. C." : n < 1000 ? " d. C." : "");
  if (l === "pt") return (a ? "cerca de " : "") + n + (bc ? " a.C." : n < 1000 ? " d.C." : "");
  if (l === "tg") return (a ? "тақрибан " : "") + "соли " + n + (bc ? " то милод" : "");
  if (l === "kk") return (a ? "шамамен " : "") + (bc ? "б.з.д. " : "") + n + " жыл";
  return (a ? "около " + n + " года" : n + " год") + (bc ? " до нашей эры" : "");
}

/* ---------- карта: координаты те же, что в map.json ---------- */
var CC = {as:"#ffb35c", eu:"#8ea6ff", af:"#ffd84a", na:"#7fd88f", sa:"#46c9a8", oc:"#ff8fb0", an:"#ffffff"};
function P(lon, lat){ return [lon * 10, -1.25 * Math.log(Math.tan(Math.PI / 4 + .4 * lat * Math.PI / 180)) * 1800 / Math.PI]; }
var AMU = [[73.9,37.2],[71.5,37.9],[69.4,37.2],[67.8,37.1],[66.5,37.4],[65.2,38],[63.6,39.1],[62.4,40],[61,41.3],[60,42.2],[59.2,43.6]], SYR = [[71.8,41],[69.7,40.2],[68.7,41],[68.2,42],[66.8,43.5],[64.5,44.6],[62.1,45.8],[61,46.2]];
function river(R){ return '<path d="M' + R.map(function(p){ return P(p[0], p[1]).map(Math.round).join(" "); }).join("L") + '" fill="none" stroke="#4a8cff" stroke-width="2.2" stroke-linejoin="round"/>'; }
/* o: hi выделенный материк, pin [долгота, широта, значок, вид], tap можно нажимать, eq экватор */
function mapSvg(o){
  var v = [-1760, -1010, 3600, 2110], s = "", p = o.pin, k;
  if (p){ var c = P(p[0], p[1]); if (p[3] === "u") v = [530, -515, 236, 148]; else if (p[3] !== "w"){ var w = 1500, h = 940; v = [Math.max(-1800, Math.min(1840 - w, c[0] - w / 2)), Math.max(-1100, Math.min(1130 - h, c[1] - h / 2)), w, h]; } }
  for (k in CC) s += '<path class="ct" data-k="' + k + '" d="' + D.map[k] + '" fill="' + (o.hi && o.hi !== k ? "#e4eaf4" : CC[k]) + '" stroke="#fff" stroke-width="' + (p && p[3] === "u" ? 0 : v[2] / 900) + '"/>';
  if (p && p[3] === "u") s += '<path d="' + D.map.uz + '" fill="#2fbf71" stroke="#fff" stroke-width="1.4"/>' + river(AMU) + river(SYR);
  if (o.eq) s += '<path d="M-1800 0H1900" stroke="#f0566a" stroke-width="16" stroke-dasharray="50 26"/>';
  if (p){ var r = v[2] / 26; s += '<g transform="translate(' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + ') scale(' + (r / 10).toFixed(3) + ')"><g class="kpin"><path d="M0 0C-3 -8 -11 -12 -11 -21A11 11 0 0 1 11 -21C11 -12 3 -8 0 0Z" fill="#f0364f" stroke="#fff" stroke-width="1.6"/>' + (p[2] ? '<circle cy="-21" r="8.6" fill="#fff"/><text y="-17.2" font-size="11" text-anchor="middle">' + p[2] + '</text>' : '<circle cy="-21" r="4.4" fill="#fff"/>') + '</g></g>'; }
  return '<div class="kmap' + (o.tap ? " tap" : "") + '" dir="ltr"><svg viewBox="' + v.join(" ") + '" role="img" aria-label="' + (o.al || "") + '">' + s + '</svg></div>';
}
function flag(c){ return '<img class="kflag" src="' + D.fl[c] + '" alt="">'; }
function photo(k, al){ return '<button class="kimg" data-big="img/hi_' + k + '.webp" aria-label="' + A.esc(al || u("pic")) + '"><img src="img/hi_' + k + '.webp" alt=""></button>'; }
function pinOf(s){ var p = s.slice(2).split(","); return [+p[0], +p[1], p[2], p[3]]; }
function pic(c, al){
  var s = c.pic, v = s.slice(2);
  if (s[0] === "c") return mapSvg({hi:v}); if (s[0] === "p") return mapSvg({pin:pinOf(s)}); if (s[0] === "m") return mapSvg({eq:1});
  return s[0] === "h" ? photo(v, al) : '<div class="kemo"><span class="m-beat">' + v + '</span></div>';
}

/* ---------- вопросы ---------- */
function shuf(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* название не должно подсказывать само себя: сверяем начала слов */
function leaks(x, n){ x = x.toLowerCase(); return n.toLowerCase().split(/[^\p{L}]+/u).some(function(w){ return w.length > 3 && x.indexOf(w.slice(0, Math.min(5, w.length - 1))) >= 0; }); }
/* варианты: верный и три (два) неверных, без повторов */
function mc(t, right, wrong, n){ var seen = {}, o = [right]; seen[right] = 1; shuf(wrong).forEach(function(w){ if (!seen[w] && o.length < (n || 4)){ seen[w] = 1; o.push(w); } }); t.o = shuf(o); t.a = t.o.indexOf(right); return t; }
function near(c, cc){ var a = cc.filter(function(k){ return k !== c; }), b = Object.keys(CN).filter(function(k){ return CN[k].k === CN[c].k && k !== c && a.indexOf(k) < 0; }); return shuf(a).slice(0, 2).concat(shuf(b), Object.keys(CN).filter(function(k){ return k !== c; })); }
function flags(t, c, cc){ var o = [c]; near(c, cc).forEach(function(k){ if (o.length < 4 && o.indexOf(k) < 0) o.push(k); }); t.fl = shuf(o); t.a = t.fl.indexOf(c); t.o = t.fl.map(function(k){ return t5(CN[k].n); }); return t; }
function qC(c, cc, k){
  var C = CN[c], n = t5(C.n), cp = t5(C.cap), W = near(c, cc), nn = W.slice(0, 6).map(function(x){ return t5(CN[x].n); });
  if (k === "flag") return mc({q:u("qFlag"), h:flag(c)}, n, nn);
  if (k === "find") return flags({q:u("qFind", n)}, c, cc);
  if (k === "cap") return mc({q:u("qCap", n), h:flag(c)}, cp, W.slice(0, 6).map(function(x){ return t5(CN[x].cap); }));
  if (k === "capof") return leaks(cp, n) || leaks(n, cp) ? null : mc({q:u("qCapOf", cp)}, n, nn);
  if (k === "pin") return mc({q:u("qPin"), h:mapSvg({pin:[C.x, C.y]})}, n, nn);
  if (k === "fact") return leaks(t5(C.f), n) ? null : mc({q:u("qFact"), x:t5(C.f)}, n, nn);
}
/* география с числами: масштаб, часовые пояса, температура. Числа каждый раз новые */
function R9(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function cyr(){ return /^(ru|tg|kk)$/.test(lg()); }
function un(k){ return lg() === "ar" ? {km:"كم", cm:"سم", h:"س"}[k] : lg() === "uz" ? {km:"km", cm:"sm", h:"soat"}[k] : cyr() ? {km:"км", cm:"см", h:lg() === "ru" ? "ч" : lg() === "tg" ? "соат" : "сағ"}[k] : {km:"km", cm:"cm", h:"h"}[k]; }
function sg(n){ return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n) + "°"; }
/* разница с Ташкентом в часах; только страны, где часы не переводят на лето */
var TZ = {jp:4, kr:4, cn:3, id:2, sa:-2, ke:-2, tr:-2, ae:-1};
var NUM = {
  "e-scale":function(i){
    var k = [2, 5, 10, 20, 50, 100][R9(0, 5)], c = R9(2, 9), x = "📏 1 " + un("cm") + " = " + k + " " + un("km") + " · ", U1 = " " + un("km"), U2 = " " + un("cm");
    if (i % 2) return mc({q:u("qMap"), x:x + k * c + U1 + " = ?", w:k * c + " : " + k + " = " + c + U2, nx:1}, c + U2, [c + 1, c - 1, c + 2, c * 2 + 1].map(function(n){ return n + U2; }));
    return mc({q:u("qScl"), x:x + c + U2 + " = ?", w:c + " · " + k + " = " + k * c + U1, nx:1}, k * c + U1, [k * (c + 1), k * (c - 1), k + c, k * c * 10].map(function(n){ return n + U1; }));
  },
  "e-time":function(){
    var a = Object.keys(TZ), c = a[R9(0, a.length - 1)], d = TZ[c], h = R9(5, 18), f = function(n){ return (n + 24) % 24 + ":00"; }, n = t5(CN[c].cap), s = (d > 0 ? "+" : "−") + Math.abs(d);
    return mc({q:u("qTim", n), x:"🕐 " + t5(CN.uz.cap) + " " + f(h) + " · " + n + " " + s + " " + un("h"), w:n + ": " + f(h + d), nx:1}, f(h + d), [f(h - d), f(h), f(h + d + 1), f(h + d - 1)]);
  },
  "e-cli":function(i){
    if (i % 2){ var t = R9(12, 32), k = R9(1, 5), r = t - 6 * k; return mc({q:u("qTop"), x:"🏔️ ⬇️ " + sg(t) + " · ⬆️ " + k + " " + un("km") + " · 1 " + un("km") + " = −6°", w:sg(t) + " − " + 6 * k + "° = " + sg(r), nx:1}, sg(r), [r + 6, r - 6, t - k, t + 6 * k].map(sg)); }
    var a = R9(4, 20), b = R9(-12, 3); return mc({q:u("qDay"), x:"☀️ " + sg(a) + " · 🌙 " + sg(b), w:a + " − " + (b < 0 ? "(−" + -b + ")" : b) + " = " + (a - b) + "°", nx:1}, a - b + "°", [Math.abs(a + b), a - b + 1, a - b - 1, a - b + 10].map(function(n){ return n + "°"; }));
  }
};
function tasksOf(l){
  var T = [], add = function(t){ if (t) T.push(t); };
  if (l.kn === "F"){
    var all = Object.keys(CN).filter(function(c){ return l.cc.indexOf(CN[c].k) >= 0; });
    shuf(all).slice(0, 10).forEach(function(c, i){ add(qC(c, all, i % 3 === 2 ? "find" : "flag")); }); return T;
  }
  if (l.kn === "C"){
    ["flag", "cap", "pin", "fact", "find", "capof"].forEach(function(k){ shuf(l.cc).slice(0, k === "capof" ? 2 : 3).forEach(function(c){ add(qC(c, l.cc, k)); }); });
    /* сначала узнавание, потом столицы; десять вопросов без двух одинаковых подряд */
    return shuf(T).slice(0, 10);
  }
  if (l.kn === "G"){
    var g = window.GRAMG[l.id], was = {}, z, n = 0, key;
    while (T.length < 10 && n++ < 400){ z = g(); key = z.q + (z.t || "") + (z.q === "___" || !z.q || tl(l) !== "en" ? z.a : ""); if (was[key]) continue; was[key] = 1; if (tl(l) !== "en"){ add(mc({q:z.t || ask(l), x:z.q, h:z.e ? '<div class="kemo sm"><span>' + z.e + '</span></div>' : "", w:z.f || z.q.replace("___", z.a), nx:/[\p{L}+]___|___\p{L}/u.test(z.q)}, z.a, z.w)); continue; } add(mc({q:u(z.q === "___" ? "qOrd" : "qGap"), x:z.q === "___" ? "" : z.q, h:z.e ? '<div class="kemo sm"><span>' + z.e + '</span></div>' : "", w:z.q === "___" ? z.a : z.q.replace("___", z.a), nr:1}, z.a, z.w)); }
    return T;
  }
  if (l.kn === "R") return l.tx[rl()].q.map(function(q){ return mc({q:q[0]}, q[1], q.slice(2)); });
  var K = l.cards, N = K.map(function(c){ return t5(c.n); });
  if (l.h){
    K.forEach(function(c, i){ add(mc({q:t5(c.q), h:pic(c)}, t5(c.r), c.w.map(t5))); if (c.pic[0] === "h") add(mc({q:u("qPic"), h:pic(c)}, N[i], N.concat(others(l)))); else if (!leaks(t5(c.x), N[i])) add(mc({q:u("qAbout"), x:t5(c.x)}, N[i], N.concat(others(l)))); });
    var o = K.slice().sort(function(a, b){ return yr(a) - yr(b); });
    [[0, 1], [1, 2]].forEach(function(p){ var a = o[p[0]], b = o[p[1]]; if (yr(b) > yr(a)) add(mc({q:u("qOld"), w:t5(a.n) + ": " + year(a.y) + ". " + t5(b.n) + ": " + year(b.y) + "."}, t5(a.n), [t5(b.n)])); });
    return T.filter(function(t){ return t.q !== u("qOld"); }).sort(function(){ return Math.random() - .5; }).concat(T.filter(function(t){ return t.q === u("qOld"); }));
  }
  K.forEach(function(c, i){
    var z = c.pic[0], W = N.filter(function(n){ return n !== N[i]; });
    if (z === "c"){ add(mc({q:u("qCont"), h:pic(c)}, N[i], W)); add({q:u("qTap", N[i]), tap:c.pic.slice(2)}); return; }
    if (c.q) add(mc({q:t5(c.q), h:z === "e" ? pic(c) : ""}, c.r ? t5(c.r) : N[i], c.r ? c.w.map(t5) : W));
    if (z === "p" && !/[^,\d.p:-]/.test(c.pic.replace(/,[uw]$/, ""))) add(mc({q:u("qWhere"), h:pic(c)}, N[i], W));
    else if (/,w$/.test(c.pic)){ var p = pinOf(c.pic); p[2] = ""; add(mc({q:u("qWhere"), h:mapSvg({pin:p})}, N[i], W)); }
    else if (!leaks(t5(c.x), N[i])) add(mc({q:u("qAbout"), x:t5(c.x)}, N[i], W));
  });
  /* в уроках с числами половина вопросов на счёт */
  if (NUM[l.id]){ var G = [], wx = {}, g9 = 0; while (G.length < 5 && g9++ < 60){ var z9 = NUM[l.id](G.length); if (!wx[z9.x]){ wx[z9.x] = 1; G.push(z9); } } return shuf(T).slice(0, 5).concat(G); }
  return shuf(T).slice(0, 10);
}
function yr(c){ return +c.y.replace("≈", ""); }
/* чужие названия из соседнего урока, чтобы вариантов было четыре */
function others(l){ var r = []; window.HIST.forEach(function(I){ if (I.L.indexOf(l) >= 0) I.L.forEach(function(x){ if (x !== l) x.cards.forEach(function(c){ r.push(t5(c.n)); }); }); }); return r; }

/* ---------- экраны ---------- */
window.KnowPlay = function(a){
  A = a; var app = a.app, esc = a.esc; if (window.Vox && a.S.lang === "ru") Vox.load("ru2");
  function $(id){ return document.getElementById(id); }
  function lang(l){ window.LANG = l && l.kn === "G" ? tl(l) : l && l.kn === "R" ? rl() : lg(); }
  /* рассказ целиком или правило: можно открыть во время вопросов */
  function info(l){
    var d = document.createElement("div"), s = l.kn === "G" ? l.cards.map(function(c){ return '<p><b dir="ltr">' + esc(t5(c.n)) + '</b><br>' + esc(t5(c.x)) + '</p>'; }).join("") : '<div dir="ltr">' + l.tx[rl()].p.map(function(p){ return '<p>' + esc(p) + '</p>'; }).join("") + '</div>';
    d.className = "modal"; d.dataset.nt = "1"; d.innerHTML = '<div class="kinfo"><h3>' + esc(l.kn === "G" ? u("rule") : l.tx[rl()].t) + '</h3>' + s + '<button class="cta">OK</button></div>';
    d.onclick = function(e){ if (e.target === d || e.target.tagName === "BUTTON"){ Live.sfx("tap"); d.remove(); } }; document.body.appendChild(d);
  }
  function story(id, n){
    var X = a.lessonById(id), l = X.l, g = rl(), t = l.tx[g], last = n >= t.p.length - 1; lang(l); Live.sky(X.I.id);
    a.screen("intro way know", a.top(esc(t.t), "isl:" + X.i) + '<div data-nt="1">' + (n ? "" : '<div class="seg klg">' + [["ru", "Русский"], ["uz", "O‘zbekcha"], ["en", "English"]].map(function(x){ return '<button class="' + (x[0] === g ? "on" : "") + '" data-rl="' + x[0] + '">' + x[1] + '</button>'; }).join("") + '</div>') + '<div class="kemo"><span class="m-beat">' + l.pics[n] + '</span></div></div><div class="ktx" data-nt="1" dir="ltr">' + esc(t.p[n]) + a.reader(t.p[n]) + '</div><div class="dots">' + t.p.map(function(_, i){ return '<i class="' + (i === n ? "on" : i < n ? "was" : "") + '"></i>'; }).join("") + '</div><div data-nt="1"><button class="cta" id="nx">' + (last ? u("go") : u("nx") + " →") + '</button>' + (n ? '<div class="wayl"><button class="link" id="pv">←</button></div>' : "") + '</div>', n > 0);
    a.wire(); a.pokes(); app.querySelector("[data-back]").onclick = function(){ a.islScr(X.i); };
    app.querySelectorAll("[data-rl]").forEach(function(b){ b.onclick = function(){ Live.sfx("pop"); a.S.rl = b.dataset.rl; a.save(); story(id, 0); }; });
    $("nx").onclick = function(){ if (last){ Live.sfx("open"); play(id); } else { Live.sfx("pop"); story(id, n + 1); } };
    if ($("pv")) $("pv").onclick = function(){ Live.sfx("tap"); story(id, n - 1); };
  }
  function bigs(){ app.querySelectorAll("[data-big]").forEach(function(b){ b.onclick = function(){ Live.sfx("pop"); var d = document.createElement("div"); d.className = "modal kbig"; d.innerHTML = '<img src="' + b.dataset.big + '" alt=""><button class="x" aria-label="✕">✕</button>'; d.onclick = function(){ d.remove(); }; document.body.appendChild(d); }; }); }
  function theory(id, n){
    var X = a.lessonById(id), l = X.l; if (l.kn === "R"){ story(id, 0); return; } var K = l.kn === "C" ? l.cc : l.kn === "F" ? [] : l.cards, s = K[n], last = n >= K.length - 1, h, x; lang(); Live.sky(X.I.id);
    if (!s){ play(id); return; }
    if (l.kn === "C"){ var c = CN[s]; x = t5(c.f); h = '<div class="kcn">' + flag(s) + '<div><b>' + esc(t5(c.n)) + '</b><span>' + u("cap") + ': ' + esc(t5(c.cap)) + '</span></div></div>' + mapSvg({pin:[c.x, c.y]}); }
    else { x = t5(s.x); h = pic(s, t5(s.n)) + '<div class="knt"' + (l.kn === "G" ? ' dir="ltr"' : "") + '><b>' + esc(t5(s.n)) + '</b>' + (s.y ? '<span>' + year(s.y) + '</span>' : "") + '</div>'; }
    a.screen("intro way know", a.top(esc(a.tr(l.t)), "isl:" + X.i) + '<div data-nt="1">' + h + '</div><div class="fox-talk" data-nt="1">' + Live.pup("fr") + '<div class="bubble">' + (n ? "" : '<small>' + u(l.kn === "G" ? "hiG" : "hi") + '</small><br>') + esc(x) + a.reader(x) + '</div></div>' +
      (K.length > 1 ? '<div class="dots">' + K.map(function(_, i){ return '<i class="' + (i === n ? "on" : i < n ? "was" : "") + '"></i>'; }).join("") + '</div>' : "") +
      '<div data-nt="1"><button class="cta" id="nx">' + (last ? u("go") : u("nx") + " →") + '</button><div class="wayl">' + (n ? '<button class="link" id="pv">←</button>' : "") + (last ? "" : '<button class="link" id="sk">' + u("go") + '</button>') + '</div></div>', n > 0);
    a.wire(); a.pokes(); bigs(); app.querySelector("[data-back]").onclick = function(){ a.islScr(X.i); };
    $("nx").onclick = function(){ if (last){ Live.sfx("open"); play(id); } else { Live.sfx("pop"); theory(id, n + 1); } };
    if ($("pv")) $("pv").onclick = function(){ Live.sfx("tap"); theory(id, n - 1); }; if ($("sk")) $("sk").onclick = function(){ Live.sfx("open"); play(id); };
  }
  function play(id){
    var X = a.lessonById(id), l = X.l, r = 0, ok1 = 0, sco = 0, hlp = 0, miss, busy, Q, ltr = /[GR]/.test(l.kn) ? ' dir="ltr"' : ""; lang(l); Q = tasksOf(l); var N0 = Q.length;
    function draw(){
      var t = Q[r], h; miss = 0; busy = false; window.__kn = t; lang(l);
      h = '<div class="gbar"><button class="x" id="ex" aria-label="✕">✕</button><span class="gprog"><i style="width:' + r / Q.length * 100 + '%"></i></span><small>' + (r + 1) + '/' + Q.length + '</small></div>' + (t.rp ? '<div class="adp up"><img src="img/face_fox.webp" alt=""><span>' + a.adt("rp") + '</span></div>' : "") + '<div data-nt="1">' + (t.x ? '<div class="kx"' + ltr + '>' + esc(t.x) + (t.nx ? "" : a.reader(t.x.replace("___", "…"))) + '</div>' : "") + (t.tap ? "" : t.h || "") + '<div class="chq"><b>' + esc(t.q) + '</b>' + (t.nr ? "" : a.reader(t.q)) + '</div>' + (t.tap ? mapSvg({tap:1}) : "") + '<p class="chn">&nbsp;</p>';
      if (t.fl) h += '<div class="mcs kfl">' + t.fl.map(function(c, i){ return '<button class="mopt" data-v="' + i + '" aria-label="' + (i + 1) + '">' + flag(c) + '</button>'; }).join("") + '</div>';
      else if (!t.tap) h += '<div class="mcs' + (t.o.length % 2 || t.o.some(function(x){ return x.length > 11; }) ? " long" : "") + '"' + ltr + '>' + t.o.map(function(x, i){ return '<button class="mopt" data-v="' + i + '">' + esc(x) + '</button>'; }).join("") + '</div>';
      if (ltr) h += '<button class="link kri" id="ri">📖 ' + u(l.kn === "G" ? "rule" : "text") + '</button>';
      a.screen("game mgame chs know", h + '</div>', r > 0); a.wire(); if (ltr) $("ri").onclick = function(){ Live.sfx("pop"); info(l); }; bigs(); Live.sky(X.I.id); if (r) window.scrollTo(0, 0);
      $("ex").onclick = function(){ a.islScr(X.i); };
      app.querySelectorAll(".mopt").forEach(function(b){ b.onclick = function(){ if (busy) return; if (+b.dataset.v === t.a) good(b); else { b.disabled = true; b.classList.add("off"); bad(b, t.o[+b.dataset.v], t.o[t.a]); } }; });
      if (t.tap) app.querySelectorAll(".ct").forEach(function(p){ p.onclick = function(){ if (busy) return; if (p.dataset.k === t.tap) good(p); else { bad(p, contName(p.dataset.k), contName(t.tap)); app.querySelector(".chn").textContent = contName(p.dataset.k); if (miss > 1) app.querySelector('.ct[data-k="' + t.tap + '"]').classList.add("glow"); } }; });
    }
    function contName(k){ var n = ""; l.cards.forEach(function(c){ if (c.pic === "c:" + k) n = t5(c.n); }); return n; }
    function bad(b, v, right){ miss++; a.count(false); Errs.add(l.id, (Q[r].x ? Q[r].x + " " : "") + Q[r].q, v, right, !!Q[r].h); Live.sfx("no"); b.classList.remove("shake"); void b.getBoundingClientRect(); b.classList.add("shake"); }
    function good(b){
      var t = Q[r]; busy = true;
      /* трудный вопрос вернётся в конце один раз, не больше двух за урок; на звёзды повтор не влияет */
      if (miss && !t.rp && Q.length < N0 + 2 && r < N0 - 1){ var o = {}; Object.keys(t).forEach(function(k){ o[k] = t[k]; }); o.rp = 1; if (o.o){ var v = o.o[o.a]; o.o = shuf(o.o); o.a = o.o.indexOf(v); } Q.push(o); }
      if (t.rp){ if (miss < 3) Errs.ok && Errs.ok(l.id, (t.x ? t.x + " " : "") + t.q); } else if (!miss){ ok1++; sco++; } else if (miss < 3){ hlp++; sco += miss < 2 ? .6 : .4; Errs.ok && Errs.ok(l.id, (t.x ? t.x + " " : "") + t.q); } a.count(!miss); a.cheer(!miss); if (!miss) Live.burstAt(b, ["⭐", "✨", "💛"], 10, 100);
      app.querySelectorAll(".mopt").forEach(function(m){ m.disabled = true; }); b.classList.add(t.tap ? "glow" : "good");
      var n = app.querySelector(".chn"); n.className = "chn yes"; n.textContent = t.w || a.praise();
      var c = document.createElement("button"); c.className = "cta"; c.id = "nq"; c.dataset.nt = "1"; c.textContent = u("nx") + " →"; app.appendChild(c); if (c.getBoundingClientRect().bottom > innerHeight) c.scrollIntoView({block:"end", behavior:"smooth"});
      c.onclick = function(){ c.disabled = true; r++; if (r >= Q.length) a.reward(X, ok1, N0, null, "", null, sco, hlp); else draw(); };
    }
    draw();
  }
  return {start:function(id){ theory(id, 0); }, play:play};
};
window.KNT = {tasksOf:tasksOf, CN:CN, setA:function(x){ A = x; }, U:U};
})();
