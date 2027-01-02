/* Hadija & Fox Academy — раздел «Малыши»: первые звуки и слова вместе со взрослым.
   Правила раздела: слово, потом тишина и ожидание; любой звук считается ответом; ошибок нет; в конце занятие без телефона.
   Микрофон измеряет только громкость. Записи голоса взрослого лежат в памяти телефона (IndexedDB) и никуда не отправляются.
   Все тексты здесь сразу на пяти языках: русский, узбекский, английский, таджикский, казахский. */
(function(){
"use strict";
var A, S, LG = I18.ALL, app;
function L(){ I18.grow(D); I18.grow(G); I18.grow(U); I18.grow(BOARD); I18.grow(TIPS); var i = LG.indexOf(S.lang); return i < 0 ? 0 : i; }
function lang(){ return LG[L()]; }
function $(id){ return document.getElementById(id); }

/* ---------- слова: значок, пять языков ---------- */
var D = {
 anim:[["🐮","Му-у","Mu-u","Moo","Му-у","Мө-ө"],["🐱","Мяу","Miyov","Meow","Мяу","Мияу"],["🐶","Гав-гав","Vov-vov","Woof woof","Вов-вов","Ау-ау"],["🐑","Бе-е","Ba-a","Baa","Ба-а","Ма-а"],["🐸","Ква-ква","Vaq-vaq","Ribbit","Қур-қур","Құр-құр"],["🐔","Ко-ко-ко","Qa-qa-qa","Cluck cluck","Қа-қа-қа","Қо-қо-қо"],["🦆","Кря-кря","G‘a-g‘a","Quack quack","Ға-ға","Қа-қа"],["🐝","Ж-ж-ж","J-j-j","Buzz","Ж-ж-ж","Ы-ы-з"],["🐍","Ш-ш-ш","Sh-sh-sh","Sss","Ш-ш-ш","Ш-ш-ш"],["🐓","Ку-ка-ре-ку","Qu-qu-ru-qu","Cock-a-doodle-doo","Қу-қу-қу","Ку-ка-ре-ку"],["🦁","Р-р-р","R-r-r","Roar","Р-р-р","Ыр-р-р"],["🐴","И-го-го","I-ha-ha","Neigh","И-ҳо-ҳо","И-га-га"],["🐦","Чик-чирик","Chiq-chiriq","Tweet tweet","Чир-чир","Шиқ-шиқ"]],
 /* как зовут того, кто звучит */
 nm:[["cow","корова","sigir","cow","гов","сиыр"],["cat","кошка","mushuk","cat","гурба","мысық"],["dog","собака","kuchuk","dog","саг","ит"],["sheep","овечка","qo‘y","sheep","гӯсфанд","қой"],["frog","лягушка","qurbaqa","frog","қурбоққа","бақа"],["hen","курочка","tovuq","hen","мурғ","тауық"],["duck","утка","o‘rdak","duck","мурғобӣ","үйрек"],["bee","пчела","asalari","bee","занбӯр","ара"],["snake","змея","ilon","snake","мор","жылан"],["pig","свинка","cho‘chqa","pig","хук","шошқа"],["horse","лошадка","ot","horse","асп","жылқы"],["bird","птичка","qush","bird","парранда","құс"],["rooster","петушок","xo‘roz","rooster","хурӯс","әтеш"],["lion","лев","sher","lion","шер","арыстан"],["car","машина","mashina","car","мошин","машина"],["train","поезд","poyezd","train","қатора","пойыз"],["clock","часы","soat","clock","соат","сағат"],["drip","водичка","suv","water","об","су"],["bell","звоночек","qo‘ng‘iroq","bell","зангӯла","қоңырау"],["drum","барабан","nog‘ora","drum","нақора","барабан"],["pop","шарик","shar","balloon","пуфак","шар"],["plane","самолёт","samolyot","plane","ҳавопаймо","ұшақ"],["ball","мячик","to‘p","ball","тӯб","доп"]],
 snd:[["🚗","Би-би","Bi-bip","Beep beep","Би-бип","Би-бип"],["🚂","Ту-ту","Tu-tu","Choo choo","Ту-ту","Ту-ту"],["⏰","Тик-так","Tik-tak","Tick tock","Тик-так","Тық-тық"],["💧","Кап-кап","Chak-chak","Drip drip","Чак-чак","Тамшы: тып-тып"],["🔔","Динь-динь","Jing-jing","Ding ding","Динг-динг","Сылдыр-сылдыр"],["🥁","Бум-бум","Bum-bum","Boom boom","Бум-бум","Бум-бум"],["🍎","Ам!","Am!","Yum!","Ам!","Ам!"],["🤕","Ой!","Voy!","Ouch!","Вой!","Ой!"],["🎈","Бах!","Paq!","Pop!","Пақ!","Тарс!"],["👶","А-а-а","A-a-a","Ah-ah","А-а-а","А-а-а"],["✈️","У-у-у","U-u-u","Whoosh","У-у-у","У-у-у"],["⚽","Прыг-скок","Dik-dik","Hop hop","Ҷаст-ҷаст","Секір-секір"]],
 word:[["👩","Мама","Oyi","Mama","Оча","Мама"],["👨","Папа","Dada","Dada","Дада","Папа"],["👵","Баба","Buvi","Granny","Бибӣ","Әже"],["👴","Деда","Bobo","Grandpa","Бобо","Ата"],["🤲","Дай","Ber","Give","Деҳ","Бер"],["👋","Пока","Xayr","Bye","Хайр","Сау бол"],["⚽","Мяч","To‘p","Ball","Тӯб","Доп"],["💧","Вода","Suv","Water","Об","Су"],["🍞","Хлеб","Non","Bread","Нон","Нан"],["🐱","Киса","Mushuk","Kitty","Пишак","Мысық"],["🏠","Дом","Uy","Home","Хона","Үй"],["🚗","Машина","Mashina","Car","Мошин","Машина"],["🍌","Банан","Banan","Banana","Банан","Банан"],["🥛","Молоко","Sut","Milk","Шир","Сүт"]],
 act:[["👏","Хлоп-хлоп","Chap-chap","Clap clap","Чап-чап","Шап-шап"],["🦶","Топ-топ","Tap-tup","Stomp stomp","Тап-туп","Топ-топ"],["💨","Дуй: фу-у","Pufla: fu-u","Blow: foo","Пуф кун: фу-у","Үрле: фу-у"],["😘","Чмок","Cho‘p","Mwah","Мо-мо","Мәу-мәу"],["😮","Рот открой: а-а","Og‘zingni och: a-a","Open: aah","Даҳон кушо: а-а","Аузыңды аш: а-а"],["😁","Улыбнись: и-и","Jilmay: i-i","Smile: eee","Табассум кун: и-и","Күлімде: и-и"],["😛","Покажи язычок","Tilingni ko‘rsat","Show your tongue","Забонатро нишон деҳ","Тіліңді көрсет"],["🤫","Тише: т-с-с","Jim: t-s-s","Hush: shh","Ором: т-с-с","Тыныш: т-с-с"],["🙌","Вверх: оп!","Yuqoriga: hop!","Up: hop!","Боло: ҳоп!","Жоғары: оп!"],["👋","Помаши: пока","Qo‘l silkit: xayr","Wave: bye","Даст афшон: хайр","Қол бұлға: сау бол"]],
 board:[["🤲","Дай","Ber","Give me","Деҳ","Бер"],["➕","Ещё","Yana","More","Боз","Тағы"],["✋","Хватит","Bo‘ldi","Stop","Бас","Болды"],["🥤","Пить","Suv ichaman","Drink","Об мехоҳам","Су ішемін"],["🍲","Кушать","Ovqat yeyman","Eat","Хӯрок мехоҳам","Тамақ жеймін"],["🚽","Туалет","Hojatxona","Toilet","Ҳоҷатхона","Дәретхана"],["🤕","Больно","Og‘riyapti","It hurts","Дард мекунад","Ауырып тұр"],["🙏","Помоги","Yordam ber","Help me","Ёрӣ деҳ","Көмектес"],["🧸","Играть","O‘ynaymiz","Play","Бозӣ мекунем","Ойнаймыз"],["🌳","Гулять","Ko‘chaga","Go outside","Ба кӯча","Далаға"],["😴","Спать","Uxlayman","Sleep","Хоб меравам","Ұйықтаймын"],["🤗","Обними","Quchoqla","Hug me","Оғӯш кун","Құшақта"],["👩","Мама","Oyi","Mama","Оча","Мама"],["👨","Папа","Dada","Dada","Дада","Папа"],["👍","Да","Ha","Yes","Ҳа","Иә"],["👎","Нет","Yo‘q","No","Не","Жоқ"]],
 find:[["🐱","кошка","Mushuk","cat","Гурба","Мысық"],["🐶","собака","Kuchuk","dog","Саг","Ит"],["🚗","машина","Mashina","car","Мошин","Машина"],["🏠","дом","Uy","house","Хона","Үй"],["🍎","яблоко","Olma","apple","Себ","Алма"],["🍌","банан","Banan","banana","Банан","Банан"],["⚽","мяч","To‘p","ball","Тӯб","Доп"],["🐟","рыбка","Baliq","fish","Моҳӣ","Балық"],["🌳","дерево","Daraxt","tree","Дарахт","Ағаш"],["☀️","солнышко","Quyosh","sun","Офтоб","Күн"],["🐰","зайка","Quyon","bunny","Харгӯш","Қоян"],["👟","ботинок","Oyoq kiyim","shoe","Пойафзол","Аяқ киім"],["🥄","ложка","Qoshiq","spoon","Қошуқ","Қасық"],["🛏️","кровать","Karavot","bed","Кат","Төсек"],["✈️","самолёт","Samolyot","plane","Ҳавопаймо","Ұшақ"],["🌙","луна","Oy","moon","Моҳ","Ай"],["🌸","цветок","Gul","flower","Гул","Гүл"],["🧢","шапка","Shapka","hat","Кулоҳ","Бас киім"]],
 col:[["#f0404f","красный","Qizil","red","Сурх","Қызыл"],["#3b82f6","синий","Ko‘k","blue","Кабуд","Көк"],["#ffce2e","жёлтый","Sariq","yellow","Зард","Сары"],["#2fbf71","зелёный","Yashil","green","Сабз","Жасыл"],["#ff8a2a","оранжевый","To‘q sariq","orange","Норанҷӣ","Қызғылт сары"],["#8a5cf0","фиолетовый","Binafsharang","purple","Бунафш","Күлгін"],["#ffffff","белый","Oq","white","Сафед","Ақ"],["#2b2b3a","чёрный","Qora","black","Сиёҳ","Қара"]],
 size:[["⬆","большой","Katta","big","Калон","Үлкен"],["⬇","маленький","Kichkina","small","Хурд","Кішкентай"]],
 num:[["1","один","bir","one","як","бір"],["2","два","ikki","two","ду","екі"],["3","три","uch","three","се","үш"],["4","четыре","to‘rt","four","чор","төрт"],["5","пять","besh","five","панҷ","бес"]],
 go:[["🚀","Полетели!","Uchdik!","Blast off!","Паридем!","Ұштық!"],["🎈","Бах!","Paq!","Pop!","Пақ!","Тарс!"],["🚗","Поехали!","Ketdik!","Go, go!","Рафтем!","Кеттік!"],["🦋","Вверх!","Yuqoriga!","Up!","Боло!","Жоғары!"],["⛵","Плывём!","Suzdik!","Sail!","Шино кардем!","Жүздік!"]],
 say:[["","Раз, два…","Bir, ikki…","One, two…","Як, ду…","Бір, екі…"],["","Тук-тук! Кто там?","Taq-taq! Kim u?","Knock knock! Who is there?","Тақ-тақ! Кӣ он ҷо?","Тық-тық! Бұл кім?"],["","Молодец!","Barakalla!","Well done!","Офарин!","Жарайсың!"],["","Ух ты!","Voy, zo‘r!","Wow!","Оҳо!","Керемет!"],["","Да!","Ha!","Yes!","Ҳа!","Иә!"]]
};
/* ---------- игры: ключ, значок, цвет, название, что делать без телефона ---------- */
var G = [
 ["k-anim","echo","anim","🐮","#ff9d5c",["Кто как говорит","Kim qanday gapiradi","Animal sounds","Кӣ чӣ хел садо мекунад","Кім қалай дыбыстайды"],["Походите по дому как зверята: коровка мычит, киса мяукает.","Uyda hayvonlar kabi yuring: sigir mo‘raydi, mushuk miyovlaydi.","Walk around like animals: moo like a cow, meow like a cat.","Дар хона мисли ҳайвонҳо гардед: гов му мегӯяд, гурба мяу.","Үйде аңдарша жүріңіздер: сиыр мөңірейді, мысық мияулайды."]],
 ["k-snd","echo","snd","🚗","#4a8cff",["Би-би и бум-бум","Bi-bip va bum-bum","Beep and boom","Би-бип ва бум-бум","Би-бип пен бум-бум"],["Покатайте машинку: «би-би!». Уроните мягкую игрушку: «бах!».","Mashinachani yurgizing: «bi-bip!». Yumshoq o‘yinchoqni tushiring: «paq!».","Roll a toy car: “beep beep!” Drop a soft toy: “boom!”","Мошинчаро ронед: «би-бип!». Бозичаи мулоимро партоед: «пақ!».","Машинаны жүргізіңіз: «би-бип!». Жұмсақ ойыншықты түсіріңіз: «тарс!»."]],
 ["k-word","echo","word","👩","#e0559a",["Первые слова","Birinchi so‘zlar","First words","Калимаҳои аввал","Алғашқы сөздер"],["Найдите дома мяч, хлеб и воду. Называйте одним словом и ждите.","Uydan to‘p, non va suvni toping. Bir so‘z bilan ayting va kuting.","Find a ball, bread and water at home. Say one word and wait.","Дар хона тӯб, нон ва обро ёбед. Бо як калима гӯед ва интизор шавед.","Үйден доп, нан, су табыңыз. Бір сөзбен атап, күтіңіз."]],
 ["k-act","echo","act","👏","#1fa3a3",["Повтори за Фоксом","Foksdan keyin takrorla","Copy Fox","Аз паси Фокс такрор кун","Фокстан кейін қайтала"],["Подуйте на горячий чай или на ватку, похлопайте под песенку.","Issiq choyga yoki paxtaga puflang, qo‘shiqqa qarsak chaling.","Blow on warm tea or a cotton ball, clap along to a song.","Ба чойи гарм ё пахта пуф кунед, бо суруд чапак занед.","Ыстық шайға не мақтаға үрлеңіз, әнге шапалақтаңыз."]],
 ["k-rock","go","go","🚀","#7b4fd6",["Скажи, и полетит!","Ovoz chiqar, uchadi!","Say it and it flies!","Садо барор, мепарад!","Дыбыс шығар, ұшады!"],["Качайте малыша на руках: «Раз, два…» и ждите любой звук, потом «три!».","Bolani tebrating: «Bir, ikki…» va istalgan tovushni kuting, keyin «uch!».","Swing your child: “One, two…”, wait for any sound, then “three!”","Кӯдакро алвонҷ диҳед: «Як, ду…», садоро интизор шавед, баъд «се!».","Баланы тербетіңіз: «Бір, екі…», кез келген дыбысты күтіп, «үш!» деңіз."]],
 ["k-door","door","anim","🚪","#2fbf71",["Кто там?","Kim u?","Who is there?","Кӣ он ҷо?","Бұл кім?"],["Спрячьте игрушку под платок: «Кто там?». Ждите, потом откройте вместе.","O‘yinchoqni ro‘mol ostiga yashiring: «Kim u?». Kuting, keyin birga oching.","Hide a toy under a scarf: “Who is there?” Wait, then open it together.","Бозичаро зери рӯмол пинҳон кунед: «Кӣ он ҷо?». Интизор шавед, баъд якҷоя кушоед.","Ойыншықты орамалдың астына жасырыңыз: «Бұл кім?». Күтіп, бірге ашыңыз."]],
 ["k-find","pick","find","🔎","#e8873a",["Покажи, где…","Ko‘rsat, qani…","Show me…","Нишон деҳ, куҷост…","Көрсет, қайда…"],["Спросите дома: «Где ложка? Где шапка?». Пусть принесёт.","Uyda so‘rang: «Qoshiq qani? Shapka qani?». Olib kelsin.","Ask at home: “Where is the spoon? Where is the hat?” Let them bring it.","Дар хона пурсед: «Қошуқ куҷост? Кулоҳ куҷост?». Бигзор биёрад.","Үйде сұраңыз: «Қасық қайда? Бас киім қайда?». Алып келсін."]],
 ["k-col","pick","col","🎨","#f0404f",["Цвета","Ranglar","Colours","Рангҳо","Түстер"],["Соберите вместе всё красное, что есть в комнате.","Xonadagi hamma qizil narsalarni birga yig‘ing.","Collect everything red in the room together.","Ҳамаи чизҳои сурхи хонаро якҷоя ҷамъ кунед.","Бөлмедегі қызыл заттардың бәрін бірге жинаңыз."]],
 ["k-size","pick","size","🐘","#5b6ee1",["Большой и маленький","Katta va kichkina","Big and small","Калон ва хурд","Үлкен мен кішкентай"],["Разложите носки: папины большие, твои маленькие.","Paypoqlarni ajrating: dadanikilar katta, senikilar kichkina.","Sort the socks: big ones are Dad’s, small ones are yours.","Ҷӯробҳоро ҷудо кунед: аз дада калон, аз ту хурд.","Шұлықтарды бөліңіз: папаныкі үлкен, сенікі кішкентай."]],
 ["k-cnt","count","num","🖐️","#d99a00",["Считаем до пяти","Beshgacha sanaymiz","Count to five","То панҷ мешуморем","Беске дейін санаймыз"],["Считайте вслух ступеньки и ложки на столе.","Zinalarni va stoldagi qoshiqlarni ovoz chiqarib sanang.","Count the stairs and the spoons on the table aloud.","Зинаҳо ва қошуқҳои рӯи мизро бо овоз шуморед.","Баспалдақ пен үстелдегі қасықтарды дауыстап санаңыз."]],
 ["k-pair","pair","find","🃏","#3b9a6a",["Найди пару","Juftini top","Find the pair","Ҷуфташро ёб","Жұбын тап"],["Найдите пары носков и ботинок. Назовите каждую вещь.","Paypoq va oyoq kiyim juftlarini toping. Har birini nomlang.","Match pairs of socks and shoes. Name each one.","Ҷуфти ҷӯроб ва пойафзолро ёбед. Ҳар якеро ном гиред.","Шұлық пен аяқ киімнің жұбын табыңыз. Әрқайсысын атаңыз."]]
];
var BOARD = ["k-board","board","board","💬","#8a5cf0",["Мой голос","Mening ovozim","My voice","Овози ман","Менің даусым"]];
var U = {
 name:["Малыши","Kichkintoylar","Little ones","Кӯдакони хурд","Бүлдіршіндер"],
 boardS:["Нажми, и телефон скажет за тебя","Bos, telefon sen uchun aytadi","Tap and the phone says it for you","Пахш кун, телефон ба ҷои ту мегӯяд","Бас, телефон сен үшін айтады"],
 h1:["Говорим","Gapiramiz","Let’s talk","Гап мезанем","Сөйлейміз"], h2:["Думаем","O‘ylaymiz","Let’s think","Фикр мекунем","Ойлаймыз"],
 par:["Для мамы и папы","Ota-onalar uchun","For parents","Барои модару падар","Ата-аналарға"],
 tog:["Играйте вместе: малыш учится говорить от вас, а не от телефона.","Birga o‘ynang: bola gapirishni telefondan emas, sizdan o‘rganadi.","Play together: your child learns to talk from you, not from the phone.","Якҷоя бозӣ кунед: кӯдак гап заданро аз шумо меомӯзад, на аз телефон.","Бірге ойнаңыз: бала сөйлеуді телефоннан емес, сізден үйренеді."],
 turn:["Твоя очередь!","Navbat senga!","Your turn!","Навбати ту!","Кезек сенде!"], hear:["Слушай","Eshit","Listen","Гӯш кун","Тыңда"], said:["Сказал!","Aytdi!","Said it!","Гуфт!","Айтты!"], more:["Ещё раз","Yana","Again","Боз як бор","Тағы бір рет"], tap:["Нажимай и считай","Bosib sana","Tap and count","Пахш куну шумор","Басып сана"],
 off:["А теперь без телефона","Endi telefonsiz","Now without the phone","Акнун бе телефон","Енді телефонсыз"], fin:["Готово","Tayyor","Done","Тайёр","Дайын"], next:["Ещё игра","Yana o‘yin","Another game","Боз як бозӣ","Тағы ойын"],
 mT:["Включить микрофон?","Mikrofonni yoqamizmi?","Turn the microphone on?","Микрофонро фаъол кунем?","Микрофонды қосамыз ба?"], mP:["Малыш подаст голос, и картинка оживёт. Телефон слышит только громкость: ничего не записывает и никуда не отправляет.","Bola ovoz chiqarsa, rasm jonlanadi. Telefon faqat ovoz balandligini eshitadi: hech narsa yozmaydi va yubormaydi.","When your child makes a sound, the picture comes alive. The phone only measures loudness: nothing is recorded or sent.","Кӯдак садо барорад, расм зинда мешавад. Телефон танҳо баландии садоро мешунавад: чизе сабт намекунад ва намефиристад.","Бала дыбыс шығарса, сурет тіріледі. Телефон тек дыбыс қаттылығын естиді: ештеңе жазбайды әрі жібермейді."],
 mY:["Включить","Yoqish","Turn on","Фаъол кардан","Қосу"], mN:["Без микрофона","Mikrofonsiz","Without it","Бе микрофон","Микрофонсыз"], mNo:["Микрофон недоступен. Когда малыш подаст голос, нажмите «Сказал!».","Mikrofon ishlamayapti. Bola ovoz chiqarsa, «Aytdi!» tugmasini bosing.","No microphone here. When your child makes a sound, tap “Said it!”.","Микрофон дастрас нест. Кӯдак садо барорад, «Гуфт!»-ро пахш кунед.","Микрофон қолжетімсіз. Бала дыбыс шығарса, «Айтты!» дегенді басыңыз."], mic:["Картинки слышат голос","Rasmlar ovozni eshitadi","Pictures hear the voice","Расмҳо овозро мешунаванд","Суреттер дауысты естиді"],
 noV:["На этом телефоне нет голоса для этого языка. Говорите слова сами или запишите свой голос: малышу он дороже.","Bu telefonda o‘zbekcha ovoz yo‘q. So‘zlarni o‘zingiz ayting yoki ovozingizni yozing: bola uchun u qadrliroq.","This phone has no voice for this language. Say the words yourself or record your own voice.","Дар ин телефон овози тоҷикӣ нест. Калимаҳоро худатон гӯед ё овозатонро сабт кунед: барои кӯдак он азизтар аст.","Бұл телефонда қазақша дауыс жоқ. Сөздерді өзіңіз айтыңыз немесе даусыңызды жазыңыз: балаға ол жақынырақ."],
 rec:["Записать своим голосом","O‘z ovozingiz bilan yozish","Record your own voice","Бо овози худ сабт кардан","Өз даусыңызбен жазу"], recP:["Нажмите на микрофон, скажите слово и нажмите ещё раз. В играх малыш услышит вас. Записи остаются только на этом телефоне.","Mikrofonni bosing, so‘zni ayting va yana bosing. O‘yinlarda bola sizni eshitadi. Yozuvlar faqat shu telefonda qoladi.","Tap the microphone, say the word, tap again. Your child will hear you in the games. Recordings stay only on this phone.","Микрофонро пахш кунед, калимаро гӯед ва боз пахш кунед. Дар бозиҳо кӯдак шуморо мешунавад. Сабтҳо танҳо дар ҳамин телефон мемонанд.","Микрофонды басып, сөзді айтып, қайта басыңыз. Ойында бала сізді естиді. Жазбалар тек осы телефонда қалады."], recNo:["Записать не получилось: телефон не дал микрофон.","Yozib bo‘lmadi: telefon mikrofonga ruxsat bermadi.","Could not record: the microphone is not available.","Сабт нашуд: телефон микрофон надод.","Жазылмады: телефон микрофонға рұқсат бермеді."],
 slT:["Фокс устал и пошёл спать","Foks charchadi va uxlagani ketdi","Fox is tired and went to sleep","Фокс монда шуд ва хоб рафт","Фокс шаршап, ұйықтауға кетті"], slP:["Сегодня поиграли уже 15 минут. Дальше лучше без телефона.","Bugun 15 daqiqa o‘ynadingiz. Endi telefonsiz yaxshiroq.","You have played for 15 minutes today. It is better to go on without the phone.","Имрӯз 15 дақиқа бозӣ кардед. Акнун бе телефон беҳтар аст.","Бүгін 15 минут ойнадыңыздар. Енді телефонсыз жақсырақ."], slB:["Ещё 10 минут (для взрослых)","Yana 10 daqiqa (kattalar uchun)","10 more minutes (grown-ups)","Боз 10 дақиқа (барои калонсолон)","Тағы 10 минут (ересектерге)"],
 tT:["Как помочь заговорить","Gapirishga qanday yordam berish","How to help your child talk","Чӣ тавр ба гап задан ёрӣ диҳем","Сөйлеуге қалай көмектесеміз"],
 dT:["Когда нужен врач","Qachon shifokor kerak","When to see a doctor","Кай духтур лозим аст","Дәрігер қашан керек"], dP:["К четырём годам речь ребёнка обычно понимают даже чужие люди. Если слов мало или нет совсем, не ждите, что пройдёт само. Сначала проверьте слух у сурдолога, потом покажите ребёнка логопеду и педиатру. Идите сразу, если ребёнок потерял слова, которые уже говорил, или не откликается на голос.","To‘rt yoshga kelib bolaning gapini odatda begonalar ham tushunadi. So‘zlar kam bo‘lsa yoki umuman bo‘lmasa, o‘zi o‘tib ketishini kutmang. Avval surdologda eshitishini tekshiring, keyin logoped va pediatrga ko‘rsating. Bola oldin aytgan so‘zlarini yo‘qotsa yoki ovozga javob bermasa, darhol boring.","By four, even strangers usually understand a child’s speech. If there are few words or none, do not wait for it to pass. First have hearing tested by an audiologist, then see a speech therapist and a paediatrician. Go right away if your child has lost words they used to say or does not respond to voices.","Дар чорсолагӣ гапи кӯдакро одатан бегонаҳо ҳам мефаҳманд. Агар калима кам бошад ё тамоман набошад, интизор нашавед, ки худаш мегузарад. Аввал шунавоиро назди сурдолог санҷед, баъд ба логопед ва педиатр нишон диҳед. Агар кӯдак калимаҳои пештар гуфтаашро гум кунад ё ба овоз ҷавоб надиҳад, фавран равед.","Төрт жаста баланың сөзін әдетте бөтен адамдар да түсінеді. Сөз аз болса не мүлде болмаса, өзі өтіп кетер деп күтпеңіз. Алдымен сурдологта есту қабілетін тексертіңіз, содан кейін логопед пен педиатрға көрсетіңіз. Бала бұрын айтқан сөздерін жоғалтса немесе дауысқа жауап бермесе, бірден барыңыз."],
 src:["Советы составлены по материалам ASHA, Nemours KidsHealth и Канадского педиатрического общества. Приложение не лечит и не заменяет специалиста.","Maslahatlar ASHA, Nemours KidsHealth va Kanada pediatrlar jamiyati materiallari asosida. Ilova davolamaydi va mutaxassis o‘rnini bosmaydi.","Based on materials from ASHA, Nemours KidsHealth and the Canadian Paediatric Society. The app is not a treatment and does not replace a specialist.","Маслиҳатҳо аз рӯи маводи ASHA, Nemours KidsHealth ва Ҷамъияти педиатрҳои Канада. Барнома табобат намекунад ва ҷои мутахассисро намегирад.","Кеңестер ASHA, Nemours KidsHealth және Канада педиатрлар қоғамының материалдарынан алынды. Қолданба емдемейді және маманды алмастырмайды."],
 wT:["Слова, которые уже говорит","Bola aytayotgan so‘zlar","Words your child says","Калимаҳое, ки аллакай мегӯяд","Бала айтып жүрген сөздер"], wP:["Записывайте и звуки: «му» и «би» тоже считаются. Покажите список логопеду.","Tovushlarni ham yozing: «mu» va «bi» ham hisob. Ro‘yxatni logopedga ko‘rsating.","Write sounds too: “moo” and “beep” count. Show the list to the speech therapist.","Садоҳоро ҳам нависед: «му» ва «би» ҳам ҳисоб аст. Рӯйхатро ба логопед нишон диҳед.","Дыбыстарды да жазыңыз: «мө» мен «би» де есепке кіреді. Тізімді логопедке көрсетіңіз."], wA:["Новое слово или звук","Yangi so‘z yoki tovush","New word or sound","Калима ё садои нав","Жаңа сөз не дыбыс"]
};
var TIPS = [
 ["⏳",["Скажите слово и замолчите на 5 секунд. Смотрите на малыша и ждите. Эта пауза и есть приглашение ответить.","So‘zni ayting va 5 soniya jim turing. Bolaga qarab kuting. Shu pauza javobga taklifdir.","Say a word, then stay quiet for 5 seconds. Look at your child and wait. The pause is the invitation.","Калимаро гӯед ва 5 сония хомӯш бошед. Ба кӯдак нигоҳ карда интизор шавед. Ҳамин танаффус даъват ба ҷавоб аст.","Сөзді айтып, 5 секунд үндемеңіз. Балаға қарап күтіңіз. Осы үзіліс жауапқа шақырады."]],
 ["🎉",["Любой звук уже ответ. Обрадуйтесь и повторите правильно: «Би! Да, машина, би-би!». Не просите «скажи нормально».","Har qanday tovush javobdir. Quvoning va to‘g‘ri takrorlang: «Bi! Ha, mashina, bi-bip!». «To‘g‘ri ayt» demang.","Any sound is an answer. Be glad and say it back: “Bee! Yes, a car, beep beep!” Do not ask to “say it properly”.","Ҳар садо ҷавоб аст. Шод шавед ва дуруст такрор кунед: «Би! Ҳа, мошин, би-бип!». Нагӯед «дуруст гӯй».","Кез келген дыбыс — жауап. Қуанып, дұрыстап қайталаңыз: «Би! Иә, машина, би-бип!». «Дұрыс айт» демеңіз."]],
 ["🗣️",["Говорите коротко, одним-двумя словами: «Мяч. Дай мяч». И о том, на что малыш смотрит прямо сейчас.","Qisqa gapiring, bir-ikki so‘z: «To‘p. To‘pni ber». Bola hozir qarab turgan narsa haqida ayting.","Use one or two words: “Ball. Give ball.” Talk about what your child is looking at right now.","Кӯтоҳ гап занед, як-ду калима: «Тӯб. Тӯбро деҳ». Дар бораи чизе, ки кӯдак ҳозир мебинад.","Қысқа сөйлеңіз, бір-екі сөз: «Доп. Допты бер». Бала дәл қазір қарап тұрған нәрсе туралы айтыңыз."]],
 ["🤲",["Жесты и кнопки «Мой голос» речи не мешают. В исследованиях с ними дети говорили не меньше, а чаще больше.","Imo-ishora va «Mening ovozim» tugmalari nutqqa xalaqit bermaydi. Tadqiqotlarda bolalar kam emas, ko‘pincha ko‘proq gapirgan.","Gestures and the “My voice” buttons do not hold speech back. In studies children spoke no less, and often more.","Имову ишора ва тугмаҳои «Овози ман» ба нутқ халал намерасонанд. Дар таҳқиқотҳо кӯдакон камтар не, аксар бештар гап задаанд.","Ым-ишара мен «Менің даусым» батырмалары сөйлеуге кедергі емес. Зерттеулерде балалар аз емес, көбіне көбірек сөйлеген."]],
 ["📵",["Экран до часа в день, и лучше по 10 минут рядом с вами. Телевизор фоном выключайте: он мешает слышать речь.","Ekran kuniga bir soatgacha, yaxshisi siz bilan 10 daqiqadan. Fondagi televizorni o‘chiring: u nutqni eshitishga xalaqit beradi.","Up to an hour of screen a day, best in 10-minute turns beside you. Turn off background TV: it gets in the way of speech.","Экран дар як рӯз то як соат, беҳтараш 10-дақиқагӣ дар паҳлуи шумо. Телевизори беҳударо хомӯш кунед.","Экран күніне бір сағатқа дейін, дұрысы қасыңызда 10 минуттан. Босқа қосулы теледидарды өшіріңіз."]]
];
function u(k){ return U[k][L()]; }
function w(x){ return x[1 + L()]; }
function g(id){ return id === BOARD[0] ? BOARD : G.filter(function(x){ return x[0] === id; })[0]; }
function wait(ms){ return new Promise(function(r){ setTimeout(function(){ Away.back(r); }, ms); }); }
function mix(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* ---------- голос взрослого: записи в IndexedDB, проигрываем через AudioContext ---------- */
var AC = null, V = {}, db = null, src = null;
function ctx(){ if (!AC) Away.ctx(function(c){ AC = c; }); if (AC && AC.state !== "running") AC.resume().catch(function(){}); return AC; }
document.addEventListener("pointerdown", function(){ if (app && /kid/.test(app.className)) ctx(); }, true);
function open(){ try { var r = indexedDB.open("hfkid", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("v"); }; r.onsuccess = function(){ db = r.result; var c = db.transaction("v").objectStore("v").openCursor(); c.onsuccess = function(){ var k = c.result; if (k){ V[k.key] = k.value; k.continue(); } }; }; r.onerror = function(e){ e.preventDefault(); }; } catch(e){} }
function put(k, b){ if (b) V[k] = b; else delete V[k]; try { var s = db.transaction("v", "readwrite").objectStore("v"); if (b) s.put(b, k); else s.delete(k); } catch(e){} }
/* ключ записи: язык и само слово, поэтому «мяч» записывают один раз для всех игр */
function vk(x){ return lang() + ":" + w(x).toLowerCase(); }
function clip(buf){ var c = ctx(); if (!c) return Promise.resolve(false); return new Promise(function(ok){ c.decodeAudioData(buf.slice(0), function(b){ stopClip(); var s = src = c.createBufferSource(), d = b.getChannelData(0), p = .05; for (var i = 0; i < d.length; i += 16) p = Math.max(p, Math.abs(d[i])); var v = c.createGain(); v.gain.value = Math.min(6, .9 / p); s.buffer = b; s.connect(v); v.connect(c.destination); Live.talk(true); var end = function(){ Live.talk(false); ok(true); }; s.onended = end; s.start(); setTimeout(end, b.duration * 1000 + 400); }, function(){ ok(false); }); }); }
function stopClip(){ if (src) try { src.stop(); } catch(e){} src = null; }
/* сказать слово: запись взрослого, иначе голос телефона, иначе тишина, чтобы слово прочитал взрослый */
function say(x, text){
  return talk(x, text).then(function(){ return null; });
}
/* корова мычит сама: сначала кто это, потом настоящий звук. still: только звук */
function live(x, still){
  var id = window.Vox ? Vox.of(x[0]) : "", nm = id && D.nm.filter(function(n){ return n[0] === id; })[0]; if (!nm || !S.snd) return say(x);
  stopClip(); var t0 = V[vk(x)] ? say(x) : Promise.resolve(), l = []; if (!V[vk(x)] && !still && A.H.canSay(lang(), w(nm))) l.push([lang(), w(nm), 1.15]); l.push(["snd", id]);
  return t0.then(function(){ return Promise.race([new Promise(function(ok){ A.H.say(l, ok); }), wait(7000 + A.H.busy())]); });
}
function talk(x, text){
  if (!S.snd) return wait(700); A.H.hush(); stopClip(); var r = V[vk(x)];
  if (r) return clip(r).then(function(ok){ return ok ? null : wait(800); });
  text = text || w(x); if (!A.H.canSay(lang(), text)) return wait(1300);
  return Promise.race([new Promise(function(ok){ A.H.say([[lang(), text, 1.15]], ok); }), wait(1900 + text.length * 170 + A.H.busy())]);
}

/* ---------- слышим голос: только громкость, без записи ---------- */
var ms = null;
function micOff(){ if (ms){ ms.getTracks().forEach(function(t){ t.stop(); }); ms = null; } }
function micCan(){ return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
/* ждёт до t мс; lev(0..1) для кружка; ответ true, если малыш подал голос. alive() прерывает ожидание */
function listen(t, lev, alive, hold){
  if (S.kmic !== 1 || !micCan()) return wait(t).then(function(){ return false; });
  if (Away.on) return wait(0).then(function(){ return listen(t, lev, alive, hold); });
  return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:false, autoGainControl:true}}).then(function(s){
    micOff(); ms = s; if (!alive()){ micOff(); return false; }
    var c = ctx(), an = c.createAnalyser(), b = new Float32Array(an.fftSize = 1024), n = c.createMediaStreamSource(s), t0 = Date.now(), fl = .008, on = 0, last = t0; n.connect(an);
    return new Promise(function(ok){
      (function look(){
        var now = Date.now(), q = 0; if (!alive() || now - t0 > t){ n.disconnect(); micOff(); lev(0); ok(false); return; }
        an.getFloatTimeDomainData(b); for (var i = 0; i < b.length; i++) q += b[i] * b[i]; q = Math.sqrt(q / b.length);
        /* первые 300 мс узнаём шум комнаты; дальше голосом считается то, что заметно громче */
        if (now - t0 < 300) fl = Math.max(fl, Math.min(.03, q)); else { var v = q > Math.max(.018, fl * 2.2); lev(Math.min(1, q * 7)); on = v ? on + now - last : Math.max(0, on - (now - last) / 3); if (hold && v) hold(now - last, Math.min(1, q * 7)); if (!hold && on > 170){ n.disconnect(); micOff(); lev(0); ok(true); return; } }
        last = now; setTimeout(look, 50);
      })();
    });
  }).catch(function(){ S.kmic = 0; A.save(); A.toast(u("mNo")); return wait(1500).then(function(){ return false; }); });
}
function modal(h){ var d = document.createElement("div"); d.className = "modal"; d.innerHTML = '<div class="mbox" data-nt="1">' + h + '</div>'; document.body.appendChild(d); return d; }
/* один раз спрашиваем взрослого о микрофоне */
function askMic(done, force){
  if (!micCan()){ if (force) A.toast(u("mNo")); if (S.kmic === undefined){ S.kmic = 0; A.save(); } done(); return; }
  if (S.kmic !== undefined && !force){ done(); return; }
  var d = modal('<div class="kbig">🎤</div><h3>' + u("mT") + '</h3><p>' + u("mP") + '</p><button class="cta" id="my">' + u("mY") + '</button><button class="link" id="mn">' + u("mN") + '</button>');
  function end(v){ S.kmic = v; A.save(); done(); }
  d.querySelector("#mn").onclick = function(){ d.remove(); end(0); };
  d.querySelector("#my").onclick = function(){ d.remove(); A.H.gate(function(){ navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){ s.getTracks().forEach(function(t){ t.stop(); }); end(1); }).catch(function(){ A.toast(u("mNo")); end(0); }); }, function(){ end(0); }); };
}

