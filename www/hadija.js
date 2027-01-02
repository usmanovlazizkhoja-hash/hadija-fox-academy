/* Hadija: общий модуль для всех предметов — язык, имя, бесплатная часть, родительская защита */
(function(){
var S = {lang:"ru", name:"", full:false, grade:1, started:false};
try { var v = JSON.parse(localStorage.getItem("hadija") || "null"); if (v) for (var k in S) if (v[k] != null) S[k] = v[k]; } catch(e){}
function save(){ try { localStorage.setItem("hadija", JSON.stringify(S)); } catch(e){} }
var TX = {
 ru:{home:"Домой", lockT:"Это часть полной версии", lockP:"Все обычные уроки бесплатны. Чтобы открыть олимпиады и IELTS, позови взрослого.", ask:"Позвать взрослого", close:"Закрыть",
     gateT:"Только для взрослых", gateP:"Чтобы продолжить, напишите ответ цифрами:", wrong:"Неверно, попробуйте ещё раз",
     fullT:"Hadija &amp; Fox Academy — полная версия", fullP:"Все олимпиады, весь IELTS с пробными экзаменами и подсказки без ограничений. Обычные уроки бесплатны всегда.", m:"$2.99 в месяц", y:"$14.99 в год", best:"выгодно",
     soon:"Оплата заработает, когда приложение появится в App Store и Google Play.", restore:"Восстановить покупки", month:"месяц", year:"год", auto:"Подписка продлевается сама. Отключить её можно в любой момент в настройках магазина.", none:"На этом аккаунте покупок не нашлось.", noshop:"Магазин сейчас недоступен. Попробуйте позже.", pend:"Покупка ждёт подтверждения.", test:"Тест: открыть всё", testOff:"Тест: вернуть бесплатную версию", ok:"Готово! Всё открыто."},
 uz:{home:"Bosh sahifa", lockT:"Bu to‘liq versiyaning qismi", lockP:"Barcha oddiy darslar bepul. Olimpiada va IELTS bo‘limlarini ochish uchun kattalarni chaqir.", ask:"Kattalarni chaqirish", close:"Yopish",
     gateT:"Faqat kattalar uchun", gateP:"Davom etish uchun javobni raqamlarda yozing:", wrong:"Noto‘g‘ri, yana urinib ko‘ring",
     fullT:"Hadija &amp; Fox Academy — to‘liq versiya", fullP:"Barcha olimpiadalar, sinov imtihonlari bilan to‘liq IELTS va cheklanmagan yordamlar. Oddiy darslar doim bepul.", m:"oyiga $2.99", y:"yiliga $14.99", best:"foydali",
     soon:"To‘lov ilova App Store va Google Play’da chiqqanda ishlaydi.", restore:"Xaridlarni tiklash", month:"oy", year:"yil", auto:"Obuna o‘zi uzayadi. Uni istalgan vaqtda do‘kon sozlamalarida o‘chirish mumkin.", none:"Bu akkauntda xaridlar topilmadi.", noshop:"Do‘kon hozir ishlamayapti. Keyinroq urinib ko‘ring.", pend:"Xarid tasdiqlanishini kutmoqda.", test:"Test: hammasini ochish", testOff:"Test: bepul versiyaga qaytish", ok:"Tayyor! Hammasi ochildi."},
 en:{home:"Home", lockT:"This is part of the full version", lockP:"All regular lessons are free. Ask a grown-up to open the olympiads and IELTS.", ask:"Ask a grown-up", close:"Close",
     gateT:"Grown-ups only", gateP:"To continue, type the answer in digits:", wrong:"Not right, try again",
     fullT:"Hadija &amp; Fox Academy — full version", fullP:"All olympiads, all of IELTS with mock exams, and unlimited hints. Regular lessons are always free.", m:"$2.99 a month", y:"$14.99 a year", best:"best value",
     soon:"Payment will work once the app is in the App Store and Google Play.", restore:"Restore purchases", month:"month", year:"year", auto:"The subscription renews by itself. You can turn it off at any time in the store settings.", none:"No purchases were found on this account.", noshop:"The store is not available right now. Please try later.", pend:"The purchase is waiting for approval.", test:"Test: unlock all", testOff:"Test: back to free version", ok:"Done! Everything is open."}
};
var NUMW = {ru:["","один","два","три","четыре","пять","шесть","семь","восемь","девять"], uz:["","bir","ikki","uch","to‘rt","besh","olti","yetti","sakkiz","to‘qqiz"], tg:["","як","ду","се","чор","панҷ","шаш","ҳафт","ҳашт","нуҳ"], kk:["","бір","екі","үш","төрт","бес","алты","жеті","сегіз","тоғыз"], ar:["","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة"], fr:["","un","deux","trois","quatre","cinq","six","sept","huit","neuf"], es:["","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"], pt:["","um","dois","três","quatro","cinco","seis","sete","oito","nove"], en:["","one","two","three","four","five","six","seven","eight","nine"]};
var OP = {ru:"умножить на", uz:"ko‘paytirilsin", en:"times", tg:"зарб ба", kk:"көбейту", ar:"ضرب", fr:"fois", es:"por", pt:"vezes"};
function t(k){ return I18.tb(TX, k); }
var css = document.createElement("style");
css.textContent = '.hj-home{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;border:0;border-radius:999px;padding:9px 14px;font:700 14px system-ui;color:#fff;background:#7b4fd6;box-shadow:0 4px 14px rgba(70,30,140,.3)}' +
 '.hj-ov{position:fixed;inset:0;z-index:100;background:rgba(30,20,60,.55);display:flex;align-items:center;justify-content:center;padding:18px}' +
 '.hj-box{background:#fff;border-radius:24px;max-width:380px;width:100%;padding:22px;font:16px/1.4 system-ui;color:#2b2350;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25)}' +
 '.hj-box h3{margin:6px 0 8px;font-size:21px}.hj-box p{margin:0 0 14px;color:#5d567a}.hj-big{font-size:46px}' +
 '.hj-b{display:block;width:100%;border:0;border-radius:14px;padding:13px;margin:8px 0;font:700 16px system-ui;cursor:pointer}' +
 '.hj-p{background:#7b4fd6;color:#fff}.hj-s{background:#efe9fb;color:#5b3bb0}.hj-g{background:transparent;color:#8a84a3;font-weight:600}' +
 '.hj-plan{width:100%;font:inherit;color:inherit;background:none;display:flex;justify-content:space-between;align-items:center;border:2px solid #e3dbf7;border-radius:14px;padding:12px 14px;margin:8px 0;font-weight:700}.hj-plan em{font-style:normal;font-size:12px;background:#ffcf3f;color:#5a3d00;border-radius:999px;padding:2px 8px}' +
 '.hj-in{width:100%;box-sizing:border-box;font:700 22px system-ui;text-align:center;padding:10px;border:2px solid #d9d0f2;border-radius:14px;margin-bottom:6px}' +
 '.hj-err{color:#d33;font-size:14px;min-height:20px}.hj-note{font-size:13px;color:#8a84a3}' +
 '.hj-pic{height:110px;display:block;margin:0 auto}.hj-wide{max-width:460px;max-height:88vh;overflow:auto;text-align:left}.hj-wide h3{text-align:center}.hj-h{font-weight:800;color:#2b2350;margin:14px 0 6px}.hj-grs{display:flex;gap:8px;align-items:center;justify-content:center;font-weight:700}.hj-gr{width:42px;height:42px;border-radius:12px;border:2px solid #d9d0f2;background:#fff;font:800 17px system-ui;color:#5b3bb0}.hj-gr.on{background:#7b4fd6;color:#fff;border-color:#7b4fd6}.hj-sub{border:2px solid #eee8fb;border-radius:16px;padding:10px 12px;margin:8px 0}.hj-sub summary{list-style:none;display:grid;grid-template-columns:1fr auto;gap:4px 8px;cursor:pointer}.hj-sub summary span{font-size:13px;color:#6d6690}.hj-bar{grid-column:1/-1;height:8px;border-radius:99px;background:#eee8fb;overflow:hidden}.hj-bar i{display:block;height:100%;background:linear-gradient(90deg,#33c49a,#7b4fd6)}.hj-row{display:grid;grid-template-columns:26px 1fr auto;gap:8px;align-items:center;padding:6px 0;border-top:1px solid #f2eefb;font-size:14px}.hj-row b{font-weight:600}.hj-dots{display:flex;gap:3px}.hj-dots i{width:10px;height:10px;border-radius:50%;background:#e6e0f5}.hj-dots i.on{background:#33c49a}' +
 '.hj-lock{position:relative;filter:saturate(.35);opacity:.8}.hj-lock::before{content:"🔒";position:absolute;right:-4px;top:-6px;font-size:18px;z-index:3;filter:none}';
document.head.appendChild(css);

/* ---------- голос: английские слова и подсказки на языке ребёнка ---------- */
var TAG = {en:"en-US", ru:"ru-RU", uz:"uz-UZ", tg:"tg-TJ", kk:"kk-KZ", ar:"ar-SA", fr:"fr-FR", es:"es-ES", pt:"pt-BR", de:"de-DE"}, turn = 0, sayOk = {};
function plug(){ return window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.TextToSpeech; }
["uz", "tg", "kk"].forEach(function(l){ try { if (plug()) plug().isLanguageSupported({lang:TAG[l]}).then(function(r){ sayOk[l] = !!(r && r.supported); }).catch(function(){}); } catch(e){} });
var GOOD = /Samantha|Ava|Allison|Google US English|Karen|Daniel|Milena|Google русский|Katya|Yuri/i;
var ODD = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|Kathy|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/i;
/* языки отдельных разделов: у каждого несколько вариантов, берём первый, который есть в телефоне */
["ar", "fr", "es", "pt", "de"].forEach(function(l){
  var T = ({ar:["ar-SA","ar-001","ar-AE","ar-EG"], fr:["fr-FR","fr-CA"], es:["es-ES","es-MX","es-US"], pt:["pt-BR","pt-PT"], de:["de-DE","de-AT","de-CH"]})[l];
  (function next(i){ try { if (plug() && T[i]) plug().isLanguageSupported({lang:T[i]}).then(function(r){ if (r && r.supported){ TAG[l] = T[i]; sayOk[l] = true; } else next(i + 1); }).catch(function(){ next(i + 1); }); } catch(e){} })(0);
});
function study(l){ return /^(en|ar|fr|es|pt|de)$/.test(l); }
function voiceFor(lang){
  var all = []; try { all = speechSynthesis.getVoices().filter(function(v){ return v.lang.replace("_", "-").toLowerCase().indexOf(lang) === 0; }); } catch(e){}
  function rank(v){ return (GOOD.test(v.name) || !/^(en|ru)/.test(lang) && v.lang.replace("_", "-") === TAG[lang] ? 0 : ODD.test(v.name) ? 9 : 3) + (/^en.(US|GB)|^ru|^uz|^kk|^tg/i.test(v.lang) ? 0 : 2) + (v.default ? -.5 : 0); }
  return all.sort(function(a, b){ return rank(a) - rank(b); })[0] || null;
}
/* dev: умеет ли сам телефон; canSay: прозвучит ли эта фраза (без text: есть ли голос вообще) */
function canSay(lang, text){ if (window.Vox && (text ? Vox.has(lang, text) : Vox.own(lang))) return true; return dev(lang); }
function dev(lang){ return plug() ? lang === "ru" || lang === "en" || !!sayOk[lang] : !!voiceFor(lang); }
function onTalk(on){ if (window.Live) Live.talk(on); }
/* say("cat") или say([["ru","Выбери картинку"],["en","cat"],["snd","cow"]]): фразы идут одна за другой.
   Узбекский, таджикский и казахский звучат из записей приложения, английские слова уроков тоже; русский и остальной английский говорит телефон,
   "snd" играет настоящий звук */
var hold = 0, pend = 0;
function say(list, done){
  if (!Array.isArray(list)) list = [["en", list]];
  /* похвалу не перебиваем: следующая фраза ждёт */
  var rest = hold - Date.now(); if (rest > 0){ var w = ++pend; setTimeout(function(){ if (w === pend) say(list, done); }, rest); return; }
  hush(); talk(list, done);
}
/* русские фразы, записанные живым голосом (voice/hadi.js). Запись есть только у них, остальное говорит телефон */
var LIVE = {"привет! меня зовут хадича!":1, "мы живём в академии!":2, "здесь мы играем и дружим!":3, "молодец!":4, "отлично!":5, "правильно!":6, "ура, получилось!":7, "почти получилось!":8, "попробуй ещё раз!":9, "не спеши, подумай!":10, "какой остров выбираем?":11, "у тебя всё получается!":12, "до завтра!":13};
function live(l, s){ var k = l === "ru" && window.VOX && VOX.hadi && LIVE[String(s).toLowerCase().trim()]; return k ? "hd" + k : ""; }
function talk(list, done){
  list = list.map(function(x){ var k = live(x[0], x[1]); return k ? ["snd", k] : x; });
  var my = turn, V = window.Vox, i = 0, waited = false;
  list = list.map(function(x){ if (x[0] === "snd") return x; var s = V ? V.clean(x[1] || "") : String(x[1] || ""); if (x[0] === "en") s = s.replace(/[^\x20-\x7E’']/g, " "); return [x[0], s.replace(/\s+/g, " ").trim(), x[2] || 1.05]; }).filter(function(x){ return x[0] === "snd" || /[A-Za-z\u00C0-\u04FF\u0620-\u064A0-9]/.test(x[1]); });
  function ours(x){ return V && (x[0] === "snd" || V.has(x[0], x[1])); }
  (function next(){
    if (my !== turn){ if (done) done(); return; }
    if (Away.on){ onTalk(false); Away.back(next); return; }
    if (i >= list.length){ onTalk(false); if (done) done(); return; }
    /* записи ещё грузятся: чуть подождём, чтобы голос не менялся посреди игры */
    if (V && V.rec(list[i][0]) && !V.ready(list[i][0]) && !waited){ waited = true; var go = function(){ if (go){ go = null; next(); } }; V.load(list[i][0], go); setTimeout(function(){ if (go) go(); }, 2500); return; }
    /* вышли из приложения посреди фразы: когда вернутся, скажем её ещё раз */
    var x = list[i], n = Away.n, j = i;
    if (ours(x)){ i++; onTalk(x[0] !== "snd" || /^hd/.test(x[1])); (x[0] === "snd" ? V.snd(x[1]) : V.say(x[0], x[1])).then(function(){ if (Away.n !== n) i = j; next(); }); return; }
    var g = []; while (i < list.length && !ours(list[i])) g.push(list[i++]); phone(g, my, function(k){ if (Away.n !== n) i = j + k; next(); });
  })();
}
/* голос телефона; done(k): сколько фраз успели сказать */
var cutPhone = null;
Away.hide(function(){ var f = cutPhone; onTalk(false); if (f) f(); try { var P = plug(); if (P) P.stop().catch(function(){}); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch(e){} });
function phone(list, my, done){
  var k = 0, fin = function(){ if (done){ var f = done; done = null; if (cutPhone === fin) cutPhone = null; f(k); } }, P = plug(); cutPhone = fin;
  if (P){
    onTalk(true);
    list.reduce(function(p, x){ return p.then(function(){ if (my !== turn || !done) return; if (!dev(x[0])){ k++; return; } return P.speak({text:x[1], lang:TAG[x[0]], rate:study(x[0]) ? .85 : .95, pitch:x[2], volume:1}).catch(function(){}).then(function(){ if (done) k++; }); }); }, Promise.resolve()).then(fin);
    return;
  }
  list = list.filter(function(x){ return x[0] === "en" || voiceFor(x[0]); });
  if (!window.speechSynthesis || !list.length){ fin(); return; }
  try {
    list.forEach(function(x, i){
      var v = voiceFor(x[0]), u = new SpeechSynthesisUtterance(x[1]); u.lang = v ? v.lang : TAG[x[0]]; if (v) u.voice = v; u.rate = study(x[0]) ? .85 : .95; u.pitch = x[2];
      u.onstart = function(){ if (my === turn) onTalk(true); }; u.onend = u.onerror = function(){ if (done) k = i + 1; if (i === list.length - 1) fin(); };
      speechSynthesis.speak(u);
    });
  } catch(e){ fin(); }
}
function hush(){ turn++; pend++; hold = 0; onTalk(false); if (window.Vox) Vox.stop(); try { var P = plug(); if (P) P.stop().catch(function(){}); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch(e){} }
/* похвала голосом Хадиджи. pick: фраза из записанных, два раза подряд одна и та же не звучит */
var lastP = "";
function pick(lang, P){ var L = P.filter(function(x){ return live(lang, x) || window.Vox && Vox.has(lang, x); }); if (L.length < 2) L = P.slice(); L = L.filter(function(x){ return x !== lastP; }); return lastP = L[Math.floor(Math.random() * L.length)]; }
function praise(lang, text, big){
  hush();
  var my = turn, d = big ? 500 : 250; if (!text || !live(lang, text) && !canSay(lang, text)) { hold = Date.now() + 900; return; }
  hold = Date.now() + d + 400 + text.length * 75; setTimeout(function(){ if (my === turn) talk([[lang, text, 1.15]]); }, d);
}
/* iPhone разрешает голос только после первого касания */
document.addEventListener("pointerdown", function un(){ document.removeEventListener("pointerdown", un, true); try { if (!plug() && window.speechSynthesis){ speechSynthesis.getVoices(); var u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } } catch(e){} }, true);
function ov(html){ var d = document.createElement("div"); d.className = "hj-ov"; d.innerHTML = '<div class="hj-box">' + html + '</div>'; d.onclick = function(e){ if (e.target === d) d.remove(); }; document.body.appendChild(d); return d; }
/* no: если взрослый не ответил; note: пояснение, зачем нужен взрослый */
function gate(next, no, note){ if (window.Pin && Pin.has()) Pin.ask(next, no, note); else quiz(next, no, note); }
function quiz(next, no, note){
  var a = 2 + Math.floor(Math.random() * 8), b = 2 + Math.floor(Math.random() * 8);
  var d = ov('<div class="hj-big">🔐</div><h3>' + t("gateT") + '</h3>' + (note ? '<p class="hj-note">' + note + '</p>' : "") + '<p>' + t("gateP") + '<br><b>' + NUMW[S.lang][a] + ' ' + OP[S.lang] + ' ' + NUMW[S.lang][b] + '</b></p>' +
    '<input class="hj-in" inputmode="numeric" autocomplete="off"><div class="hj-err"></div><button class="hj-b hj-p">OK</button><button class="hj-b hj-g">' + t("close") + '</button>');
  var i = d.querySelector("input");
  d.querySelector(".hj-p").onclick = function(){ if (+i.value === a * b){ d.remove(); next(); } else { d.querySelector(".hj-err").textContent = t("wrong"); i.value = ""; } };
  d.querySelector(".hj-g").onclick = function(){ d.remove(); if (no) no(); };
  if (no) d.onclick = null;
}
function full(){
  var shop = window.Pay && Pay.provider, d = ov('<img class="hj-pic" src="' + Live.hpic("h_joy") + '" alt=""><h3>' + t("fullT") + '</h3><p>' + t("fullP") + '</p>' +
    ["month", "year"].map(function(k){ var x = shop ? "…" : t(k === "month" ? "m" : "y"); return '<button class="hj-plan" data-k="' + k + '"' + (shop ? "" : " disabled") + '><span>' + x + '</span>' + (k === "year" ? '<em>' + t("best") + '</em>' : "") + '</button>'; }).join("") +
    '<p class="hj-note">' + (shop ? t("auto") : t("soon")) + '</p>' + (shop ? '<button class="hj-b hj-s">' + t("restore") + '</button>' : "") +
    '<button class="hj-b hj-g">' + t("close") + '</button>'), note = d.querySelector(".hj-note"), rs = d.querySelector(".hj-s");
  if (shop) d.querySelectorAll(".hj-plan").forEach(function(b){
    var k = b.dataset.k, sp = b.querySelector("span");
    shop.price(k, true).then(function(p){ sp.textContent = p + " / " + t(k); }).catch(function(){ b.remove(); note.textContent = t("noshop"); });
    b.onclick = function(){ if (sp.textContent === "…") return; shop.buy(k, true).then(function(){ S.full = true; save(); note.textContent = t("ok"); }).catch(function(e){ if (e !== "stop") note.textContent = t(e === "wait" ? "pend" : "noshop"); }); };
  });
  if (rs) rs.onclick = function(){ Pay.restore(function(n){ note.textContent = t(n ? "ok" : "none"); }); };
  d.querySelector(".hj-g").onclick = function(){ d.remove(); };
}
function paywall(){
  var d = ov('<img class="hj-pic" src="' + Live.hpic("h_think") + '" alt=""><h3>' + t("lockT") + '</h3><p>' + t("lockP") + '</p><button class="hj-b hj-p">' + t("ask") + '</button><button class="hj-b hj-g">' + t("close") + '</button>');
  d.querySelector(".hj-p").onclick = function(){ d.remove(); gate(full); };
  d.querySelector(".hj-g").onclick = function(){ d.remove(); };
}
window.Hadija = {S:S, save:save, t:t, gate:gate, full:full, paywall:paywall,
  quiz:quiz, parents:function(next){ gate(function(){ if (window.Pin) Pin.offer(next); else next(); }); }, say:say, live:live, hush:hush, canSay:canSay, praise:praise, pick:pick, busy:function(){ return Math.max(0, hold - Date.now()); }};
})();
