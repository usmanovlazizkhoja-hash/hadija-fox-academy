/* Hadija & Fox Academy — таджикский и казахский.
   Уроки составляются по-русски, а готовые фразы здесь заменяются по словарю (tj.js, kz.js).
   Ключ словаря: русское предложение, где числа и формулы заменены на #, имена на @.
   В переводе #1, #2 … и @1, @2 … ставят их на нужное место. Чего нет в словаре, остаётся по-русски. */
(function(){
"use strict";
var D = {tg:{}, kk:{}}, miss = {}, S = null;
/* имя: [таджикский, казахский, русские формы] */
var NM = {}, NML = [];
[["Мадина","Мадина","Мадины Мадине Мадину Мадиной"],["Зарина","Зарина","Зарины Зарине Зарину Зариной"],["Малика","Малика","Малики Малике Малику Маликой"],["Севара","Севара","Севары Севаре Севару"],["Дильноза","Дилноза","Дильнозы Дильнозе Дильнозу"],["Лола","Лола","Лолы Лоле Лолу Лолой"],["Тимур","Темір","Тимура Тимуру Тимуром"],["Алишер","Әлішер","Алишера Алишеру"],["Рустам","Рүстем","Рустама Рустаму"],["Жасур","Жасұр","Жасура Жасуру"],["Бобур","Бабыр","Бобура Бобуру"],["Сардор","Сардор","Сардора Сардору Сардором"],["Али","Әли",""],["Нигора","Нигора","Нигоры Нигоре"],["Нина","Нина","Нины Нине"],["Фокс","Фокс","Фокса Фоксу Фоксом"],["Зоя","Зоя","Зои Зое Зою"],["Сара","Сара","Сары Саре Сару"],["Хадижа","Хадиша","Хадижи Хадиже"],["Аня","Аня","Ани Ане Аню"],["Боря","Боря","Бори Боре Борю"],["Вера","Вера","Веры Вере Веру"],["Гриша","Гриша","Гриши Грише"]].forEach(function(r){ [r[0]].concat(r[2] ? r[2].split(" ") : []).forEach(function(w){ NM[w] = {tg:r[0] === "Дильноза" ? "Дилноза" : r[0] === "Жасур" ? "Ҷасур" : r[0] === "Хадижа" ? "Хадиҷа" : r[0], kk:r[1]}; NML.push(w); }); });
var NRE = new RegExp("(^|[^А-Яа-яЁё])(" + NML.sort(function(a, b){ return b.length - a.length; }).join("|") + ")(?![а-яё])", "g");
/* формула или число: буквы латиницы, цифры, знаки */
var A0 = "0-9A-Za-zα-ωΑ-ΩπΔ√∛∠⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ₀-₉ₙ°′%∞∪∩∈△□∫", MRE = new RegExp("\\{\\w+\\}|[−(|]*[" + A0 + "](?:[" + A0 + "()|{}\\[\\]]|[ ]*[+−·×÷:=<>≤≥≠≈/^±–][ ]*(?=[−(|]*[" + A0 + "…?])|[+](?![ ]?[0-9A-Za-z(])|[.,](?=[0-9])|[ ](?=[0-9]{3}(?![0-9]))|[ ](?=[A-Za-z√(|]))*", "g");
function key(s, ms, ns){
  return s.replace(/[\u00a0\u202f]/g, " ").replace(NRE, function(_, p, n){ if (ns) ns.push(n); return p + "@"; }).replace(MRE, function(m){ var a = "", b = "", o = m.split("(").length, c = m.split(")").length; if (c > o && /\)$/.test(m)){ m = m.slice(0, -1); b = ")"; } else if (o > c && m[0] === "("){ m = m.slice(1); a = "("; } if (ms) ms.push(m); return a + "#" + b; }).replace(/\s+/g, " ");
}
/* слова-предметы: форма слова -> [таджикский, казахский]; в ключе ~, в переводе ~1, ~2 … */
var WD = {};
function noun(text){ text.trim().split("\n").forEach(function(l){ var p = l.split("|"); p[0].split(" ").forEach(function(w){ WD[w.replace(/_/g, " ")] = {tg:p[1], kk:p[2]}; }); }); WRE = new RegExp("(^|[^А-Яа-яЁё])(" + Object.keys(WD).sort(function(a, b){ return b.length - a.length; }).join("|") + ")(?![А-Яа-яЁё])", "gi"); }
var WRE = null;
function key2(k, ws, L){ if (!WRE) return k; return k.replace(WRE, function(_, p, w){ var v = WD[w.toLowerCase()][L]; ws.push(/^[А-ЯЁ]/.test(w) ? v.charAt(0).toUpperCase() + v.slice(1) : v); return p + "~"; }); }
function fill(t, ms, ns, L){
  var i = 0, j = 0;
  return t.replace(/#(\d*)/g, function(_, n){ return ms[n ? n - 1 : i++]; }).replace(/@(\d*)(?:-(?=[а-яё]))?/g, function(_, n){ var w = ns[n ? n - 1 : j++]; return NM[w] ? NM[w][L] : w; });
}
function parts(s){ return s.split(/((?:[.!?…]|»)["»)]?\s+(?=[«"(]?[А-ЯЁA-Z\d]))/); }
function one(s, L){
  if (!/[А-Яа-яЁё]/.test(s)) return s;
  var a = /^\s*/.exec(s)[0], b = /\s*$/.exec(s)[0], c = s.trim(), ms = [], ns = [], k = key(c, ms, ns), t = D[L][k];
  if (t === undefined){ for (var i = 0; i < R.length; i++){ var m = R[i][0].exec(c); if (m){ t = R[i][1](m, L); if (t) return a + t + b; } } }
  if (t === undefined && /[.!?:,]$/.test(k)){ var z = k.slice(-1); if ((t = D[L][k.slice(0, -1)]) !== undefined) t += z; }
  if (t === undefined){ var ws = [], k2 = key2(k, ws, L); if (ws.length){ t = D[L][k2]; if (t === undefined && /[.!?:,]$/.test(k2) && (t = D[L][k2.slice(0, -1)]) !== undefined) t += k2.slice(-1); if (t === undefined && ws.length > 1 && /^[~, .]+$/.test(k2) || ws.length === 1 && k2 === "~") t = k2; if (t !== undefined){ var wi = 0; t = t.replace(/~(\d*)(-(?=[а-яё]))?/g, function(_, n){ return ws[n ? n - 1 : wi++]; }); } else k = k2; } }
  if (t === undefined && /, /.test(c)){ var q = c.split(", "), lg = I.log; I.log = false; q = q.map(function(x){ return /[А-Яа-яЁё]/.test(x) ? one(x, L) : x; }); I.log = lg; if (q.indexOf(null) < 0) return a + q.join(", ") + b; }
  if (t === undefined && /^[«"(].*[»")]$/.test(k) && (t = D[L][k.slice(1, -1)]) !== undefined) t = k[0] + t + k.slice(-1);
  if (t === undefined){ if (I.log) miss[k] = c; return null; }
  t = fill(t, ms, ns, L); if (/^[А-ЯЁ]/.test(c)) t = t.charAt(0).toUpperCase() + t.slice(1);
  return a + t + b;
}
var R = [];
/* целая строка: сначала вся сразу, потом по предложениям */
function say(s, L){
  if (!/[А-Яа-яЁё]/.test(s)) return s;
  var lg = I.log; I.log = false; var t = one(s, L); I.log = lg; if (t !== null) return t;
  var p = parts(s); if (p.length > 1){ var o = "", q = ""; for (var i = 0; i < p.length; i += 2){ q = p[i] + (p[i + 1] ? /^\S*/.exec(p[i + 1])[0] : ""); t = one(q, L); o += (t === null ? q : t) + (p[i + 1] ? /\s*$/.exec(p[i + 1])[0] : ""); } return o; }
  if (I.log) one(s, L); return s;
}
function lang(){ var l = S && S.lang; return l === "tg" || l === "kk" ? l : ""; }
/* строки и списки из таблиц интерфейса */
function deep(v){ var L = lang(); if (!L) return v; if (typeof v === "string") return say(v, L); if (Array.isArray(v)) return v.map(deep); return v; }
/* ---------- экран ---------- */
var AT = ["aria-label", "data-read", "placeholder", "alt"];
function skip(n){ var e = n.nodeType === 1 ? n : n.parentElement; return !e || e.closest("[data-nt],script,style,textarea") || document.body.dataset.nt && e.closest(".mq,.mcs,.mhint,.solb,.wcard"); }
function node(n, L){
  if (n.nodeType === 3){ var s = n.data; if (/[А-Яа-яЁё]/.test(s) && !skip(n)){ var t = say(s, L); if (t !== s) n.data = t; } return; }
  if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE") return;
  AT.forEach(function(a){ if (n.hasAttribute(a)){ var s = n.getAttribute(a); if (/[А-Яа-яЁё]/.test(s) && !skip(n)){ var t = say(s, L); if (t !== s) n.setAttribute(a, t); } } });
  for (var c = n.firstChild; c; c = c.nextSibling) node(c, L);
}
function start(st){
  S = st; if (!window.MutationObserver) return;
  new MutationObserver(function(list){ var L = lang(); if (!L) return; list.forEach(function(m){ if (m.type === "characterData") node(m.target, L); else m.addedNodes.forEach(function(n){ if (n.isConnected) node(n, L); }); }); }).observe(document.body, {childList:true, subtree:true, characterData:true});
}
/* словарь: строки «русский|таджикский|казахский» */
function add(text){ text.split("\n").forEach(function(l){ var p = l.split("|"); if (p.length < 3) return; var k = p[0].trim(); if (p[1]) D.tg[k] = p[1].trim(); if (p[2]) D.kk[k] = p[2].trim(); }); }
var I = window.I18 = {start:start, say:say, deep:deep, lang:lang, key:key, add:add, noun:noun, D:D, miss:miss, rules:R, log:false, parts:parts};
})();