/* ---------- 15 минут в день ---------- */
var LIM = 900;
function used(){ var k = new Date().toDateString(); if (!S.kd || S.kd.k !== k) S.kd = {k:k, s:0, x:0}; return S.kd; }
setInterval(function(){ if (!app || document.hidden || !/kidg/.test(app.className)) return; used().s += 5; A.save(); }, 5000);
function tired(){ var d = used(); return d.s >= LIM + d.x; }
function sleep(){
  var x = G[Math.floor(Math.random() * G.length)];
  A.screen("kid", A.top(u("name"), "home") + '<div data-nt="1"><div class="ksl"><span>🌙</span>' + Live.pup("fh") + '<i>z</i><i>z</i><i>z</i></div><h1>' + u("slT") + '</h1><p class="sub">' + u("slP") + '</p><div class="card koff"><b>' + x[3] + ' ' + u("off") + '</b><p>' + x[6][L()] + '</p></div><button class="kvo" data-k="k-board"><span>💬</span><b>' + w0(BOARD) + '</b><small>' + u("boardS") + '</small></button><button class="link" id="km">' + u("slB") + '</button></div>');
  A.wire(); tiles(); $("km").onclick = function(){ A.H.gate(function(){ var d = used(); d.x = d.s - LIM + 600; A.save(); home(); }); };
}
function w0(x){ return x[5][L()]; }

