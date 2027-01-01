/* Hadija & Fox Academy — аккаунт родителя: вход по почте и копия успехов в облаке (Firebase).
   Вход необязателен, играть можно и без него. В облако уходят только успехи из списка KEEP.
   Имя ребёнка, записи голоса, дневник слов малыша и тексты IELTS остаются на телефоне.
   Согласие родителя (ag: номер текста v из info.js, время at, язык текста l) хранится на телефоне и вместе с успехами в облаке.
   key: публичный номер проекта Firebase, это не секрет; данные закрывают правила firestore.rules. Если key пустой, раздела в приложении нет. */
(function(){
"use strict";
var CFG = {key:"AIzaSyCBLEYe98Tk_JybD9qeL8BZzSaK2hJYpXg", project:"hadija-academy"}, KEY = "hfacc", A, S, me = null, tok = null, busy = null, timer = 0, off = false, last = "";
try { me = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
var KEEP = ["stars","coins","done","words","stat","best","days","dn","world","chests","ach","mlv","chp","fl"];
/* порядок языков: ru, uz, en, tg, kk */
var U = {
 priv:["Имя хранится на этом устройстве. Успехи тоже, а если войти в аккаунт родителя, их копия и ваша почта лежат в облаке Google Firebase.","Ism shu qurilmada saqlanadi. Natijalar ham, ota-ona akkauntiga kirilsa, ularning nusxasi va pochtangiz Google Firebase bulutida saqlanadi.","The name stays on this device. So does the progress; if you sign in to a parent account, a copy of it and your email are kept in the Google Firebase cloud.","Ном дар ин дастгоҳ нигоҳ дошта мешавад. Натиҷаҳо низ, агар ба аккаунти волидайн ворид шавед, нусхаи онҳо ва почтаи шумо дар абри Google Firebase меистад.","Аты осы құрылғыда сақталады. Нәтижелер де, ал ата-ана аккаунтына кірсеңіз, олардың көшірмесі мен поштаңыз Google Firebase бұлтында тұрады."],
 heroT:["Сбережём успехи вместе","Natijalarni birga asraymiz","Let’s keep the progress safe","Натиҷаҳоро якҷоя нигоҳ медорем","Нәтижелерді бірге сақтаймыз"], hiT:["С возвращением!","Xush kelibsiz!","Welcome back!","Хуш омадед!","Қайта қош келдіңіз!"],
 b1:["Успехи не пропадут","Natijalar yo‘qolmaydi","Progress stays safe","Натиҷаҳо гум намешаванд","Нәтиже жоғалмайды"], b2:["Перенос на новый телефон","Yangi telefonga o‘tadi","Moves to a new phone","Ба телефони нав мегузарад","Жаңа телефонға көшеді"], b3:["Имя и голос только у вас","Ism va ovoz sizda qoladi","Name and voice stay with you","Ном ва овоз назди шумо","Аты мен дауысы өзіңізде"],
 show:["Показать пароль","Parolni ko‘rsatish","Show the password","Паролро нишон диҳед","Құпиясөзді көрсету"],
 card:["Аккаунт родителя","Ota-ona akkaunti","Parent account","Аккаунти волидайн","Ата-ана аккаунты"],
 cardP:["Успехи не пропадут, если сменить телефон","Telefon almashsa ham natijalar yo‘qolmaydi","Progress is kept if you change phones","Агар телефон иваз шавад ҳам, натиҷаҳо гум намешаванд","Телефон ауысса да, нәтижелер жоғалмайды"],
 why:["Вход нужен только взрослому. Ребёнок играет и без него.","Kirish faqat kattalarga kerak. Bola usiz ham o‘ynaydi.","Signing in is for grown-ups only. Your child can play without it.","Воридшавӣ танҳо ба калонсол лозим аст. Кӯдак бе он ҳам бозӣ мекунад.","Кіру тек ересекке керек. Бала онсыз да ойнайды."],
 what:["В облаке хранятся ваша почта и успехи: пройденные уроки, звёзды, монеты, изученные слова. Имя ребёнка, голос и написанные тексты остаются на телефоне.","Bulutda pochtangiz va natijalar saqlanadi: o‘tilgan darslar, yulduzlar, tangalar, o‘rganilgan so‘zlar. Bolaning ismi, ovozi va yozgan matnlari telefonda qoladi.","The cloud keeps your email and the progress: lessons done, stars, coins and words learned. Your child’s name, voice and written texts stay on the phone.","Дар абр почтаи шумо ва натиҷаҳо нигоҳ дошта мешаванд: дарсҳои гузашта, ситораҳо, тангаҳо, калимаҳои омӯхта. Номи кӯдак, овоз ва матнҳои навиштааш дар телефон мемонанд.","Бұлтта поштаңыз бен нәтижелер сақталады: өтілген сабақтар, жұлдыздар, тиындар, үйренген сөздер. Баланың аты, дауысы және жазған мәтіндері телефонда қалады."],
 mail:["Ваша почта","Pochtangiz","Your email","Почтаи шумо","Поштаңыз"], pass:["Пароль, от 8 знаков","Parol, kamida 8 belgi","Password, at least 8 characters","Парол, аз 8 аломат","Құпиясөз, кемінде 8 таңба"],
 agree:["Я родитель или опекун, мне есть 18 лет. Согласен хранить успехи ребёнка в облаке.","Men ota-ona yoki vasiyman, yoshim 18 dan katta. Bolaning natijalari bulutda saqlanishiga roziman.","I am a parent or guardian, aged 18 or over. I agree to keep my child’s progress in the cloud.","Ман волидайн ё парастор ҳастам, синнам аз 18 боло. Розӣ ҳастам, ки натиҷаҳои кӯдак дар абр нигоҳ дошта шаванд.","Мен ата-анамын немесе қамқоршымын, жасым 18-ден асқан. Баланың нәтижелері бұлтта сақталуына келісемін."],
 up:["Создать аккаунт","Akkaunt yaratish","Create account","Сохтани аккаунт","Аккаунт ашу"], inn:["Войти","Kirish","Sign in","Ворид шудан","Кіру"],

 forgot:["Забыли пароль?","Parolni unutdingizmi?","Forgot the password?","Паролро фаромӯш кардед?","Құпиясөзді ұмыттыңыз ба?"], sent:["Письмо отправлено. Если его нет, посмотрите в «Спаме».","Xat yuborildi. Ko‘rinmasa, «Spam»ni tekshiring.","The email is on its way. If you cannot see it, check Spam.","Мактуб фиристода шуд. Агар набошад, «Спам»-ро бинед.","Хат жіберілді. Көрінбесе, «Спам» бөлімін қараңыз."],
 verT:["Подтвердите почту","Pochtani tasdiqlang","Confirm your email","Почтаро тасдиқ кунед","Поштаны растаңыз"], verP:["Мы отправили письмо на {m}. Откройте ссылку в нём и вернитесь сюда. До этого успехи в облако не уходят.","{m} manziliga xat yubordik. Undagi havolani oching va shu yerga qayting. Ungacha natijalar bulutga yuborilmaydi.","We sent an email to {m}. Open the link in it and come back. The progress does not go to the cloud before that.","Мо ба {m} мактуб фиристодем. Истинодро кушоед ва ба ин ҷо баргардед. То он вақт натиҷаҳо ба абр намераванд.","{m} мекенжайына хат жібердік. Ішіндегі сілтемені ашып, осында оралыңыз. Оған дейін нәтижелер бұлтқа жіберілмейді."],
 verB:["Я подтвердил, проверить","Tasdiqladim, tekshirish","Done, check now","Тасдиқ кардам, санҷед","Растадым, тексеру"], again:["Отправить письмо ещё раз","Xatni yana yuborish","Send the email again","Мактубро боз фиристед","Хатты қайта жіберу"], notYet:["Почта пока не подтверждена","Pochta hali tasdiqlanmagan","The email is not confirmed yet","Почта ҳанӯз тасдиқ нашудааст","Пошта әлі расталмаған"],
 ok:["Успехи сохранены в облаке","Natijalar bulutda saqlandi","Progress is saved in the cloud","Натиҷаҳо дар абр нигоҳ дошта шуданд","Нәтижелер бұлтта сақталды"], sync:["Сохраняю…","Saqlanmoqda…","Saving…","Нигоҳ дошта мешавад…","Сақталуда…"], wait:["Пока не сохранено: нет связи. Попробую позже сам.","Hali saqlanmadi: aloqa yo‘q. Keyinroq o‘zim urinaman.","Not saved yet: no connection. I will try again later.","Ҳанӯз нигоҳ дошта нашуд: алоқа нест. Баъдтар худам кӯшиш мекунам.","Әлі сақталмады: байланыс жоқ. Кейін өзім қайталаймын."],
 now:["Сохранить сейчас","Hozir saqlash","Save now","Ҳозир нигоҳ доштан","Қазір сақтау"], out:["Выйти из аккаунта","Akkauntdan chiqish","Sign out","Баромадан аз аккаунт","Аккаунттан шығу"], one:["Один аккаунт хранит успехи одного ребёнка.","Bitta akkaunt bitta bolaning natijalarini saqlaydi.","One account keeps the progress of one child.","Як аккаунт натиҷаҳои як кӯдакро нигоҳ медорад.","Бір аккаунт бір баланың нәтижелерін сақтайды."],
 del:["Удалить аккаунт","Akkauntni o‘chirish","Delete the account","Нест кардани аккаунт","Аккаунтты жою"], delP:["Почта и успехи исчезнут из облака навсегда. На этом телефоне успехи останутся. Введите пароль:","Pochta va natijalar bulutdan butunlay o‘chadi. Bu telefonda natijalar qoladi. Parolni kiriting:","Your email and the progress will be erased from the cloud for good. The progress on this phone stays. Enter the password:","Почта ва натиҷаҳо аз абр тамоман нест мешаванд. Дар ин телефон натиҷаҳо мемонанд. Паролро ворид кунед:","Пошта мен нәтижелер бұлттан біржола жойылады. Бұл телефондағы нәтижелер қалады. Құпиясөзді енгізіңіз:"], gone:["Аккаунт удалён","Akkaunt o‘chirildi","The account is deleted","Аккаунт нест карда шуд","Аккаунт жойылды"], cancel:["Отмена","Bekor qilish","Cancel","Бекор кардан","Бас тарту"],
 twoT:["Успехи есть и здесь, и в облаке","Natijalar bu yerda ham, bulutda ham bor","There is progress here and in the cloud","Натиҷаҳо ҳам дар ин ҷо, ҳам дар абр ҳастанд","Нәтижелер мұнда да, бұлтта да бар"], here:["На телефоне: уроков {n}, звёзд {s}","Telefonda: {n} ta dars, {s} ta yulduz","On this phone: {n} lessons, {s} stars","Дар телефон: {n} дарс, {s} ситора","Телефонда: {n} сабақ, {s} жұлдыз"], there:["В облаке: уроков {n}, звёзд {s}","Bulutda: {n} ta dars, {s} ta yulduz","In the cloud: {n} lessons, {s} stars","Дар абр: {n} дарс, {s} ситора","Бұлтта: {n} сабақ, {s} жұлдыз"],
 join:["Это один ребёнок, объединить","Bu bitta bola, birlashtirish","It is the same child, combine","Ин як кӯдак аст, якҷоя кунед","Бұл бір бала, біріктіру"], take:["Взять из облака, здешние стереть","Bulutdagisini olish, bu yerdagini o‘chirish","Use the cloud, erase the ones here","Аз абр гирифтан, инҷояро нест кардан","Бұлттағысын алып, мұндағысын өшіру"],
 eMail:["Проверьте адрес почты","Pochta manzilini tekshiring","Check the email address","Суроғаи почтаро санҷед","Пошта мекенжайын тексеріңіз"], ePass:["Пароль слишком короткий: нужно от 8 знаков","Parol juda qisqa: kamida 8 belgi kerak","The password is too short: use 8 characters or more","Парол кӯтоҳ аст: аз 8 аломат лозим","Құпиясөз тым қысқа: кемінде 8 таңба керек"], eAgree:["Поставьте галочку согласия","Rozilik belgisini qo‘ying","Please tick the consent box","Аломати розигиро гузоред","Келісім белгісін қойыңыз"], eHave:["Аккаунт с этой почтой уже есть. Войдите.","Bu pochta bilan akkaunt bor. Kiring.","There is already an account with this email. Sign in.","Бо ин почта аккаунт ҳаст. Ворид шавед.","Бұл поштамен аккаунт бар. Кіріңіз."], eBad:["Почта или пароль не подходят","Pochta yoki parol noto‘g‘ri","The email or password is wrong","Почта ё парол нодуруст аст","Пошта немесе құпиясөз қате"], eMany:["Слишком много попыток. Подождите немного.","Urinishlar juda ko‘p. Biroz kuting.","Too many tries. Please wait a little.","Кӯшишҳо зиёданд. Каме интизор шавед.","Әрекет тым көп. Сәл күтіңіз."], eNet:["Нет связи. Проверьте интернет.","Aloqa yo‘q. Internetni tekshiring.","No connection. Check the internet.","Алоқа нест. Интернетро санҷед.","Байланыс жоқ. Интернетті тексеріңіз."], eOut:["Войдите ещё раз","Qaytadan kiring","Please sign in again","Аз нав ворид шавед","Қайта кіріңіз"], eAny:["Не получилось. Попробуйте позже.","Bo‘lmadi. Keyinroq urinib ko‘ring.","That did not work. Please try later.","Нашуд. Баъдтар кӯшиш кунед.","Болмады. Кейін қайталаңыз."]
};
function u(k, o){ var s = I18.grow(U[k])[I18.ix(A.LANG())]; for (var x in o) s = s.replace("{" + x + "}", o[x]); return s; }
function keep(){ try { if (me) localStorage.setItem(KEY, JSON.stringify(me)); else localStorage.removeItem(KEY); } catch(e){} }

/* ---------- сеть ---------- */
function net(url, o){
  var c = new AbortController(), t = setTimeout(function(){ c.abort(); }, 15000); o = o || {}; o.signal = c.signal; o.cache = "no-store";
  return fetch(url, o).then(function(r){ return r.text().then(function(x){ clearTimeout(t); var j = {}; try { j = JSON.parse(x); } catch(e){} if (r.ok) return j; var e = j.error || {}; throw {st:r.status, code:String(e.status || "") + " " + String(e.message || e || "")}; }); }, function(){ clearTimeout(t); throw {net:1}; });
}
function auth(what, body){ return net("https://identitytoolkit.googleapis.com/v1/accounts:" + what + "?key=" + CFG.key, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)}); }
function err(e){
  var c = e && e.code || ""; if (e && e.net) return "eNet";
  return /INVALID_EMAIL|MISSING_EMAIL/.test(c) ? "eMail" : /WEAK_PASSWORD|PASSWORD_DOES_NOT/.test(c) ? "ePass" : /EMAIL_EXISTS/.test(c) ? "eHave" : /INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND|USER_DISABLED/.test(c) ? "eBad" : /TOO_MANY/.test(c) ? "eMany" : /TOKEN_EXPIRED|USER_NOT_FOUND|INVALID_REFRESH|INVALID_ID_TOKEN/.test(c) ? "eOut" : "eAny";
}
function seen(r){ tok = {t:r.idToken || r.id_token, till:Date.now() + (+(r.expiresIn || r.expires_in) - 120) * 1000}; return tok.t; }
function token(force){
  if (tok && !force && tok.till > Date.now()) return Promise.resolve(tok.t);
  return net("https://securetoken.googleapis.com/v1/token?key=" + CFG.key, {method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:"grant_type=refresh_token&refresh_token=" + encodeURIComponent(me.rt)}).then(function(r){ if (me && r.refresh_token){ me.rt = r.refresh_token; keep(); } return seen(r); });
}
var LG = function(){ var l = A.LANG(); return l === "tg" ? "ru" : l; };
function oob(type, x){ return net("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + CFG.key, {method:"POST", headers:{"Content-Type":"application/json", "X-Firebase-Locale":LG()}, body:JSON.stringify(Object.assign({requestType:type}, x))}); }
function doc(q){ return "https://firestore.googleapis.com/v1/projects/" + CFG.project + "/databases/(default)/documents/progress/" + me.uid + (q || ""); }
function pull(t){ return net(doc(), {headers:{Authorization:"Bearer " + t}}).then(function(r){ var f = r.fields || {}; return {up:r.updateTime, d:JSON.parse(f.d && f.d.stringValue || "{}")}; }, function(e){ if (e.st === 404) return null; throw e; }); }
/* записываем, только если облако не поменял другой телефон */
function push(t, d, up){
  var db = "projects/" + CFG.project + "/databases/(default)/documents", w = {update:{name:db + "/progress/" + me.uid, fields:{v:{integerValue:"1"}, d:{stringValue:JSON.stringify(d)}, at:{timestampValue:new Date().toISOString()}}}, currentDocument:up ? {updateTime:up} : {exists:false}};
  return net("https://firestore.googleapis.com/v1/" + db + ":commit", {method:"POST", headers:{Authorization:"Bearer " + t, "Content-Type":"application/json"}, body:JSON.stringify({writes:[w]})}).then(function(r){ return r.writeResults[0].updateTime; });
}

/* ---------- успехи ---------- */
function mine(){ var o = {}; KEEP.forEach(function(k){ if (S[k] !== undefined && S[k] !== null) o[k] = S[k]; }); return JSON.parse(JSON.stringify(o)); }
function put(d){ KEEP.forEach(function(k){ if (d[k] !== undefined) S[k] = d[k]; }); A.save(); }
function wipe(){ Errs.clear(); KEEP.forEach(function(k){ if (/^(stars|coins|best|dn|chests|fl)$/.test(k)) S[k] = 0; else if (k === "days") S[k] = []; else if (/^(done|words|world|ach|mlv)$/.test(k)) S[k] = {}; else delete S[k]; }); }
function count(d){ return Object.keys(d.done || {}).length; }
function full(d){ return !!d && (count(d) > 0 || (d.stars || 0) > 0 || Object.keys(d.words || {}).length > 0); }
function obj(a, b, f){ var o = {}; a = a || {}; b = b || {}; Object.keys(b).concat(Object.keys(a)).forEach(function(k){ o[k] = a[k] === undefined ? b[k] : b[k] === undefined ? a[k] : f ? f(a[k], b[k]) : a[k]; }); return o; }
/* here: телефон, there: облако, base: что было при последнем сохранении */
function merge(h, t, base){
  var o = {}, big = function(a, b){ return Math.max(+a || 0, +b || 0); }, num = function(k){ return base ? Math.max(0, (t[k] || 0) + (h[k] || 0) - (base[k] || 0)) : big(h[k], t[k]); };
  ["stars","coins","chests"].forEach(function(k){ o[k] = num(k); }); o.best = big(h.best, t.best); o.dn = big(h.dn, t.dn);
  o.done = obj(h.done, t.done, function(a, b){ return {stars:big(a.stars, b.stars), pct:big(a.pct, b.pct), at:big(a.at, b.at)}; });
  o.words = obj(h.words, t.words, function(a, b){ return (b.ok || 0) + (b.err || 0) + (b.n || 0) > (a.ok || 0) + (a.err || 0) + (a.n || 0) ? b : a; });
  var sh = h.stat || {}, st = t.stat || {}; o.stat = (st.ok || 0) + (st.err || 0) > (sh.ok || 0) + (sh.err || 0) ? st : h.stat || {ok:0, err:0};
  o.days = (h.days || []).concat(t.days || []).filter(function(d, i, l){ return l.indexOf(d) === i; }).sort(function(a, b){ return a > b ? 1 : a < b ? -1 : 0; }).slice(-14); if (!o.days.length) o.days = [];
  o.world = obj(h.world, t.world); o.ach = obj(h.ach, t.ach); o.mlv = obj(h.mlv, t.mlv, big); o.chp = obj(h.chp, t.chp, function(a, b){ return typeof a === "number" && typeof b === "number" ? big(a, b) : a; }); if (h.fl || t.fl) o.fl = big(h.fl, t.fl); /* комнаты второго этажа */
  return o;
}
/* копия согласия на почту родителя: один раз на каждый текст, только после подтверждения почты. Скрипт сам узнаёт почту по ключу входа.
   ag.s: письмо уже попросили, отметка лежит вместе с согласием, поэтому её видят и другие телефоны */
var asked = "";
function tell(o){ return net(Info.letter, {method:"POST", headers:{"Content-Type":"text/plain"}, body:JSON.stringify(o)}); }
function letter(){
  if (!Info.letter || !me || asked === me.uid || !me.ver || !me.ag || me.ag.s) return; var uid = asked = me.uid, ag = me.ag;
  token().then(function(t){ return tell({t:t, v:ag.v, l:ag.l, at:ag.at}); }).then(function(r){ if (r.ok && me && me.uid === uid){ me.ag.s = 1; keep(); save(); } }).catch(function(){});
}
var fp = function(d){ return JSON.stringify(d); };
/* первый вход на этом телефоне: если успехи есть и тут, и там, решает взрослый */
function save(ask){
  if (!me || !me.ver || off) return Promise.resolve("no"); if (busy) return busy;
  var uid = me.uid, tries = 0; state("sync");
  function round(){
    return token().then(function(t){ return pull(t).then(function(c){
      /* запись исчезла: возможно, аккаунт удалили с другого телефона. Тогда ничего не создаём заново */
      return c || !me || !me.up ? c : auth("lookup", {idToken:t}).then(function(){ return null; });
    }).then(function(c){
      if (!me || me.uid !== uid) throw {gone:1}; var h = mine(), out, rs = c && c.d.rs || 0, was = c && fp(c.d), ag = c && c.d.ag;
      /* на другом телефоне нажали «Сбросить прогресс» */
      if (me.up && !me.wipe && rs > (me.rs || 0)) me.pick = "take";
      if (!c) out = h; else if (me.wipe || (c.up === me.up && me.pick !== "take")) out = h;
      else if (!me.up && !me.pick && full(h) && full(c.d) && fp(h.done) !== fp(c.d.done)){ me.ask = {n:count(c.d), s:c.d.stars || 0}; keep(); throw {pick:1}; }
      else out = me.pick === "take" || (!me.up && !full(h)) ? c.d : merge(h, c.d, me.base);
      if (!me.wipe) me.rs = Math.max(rs, me.rs || 0); if (me.rs) out.rs = me.rs;
      /* согласие: берём запись с более новым текстом, а при равных раннюю; старые аккаунты живут без неё */
      if (me.ag && (!ag || me.ag.v > ag.v || me.ag.v === ag.v && me.ag.at < ag.at)) ag = Object.assign({}, me.ag, ag && ag.s && ag.v === me.ag.v ? {s:1} : null); else if (me.ag && me.ag.s && me.ag.v === ag.v) ag.s = 1; if (ag) out.ag = me.ag = ag;
      if (c && fp(out) === was) return {up:c.up, out:out, was:h};
      return push(t, out, c && c.up).then(function(up){ return {up:up, out:out, was:h}; }, function(e){ if ((e.st === 409 || e.st === 412 || /FAILED_PRECONDITION|ALREADY_EXISTS/.test(e.code)) && tries++ < 3) return round(); throw e; });
    }); });
  }
  busy = round().then(function(r){
    busy = null; if (!me || me.uid !== uid) return "no"; if (r && r.out){
      /* пока шла отправка, ребёнок мог заработать ещё */
      var cur = mine(), res = fp(cur) === fp(r.was) ? r.out : me.pick === "take" ? r.out : merge(cur, r.out, r.was); if (me.pick === "take" || (!me.up && !full(r.was))) wipe(); if (fp(res) !== fp(cur)) put(res); me.up = r.up; me.base = {stars:r.out.stars || 0, coins:r.out.coins || 0, chests:r.out.chests || 0};
    }
    delete me.wipe; delete me.pick; delete me.ask; me.at = Date.now(); keep(); last = fp(mine()); state("ok"); letter(); return "ok";
  }).catch(function(e){ busy = null; if (e && e.gone) return "no"; if (e && e.pick){ state("pick"); return "pick"; } if (me && err(e) === "eOut"){ me.re = 1; keep(); } state("wait"); return "wait"; });
  return busy;
}
var st = "", seenBy = null; function state(x){ st = x; if (seenBy) seenBy(); }
/* после урока ждём полминуты тишины и сохраняем; при выходе из приложения сразу */
function changed(){ if (!me || !me.ver || busy) return; clearTimeout(timer); timer = setTimeout(function(){ if (fp(mine()) !== last) save(); }, 30000); }
function now(){ if (me && me.ver && !me.re && !me.ask && fp(mine()) !== last) save(); }

/* ---------- экран ---------- */
function esc(s){ return A.esc(s); }
function field(id, type, k, ac){ return '<div class="acl"><label for="' + id + '">' + u(k) + '</label><div class="acf"><span aria-hidden="true">' + (type === "email" ? "✉️" : "🔑") + '</span><input class="aci" id="' + id + '" type="' + type + '" autocomplete="' + ac + '" autocapitalize="none" autocorrect="off" spellcheck="false"' + (type === "email" ? ' placeholder="name@mail.com"' : "") + '>' + (type === "password" ? '<button type="button" class="ace1" data-eye="' + id + '" aria-label="' + u("show") + '" aria-pressed="false">👁</button>' : "") + '</div></div>'; }
function scr(h){ A.screen("par acc", A.top(u("card"), "par") + '<div data-nt="1">' + h + '</div>'); A.wire(); A.pokes();
  A.app.querySelectorAll("[data-eye]").forEach(function(b){ b.onclick = function(){ var i = $(b.dataset.eye), on = i.type === "password"; i.type = on ? "text" : "password"; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }; }); }
/* герои выглядывают из-за карточки */
function heroes(h){ return '<div class="acd"><div class="duo">' + Live.pup("hd") + Live.pup("fh") + '</div></div><h2 class="acT">' + h + '</h2>'; }
function $(id){ return document.getElementById(id); }
function say(k){ var e = $("ace"); if (e){ e.textContent = k ? u(k) : ""; } }
/* кнопка ждёт ответа и не нажимается второй раз */
function doing(b, p){ b.disabled = true; say(""); return p.then(function(v){ b.disabled = false; return v; }, function(e){ b.disabled = false; if (b.isConnected) say(typeof e === "string" ? e : err(e)); }); }
function open(up){ seenBy = null; if (!me || me.re) form(me ? false : up !== false && !(up === undefined && localStorage.getItem("hfacc1"))); else if (!me.ver) verify(); else panel(); }
function form(up){
  scr(heroes(u(up ? "heroT" : "hiT")) + (up ? '<ul class="acw">' + [["☁️", "b1"], ["📱", "b2"], ["🔒", "b3"]].map(function(x){ return '<li><span>' + x[0] + '</span>' + u(x[1]) + '</li>'; }).join("") + '</ul>' : "") +
    '<div class="card acc1"><div class="tabs"><button id="tu" class="' + (up ? "on" : "") + '">' + u("up") + '</button><button id="ti" class="' + (up ? "" : "on") + '">' + u("inn") + '</button></div>' + field("am", "email", "mail", "username") + field("ap", "password", "pass", up ? "new-password" : "current-password") +
    (up ? Info.notice(A.LANG()) + '<label class="aca"><input type="checkbox" id="ac"><span>' + u("agree") + '</span></label>' : "") + '<p class="ace" id="ace" role="alert"></p><button class="cta" id="go">' + u(up ? "up" : "inn") + '</button>' + (up ? "" : '<button class="link" id="fg">' + u("forgot") + '</button>') + '</div><p class="sub sm">' + u("why") + '</p>');
  if (me) $("am").value = me.mail;
  function mail(){ return $("am").value.trim(); }
  var good = function(){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail()); };
  $("tu").onclick = function(){ if (!up) form(true); }; $("ti").onclick = function(){ if (up) form(false); };
  if (!up) $("fg").onclick = function(){ if (!good()){ say("eMail"); return; } doing(this, oob("PASSWORD_RESET", {email:mail()}).catch(function(e){ if (!/EMAIL_NOT_FOUND/.test(e.code || "")) throw e; }).then(function(){ A.toast(u("sent")); })); };
  /* без согласия кнопка серая; если всё же нажать, приложение объяснит почему */
  if (up){ var wt = function(){ $("go").classList.toggle("wait", !$("ac").checked); }; $("ac").onchange = wt; wt(); }
  $("go").onclick = function(){
    var p = $("ap").value; if (!good()){ say("eMail"); return; } if (up && p.length < 8){ say("ePass"); return; } if (up && !$("ac").checked){ say("eAgree"); return; } var when = Date.now();
    doing(this, auth(up ? "signUp" : "signInWithPassword", {email:mail(), password:p, returnSecureToken:true}).then(function(r){
      var same = me && me.uid === r.localId; if (!same) me = {uid:r.localId}; me.mail = r.email || mail(); me.rt = r.refreshToken; delete me.re; if (up) me.ag = {v:Info.ver, at:when, l:Info.lang(A.LANG())}; seen(r); keep(); try { localStorage.setItem("hfacc1", "1"); } catch(e){}
      if (up) return oob("VERIFY_EMAIL", {idToken:r.idToken}).catch(function(){}).then(function(){ open(); });
      return check().then(function(){ open(); });
    }));
  };
}
/* подтверждена ли почта */
function check(){ return token().then(function(t){ return auth("lookup", {idToken:t}); }).then(function(r){ var x = r.users && r.users[0]; if (me && x && x.emailVerified && !me.ver){ me.ver = 1; keep(); return token(true).then(function(){ return true; }); } return !!(me && me.ver); }); }
function verify(){
  scr(heroes(u("verT")) + '<div class="card c acc1"><b class="acI">💌</b><p>' + u("verP", {m:"<b>" + esc(me.mail) + "</b>"}) + '</p><p class="sub sm">' + u("sent") + '</p><p class="ace" id="ace" role="alert"></p><button class="cta" id="go">' + u("verB") + '</button></div><button class="link" id="ag">' + u("again") + '</button><button class="link" id="ou">' + u("out") + '</button><button class="link red" id="dl">' + u("del") + '</button>');
  $("go").onclick = function(){ doing(this, check().then(function(v){ if (!v) throw "notYet"; open(); })); };
  $("ag").onclick = function(){ doing(this, token().then(function(t){ return oob("VERIFY_EMAIL", {idToken:t}); }).then(function(){ A.toast(u("sent")); })); };
  $("ou").onclick = function(){ out(); open(false); }; $("dl").onclick = kill;
}
function panel(){
  if (me.ask){ pick(); return; }
  scr(heroes(u("b1")) + '<div class="card c acc1"><b class="acI">☁️</b><p class="acM"><b>' + esc(me.mail) + '</b></p><p id="acs"></p><p class="sub sm">' + u("one") + '</p><button class="cta" id="go">' + u("now") + '</button></div><p class="sub sm">' + u("what") + '</p><button class="opt" id="ou">⎋ ' + u("out") + '</button><button class="link red" id="dl">' + u("del") + '</button>');
  seenBy = function(){ var e = $("acs"); if (!e){ seenBy = null; return; } if (me && (me.ask || me.re)){ open(); return; } e.textContent = st === "sync" ? "⏳ " + u("sync") : st === "wait" ? "📡 " + u("wait") : me && me.at ? "✅ " + u("ok") + ", " + new Date(me.at).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"}) : ""; $("go").disabled = st === "sync"; };
  $("go").onclick = function(){ save(); }; $("ou").onclick = function(){ var b = this; b.disabled = true; Promise.race([save(), new Promise(function(r){ setTimeout(r, 6000); })]).then(function(){ out(); open(false); }); }; $("dl").onclick = kill;
  seenBy(); if (!me.at || fp(mine()) !== last) save();
}
function pick(){
  var h = mine();
  scr(heroes(u("twoT")) + '<div class="card c acc1"><p>📱 ' + u("here", {n:count(h), s:h.stars || 0}) + '</p><p>☁️ ' + u("there", {n:me.ask.n, s:me.ask.s}) + '</p><button class="cta" id="jo">' + u("join") + '</button><button class="opt" id="ta">' + u("take") + '</button></div><button class="link" id="ou">' + u("out") + '</button>');
  function go(v){ me.pick = v; delete me.ask; keep(); open(); }
  $("jo").onclick = function(){ go("join"); }; $("ta").onclick = function(){ go("take"); }; $("ou").onclick = function(){ out(); open(false); };
}
function out(){ me = null; tok = null; last = ""; st = ""; clearTimeout(timer); keep(); }
function kill(){
  seenBy = null; scr('<div class="card"><h3>' + u("del") + '</h3><p>' + u("delP") + '</p>' + field("ap", "password", "pass", "current-password") + '<p class="ace" id="ace" role="alert"></p><button class="cta red" id="go">' + u("del") + '</button><button class="opt" id="no">' + u("cancel") + '</button></div>');
  $("no").onclick = function(){ open(); };
  $("go").onclick = function(){
    doing(this, auth("signInWithPassword", {email:me.mail, password:$("ap").value, returnSecureToken:true}).then(function(r){
      off = true; var t = seen(r); me.rt = r.refreshToken; keep(); return Promise.resolve(busy).then(function(){ return net(doc(), {method:"DELETE", headers:{Authorization:"Bearer " + t}}); }).then(function(){ if (Info.letter && me.ag) return tell({t:t, del:1}).catch(function(){}); }).then(function(){ return auth("delete", {idToken:t}); });
    }).then(function(){ off = false; out(); try { localStorage.removeItem("hfacc1"); } catch(e){} A.toast(u("gone")); W.parents(); }, function(e){ off = false; throw e; }));
  };
}
/* для «Забыли код?»: чья это почта, верен ли пароль, письмо для нового пароля */
function pass(p){ return auth("signInWithPassword", {email:me.mail, password:p, returnSecureToken:true}).then(function(r){ if (r.localId !== me.uid) throw {code:"INVALID_LOGIN"}; me.rt = r.refreshToken; delete me.re; seen(r); keep(); }).catch(function(e){ throw u(err(e)); }); }
function mailNew(){ return oob("PASSWORD_RESET", {email:me.mail}).then(function(){ return u("sent"); }, function(e){ throw u(err(e)); }); }
window.Acc = {who:function(){ return me && me.ver ? me.mail : ""; }, pass:pass, mail:mailNew, on:function(){ return !!CFG.key && !/claude/.test(location.hostname); }, open:open, changed:changed, priv:function(){ return u("priv"); }, merge:merge, KEEP:KEEP,
  init:function(a){ A = a; S = a.S; if (!CFG.key){ me = null; return; } Away.hide(now); if (me && me.ver && !me.re && !me.ask) setTimeout(save, 4000); },
  button:function(){ return this.on() ? '<button class="opt acb" id="acc" data-nt="1">☁️ <span><b>' + u("card") + '</b><small>' + (me ? esc(me.mail) : u("cardP")) + '</small></span><span class="ck">→</span></button>' : ""; },
  /* «Сбросить прогресс» стирает и облачную копию */
  reset:function(){ if (me){ me.wipe = 1; me.rs = Date.now(); keep(); save(); } }};
})();
