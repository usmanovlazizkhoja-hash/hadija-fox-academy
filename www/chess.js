/* Hadija & Fox Academy — раздел «Шахматы»: острова с уроками, задачи и партия с соперниками.
   Правила и соперник в chessai.js, готовые задачи в chessdata.js. Урок: сначала Фокс объясняет, потом ребёнок решает на доске.
   Тексты пишутся как "русский|узбекский|английский". */
(function(){
"use strict";
var C = window.CH;
function o3(s){ s = s.split("|"); return {ru:s[0], uz:s[1], en:s[2]}; }
function I(id, ic, c, t, s, L){ return {id:id, ic:ic, c:c, t:o3(t), s:o3(s), L:L}; }
function L(id, ic, t, s, k, x){ var l = {id:id, ic:ic, t:o3(t), s:o3(s), ch:1, k:k}; for (var i in x || {}) l[i] = x[i]; return l; }
var MATE8 = "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1";

/* ---------- острова и уроки: th шаги Фокса {x текст, f позиция, d точки, g зелёные поля} ---------- */
window.CHESS = [
I("ch1", "♞", "#7b4fd6", "Остров фигур|Donalar oroli|Island of pieces", "Как ходит каждая фигура|Har bir dona qanday yuradi|How every piece moves", [
 L("c-board", "🏁", "Доска и поля|Taxta va kataklar|The board and squares", "Найди поле по имени|Katakni nomi bilan top|Find a square by its name", "tap", {th:[
  {x:"Шахматная доска это 64 поля. Столбцы называются буквами от a до h, ряды цифрами от 1 до 8.|Shaxmat taxtasi 64 katak. Ustunlar a dan h gacha harflar, qatorlar 1 dan 8 gacha raqamlar bilan ataladi.|A chessboard has 64 squares. Columns have letters from a to h, rows have numbers from 1 to 8."},
  {x:"Имя поля: сначала буква, потом цифра. Вот поле e4.|Katak nomi: avval harf, keyin raqam. Mana e4 katagi.|The name of a square is a letter, then a number. This is e4.", g:"e4"},
  {x:"Так фигуры стоят в начале. Белые ферзь и король рядом, ферзь стоит на поле своего цвета.|Boshida donalar shunday turadi. Farzin va shoh yonma-yon, farzin o‘z rangidagi katakda.|This is the starting position. The queen and king stand together, the queen on her own colour.", f:C.START, g:"d1 d8"}]}),
 L("c-rook", "♜", "Ладья|Rux|The rook", "Ходит прямо, сколько хочет|To‘g‘ri yuradi, xohlagancha|Moves straight, any distance", "walk", {p:4, th:[
  {x:"Ладья ходит прямо: вверх, вниз, влево и вправо, на сколько хочешь полей.|Rux to‘g‘ri yuradi: tepaga, pastga, chapga va o‘ngga, xohlagancha katak.|The rook moves straight: up, down, left and right, as far as you like.", f:"8/8/8/8/3R4/8/8/8 w - - 0 1", d:1},
  {x:"Перепрыгивать нельзя. Чужую фигуру можно взять: ладья встаёт на её место.|Sakrab o‘tish mumkin emas. Raqib donasini olish mumkin: rux uning o‘rniga turadi.|It cannot jump. It can take an enemy piece: the rook goes to its square.", f:"8/8/3p4/8/1P1R2n1/8/8/8 w - - 0 1", d:1}]}),
 L("c-bishop", "♝", "Слон|Fil|The bishop", "Ходит наискосок|Diagonal bo‘ylab yuradi|Moves diagonally", "walk", {p:3, th:[
  {x:"Слон ходит только наискосок, на сколько хочешь полей.|Fil faqat diagonal bo‘ylab yuradi, xohlagancha katak.|The bishop moves only diagonally, as far as you like.", f:"8/8/8/8/3B4/8/8/8 w - - 0 1", d:1},
  {x:"Слон всю игру остаётся на полях одного цвета. Поэтому слонов два: белопольный и чернопольный.|Fil o‘yin davomida bir rangli kataklarda qoladi. Shuning uchun fil ikkita: oq va qora kataklarda.|A bishop stays on one colour all game. That is why you have two: one for light and one for dark squares.", f:"8/8/8/8/8/8/8/2B2B2 w - - 0 1", d:1}]}),
 L("c-queen", "♛", "Ферзь|Farzin|The queen", "Самая сильная фигура|Eng kuchli dona|The strongest piece", "walk", {p:5, th:[
  {x:"Ферзь умеет всё, что ладья и слон вместе: ходит прямо и наискосок.|Farzin rux va fil qila oladigan hamma narsani qiladi: to‘g‘ri va diagonal bo‘ylab yuradi.|The queen can do what a rook and a bishop do together: she moves straight and diagonally.", f:"8/8/8/8/3Q4/8/8/8 w - - 0 1", d:1},
  {x:"Это самая сильная фигура. Береги ферзя и не выводи его слишком рано.|Bu eng kuchli dona. Farzinni asra va uni juda erta chiqarma.|She is the strongest piece. Look after your queen and don’t bring her out too early.", f:C.START, g:"d1"}]}),
 L("c-king", "♚", "Король|Shoh|The king", "На одно поле в любую сторону|Har tomonga bitta katak|One square in any direction", "walk", {p:6, th:[
  {x:"Король ходит на одно поле в любую сторону. Он самый важный: потерять его нельзя.|Shoh har tomonga bitta katak yuradi. U eng muhim: uni yo‘qotib bo‘lmaydi.|The king moves one square in any direction. He is the most important piece: you cannot lose him.", f:"8/8/8/8/3K4/8/8/8 w - - 0 1", d:1},
  {x:"Королю нельзя вставать туда, где его возьмут. Здесь ладья закрыла целый столбец.|Shoh uni olishlari mumkin bo‘lgan katakka tura olmaydi. Bu yerda rux butun ustunni yopgan.|The king may not step where he can be taken. Here the rook closes a whole column.", f:"4r3/8/8/8/3K4/8/8/8 w - - 0 1", d:1}]}),
 L("c-knight", "♞", "Конь|Ot|The knight", "Прыгает буквой Г|G harfi bilan sakraydi|Jumps in an L shape", "walk", {p:2, th:[
  {x:"Конь прыгает буквой Г: два поля прямо и одно вбок.|Ot G harfi kabi sakraydi: ikki katak to‘g‘ri va bitta yonga.|The knight jumps in an L shape: two squares straight and one to the side.", f:"8/8/8/8/3N4/8/8/8 w - - 0 1", d:1},
  {x:"Только конь умеет перепрыгивать через фигуры. И каждый прыжок меняет цвет поля.|Faqat ot donalar ustidan sakrab o‘ta oladi. Har sakrashda katak rangi almashadi.|Only the knight can jump over pieces. Each jump changes the colour of its square.", f:"8/8/8/2ppp3/2pNp3/2ppp3/8/8 w - - 0 1", d:1}]}),
 L("c-pawn", "♟", "Пешка|Piyoda|The pawn", "Вперёд, а берёт наискосок|Oldinga yuradi, qiyalab oladi|Goes forward, takes diagonally", "pawn", {p:1, th:[
  {x:"Пешка ходит только вперёд на одно поле. Со своего первого места может шагнуть и на два.|Piyoda faqat oldinga bitta katak yuradi. Boshlang‘ich joyidan ikki katak ham yura oladi.|The pawn goes forward one square. From its first place it may go two.", f:"8/8/8/8/8/8/3P4/8 w - - 0 1", d:1},
  {x:"Берёт пешка не прямо, а наискосок вперёд, на одно поле.|Piyoda raqib donasini to‘g‘ridan emas, qiyalab oldinga bitta katakda oladi.|A pawn takes not straight ahead but one square diagonally forward.", f:"8/8/8/2ppp3/3P4/8/8/8 w - - 0 1", d:1},
  {x:"Дошла до последнего ряда? Она превращается в ферзя!|Oxirgi qatorga yetdimi? U farzinga aylanadi!|Has it reached the last row? It turns into a queen!", f:"8/3P4/8/8/8/8/8/8 w - - 0 1", d:1}]})]),
I("ch2", "⚖️", "#2f9fe0", "Остров правил|Qoidalar oroli|Island of rules", "Шах, рокировка, мат и пат|Shax, rokirovka, mot va pat|Check, castling, mate and stalemate", [
 L("c-val", "⚖️", "Сколько стоит фигура|Dona qancha turadi|What a piece is worth", "Выгодно ли меняться|Almashish foydalimi|Is the exchange good?", "val", {th:[
  {x:"Сила фигур в очках: пешка 1, конь 3, слон 3, ладья 5, ферзь 9. Король бесценный.|Donalar kuchi ochkoda: piyoda 1, ot 3, fil 3, rux 5, farzin 9. Shoh bebaho.|Points show strength: pawn 1, knight 3, bishop 3, rook 5, queen 9. The king is priceless.", f:"8/8/8/8/8/8/8/PNBRQK2 w - - 0 1"},
  {x:"Перед обменом посчитай: что отдаю и что получаю. Отдать коня за ладью выгодно: 3 меньше 5.|Almashishdan oldin hisobla: nima beraman va nima olaman. Otni ruxga almashish foydali: 3 soni 5 dan kichik.|Count before you exchange: what do I give and what do I get? A knight for a rook is good: 3 is less than 5.", f:"8/8/8/8/2N1r3/8/8/8 w - - 0 1", g:"c4 e4"}]}),
 L("c-check", "⚡", "Шах|Shax|Check", "Королю угрожают?|Shohga hujum bormi?|Is the king attacked?", "chk", {th:[
  {x:"Если фигура напала на короля, это шах. Короля надо спасать сразу же.|Agar dona shohga hujum qilsa, bu shax. Shohni darrov qutqarish kerak.|When a piece attacks the king, it is check. The king must be saved at once.", f:"4k3/8/8/8/8/8/8/4R1K1 b - - 0 1", g:"e1 e8"},
  {x:"Есть три спасения: уйти королём, закрыться другой фигурой или взять того, кто нападает.|Uch xil najot bor: shoh bilan ketish, boshqa dona bilan to‘sish yoki hujum qilganni olish.|There are three ways out: move the king, block with another piece, or take the attacker.", f:"4k3/8/8/b7/8/8/8/4R1K1 b - - 0 1", g:"d8 f8 d7 f7 e1"}]}),
 L("c-cast", "🏰", "Рокировка|Rokirovka|Castling", "Король прячется за ладью|Shoh rux ortiga yashirinadi|The king hides behind the rook", "cast", {th:[
  {x:"Рокировка это ход двумя фигурами. Король идёт на два поля к ладье, ладья перепрыгивает через него.|Rokirovka bir yurishda ikki dona yuradi. Shoh rux tomon ikki katak yuradi, rux uning ustidan o‘tadi.|Castling moves two pieces at once. The king goes two squares towards the rook, and the rook jumps over him.", f:"4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1", g:"g1 f1"},
  {x:"Нельзя, если король или ладья уже ходили, между ними стоят фигуры, королю шах или он пройдёт через битое поле.|Mumkin emas, agar shoh yoki rux yurgan bo‘lsa, orada dona tursa, shohga shax bo‘lsa yoki u hujumdagi katakdan o‘tsa.|Not allowed if the king or rook has moved, pieces stand between them, the king is in check or passes an attacked square.", f:"4kr2/8/8/8/8/8/6PP/4K2R w K - 0 1", g:"f1"}]}),
 L("c-prom", "👑", "Превращение и взятие на проходе|Aylanish va yo‘l-yo‘lakay olish|Promotion and en passant", "Два секрета пешки|Piyodaning ikki siri|Two secrets of the pawn", "prom", {th:[
  {x:"Пешка на последнем ряду превращается в любую фигуру, кроме короля. Почти всегда берут ферзя.|Piyoda oxirgi qatorda shohdan boshqa istalgan donaga aylanadi. Deyarli doim farzin olinadi.|On the last row a pawn turns into any piece except a king. Almost always it is a queen.", f:"8/2P5/8/8/8/8/8/8 w - - 0 1", d:1},
  {x:"Чужая пешка прыгнула на два поля и встала рядом с твоей? Следующим ходом её можно взять, будто она шагнула на одно.|Raqib piyodasi ikki katak sakrab, senikining yoniga turdimi? Keyingi yurishda uni go‘yo bitta yurgandek olsa bo‘ladi.|Did an enemy pawn jump two squares and land next to yours? On the next move you may take it as if it had moved one.", f:"8/8/8/3pP3/8/8/8/8 w - d6 0 1", g:"d6 d5"}]}),
 L("c-end", "🏁", "Мат, пат или шах|Mot, pat yoki shax|Mate, stalemate or check", "Чем закончилась партия|O‘yin qanday tugadi|How did the game end?", "end", {th:[
  {x:"Мат: королю шах и спастись нельзя. Партия выиграна!|Mot: shohga shax va najot yo‘q. O‘yin yutildi!|Mate: the king is in check and cannot be saved. The game is won!", f:MATE8.replace("5Q2", "6Q1"), g:"g7 h8"},
  {x:"Пат: шаха нет, но ходить некуда. Это ничья, никто не выиграл.|Pat: shax yo‘q, lekin yurishga joy yo‘q. Bu durang, hech kim yutmadi.|Stalemate: no check, but no move either. It is a draw, nobody wins.", f:MATE8, g:"h8"}]})]),
I("ch3", "🎯", "#e0559a", "Остров мата|Mot oroli|Island of checkmate", "Задачи: найди лучший ход|Masalalar: eng yaxshi yurishni top|Puzzles: find the best move", [
 L("c-m1a", "🎯", "Мат в один ход: лёгкие|Bir yurishda mot: oson|Mate in one: easy", "Фигур мало, мат рядом|Donalar kam, mot yaqin|Few pieces, mate is near", "puz", {b:"m1a", th:[
  {x:"Ищи шах, от которого королю некуда уйти, нельзя закрыться и нельзя взять нападающего.|Shunday shax qidirki, shoh qocholmasin, to‘sib bo‘lmasin va hujum qilganni olib bo‘lmasin.|Look for a check where the king cannot run, nobody can block and the attacker cannot be taken.", f:"6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1", g:"e1 e8"},
  {x:"Вот он: ладья на последнем ряду, а свои пешки не пускают короля.|Mana u: rux oxirgi qatorda, o‘z piyodalari esa shohni chiqarmaydi.|Here it is: the rook on the last row, and the king’s own pawns block him.", f:"4R1k1/5ppp/8/8/8/8/8/6K1 b - - 0 1", g:"e8 g8"}]}),
 L("c-hang", "🎁", "Забери бесплатно|Tekinga ol|Take it for free", "Фигура без защиты|Himoyasiz dona|An unprotected piece", "puz", {b:"hang", th:[
  {x:"Перед каждым ходом смотри: есть ли у соперника фигура без защиты? Её можно взять даром.|Har yurishdan oldin qara: raqibda himoyasiz dona bormi? Uni tekinga olsa bo‘ladi.|Before each move look: does the other side have an unprotected piece? You can take it for free.", f:"6k1/5ppp/8/3n4/8/8/5PPP/3R2K1 w - - 0 1", g:"d1 d5"}]}),
 L("c-fork", "🍴", "Вилка|Sanchqi|The fork", "Один ход, два нападения|Bir yurish, ikki hujum|One move, two attacks", "puz", {b:"fork", th:[
  {x:"Вилка: одна фигура нападает сразу на двух. Спасти обеих соперник не успеет.|Sanchqi: bitta dona birdan ikkitasiga hujum qiladi. Raqib ikkalasini qutqara olmaydi.|A fork: one piece attacks two at once. The other side cannot save both.", f:"r3k3/2N5/8/8/8/8/8/6K1 b - - 0 1", g:"a8 e8"}]}),
 L("c-esc", "🛡️", "Спаси короля|Shohni qutqar|Save the king", "Тебе шах: выбери лучшую защиту|Senga shax: eng yaxshi himoyani tanla|You are in check: choose the best defence", "puz", {b:"esc", th:[
  {x:"Тебе шах! Сначала проверь: можно ли взять нападающего? Потом: закрыться? И только потом уходи королём.|Senga shax! Avval tekshir: hujum qilganni olsa bo‘ladimi? Keyin: to‘ssa bo‘ladimi? Shundan keyin shoh bilan ket.|You are in check! First: can you take the attacker? Then: can you block? Only then move the king.", f:"6k1/8/8/8/1b6/8/3B4/4K2R w - - 0 1"}]}),
 L("c-m1b", "🏹", "Мат в один ход: сложные|Bir yurishda mot: qiyin|Mate in one: hard", "Фигур много, мат один|Donalar ko‘p, mot bitta|Many pieces, only one mate", "puz", {b:"m1b", th:[
  {x:"Фигур много, а мат один. Перебирай шахи по очереди: сначала ферзём, потом ладьями, потом остальными.|Donalar ko‘p, mot esa bitta. Shaxlarni navbat bilan ko‘r: avval farzin, keyin ruxlar, keyin qolganlari.|There are many pieces but only one mate. Try the checks in turn: first the queen, then the rooks, then the others."}]}),
 L("c-m2", "🧠", "Мат в два хода|Ikki yurishda mot|Mate in two", "Думай за себя и за соперника|O‘zing va raqib uchun o‘yla|Think for both sides", "puz", {b:"m2", th:[
  {x:"Найди первый ход, соперник ответит сам, и ты поставишь мат. Представь его лучший ответ до того, как сходить.|Birinchi yurishni top, raqib javob beradi va sen mot qilasan. Yurishdan oldin uning eng yaxshi javobini tasavvur qil.|Find the first move, the other side will answer, then you give mate. Picture the best answer before you move."}]})]),
I("ch4", "🏆", "#e8873a", "Турнир с Фоксом|Foks bilan turnir|Tournament with Fox", "Пять соперников и игра вдвоём|Besh raqib va ikki kishilik o‘yin|Five opponents and a game for two", [
 L("c-open", "🚪", "Как начать партию|O‘yinni qanday boshlash|How to start a game", "Три правила начала|Boshlashning uch qoidasi|Three rules of the opening", "open", {th:[
  {x:"Правило первое: займи центр. Ходи пешкой e или d на два поля.|Birinchi qoida: markazni egalla. e yoki d piyodasini ikki katak yur.|Rule one: take the centre. Move the e or d pawn two squares.", f:"rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1", g:"d4 e4 d5 e5"},
  {x:"Правило второе: выведи коней и слонов. Каждую фигуру по одному разу.|Ikkinchi qoida: ot va fillarni chiqar. Har birini bir martadan.|Rule two: bring out knights and bishops. Move each piece once.", f:"r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1", g:"f3 c4"},
  {x:"Правило третье: спрячь короля, сделай рокировку.|Uchinchi qoida: shohni yashir, rokirovka qil.|Rule three: hide your king, castle.", f:"r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 0 1", g:"g1 f1"}]}),
 L("c-g1", "🐣", "Цыплёнок|Jo‘ja|Chick", "Только учится, часто ошибается|Endi o‘rganyapti, ko‘p xato qiladi|A beginner who often makes mistakes", "game", {lv:1}),
 L("c-g2", "🐰", "Зайчонок|Quyoncha|Bunny", "Знает ходы, но спешит|Yurishlarni biladi, lekin shoshadi|Knows the moves but hurries", "game", {lv:2}),
 L("c-g3", "🦊", "Фокс|Foks|Fox", "Видит простые угрозы|Oddiy tahdidlarni ko‘radi|Sees simple threats", "game", {lv:3}),
 L("c-g4", "🦉", "Сова|Boyqush|Owl", "Думает на три хода вперёд|Uch yurish oldinga o‘ylaydi|Thinks three moves ahead", "game", {lv:4}),
 L("c-g5", "🐉", "Дракон|Ajdar|Dragon", "Самый сильный соперник|Eng kuchli raqib|The strongest opponent", "game", {lv:5}),
 L("c-two", "👫", "Игра вдвоём|Ikki kishilik o‘yin|Two players", "С другом или с родителями на одном телефоне|Do‘sting yoki ota-onang bilan bitta telefonda|With a friend or parent on one phone", "game", {lv:0})])
];

/* ---------- тексты экрана ---------- */
var T = {}, RAW = {
 hi:"Сначала покажу, потом попробуешь сам!|Avval ko‘rsataman, keyin o‘zing sinaysan!|First I will show you, then you try!", go:"К задачам|Masalalarga|To the tasks", nx:"Дальше|Davom|Next", th:"🦊 Показать урок|🦊 Darsni ko‘rsat|🦊 Show the lesson",
 tap:"Нажми поле {0}|{0} katagini bos|Tap the square {0}", walk:"Собери все звёзды|Hamma yulduzlarni yig‘|Collect all the stars", pawn:"Возьми все чужие фигуры и дойди до последнего ряда|Raqib donalarining hammasini ol va oxirgi qatorga yet|Take every enemy piece and reach the last row", par:"Ходов: {0}. Можно за {1}.|Yurishlar: {0}. {1} tada mumkin.|Moves: {0}. It can be done in {1}.", re:"↻ Сначала|↻ Boshidan|↻ Start again", back:"Пешка назад не ходит. Попробуй ещё раз!|Piyoda orqaga yurmaydi. Yana sinab ko‘r!|Pawns never go back. Try again!",
 more:"Что дороже?|Qaysi biri qimmatroq?|Which is worth more?", swap:"Ты отдаёшь: {0}. Получаешь: {1}. Это выгодно?|Sen berasan: {0}. Olasan: {1}. Bu foydalimi?|You give: {0}. You get: {1}. Is it a good exchange?", sum:"Сколько очков вместе: {0} и {1}?|Birga necha ochko: {0} va {1}?|How many points together: {0} and {1}?", pts:"{0}: {1}, {2}: {3}.|{0}: {1}, {2}: {3}.|{0}: {1}, {2}: {3}.", yes:"Да|Ha|Yes", no:"Нет|Yo‘q|No",
 chk:"Чёрному королю шах?|Qora shohga shax bormi?|Is the black king in check?", chkY:"Да, на короля нападает фигура на поле {0}.|Ha, {0} katagidagi dona shohga hujum qilyapti.|Yes, the piece on {0} attacks the king.", chkN:"Нет, до короля никто не достаёт.|Yo‘q, shohga hech kim yetmaydi.|No, nothing reaches the king.",
 castQ:"Можно ли белым сделать рокировку прямо сейчас?|Oqlar hozir rokirovka qila oladimi?|Can White castle right now?", castM:"Сделай рокировку: сходи королём на два поля|Rokirovka qil: shoh bilan ikki katak yur|Castle: move the king two squares", c0:"Можно: путь свободен и безопасен.|Mumkin: yo‘l bo‘sh va xavfsiz.|Yes: the way is free and safe.", c1:"Нельзя: королю шах.|Mumkin emas: shohga shax.|No: the king is in check.", c2:"Нельзя: между королём и ладьёй стоит фигура.|Mumkin emas: shoh va rux orasida dona bor.|No: a piece stands between the king and the rook.", c3:"Нельзя: король прошёл бы через битое поле или встал на него.|Mumkin emas: shoh hujum ostidagi katakdan o‘tardi yoki unga turardi.|No: the king would cross or land on an attacked square.",
 prom:"Проведи пешку в ферзи|Piyodani farzinga aylantir|Turn the pawn into a queen", ep:"Чёрная пешка прыгнула на два поля. Возьми её на проходе|Qora piyoda ikki katak sakradi. Uni yo‘l-yo‘lakay ol|The black pawn jumped two squares. Take it en passant",
 end:"Ход чёрных. Что на доске?|Qoralar yuradi. Taxtada nima?|Black to move. What is it?", e0:"Мат|Mot|Mate", e1:"Пат|Pat|Stalemate", e2:"Шах, игра идёт|Shax, o‘yin davom etadi|Check, the game goes on", x0:"Королю шах, и спасения нет.|Shohga shax va najot yo‘q.|The king is in check and nothing saves him.", x1:"Шаха нет, но ходить нечем. Это ничья.|Shax yo‘q, lekin yurish yo‘q. Bu durang.|There is no check but no legal move. It is a draw.", x2:"Шах есть, но король ещё может спастись.|Shax bor, lekin shoh hali qutula oladi.|It is check, but the king can still be saved.",
 m1:"Белые ставят мат в один ход|Oqlar bir yurishda mot qiladi|White mates in one move", m2:"Белые ставят мат в два хода|Oqlar ikki yurishda mot qiladi|White mates in two moves", m2b:"Верно! Теперь ставь мат|To‘g‘ri! Endi mot qil|Right! Now give mate", hang:"Возьми фигуру бесплатно|Donani tekinga ol|Take a piece for free", fork:"Напади сразу на две фигуры|Birdan ikki donaga hujum qil|Attack two pieces at once", esc:"Тебе шах. Найди лучшую защиту|Senga shax. Eng yaxshi himoyani top|You are in check. Find the best defence",
 noL:"Так эта фигура не ходит|Bu dona bunday yurmaydi|This piece does not move like that", mine:"Ты играешь белыми|Sen oqlar bilan o‘ynaysan|You play White", inC:"Королю шах! Сначала спаси его|Shohga shax! Avval uni qutqar|The king is in check! Save him first", hint:"Подсказка|Yordam|Hint", sol:"Показать ход|Yurishni ko‘rsat|Show the move", left:"Задача {0} из {1} в банке|Bankda {1} tadan {0}-masala|Puzzle {0} of {1} in the bank",
 side:"За кого играешь?|Kim bilan o‘ynaysan?|Which side do you play?", w:"Белые|Oqlar|White", b:"Чёрные|Qoralar|Black", cont:"▶ Продолжить партию|▶ O‘yinni davom ettirish|▶ Continue the game", start:"Начать партию|O‘yinni boshlash|Start the game", anew:"Новая партия|Yangi o‘yin|New game",
 you:"Твой ход|Sening navbating|Your move", wait:"{0} думает…|{0} o‘ylayapti…|{0} is thinking…", tw:"Ход белых|Oqlar yuradi|White to move", tb:"Ход чёрных|Qoralar yuradi|Black to move", ch:"Шах!|Shax!|Check!", undo:"↩ Вернуть ход|↩ Yurishni qaytarish|↩ Take back", into:"Во что превратить пешку?|Piyodani nimaga aylantiramiz?|What should the pawn become?",
 win:"Мат! Ты победил!|Mot! Sen yutding!|Checkmate! You win!", lose:"Мат. В этот раз победа за соперником. Сыграй ещё, получится!|Mot. Bu safar raqib yutdi. Yana o‘yna, albatta uddalaysan!|Checkmate. The other side wins this time. Play again, you can do it!", ww:"Мат! Победили белые!|Mot! Oqlar yutdi!|Checkmate! White wins!", bw:"Мат! Победили чёрные!|Mot! Qoralar yutdi!|Checkmate! Black wins!", stale:"Пат, ходить некуда. Ничья!|Pat, yurishga joy yo‘q. Durang!|Stalemate, no legal moves. A draw!", draw50:"50 ходов без взятий и пешек. Ничья!|Olishsiz va piyodasiz 50 yurish. Durang!|50 moves without captures or pawn moves. A draw!", few:"Фигур не хватает для мата. Ничья!|Mot uchun donalar yetmaydi. Durang!|Not enough pieces for mate. A draw!", rep:"Позиция повторилась три раза. Ничья!|Holat uch marta takrorlandi. Durang!|The position came up three times. A draw!", fin:"К наградам|Mukofotga|To the rewards", moves:"Ходов: {0}|Yurishlar: {0}|Moves: {0}", nextO:"Новый соперник: {0}|Yangi raqib: {0}|New opponent: {0}"
}; for (var k0 in RAW) T[k0] = o3(RAW[k0]);
var PN = ["", "пешка|piyoda|pawn", "конь|ot|knight", "слон|fil|bishop", "ладья|rux|rook", "ферзь|farzin|queen", "король|shoh|king"].map(function(s){ return s ? o3(s) : s; });
var PV = [0, 1, 3, 3, 5, 9];
/* вопросы о начале партии: первый ответ верный, w пояснение */
var OPEN = [
 ["Какой первый ход белых лучше всего?|Oqlarning eng yaxshi birinchi yurishi qaysi?|Which first move is best for White?", ["Пешка e2 на e4|e2 piyodasi e4 ga|Pawn e2 to e4", "Пешка a2 на a3|a2 piyodasi a3 ga|Pawn a2 to a3", "Пешка h2 на h4|h2 piyodasi h4 ga|Pawn h2 to h4"], "Пешка занимает центр и открывает дорогу слону и ферзю.|Piyoda markazni egallaydi, fil va farzinga yo‘l ochadi.|The pawn takes the centre and opens the way for the bishop and the queen.", ""],
 ["Кого вывести после первых пешек?|Birinchi piyodalardan keyin kimni chiqarish kerak?|What should come out after the first pawns?", ["Коней и слонов|Ot va fillarni|Knights and bishops", "Ладьи|Ruxlarni|Rooks", "Короля|Shohni|The king"], "Кони и слоны быстро начинают помогать в центре.|Ot va fillar markazda tez yordam bera boshlaydi.|Knights and bishops quickly help in the centre.", ""],
 ["Почему ферзя не выводят в самом начале?|Nega farzinni boshidayoq chiqarmaydilar?|Why not bring the queen out at once?", ["На него будут нападать, и он потеряет время|Unga hujum qilishadi va vaqt yo‘qoladi|She will be attacked and lose time", "Он не умеет ходить в начале|U boshida yura olmaydi|She cannot move at the start", "Он слабее коня|U otdan kuchsiz|She is weaker than a knight"], "Соперник выводит фигуры и одновременно гоняет ферзя.|Raqib donalarini chiqaradi va shu bilan farzinni quvadi.|The other side brings out pieces while chasing the queen.", "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 0 1"],
 ["Где королю безопаснее?|Shoh qayerda xavfsizroq?|Where is the king safer?", ["В углу после рокировки|Rokirovkadan keyin burchakda|In the corner after castling", "В центре доски|Taxta markazida|In the centre of the board", "Впереди своих пешек|O‘z piyodalari oldida|In front of his own pawns"], "В углу его закрывают пешки и ладья.|Burchakda uni piyodalar va rux himoya qiladi.|In the corner pawns and a rook protect him.", "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 0 1"],
 ["Какое поле у чёрных в начале самое слабое?|Boshida qoralarning eng zaif katagi qaysi?|Which black square is the weakest at the start?", ["f7", "d7", "a7"], "Поле f7 защищает только король.|f7 katagini faqat shoh himoya qiladi.|Only the king protects f7.", C.START],
 ["Что сделать перед каждым своим ходом?|Har yurishingdan oldin nima qilish kerak?|What should you do before each move?", ["Посмотреть, что хочет взять соперник|Raqib nimani olmoqchiligiga qarash|Look at what the other side wants to take", "Сходить побыстрее|Tezroq yurish|Move as fast as you can", "Всегда ходить пешкой|Doim piyoda yurish|Always move a pawn"], "Так ты не потеряешь фигуры бесплатно.|Shunda donalarni tekinga yo‘qotmaysan.|Then you will not lose pieces for free.", ""],
 ["Белый слон и ферзь смотрят на f7. Что грозит?|Oq fil va farzin f7 ga qarab turibdi. Nima xavf bor?|The white bishop and queen aim at f7. What is the threat?", ["Мат ферзём на f7|f7 da farzin bilan mot|Queen takes f7, mate", "Пат|Pat|Stalemate", "Рокировка|Rokirovka|Castling"], "Это «детский мат». Чёрным надо защитить f7.|Bu «bolalar moti». Qoralar f7 ni himoya qilishi kerak.|This is the scholar’s mate. Black must defend f7.", "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1"],
 ["Сколько раз ходить одной фигурой в начале?|Boshida bitta dona bilan necha marta yurgan ma’qul?|How often should one piece move in the opening?", ["Один, потом выводить следующую|Bir marta, keyin boshqasini chiqarish|Once, then bring out the next one", "Всеми ходами подряд|Hamma yurishda ketma-ket|On every move", "Только назад|Faqat orqaga|Only backwards"], "Так все фигуры быстрее вступят в игру.|Shunda hamma donalar o‘yinga tezroq kiradi.|All your pieces join the game sooner.", ""],
 ["Куда лучше вывести коня с g1?|g1 dagi otni qayerga chiqargan yaxshi?|Where should the knight from g1 go?", ["На f3|f3 ga|To f3", "На h3|h3 ga|To h3", "Оставить на g1|g1 da qoldirish|Leave it on g1"], "С f3 он бьёт восемь полей и держит центр, а с края только четыре.|f3 dan sakkiz katakni va markazni nazorat qiladi, chetdan esa faqat to‘rttasini.|From f3 it controls eight squares and the centre, but only four from the edge.", ""]
];

/* ---------- фигуры: свои рисунки ---------- */
var BASE = '<rect x="10" y="36" width="25" height="5.5" rx="2.4"/>', SH = [null,
 '<path d="M17 21h11l-2.4 4c0 5 2.2 7.500 5 10h-16c2.800-2.500 5-5 5-10z"/><circle cx="22.500" cy="14.500" r="6"/><rect x="12" y="35" width="21" height="6" rx="2.600"/>',
 '<path d="M13 36c0-8 5-10 7-15-2 .5-4 2.500-6.500 3.500-2.500 1-5-1.500-3.500-4l5-8.500c1-2 2.500-3 4-3.500l1.500-4 3.500 3.500C32 10 35 18 33.500 36z"/><path d="M27.500 13c4 5 4.500 12 3.500 19" fill="none"/><circle class="dt" cx="18.800" cy="14.600" r="1.500"/>' + BASE,
 '<circle cx="22.500" cy="7.500" r="2.800"/><path d="M22.500 10c7 5 9 10 8 15-.6 3-3 5-3 5h-10s-2.400-2-3-5c-1-5 1-10 8-15z"/><path d="M16.500 30h12l2.500 6H14z"/><path d="M22.500 16v8M19 19.500h7" fill="none"/>' + BASE,
 '<path d="M11 8.500h5.500v4h3.300v-4h5.400v4h3.300v-4H34v8.500l-3.500 3v10l3 6h-22l3-6V20L11 17z"/><path d="M14.500 20h16M14.500 30h16" fill="none"/>' + BASE,
 '<path d="M9.500 14l6 9.500L17 10.500l5.500 12 5.500-12 1.500 13 6-9.500-3.300 18 .8 4h-21l.8-4z"/><circle cx="9.200" cy="12.500" r="2.300"/><circle cx="17" cy="8.500" r="2.300"/><circle cx="28" cy="8.500" r="2.300"/><circle cx="35.800" cy="12.500" r="2.300"/><path d="M13 31.500h19" fill="none"/>' + BASE,
 '<path class="kx" d="M22.500 4v9M18.500 7.500h8" fill="none" stroke-width="2.600"/><path d="M22.500 12.500c-3 0-4 3-4 5-4.500-4-11.500-1-9.500 5 1 3.500 4 5.500 4.500 9.500l-.5 4h19l-.5-4c.5-4 3.500-6 4.500-9.500 2-6-5-9-9.500-5 0-2-1-5-4-5z"/><path d="M22.500 18v13M13.500 31.500h18" fill="none"/>' + BASE];
function pic(v){ return '<svg viewBox="0 0 45 45" class="cpc ' + (v > 0 ? "wh" : "bl") + '" aria-hidden="true">' + SH[Math.abs(v)] + '</svg>'; }
/* доска: o.flip чёрные снизу, d точки ходов, g зелёные поля, l последний ход, sel выбранная, chk поле короля под шахом, x значки {поле: html} */
function board(p, o){
  o = o || {}; var h = "", d = o.d || [], g = o.g || [], l = o.l || [], x = o.x || {};
  for (var n = 0; n < 64; n++){
    var r = o.flip ? n >> 3 : 7 - (n >> 3), f = o.flip ? 7 - (n & 7) : n & 7, i = r * 16 + f, v = p.b[i], last = n >> 3 === 7, first = !(n & 7);
    h += '<button data-q="' + i + '" class="cq ' + ((r + f) & 1 ? "lt" : "dk") + (g.indexOf(i) >= 0 ? " gr" : "") + (l.indexOf(i) >= 0 ? " ls" : "") + (o.sel === i ? " sl" : "") + (o.chk === i ? " ck" : "") + (d.indexOf(i) >= 0 ? v ? " cp" : " dt" : "") + '" aria-label="' + C.name(i) + (v ? " " + A.tr(PN[Math.abs(v)]) : "") + '">' +
      (first ? '<i class="rk">' + (r + 1) + '</i>' : "") + (last ? '<i class="fl">' + "abcdefgh"[f] + '</i>' : "") + (x[i] || "") + (v ? pic(v) : "") + '</button>';
  }
  return '<div class="cb' + (o.ro ? " ro" : "") + '">' + h + '</div>';
}

/* ---------- создание задач ---------- */
function R(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function rs(){ return R(0, 7) * 16 + R(0, 7); }
function pickR(a){ return a[R(0, a.length - 1)]; }
function empty(){ return C.load("8/8/8/8/8/8/8/8 w - - 0 1"); }
function put(p, i, v){ p.b[i] = v; if (Math.abs(v) === 6) p.k[v > 0 ? 1 : -1] = i; }
function free(p, ok){ for (var z = 0; z < 500; z++){ var i = rs(); if (!p.b[i] && (!ok || ok(i))) return i; } return -1; }
function near(a, b){ return Math.max(Math.abs((a >> 4) - (b >> 4)), Math.abs((a & 7) - (b & 7))); }
/* одинокая фигура: ходы без очереди соперника */
function hops(p, f){ p.s = 1; return C.moves(p).filter(function(m){ return m.f === f && (!m.q || m.q === 5); }); }
function walk(t, n){
  for (;;){
    var p = empty(), a = rs(), st = [], ns = [1, 2, 2, 3, 3][n], wl = n > 2 && t !== 6 ? t === 2 ? 5 : 3 : 0; put(p, a, t);
    while (wl--){ var w = free(p, function(i){ return i >> 4 && i >> 4 < 7; }); if (w >= 0) put(p, w, 1); }
    while (st.length < ns){ var s = free(p, function(i){ return st.indexOf(i) < 0; }); st.push(s); }
    var par = bfs(p, a, st); if (par >= (n ? 2 : 1) + (n > 3 ? 1 : 0) && par <= (t === 6 ? 9 : t === 2 ? 7 : 6)) return {k:"walk", p:p, a:a, st:st, par:par, q:"walk"};
  }
}
function bfs(p, a, st){
  var full = (1 << st.length) - 1, seen = {}, Q = [[a, 0, 0]], t = p.b[a]; seen[a + "/0"] = 1; p.b[a] = 0; var res = -1;
  while (Q.length){ var c = Q.shift(); if (c[1] === full){ res = c[2]; break; }
    put(p, c[0], t); hops(p, c[0]).forEach(function(m){ var j = st.indexOf(m.t), k = c[1] | (j >= 0 ? 1 << j : 0), id = m.t + "/" + k; if (!seen[id]){ seen[id] = 1; Q.push([m.t, k, c[2] + 1]); } }); p.b[c[0]] = 0; }
  put(p, a, t); return res;
}
function pawnWalk(n){
  var need = [0, 1, 2, 3, 3][n];
  for (;;){ var p = empty(), f = R(0, 7), a = 16 + f, r = 1, c = 0, x = f; put(p, a, 1);
    while (r < 7){ if (Math.random() < .5 && c < need){ var y = x + pickR([-1, 1]); if (y < 0 || y > 7) continue; r++; x = y; put(p, r * 16 + x, -pickR([1, 2, 3, 4])); c++; } else r++; }
    if (c === need) return {k:"pawn", p:p, a:a, q:"pawn"}; }
}
function tapT(){ var i = rs(); return {k:"tap", p:empty(), a:[i], q:"tap", v:[C.name(i)]}; }
function valT(n){
  var a = R(1, 5), b = R(1, 5), w = function(){ return A.tr(PN[a]) + "/" + PV[a]; };
  if (n % 3 === 0){ while (PV[a] === PV[b]) b = R(1, 5); return {k:"mc", q:"more", o:[cap(PN[a]), cap(PN[b])], a:PV[a] > PV[b] ? 0 : 1, pc:[a, b], w:ptsW(a, b)}; }
  if (n % 3 === 1){ while (PV[a] === PV[b]) b = R(1, 5); return {k:"mc", q:"swap", v:[A.tr(PN[a]), A.tr(PN[b])], o:[u("yes"), u("no")], a:PV[b] > PV[a] ? 0 : 1, pc:[a, b], w:ptsW(a, b)}; }
  while (a === b) b = R(1, 5); var s = PV[a] + PV[b], o = [s, s + pickR([1, 2]), s - pickR([1, 2])].sort(function(x, y){ return x - y; }); return {k:"mc", q:"sum", v:[A.tr(PN[a]), A.tr(PN[b])], o:o.map(String), a:o.indexOf(s), pc:[a, b], w:ptsW(a, b)};
}
function ptsW(a, b){ return u("pts", [cap(PN[a]), PV[a], A.tr(PN[b]), PV[b]]); }
function cap(o){ var s = A.tr(o); return s[0].toUpperCase() + s.slice(1); }
function kings(p){ var a = rs(), b = free(p, function(i){ return near(a, i) > 1; }); put(p, a, 6); if (b === a) b = -1; while (b < 0 || p.b[b]) b = free(p, function(i){ return near(a, i) > 1; }); put(p, b, -6); }
function chkT(n){
  var want = n % 2 ? Math.random() < .3 : Math.random() < .8;
  for (;;){ var p = empty(); kings(p); var k = R(1, 2); while (k--) put(p, free(p), pickR([2, 3, 4, 5])); for (k = 0; k < 3; k++) put(p, free(p, function(i){ return i >> 4 && i >> 4 < 7; }), pickR([-1, -1, 1])); if (n > 2) put(p, free(p), pickR([-2, -3]));
    p.s = 1; if (C.check(p, 1)) continue; if (C.check(p, -1) !== want) continue;
    var at = -1; if (want){ var c = 0; for (var i = 0; i < 128; i++) if (!(i & 0x88) && p.b[i] > 0 && p.b[i] < 6){ var v = p.b[i]; p.b[i] = 0; if (!C.check(p, -1)){ at = i; c++; } p.b[i] = v; } if (c !== 1) continue; }
    return {k:"mc", q:"chk", p:p, o:[u("yes"), u("no")], a:want ? 0 : 1, w:want ? u("chkY", [C.name(at)]) : u("chkN"), wg:want ? [at, p.k[-1]] : [p.k[-1]]}; }
}
function castP(){
  var p = C.load("4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1"), i; p.b[116] = 0; var k = pickR([112, 114, 116, 117, 118]); put(p, k, -6); if (Math.random() < .5){ p.b[0] = 0; p.c = 1; } else { p.b[7] = 0; p.c = 2; }
  for (i = 0; i < 8; i++) if (Math.random() < .6) p.b[16 + i] = 1; for (i = 96; i < 104; i++) if (Math.random() < .5 && !p.b[i]) p.b[i] = -1;
  return p; }
function castT(n){
  if (n % 2){ for (;;){ var p = castP(); if (Math.random() < .5) put(p, free(p, function(i){ return i >> 4 > 1; }), pickR([-2, -3, -4])); if (!C.check(p) && !C.hit(p, p.k[-1], 1) && C.moves(p).some(function(m){ return m.o > 2; })) return {k:"move", q:"castM", p:p, ok:function(m){ return m.o > 2; }}; } }
  var w = pickR([0, 0, 1, 2, 3]);
  for (;;){ p = castP(); var K = p.c === 1, e = pickR([-3, -4, -4, -5]); if (w === 2) p.b[K ? pickR([5, 6]) : pickR([1, 2, 3])] = pickR([2, 3]); if (w === 1 || w === 3 || Math.random() < .5) put(p, free(p, function(i){ return i >> 4 > 1; }), e);
    if (C.hit(p, p.k[-1], 1)) continue; var can = C.moves(p).some(function(m){ return m.o > 2; }), ch = C.check(p), blk = K ? p.b[5] || p.b[6] : p.b[1] || p.b[2] || p.b[3];
    var is = can ? 0 : ch ? 1 : blk ? 2 : 3; if (is === 1 && blk || is === 2 && C.hit(p, K ? 5 : 3, -1)) continue; if (is === w) return {k:"mc", q:"castQ", p:p, o:[u("yes"), u("no")], a:can ? 0 : 1, w:u("c" + w)}; }
}
function promT(n){
  for (;;){ var p = empty(); kings(p); var f, x;
    if (n % 2){ f = R(0, 7); x = f + pickR([-1, 1]); if (x < 0 || x > 7) continue; if ([64 + f, 64 + x, 80 + x, 96 + x].some(function(i){ return p.b[i]; })) continue; put(p, 64 + f, 1); put(p, 64 + x, -1); p.e = 80 + x; }
    else { f = free(p, function(i){ return i >> 4 === 6; }); put(p, f, 1); if (Math.random() < .5){ put(p, f + 16, p.b[f + 16] || -4); x = f + pickR([15, 17]); if (x & 0x88 || p.b[x]) continue; put(p, x, pickR([-2, -3])); } }
    for (var z = 0; z < 2; z++) put(p, free(p, function(i){ return i >> 4 && i >> 4 < 6 && i >> 4 !== 5; }), pickR([1, -1]));
    p.s = 1; if (C.check(p, 1) || C.check(p, -1)) continue; var ok = n % 2 ? function(m){ return m.o === 2; } : function(m){ return m.q === 5; }; if (C.moves(p).some(ok)) return {k:"move", q:n % 2 ? "ep" : "prom", p:p, ok:ok, anyq:0}; }
}
function endT(){
  var w = R(0, 2), p, r;
  if (w === 0){ var z = pickR(window.CHB.m1a.concat(window.CHB.m1b)); p = C.load(z[0]); C.make(p, uci(p, z[1])); }
  else for (;;){ p = empty(); kings(p); put(p, free(p), 5); if (R(0, 1)) put(p, free(p), pickR([2, 3, 4])); p.s = -1; if (C.check(p, 1)) continue; r = C.over(p); if (w === 1 && r === "stale" || w === 2 && !r && C.check(p)) break; }
  return {k:"mc", q:"end", p:p, o:[u("e0"), u("e1"), u("e2")], a:w, w:u("x" + w), wg:[p.k[-1]]};
}
function openT(n, S){ var a = shuf(OPEN); return a.slice(0, n).map(function(q){ var o = shuf(q[1].map(function(s){ return s.indexOf("|") < 0 ? s : A.tr(o3(s)); })), right = q[1][0].indexOf("|") < 0 ? q[1][0] : A.tr(o3(q[1][0])); return {k:"mc", qt:A.tr(o3(q[0])), p:q[3] ? C.load(q[3]) : null, o:o, a:o.indexOf(right), w:A.tr(o3(q[2]))}; }); }
function shuf(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function uci(p, s){ var f = C.sq(s), t = C.sq(s.slice(2)), q = s[4] ? " pnbrq".indexOf(s[4]) : 0; return C.moves(p).filter(function(m){ return m.f === f && m.t === t && (!m.q || m.q === (q || 5)); })[0]; }
/* задачи из банка идут по очереди, чтобы каждый раз были новые */
function puzT(b, S){ var B = window.CHB[b], at = (S.chp = S.chp || {})[b] || 0, L = []; for (var i = 0; i < 6; i++){ var n = (at + i) % B.length, z = B[n], p = C.load(z[0]); L.push({k:"move", q:b.replace(/[ab]$/, ""), p:p, u:z[1], two:b === "m2", n:n + 1, all:B.length, ok:b === "m2" || b.slice(0, 2) !== "m1" ? null : "mate"}); } return L; }
function tasksOf(l, S){
  var L = [], n; if (l.k === "puz") return puzT(l.b, S); if (l.k === "open") return openT(6);
  for (n = 0; n < (l.k === "tap" ? 8 : l.k === "walk" || l.k === "pawn" ? 5 : 6); n++) L.push(l.k === "tap" ? tapT() : l.k === "walk" ? walk(l.p, n) : l.k === "pawn" ? pawnWalk(n) : l.k === "val" ? valT(n) : l.k === "chk" ? chkT(n) : l.k === "cast" ? castT(n) : l.k === "prom" ? promT(n) : endT(n)); return L;
}

/* ---------- экраны ---------- */
var A;
function u(k, p){ return A.tr(T[k]).replace(/\{(\d)\}/g, function(_, i){ return p[i]; }); }
function sqs(s){ return s ? s.split(" ").map(C.sq) : []; }
window.ChessPlay = function(a){
  A = a; var S = a.S, app = a.app, esc = a.esc;
  function $(id){ return document.getElementById(id); }
  function squares(f){ app.querySelectorAll(".cb .cq").forEach(function(b){ b.onclick = function(){ f(+b.dataset.q, b); }; }); }
  function start(id){ var X = a.lessonById(id); if (X.l.k === "game") lobby(id); else theory(id, 0); }
  function theory(id, n){
    var X = a.lessonById(id), l = X.l, s = l.th[n], p = s.f ? C.load(s.f) : empty(), d = [];
    if (s.d) for (var i = 0; i < 128; i++) if (!(i & 0x88) && p.b[i] > 0 && !(l.id === "c-rook" && p.b[i] === 1)) C.moves(p).forEach(function(m){ if (m.f === i) d.push(m.t); });
    var last = n === l.th.length - 1; Live.sky(X.I.id);
    a.screen("intro way chs", a.top(a.tr(l.t), "isl:" + X.i) + '<div class="fox-talk">' + Live.pup("fr") + '<div class="bubble">' + (n ? "" : '<small>' + u("hi") + '</small><br>') + esc(a.tr(o3(s.x))) + a.reader(a.tr(o3(s.x))) + '</div></div>' +
      (s.f || s.g || !n && id === "c-board" ? board(p, {ro:1, d:d, g:sqs(s.g)}) : board(C.load(window.CHB[l.b][0][0]), {ro:1})) + (l.th.length > 1 ? '<div class="dots">' + l.th.map(function(_, i){ return '<i class="' + (i === n ? "on" : i < n ? "was" : "") + '"></i>'; }).join("") + '</div>' : "") +
      '<button class="cta" id="nx">' + (last ? u("go") : u("nx") + " →") + '</button><div class="wayl">' + (n ? '<button class="link" id="pv">←</button>' : "") + (last ? "" : '<button class="link" id="sk">' + u("go") + '</button>') + '</div>', n > 0);
    a.wire(); a.pokes(); app.querySelector("[data-back]").onclick = function(){ a.islScr(X.i); };
    $("nx").onclick = function(){ if (last){ Live.sfx("open"); play(id); } else { Live.sfx("pop"); theory(id, n + 1); } };
    if ($("pv")) $("pv").onclick = function(){ Live.sfx("tap"); theory(id, n - 1); }; if ($("sk")) $("sk").onclick = function(){ Live.sfx("open"); play(id); };
  }
  /* ---------- урок из задач ---------- */
  function play(id){
    var X = a.lessonById(id), l = X.l, Q = tasksOf(l, S), r = 0, ok1 = 0, sco = 0, hlp = 0, miss, busy, sel, steps, left, phase, pos, lastM;
    function head(t){ return '<div class="gbar"><button class="x" id="ex" aria-label="✕">✕</button><span class="gprog"><i style="width:' + r / Q.length * 100 + '%"></i></span><small>' + (r + 1) + '/' + Q.length + '</small></div><div class="chq"><b>' + esc(t) + '</b>' + a.reader(t) + '</div>'; }
    function begin(){ var t = Q[r]; miss = 0; busy = false; steps = 0; phase = 1; lastM = null; left = t.st ? t.st.slice() : null; pos = t.p ? C.load(C.fen(t.p)) : null; if (pos && t.p.e >= 0) pos.e = t.p.e; if (pos && (t.k === "walk" || t.k === "pawn")) pos.k = {"1":t.p.k[1], "-1":-1}; sel = t.a !== undefined && (t.k === "walk" || t.k === "pawn") ? t.a : -1; draw(true); }
    function qt(){ var t = Q[r]; return t.qt || (t.two && phase === 2 ? u("m2b") : u(t.q, t.v)); }
    function draw(fresh, note, extra){
      var t = Q[r], o = {}, h = head(qt()), my; window.__ct = t;
      if (t.k === "walk" || t.k === "pawn"){ my = hops(pos, sel); o.d = my.map(function(m){ return m.t; }); o.sel = sel; o.x = {}; if (left) left.forEach(function(i){ o.x[i] = '<em class="star">⭐</em>'; }); }
      else if (t.k === "move"){ if (sel >= 0){ o.sel = sel; o.d = C.moves(pos).filter(function(m){ return m.f === sel; }).map(function(m){ return m.t; }); } if (lastM) o.l = [lastM.f, lastM.t]; if (C.check(pos)) o.chk = pos.k[pos.s]; }
      if (extra) for (var k in extra) o[k] = extra[k]; if (t.k === "mc" || busy) o.ro = 1;
      if (pos) h += board(pos, o); else if (t.pc) h += '<div class="pcs">' + t.pc.map(function(v, i){ return '<span>' + pic(i ? -v : v) + '</span>'; }).join("<b>" + (t.q === "sum" ? "+" : t.q === "swap" ? "→" : "?") + "</b>") + '</div>';
      h += '<p class="chn">' + (note || (t.k === "walk" ? u("par", [steps, t.par]) : t.n ? u("left", [t.n, t.all]) : "&nbsp;")) + '</p>';
      if (t.k === "mc") h += '<div class="mcs' + (t.o.some(function(x){ return x.length > 12; }) ? " long" : "") + '">' + t.o.map(function(x, i){ return '<button class="mopt" data-v="' + i + '">' + esc(x) + '</button>'; }).join("") + '</div>';
      else if (!busy && t.k !== "tap") h += '<div class="wayl">' + (t.k === "move" ? Hints.btn("hn") : '<button class="link" id="re">' + u("re") + '</button>') + '</div>';
      a.screen("game mgame chs", h, !fresh); a.wire(); Live.sky(X.I.id);
      $("ex").onclick = function(){ a.islScr(X.i); };
      if (busy) return;
      if ($("re")) $("re").onclick = function(){ Live.sfx("pop"); var b = miss; begin(); miss = b; };
      if ($("hn")) $("hn").onclick = function(){ var m = sol(), lv = this.dataset.n; if (!lv && !Hints.use()) return; miss = Math.max(miss, 1); Live.sfx("pop"); sel = -1; if (lv) draw(false, u("sol"), {g:[m.f, m.t]}); else { draw(false, u("hint"), {g:[m.f]}); $("hn").dataset.n = 1; $("hn").textContent = "💡 " + u("sol"); } };
      if (t.k === "mc") app.querySelectorAll(".mopt").forEach(function(b){ b.onclick = function(){ if (+b.dataset.v === t.a) good(t.w); else { bad(b); b.disabled = true; b.classList.add("off"); } }; });
      else squares(function(i, b){ tapSq(i, b); });
    }
    function sol(){ var t = Q[r]; if (t.u && phase === 1) return uci(pos, t.u); return C.moves(pos).filter(function(m){ return accept(m); })[0]; }
    function mates(m){ var w = C.make(pos, m), y = C.check(pos) && !C.moves(pos).length; C.undo(pos, m, w); return y; }
    function accept(m){ var t = Q[r]; if (typeof t.ok === "function") return t.ok(m); if (t.ok === "mate" || phase === 2) return mates(m); var s = uci(pos, t.u); return m.f === s.f && m.t === s.t && m.q === s.q; }
    function bad(b){ var t = Q[r]; miss++; a.count(false); Errs.add(l.id, qt(), t.k === "mc" ? t.o[+b.dataset.v] : "", t.k === "mc" ? t.o[t.a] : "", !!pos); Live.sfx("no"); if (b){ b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); } }
    function tapSq(i, b){
      var t = Q[r], m;
      if (t.k === "tap"){ if (i === t.a[0]){ busy = true; draw(false, " ", {g:[i]}); good(); } else { bad(b); app.querySelector(".chn").textContent = C.name(i); if (miss > 1) b.parentNode.querySelector('[data-q="' + t.a[0] + '"]').classList.add("gr"); } return; }
      if (t.k === "walk" || t.k === "pawn"){
        m = hops(pos, sel).filter(function(m){ return m.t === i; })[0]; if (!m){ if (i !== sel){ Live.sfx("no"); b.classList.add("shake"); app.querySelector(".chn").textContent = u("noL"); } return; }
        C.make(pos, m); pos.s = 1; pos.e = -1; steps++; sel = i; Live.sfx(m.x ? "pop" : "tap");
        if (left){ var j = left.indexOf(i); if (j >= 0){ left.splice(j, 1); Live.sfx("coin"); } if (!left.length){ if (steps > t.par + 1) miss = 1; busy = true; draw(false); good(u("par", [steps, t.par])); return; } draw(false); if (j >= 0) Live.burstAt(app.querySelector('[data-q="' + i + '"]'), ["⭐", "✨"], 6, 50); return; }
        var foes = 0, z; for (z = 0; z < 128; z++) if (!(z & 0x88) && pos.b[z] < 0) foes++;
        if (i >> 4 === 7 && !foes){ busy = true; draw(false); good(); return; }
        if (i >> 4 === 7 || !hops(pos, sel).length || missed()){ var keep = miss + 1; Live.sfx("no"); begin(); miss = keep; app.querySelector(".chn").textContent = u("back"); return; }
        draw(false); return;
      }
      if (sel >= 0 && i !== sel){
        var L = C.moves(pos).filter(function(m){ return m.f === sel && m.t === i; });
        if (L.length){ if (L[0].q && Q[r].q === "prom") promo(1, function(q){ step(L.filter(function(m){ return m.q === q; })[0]); }); else step(L[0]); return; }
      }
      if (pos.b[i] * pos.s > 0){ sel = sel === i ? -1 : i; Live.sfx("tap"); draw(false, sel >= 0 && C.check(pos) && !C.moves(pos).some(function(m){ return m.f === sel; }) ? u("inC") : ""); }
      else { Live.sfx("no"); b.classList.add("shake"); app.querySelector(".chn").textContent = sel >= 0 ? u("noL") : pos.b[i] ? u("mine") : u("noL"); }
    }
    /* пешка прошла мимо чужой фигуры, назад не вернуться */
    function missed(){ for (var z = 0; z < 128; z++) if (!(z & 0x88) && pos.b[z] < 0 && z >> 4 <= sel >> 4) return true; return false; }
    function step(m){
      var t = Q[r]; if (!accept(m)){ sel = -1; draw(false); bad(app.querySelector('[data-q="' + m.t + '"]')); if (miss > 1){ var s = sol(); draw(false, u("hint"), {g:[s.f]}); } else app.querySelector(".chn").textContent = a.T("tryAgain"); return; }
      C.make(pos, m); lastM = m; sel = -1; busy = true;
      if (t.two && phase === 1){ Live.sfx("ok"); draw(false, "&nbsp;"); a.later(function(){ var R0 = C.rank(pos, 3, 600), e = R0[0].m; C.make(pos, e); lastM = e; phase = 2; busy = false; Live.sfx("tap"); draw(false); }, 800); return; }
      draw(false, "&nbsp;"); good();
    }
    function good(w){
      busy = true; if (!miss){ ok1++; sco++; } else if (miss < 3){ hlp++; sco += miss < 2 ? .6 : .4; } a.count(!miss); a.cheer(!miss); Live.confetti && !miss && Live.burstAt(app.querySelector(".cb,.pcs"), ["⭐", "✨", "💛"], 10, 100);
      var t = Q[r]; app.querySelectorAll(".mopt").forEach(function(b){ b.disabled = true; if (+b.dataset.v === t.a) b.classList.add("good"); });
      if (t.wg) t.wg.forEach(function(i){ app.querySelector('[data-q="' + i + '"]').classList.add("gr"); });
      var n = app.querySelector(".chn"); n.className = "chn yes"; n.textContent = w || a.praise(); var wl = app.querySelector(".wayl"); if (wl) wl.remove();
      var c = document.createElement("button"); c.className = "cta"; c.id = "nq"; c.textContent = u("nx") + " →"; app.appendChild(c); if (c.getBoundingClientRect().bottom > innerHeight) c.scrollIntoView({block:"end", behavior:"smooth"});
      c.onclick = function(){ c.disabled = true; r++; if (l.b){ S.chp = S.chp || {}; S.chp[l.b] = (Q[r - 1].n) % Q[r - 1].all; a.save(); } if (r >= Q.length) a.reward(X, ok1, Q.length, null, "", null, sco, hlp); else begin(); };
    }
    begin();
  }
  function promo(s, f){
    var d = document.createElement("div"); d.className = "modal chm"; d.innerHTML = '<div class="card c"><b>' + u("into") + '</b><div class="pr4">' + [5, 4, 3, 2].map(function(q){ return '<button data-p="' + q + '" aria-label="' + a.tr(PN[q]) + '">' + pic(q * s) + '</button>'; }).join("") + '</div></div>'; document.body.appendChild(d);
    d.querySelectorAll("[data-p]").forEach(function(b){ b.onclick = function(){ d.remove(); f(+b.dataset.p); }; });
  }
  /* ---------- партия ---------- */
  function lobby(id){
    var X = a.lessonById(id), l = X.l, g = S.chg && S.chg.id === id ? S.chg : null, me = S.chs || 1; Live.sky(X.I.id);
    a.screen("intro", a.top(a.tr(l.t), "isl:" + X.i) + '<div class="wcard"><span class="em"><span class="m-beat">' + l.ic + '</span></span><b class="ph">' + esc(a.tr(l.t)) + '</b><span class="tr">' + esc(a.tr(l.s)) + '</span></div>' +
      (l.lv ? '<p class="lbl">' + u("side") + '</p><div class="tabs t2 chsd"><button data-m="1" class="' + (me > 0 ? "on" : "") + '">' + pic(6) + u("w") + '</button><button data-m="-1" class="' + (me < 0 ? "on" : "") + '">' + pic(-6) + u("b") + '</button></div>' : "") +
      (g ? '<button class="cta" id="ct">' + u("cont") + '</button><button class="link" id="nx">' + u("anew") + '</button>' : '<button class="cta" id="nx">' + u("start") + '</button>'));
    a.wire(); app.querySelector("[data-back]").onclick = function(){ a.islScr(X.i); };
    app.querySelectorAll("[data-m]").forEach(function(b){ b.onclick = function(){ S.chs = +b.dataset.m; a.save(); Live.sfx("pop"); lobby(id); }; });
    if ($("ct")) $("ct").onclick = function(){ Live.sfx("open"); game(id); };
    $("nx").onclick = function(){ S.chg = {id:id, me:l.lv ? S.chs || 1 : 0, mv:[], hl:0}; a.save(); Live.sfx("open"); game(id); };
  }
  function game(id){
    var X = a.lessonById(id), l = X.l, G = S.chg, p, H, lastM = null, sel = -1, hint = null, think = false, end = "";
    function rebuild(){ p = C.load(); H = [C.key(p)]; lastM = null; G.mv.forEach(function(s){ var m = uci(p, s); if (!m) return; C.make(p, m); H.push(C.key(p)); lastM = m; }); end = C.over(p, H); }
    function mine(){ return !l.lv || p.s === G.me; }
    function lost(){ /* взятые фигуры каждой стороны */
      var n = {}, r = {w:"", b:"", d:0}, full = [0, 8, 2, 2, 2, 1]; for (var i = 0; i < 128; i++) if (!(i & 0x88) && p.b[i]) n[p.b[i]] = (n[p.b[i]] || 0) + 1;
      for (var t = 5; t > 0; t--){ for (var k = full[t] - (n[t] || 0); k > 0; k--) r.b += pic(t); for (k = full[t] - (n[-t] || 0); k > 0; k--) r.w += pic(-t); r.d += PV[t] * ((n[t] || 0) - (n[-t] || 0)); } return r; }
    function side(s, v, tag){ var ct = s > 0 ? v.w : v.b, d = v.d * s; return '<div class="chpl"><b>' + tag + '</b><span>' + ct + '</span>' + (d > 0 ? '<em>+' + d + '</em>' : "") + '</div>'; }
    function draw(fresh){
      var me = l.lv ? G.me : 1, v = lost(), chk = C.check(p), o = {flip:me < 0, sel:sel, l:lastM ? [lastM.f, lastM.t] : [], chk:chk ? p.k[p.s] : -1, d:sel >= 0 ? C.moves(p).filter(function(m){ return m.f === sel; }).map(function(m){ return m.t; }) : [], g:hint ? [hint.f, hint.t] : [], ro:!!end || think};
      var st = end ? endT2() : (chk ? u("ch") + " " : "") + (l.lv ? mine() ? u("you") : u("wait", [a.tr(l.t)]) : p.s > 0 ? u("tw") : u("tb"));
      a.screen("game chs chg", '<div class="gbar"><button class="x" id="ex" aria-label="←">←</button><div class="chst' + (end ? " fin" : chk ? " ck" : "") + '">' + st + '</div></div>' + side(-me, v, l.lv ? l.ic + " " + esc(a.tr(l.t)) : u("b")) + board(p, o) + side(me, v, l.lv ? "🙂 " + esc(S.name || u(me > 0 ? "w" : "b")) : u("w")) +
        (end ? '<button class="cta" id="fn">' + u("fin") + '</button>' : '<div class="chb"><button class="mopt" id="un"' + (G.mv.length > (l.lv && G.me < 0 ? 1 : 0) && !think ? "" : " disabled") + '>' + u("undo") + '</button><button class="mopt" id="hn"' + (think ? " disabled" : "") + '>💡 ' + u("hint") + ' <em class="hq">' + (Hints.left() > 99 ? "∞" : Hints.left()) + '</em></button></div>'), !fresh);
      Live.sky(X.I.id); $("ex").onclick = function(){ a.save(); a.islScr(X.i); };
      if (end){ $("fn").onclick = finish; return; }
      $("un").onclick = function(){ G.mv.pop(); if (l.lv && G.mv.length % 2 !== (G.me > 0 ? 0 : 1)) G.mv.pop(); sel = -1; hint = null; a.save(); rebuild(); Live.sfx("tap"); draw(); };
      $("hn").onclick = function(){ if (!Hints.use()) return; G.hl++; sel = -1; hint = C.rank(p, 4, 900, H)[0].m; Live.sfx("pop"); draw(); };
      if (!think) squares(tap);
    }
    function endT2(){ if (end !== "mate") return u(end); return l.lv ? p.s === G.me ? u("lose") : u("win") : p.s > 0 ? u("bw") : u("ww"); }
    function tap(i, b){
      if (!mine()) return; var L = sel >= 0 ? C.moves(p).filter(function(m){ return m.f === sel && m.t === i; }) : [];
      if (L.length){ if (L[0].q) promo(p.s, function(q){ go(L.filter(function(m){ return m.q === q; })[0]); }); else go(L[0]); return; }
      if (p.b[i] * p.s > 0){ sel = sel === i ? -1 : i; hint = null; Live.sfx("tap"); draw(); if (sel >= 0 && !C.moves(p).some(function(m){ return m.f === sel; }) && C.check(p)) a.toast(u("inC")); }
      else if (sel >= 0){ Live.sfx("no"); sel = -1; draw(); }
    }
    function go(m){
      C.make(p, m); H.push(C.key(p)); G.mv.push(C.name(m.f) + C.name(m.t) + (m.q ? " pnbrq"[m.q] : "")); lastM = m; sel = -1; hint = null; end = C.over(p, H); a.save();
      Live.sfx(end === "mate" ? "win" : m.x ? "pop" : "tap"); think = !end && !mine(); draw();
      if (end === "mate" && (!l.lv || p.s !== G.me)) Live.confetti(); if (think) a.later(reply, 420);
    }
    function reply(){ var t0 = Date.now(), m = C.think(p, l.lv, H); a.later(function(){ think = false; go(m); }, Math.max(60, 500 - (Date.now() - t0))); }
    function finish(){
      var won = end === "mate" && (!l.lv || p.s !== G.me), pts = won ? 10 : end === "mate" ? 5 : 8, n = Math.ceil(G.mv.length / 2), nx = won && l.lv ? X.I.L[X.j + 1] : null; S.chg = null; S.chw = (S.chw || 0) + (won && l.lv ? 1 : 0); X.noAcc = 1;
      a.reward(X, pts, 10, null, endT2() + "<br>" + u("moves", [n]) + (nx && nx.lv ? "<br>🏆 " + u("nextO", [nx.ic + " " + esc(a.tr(nx.t))]) : ""));
    }
    if (!G || G.id !== id){ lobby(id); return; }
    rebuild(); think = !end && !mine(); draw(true); if (think) a.later(reply, 500);
  }
  return {start:start, play:play, theory:theory, game:game, board:board, pic:pic};
};
window.CHT = {tasksOf:tasksOf, setA:function(x){ A = x; }, uci:uci, OPEN:OPEN};
})();