/* ---------- экран раздела ---------- */
function tiles(){ app.querySelectorAll("[data-k]").forEach(function(b){ b.onclick = function(){ Live.sfx("open"); play(b.dataset.k); }; }); }
function home(){
  micOff(); stopClip(); if (tired()){ sleep(); return; }
  function t(x){ return '<button class="kt" data-k="' + x[0] + '" style="--c:' + x[4] + '"><span>' + x[3] + '</span><b>' + w0(x) + '</b>' + (S.done[x[0]] ? '<i>⭐</i>' : "") + '</button>'; }
  A.screen("kid", A.top(u("name"), "subj") + '<div data-nt="1"><p class="ktog">👨‍👩‍👧 ' + u("tog") + '</p>' +
    '<button class="kvo" data-k="k-board"><span>💬</span><b>' + w0(BOARD) + '</b><small>' + u("boardS") + '</small></button>' +
    '<p class="lbl">' + u("h1") + '</p><div class="kgr">' + G.slice(0, 6).map(t).join("") + '</div><p class="lbl">' + u("h2") + '</p><div class="kgr">' + G.slice(6).map(t).join("") + '</div>' +
    '<button class="opt kpar" id="kp">👩‍👦 ' + u("par") + '<span class="ck">→</span></button></div>');
  A.wire(); tiles(); $("kp").onclick = tips;
}
function play(id){
  var x = g(id); if (!x){ home(); return; } HFA.setSubj("kid"); A.save();
  if (x[1] === "board"){ board(); return; } if (tired()){ sleep(); return; }
  var run = {echo:echo, door:echo, go:fly, pick:pick, count:count, pair:pair}[x[1]];
  if (/echo|door|go/.test(x[1])) askMic(function(){ run(x); }); else run(x);
}
/* общий экран игры */
var gen = 0;
function frame(x, n, all, body, foot){
  var my = ++gen; A.screen("game kidg", '<div class="kbar"><button class="back" data-back="map" aria-label="←">←</button><span class="kdots">' + Array(all).fill(0).map(function(_, i){ return '<i class="' + (i < n ? "on" : i === n ? "cur" : "") + '"></i>'; }).join("") + '</span><span class="sp"></span></div><div id="kg" data-nt="1" style="--c:' + x[4] + '">' + body + '</div><div class="kft" data-nt="1">' + (foot || "") + '</div>');
  app.querySelector("[data-back]").onclick = function(){ gen++; micOff(); stopClip(); A.H.hush(); home(); };
  return function(){ return my === gen && !!$("kg"); };
}
function ear(){ return '<div class="kear" id="ke"><span class="rg"></span><img src="img/face_fox.webp" alt=""><b id="kht">' + u("hear") + '</b></div><div class="kbt"><button class="kb2" id="kr" aria-label="🔊">🔊</button><button class="kb1" id="ks">👍 ' + u("said") + '</button></div>'; }
function lev(v){ var e = $("ke"); if (e) e.style.setProperty("--v", v.toFixed(2)); }
function turn(on){ var e = $("ke"); if (!e) return; e.classList.toggle("on", on); $("kht").textContent = u(on ? "turn" : "hear"); }
function yay(el, e, q){ Live.sfx("ok"); if (el) Live.burstAt(el, [e || "⭐", "✨", "💛"], 12, 130); }
function pr(){ return D.say[2 + Math.floor(Math.random() * 3)]; }

