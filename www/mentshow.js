/* Hadija & Fox Academy — ментальная арифметика: «Фокс показывает способ». Перед задачами ребёнок видит живой пример по шагам.
   SHOW(задача) возвращает шаги: {x: текст, v: число на абакусе, n: столбиков} или {x: текст, b: крупная запись}. */
(function(){
"use strict";
var PL = [["единицах","birliklarda","ones"],["десятках","o‘nliklarda","tens"],["сотнях","yuzliklarda","hundreds"],["тысячах","mingliklarda","thousands"]];
function tx(s, p){ s = s.split("|"); return X(s[0], s[1], s[2]).replace(/\{(\d)\}/g, function(_, i){ return p[i]; }); }
function pl(c){ return X.apply(null, PL[c]); }
function dg(v, c){ return Math.floor(v / Math.pow(10, c)) % 10; }
function minus(s){ return String(s).replace("-", "−"); }

/* столбик за столбиком слева направо: просто, через друга пяти или через друга десяти */
function beads(a, b, sg, n){
  var S = [], v = a; function st(s, p){ S.push({x:tx(s, p), v:v, n:n}); }
  S.push({x:tx(sg > 0 ? "На абакусе {0}. Будем прибавлять {1}. Идём слева направо.|Abakusda {0}. {1} ni qo‘shamiz. Chapdan o‘ngga yuramiz.|The abacus shows {0}. We will add {1}. We go from left to right." : "На абакусе {0}. Будем вычитать {1}. Идём слева направо.|Abakusda {0}. {1} ni ayiramiz. Chapdan o‘ngga yuramiz.|The abacus shows {0}. We will take away {1}. We go from left to right.", [a, b]), v:v, n:n});
  for (var c = String(b).length - 1; c >= 0; c--){
    var y = dg(b, c), P = Math.pow(10, c), d = dg(v, c), lo = d % 5, w = pl(c); if (!y) continue;
    if (sg > 0 ? d + y > 9 : d < y){
      v += sg * 10 * P; st(sg > 0 ? "Прибавить {0} в {1} не хватает косточек. Зовём друга десяти: добавляем 1 в столбик слева, это целых 10.|{1} {0} ni qo‘shishga tosh yetmaydi. O‘nning do‘stini chaqiramiz: chapdagi ustunga 1 qo‘shamiz, bu butun 10.|There are not enough beads to add {0} in the {1}. Call a friend of ten: add 1 in the column on the left, that is a whole 10." : "Вычесть {0} в {1} не хватает косточек. Берём друга десяти: убираем 1 в столбике слева, это целых 10.|{1} {0} ni ayirishga tosh yetmaydi. O‘nning do‘stini olamiz: chapdagi ustundan 1 ni olamiz, bu butun 10.|There are not enough beads to take {0} from the {1}. Use a friend of ten: take 1 from the column on the left, that is a whole 10.", [y, w]);
      v -= sg * (10 - y) * P; st(sg > 0 ? "10 это слишком много. Друг числа {0} до десяти это {1}, его убираем.|10 juda ko‘p. {0} ning o‘ngacha do‘sti {1}, uni olib tashlaymiz.|10 is too much. The friend of {0} up to ten is {1}, so we remove it." : "10 это слишком много. Друг числа {0} до десяти это {1}, его возвращаем.|10 juda ko‘p. {0} ning o‘ngacha do‘sti {1}, uni qaytaramiz.|10 is too much. The friend of {0} up to ten is {1}, so we give it back.", [y, 10 - y]);
    } else if (y < 5 && (sg > 0 ? lo + y > 4 : lo < y)){
      v += sg * 5 * P; st(sg > 0 ? "Нижних косточек на {0} в {1} не хватает. Придвигаем верхнюю, это 5.|{1} {0} uchun pastki toshlar yetmaydi. Yuqorisini suramiz, bu 5.|There are not enough lower beads for {0} in the {1}. Move the upper bead, that is 5." : "Нижних косточек на {0} в {1} не хватает. Отодвигаем верхнюю, это 5.|{1} {0} uchun pastki toshlar yetmaydi. Yuqorisini nari suramiz, bu 5.|There are not enough lower beads for {0} in the {1}. Move the upper bead away, that is 5.", [y, w]);
      v -= sg * (5 - y) * P; st(sg > 0 ? "5 это больше, чем {0}. Друг числа {0} до пяти это {1}, его убираем.|5 soni {0} dan katta. {0} ning beshgacha do‘sti {1}, uni olib tashlaymiz.|5 is more than {0}. The friend of {0} up to five is {1}, so we remove it." : "5 это больше, чем {0}. Друг числа {0} до пяти это {1}, его возвращаем.|5 soni {0} dan katta. {0} ning beshgacha do‘sti {1}, uni qaytaramiz.|5 is more than {0}. The friend of {0} up to five is {1}, so we give it back.", [y, 5 - y]);
    } else {
      v += sg * y * P; st(sg > 0 ? "Косточек в {1} хватает. Просто придвигаем {0} к перекладине.|{1} toshlar yetadi. {0} ni to‘singa suramiz.|There are enough beads in the {1}. Just move {0} to the bar." : "Косточек в {1} хватает. Просто отодвигаем {0} от перекладины.|{1} toshlar yetadi. {0} ni to‘sindan nari suramiz.|There are enough beads in the {1}. Just move {0} away from the bar.", [y, w]);
    }
  }
  st("Готово: {0} {1} {2} = {3}.|Tayyor: {0} {1} {2} = {3}.|Done: {0} {1} {2} = {3}.", [a, sg > 0 ? "+" : "−", b, v]); return S;
}
/* число по столбикам: читаем или собираем */
function digits(v, n, build){
  var S = [{x:tx("Верхняя косточка стоит 5, каждая нижняя 1. Считаются только те, что придвинуты к перекладине.|Yuqori tosh 5, har bir pastkisi 1. Faqat to‘singa surilganlari hisoblanadi.|The upper bead is 5, each lower bead is 1. Only beads pushed to the bar count.", []), v:build ? 0 : v, n:n}], cur = 0, L = String(v).length;
  for (var c = L - 1; c >= 0; c--){
    var d = dg(v, c), u = d >= 5, k = d % 5, sum = u && k ? "5 + " + k + " = " + d : String(d); cur += d * Math.pow(10, c);
    S.push({x:tx(d ? build ? "Ставим {0} в {1}: {2}.|{1} {0} ni qo‘yamiz: {2}.|Put {0} in the {1}: {2}." : "Смотрим, сколько в {1}: {2}.|{1} nechta ekaniga qaraymiz: {2}.|Look at the {1}: {2}." : "В {1} пусто, это 0.|{1} bo‘sh, bu 0.|The {1} are empty, that is 0.", [d, pl(c), sum]), v:build ? cur : v, n:n});
  }
  S.push({x:tx("Получилось число {0}.|{0} soni chiqdi.|The number is {0}.", [v]), v:v, n:n}); return S;
}
function pairs(n, k){ var L = []; for (var i = 1; i <= n / 2; i++) L.push(i + " + " + (n - i)); return [
  {x:tx("У каждого числа есть друг, с которым вместе получается {0}.|Har sonning do‘sti bor, birga {0} bo‘ladi.|Every number has a friend, together they make {0}.", [n]), b:[n === 5 ? "🖐️" : "🙌", L.join(", ")]},
  {x:tx("Покажи на пальцах {0}. Сколько пальцев не подняты? Это и есть друг.|Barmoqlaringda {0} ni ko‘rsat. Nechta barmoq ko‘tarilmadi? O‘sha do‘sti.|Show {0} on your fingers. How many fingers are still down? That is the friend.", [k]), b:[k + " + ? = " + n]},
  {x:tx("Друг числа {0} это {1}.|{0} ning do‘sti {1}.|The friend of {0} is {1}.", [k, n - k]), b:[k + " + " + (n - k) + " = " + n]}]; }
/* мелькающие числа: абакус в голове меняется с каждым числом */
function flash(s){ var v = 0, n = 2, S; s.forEach(function(x){ v += x; n = Math.max(n, String(v).length); }); v = s[0];
  S = [{x:tx("Закрой глаза и представь абакус. Первое число {0}: поставь его сразу.|Ko‘zingni yum va abakusni tasavvur qil. Birinchi son {0}: uni darrov qo‘y.|Close your eyes and picture an abacus. The first number is {0}: set it at once.", [s[0]]), v:v, n:n}];
  s.slice(1).forEach(function(x){ var w = v; v += x; S.push({x:tx("Появилось {0}. Не запоминай все числа, помни только ответ: {1} {2} = {3}.|{0} chiqdi. Hamma sonni emas, faqat javobni esla: {1} {2} = {3}.|Next comes {0}. Do not keep all the numbers, only the answer: {1} {2} = {3}.", [minus(x > 0 ? "+" + x : x), w, (x > 0 ? "+ " : "− ") + Math.abs(x), v]), v:v, n:n}); });
  S.push({x:tx("Числа кончились, ответ {0}. Теперь попробуй сам, сначала медленно.|Sonlar tugadi, javob {0}. Endi o‘zing sinab ko‘r, avval sekin.|No more numbers, the answer is {0}. Now try it yourself, slowly at first.", [v]), v:v, n:n}); return S; }

/* быстрые приёмы: каждая строка появляется отдельно и остаётся на экране */
function lines(L){ var B = []; return L.map(function(l){ B = B.concat(l[1]); return {x:tx(l[0], l[2] || []), b:B.slice()}; }); }
var FAST = {
 xqa1:function(p){ var a = p[0], b = p[1], c = b + 1; return lines([["{1} почти {2}. С круглым числом считать легче.|{1} deyarli {2}. Yaxlit son bilan hisoblash oson.|{1} is almost {2}. A round number is easier.", a + " + " + b, [a, b, c]], ["Прибавляем {2}.|{2} ni qo‘shamiz.|Add {2}.", a + " + " + c + " = " + (a + c), [a, b, c]], ["Мы взяли на 1 больше, чем надо. Убираем её.|Keragidan 1 ta ko‘p oldik. Uni olib tashlaymiz.|We took 1 too many. Take it away.", a + c + " − 1 = " + (a + b)]]); },
 xqa2:function(p){ var a = p[0], b = p[1], c = Math.ceil(b / 10) * 10, k = c - b; return lines([["{1} почти {2}. Вычтем круглое число.|{1} deyarli {2}. Yaxlit sonni ayiramiz.|{1} is almost {2}. Take away the round number.", a + " − " + b, [a, b, c]], ["Вычитаем {2}.|{2} ni ayiramiz.|Take away {2}.", a + " − " + c + " = " + (a - c), [a, b, c]], ["Вычли на {0} больше, чем надо. Возвращаем.|Keragidan {0} ta ko‘p ayirdik. Qaytaramiz.|We took {0} too many. Give it back.", a - c + " + " + k + " = " + (a - b), [k]]]); },
 xqa3:function(p){ var a = p[0], b = p[1], k = 100 - b; return lines([["{0} почти 100.|{0} deyarli 100.|{0} is almost 100.", a + " + " + b, [b]], ["Прибавить 100 легко: меняется только цифра сотен.|100 ni qo‘shish oson: faqat yuzlik o‘zgaradi.|Adding 100 is easy: only the hundreds change.", a + " + 100 = " + (a + 100)], ["Лишние {0} убираем.|Ortiqcha {0} ni ayiramiz.|Take away the extra {0}.", a + 100 + " − " + k + " = " + (a + b), [k]]]); },
 xqa4:function(p){ var a = p[0], b = p[1], x = a - a % 10, y = b - b % 10; return lines([["Сначала складываем десятки.|Avval o‘nliklarni qo‘shamiz.|Add the tens first.", [a + " + " + b, x + " + " + y + " = " + (x + y)]], ["Теперь единицы.|Endi birliklarni.|Now the ones.", a % 10 + " + " + b % 10 + " = " + (a % 10 + b % 10)], ["Соединяем.|Birlashtiramiz.|Put them together.", x + y + " + " + (a % 10 + b % 10) + " = " + (a + b)]]); },
 xqa5:function(p){ var a = p[0], b = p[1], h = b - b % 100, t = b % 100 - b % 10, o = b % 10; return lines([["Вычитаем слева направо. Сначала сотни.|Chapdan o‘ngga ayiramiz. Avval yuzliklar.|Go from the left. Hundreds first.", [a + " − " + b, a + " − " + h + " = " + (a - h)]], ["Потом десятки.|Keyin o‘nliklar.|Then the tens.", a - h + " − " + t + " = " + (a - h - t)], ["И единицы.|Va birliklar.|And the ones.", a - h - t + " − " + o + " = " + (a - b)]]); },
 xqm1:function(p){ var a = p[0], x = Math.floor(a / 10), y = a % 10, s = x + y; return lines([["Раздвигаем цифры числа {0}.|{0} sonining raqamlarini suramiz.|Pull the digits of {0} apart.", [a + " × 11", x + " _ " + y], [a]], ["Складываем их.|Ularni qo‘shamiz.|Add them.", x + " + " + y + " = " + s], [s > 9 ? "Сумму ставим в середину. Она больше 9, поэтому 1 уходит к первой цифре.|Yig‘indini o‘rtaga qo‘yamiz. U 9 dan katta, shuning uchun 1 birinchi raqamga o‘tadi.|Put the sum in the middle. It is more than 9, so 1 goes to the first digit." : "Сумму ставим в середину.|Yig‘indini o‘rtaga qo‘yamiz.|Put the sum in the middle.", a + " × 11 = " + a * 11]]); },
 xqm2:function(p){ var a = p[0]; return lines([["5 это половина от 10.|5 bu 10 ning yarmi.|5 is half of 10.", a + " × 5"], ["Умножаем на 10: просто дописываем 0.|10 ga ko‘paytiramiz: 0 yozamiz.|Multiply by 10: just write a 0.", a + " × 10 = " + a * 10], ["Берём половину.|Yarmini olamiz.|Take half.", a * 10 + " : 2 = " + a * 5]]); },
 xqm3:function(p){ var a = p[0]; return lines([["9 это 10 без одного.|9 bu 10 dan bitta kam.|9 is one less than 10.", a + " × 9"], ["Берём число 10 раз.|Sonni 10 marta olamiz.|Take the number 10 times.", a + " × 10 = " + a * 10], ["Один раз лишний, вычитаем его.|Bir marta ortiqcha, uni ayiramiz.|Once is too many, so subtract it.", a * 10 + " − " + a + " = " + a * 9]]); },
 xqm4:function(p){ var a = p[0]; return lines([["25 это четверть от 100.|25 bu 100 ning choragi.|25 is a quarter of 100.", a + " × 25"], ["Делим на 4.|4 ga bo‘lamiz.|Divide by 4.", a + " : 4 = " + a / 4], ["Умножаем на 100: дописываем два нуля.|100 ga ko‘paytiramiz: ikkita nol yozamiz.|Multiply by 100: write two zeros.", a / 4 + " × 100 = " + a * 25]]); },
 xqm5:function(p){ var a = p[0], k = p[1], t = a - a % 10, o = a % 10; return lines([["Умножаем десятки.|O‘nliklarni ko‘paytiramiz.|Multiply the tens.", [a + " × " + k, t + " × " + k + " = " + t * k]], ["Умножаем единицы.|Birliklarni ko‘paytiramiz.|Multiply the ones.", o + " × " + k + " = " + o * k], ["Складываем.|Qo‘shamiz.|Add.", t * k + " + " + o * k + " = " + a * k]]); },
 xqs1:function(p){ var a = p[0], t = p[1]; return lines([["Число кончается на 5, у него десятков {0}.|Son 5 bilan tugaydi, unda {0} ta o‘nlik bor.|The number ends in 5 and has {0} tens.", a + " × " + a, [t]], ["Умножаем {0} на следующее число {1}.|{0} ni keyingi son {1} ga ko‘paytiramiz.|Multiply {0} by the next number, {1}.", t + " × " + (t + 1) + " = " + t * (t + 1), [t, t + 1]], ["Дописываем 25.|25 ni yozamiz.|Write 25 after it.", a + " × " + a + " = " + a * a]]); },
 xqs2:function(p){ var a = p[0], b = p[1], t = p[2], o = a % 10; return lines([["Десятки одинаковые, а единицы {0} и {1} дают 10. Такие числа близнецы.|O‘nliklar bir xil, birliklar {0} va {1} birga 10. Bunday sonlar egizak.|The tens are the same and the ones {0} and {1} make 10. Such numbers are twins.", a + " × " + b, [o, 10 - o]], ["Умножаем {0} на следующее число.|{0} ni keyingi songa ko‘paytiramiz.|Multiply {0} by the next number.", t + " × " + (t + 1) + " = " + t * (t + 1), [t]], ["Умножаем единицы и пишем двумя цифрами.|Birliklarni ko‘paytirib, ikki raqam bilan yozamiz.|Multiply the ones and write two digits.", o + " × " + (10 - o) + " = " + (o * (10 - o) < 10 ? "0" : "") + o * (10 - o)], ["Ставим их рядом.|Yonma-yon qo‘yamiz.|Put them side by side.", a + " × " + b + " = " + a * b]]); },
 xqs3:function(p){ var a = p[0], b = p[1], x = p[2], y = p[3]; return lines([["Смотрим, сколько не хватает до 100: {0} и {1}.|100 gacha qancha yetmasligiga qaraymiz: {0} va {1}.|See how far they are from 100: {0} and {1}.", a + " × " + b, [x, y]], ["Из первого числа вычитаем {0}.|Birinchi sondan {0} ni ayiramiz.|Take {0} from the first number.", a + " − " + y + " = " + (a - y), [y]], ["Умножаем {0} на {1} и пишем двумя цифрами.|{0} ni {1} ga ko‘paytirib, ikki raqam bilan yozamiz.|Multiply {0} by {1} and write two digits.", x + " × " + y + " = " + (x * y < 10 ? "0" : "") + x * y, [x, y]], ["Ставим их рядом.|Yonma-yon qo‘yamiz.|Put them side by side.", a + " × " + b + " = " + a * b]]); },
 xqs4:function(p){ var a = p[0], b = p[1], m = p[2], d = p[3]; return lines([["Оба числа стоят рядом с {0}: одно меньше на {1}, другое больше на {1}.|Ikkala son {0} yonida: biri {1} ga kichik, biri {1} ga katta.|Both numbers sit next to {0}: one is {1} less, the other {1} more.", a + " × " + b, [m, d]], ["Умножаем {0} на себя.|{0} ni o‘ziga ko‘paytiramiz.|Multiply {0} by itself.", m + " × " + m + " = " + m * m, [m]], ["Вычитаем {0} × {0}.|{0} × {0} ni ayiramiz.|Take away {0} × {0}.", m * m + " − " + d * d + " = " + a * b, [d]]]); },
 xqs5:function(p){ var a = p[0], b = p[1], y = b % 10, x = a % 10; return lines([["К первому числу прибавляем единицы второго.|Birinchi songa ikkinchisining birliklarini qo‘shamiz.|Add the ones of the second number to the first.", [a + " × " + b, a + " + " + y + " = " + (a + y)]], ["Умножаем на 10.|10 ga ko‘paytiramiz.|Multiply by 10.", a + y + " × 10 = " + (a + y) * 10], ["Прибавляем произведение единиц.|Birliklar ko‘paytmasini qo‘shamiz.|Add the product of the ones.", (a + y) * 10 + " + " + x + " × " + y + " = " + a * b]]); }
};
var SUBS = {xdr2:1, xdr4:1, xdr6:1, xf53:1, xf55:1, xft3:1, xft5:1};
window.SHOW = function(t){
  var i = t.id, p = t.p;
  if (/^xrd/.test(i)) return digits(p[0], Math.max(2, String(p[0]).length), false);
  if (/^xst/.test(i)) return digits(p[0], Math.max(2, String(p[0]).length), true);
  if (i === "xf51") return pairs(5, p[0]);
  if (i === "xft1") return pairs(10, p[0]);
  if (t.t === "aba"){ var S = beads(p[0], p[1], SUBS[i] ? -1 : 1, t.n); return S; }
  if (t.t === "flash") return flash(t.s2);
  return FAST[i] ? FAST[i](p) : null;
};
})();
