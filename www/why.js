/* Hadija & Fox Academy — почему ответ не сошёлся.
   Смотрим пример и ответ ребёнка и узнаём обычные ошибки: забыт перенос, не занят десяток, перепутан знак, порядок действий.
   Подсказка говорит, где искать, но верный ответ не называет. Код ошибки уходит в журнал для родителей (errs.js). */
(function(){
"use strict";
var LL = ["ru", "uz", "en", "tg", "kk", "ar", "fr", "es", "pt"];
var T = {
 carry:["Посмотри: {e} = {s}. Это десяток и ещё {n}. Десяток переходит к следующей цифре.", "Qara: {e} = {s}. Bu bitta o‘nlik va yana {n}. O‘nlik keyingi raqamga o‘tadi.", "Look: {e} = {s}. That is one ten and {n} more. Carry the ten to the next digit.", "Бин: {e} = {s}. Ин як даҳӣ ва боз {n} аст. Даҳӣ ба рақами навбатӣ мегузарад.", "Қара: {e} = {s}. Бұл бір ондық және тағы {n}. Ондық келесі цифрға өтеді.", "انظر: {e} = {s}. هذه عشرة و{n}. انقل العشرة إلى الرقم التالي.", "Regarde : {e} = {s}. C’est une dizaine et encore {n}. La dizaine passe au chiffre suivant.", "Mira: {e} = {s}. Es una decena y {n} más. La decena pasa a la cifra siguiente.", "Veja: {e} = {s}. É uma dezena e mais {n}. A dezena passa para o algarismo seguinte."],
 borrow:["{x} меньше, чем {y}. Займи десяток у соседней цифры и посчитай {e}.", "{x} soni {y} dan kichik. Qo‘shni raqamdan o‘nlik ol va {e} ni hisobla.", "{x} is less than {y}. Borrow a ten from the next digit and work out {e}.", "{x} аз {y} хурд аст. Аз рақами ҳамсоя даҳӣ гир ва {e}-ро ҳисоб кун.", "{x} саны {y} санынан кіші. Көрші цифрдан ондық ал да, {e} есепте.", "{x} أصغر من {y}. استلف عشرة من الرقم المجاور واحسب {e}.", "{x} est plus petit que {y}. Emprunte une dizaine au chiffre voisin et calcule {e}.", "{x} es menor que {y}. Pide una decena a la cifra de al lado y calcula {e}.", "{x} é menor que {y}. Pegue uma dezena do algarismo vizinho e calcule {e}."],
 sign:["Посмотри на знак ещё раз: здесь {o}.", "Belgiga yana bir qara: bu yerda {o}.", "Look at the sign again: here it is {o}.", "Ба аломат боз нигоҳ кун: ин ҷо {o}.", "Таңбаға тағы бір қара: мұнда {o}.", "انظر إلى العلامة مرة أخرى: هنا {o}.", "Regarde encore le signe : ici, c’est {o}.", "Mira otra vez el signo: aquí hay {o}.", "Olhe de novo o sinal: aqui é {o}."],
 order:["Порядок важен! Начни с {e}, остальное потом.", "Tartib muhim! Avval {e}, qolgani keyin.", "The order matters! Start with {e}, do the rest later.", "Тартиб муҳим аст! Аввал {e}, дигараш баъд.", "Рет маңызды! Алдымен {e}, қалғаны кейін.", "الترتيب مهم! ابدأ بـ {e} ثم أكمل الباقي.", "L’ordre compte ! Commence par {e}, le reste vient après.", "¡El orden importa! Empieza por {e} y luego lo demás.", "A ordem importa! Comece por {e} e depois faça o resto."],
 miss:["Кажется, потерялось число {x}. Проверь, все ли числа сложены.", "{x} soni tushib qolganga o‘xshaydi. Hamma sonni qo‘shdingmi, tekshir.", "It seems the number {x} got lost. Check that you added all the numbers.", "Гӯё адади {x} гум шуд. Санҷ, ки ҳамаи ададҳоро ҷамъ кардӣ.", "{x} саны түсіп қалған сияқты. Барлық санды қостың ба, тексер.", "يبدو أن العدد {x} ضاع. تأكد من جمع كل الأعداد.", "On dirait que le nombre {x} s’est perdu. Vérifie que tous les nombres sont comptés.", "Parece que se perdió el número {x}. Comprueba que has sumado todos los números.", "Parece que o número {x} se perdeu. Confira se você somou todos os números."],
 table:["Почти! Вспомни таблицу: {e} = {s}. Прибавь ещё {x}.", "Deyarli! Jadvalni esla: {e} = {s}. Yana {x} qo‘sh.", "Almost! Remember the table: {e} = {s}. Now add {x} more.", "Қариб! Ҷадвалро ба ёд ор: {e} = {s}. Боз {x} илова кун.", "Сәл қалды! Кестені есіңе түсір: {e} = {s}. Тағы {x} қос.", "اقتربت! تذكر الجدول: {e} = {s}. أضف {x} أيضًا.", "Presque ! Souviens-toi de la table : {e} = {s}. Ajoute encore {x}.", "¡Casi! Recuerda la tabla: {e} = {s}. Suma {x} más.", "Quase! Lembre a tabuada: {e} = {s}. Some mais {x}."],
 zero:["Цифры верные! Проверь, сколько нулей должно быть в конце.", "Raqamlar to‘g‘ri! Oxirida nechta nol bo‘lishini tekshir.", "The digits are right! Check how many zeros there should be at the end.", "Рақамҳо дурустанд! Санҷ, ки дар охир чанд сифр бояд бошад.", "Цифрлар дұрыс! Соңында неше нөл болу керек, тексер.", "الأرقام صحيحة! تحقق من عدد الأصفار في النهاية.", "Les chiffres sont justes ! Vérifie combien de zéros il faut à la fin.", "¡Las cifras están bien! Comprueba cuántos ceros van al final.", "Os algarismos estão certos! Confira quantos zeros vão no final."],
 swap:["Цифры верные, но стоят не на своих местах. Прочитай число ещё раз.", "Raqamlar to‘g‘ri, lekin o‘rni almashgan. Sonni yana o‘qib chiq.", "The digits are right, but they are in the wrong places. Read the number again.", "Рақамҳо дурустанд, аммо ҷояшон иваз шудааст. Ададро боз хон.", "Цифрлар дұрыс, бірақ орындары ауысқан. Санды қайта оқы.", "الأرقام صحيحة لكنها ليست في أماكنها. اقرأ العدد مرة أخرى.", "Les chiffres sont justes, mais pas à leur place. Relis le nombre.", "Las cifras están bien, pero no en su sitio. Lee el número otra vez.", "Os algarismos estão certos, mas fora do lugar. Leia o número de novo."],
 one:["Совсем рядом, ошибка всего на один. Посчитай ещё раз, не спеша.", "Juda yaqin, farqi atigi bir. Shoshmasdan yana sana.", "So close, you are off by just one. Count again, take your time.", "Хеле наздик, фарқ ҳамагӣ як. Оҳиста боз ҳисоб кун.", "Өте жақын, айырмасы бір ғана. Асықпай қайта сана.", "قريب جدًا، الفرق واحد فقط. عُدّ مرة أخرى بهدوء.", "Tout près, il n’y a qu’un d’écart. Recompte sans te presser.", "Muy cerca, solo falla por uno. Cuenta otra vez sin prisa.", "Bem perto, a diferença é só um. Conte de novo, sem pressa."],
 checkm:["Проверь сложением: {e} = {s}, а должно получиться {x}.", "Qo‘shish bilan tekshir: {e} = {s}, lekin {x} chiqishi kerak.", "Check by adding: {e} = {s}, but it should be {x}.", "Бо ҷамъ санҷ: {e} = {s}, аммо бояд {x} шавад.", "Қосу арқылы тексер: {e} = {s}, ал {x} шығуы керек.", "تحقق بالجمع: {e} = {s}، لكن يجب أن يكون الناتج {x}.", "Vérifie avec une addition : {e} = {s}, mais il faut trouver {x}.", "Comprueba sumando: {e} = {s}, pero debe salir {x}.", "Confira somando: {e} = {s}, mas deve dar {x}."],
 checkd:["Проверь умножением: {e} = {s}, а должно получиться {x}.", "Ko‘paytirish bilan tekshir: {e} = {s}, lekin {x} chiqishi kerak.", "Check by multiplying: {e} = {s}, but it should be {x}.", "Бо зарб санҷ: {e} = {s}, аммо бояд {x} шавад.", "Көбейту арқылы тексер: {e} = {s}, ал {x} шығуы керек.", "تحقق بالضرب: {e} = {s}، لكن يجب أن يكون الناتج {x}.", "Vérifie avec une multiplication : {e} = {s}, mais il faut trouver {x}.", "Comprueba multiplicando: {e} = {s}, pero debe salir {x}.", "Confira multiplicando: {e} = {s}, mas deve dar {x}."],
 units:["Начни с последних цифр: {e}. Сойдётся ли последняя цифра твоего ответа?", "Oxirgi raqamlardan boshla: {e}. Javobingning oxirgi raqami to‘g‘ri keladimi?", "Start with the last digits: {e}. Does the last digit of your answer match?", "Аз рақамҳои охирин сар кун: {e}. Рақами охирини ҷавобат мувофиқ аст?", "Соңғы цифрлардан баста: {e}. Жауабыңның соңғы цифры сәйкес келе ме?", "ابدأ بالأرقام الأخيرة: {e}. هل يطابق الرقم الأخير في إجابتك؟", "Commence par les derniers chiffres : {e}. Le dernier chiffre de ta réponse est-il le bon ?", "Empieza por las últimas cifras: {e}. ¿Coincide la última cifra de tu respuesta?", "Comece pelos últimos algarismos: {e}. O último algarismo da sua resposta combina?"],
 tens:["Последняя цифра верная! Ошибка в других цифрах, проверь их.", "Oxirgi raqam to‘g‘ri! Xato boshqa raqamlarda, ularni tekshir.", "The last digit is right! The mistake is in the other digits, check them.", "Рақами охирин дуруст аст! Хато дар рақамҳои дигар, онҳоро санҷ.", "Соңғы цифр дұрыс! Қате басқа цифрларда, соларды тексер.", "الرقم الأخير صحيح! الخطأ في الأرقام الأخرى، تحقق منها.", "Le dernier chiffre est juste ! L’erreur est dans les autres chiffres, vérifie-les.", "¡La última cifra está bien! El error está en las otras, revísalas.", "O último algarismo está certo! O erro está nos outros, confira."]
};
/* названия знаков */
var O = {
 "+":["плюс, числа складываем", "plyus, sonlarni qo‘shamiz", "plus, so we add", "ҷамъ, ададҳоро ҷамъ мекунем", "қосу, сандарды қосамыз", "زائد، أي نجمع", "plus, on additionne", "un más: sumamos", "mais, então somamos"],
 "-":["минус, числа вычитаем", "minus, sonlarni ayiramiz", "minus, so we subtract", "тарҳ, ададҳоро тарҳ мекунем", "азайту, сандарды азайтамыз", "ناقص، أي نطرح", "moins, on soustrait", "un menos: restamos", "menos, então subtraímos"],
 "*":["умножение", "ko‘paytirish", "multiplication", "зарб", "көбейту", "ضرب", "une multiplication", "una multiplicación", "multiplicação"],
 "/":["деление", "bo‘lish", "division", "тақсим", "бөлу", "قسمة", "une division", "una división", "divisão"]
};
/* родителям: что повторяется и что с этим делать */
var P = {
 h:["Какие ошибки повторяются", "Qaysi xatolar takrorlanadi", "Mistakes that repeat", "Кадом хатоҳо такрор мешаванд", "Қандай қателер қайталанады", "الأخطاء المتكررة", "Les erreurs qui reviennent", "Errores que se repiten", "Erros que se repetem"],
 carry:["Забывает перенести десяток", "O‘nlikni ko‘chirishni unutadi", "Forgets to carry the ten", "Гузаронидани даҳиро фаромӯш мекунад", "Ондықты көшіруді ұмытады", "ينسى نقل العشرة", "Oublie la retenue", "Olvida llevarse la decena", "Esquece de levar a dezena"],
 borrow:["Не занимает десяток при вычитании", "Ayirishda o‘nlik olmaydi", "Does not borrow a ten when subtracting", "Дар тарҳ даҳӣ намегирад", "Азайтуда ондық алмайды", "لا يستلف عشرة عند الطرح", "N’emprunte pas la dizaine dans la soustraction", "No pide la decena al restar", "Não pega a dezena emprestada ao subtrair"],
 sign:["Путает знаки действий", "Amal belgilarini adashtiradi", "Mixes up the signs", "Аломатҳоро иштибоҳ мекунад", "Амал таңбаларын шатастырады", "يخلط بين علامات العمليات", "Confond les signes", "Confunde los signos", "Confunde os sinais"],
 order:["Путает порядок действий", "Amallar tartibini adashtiradi", "Mixes up the order of operations", "Тартиби амалҳоро иштибоҳ мекунад", "Амалдар ретін шатастырады", "يخلط بين ترتيب العمليات", "Confond l’ordre des opérations", "Confunde el orden de las operaciones", "Confunde a ordem das operações"],
 table:["Таблица умножения ещё не твёрдая", "Ko‘paytirish jadvali hali mustahkam emas", "Times tables need more practice", "Ҷадвали зарб ҳанӯз устувор нест", "Көбейту кестесі әлі бекімеген", "جدول الضرب يحتاج إلى تدريب", "Les tables de multiplication sont à revoir", "Las tablas de multiplicar aún no están firmes", "A tabuada ainda precisa de treino"],
 zero:["Теряет или добавляет нули", "Nollarni tushirib qoldiradi yoki ortiqcha qo‘shadi", "Loses or adds zeros", "Сифрҳоро гум ё зиёд мекунад", "Нөлдерді жоғалтады не артық қосады", "ينقص أصفارًا أو يزيدها", "Oublie ou ajoute des zéros", "Pierde o añade ceros", "Perde ou acrescenta zeros"],
 rush:["Спешит: ошибка на один, пропущено число или цифры не на местах", "Shoshadi: bittaga adashadi, son tushib qoladi yoki raqamlar almashadi", "Rushes: off by one, a missed number or swapped digits", "Шитоб мекунад: як адад фарқ, адади гумшуда ё рақамҳои ивазшуда", "Асығады: бірге қателеседі, сан түсіп қалады не цифрлар ауысады", "يتسرع: فرق واحد، أو عدد منسي، أو أرقام متبادلة", "Va trop vite : écart d’un, nombre oublié ou chiffres inversés", "Va con prisa: falla por uno, olvida un número o cambia cifras de sitio", "Faz com pressa: erra por um, esquece um número ou troca algarismos"]
};
var GRP = {carry:"carry", borrow:"borrow", sign:"sign", order:"order", table:"table", zero:"zero", one:"rush", swap:"rush", miss:"rush"};
function lang(l){ return Math.max(0, LL.indexOf(l)); }

/* ---------- пример: числа, знаки, скобки. Дроби и буквы не разбираем ---------- */
function read(q){
  q = String(q).replace(/[=?\s]+$/, "").replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, "$1").replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/[:÷]/g, "/").replace(/\s+/g, " ");
  if (!/^[\d+\-*\/() ]+$/.test(q) || /\d\/\d/.test(q)) return null;
  var t = q.match(/\d+|[+\-*\/()]/g) || [], n = 0; for (var i = 0; i < t.length; i++){ var num = /\d/.test(t[i]); if (num && i && /[\d)]/.test(t[i - 1])) return null; if (t[i] === "-" && (!i || /[+\-*\/(]/.test(t[i - 1]))) return null; if (num) n++; }
  return n > 1 && n < 7 ? t : null;
}
function op(a, o, b){ return o === "+" ? a + b : o === "-" ? a - b : o === "*" ? a * b : a / b; }
function show(a, o, b){ return a + " " + ({"+":"+", "-":"−", "*":"×", "/":":"})[o] + " " + b; }
/* считаем по правилам и запоминаем первое действие; flat: слева направо, без скобок и старшинства */
function calc(t, flat){
  var i = 0, first = null;
  if (flat){ var L = t.filter(function(x){ return !/[()]/.test(x); }), r = +L[0]; for (var k = 1; k < L.length; k += 2) r = op(r, L[k], +L[k + 1]); return {v:r}; }
  function atom(){ if (t[i] === "("){ i++; var r = sum(); i++; return r; } return +t[i++]; }
  function step(a, o, b, deep){ if (!first) first = show(a, o, b); return op(a, o, b); }
  function mul(){ var a = atom(); while (t[i] === "*" || t[i] === "/"){ var o = t[i++]; a = step(a, o, atom()); } return a; }
  function sum(){ var a = mul(); while (t[i] === "+" || t[i] === "-"){ var o = t[i++]; a = step(a, o, mul()); } return a; }
  var v = sum(); return {v:v, first:first};
}
function dig(n){ return String(n).split("").reverse().map(Number); }
function sorted(n){ return String(n).split("").sort().join(""); }