/* «скажи за мной» и «кто там?»: слово, тишина, любой звук оживляет картинку */
function echo(x){
  var door = x[1] === "door", Q = mix(D[x[2]]).slice(0, 6), n = 0;
  (async function step(){
    if (n >= Q.length){ fin(x); return; }
    var q = Q[n], alive = frame(x, n, Q.length, '<button class="kpic' + (door ? " dr" : "") + '" id="kc"><span class="em ' + Live.move(q[0]) + '">' + (door ? "🚪" : q[0]) + '</span></button><p class="kw" id="kw">' + w(door ? D.say[1] : q) + '</p>', ear());
    var hit = null, got = new Promise(function(r){ hit = r; }), ph = 0, first = door ? D.say[1] : q;
    $("ks").onclick = function(){ hit(true); }; $("kr").onclick = $("kc").onclick = function(){ if (ph === 1) return; Live.act($("kc"), "hop"); if (ph === 0) (door ? say : live)(first); };
    await wait(350); if (!alive()) return;
    var ok = false;
    for (var i = 0; i < 2 && !ok; i++){
      ph = 1; turn(false); Live.act($("kc"), "hop"); await (door ? say : live)(first); if (!alive()) return;
      await wait(250); if (!alive()) return; ph = 0; turn(true);
      ok = await Promise.race([got, listen(S.kmic === 1 ? 6500 : 9000, lev, function(){ return alive() && ph === 0 && !ok; })]); if (!alive()) return;
    }
    ph = 1; var hd = ok; ok = true; micOff(); turn(false); $("ks").disabled = true;
    if (door){ $("kc").classList.add("op"); await wait(380); if (!alive()) return; $("kc").querySelector(".em").textContent = q[0]; $("kw").textContent = w(q); }
    if (hd){ $("kc").classList.add("yes"); yay($("kc"), q[0]); } await live(q, !door); if (!alive()) return; await wait(300); if (!alive()) return;
    if (hd && n % 2) await say(pr()); if (!alive()) return; await wait(700); if (!alive()) return; n++; step();
  })();
}
/* голос двигает картинку: чем дольше звук, тем выше */
var MV = {"🚀":function(p){ return "translateY(" + (-p * 210) + "px)"; }, "🎈":function(p){ return "scale(" + (.6 + p * 1.1) + ")"; }, "🚗":function(p){ return "translateX(" + (p * 220 - 110) + "px) scaleX(-1)"; }, "🦋":function(p){ return "translate(" + Math.sin(p * 9) * 50 + "px," + (-p * 190) + "px)"; }, "⛵":function(p){ return "translateX(" + (110 - p * 220) + "px) rotate(" + Math.sin(p * 20) * 6 + "deg)"; }};
function fly(x){
  var Q = D.go, n = 0;
  (async function step(){
    if (n >= Q.length){ fin(x); return; }
    var q = Q[n], p = 0, alive = frame(x, n, Q.length, '<div class="ksky' + (q[0] === "⛵" ? " sea" : "") + '"><span id="kc">' + q[0] + '</span></div><p class="kw" id="kw">' + w(D.say[0]) + '</p>', ear());
    var win = null, done = new Promise(function(r){ win = r; }), over = false;
    function set(d){ if (over || !alive()) return; p = Math.min(1, p + d); $("kc").style.transform = MV[q[0]](p); if (p >= 1){ over = true; win(); } }
    set(0); $("ks").onclick = function(){ Live.sfx("pop"); set(.34); }; $("kr").onclick = function(){ if (!busy) say(D.say[0]); };
    var busy = true; await wait(350); if (!alive()) return;
    for (var i = 0; i < 3 && !over; i++){
      busy = true; turn(false); await Promise.race([say(D.say[0]), done]); if (!alive()) return; busy = false; if (over) break; turn(true);
      await Promise.race([done, listen(6000, lev, function(){ return alive() && !over; }, function(dt, v){ set(dt / 1500 * (.6 + v)); })]); if (!alive()) return;
      if (!over) set(Math.max(0, .3 * (i + 1) - p));
    }
    over = true; micOff(); $("kc").style.transform = MV[q[0]](1); turn(false); $("kw").textContent = w(q); yay($("kc"), q[0]); $("kc").classList.add("bye"); await say(q); if (!alive()) return; if (S.snd && Vox.of(q[0]) && /pop|car/.test(Vox.of(q[0]))) await Promise.race([Vox.snd(Vox.of(q[0])), wait(2500)]); if (!alive()) return; await wait(800); if (!alive()) return; n++; step();
  })();
}

