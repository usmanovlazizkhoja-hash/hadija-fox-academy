/* Hadija & Fox Academy — последняя правка текста задачи: согласование слов с числом.
   Задача собирается из чисел и готовых фраз, поэтому «было 21 булочка» и «a 8 by 11 cm» чинятся здесь, в одном месте.
   Работает только для ru, uz, en. Остальные языки идут через словарь по русскому тексту до правки. */
(function(){
"use strict";
var N1 = "(?<![\\d,\\/])((?:\\d*[02-9])?1)", W = "([а-яё]+)", RE = {};
function re(s){ return RE[s] || (RE[s] = new RegExp(s.replace(/N1/g, N1).replace(/WW/g, W), "g")); }
function nom(w){ return w.replace(/у$/, "а").replace(/ю$/, "я"); }
function acc(w){ return w.replace(/а$/, "у").replace(/я$/, "ю"); }
function gen(w){ return /[ая]$/.test(w); }
/* прошедшее время: был, была, было */
function past(v, w){ var b = v.slice(0, -1); return gen(w) ? b + "а" : /[ое]$/.test(w) ? v : b; }
var ONE = {идут:"идёт", едут:"едет", стоят:"стоит", переправляются:"переправляется", висят:"висит"}, MV = Object.keys(ONE).join("|");
function times(n){ var a = n % 10, b = n % 100; return a > 1 && a < 5 && (b < 10 || b > 20) ? "раза" : "раз"; }
/* именительный и винительный после числа: 1 узел, 2 узла, 5 узлов; после «из», «у», «среди» и других падеж родительный, его не трогаем */
var NF = [["узел", "узла", "узлов"], ["точка", "точки", "точек", "точку"], ["отрезок", "отрезка", "отрезков"], ["вариант", "варианта", "вариантов"], ["число", "числа", "чисел"], ["взвешивание", "взвешивания", "взвешиваний"], ["ребро", "ребра", "рёбер"], ["клетка", "клетки", "клеток", "клетку"], ["белка", "белки", "белок", "белку"]], NW = {};
NF.forEach(function(f){ f.forEach(function(w){ NW[w] = f; }); });
var NC = new RegExp("(поровну на|[Дд]аны|провели|за|на границе|[Вв]нутри него|цифры|делятся|У (?:пирамиды|призмы)|\\d на) (\\d+) (" + Object.keys(NW).join("|") + ")(?![а-яё])", "g");
/* слово и его определение вместе: 21 разный остаток, 3 разных остатка */
var AG = {"разных остатков":["разный остаток", "разных остатка"], "разных книг":["разная книга", "разные книги"], "равных частей":["равную часть", "равные части"], "синих мячей":["синий мяч", "синих мяча"], "зелёных шаров":["зелёный шар", "зелёных шара"]};
function count(s){ return s.replace(NC, function(_, c, n, w){ var f = NW[w], a = n % 10, b = n % 100, t = b > 10 && b < 15 ? 2 : a === 1 ? 0 : a > 1 && a < 5 ? 1 : 2;
  return (t === 0 && c === "делятся" ? "делится" : c) + " " + n + " " + (t === 0 && f[3] && / на$|провели|за/.test(c) ? f[3] : f[t]); }); }
function ru(s){
  s = s.replace(/Среди (буки|зумы|лаки|тики|руны|мопы) нет/, function(_, w){ return "Среди " + w.slice(0, -1) + "ов нет"; }).replace(/быть сразу и ([а-я]+), и ([а-я]+)\?/, function(_, a, b){ return "быть сразу и " + a.slice(0, -1) + "ом, и " + b.slice(0, -1) + "ом?"; });
  if (!/\d/.test(s)) return s;
  if (/кружков|пальцев|таких частей/.test(s)) s = window.ruForms(s).replace(/(?<!\d)([234]) таких частей/g, "$1 такие части");
  s = count(s.replace("квадрата с равными сторонами", "квадрата"));
  return s.replace(/(\d+) раза?(?![а-яё])/g, function(_, n){ return n + " " + times(+n); })
   .replace(re("(было|ехало|сидело|стояло|росло) N1 WW"), function(_, v, n, w){ w = nom(w); return past(v, w) + " " + n + " " + w; })
   .replace(re("(собрали?|собрала|[Ии]спекли|[Кк]упили|[Пп]родали|[Пп]осадили|[Пп]рочитали) N1 WW"), function(_, v, n, w){ return v + " " + n + " " + acc(w); })
   .replace(re("N1 WW (поставили|раздали|разделили|разложили)"), function(_, n, w, v){ return n + " " + acc(w) + " " + v; })
   .replace(re("(В книге|по цене) N1 (страницу|монету)"), function(_, a, n, w){ return a + " " + n + " " + nom(w); })
   .replace(re("((?:^|[.!?] )(?:Вместе у|У) [А-ЯЁа-яё ]+?) N1 монету"), "$1 $2 монета")
   .replace(re("(" + MV + ") N1 (турист|ребёнок|человек|столб|столбик|дерево|флажок)(?![а-яё])"), function(_, v, n, w){ return ONE[v] + " " + n + " " + w; })
   .replace(re("N1 (турист|ребёнок|столб|столбик|дерево) (" + MV + ")"), function(_, n, w, v){ return n + " " + w + " " + ONE[v]; })
   .replace(re("(с \\d+ до|выйдет из) N1 (монету|яблоко)"), function(_, a, n, w){ return a + " " + n + " " + (w === "монету" ? "монеты" : "яблока"); })
   .replace(/(с \d+ до|выйдет из) (\d*[234]) (монеты|яблока)/g, function(_, a, n, w){ return a + " " + n + " " + (w === "монеты" ? "монет" : "яблок"); })
   .replace(/([Кк]аждому из \d+) ребёнка/g, "$1 детей")
   .replace("каждая цифра от 1 до 1 встречается", "цифра 1 встречается")
   .replace(/(\d+) (разных остатков|разных книг|равных частей|синих мячей|зелёных шаров)(?![а-яё])/g, function(all, n, w){ var a = n % 10, b = n % 100, f = AG[w]; return b > 10 && b < 15 || !a || a > 4 ? all : n + " " + f[a === 1 ? 0 : 1]; })
   .replace(re("(Среди) N1 монет"), "$1 $2 монеты").replace(re("N1 способами"), "$1 способом");
}
var MANY = "hens|tens|ones|hundreds|thousands|years|weeks|days|hours|minutes|fingers|dots|rows|squares|triangles|coins|sweets|apples|times|pieces|boxes".split("|").join("|");
function en(s){
  return s.replace("A square with equal sides", "A square").replace(/\b([Aa]) (?=(?:8\d*|11|18)(?!\d)|octagon)/g, "$1n ")
   .replace(new RegExp("(?<![\\d.,/])(?<![−·:×+=] ?)1 (" + MANY + ")\\b", "g"), function(_, w){ return "1 " + (w === "boxes" ? "box" : w.slice(0, -1)); })
   .replace(/(?<![\d.,])1 people\b/g, "1 person").replace(/exactly 1 of us are knights/g, "exactly 1 of us is a knight").replace(/, 1 are left/g, ", 1 is left").replace(/There are 1 (?=[a-z])/g, "There is 1 ");
}
function uz(s){ return s.replace("Tomonlari teng kvadratning", "Kvadratning").replace(/^[a-z][a-z‘’]{4,}/, function(w){ return w.charAt(0).toUpperCase() + w.slice(1); }); }
var F = {ru:ru, en:en, uz:uz};
function polish(t){
  var f = F[window.LANG]; if (!f || !t) return t;
  ["q", "h", "s"].forEach(function(k){ if (typeof t[k] === "string" && t[k].indexOf("<svg") < 0) t[k] = f(t[k]); });
  return t;
}
window.polish = polish;
["MATH", "SEN", "ALG", "GEO", "LOGIC", "MENT", "OLY", "OLA", "OLG"].forEach(function(S){ (window[S] || []).forEach(function(I){ (I.L || []).forEach(function(l){
  var g = l.g, old = g && window[g]; if (typeof old !== "function" || old.pol) return;
  window[g] = function(){ return polish(old.apply(this, arguments)); }; window[g].pol = 1; }); }); });
})();
