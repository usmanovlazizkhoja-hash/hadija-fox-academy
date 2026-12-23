/* Hadija & Fox Academy — «Ментальная арифметика»: абакус (соробан), друзья пяти и десяти, флеш-карты, быстрый счёт.
   t:"aba" — собрать число на косточках, t:"flash" — числа мелькают, потом пишут ответ. */
(function(){
"use strict";
var K = window.SK, Q = K.Q, topic = K.topic, isle = K.isle, N = {t:"num"};
function until(f, ok){ var v, n = 0; do v = f(); while (!ok(v) && n++ < 999); return v; }
/* рисунок абакуса: сверху косточка «5», снизу четыре по «1»; у перекладины значит считается */
var W = 46;
function abacus(v, n, live){ var d = String(v), s = '<rect x="2" y="2" width="' + (n * W + 12) + '" height="196" rx="14" fill="#8a5426"/><rect x="9" y="9" width="' + (n * W - 2) + '" height="182" rx="8" fill="#fff6df"/>'; while (d.length < n) d = "0" + d;
 for (var c = 0; c < n; c++){ var x = 8 + W * c + W / 2, k = +d[c], up = k >= 5, lo = k % 5, b = function(y, on, r, i){ return '<g class="bead' + (on ? " on" : "") + '" data-c="' + c + '" data-r="' + r + '" data-i="' + i + '" style="transform:translateY(' + y + 'px)"><path d="M' + (x - 20) + ' 0L' + (x - 9) + ' -12H' + (x + 9) + 'L' + (x + 20) + ' 0L' + (x + 9) + ' 12H' + (x - 9) + 'Z"/>' + (live ? '<rect x="' + (x - 23) + '" y="-13" width="46" height="26" fill="transparent"/>' : "") + '</g>'; };
  s += '<path d="M' + x + ' 9V191" stroke="#b98a5a" stroke-width="4"/>' + b(up ? 44 : 23, up, "u", 0); for (var i = 0; i < 4; i++) s += b(i < lo ? 78 + i * 25 : 104 + i * 25 - (i < lo ? 0 : 1), i < lo, "l", i); }
 s += '<rect x="5" y="57" width="' + (n * W + 6) + '" height="8" rx="2" fill="#5b3414"/>'; for (c = n - 1; c >= 0; c -= 3) s += '<circle cx="' + (8 + W * c + W / 2) + '" cy="61" r="2.6" fill="#ffe9a8"/>';
 return '<svg class="aba' + (live ? " live" : "") + '" viewBox="0 0 ' + (n * W + 16) + ' 200" style="max-width:' + (n * W + 16) * (live ? 1.6 : 1.25) + 'px" role="img" aria-label="abacus">' + s + '</svg>'; }
window.Abacus = abacus;
function len(n){ return Math.max(2, String(n).length); }
function set(id, p, q, start, ans, h){ var n = len(Math.max(start, ans)); return Q(id, p, q, ans, h, {t:"aba", start:start, n:n, sr:0}); }
function read(id, v){ return Q(id, [v], "Какое число показывает абакус?|Abakus qaysi sonni ko‘rsatyapti?|What number does the abacus show?", v, "Верхняя косточка у перекладины это 5, каждая нижняя 1. Справа единицы, левее десятки.|To‘sin yonidagi yuqori tosh 5, har bir pastkisi 1. O‘ngda birliklar, chapda o‘nliklar.|The upper bead by the bar is 5, each lower one is 1. Ones are on the right, tens to the left.", {svg:abacus(v, len(v)), sr:0}); }
var HS = "Нажимай косточки: придвинь нужные к перекладине. Верхняя 5, нижние по 1.|Toshlarni bos: keraklisini to‘singa sur. Yuqorigisi 5, pastkilari 1 dan.|Tap the beads to move them to the bar. The upper bead is 5, the lower ones are 1 each.";
var A1 = topic("x-read", "👀", "Читаем абакус|Abakusni o‘qiymiz|Reading the abacus", "Какое число на косточках?|Toshlarda qaysi son?|What number is on the beads?", [
 function(){ return read("xrd1", R(1, 9)); }, function(){ return read("xrd2", R(10, 49)); }, function(){ return read("xrd3", R(50, 99)); }, function(){ return read("xrd4", R(100, 999)); }, function(){ return read("xrd5", R(1000, 9999)); }]);
function put(id, v){ return set(id, [v], "Собери число {0}|{0} sonini yig‘|Build the number {0}", 0, v, HS); }
var A2 = topic("x-set", "👆", "Собираем числа|Sonlarni yig‘amiz|Building numbers", "Двигай косточки пальцем|Toshlarni barmoq bilan sur|Move the beads with a finger", [
 function(){ return put("xst1", R(1, 9)); }, function(){ return put("xst2", R(10, 49)); }, function(){ return put("xst3", R(50, 99)); }, function(){ return put("xst4", R(100, 999)); }, function(){ return put("xst5", R(1000, 9999)); }]);
function add(id, a, b, h){ return set(id, [a, b], "На абакусе {0}. Прибавь {1}|Abakusda {0}. {1} ni qo‘sh|The abacus shows {0}. Add {1}", a, a + b, h); }
function sub(id, a, b, h){ return set(id, [a, b], "На абакусе {0}. Вычти {1}|Abakusda {0}. {1} ni ayir|The abacus shows {0}. Take away {1}", a, a - b, h); }
/* прямое сложение: косточек хватает в каждом столбике */
function direct(a, b){ while (a || b){ var x = a % 10, y = b % 10; if (x % 5 + y % 5 > 4 || x >= 5 && y >= 5) return false; a = Math.floor(a / 10); b = Math.floor(b / 10); } return true; }
var HD = "Просто придвинь к перекладине столько косточек, сколько прибавляешь.|Qancha qo‘shsang, shuncha toshni to‘singa sur.|Just push as many beads to the bar as you add.", HM = "Просто отодвинь столько косточек, сколько вычитаешь.|Qancha ayirsang, shuncha toshni nari sur.|Just push away as many beads as you take away.";
function pr(lo, hi, ok){ return until(function(){ return [R(lo, hi), R(lo, hi)]; }, ok); }
var A3 = topic("x-dir", "➕", "Просто косточками|To‘g‘ridan-to‘g‘ri|Straight on the beads", "Сложение и вычитание без формул|Formulasiz qo‘shish va ayirish|Adding and taking away without tricks", [
 function(){ var p = pr(1, 8, function(p){ return direct(p[0], p[1]); }); return add("xdr1", p[0], p[1], HD); },
 function(){ var p = pr(1, 8, function(p){ return direct(p[0], p[1]); }); return sub("xdr2", p[0] + p[1], p[1], HM); },
 function(){ var p = pr(10, 88, function(p){ return direct(p[0], p[1]); }); return add("xdr3", p[0], p[1], HD); },
 function(){ var p = pr(10, 88, function(p){ return direct(p[0], p[1]); }); return sub("xdr4", p[0] + p[1], p[1], HM); },
 function(){ var p = pr(100, 888, function(p){ return direct(p[0], p[1]); }); return R(0, 1) ? add("xdr5", p[0], p[1], HD) : sub("xdr6", p[0] + p[1], p[1], HM); }]);

/* друзья пяти: 4+1, 3+2; прибавить 3 = +5 −2 */
function f5(){ return until(function(){ return [R(1, 4), R(1, 4)]; }, function(p){ return p[0] + p[1] >= 5; }); }
var H5 = "Не хватает нижних косточек? Друзья пяти: 1 и 4, 2 и 3. Прибавь 5 верхней и убери друга.|Pastki toshlar yetmayaptimi? Beshning do‘stlari: 1 va 4, 2 va 3. Yuqorisi bilan 5 qo‘sh va do‘stini olib tashla.|Not enough lower beads? Friends of five: 1 and 4, 2 and 3. Add 5 with the upper bead and remove the friend.", H5M = "Вычти 5 верхней косточкой и верни друга: 1 и 4, 2 и 3.|Yuqori tosh bilan 5 ni ayir va do‘stini qaytar: 1 va 4, 2 va 3.|Take away 5 with the upper bead and give back the friend: 1 and 4, 2 and 3.";
var A4 = topic("x-f5", "🖐️", "Друзья пяти|Beshning do‘stlari|Friends of five", "+4 это +5 и −1|+4 bu +5 va −1|+4 is +5 and −1", [
 function(){ var b = R(1, 4); return Q("xf51", [b], "Какой друг у числа {0}, чтобы вместе было 5?|{0} ning do‘sti qaysi, birga 5 bo‘lsin?|What is the friend of {0} that makes 5?", 5 - b, "Покажи {0} пальцев и посчитай оставшиеся на руке.|{0} ta barmoq ko‘rsat, qolganini sana.|Show {0} fingers and count the rest.", {sr:0}); },
 function(){ var p = f5(); return add("xf52", p[0], p[1], H5); },
 function(){ var p = f5(); return sub("xf53", p[0] + p[1], p[1], H5M); },
 function(){ var p = f5(), q = f5(); return add("xf54", p[0] * 10 + q[0], p[1] * 10 + q[1], H5); },
 function(){ var p = f5(), q = f5(); return R(0, 1) ? sub("xf55", (p[0] + p[1]) * 10 + q[0] + q[1], p[1] * 10 + q[1], H5M) : add("xf56", p[0] * 10 + q[0], p[1] * 10 + q[1], H5); }]);
function f10(){ return until(function(){ return [R(1, 9), R(1, 9)]; }, function(p){ return p[0] + p[1] >= 10; }); }
var H10 = "Друзья десяти: 1 и 9, 2 и 8, 3 и 7, 4 и 6, 5 и 5. Прибавь десяток и убери друга.|O‘nning do‘stlari: 1 va 9, 2 va 8, 3 va 7, 4 va 6, 5 va 5. O‘nlik qo‘sh va do‘stini olib tashla.|Friends of ten: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5. Add a ten and remove the friend.", H10M = "Вычти десяток и верни друга десяти.|O‘nlikni ayir va o‘nning do‘stini qaytar.|Take away a ten and give back the friend of ten.";
var A5 = topic("x-f10", "🔟", "Друзья десяти|O‘nning do‘stlari|Friends of ten", "+8 это +10 и −2|+8 bu +10 va −2|+8 is +10 and −2", [
 function(){ var b = R(1, 9); return Q("xft1", [b], "Какой друг у числа {0}, чтобы вместе было 10?|{0} ning do‘sti qaysi, birga 10 bo‘lsin?|What is the friend of {0} that makes 10?", 10 - b, "Дополни до десяти.|O‘ngacha to‘ldir.|Fill up to ten.", {sr:0}); },
 function(){ var p = f10(); return add("xft2", p[0], p[1], H10); },
 function(){ var p = f10(); return sub("xft3", p[0] + p[1], p[1], H10M); },
 function(){ var p = f10(), a = R(1, 7) * 10; return add("xft4", a + p[0], p[1], H10); },
 function(){ var a = R(15, 89), b = R(11, 89); return a > b && R(0, 1) ? sub("xft5", a, b, H10M) : add("xft6", a, b, H10); }]);

/* флеш-карты: сумма всё время неотрицательна */
function flash(id, n, lo, hi, neg, ms){ var s = [R(lo, hi)], v = s[0]; for (var i = 1; i < n; i++){ var x = R(lo, hi); if (neg && v - x >= 0 && Math.random() < .45) x = -x; s.push(x); v += x; } var t = Q(id, s, "Считай в уме числа, которые появляются|Chiqadigan sonlarni ichingda hisobla|Add up the numbers as they appear", v, "Смотри ещё раз и прибавляй каждое число сразу.|Yana qara va har sonni darrov qo‘sh.|Watch again and add each number at once.", {t:"flash", sr:0}); t.s2 = s; t.ms = ms; return t; }
var A6 = topic("x-fla", "⚡", "Флеш: однозначные|Flesh: bir xonali|Flash: one digit", "Числа мелькают, считай в уме|Sonlar chaqnaydi, ichda hisobla|Numbers flash, add in your head", [
 function(){ return flash("xfa1", 3, 1, 5, 0, 1800); }, function(){ return flash("xfa2", 4, 1, 9, 0, 1500); }, function(){ return flash("xfa3", 5, 1, 9, 0, 1200); }, function(){ return flash("xfa4", 7, 1, 9, 0, 1000); }, function(){ return flash("xfa5", 10, 1, 9, 0, 800); }]);
var A7 = topic("x-flb", "🎯", "Флеш: плюс и минус|Flesh: plyus va minus|Flash: plus and minus", "Следи за знаком|Ishoraga qara|Watch the sign", [
 function(){ return flash("xfb1", 3, 1, 9, 1, 1900); }, function(){ return flash("xfb2", 4, 1, 9, 1, 1600); }, function(){ return flash("xfb3", 6, 1, 9, 1, 1300); }, function(){ return flash("xfb4", 8, 1, 9, 1, 1000); }, function(){ return flash("xfb5", 10, 1, 9, 1, 800); }]);
var A8 = topic("x-flc", "🚀", "Флеш: двузначные|Flesh: ikki xonali|Flash: two digits", "Для сильных|Kuchlilar uchun|For the strong", [
 function(){ return flash("xfc1", 2, 10, 50, 0, 2400); }, function(){ return flash("xfc2", 3, 10, 60, 0, 2200); }, function(){ return flash("xfc3", 4, 10, 99, 1, 2000); }, function(){ return flash("xfc4", 5, 10, 99, 1, 1700); }, function(){ return flash("xfc5", 7, 10, 99, 1, 1400); }]);

/* быстрые приёмы */
function n(id, p, q, a, h){ return Q(id, p, q, a, h, {t:"num", sr:0}); }
var A9 = topic("x-qad", "🧠", "Быстрое сложение|Tez qo‘shish|Fast adding", "Округляй и поправляй|Yaxlitla va tuzat|Round and fix", [
 function(){ var a = R(12, 80), b = pick([9, 19, 29, 39]); return n("xqa1", [a, b, b + 1], "{0} + {1}", a + b, "Прибавь {2} и убери 1.|{2} ni qo‘sh va 1 ni ayir.|Add {2} and take away 1."); },
 function(){ var a = R(45, 99), b = pick([9, 18, 19, 28, 29, 38]); return n("xqa2", [a, b], "{0} − {1}", a - b, "Вычти круглое число и верни лишнее.|Yaxlit sonni ayir va ortig‘ini qaytar.|Take away a round number and give back the extra."); },
 function(){ var a = R(101, 899), b = pick([98, 99, 97]); return n("xqa3", [a, b], "{0} + {1}", a + b, "Прибавь 100 и убери лишнее.|100 ni qo‘sh va ortig‘ini ayir.|Add 100 and take away the extra."); },
 function(){ var a = R(23, 69), b = R(23, 69); return n("xqa4", [a, b], "{0} + {1}", a + b, "Сначала десятки, потом единицы.|Avval o‘nliklar, keyin birliklar.|Tens first, then ones."); },
 function(){ var a = R(400, 999), b = R(111, 389); return n("xqa5", [a, b], "{0} − {1}", a - b, "Иди слева направо: сотни, десятки, единицы.|Chapdan o‘ngga: yuzlik, o‘nlik, birlik.|Go from the left: hundreds, tens, ones."); }]);
var A10 = topic("x-qmu", "✖️", "Быстрое умножение|Tez ko‘paytirish|Fast multiplying", "На 11, 5, 25 и 9|11, 5, 25 va 9 ga|By 11, 5, 25 and 9", [
 function(){ var a = R(12, 98); return n("xqm1", [a], "{0} × 11", a * 11, "Раздвинь цифры и между ними поставь их сумму.|Raqamlarni sur va orasiga yig‘indisini qo‘y.|Pull the digits apart and put their sum between."); },
 function(){ var a = R(6, 49) * 2; return n("xqm2", [a], "{0} × 5", a * 5, "Умножь на 10 и раздели пополам.|10 ga ko‘paytir va yarmini ol.|Multiply by 10 and halve."); },
 function(){ var a = R(12, 89); return n("xqm3", [a], "{0} × 9", a * 9, "Умножь на 10 и вычти само число.|10 ga ko‘paytir va sonning o‘zini ayir.|Multiply by 10 and take away the number."); },
 function(){ var a = R(3, 24) * 4; return n("xqm4", [a], "{0} × 25", a * 25, "Раздели на 4 и умножь на 100.|4 ga bo‘l va 100 ga ko‘paytir.|Divide by 4 and multiply by 100."); },
 function(){ var a = R(12, 60), k = R(3, 9); return n("xqm5", [a, k], "{0} × {1}", a * k, "Отдельно десятки, отдельно единицы, потом сложи.|O‘nliklar alohida, birliklar alohida, keyin qo‘sh.|Tens and ones separately, then add."); }]);
var A11 = topic("x-qsq", "🟪", "Квадраты и близнецы|Kvadratlar va egizaklar|Squares and twins", "35², 98 × 97, 43 × 47|35², 98 × 97, 43 × 47|35², 98 × 97, 43 × 47", [
 function(){ var a = R(1, 9); return n("xqs1", [a * 10 + 5, a, a + 1], "{0} × {0}", (a * 10 + 5) * (a * 10 + 5), "Умножь {1} на {2} и припиши 25.|{1} ni {2} ga ko‘paytir va 25 ni yoz.|Multiply {1} by {2} and write 25 after it."); },
 function(){ var t = R(1, 9), o = R(1, 9), a = 10 * t + o, b = 10 * t + 10 - o; return n("xqs2", [a, b, t, t + 1], "{0} × {1}", a * b, "Десятки одинаковые, единицы дают 10. Умножь {2} на {3}, потом припиши произведение единиц двумя цифрами.|O‘nliklar bir xil, birliklar 10 beradi. {2} ni {3} ga ko‘paytir, keyin birliklar ko‘paytmasini ikki raqam bilan yoz.|Same tens, and the ones make 10. Multiply {2} by {3}, then write the product of the ones as two digits."); },
 function(){ var a = R(1, 9), b = R(1, 9); return n("xqs3", [100 - a, 100 - b, a, b], "{0} × {1}", (100 - a) * (100 - b), "До сотни не хватает {2} и {3}. Из первого числа вычти {3}, припиши {2} · {3} двумя цифрами.|Yuzgacha {2} va {3} yetmaydi. Birinchi sondan {3} ni ayir, {2} · {3} ni ikki raqam bilan yoz.|They are {2} and {3} short of 100. Take {3} from the first number, then write {2} · {3} as two digits."); },
 function(){ var m = R(2, 9) * 10, d = R(1, 5); return n("xqs4", [m - d, m + d, m, d], "{0} × {1}", m * m - d * d, "{2}² − {3}².|{2}² − {3}².|{2}² − {3}²."); },
 function(){ var a = R(11, 19), b = R(11, 19); return n("xqs5", [a, b, b % 10], "{0} × {1}", a * b, "К {0} прибавь {2}, умножь на 10 и добавь произведение единиц.|{0} ga {2} ni qo‘sh, 10 ga ko‘paytir va birliklar ko‘paytmasini qo‘sh.|Add {2} to {0}, multiply by 10 and add the product of the ones."); }]);
window.MENT = [
 isle("me1", "🧮", "#e8873a", "Знакомство с абакусом|Abakus bilan tanishuv|Meet the abacus", "Читаем и собираем числа|Sonlarni o‘qiymiz va yig‘amiz|Reading and building numbers", [A1, A2, A3]),
 isle("me2", "🖐️", "#33b07a", "Числа-друзья|Do‘st sonlar|Number friends", "Друзья пяти и десяти|Besh va o‘nning do‘stlari|Friends of five and ten", [A4, A5]),
 isle("me3", "⚡", "#2f9fe0", "Флеш-карты|Flesh-kartalar|Flash cards", "Числа мелькают, ты считаешь|Sonlar chaqnaydi, sen hisoblaysan|Numbers flash and you add", [A6, A7, A8]),
 isle("me4", "🚀", "#c05ad6", "Счёт-молния|Chaqmoq hisob|Lightning sums", "Приёмы быстрых вычислений|Tez hisoblash usullari|Tricks for quick sums", [A9, A10, A11])
];
})();