/* ---------- «покажи, где» ---------- */
/* «Где кошка?» на языках с артиклем: в словах «Малышей» артикль есть не у всех */
function the(a, l){
  if (l === "ar") return /^ال/.test(a) ? a : "ال" + a;
  if (l === "fr") return /^(le|la|les) |^l’/.test(a) ? a : /^[aeiouhéèêœ]/i.test(a) ? "l’" + a : (/^(pomme|banane)$/.test(a) ? "la " : "le ") + a;
  if (l === "es") return /^(el|la|los|las) /.test(a) ? a : (a === "manzana" ? "la " : "el ") + a;
  return /^[oa]s? /.test(a) ? a : (/^(maçã|banana)$/.test(a) ? "a " : "o ") + a;
}
var QS = [function(a){ return "Где " + a + "?"; }, function(a){ return a + " qani?"; }, function(a, c){ return "Where is the " + a + (c ? " one" : "") + "?"; }, function(a){ return a + " куҷост?"; }, function(a){ return a + " қайда?"; }, function(a){ return "أين " + the(a, "ar") + "؟"; }, function(a){ return "Où est " + the(a, "fr") + " ?"; }, function(a){ return "¿Dónde está " + the(a, "es") + "?"; }, function(a){ return "Onde está " + the(a, "pt") + "?"; }],
    IS = [function(a){ return "Это " + a + "."; }, function(a){ return "Bu " + a.toLowerCase() + "."; }, function(a, c){ return "This is the " + a + (c ? " one" : "") + "."; }, function(a){ return "Ин " + a.toLowerCase() + "."; }, function(a){ return "Бұл " + a.toLowerCase() + "."; }, function(a){ return (/ة$|شمس$/.test(a) ? "هذه هي " : "هذا هو ") + the(a, "ar") + "."; }, function(a){ return "C’est " + the(a, "fr") + "."; }, function(a){ return "Es " + the(a, "es") + "."; }, function(a){ return "É " + the(a, "pt") + "."; }];
