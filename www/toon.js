/* Hadija & Fox Academy — мультики-загадки: короткая история голосом и рисунком, вопрос с тремя ответами, потом решение.
   Три истории, в каждой три задачи: числа растут, а в последней вопрос другой. Все пять языков здесь: [ru, uz, en, tg, kk].
   Новая задача: добавить строку чисел в STORY. Для uz, tg, kk её фразы нужно ещё записать в voice/ (список даёт Toon.lines). */
(function(){
"use strict";
var A, S, LG = I18.ALL;
function li(){ I18.grow(W); I18.grow(TX); return Math.max(0, LG.indexOf(A.LANG())); }

/* ---------- слова на рисунках и кнопках ---------- */
var W = {
 shop:["ЛАВКА ФОКСА", "FOX DO‘KONI", "FOX’S SHOP", "ДӮКОНИ ФОКС", "ФОКС ДҮКЕНІ"], honey:["мёд", "asal", "honey", "асал", "бал"], change:["сдача", "qaytim", "change", "бақия", "қайтарым"], real:["настоящие", "haqiqiy", "real money", "ҳақиқӣ", "нағыз"],
 till:["касса", "kassa", "till", "касса", "касса"], pock:["карман", "cho‘ntak", "pocket", "киса", "қалта"], m:["м", "m", "m", "м", "м"], morn:["утро", "tong", "day", "субҳи", "таң"], day:["День {n}", "{n}-kun", "Day {n}", "Рӯзи {n}", "{n}-күн"], riders:["Едут: {n}", "{n} ta", "{n} riders", "{n} ҳайвон", "{n} аң"],
 yes:["Верно! Смотри, почему так.", "To‘g‘ri! Qara, nega shunday.", "Right! Look why.", "Дуруст! Бин, чаро ин тавр.", "Дұрыс! Неге екенін қара."], no:["Почти! Давай разберёмся вместе.", "Oz qoldi! Kel, birga ko‘rib chiqamiz.", "Almost! Let’s work it out together.", "Қариб! Биё, якҷоя мебинем.", "Сәл қалды! Кел, бірге қарайық."],
 again:["Ещё раз", "Yana ko‘rish", "Watch again", "Боз як бор", "Тағы көру"], next:["Следующая", "Keyingisi", "Next one", "Баъдӣ", "Келесі"], end:["Забрать награду", "Mukofotni olish", "Take the reward", "Гирифтани мукофот", "Сыйлықты алу"],
 coin:["монет", "tanga", "coins", "танга", "тиын"], ord:["-й", "", "", "", ""], dayu:["день", "kun", "day", "рӯз", "күн"]
};
/* ---------- тексты: *слово* выделяется цветом; say рассказ, why решение ---------- */
function ru(n, a, b, c){ return n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c; }
function met(n){ return ru(n, "метр", "метра", "метров"); }
var CO = ["", "один", "двое", "трое", "четверо", "пятеро"], KU = {3:"три бумажки", 5:"пять бумажек"}, SU = {2:"два дня и две ночи", 3:"три дня и три ночи", 5:"пять дней и пять ночей"};
var ORD = {3:["Третий день", "Uchinchi kun", "Day three", "Рӯзи сеюм", "Үшінші күн"], 4:["Четвёртый день", "To‘rtinchi kun", "Day four", "Рӯзи чорум", "Төртінші күн"], 6:["Шестой день", "Oltinchi kun", "Day six", "Рӯзи шашум", "Алтыншы күн"]};
function up1(s){ return s.replace(/[a-zа-яёәіғқңөұүһӯҳҷӣ]/i, function(c){ return c.toUpperCase(); }); }
/* остановка: слова между «остановка» и «вышли, вошли» */
function stops(v, pre, out, inn){ return v.go.map(function(x, i){ var p = []; if (x[0]) p.push(out(x[0])); if (x[1]) p.push(inn(x[1])); return pre[i] + " " + up1(p.join(", ")) + "."; }); }
function steps(v, first, mid, last){ var a = v.s; return v.go.map(function(x, i){ var b = a + x[1] - x[0], t = i === 0 ? first(a, x[0], x[1], b) : i < v.go.length - 1 ? mid(x[0], x[1], b) : last(x[1], b); a = b; return t; }); }
function outs(v, and){ var o = v.go.map(function(x){ return "*" + x[0] + "*"; }); return o.slice(0, -1).join(", ") + " " + and + " " + o[o.length - 1]; }
var TX = {
 note:[
  function(v){ return {say:["К Фоксу в лавку пришёл енот и дал бумажку в *" + v.N + "* монет.", "Енот купил мёд за *" + v.p + "* монет.", "Сдачи у Фокса не было. Он разменял бумажку у соседа медведя: " + KU[v.k] + " по *" + v.m + "*.", "Фокс отдал еноту мёд и *" + v.c + "* монет сдачи. Енот ушёл.", "Тут прибегает медведь: бумажка-то *фальшивая!*", "Пришлось Фоксу отдать медведю *настоящие " + v.N + "* монет.", v.w ? "Самому Фоксу этот мёд обошёлся в *" + v.w + "* монет. Сколько всего потерял Фокс?" : "Сколько всего потерял Фокс, если считать и мёд?"],
    why:["Медведь разменял бумажку, и в кассе стало *" + v.N + "*. Еноту Фокс дал *" + v.c + "* сдачи. В кассе осталось *" + v.p + "*.", "Медведю надо вернуть *" + v.N + "*. Фокс берёт *" + v.p + "* из кассы, а ещё *" + v.c + "* достаёт из своего кармана.", (v.w ? "Из кармана ушло *" + v.c + "*, а унесённый мёд стоил Фоксу *" + v.w + "*." : "Из кармана ушло *" + v.c + "*, и енот унёс мёд за *" + v.p + "*.") + " Вместе *" + v.a + "*!"]}; },
  function(v){ return {say:["Yenot Foxning do‘koniga kelib, *" + v.N + "* tangalik pul berdi.", "Yenot *" + v.p + "* tangaga asal sotib oldi.", "Foxda qaytim yo‘q edi. U pulni qo‘shnisi ayiqqa maydalatdi: *" + v.m + "* tangalikdan *" + v.k + "* ta.", "Fox yenotga asal va *" + v.c + "* tanga qaytim berdi. Yenot ketdi.", "Birdan ayiq yugurib keldi: bu pul *soxta* ekan!", "Fox ayiqqa *" + v.N + "* tanga *haqiqiy* pul berishga majbur bo‘ldi.", v.w ? "Bu asalni Foxning o‘zi *" + v.w + "* tangaga olgan. Fox jami qancha tanga yo‘qotdi?" : "Asalni ham hisoblasak, Fox jami qancha tanga yo‘qotdi?"],
    why:["Ayiq pulni maydalab berdi, kassada *" + v.N + "* tanga bo‘ldi. Fox yenotga *" + v.c + "* tanga qaytim berdi. Kassada *" + v.p + "* tanga qoldi.", "Ayiqqa *" + v.N + "* tanga qaytarish kerak. Fox kassadan *" + v.p + "* tanga oladi, yana *" + v.c + "* tangani o‘z cho‘ntagidan beradi.", "Cho‘ntakdan *" + v.c + "* tanga ketdi. Yenot olib ketgan asal *" + (v.w || v.p) + "* tanga turadi. Jami *" + v.a + "* tanga!"]}; },
  function(v){ return {say:["A raccoon came to Fox’s shop and gave him a *" + v.N + "* coin note.", "The raccoon bought honey for *" + v.p + "* coins.", "Fox had no change. His neighbour, the bear, changed the note into *" + v.k + "* notes of *" + v.m + "*.", "Fox gave the raccoon the honey and *" + v.c + "* coins change. The raccoon left.", "Then the bear came running: the note is *fake!*", "Fox had to give the bear *" + v.N + " real* coins.", v.w ? "Fox himself had paid *" + v.w + "* coins for that honey. How much did Fox lose in total?" : "How much did Fox lose in total, counting the honey?"],
    why:["The bear changed the note, so the till had *" + v.N + "* coins. Fox gave the raccoon *" + v.c + "* change. *" + v.p + "* stayed in the till.", "Fox must give the bear *" + v.N + "*. He takes *" + v.p + "* from the till and *" + v.c + "* more from his own pocket.", "*" + v.c + "* left his pocket, and the lost honey cost *" + (v.w || v.p) + "*. That makes *" + v.a + "*!"]}; },
  function(v){ return {say:["Енот ба дӯкони Фокс омаду пули *" + v.N + "* тангагӣ дод.", "Енот бо *" + v.p + "* танга асал харид.", "Фокс бақия надошт. Ӯ пулро назди ҳамсояаш хирс майда кард: *" + v.k + "* дона *" + v.m + "* тангагӣ.", "Фокс ба енот асал ва *" + v.c + "* танга бақия дод. Енот рафт.", "Ногаҳон хирс давида омад: ин пул *қалбакӣ* аст!", "Фокс маҷбур шуд, ки ба хирс *" + v.N + "* тангаи *ҳақиқӣ* диҳад.", v.w ? "Фокс ин асалро худаш ба *" + v.w + "* танга харида буд. Фокс ҳамагӣ чанд танга гум кард?" : "Агар асалро ҳам ҳисоб кунем, Фокс ҳамагӣ чанд танга гум кард?"],
    why:["Хирс пулро майда кард ва дар касса *" + v.N + "* танга шуд. Фокс ба енот *" + v.c + "* танга бақия дод. Дар касса *" + v.p + "* танга монд.", "Ба хирс *" + v.N + "* танга додан лозим. Фокс аз касса *" + v.p + "* танга мегирад ва боз *" + v.c + "* тангаро аз кисаи худ медиҳад.", "Аз киса *" + v.c + "* танга рафт. Асале, ки енот бурд, *" + (v.w || v.p) + "* танга меарзад. Ҳамагӣ *" + v.a + "* танга!"]}; },
  function(v){ return {say:["Жанат Фокстың дүкеніне келіп, *" + v.N + "* тиындық ақша берді.", "Жанат *" + v.p + "* тиынға бал сатып алды.", "Фокста қайтарым болмады. Ол ақшаны көршісі аюға ұсақтатты: *" + v.m + "* тиындықтан *" + v.k + "* дана.", "Фокс жанатқа бал мен *" + v.c + "* тиын қайтарым берді. Жанат кетті.", "Кенет аю жүгіріп келді: бұл ақша *жалған* екен!", "Фокс аюға *" + v.N + "* тиын *нағыз* ақша беруге мәжбүр болды.", v.w ? "Бұл балды Фокстың өзі *" + v.w + "* тиынға алған. Фокс барлығы қанша тиын жоғалтты?" : "Балды да есептесек, Фокс барлығы қанша тиын жоғалтты?"],
    why:["Аю ақшаны ұсақтап берді, кассада *" + v.N + "* тиын болды. Фокс жанатқа *" + v.c + "* тиын қайтарым берді. Кассада *" + v.p + "* тиын қалды.", "Аюға *" + v.N + "* тиын қайтару керек. Фокс кассадан *" + v.p + "* тиын алады, тағы *" + v.c + "* тиынды өз қалтасынан береді.", "Қалтадан *" + v.c + "* тиын кетті. Жанат алып кеткен бал *" + (v.w || v.p) + "* тиын тұрады. Барлығы *" + v.a + "* тиын!"]}; }
 ],
 snail:[
  function(v){ var n = v.up - v.dn; return {say:["Улитка ползёт на столб высотой *" + v.top + "* метров. Там самый вкусный лист!", "За день она поднимается на *" + v.up + "* " + met(v.up) + ".", "А ночью спит и сползает на *" + v.dn + "* " + met(v.dn) + " вниз.", "На какой день улитка доберётся до листа?"],
    why:["Днём *" + v.up + "* вверх, ночью *" + v.dn + "* вниз. За сутки выходит только *" + n + "* " + met(n) + ".", "Прошло " + SU[v.d - 1] + ". Улитка уже на высоте *" + n * (v.d - 1) + "* " + met(n * (v.d - 1)) + ".", ORD[v.d][0] + ": *" + n * (v.d - 1) + "* да ещё *" + v.up + "*, это *" + v.top + "*. Она наверху и вниз уже не съедет!"]}; },
  function(v){ var n = v.up - v.dn; return {say:["Shilliqqurt balandligi *" + v.top + "* metr ustunga chiqyapti. Tepada eng mazali barg bor!", "Kunduzi u *" + v.up + "* metr yuqoriga chiqadi.", "Kechasi esa uxlab, *" + v.dn + "* metr pastga sirg‘aladi.", "Shilliqqurt bargga nechanchi kuni yetadi?"],
    why:["Kunduzi *" + v.up + "* metr yuqoriga, kechasi *" + v.dn + "* metr pastga. Bir kecha-kunduzda faqat *" + n + "* metr chiqadi.", "*" + (v.d - 1) + "* kecha-kunduz o‘tdi. Shilliqqurt endi *" + n * (v.d - 1) + "* metr balandlikda.", ORD[v.d][1] + ": *" + n * (v.d - 1) + "* va yana *" + v.up + "*, bu *" + v.top + "*. U tepaga yetdi, endi pastga sirg‘almaydi!"]}; },
  function(v){ var n = v.up - v.dn; return {say:["A snail is climbing a pole *" + v.top + "* metres high. The tastiest leaf is at the top!", "In the daytime it climbs *" + v.up + "* metres.", "At night it sleeps and slides *" + v.dn + "* metres down.", "On which day will the snail reach the leaf?"],
    why:["Up *" + v.up + "* by day, down *" + v.dn + "* by night. That is only *" + n + "* " + (n > 1 ? "metres" : "metre") + " in a full day.", "*" + (v.d - 1) + "* days and nights have passed. The snail is at *" + n * (v.d - 1) + "* metres.", ORD[v.d][2] + ": *" + n * (v.d - 1) + "* and *" + v.up + "* more make *" + v.top + "*. It is at the top and will not slide down!"]}; },
  function(v){ var n = v.up - v.dn; return {say:["Тӯқумшуллуқ ба сутуни баландиаш *" + v.top + "* метр мебарояд. Дар боло барги бомазза ҳаст!", "Рӯзона ӯ *" + v.up + "* метр боло мебарояд.", "Шабона бошад, хоб меравад ва *" + v.dn + "* метр поён мелағжад.", "Тӯқумшуллуқ рӯзи чандум ба барг мерасад?"],
    why:["Рӯзона *" + v.up + "* метр боло, шабона *" + v.dn + "* метр поён. Дар як шабонарӯз ҳамагӣ *" + n + "* метр мебарояд.", "*" + (v.d - 1) + "* шабонарӯз гузашт. Тӯқумшуллуқ акнун дар баландии *" + n * (v.d - 1) + "* метр аст.", ORD[v.d][3] + ": *" + n * (v.d - 1) + "* ва боз *" + v.up + "*, ин *" + v.top + "*. Ӯ ба боло расид ва дигар намелағжад!"]}; },
  function(v){ var n = v.up - v.dn; return {say:["Ұлу биіктігі *" + v.top + "* метр бағанға өрмелеп барады. Жоғарыда ең дәмді жапырақ бар!", "Күндіз ол *" + v.up + "* метр жоғары көтеріледі.", "Ал түнде ұйықтап, *" + v.dn + "* метр төмен сырғиды.", "Ұлу жапыраққа нешінші күні жетеді?"],
    why:["Күндіз *" + v.up + "* метр жоғары, түнде *" + v.dn + "* метр төмен. Бір тәулікте небәрі *" + n + "* метр көтеріледі.", "*" + (v.d - 1) + "* тәулік өтті. Ұлу енді *" + n * (v.d - 1) + "* метр биіктікте.", ORD[v.d][4] + ": *" + n * (v.d - 1) + "* және тағы *" + v.up + "*, бұл *" + v.top + "*. Ол жоғарыға жетті, енді төмен сырғымайды!"]}; }
 ],
 bus:[
  function(v){ return {say:["В автобусе едут *" + v.s + "* " + ru(v.s, "зверь", "зверя", "зверей") + ". Слушай внимательно!"].concat(stops(v, ["Остановка.", "Ещё остановка.", "Снова остановка.", "И опять остановка."], function(n){ return "*" + CO[n] + "* " + (n > 1 ? "вышли" : "вышел"); }, function(n){ return "*" + CO[n] + "* " + (n > 1 ? "вошли" : "вошёл"); }), "А теперь вопрос. " + {stop:"Сколько было *остановок*?", ride:"Сколько зверей *едет* в автобусе?", out:"Сколько зверей *вышло* за всю дорогу?"}[v.ask]),
    why:v.ask === "stop" ? ["Считаем остановки: одна, две, три, *четыре*!", "Хитрость в том, что все считают *зверей*. Поэтому вопрос надо дослушать до конца."] : v.ask === "out" ? ["Складываем всех, кто вышел: " + outs(v, "и") + ".", "Всего *" + v.a + "*! А тех, кто вошёл, считать не нужно."] :
     steps(v, function(a, o, i, b){ return "Ехали *" + a + "*. *" + up1(CO[o]) + "* вышли, *" + CO[i] + "* вошли, стало *" + b + "*."; }, function(o, i, b){ return "Потом *" + CO[o] + "* вышли, *" + CO[i] + "* вошёл, осталось *" + b + "*."; }, function(i, b){ return "И ещё *" + CO[i] + "* вошли. Теперь едут *" + b + "*!"; })}; },
  function(v){ return {say:["Avtobusda *" + v.s + "* ta hayvon ketyapti. Diqqat bilan tingla!"].concat(stops(v, ["Bekat.", "Yana bekat.", "Yana bir bekat.", "Va yana bekat."], function(n){ return "*" + n + "* tasi tushdi"; }, function(n){ return "*" + n + "* tasi chiqdi"; }), "Endi savol. " + {stop:"Nechta *bekat* bo‘ldi?", ride:"Hozir avtobusda nechta hayvon *ketyapti*?", out:"Yo‘l davomida jami nechta hayvon *tushdi*?"}[v.ask]),
    why:v.ask === "stop" ? ["Bekatlarni sanaymiz: bir, ikki, uch, *to‘rt*!", "Hiyla shunda: hamma *hayvonlarni* sanaydi. Shuning uchun savolni oxirigacha tingla."] : v.ask === "out" ? ["Tushganlarning hammasini qo‘shamiz: " + outs(v, "va") + ".", "Jami *" + v.a + "*! Avtobusga chiqqanlarni sanash kerak emas."] :
     steps(v, function(a, o, i, b){ return "Avval *" + a + "* ta edi. *" + o + "* tasi tushdi, *" + i + "* tasi chiqdi, *" + b + "* ta bo‘ldi."; }, function(o, i, b){ return "Keyin *" + o + "* tasi tushdi, *" + i + "* tasi chiqdi, *" + b + "* ta qoldi."; }, function(i, b){ return "Yana *" + i + "* tasi chiqdi. Endi *" + b + "* ta hayvon ketyapti!"; })}; },
  function(v){ return {say:["There are *" + v.s + "* animals on the bus. Listen carefully!"].concat(stops(v, ["A stop.", "Another stop.", "One more stop.", "And one more stop."], function(n){ return "*" + n + "* got off"; }, function(n){ return "*" + n + "* got on"; }), "Now the question. " + {stop:"How many *stops* were there?", ride:"How many animals *are* on the bus now?", out:"How many animals *got off* in total?"}[v.ask]),
    why:v.ask === "stop" ? ["Let’s count the stops: one, two, three, *four*!", "The trick is that everyone counts the *animals*. So always listen to the whole question."] : v.ask === "out" ? ["Add up everyone who got off: " + outs(v, "and") + ".", "That makes *" + v.a + "*! We don’t need the ones who got on."] :
     steps(v, function(a, o, i, b){ return "There were *" + a + "*. *" + o + "* got off, *" + i + "* got on, that makes *" + b + "*."; }, function(o, i, b){ return "Then *" + o + "* got off, *" + i + "* got on, and *" + b + "* were left."; }, function(i, b){ return "*" + i + "* more got on. Now there are *" + b + "*!"; })}; },
  function(v){ return {say:["Дар автобус *" + v.s + "* ҳайвон меравад. Бодиққат гӯш кун!"].concat(stops(v, ["Истгоҳ.", "Боз истгоҳ.", "Боз як истгоҳ.", "Ва боз истгоҳ."], function(n){ return "*" + n + "* ҳайвон фаромад"; }, function(n){ return "*" + n + "* ҳайвон савор шуд"; }), "Акнун савол. " + {stop:"Чанд *истгоҳ* буд?", ride:"Ҳоло дар автобус чанд ҳайвон *меравад*?", out:"Дар тамоми роҳ чанд ҳайвон *фаромад*?"}[v.ask]),
    why:v.ask === "stop" ? ["Истгоҳҳоро мешуморем: як, ду, се, *чор*!", "Найранг дар он аст, ки ҳама *ҳайвонҳоро* мешуморанд. Барои ҳамин саволро то охир гӯш кун."] : v.ask === "out" ? ["Ҳамаи фаромадагонро ҷамъ мекунем: " + outs(v, "ва") + ".", "Ҳамагӣ *" + v.a + "*! Саворшудагонро шумурдан лозим нест."] :
     steps(v, function(a, o, i, b){ return "Аввал *" + a + "* ҳайвон буд. *" + o + "* фаромад, *" + i + "* савор шуд, *" + b + "* шуд."; }, function(o, i, b){ return "Баъд *" + o + "* фаромад, *" + i + "* савор шуд, *" + b + "* монд."; }, function(i, b){ return "Боз *" + i + "* савор шуд. Акнун *" + b + "* ҳайвон меравад!"; })}; },
  function(v){ return {say:["Автобуста *" + v.s + "* аң келе жатыр. Мұқият тыңда!"].concat(stops(v, ["Аялдама.", "Тағы аялдама.", "Тағы бір аялдама.", "Және тағы аялдама."], function(n){ return "*" + n + "* аң түсті"; }, function(n){ return "*" + n + "* аң мінді"; }), "Енді сұрақ. " + {stop:"Неше *аялдама* болды?", ride:"Қазір автобуста неше аң *келе жатыр*?", out:"Жол бойы барлығы неше аң *түсті*?"}[v.ask]),
    why:v.ask === "stop" ? ["Аялдамаларды санаймыз: бір, екі, үш, *төрт*!", "Қулығы мынада: бәрі *аңдарды* санайды. Сондықтан сұрақты соңына дейін тыңда."] : v.ask === "out" ? ["Түскендердің бәрін қосамыз: " + outs(v, "және") + ".", "Барлығы *" + v.a + "*! Мінгендерді санаудың керегі жоқ."] :
     steps(v, function(a, o, i, b){ return "Алдымен *" + a + "* аң болды. *" + o + "* түсті, *" + i + "* мінді, *" + b + "* болды."; }, function(o, i, b){ return "Содан кейін *" + o + "* түсті, *" + i + "* мінді, *" + b + "* қалды."; }, function(i, b){ return "Тағы *" + i + "* мінді. Енді *" + b + "* аң келе жатыр!"; })}; }
 ]
};
/* ---------- числа задач; a ответ, o варианты ---------- */
var STORY = {
 /* N бумажка, p цена мёда, k штук по m размен, c сдача, w сколько мёд стоил самому Фоксу */
 note:{draw:shop, u:"coin", v:[{N:50, p:30, k:5, m:10, c:20, a:50, o:[50, 80, 100]}, {N:150, p:100, k:3, m:50, c:50, a:150, o:[150, 250, 300]}, {N:500, p:300, k:5, m:100, c:200, w:200, a:400, o:[400, 500, 700]}],
  min:[4.2, 2.6, 6.6, 5.2, 3.4, 4.8, 2], wmin:[8.4, 7, 4.6]},
 /* top высота, up вверх днём, dn вниз ночью, d день; f сколько секунд показываем день в решении */
 snail:{draw:pole, u:"dayu", v:[{top:5, up:3, dn:2, d:3, a:3, o:[3, 4, 5], f:3.6}, {top:10, up:4, dn:2, d:4, a:4, o:[4, 5, 6], f:2.4}, {top:20, up:5, dn:2, d:6, a:6, o:[4, 6, 7], f:1.6}],
  min:[3.4, 4, 4.4, 2], wmin:[6.2, 4, 5.2]},
 /* s едут сначала, go [вышли, вошли] на каждой остановке, ask о чём вопрос */
 bus:{draw:bus, u:"", v:[{s:4, go:[[0, 3], [2, 1], [4, 0], [0, 3]], ask:"stop", a:4, o:[3, 4, 5]}, {s:5, go:[[2, 3], [4, 1], [0, 4]], ask:"ride", a:7, o:[6, 7, 8]}, {s:6, go:[[3, 2], [1, 3], [5, 0], [1, 2]], ask:"out", a:10, o:[8, 10, 11]}],
  min:[3], wmin:[5, 3.4]}
};
function minOf(s, v, n, N){
  if (n >= N){ n -= N; if (s.wm) return s.wm(v, n); if (s === STORY.snail && n === 1) return v.f * (v.d - 2) + .8; return s === STORY.bus && v.ask === "ride" ? 3.6 : s.wmin[n]; }
  if (s === STORY.bus && n > 0 && n < N - 1){ var x = v.go[n - 1]; return Math.max(1.9 + x[0] * .55 + 1.1, 1.8 + x[0] * .55 + (x[0] ? .5 : 0) + (x[1] ? x[1] * .6 + 1 : 0)); }
  return s.min[n] || 2.4;
}

var D = window.Draw, mix = D.mix, sn = D.sn, box = D.box, ell = D.ell;
function rnd(i){ var v = Math.sin(i * 91.7 + 3) * 4375.5; return v - Math.floor(v); }
/* табличка с числом висит над лавкой и не закрывает Фокса */
function plate(t, c, k, dy){ D.sign(200, Math.max(96, D.G - 376) - (dy || 0), t, "", c, k); }
function market(){
  var H = D.H, G = D.G, i;
  box(0, 0, 400, H, 0, D.grad(0, G, ["#33206b", "#8d3f8f", "#ff9a62"])); 
  for (i = 0; i < 16; i++){ D.g.globalAlpha = .5 + .4 * sn(.4, i * 2); ell(rnd(i) * 400, 50 + rnd(i + 40) * G * .42, 1.6, 1.6, "#fff"); } D.g.globalAlpha = 1;
  ell(330, 128, 25, 25, "#ffe9a8"); D.cloud(30 + 8 * sn(.03), G * .36, .8, "#ffffff30"); D.cloud(262 + 8 * sn(.04), G * .5, .6, "#ffffff28");
  ell(80, G + 20, 220, 130, "#5c3a86"); ell(340, G + 30, 210, 150, "#4b2f78");
  D.tree(22, G - 28, 1.25, "#3d7f63", "#58a077"); D.tree(382, G - 34, 1.35, "#357158", "#4e946d"); D.tree(330, G - 40, .8, "#2f6a55", "#458764");
  box(0, G - 34, 400, H, 0, D.grad(G - 34, H, ["#79b356", "#3f7d4a"])); ell(200, G + 34, 270, 52, "#d9a868"); ell(200, G + 30, 262, 46, "#e8bd7f");
}
function stall(front){
  var G = D.G, q = D.g, i;
  if (!front){
    box(106, G - 270, 10, 270, 3, "#8a5230"); box(284, G - 270, 10, 270, 3, "#8a5230"); box(112, G - 262, 176, 180, 0, "#6d3b52");
    [G - 206, G - 146].forEach(function(y, r){ box(114, y, 172, 7, 2, "#a8663a"); for (i = 0; i < 6; i++) if (i < 2 || i > 3) at2(128 + i * 29, y, i + r); }); return;
  }
  box(94, G - 92, 212, 98, 9, "#a8622f"); for (i = 0; i < 5; i++) box(101 + i * 40, G - 78, 37, 78, 5, i % 2 ? "#c97f42" : "#d68e4f"); box(86, G - 98, 228, 17, 8, "#f0b46c");
  D.star(200, G - 40, 21, "#ffd34d", .08 * sn(.4));
  for (i = 0; i < 8; i++){ var x = 82 + i * 28; q.fillStyle = i % 2 ? "#fff4e0" : "#ef5a6f"; q.beginPath(); q.moveTo(x + 6, G - 304); q.lineTo(x + 34, G - 304); q.lineTo(x + 28, G - 262); q.arc(x + 14, G - 262, 14, 0, Math.PI); q.closePath(); q.fill(); }
  box(98, G - 310, 204, 9, 4, "#8a5230"); box(134, G - 342, 132, 36, 12, "#5a35b0"); box(138, G - 338, 124, 28, 9, "#7b52d6"); D.text(D.w.shop, 200, G - 323, D.w.shop.length > 13 ? 12 : 14.5, "#ffe9a8");
  D.path("#ffffff50", function(c){ c.moveTo(0, G - 296); c.quadraticCurveTo(50, G - 258, 100, G - 304); c.moveTo(300, G - 304); c.quadraticCurveTo(350, G - 258, 400, G - 296); }, 2);
  [[22, 280], [52, 276], [80, 288], [320, 288], [348, 276], [378, 280]].forEach(function(l, i){ var gl = .75 + .25 * sn(.5, i); D.g.globalAlpha = .25 * gl; ell(l[0], G - l[1] + 8, 17, 17, "#ffd98a"); D.g.globalAlpha = 1; ell(l[0], G - l[1] + 8, 6, 8, ["#ffd34d", "#ff8fa8", "#8fe8ff"][i % 3]); });
}
function at2(x, y, i){ if (i % 3 === 0) D.honey(x, y - 14, .62, " "); else if (i % 3 === 1){ box(x - 10, y - 26, 20, 26, 5, "#e8697d"); box(x - 11, y - 31, 22, 8, 3, "#fff4e0"); } else { ell(x, y - 11, 13, 11, "#8dcf6a"); ell(x - 3, y - 14, 4, 3, "#c6f0a5"); } }

/* ---------- 1. Фальшивые деньги ---------- */
function shop(n, k, P, v){
  var w = D.w, G = D.G, cy = G - 96, W1 = 7, W2 = 8, W3 = 9;
  /* енот: пришёл, купил, ушёл; в решении стоит с добычей, потом уходит и возвращается к итогу */
  var rx = mix(-60, 50, P(0, .2, 1.5)), away = P(3, 3.1, 1.6), rb = P(W3, 0, 1); rx = mix(rx, -70, away); if (n >= W1) rx = n === W1 ? 34 : n === W2 ? mix(34, -70, P(W2, 0, 1)) : mix(-70, 34, rb);
  var rw = n === 0 && k < 1.7 || n === 3 && k > 3.1 || n >= W2 && k < 1;
  var give = P(0, 1.8, .7) * (1 - P(1, 0, .5)), take = P(3, .5, .6); if (n >= W1) take = 1;
  var R = {k:"raccoon", x:rx, y:G + 22, d:n === 3 && k > 3.1 ? -1 : 1, s:.98, walk:rw, mood:"sly", ar:rw && !give && !take ? null : mix(.3, 1.35, Math.max(give, take))};
  /* медведь: разменял и ушёл; вернулся сердитый */
  var b1 = P(2, .3, 1.3), b2 = P(2, 5, 1.3), b3 = P(4, .1, 1), bx = 470; if (n >= 2) bx = mix(470, 350, b1); if (n > 2 || b2 > 0) bx = mix(350, 480, b2); if (n >= 4) bx = mix(480, 350, b3); if (n === W3) bx = mix(350, 480, P(W3, 0, 1));
  var bw = n === 2 && (k < 1.6 || k > 5) || n === 4 && k < 1.1 || n === W3 && k < 1, back = P(5, 1.6, .8);
  var B = {k:"bear", x:bx, y:G + 22, d:n === 2 && k > 5 ? 1 : -1, s:1, walk:bw, mood:n === 4 || n === 5 && back < 1 ? "mad" : "", ar:n === 2 ? mix(.3, 1.35, P(2, 1.7, .5) * (1 - P(2, 4.9, .2))) : n === 4 || n === 5 ? 1.35 : n === W1 || n === W2 ? 1.35 : .3, tilt:n === 4 ? .06 * sn(3) : 0};
  market(); stall(false);
  var sad = n === 4 || n === 5 || n === 6;
  D.fox(200, G + 3, 232, {al:n === 0 && k < 2 ? 1.9 + .3 * sn(2) : n === 3 ? mix(.1, .9, P(3, .3, .5)) : .15, ar:n === 2 ? mix(.1, .9, P(2, 1.9, .5)) : n === 5 ? mix(.1, 1, P(5, .8, .5)) : n === 6 ? 1.5 + .1 * sn(1) : .15, head:n === 6 ? .06 * sn(.4) : 0, mood:n === 4 && k < 2.2 ? "wow" : sad ? "sad" : ""});
  stall(true); D.beast(R); D.beast(B);
  function fly(a, b, p, f){ var e = D.ease(p); f(mix(a[0], b[0], e), mix(a[1], b[1], e) - Math.sin(e * Math.PI) * 40); }
  var rp = D.paw(R, 1.35), bp = D.paw(B, 1.35), c = [146, cy];
  if (n === 0 && give > .3 || n === 1 || n === 2 && P(2, 3.6, .8) < 1 && k < 3.6) fly(rp, c, n ? 1 : P(0, 2.9, .8), function(x, y){ D.note(x, y, v.N, {big:1, s:.95}); });
  if (n === 1 || n === 2) D.honey(272, G - 114, mix(0, .95, D.back(P(1, .4, .5) + 0)));
  if (n === 1) plate(w.honey + " " + v.p, "#ffd34d", D.back(P(1, 1, .5)));
  if (n === 2){
    if (k >= 3.6) fly(c, bp, P(2, 3.6, .9), function(x, y){ D.note(x, y, v.N, {big:1, s:.95}); });
    if (k > 1.7) fly(bp, [200, cy + 4], P(2, 2.3, .9), function(x, y){ D.fan(x, y, v.k, .72, v.m); });
    plate(v.N + " = " + v.k + " × " + v.m, "#9cc9ff", D.back(P(2, 2.9, .5)) * (1 - P(2, 5.6, .3)));
  }
  if (n === 3){
    fly([272, G - 114], [rp[0] - 4, rp[1] - 16], P(3, .8, .9), function(x, y){ D.honey(x, y, .9); });
    fly([200, cy + 4], [rp[0] + 10, rp[1] - 44], P(3, 1.8, .9), function(x, y){ D.fan(x, y, v.c / v.m, .8, v.m); });
    D.g.globalAlpha = 1 - P(3, 3, .6); D.fan(200, cy + 4, v.k - v.c / v.m, .72, v.m); D.g.globalAlpha = 1;
    plate(w.change + " " + v.c, "#9cc9ff", D.back(P(3, 2, .5)) * (1 - P(3, 4.6, .3)));
  }
  if (n === 4 || n === 5 && back < .3) D.note(bp[0], bp[1], v.N, {big:1, s:1.15, fake:true, cross:P(4, 1, .4), r:.05 * sn(3)});
  if (n === 5){ if (k > .9) fly([232, cy], bp, P(5, 1.7, .9), function(x, y){ D.note(x, y, v.N, {big:1, s:1.1}); }); if (back >= .3) D.note(140, cy, v.N, {big:1, s:.85, fake:true, cross:1}); plate(w.real, "#8fe0a0", D.back(P(5, .9, .5)) * (1 - P(5, 4.4, .3))); }
  if (n === 6){ D.note(200, cy + 8, v.N, {big:1, s:.95, fake:true, cross:1}); D.text("?", 58, G - 150 + 6 * sn(.6), 84, "#ffd34d", "#2a1b52"); if (v.w) plate(w.honey + " " + v.w, "#ffd34d", D.back(P(6, .6, .5))); }
  /* решение */
  if (n < W1) return;
  /* касса слева, карман Фокса справа: видно, откуда берутся деньги для медведя */
  var tx = 163, px = 245, ny = cy - 2, C = v.c / v.m, K = v.p / v.m, inTill = v.N, inPock = 0, bear = 0;
  if (n === W1) inTill = k < 2 ? 0 : k < 5 ? v.N : v.p; else inTill = n === W2 && k < 2.2 ? v.p : 0;
  if (n > W2 || k > 4.6 && n === W2) inPock = -v.c;
  if (n === W2) bear = k < 3.2 ? 0 : k < 5.6 ? v.p : v.N;
  till(tx, G - 88, w.till); pouch(px, G - 86, w.pock);
  if (n === W1){
    if (k < 2) fly(bp, [tx, ny - 22], P(W1, .9, 1), function(x, y){ D.fan(x, y, v.k, .66, v.m); }); else { D.fan(tx, ny - 22, k < 4 ? v.k : K, .66, v.m); }
    D.honey(rp[0] - 4, rp[1] - 16, .95); if (k >= 4) fly([tx, ny - 22], [rp[0] + 10, rp[1] - 46], P(W1, 4, 1), function(x, y){ D.fan(x, y, C, .8, v.m); });
  }
  if (n === W2){
    if (k < 1.1){ D.honey(rp[0] - 4, rp[1] - 16, .95); D.fan(rp[0] + 10, rp[1] - 46, C, .85, v.m); }
    fly([tx, ny - 22], [bp[0] + 12, bp[1] - 14], P(W2, 2.2, 1), function(x, y){ D.fan(x, y, K, .66, v.m); });
    if (k > 4.4) fly([px, ny - 18], [bp[0] + 12, bp[1] - 44], P(W2, 4.6, 1), function(x, y){ D.fan(x, y, C, .66, v.m); });
    if (bear) D.sign(322, G - 214, bear + " / " + v.N, "", bear === v.N ? "#8fe0a0" : "#fff", 1);
  }
  if (n === W3){ D.honey(rp[0] - 4, rp[1] - 16, .95); D.fan(rp[0] + 10, rp[1] - 46, C, .85, v.m); D.confetti(D.cl((k - 1.6) / 2.4)); plate(v.c + " + " + (v.w || v.p) + " = " + v.a, "#ffd34d", 1.2 * D.back(P(W3, 1.2, .5))); D.sign(62, G - 196, "−" + (v.w || v.p), "", "#ffb3c0", .82 * D.back(P(W3, 1, .4))); }
  D.sign(tx, G - 42, "" + inTill, "", "#9cc9ff", .8); D.sign(px, G - 42, inPock ? "−" + v.c : "0", "", inPock ? "#ffb3c0" : "#fff", .8 * (inPock && n === W2 ? .7 + .3 * D.back(P(W2, 4.6, .4)) : 1));
}
/* ящик для денег и кошелёк Фокса */
function till(x, y, t){ box(x - 42, y - 20, 84, 30, 7, "#3f2a7a"); box(x - 38, y - 16, 76, 22, 5, "#7b52d6"); D.text(t, x, y - 4, 13, "#fff"); }
function pouch(x, y, t){ box(x - 34, y - 26, 68, 36, 14, "#a8431f"); box(x - 30, y - 22, 60, 28, 11, "#e8793a"); box(x - 30, y - 22, 60, 7, 3, "#ffb27a"); D.text(t, x, y - 3, t.length > 7 ? 10.5 : 12, "#fff"); }

/* ---------- 2. Улитка ---------- */
function snail(x, y, s, r, asleep){
  D.at(x, y, s, r, function(){
    var w = asleep ? 0 : 3 * sn(1.4);
    D.path("#ffcf8f", function(q){ q.moveTo(-46 - w, 0); q.quadraticCurveTo(-20, -15, 16, -14); q.quadraticCurveTo(24, -46, 42, -42); q.quadraticCurveTo(62, -36, 54, -14); q.quadraticCurveTo(50, 0, 34 + w, 0); q.closePath(); });
    ell(-6, -28, 31, 29, "#d9527e"); ell(-6, -29, 23, 21, "#f0769b"); ell(-5, -30, 14.5, 13, "#d9527e"); ell(-4, -30, 7, 6.5, "#ffb3c8");
    [[40, -8], [52, 6]].forEach(function(e){ var t = asleep ? 8 : 0, ex = e[0] + e[1] * .5, ey = -64 + t; D.path("#ffcf8f", function(q){ q.moveTo(e[0], -38); q.lineTo(ex, ey); }, 5); if (asleep){ D.path("#7a4a2a", function(q){ q.moveTo(ex - 6, ey); q.quadraticCurveTo(ex, ey + 4, ex + 6, ey); }, 3); } else { ell(ex, ey, 7.5, 8, "#fff"); ell(ex + 2, ey, 4, 4.8, "#2b2136"); ell(ex + 3.4, ey - 2, 1.5, 1.5, "#fff"); } });
    D.path("#a34e2a", function(q){ q.moveTo(42, -22); q.quadraticCurveTo(48, asleep ? -21 : -15, 54, -24); }, 3);
  });
}
function pole(n, k, P, v){
  var H = D.H, G = D.G, m = (G - 220) / v.top, TY = G - v.top * m, net = v.up - v.dn, W = 4, h = 0, night = 0, day = 0, zz = false, i;
  if (n === 1) h = v.up * P(1, .8, 2.6);
  if (n === 2){ night = P(2, .1, 1); h = mix(v.up, net, P(2, 1.6, 2)); zz = k > 1; }
  if (n === 3){ h = net; night = 1 - P(3, 0, .8); }
  if (n === W){ h = v.up * P(W, .7, 1.4) - v.dn * P(W, 3.6, 1.3); day = 1; night = P(n, 2.5, .7) * (1 - P(n, 5.4, .6)); zz = k > 2.9 && k < 5.6; }
  /* остальные дни и ночи пролетают быстрее */
  var dd = 1;
  if (n === W + 1){ var j = Math.min(v.d - 3, Math.floor(k / v.f)), u = Math.min(1, k / v.f - j); h = net * (j + 1) + v.up * D.ease(u / .42) - v.dn * D.ease((u - .58) / .3); day = j + 2; night = D.ease((u - .42) / .16) * (1 - D.ease((u - .86) / .14)); zz = u > .5 && u < .9; dd = u > .88 ? j + 2 : j + 1; }
  if (n >= W + 2){ h = net * (v.d - 1) + v.up * P(W + 2, .8, 1.8); day = v.d; dd = v.d - 1; }
  var c = function(a, b){ return D.mixc(a, b, night); };
  box(0, 0, 400, H, 0, D.grad(0, G, [c("#38a9f0", "#141043"), c("#8edcff", "#33297a"), c("#fff0b8", "#6d4f9c")]));
  if (night > 0) for (i = 0; i < 26; i++){ D.g.globalAlpha = night * (.5 + .4 * sn(.5, i)); ell(rnd(i) * 400, 50 + rnd(i + 40) * G * .6, 1.8, 1.8, "#fff"); } D.g.globalAlpha = 1;
  D.g.globalAlpha = 1 - night; D.at(74, 150 + night * 260, 1, D.T * .15, function(){ for (i = 0; i < 12; i++){ D.g.rotate(Math.PI / 6); D.path("#ffe07a", function(q){ q.moveTo(-7, -42); q.lineTo(0, -62); q.lineTo(7, -42); }); } ell(0, 0, 34, 34, "#ffd34d"); });
  D.g.globalAlpha = night; var my = 150 + (1 - night) * 260; ell(74, my, 30, 30, "#fff3c4"); ell(87, my - 7, 26, 26, "#1b1650"); D.g.globalAlpha = 1;
  if (night < 1){ D.g.globalAlpha = 1 - night; D.cloud(286 + 12 * sn(.03), 190, .9, "#fff"); D.cloud(20 + 10 * sn(.04), 270, .7, "#ffffffcc"); D.g.globalAlpha = 1; }
  ell(70, G + 60, 230, 120, c("#7fd36b", "#2c5a5a")); ell(350, G + 70, 230, 120, c("#6cc65f", "#264f55")); box(0, G, 400, H, 0, D.grad(G, H, [c("#5dbb55", "#234a50"), c("#38934a", "#19353f")]));
  D.tree(34, G + 4, 1.1, c("#45a54e", "#1f4a48"), c("#6fc764", "#2b5f55"));
  for (i = 0; i < 9; i++) ell(20 + i * 47, G + 26 + (i * 29) % 40, 4.5, 4.5, c(["#ff8fc0", "#fff7d0", "#ffd34d"][i % 3].length === 7 ? ["#ff8fc0", "#fff7d0", "#ffd34d"][i % 3] : "#ffffff", "#6a6fa8"));
  /* столб и метры */
  var px = 236; box(px - 15, TY, 30, v.top * m + 12, 7, c("#b9773f", "#5b3d57")); box(px - 15, TY, 9, v.top * m + 12, 5, c("#d89a5c", "#75506c"));
  var st = v.top > 10 ? 5 : v.top > 5 ? 2 : 1; for (i = 0; i <= v.top; i++){ var y = G - i * m; box(px + 15, y - 2, i % st ? 9 : 18, i % st ? 2 : 4, 2, "#fff"); if (i && i % st === 0) D.text(i + " " + D.w.m, px + 58, y, 19, "#fff", c("#2f6f9c", "#141043")); }
  var ty = TY; D.path(c("#3f9a45", "#24605a"), function(q){ q.moveTo(px, ty); q.quadraticCurveTo(px + 4, ty - 18, px + 2, ty - 26); }, 6); D.at(px + 2, ty - 24, 1, .05 * sn(.5), function(){ D.path(c("#6fd04f", "#3d8a6a"), function(q){ q.moveTo(0, 0); q.quadraticCurveTo(-46, -8, -50, -40); q.quadraticCurveTo(-14, -42, 0, 0); q.quadraticCurveTo(6, -40, 46, -42); q.quadraticCurveTo(44, -6, 0, 0); }); });
  /* следы: где улитка просыпалась */
  for (var d = 1; d <= dd && n >= W; d++){ if (n === W && k < 4.8) break; D.path("#ffffffb0", function(q){ q.moveTo(px - 70, G - d * net * m); q.lineTo(px - 18, G - d * net * m); }, 3); D.text(D.w.morn + " " + (d + 1), px - 112, G - d * net * m, 15, "#fff", "#2a1b52"); }
  var sy = G - h * m, top = n >= W + 2 ? P(W + 2, 2.4, .5) : 0; 
  if (top < 1){ snail(px - 15, sy, .82, -Math.PI / 2, zz); } else snail(px + 2, ty, .82, 0, false);
  if (zz) [0, 1, 2].forEach(function(j){ var u = (D.T * .5 + j / 3) % 1; D.g.globalAlpha = 1 - u; D.text("z", px - 90 - u * 22, sy - 30 - u * 50, 14 + u * 14, "#fff"); D.g.globalAlpha = 1; });
  if (n === 0) D.sign(118, G - .8 * v.top * m, v.top + " " + D.w.m, "", "#fff", D.back(P(0, 1.6, .5)));
  if (n === 1) D.sign(110, sy + 6, "+" + v.up, "", "#8fe0a0", D.back(P(1, 1, .4)));
  if (n === 2) D.sign(96, sy + 34, "−" + v.dn, "", "#ff9ab0", D.back(P(2, 1.8, .4)));
  if (n === 3) D.text("?", 74, G - .72 * v.top * m + 6 * sn(.6), 100, "#ffd34d", "#2a1b52");
  if (day) D.sign(322, 104, D.w.day.replace("{n}", day), "", "#ffd34d", n === W ? D.back(P(W, 0, .4)) : 1);
  if (n >= W + 2) D.confetti(D.cl((k - 2.6) / 2.4));
}

/* ---------- 3. Автобус ---------- */
/* расставляем зверей по местам: s сколько едет сначала, go: [вышли, вошли] на каждой остановке */
var ZOO = ["hare", "cat", "pig", "frog", "bear", "panda", "hog", "raccoon"];
function ride(v){
  if (v.R) return v.R;
  var s = ZOO.map(function(a, i){ return i < v.s ? a : null; }), out = ZOO.slice(v.s), all = [s.slice()], turn = 0;
  var ST = v.go.map(function(x){ var o = [], n = []; while (o.length < x[0]){ var p = (turn * 3 + 1) % 8; turn++; if (s[p]){ o.push(s[p]); s[p] = null; } } while (n.length < x[1]){ var a = out.shift(); n.push(a); s[s.indexOf(null)] = a; } out = out.concat(o); all.push(s.slice()); return {o:o, i:n}; });
  return v.R = {ST:ST, SEAT:all};
}
function bus(n, k, P, v){
  var H = D.H, G = D.G, i, ST = ride(v).ST, SEAT = v.R.SEAT, Z = ST.length, Q = Z + 1, stop = n >= 1 && n <= Z ? n : 0, go = 1.5, off = 520 * (stop ? n - 1 + D.ease(k / go) : n > Z ? Z + D.cl(k / 9) * .5 : 0), mov = n === 0 ? 0 : stop ? k < go : n === Q && k < 9;
  if (n > Q) off = 520 * (Z + .5);
  box(0, 0, 400, H, 0, D.grad(0, G, ["#ff8f5a", "#ffc36b", "#ffeeb5"])); ell(300, 170, 38, 38, "#fff6cf"); D.cloud(((60 - off * .06) % 520 + 520) % 520 - 90, 150, .9, "#ffffffc0"); D.cloud(((330 - off * .09) % 560 + 560) % 560 - 90, 215, .65, "#ffffffa0");
  for (i = 0; i < 9; i++){ var hx = ((i * 78 - off * .3) % 702 + 702) % 702 - 100, hh = 120 + (i * 53) % 110, hc = ["#c7577a", "#e0785c", "#8c5bb0"][i % 3]; box(hx, G - 40 - hh, 66, hh + 40, 7, hc); D.path(["#8a3558", "#a84c3c", "#5f3a86"][i % 3], function(q){ q.moveTo(hx - 6, G - 38 - hh); q.lineTo(hx + 33, G - 72 - hh); q.lineTo(hx + 72, G - 38 - hh); }); for (var j = 0; j < 4; j++) box(hx + 11 + j % 2 * 26, G - 22 - hh + (j >> 1) * 38, 17, 22, 4, (i + j) % 3 ? "#ffe9a8" : "#7a4470"); }
  for (i = 0; i < 5; i++){ var tx = ((i * 150 - off * .65) % 750 + 750) % 750 - 120; D.tree(tx, G - 14, 1.05, "#3f9a63", "#62bb78"); }
  box(0, G - 18, 400, 60, 0, "#e9d2b0"); box(0, G + 6, 400, H, 0, "#54506e"); for (i = 0; i < 7; i++) box(((i * 90 - off) % 630 + 630) % 630 - 90, G + 58, 48, 7, 3, "#ffe9a8");
  /* знаки остановок стоят на дороге */
  ST.forEach(function(x, s){ var sx = 372 + 520 * (s + 1) - off - (0); if (sx > -40 && sx < 460){ box(sx - 3, G - 150, 6, 156, 3, "#5b5f7d"); box(sx - 22, G - 184, 44, 44, 11, "#2f7de0"); D.at(sx, G - 162, .55, 0, function(){ box(-24, -20, 48, 34, 8, "#fff"); box(-18, -14, 15, 13, 3, "#2f7de0"); box(3, -14, 15, 13, 3, "#2f7de0"); ell(-13, 16, 6, 6, "#fff"); ell(13, 16, 6, 6, "#fff"); }); } });
  /* места */
  var seats = SEAT[stop ? n - 1 : n >= Q ? Z : 0].slice(), door = 0, walk = [];
  if (stop){ var x = ST[n - 1], t0 = go + .3; x.o.forEach(function(a, i){ var s = t0 + i * .55; if (k > s){ seats[seats.indexOf(a)] = null; walk.push([a, mix(306, 460, D.cl((k - s) / 1.6)), 1, k - s]); } if (k > s - .2 && k < s + .5) door = 1; });
    var t1 = t0 + x.o.length * .55 + (x.o.length ? .5 : 0); x.i.forEach(function(a, i){ var s = t1 + i * .6; if (k > s && k < s + 1.3) walk.push([a, mix(460, 306, (k - s) / 1.3), -1, 9]); if (k >= s + 1.3) seats[SEAT[n].indexOf(a)] = a; if (k > s + .7 && k < s + 1.5) door = 1; }); }
  var jy = mov ? 2.4 * Math.abs(sn(2.2)) : .6 * sn(1), y = G - 268 - jy;
  D.shadow(186, G + 34, 190);
  D.at(0, y, 1, 0, function(){
    box(14, 0, 330, 278, 30, "#e23f55"); box(14, 118, 330, 22, 0, "#ffd34d"); box(26, 8, 300, 9, 5, "#ffffff50");
    seats.forEach(function(a, i){ var x = 28 + i % 4 * 62 + (i < 4 ? 0 : 0), wy = i < 4 ? 26 : 150; box(x, wy, 55, 78, 12, "#7a1f3a"); box(x + 3, wy + 3, 49, 72, 10, D.grad(wy, wy + 76, ["#bfeaff", "#7fc6ef"])); if (a){ D.g.save(); D.g.beginPath(); D.g.roundRect(x + 3, wy - 14, 49, 89, 10); D.g.clip(); D.at(x + 27.5, wy + 47 + (mov ? 2 * sn(2.2, i) : 0), .62, .05 * sn(.5, i), function(){ D.head(a, ""); }); box(x, wy + 66, 60, 12, 0, D.KIND[a].sh); D.g.restore(); }
      if (n === Q && v.ask === "ride"){ var cu = 72 * D.back(P(Q, 0, .5)); box(x + 3, wy - 14, 49, cu + 17, 10, "#ffb84d"); for (var j = 0; j < 4; j++) box(x + 9 + j * 11, wy - 10, 4, cu + 8, 2, "#e8953a"); } });
    box(280, 26, 52, 78, 12, "#7a1f3a"); box(283, 29, 46, 72, 10, "#bfeaff"); D.star(306, 66, 17, "#e23f55");
    box(279, 148, 54, 118, 10, "#7a1f3a"); if (door) box(283, 152, 46, 114, 7, "#3b1730"); else { box(283, 152, 21, 114, 6, "#9fdcfa"); box(308, 152, 21, 114, 6, "#9fdcfa"); }
    ell(336, 232, 8, 10, "#fff3b0"); box(20, 262, 318, 14, 5, "#a82840");
  });
  [82, 236].forEach(function(wx){ ell(wx, G + 14, 29, 29, "#2b2740"); ell(wx, G + 14, 14, 14, "#cfd3e6"); D.at(wx, G + 14, 1, off / 29, function(){ box(-2, -13, 4, 26, 2, "#7c809c"); box(-13, -2, 26, 4, 2, "#7c809c"); }); });
  walk.forEach(function(w){ D.beast({k:w[0], x:w[1], y:G + 38, s:.86, d:w[2], walk:1}); });
  if (stop){ var s = ST[n - 1], lab = [s.o.length ? "−" + s.o.length : "", s.i.length ? "+" + s.i.length : ""].filter(Boolean).join("   "); D.sign(200, y - 38, lab, "", "#fff", D.back(P(n, 2, .4))); }
  if (n === 0) D.sign(186, y - 38, D.w.riders.replace("{n}", v.s), "", "#fff", D.back(P(0, 1.2, .5)));
  if (n === Q) D.text("?", 200, y - 52 + 5 * sn(.6), 84, "#ffd34d", "#2a1b52");
  /* решение: остановки по порядку, счёт по шагам или только те, кто вышел */
  var z = n - Q - 1; if (z < 0) return;
  if (v.ask === "ride"){ var a = v.s; for (i = 0; i < z; i++) a += v.go[i][1] - v.go[i][0]; if (z < Z){ var x = v.go[z]; D.sign(200, y - 42, a + (x[0] ? " − " + x[0] : "") + (x[1] ? " + " + x[1] : "") + " = " + (a + x[1] - x[0]), "", "#ffd34d", D.back(P(n, .5, .5))); } }
  else {
    var sum = 0, e = z > 0; for (i = 0; i < Z; i++){ sum += v.go[i][0]; var p = e ? 1 : D.back((k - .9 - i * .75) / .4); if (p > 0) D.at(74 + i * 84, y - (v.ask === "out" && e ? 104 : 44), p, 0, tile.bind(null, v.ask === "out" ? v.go[i][0] : i + 1)); }
    if (v.ask === "out" && e) D.sign(200, y - 36, "= " + sum, "", "#ffd34d", 1.2 * D.back(P(n, .3, .5)));
  }
  if (z === (v.ask === "ride" ? Z - 1 : v.ask === "out" ? 1 : 0)) D.confetti(D.cl((k - (z ? 1 : 3.6)) / 2.4));
}
function tile(t){ box(-27, -30, 54, 60, 15, "#2f7de0"); box(-22, -25, 44, 50, 11, "#fff"); D.text(t, 0, 1, 32, "#2f7de0"); }

/* ---------- показ ---------- */
var CUR = 0;
/* one: только эта задача (мультик дня), done: что сделать в конце */
function play(id, one, done){
  var key = id.replace("t-", ""), s = STORY[key], X = one === undefined ? s.v : [s.v[one]], at = 0, ok = 0, v, T, n = 0, k = 0, last = 0, busy = false, est = 3, mode = "", my = ++CUR, turn = 0;
  A.screen("game trd", '<div data-nt="1"><canvas id="tcv"></canvas><div class="trbar"><button id="ex" aria-label="✕">✕</button><div class="trpr"></div><button id="snd" aria-label="🔊">' + (S.snd ? "🔊" : "🔇") + '</button></div>' +
    '<div class="trlow"><p id="tcap"></p><div id="topt" hidden></div><div id="tend" hidden><button id="tag2">' + w("again") + '</button><button id="tnx"></button></div></div></div>');
  function $(i){ return document.getElementById(i); }
  var cv = $("tcv"), dead = false;
  function w(q){ return W[q][li()]; }
  D.w = {}; Object.keys(W).forEach(function(q){ D.w[q] = w(q); });
  function live(){ return my === CUR && cv.isConnected; }
  function quit(){ CUR++; if (A.H) A.H.hush(); dead = true; window.removeEventListener("resize", size); }
  function size(){ if (!live()) return; var d = Math.min(devicePixelRatio || 1, 2.5); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; }
  function paint(){
    var g = cv.getContext("2d"), z = cv.width / 400; if (!z) return; D.g = g; D.H = cv.height / z; D.G = Math.max(D.H - 235, D.H * .62); g.setTransform(z, 0, 0, z, 0, 0); g.globalAlpha = 1;
    s.draw(n, k, function(a, b, d){ return n < a ? 0 : n > a ? 1 : D.ease((k - b) / d); }, v);
  }
  /* голос: Hadija.say сама останавливается, когда приложение свернули, и повторяет фразу потом */
  function say(t){ var q = ++turn; t = t.replace(/\*/g, ""); est = 1 + t.length * .066; busy = false; if (A.H) A.H.hush(); var l = I18.isX(A.LANG()) ? "en" : A.LANG(); if (!S.snd || !A.H || !A.H.canSay(l, t)) return; busy = true; A.H.say([[l, t]], function(){ if (q === turn) busy = false; }); }
  function caption(t){ $("tcap").innerHTML = t.split(/(\*[^*]+\*)/).map(function(p){ var b = p[0] === "*"; return p.replace(/\*/g, "").split(" ").map(function(x){ return x ? '<span' + (b ? ' class="n"' : "") + '>' + A.esc(x) + '</span>' : ""; }).join(" "); }).join(""); }
  function beat(x){ n = x; k = 0; var t = x < T.say.length ? T.say[x] : T.why[x - T.say.length]; caption(t); say(t); if (x) Live.sfx("pop"); }
  function open(i){ at = i; v = X[i]; T = TX[key][li()](v); mode = "say"; $("topt").hidden = $("tend").hidden = true; app().querySelector(".trpr").innerHTML = X.map(function(_, j){ return '<i><b style="width:' + (j < i ? 100 : 0) + '%"></b></i>'; }).join(""); beat(0); }
  function app(){ return A.app; }
  function bar(p){ var b = app().querySelectorAll(".trpr b")[at]; if (b) b.style.width = Math.round(p * 100) + "%"; }
  function tick(now){
    if (dead) return; if (!live()){ quit(); return; }
    var dt = last ? Math.min(.05, (now - last) / 1000) : 0, N = T.say.length, M = minOf(s, v, n, N); last = now; D.T += dt; k += dt * (D.fast || 1); paint(); /* fast: ускорение для проверки */
    var c = $("tcap").children, q = Math.ceil(D.cl(k / Math.max(1, est * .85)) * c.length); for (var i = 0; i < q; i++) c[i].classList.add("on");
    bar(mode === "end" ? 1 : (mode === "why" ? .7 + .3 * (n - N + D.cl(k / Math.max(M, est))) / T.why.length : .7 * Math.min(1, (n + D.cl(k / Math.max(M, est))) / N)));
    /* следующая сцена: рисунок доигран и голос договорил */
    if ((mode === "say" && n < N - 1 || mode === "why") && k > Math.max(M, est) && (!busy || k > est * 2.5 + 3)){ if (mode === "say" || n < N + T.why.length - 1) beat(n + 1); else finish(); }
    else if (mode === "say" && n === N - 1 && k > Math.max(.8, est * .6)) ask();
    requestAnimationFrame(tick);
  }
  function ask(){
    mode = "ask"; Live.sfx("open"); var o = $("topt"), done = false; o.hidden = false;
    o.innerHTML = A.shuffle(v.o).map(function(x){ return '<button data-v="' + x + '">' + x + (key === "snail" ? w("ord") : "") + (s.u ? '<small>' + w(typeof s.u === "function" ? s.u(v) : s.u) + '</small>' : "") + '</button>'; }).join("");
    o.querySelectorAll("button").forEach(function(b){ b.onclick = function(){
      if (done || mode !== "ask") return; done = true; var good = +b.dataset.v === v.a, t = w(good ? "yes" : "no"); b.className = good ? "yes" : "no"; if (good) ok++; else Errs.add(id, T.say.join(" ").replace(/\*/g, ""), said(b), said(o.querySelector('[data-v="' + v.a + '"]')), true); if (!good) o.querySelector('[data-v="' + v.a + '"]').className = "yes";
      Live.sfx(good ? "ok" : "no"); if (good) Live.burstAt(b, ["⭐", "✨", "💛"], 9, 90); $("tcap").innerHTML = '<span class="on n">' + t + '</span>'; say(t);
      A.later(function(){ if (!live() || mode !== "ask") return; o.hidden = true; mode = "why"; beat(T.say.length); }, 2600);
    }; });
  }
  function said(b){ var s = b.querySelector("small"); return b.dataset.v + (key === "snail" ? w("ord") : "") + (s ? " " + s.textContent : ""); }
  function finish(){ mode = "end"; $("tend").hidden = false; $("tnx").textContent = w(at < X.length - 1 ? "next" : "end") + (at < X.length - 1 ? " ›" : ""); }
  $("ex").onclick = function(){ quit(); if (done) done(-1); else A.isl("toon"); };
  $("snd").onclick = function(){ S.snd = !S.snd; A.save(); this.textContent = S.snd ? "🔊" : "🔇"; if (!S.snd){ turn++; busy = false; if (A.H) A.H.hush(); } };
  /* посмотреть ещё раз можно сколько угодно: ответ уже засчитан */
  $("tag2").onclick = function(){ $("tend").hidden = true; mode = "why"; beat(T.say.length); };
  $("tnx").onclick = function(){ this.disabled = true; if (at < X.length - 1){ this.disabled = false; Live.sfx("open"); open(at + 1); return; } quit(); if (done){ done(ok); return; } A.reward(A.lesson(id), ok, X.length, null, ""); };
  window.addEventListener("resize", size); size(); D.T = 0;
  D.load().then(function(){ if (!live()) return; open(0); requestAnimationFrame(tick); });
  window.Toon.now = {go:open, still:function(i, a, b){ quit(); v = X[i]; T = TX[key][li()](v); n = a; k = b; D.T = 1 + b; $("tcap").textContent = ""; cv.width = cv.clientWidth * 1; cv.height = cv.clientHeight * 1; paint(); return cv.toDataURL("image/jpeg", .85); }, state:function(){ return [mode, at, n, k, ok]; }};
}
/* остров в разделе «Логика» */
function L(id, ic, t, s){ return {id:"t-" + id, toon:true, ic:ic, t:{ru:t[0], uz:t[1], en:t[2]}, s:{ru:s[0], uz:s[1], en:s[2]}}; }
if (window.LOGIC) LOGIC.unshift({id:"toon", ic:"🎬", c:"#f08a24", t:{ru:"Мультики-загадки", uz:"Multfilm-topishmoqlar", en:"Cartoon riddles"}, s:{ru:"Смотри мультик и отвечай на вопрос", uz:"Multfilmni ko‘r va savolga javob ber", en:"Watch the cartoon and answer"}, L:[
  L("note", "💵", ["Фальшивые деньги", "Soxta pul", "The fake note"], ["Сколько потерял Фокс?", "Fox qancha yo‘qotdi?", "How much did Fox lose?"]),
  L("snail", "🐌", ["Улитка на столбе", "Ustundagi shilliqqurt", "The snail on the pole"], ["На какой день она доползёт?", "U nechanchi kuni yetadi?", "On which day will it get there?"]),
  L("bus", "🚌", ["Хитрый автобус", "Ayyor avtobus", "The tricky bus"], ["Слушай очень внимательно", "Juda diqqat bilan tingla", "Listen very carefully"])]});
/* мультик дня: каждый день другая задача. 1 класс видит только лёгкие, 2 класс лёгкие и средние */
function today(){
  var m = S.cls === 1 ? 1 : S.cls === 2 ? 2 : 3, K = Object.keys(STORY), n = A.dayN(), i = n % (K.length * m);
  return [K[i % K.length], Math.floor(i / K.length)];
}
window.Toon = {init:function(a){ A = a; S = a.S; }, play:play, STORY:STORY, up1:up1, ru:ru, today:today,
  fits:function(){ return S.cls !== 0; }, day:function(done){ var t = today(); play("t-" + t[0], t[1], done); },
  /* новая история из другого файла: рисунок и числа, тексты на пяти языках, слова на рисунках, строка на острове */
  add:function(q, s, tx, w, ic, t, d){ STORY[q] = s; TX[q] = tx; Object.keys(w || {}).forEach(function(x){ W[x] = w[x]; }); if (window.LOGIC) LOGIC[0].L.push(L(q, ic, t, d)); },
  /* все фразы языка: для записи голоса и для проверки */
  lines:function(l){ var o = [], i = LG.indexOf(l); Object.keys(STORY).forEach(function(q){ STORY[q].v.forEach(function(v){ var t = TX[q][i](v); t.say.concat(t.why).forEach(function(x){ x = x.replace(/\*/g, ""); if (o.indexOf(x) < 0) o.push(x); }); }); }); return o.concat(W.yes[i], W.no[i]); }};
})();