/* v: ответ ребёнка, a: верный. Возвращает {k: код, p: подстановки} или null */
function find(q, v, a){
  var t = read(q); if (!t || !isFinite(v) || v < 0 || v % 1 || a % 1 || a < 0 || v === a) return null;
  var c = calc(t); if (c.v !== a) return null;
  var nums = t.filter(function(x){ return /\d/.test(x); }).map(Number), ops = t.filter(function(x){ return /[+\-*\/]/.test(x); }), one = ops.length === 1, all = function(o){ return ops.every(function(x){ return x === o; }); }, x = nums[0], y = nums[1], i, A, B;
  if (one && ops[0] !== "/"){
    var alt = ops[0] === "+" ? [x - y, y - x] : ops[0] === "-" ? [x + y] : [x + y]; if (alt.indexOf(v) >= 0) return {k:"sign", o:ops[0]};
  }
  if (!one && calc(t, true).v === v) return {k:"order", p:{e:c.first}};
  if (all("+")){
    var cols = nums.map(dig), m = Math.max.apply(null, cols.map(function(d){ return d.length; })), res = 0, spot = null, over = 0, lost = false;
    for (i = 0; i < m; i++){ var s = 0; cols.forEach(function(d){ s += d[i] || 0; }); if (s > 9 && i < m){ if (!spot && nums.length === 2) spot = {x:cols[0][i], y:cols[1][i], s:s}; if (v === a - Math.pow(10, i + 1) * Math.floor(s / 10)) lost = true; } res += s % 10 * Math.pow(10, i); }
    if (nums.length === 2 && x > 9 | y > 9 && spot && (v === res || lost)) return {k:"carry", p:{e:show(spot.x, "+", spot.y), s:spot.s, n:spot.s - 10}};
    if (nums.length > 2) for (i = 0; i < nums.length; i++) if (v === a - nums[i]) return {k:"miss", p:{x:nums[i]}};
  }
  if (one && ops[0] === "-" && x > 9){
    A = dig(x); B = dig(y); var w = 0, sp = null, hit = false, br = 0; for (i = 0; i < A.length; i++){ var b = B[i] || 0, d = A[i] - br; w += Math.abs(A[i] - b) * Math.pow(10, i); if (d < b){ if (!sp && A[i] < b) sp = {x:A[i], y:b}; if (v === a + Math.pow(10, i + 1)) hit = true; br = 1; } else br = 0; }
    if (sp && (v === w || hit)) return {k:"borrow", p:{x:sp.x, y:sp.y, e:show(sp.x + 10, "-", sp.y)}};
  }
  if (v && a && (v === a * 10 || v * 10 === a || v === a * 100 || v * 100 === a) && (a > 9 || v > 9)) return {k:"zero"};
  if (one && ops[0] === "*" && x > 1 && y > 1 && x < 11 && y < 11) return {k:v === a + x || v === a - x || v === a + y || v === a - y || x < 10 && y < 10 ? "table" : "tablex", p:y > 2 ? {e:show(x, "*", y - 1), s:x * (y - 1), x:x} : {e:show(y, "*", x - 1), s:y * (x - 1), x:y}};
  if (a > 9 && String(v).length === String(a).length && sorted(v) === sorted(a)) return {k:"swap"};
  if (Math.abs(v - a) === 1 && !/[*\/]/.test(ops.join(""))) return {k:"one"};
  if (one && ops[0] === "/") return {k:"checkd", p:{e:show(v, "*", y), s:v * y, x:x}};
  if (one && ops[0] === "-") return {k:"checkm", p:{e:show(v, "+", y), s:v + y, x:x}};
  if (all("+") && a > 9){ if (v % 10 === a % 10) return {k:"tens"}; return {k:"units", p:{e:nums.map(function(n){ return n % 10; }).join(" + ")}}; }
  if (one && ops[0] === "*" && x > 9 | y > 9){ if (v % 10 === a % 10) return {k:"tens"}; return {k:"units", p:{e:show(x % 10, "*", y % 10)}}; }
  if (!one && !(all("+") || all("-"))) return {k:"first", p:{e:c.first}};
  return null;
}
/* где в примере можно ошибиться так же: есть перенос, заём, порядок действий, таблица */
function risk(q){
  var t = read(q); if (!t) return ""; var n = t.filter(function(x){ return /\d/.test(x); }).map(Number), o = t.filter(function(x){ return /[+\-*\/]/.test(x); }), c = calc(t);
  if (o.length > 1 && calc(t, true).v !== c.v) return "order"; if (o.length > 1) return "";
  if (o[0] === "+") return dig(n[0]).some(function(d, i){ return d + (dig(n[1])[i] || 0) > 9; }) && Math.max(n[0], n[1]) > 9 ? "carry" : "";
  if (o[0] === "-") return n[0] > 9 && dig(n[0]).some(function(d, i){ return d < (dig(n[1])[i] || 0); }) ? "borrow" : "";
  return o[0] === "*" && n[0] < 11 && n[1] < 11 && n[0] > 2 && n[1] > 2 ? "table" : "";
}
function say(r, l){
  if (!r) return ""; var i = lang(l), s = (T[r.k] || (r.k === "first" ? T.order : T.table))[i], ar = l === "ar"; if (r.o) s = s.replace("{o}", O[r.o][i]);
  s = ar ? s.replace("{e} = {s}", "\u2066{e} = {s}\u2069").replace(/(^|[^\u2066])\{e\}/, "$1\u2066{e}\u2069") : s;
  for (var k in r.p) s = s.replace("{" + k + "}", String(r.p[k]).replace(/ /g, "\u00a0")); /* пример не рвётся между строками */
  return l === "en" ? s.replace(/\u00a0:\u00a0/g, "\u00a0÷\u00a0") : s;
}
/* родителям: повторяющиеся ошибки за 30 дней, не больше трёх */
function top(L){
  var n = {}, q = {}; L.forEach(function(e){ var g = GRP[e.w]; if (g && Date.now() - e.t < 2592e6){ n[g] = (n[g] || 0) + 1; q[g] = e; } });
  return Object.keys(n).filter(function(k){ return n[k] > 1; }).sort(function(a, b){ return n[b] - n[a]; }).slice(0, 3).map(function(k){ return {k:k, n:n[k], e:q[k]}; });
}
window.Why = {find:find, risk:risk, say:say, top:top, grp:GRP, name:function(k, l){ return P[k][lang(l)]; }};
})();