var BIG = ["🐻","⚽","🐘","🎁","🐰","🍩","🚌"];
function ball(c){ return '<svg viewBox="0 0 60 78" class="kbl"><path d="M30 60q-5 8 0 16" fill="none" stroke="#7a86a8" stroke-width="2"/><path d="M30 3C48 3 57 16 57 30C57 46 42 58 30 60C18 58 3 46 3 30C3 16 12 3 30 3Z" fill="' + c + '" stroke="#0002" stroke-width="1.5"/><path d="M25 60h10l-5 -6z" fill="' + c + '" stroke="#0002"/><ellipse cx="20" cy="20" rx="6" ry="9" fill="#fff" opacity=".5" transform="rotate(24 20 20)"/></svg>'; }
function pick(x){
  var k = x[2], n = 0, all = 6, Q = k === "size" ? mix([0,1,0,1,0,1]).map(function(i){ return D.size[i]; }) : k === "col" ? mix(D.col.slice(0, 4)).concat(mix(D.col.slice(4))).slice(0, 6) : mix(D[k]).slice(0, all), it = mix(BIG);
  (function step(){
    if (n >= all){ fin(x); return; }
    var q = Q[n], op = k === "size" ? mix(D.size) : mix([q].concat(mix(D[k].filter(function(o){ return o !== q; })).slice(0, n < 2 ? 1 : 2))), lock = true, bad = 0, c = k !== "find";
    function qs(){ return QS[L()](w(q), c); }
    var alive = frame(x, n, all, '<button class="kq" id="kr">🔊 <b>' + qs() + '</b></button><div class="kop n' + op.length + '">' + op.map(function(o, i){ return '<button data-o="' + i + '" class="' + (k === "size" && o === D.size[1] ? "sm" : "") + '">' + (k === "col" ? ball(o[0]) : '<span>' + (k === "size" ? it[n] : o[0]) + '</span>') + '</button>'; }).join("") + '</div>');
    $("kr").onclick = function(){ say(q, qs()); };
    app.querySelectorAll("[data-o]").forEach(function(b){ b.onclick = async function(){
      if (lock) return; var o = op[+b.dataset.o];
      if (o === q){ lock = true; b.classList.add("yes"); yay(b); await say(q, IS[L()](w(q), c)); if (!alive()) return; await wait(700); if (!alive()) return; n++; step(); return; }
      bad++; Live.sfx("pop"); Live.act(b, "shy"); lock = true; await say(o, IS[L()](w(o), c)); if (!alive()) return; if (bad > 1) app.querySelectorAll("[data-o]").forEach(function(z){ if (op[+z.dataset.o] === q) z.classList.add("tip"); }); await wait(200); if (!alive()) return; lock = false; say(q, qs());
    }; });
    setTimeout(function(){ if (!alive()) return; lock = false; say(q, qs()); }, 350);
  })();
}
/* ---------- считаем ---------- */
function count(x){
  var N = [2,3,3,4,5], n = 0, E = mix(["🍎","🐥","⭐","🍓","🐟","🎈","🧁"]);
  (function step(){
    if (n >= N.length){ fin(x); return; }
    var c = 0, lock = false, alive = frame(x, n, N.length, '<p class="kw sm">👆 ' + u("tap") + '</p><div class="kcn">' + Array(N[n]).fill(0).map(function(_, i){ return '<button data-o="' + i + '" class="' + Live.move(E[n]) + '">' + E[n] + '</button>'; }).join("") + '</div><p class="knum" id="kw">&nbsp;</p>');
    app.querySelectorAll("[data-o]").forEach(function(b){ b.onclick = async function(){
      if (lock || b.classList.contains("on")) return; c++; b.classList.add("on"); b.dataset.n = c; $("kw").textContent = c; Live.sfx("pop"); Live.act(b, "hop"); var last = c === N[n]; if (last) lock = true;
      await say(D.num[c - 1]); if (!last || !alive()) return; yay($("kw")); await wait(250); if (!alive()) return; await say(pr()); if (!alive()) return; await wait(700); if (!alive()) return; n++; step();
    }; });
  })();
}
/* ---------- пары ---------- */
function pair(x){
  var P = [2,3,3], n = 0, W = mix(D.find);
  (function step(){
    if (n >= P.length){ fin(x); return; }
    var S1 = W.splice(0, P[n]), C = mix(S1.concat(S1)), op = null, left = P[n], lock = false;
    var alive = frame(x, n, P.length, '<div class="kpr n' + C.length + '">' + C.map(function(o, i){ return '<button data-o="' + i + '"><span class="bk">🦊</span><span class="fr">' + o[0] + '</span></button>'; }).join("") + '</div><p class="kw" id="kw">&nbsp;</p>');
    app.querySelectorAll("[data-o]").forEach(function(b){ b.onclick = async function(){
      if (lock || b.classList.contains("on")) return; var o = C[+b.dataset.o]; b.classList.add("on"); Live.sfx("tap"); $("kw").textContent = w(o); var a = op;
      if (!a){ op = b; say(o); return; }
      lock = true; op = null; await say(o); if (!alive()) return;
      if (C[+a.dataset.o] === o){ a.classList.add("yes"); b.classList.add("yes"); yay(b, o[0]); left--; if (!left){ await wait(900); if (!alive()) return; n++; step(); return; } }
      else { await wait(700); if (!alive()) return; a.classList.remove("on"); b.classList.remove("on"); }
      lock = false;
    }; });
  })();
}
/* ---------- «Мой голос»: кнопки, которые говорят за ребёнка ---------- */
function board(){
  gen++; micOff(); A.screen("kid kbd", A.top(w0(BOARD), "map") + '<div class="kbo" data-nt="1">' + D.board.map(function(o, i){ return '<button data-o="' + i + '"><span>' + o[0] + '</span><b>' + w(o) + '</b></button>'; }).join("") + '</div>' + (A.H.canSay(lang()) ? "" : '<p class="sub sm" data-nt="1">' + u("noV") + '</p>'));
  Live.music(false); A.wire(); app.querySelectorAll("[data-o]").forEach(function(b){ b.onclick = function(){ app.querySelectorAll(".sel").forEach(function(z){ z.classList.remove("sel"); }); b.classList.add("sel"); Live.act(b, "hop"); say(D.board[+b.dataset.o]); }; });
}
/* ---------- конец игры: занятие без телефона ---------- */
function fin(x){
  gen++; var nw = !S.done[x[0]]; S.done[x[0]] = {stars:3, pct:100, at:Date.now()}; S.stars += nw ? 10 : 3; S.coins += 5; W.track("lesson"); if (nw) W.track("fresh"); A.save();
  A.screen("reward kidf", '<div data-nt="1"><div class="duo win"><img class="em big" src="' + Live.hpic("h_excited") + '" alt="">' + Live.pup("fw") + '</div><h1 class="ribbon">' + w(D.say[2]) + '</h1><p class="big">⭐ +' + (nw ? 10 : 3) + ' &nbsp; 🪙 +5</p><div class="card koff"><b>🏡 ' + u("off") + '</b><p>' + x[6][L()] + '</p></div><button class="cta" id="ok">' + u("fin") + '</button><button class="link" id="ag">↻ ' + u("more") + '</button></div>');
  Live.sfx("win"); Live.confetti(); if (S.snd) A.H.praise(lang(), w(D.say[2]), true); $("ok").onclick = home; $("ag").onclick = function(){ play(x[0]); };
}

/* ---------- для мамы и папы ---------- */
function tips(){
  gen++; S.kw = S.kw || []; var v = A.H.canSay(lang());
  A.screen("par", A.top(u("par"), "map") + '<div data-nt="1"><div class="card ktp"><b>' + u("tT") + '</b>' + TIPS.map(function(t){ return '<p><span>' + t[0] + '</span>' + t[1][L()] + '</p>'; }).join("") + '</div>' +
    '<div class="card kdoc"><b>🩺 ' + u("dT") + '</b><p>' + u("dP") + '</p><small>' + u("src") + '</small></div>' +
    '<div class="card"><b>📒 ' + u("wT") + ': ' + S.kw.length + '</b><p class="sub sm">' + u("wP") + '</p><div class="rw kwl">' + S.kw.map(function(o, i){ return '<button data-d="' + i + '">' + A.esc(o.w) + ' <i>×</i></button>'; }).join("") + '</div><div class="kad"><input id="kn" maxlength="30" data-nt="1" autocomplete="off" placeholder="' + u("wA") + '"><button id="ka" aria-label="+">+</button></div></div>' +
    '<div class="card"><button class="tog' + (S.kmic === 1 ? " on" : "") + '" role="switch" aria-checked="' + (S.kmic === 1) + '" id="kmi">' + u("mic") + '<i></i></button>' + (v ? "" : '<p class="sub sm">' + u("noV") + '</p>') + '<button class="opt" id="kre">🎙️ ' + u("rec") + '<span class="ck">→</span></button></div></div>');
  A.wire(); function again(){ var y = scrollY; tips(); window.scrollTo(0, y); }
  $("ka").onclick = function(){ var t = $("kn").value.trim(); if (!t) return; if (!S.kw.some(function(o){ return o.w.toLowerCase() === t.toLowerCase(); })) S.kw.push({w:t, d:Date.now()}); A.save(); Live.sfx("ok"); again(); };
  $("kn").onkeydown = function(e){ if (e.key === "Enter") $("ka").click(); };
  app.querySelectorAll("[data-d]").forEach(function(b){ b.onclick = function(){ S.kw.splice(+b.dataset.d, 1); A.save(); again(); }; });
  $("kmi").onclick = function(){ if (S.kmic === 1){ S.kmic = 0; A.save(); again(); } else askMic(again, true); };
  $("kre").onclick = function(){ A.H.gate(function(){ record("word"); }); };
}
var RD = ["word","board","anim","snd","act","find","num","say"];
function record(tab){
  gen++; var mr = null, st = null, cur = null;
  A.screen("par", A.top("🎙️", "x") + '<div data-nt="1"><h1 class="h2">' + u("rec") + '</h1><p class="sub sm">' + u("recP") + '</p><div class="tabs ktabs">' + RD.map(function(k){ return '<button data-t="' + k + '" class="' + (k === tab ? "on" : "") + '">' + ({say:"👍",num:"5️⃣"}[k] || D[k][0][0]) + '</button>'; }).join("") + '</div>' +
    D[tab].map(function(o, i){ var h = V[vk(o)]; return '<div class="krr" data-i="' + i + '"><span>' + (o[0] || "💬") + '</span><b>' + w(o) + '</b>' + (h ? '<button data-a="play" aria-label="▶">▶</button><button data-a="del" aria-label="🗑">🗑</button>' : "") + '<button data-a="rec" class="r" aria-label="🎙">🎙️</button></div>'; }).join("") + '</div>');
  function off(){ if (st) st.getTracks().forEach(function(t){ t.stop(); }); st = null; mr = null; cur = null; }
  function again(){ var y = scrollY; record(tab); window.scrollTo(0, y); }
  app.querySelector("[data-back]").onclick = function(){ if (mr){ mr.onstop = null; try { mr.stop(); } catch(e){} } off(); tips(); };
  app.querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ if (mr){ mr.onstop = null; try { mr.stop(); } catch(e){} } off(); record(b.dataset.t); }; });
  app.querySelectorAll(".krr button").forEach(function(b){ b.onclick = function(){
    var o = D[tab][+b.parentNode.dataset.i], k = vk(o);
    if (b.dataset.a === "play"){ stopClip(); clip(V[k]); return; } if (b.dataset.a === "del"){ put(k, null); again(); return; }
    if (cur){ if (cur === b && mr && mr.state === "recording") mr.stop(); return; }
    if (!micCan() || !window.MediaRecorder){ A.toast(u("recNo")); return; }
    cur = b; A.H.hush(); navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
      if (cur !== b || !b.isConnected){ s.getTracks().forEach(function(t){ t.stop(); }); return; }
      st = s; var p = []; mr = new MediaRecorder(s); mr.ondataavailable = function(e){ if (e.data.size) p.push(e.data); };
      mr.onstop = function(){ var bl = new Blob(p); off(); bl.arrayBuffer().then(function(f){ if (f.byteLength > 200) put(k, f); if (b.isConnected) again(); }); };
      mr.start(); b.classList.add("on"); b.textContent = "⏹"; var me = mr; setTimeout(function(){ if (mr === me && me.state === "recording") me.stop(); }, 5000);
    }).catch(function(){ off(); A.toast(u("recNo")); });
  }; });
}
/* «Сбросить прогресс» стирает дневник слов и записи голоса */
function forget(){ ["kw","kd","kmic"].forEach(function(k){ delete S[k]; }); V = {}; try { db.transaction("v", "readwrite").objectStore("v").clear(); } catch(e){} }
Away.hide(micOff);
window.KID = [{id:"kid", ic:"🧸", c:"#ff8a5c", t:{ru:"Малыши", uz:"Kichkintoylar", en:"Little ones"}, s:{ru:"Первые звуки и слова", uz:"Birinchi tovush va so‘zlar", en:"First sounds and words"}, L:G.map(function(x){ return {id:x[0], k:"kid", t:{ru:x[5][0], uz:x[5][1], en:x[5][2]}}; })}];
window.Kid = {li:L, init:function(a){ A = a; S = a.S; app = a.app; open(); }, home:home, play:play, tips:tips, forget:forget, D:D, G:G, U:U, TIPS:TIPS, LIM:LIM};
})();
