/* Hadija & Fox Academy — «Мой мир», достижения, задания дня, раздел для родителей */
(function(){
"use strict";
var A, S;
var TX = {
 ru:{room:"Дом", yard:"Сад", shop:"Магазин", mine:"Стоит", box:"В коробке", put:"Убрано в коробку", shall:"Всё", sht:"Игрушки", sha:"Звери", shp:"Растения", shm:"Музыка и наука", shh:"Для дома", boxT:"Нажми на свою вещь в магазине, и она спрячется в коробку. Нажми ещё раз, и вернётся.", sit:"Подержи Hadija или Fox пальцем и посади на диван!", grr:"Дом стал больше: {t}!", grg:"Сад стал больше: {t}!", lk:"Осталось уроков: {n}", gru:"Открыто: {t}!", up:"Второй этаж", dn1:"Первый этаж", upq:"Наверху спальня, а дальше ещё 4 комнаты.", opn:"Открыть за {n} 🪙", mv:"Донеси вещь до кнопки 1 или 2, и она переедет на этот этаж.", lkB:"К урокам", lft:"Левее", rgt:"Правее", drag:"Двигай предметы пальцем. Нажми, и они оживут! Листай в стороны, там ещё есть место.", few:"Нужно ещё {n} 🪙. Монеты дают за уроки!", bought:"Новая вещь в твоём мире!",
     got:"Открыто", newA:"Новое достижение: {t}", dayT:"Выполни все задания и открой сундук", toon:"Посмотри мультик дня и ответь на вопрос", take:"Забрать", done:"Готово", chest:"Сундук дня", chestP:"Открой его, когда выполнишь все задания", chestD:"Сундук открыт! На сегодня всё, можно и отдохнуть.", open:"Открыть", week:"Дней на этой неделе: {n}", total:"Всего дней вместе: {n}. Они не сгорают, приходи, когда хочется.", wd:"ПВСЧПСВ", goT:"Начать",
     okE:"Ответь правильно в English", okM:"Реши примеры по математике", lesson:"Пройди урок", perf:"Получи 3 звезды за урок", fresh:"Пройди новый урок", rev:"Повтори слова", loot:"Подарок: {n} 🪙",
     pT:"Для родителей", age:"Класс ребёнка", less:"уроков пройдено", words:"слов знает", learn:"слов учит", wNote:"«Знает»: вспомнил слово в три разных дня. «Учит»: слово уже встречалось, Fox спросит его снова через несколько дней.", right:"ответов верно", days:"дней занятий", wk:"дней на этой неделе", hard:"Слова для повторения", none:"Пока нет: все слова даются легко.", snd:"Звуки и голос", mus:"Музыка", reset:"Сбросить прогресс", sure:"Нажмите ещё раз, чтобы стереть весь прогресс", priv:"Имя и прогресс хранятся на этом устройстве, нам они не отправляются. Если отвечать голосом в IELTS Speaking, речь превращает в текст служба Apple или Google, и голос может уйти на их серверы. В разделе «Малыши» телефон слышит только громкость, а записи голоса взрослого остаются на этом телефоне.", tip:"Прогресс по островам", lv:"уровень"},
 uz:{room:"Uy", yard:"Bog‘", shop:"Do‘kon", mine:"Turibdi", box:"Qutida", put:"Qutiga solindi", shall:"Hammasi", sht:"O‘yinchoqlar", sha:"Hayvonlar", shp:"O‘simliklar", shm:"Musiqa va fan", shh:"Uy uchun", boxT:"Do‘konda o‘z buyumingni bos, u qutiga yashirinadi. Yana bossang, qaytadi.", sit:"Hadija yoki Fox’ni barmog‘ing bilan bosib tur va divanga o‘tqaz!", grr:"Uy kattalashdi: {t}!", grg:"Bog‘ kattalashdi: {t}!", lk:"Qolgan darslar: {n}", gru:"Ochildi: {t}!", up:"Ikkinchi qavat", dn1:"Birinchi qavat", upq:"Tepada yotoqxona, keyin yana 4 ta xona bor.", opn:"{n} 🪙 ga ochish", mv:"Buyumni 1 yoki 2 tugmasiga olib bor, u shu qavatga ko‘chadi.", lkB:"Darslarga", lft:"Chapga", rgt:"O‘ngga", drag:"Buyumlarni barmog‘ing bilan sur. Bossang, ular jonlanadi! Yon tomonlarga varaqla, u yerda ham joy bor.", few:"Yana {n} 🪙 kerak. Tangalar darslar uchun beriladi!", bought:"Dunyoingda yangi buyum!",
     got:"Ochildi", newA:"Yangi yutuq: {t}", dayT:"Hamma vazifalarni bajar va sandiqni och", toon:"Kun multfilmini ko‘r va savolga javob ber", take:"Olish", done:"Tayyor", chest:"Kun sandig‘i", chestP:"Hamma vazifalarni bajarganda uni och", chestD:"Sandiq ochildi! Bugunga yetarli, dam olsa ham bo‘ladi.", open:"Ochish", week:"Bu haftadagi kunlar: {n}", total:"Birga o‘tgan kunlar: {n}. Ular yo‘qolmaydi, xohlagan payting kel.", wd:"DSCPJSY", goT:"Boshlash",
     okE:"English’da to‘g‘ri javob ber", okM:"Matematikadan misollar yech", lesson:"Darsni o‘t", perf:"Dars uchun 3 yulduz ol", fresh:"Yangi darsni o‘t", rev:"So‘zlarni takrorla", loot:"Sovg‘a: {n} 🪙",
     pT:"Ota-onalar uchun", age:"Bolaning sinfi", less:"dars o‘tildi", words:"so‘z biladi", learn:"so‘z o‘rganmoqda", wNote:"«Biladi»: so‘zni uch xil kunda esladi. «O‘rganmoqda»: so‘z uchragan, Fox uni bir necha kundan keyin yana so‘raydi.", right:"to‘g‘ri javob", days:"kun shug‘ullandi", wk:"kun shu haftada", hard:"Takrorlash uchun so‘zlar", none:"Hozircha yo‘q: hamma so‘zlar oson.", snd:"Tovush va ovoz", mus:"Musiqa", reset:"Natijalarni o‘chirish", sure:"Hamma natijani o‘chirish uchun yana bosing", priv:"Ism va natijalar shu qurilmada saqlanadi, bizga yuborilmaydi. IELTS Speaking da ovoz bilan javob berilsa, nutqni Apple yoki Google xizmati matnga aylantiradi va ovoz ularning serverlariga yuborilishi mumkin. «Kichkintoylar» bo‘limida telefon faqat ovoz balandligini eshitadi, kattalarning ovoz yozuvlari esa shu telefonda qoladi.", tip:"Orollar bo‘yicha natija", lv:"daraja"},
 en:{room:"House", yard:"Garden", shop:"Shop", mine:"Placed", box:"In the box", put:"Put away in the box", shall:"All", sht:"Toys", sha:"Animals", shp:"Plants", shm:"Music and science", shh:"For home", boxT:"Tap your own thing in the shop to put it in the box. Tap again to bring it back.", sit:"Hold Hadija or Fox with your finger and sit them on the sofa!", grr:"Your house has grown: {t}!", grg:"Your garden has grown: {t}!", lk:"Lessons to go: {n}", gru:"Now open: {t}!", up:"Second floor", dn1:"First floor", upq:"A bedroom is upstairs, and 4 more rooms after it.", opn:"Open for {n} 🪙", mv:"Carry a thing to button 1 or 2, and it moves to that floor.", lkB:"Go to lessons", lft:"Move left", rgt:"Move right", drag:"Move things with your finger. Tap to bring them to life! Swipe sideways for more space.", few:"You need {n} 🪙 more. Lessons give coins!", bought:"A new thing in your world!",
     got:"Unlocked", newA:"New achievement: {t}", dayT:"Do all the tasks and open the chest", toon:"Watch the cartoon of the day and answer", take:"Collect", done:"Done", chest:"Chest of the day", chestP:"Open it when all tasks are done", chestD:"Chest opened! All done for today, time to rest.", open:"Open", week:"Days this week: {n}", total:"Days together: {n}. They never disappear, come whenever you like.", wd:"MTWTFSS", goT:"Start",
     okE:"Answer right in English", okM:"Solve maths tasks", lesson:"Finish a lesson", perf:"Get 3 stars in a lesson", fresh:"Finish a new lesson", rev:"Practise your words", loot:"Gift: {n} 🪙",
     pT:"For parents", age:"Child’s grade", less:"lessons done", words:"words known", learn:"words in progress", wNote:"“Known”: recalled on three different days. “In progress”: already met, Fox will ask again in a few days.", right:"answers right", days:"days of learning", wk:"days this week", hard:"Words to practise", none:"None yet: every word is going well.", snd:"Sounds and voice", mus:"Music", reset:"Reset progress", sure:"Press again to erase all progress", priv:"The name and progress stay on this device and are not sent to us. If you answer aloud in IELTS Speaking, an Apple or Google service turns speech into text, and the voice may go to their servers. In “Little ones” the phone only measures loudness, and a grown-up’s voice recordings stay on this phone.", tip:"Progress by island", lv:"level"}
};
function N(k){ return I18.tb(TX, k); }
function li(){ return {ru:0, uz:1, en:2}[A.LANG()] || 0; }

/* ---------- Мой мир ---------- */
/* id, картинка, цена, размер, место x/y в %, где стоит (g сад, r дом), движение, названия, полка магазина (t игрушки, a звери, p растения, m музыка и наука, h для дома) */
var IT = [
 ["flower","🌷",10,40,12,92,"g","sway",["Тюльпан","Lola","Tulip"], "p"], ["sunfl","🌻",15,52,88,88,"g","sway",["Подсолнух","Kungaboqar","Sunflower"], "p"], ["tree","🌳",30,104,9,72,"g","sway",["Дерево","Daraxt","Tree"], "p"], ["duck","🦆",25,40,44,97,"g","swim",["Уточка","O‘rdakcha","Duck"], "a"],
 ["ball","⚽",20,36,64,97,"g","spin",["Мяч","To‘p","Ball"], "t"], ["kite","🪁",35,58,16,26,"g","fly",["Воздушный змей","Varrak","Kite"], "t"], ["tent","⛺",60,92,90,70,"g","beat",["Палатка","Chodir","Tent"], "t"], ["swing","🎠",90,96,12,62,"g","hop",["Карусель","Karusel","Carousel"], "t"], ["balloon","🎈",25,48,86,30,"g","fly",["Шарик","Shar","Balloon"], "t"], ["rainb","🌈",70,110,50,16,"g","beat",["Радуга","Kamalak","Rainbow"], "p"],
 ["teddy","🧸",20,56,14,94,"r","hop",["Мишка","Ayiqcha","Teddy"], "t"], ["plant","🪴",15,64,93,82,"r","sway",["Цветок","Gul","Plant"], "h"], ["sofa","🛋️",50,118,20,80,"r","beat",["Диван","Divan","Sofa"], "h"], ["pic","🖼️",30,62,84,30,"r","beat",["Картина","Rasm","Picture"], "h"], ["guitar","🎸",45,64,90,97,"r","sway",["Гитара","Gitara","Guitar"], "m"], ["globe","🌍",35,46,66,98,"r","spin",["Глобус","Globus","Globe"], "m"],
 ["cat","🐈",60,84,40,98,"r","hop",["Кот","Mushuk","Cat"], "h"], ["tele","🔭",80,72,78,76,"r","beat",["Телескоп","Teleskop","Telescope"], "m"], ["lamp","💡",15,40,50,20,"r","beat",["Лампочка","Chiroq","Lamp"], "h"], ["robot","🤖",100,60,60,80,"r","hop",["Робот","Robot","Robot"], "t"],
 ["rabbit", "🐇", 25, 46, 30, 96, "g", "hop", ["Кролик", "Quyon", "Rabbit"], "a"], ["turtle", "🐢", 25, 44, 72, 99, "g", "sway", ["Черепаха", "Toshbaqa", "Turtle"], "a"], ["hedge", "🦔", 30, 40, 22, 99, "g", "hop", ["Ёжик", "Tipratikan", "Hedgehog"], "a"],
 ["butter", "🦋", 20, 38, 38, 34, "g", "fly", ["Бабочка", "Kapalak", "Butterfly"], "a"], ["parrot", "🦜", 45, 48, 74, 40, "g", "fly", ["Попугай", "To‘ti", "Parrot"], "a"], ["horse", "🐎", 90, 88, 80, 86, "g", "hop", ["Лошадка", "Ot", "Horse"], "a"],
 ["peacock", "🦚", 80, 70, 20, 88, "g", "sway", ["Павлин", "Tovus", "Peacock"], "a"], ["dino", "🦕", 150, 110, 28, 78, "g", "sway", ["Динозаврик", "Dinozavr", "Dinosaur"], "a"], ["unicorn", "🦄", 200, 74, 62, 90, "g", "hop", ["Единорог", "Bir shoxli ot", "Unicorn"], "a"],
 ["rose", "🌹", 15, 42, 34, 92, "g", "sway", ["Роза", "Atirgul", "Rose"], "p"], ["cactus", "🌵", 20, 56, 95, 84, "g", "sway", ["Кактус", "Kaktus", "Cactus"], "p"], ["mush", "🍄", 15, 40, 52, 98, "g", "hop", ["Грибочек", "Qo‘ziqorin", "Mushroom"], "p"],
 ["palm", "🌴", 45, 110, 94, 70, "g", "sway", ["Пальма", "Palma", "Palm tree"], "p"], ["straw", "🍓", 15, 34, 80, 99, "g", "hop", ["Клубника", "Qulupnay", "Strawberry"], "p"], ["fir", "🎄", 60, 104, 24, 74, "g", "beat", ["Ёлочка", "Archa", "Fir tree"], "p"],
 ["basket", "🏀", 20, 38, 58, 99, "g", "spin", ["Баскетбольный мяч", "Basketbol to‘pi", "Basketball"], "t"], ["bike", "🚲", 60, 72, 36, 94, "g", "hop", ["Велосипед", "Velosiped", "Bicycle"], "t"], ["kick", "🛴", 40, 58, 70, 95, "g", "hop", ["Самокат", "Samokat", "Scooter"], "t"],
 ["snow", "⛄", 35, 64, 84, 80, "g", "beat", ["Снеговик", "Qor odam", "Snowman"], "t"], ["train", "🚂", 90, 78, 48, 88, "g", "hop", ["Паровозик", "Parovoz", "Train"], "t"], ["fount", "⛲", 80, 92, 50, 78, "g", "beat", ["Фонтан", "Favvora", "Fountain"], "t"],
 ["ferris", "🎡", 160, 120, 86, 62, "g", "sway", ["Колесо обозрения", "Charxpalak", "Ferris wheel"], "t"], ["coaster", "🎢", 180, 124, 16, 60, "g", "beat", ["Американские горки", "Attraksion", "Roller coaster"], "t"], ["rocket", "🚀", 200, 76, 66, 36, "g", "fly", ["Ракета", "Raketa", "Rocket"], "t"],
 ["ufo", "🛸", 220, 74, 30, 26, "g", "fly", ["Летающая тарелка", "Uchar likopcha", "Flying saucer"], "t"], ["castle", "🏰", 300, 140, 50, 66, "g", "beat", ["Замок", "Qasr", "Castle"], "t"], ["yoyo", "🪀", 15, 40, 30, 98, "r", "beat", ["Йо-йо", "Yo-yo", "Yo-yo"], "t"],
 ["car", "🚗", 25, 52, 56, 99, "r", "hop", ["Машинка", "Mashina", "Toy car"], "t"], ["dice", "🎲", 15, 38, 44, 99, "r", "spin", ["Кубик", "Kubik", "Dice"], "t"], ["puzzle", "🧩", 20, 42, 74, 99, "r", "spin", ["Пазл", "Pazl", "Puzzle"], "t"],
 ["matr", "🪆", 30, 52, 24, 90, "r", "sway", ["Матрёшка", "Matryoshka", "Nesting doll"], "t"], ["fire", "🚒", 45, 62, 34, 96, "r", "hop", ["Пожарная машина", "O‘t o‘chirish mashinasi", "Fire engine"], "t"], ["race", "🏎️", 60, 62, 66, 94, "r", "hop", ["Гоночная машина", "Poyga mashinasi", "Racing car"], "t"],
 ["plane", "✈️", 60, 60, 30, 24, "r", "fly", ["Самолётик", "Samolyot", "Plane"], "t"], ["panda", "🐼", 50, 56, 84, 96, "r", "hop", ["Панда", "Panda", "Panda"], "t"], ["penguin", "🐧", 45, 54, 48, 94, "r", "sway", ["Пингвин", "Pingvin", "Penguin"], "t"],
 ["trex", "🦖", 90, 84, 18, 88, "r", "hop", ["Тираннозавр", "Tirannozavr", "T-rex"], "t"], ["game", "🎮", 80, 50, 60, 96, "r", "beat", ["Игровая приставка", "O‘yin pristavkasi", "Game console"], "t"], ["target", "🎯", 35, 54, 34, 34, "r", "spin", ["Мишень", "Nishon", "Dartboard"], "t"],
 ["drum", "🥁", 40, 56, 80, 94, "r", "beat", ["Барабан", "Nog‘ora", "Drum"], "m"], ["violin", "🎻", 50, 58, 12, 84, "r", "sway", ["Скрипка", "Skripka", "Violin"], "m"], ["trump", "🎺", 45, 52, 72, 90, "r", "sway", ["Труба", "Karnay", "Trumpet"], "m"],
 ["piano", "🎹", 120, 82, 30, 82, "r", "beat", ["Пианино", "Pianino", "Piano"], "m"], ["paint", "🎨", 30, 50, 52, 90, "r", "sway", ["Краски", "Bo‘yoqlar", "Paints"], "m"], ["books", "📚", 25, 54, 88, 88, "r", "hop", ["Книги", "Kitoblar", "Books"], "m"],
 ["micro", "🔬", 90, 58, 70, 82, "r", "beat", ["Микроскоп", "Mikroskop", "Microscope"], "m"], ["cup", "🏆", 150, 58, 50, 76, "r", "beat", ["Кубок", "Kubok", "Trophy"], "m"], ["bed", "🛏️", 70, 116, 82, 78, "r", "beat", ["Кровать", "Karavot", "Bed"], "h"],
 ["chair", "🪑", 25, 64, 38, 84, "r", "sway", ["Стул", "Stul", "Chair"], "h"], ["clock", "🕰️", 45, 56, 70, 36, "r", "beat", ["Часы", "Soat", "Clock"], "h"], ["mirror", "🪞", 40, 62, 94, 44, "r", "beat", ["Зеркало", "Ko‘zgu", "Mirror"], "h"],
 ["fish", "🐠", 35, 42, 56, 72, "r", "swim", ["Рыбка", "Baliqcha", "Fish"], "h"], ["hamster", "🐹", 40, 44, 26, 97, "r", "hop", ["Хомячок", "Og‘maxon", "Hamster"], "h"], ["puppy", "🐕", 70, 88, 60, 97, "r", "hop", ["Щенок", "Kuchukcha", "Puppy"], "h"],
 ["cake", "🎂", 35, 52, 46, 86, "r", "beat", ["Торт", "Tort", "Cake"], "h"]
];
var tab = "g", shelf = {g:"", r:""}, SH = {g:["t", "a", "p"], r:["t", "m", "h"]}, SI = {t:"🧸", a:"🐾", p:"🌷", m:"🎨", h:"🛋️"};
/* купленную вещь можно убрать в коробку: S.world[id].off */
function out(id){ return S.world[id] && !S.world[id].off; }
/* Дом тоже втрое шире: слева детская, посередине гостиная, справа игровая */
var SHELF = '<g fill="#c98a52"><rect x="-206" y="92" width="88" height="7" rx="3"/><rect x="-98" y="132" width="80" height="7" rx="3"/><rect x="542" y="78" width="80" height="7" rx="3"/><rect x="542" y="132" width="80" height="7" rx="3"/></g><path d="M-196 99v9M-128 99v9M-90 139v9M-26 139v9M552 85v9M612 85v9M552 139v9M612 139v9" stroke="#a86c3a" stroke-width="4" stroke-linecap="round"/>';
var KIDS = '<rect x="-400" width="400" height="220" fill="#dcebff"/><g fill="#fff">' + [[-214,60],[-160,150],[-126,62],[-62,96],[-226,178],[-84,184],[-30,60],[-280,90],[-330,160],[-370,50]].map(function(p){ return '<path d="M' + p[0] + ' ' + p[1] + 'l2.600 5.400l6 .8l-4.300 4.200l1 5.900l-5.300 -2.800l-5.300 2.800l1 -5.900l-4.300 -4.200l6 -.8z"/>'; }).join("") + '</g><path d="M-400 14Q-300 44 -200 14T0 14" fill="none" stroke="#8aa0c8" stroke-width="2"/>' + [-372, -336, -300, -264, -228, -188, -152, -112, -76, -38].map(function(x, i){ return '<path d="M' + x + ' ' + (i < 5 ? 22 + (i % 4 ? 5 : 0) : 14 - Math.round(8 * Math.sin((x + 200) / 200 * 3.14))) + 'h20l-10 17z" fill="' + ["#ff8fb8","#ffd45e","#7fd36b","#7cc8f2","#a98bff"][i % 5] + '"/>'; }).join("");
var PLAY = '<rect x="400" width="400" height="220" fill="#dff5e4"/><g fill="#c4ead0">' + [420, 460, 500, 540, 580, 620, 660, 700, 740, 780].map(function(x, i){ return '<circle cx="' + x + '" cy="' + (i % 2 ? 30 : 14) + '" r="5"/><circle cx="' + x + '" cy="' + (i % 2 ? 190 : 172) + '" r="5"/><circle cx="' + x + '" cy="' + (i % 2 ? 110 : 94) + '" r="5"/>'; }).join("") + '</g><rect x="424" y="44" width="106" height="80" rx="8" fill="#c98a52"/><rect x="431" y="51" width="92" height="66" rx="4" fill="#3f7d63"/><g fill="none" stroke="#f4fff8" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M442 78l7 -18l7 18M444.500 72h9M466 66l5 -5v17M487 78v-17h5a4 4 0 0 1 0 8h-5h6a4.500 4.500 0 0 1 0 9z"/><path d="M442 104q8 -14 16 0t16 0" /><circle cx="501" cy="98" r="6"/><path d="M501 88v-3M501 111v-3M491 98h-3M514 98h-3"/></g><rect x="452" y="124" width="28" height="4" rx="2" fill="#fff"/>';
function room(t){
  var sk = {night:"#24306b", evening:"#ffb48a", morning:"#ffe1b8", day:"#8fd8ff"}[t];
  return '<svg class="bd" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g transform="translate(400)">' + KIDS + PLAY + '<rect width="400" height="220" fill="#ffe3ee"/><path d="M0 0h20v220H0zM40 0h20v220H40zM80 0h20v220H80zM120 0h20v220H120zM160 0h20v220H160zM200 0h20v220H200zM240 0h20v220H240zM280 0h20v220H280zM320 0h20v220H320zM360 0h20v220H360z" fill="#ffd3e4"/><path d="M-9 0h18v214H-9zM391 0h18v214H391z" fill="#fff"/><path d="M5 0h4v214H5zM405 0h4v214h-4z" fill="#e4e8f2"/><rect x="-400" y="212" width="1200" height="12" fill="#fff"/><rect x="-400" y="222" width="1200" height="78" fill="#d99a5b"/><path d="M-400 246H800M-400 272H800' + [-400, 0, 400].map(function(x){ return [70, 190, 310].map(function(a){ return "M" + (x + a) + " 222V246"; }).join("") + [130, 250].map(function(a){ return "M" + (x + a) + " 246V272"; }).join("") + [60, 200, 330].map(function(a){ return "M" + (x + a) + " 272V300"; }).join(""); }).join("") + '" stroke="#b97a3e" stroke-width="2"/><ellipse cx="-92" cy="268" rx="104" ry="21" fill="#6fb6f0"/><ellipse cx="-92" cy="268" rx="82" ry="15" fill="#a5d4fa"/><ellipse cx="492" cy="268" rx="104" ry="21" fill="#ffb052"/><ellipse cx="492" cy="268" rx="82" ry="15" fill="#ffd08f"/>' + SHELF + '<ellipse cx="200" cy="268" rx="118" ry="22" fill="#a98bff"/><ellipse cx="200" cy="268" rx="96" ry="16" fill="#c4b0ff"/>' +
    '<rect x="66" y="46" width="104" height="104" rx="12" fill="#fff"/><rect x="74" y="54" width="88" height="88" rx="7" fill="' + sk + '"/>' + (t === "night" ? '<circle cx="138" cy="78" r="11" fill="#fff6cf"/><circle class="tw" cx="94" cy="72" r="2" fill="#fff"/><circle class="tw" cx="108" cy="102" r="1.6" fill="#fff"/>' : '<circle cx="138" cy="80" r="13" fill="#ffe27a"/><g class="cla"><ellipse cx="102" cy="98" rx="17" ry="7" fill="#fff"/></g>') + '<path d="M74 130q22 -14 44 0t44 -2v14h-88z" fill="#7fd36b"/><path d="M118 54v88M74 98h88" stroke="#fff" stroke-width="5"/><path d="M60 42h28c0 40 -10 60 -28 74zM176 42h-28c0 40 10 60 28 74z" fill="#ff8fb8"/><rect x="54" y="36" width="128" height="9" rx="4.5" fill="#b9603a"/></g></svg>';
}
/* сцена втрое шире экрана: x вещи считается в процентах одного экрана, от -100 до 200, середина от 0 до 100 */
var pan = {g:1, r:1, u:0};
/* u: второй этаж дома. Комнаты там открываются за монеты, S.fl: сколько уже открыто; у вещи на втором этаже стоит f:1 */
function zone(){ return tab === "u" ? "r" : tab; }
function rooms(){ return Math.min(Yard.UP.length, S.fl || 0); }
function here(id){ return it(id)[6] === zone() && (tab === "g" || !S.world[id].f === (tab !== "u")); }
function lastP(){ return tab === "u" ? rooms() - 2 : opened(tab) + 1; }
function opened(k){ var d = nAll(); return Yard.PLACE[k].filter(function(p){ return d >= p.need; }).length; }
/* сколько экранов: три сразу, дальше за уроки, и ещё одно закрытое место, чтобы было к чему идти */
function count(){ return tab === "u" ? Math.min(Yard.UP.length, rooms() + 1) : 3 + Math.min(Yard.PLACE[tab].length, opened(tab) + 1); }
function edgeX(){ return lastP() * 100 + 96; }
function upstairs(t){ var o = rooms(); return Yard.UP.slice(0, o + 1).map(function(p, i){ var lk = i >= o; return '<div class="pl' + (lk ? " lk" : "") + '" style="--i:' + i + '">' + Yard.svg(p.id, t) + (lk ? '<div class="plk"><b>' + p.ic + '</b><strong>' + I18.deep(p.n[li()]) + '</strong><button class="cta sm" id="plb">' + N("opn").replace("{n}", p.cost) + '</button></div>' : "") + '</div>' + (i ? '<i class="edg r" style="--i:' + i + '"></i>' : ""); }).join(""); }
/* лестница, замок на ней и кнопки этажей в углу */
function steps(){ if (tab === "g") return ""; var up = tab === "u", go = up || rooms(); return '<button class="wst' + (up ? " dn" : "") + '" id="wst" aria-label="' + N(up ? "dn1" : "up") + '">' + Yard.stair(up) + '</button>' + (up ? "" : '<span class="wsi">' + (go ? "⬆️ 2" : "🔒 " + Yard.UP[0].cost + " 🪙") + '</span>'); }
function floors(){ if (tab === "g") return ""; var up = tab === "u"; return '<div class="wfl"><button data-f="u" class="' + (up ? "on" : "") + '" aria-label="' + N("up") + '">' + (rooms() ? "2" : "🔒") + '</button><button data-f="r" class="' + (up ? "" : "on") + '" aria-label="' + N("dn1") + '">1</button></div>'; }
function floor(to){ if (to === tab) return; if (to === "u" && !rooms()){ ask(); return; } tab = to; Live.sfx("tap"); var y = scrollY; world(); window.scrollTo(0, y); }
/* монеты тратятся только после отдельного нажатия на цену */
function ask(){
  var b = document.getElementById("wsc"); if (!b || document.getElementById("wask")) return; Live.sfx("tap");
  b.insertAdjacentHTML("beforeend", '<div class="wask" id="wask"><div class="plk"><button class="wx" aria-label="✕">✕</button><b>🪜</b><strong>' + N("up") + '</strong><span>' + N("upq") + '</span><button class="cta sm" id="wok">' + N("opn").replace("{n}", Yard.UP[0].cost) + '</button></div></div>');
  var w = document.getElementById("wask"); w.onclick = function(e){ if (e.target === w || e.target.closest(".wx")){ Live.sfx("tap"); w.remove(); } }; document.getElementById("wok").onclick = open2;
}
function open2(){
  var i = rooms(), p = Yard.UP[i]; if (!p) return; if (S.coins < p.cost){ Live.sfx("no"); A.toast(N("few").replace("{n}", p.cost - S.coins)); return; }
  S.coins -= p.cost; S.fl = i + 1; A.save(); tab = "u"; pan.u = i; var y = scrollY; world(); window.scrollTo(0, y); Live.sfx("buy"); Live.burstAt(document.getElementById("wsc"), ["✨","⭐","🎉"], 16, 140);
  setTimeout(function(){ pop(p.ic, N("gru").replace("{t}", i ? I18.deep(p.n[li()]) : N("up")), "🏡 " + A.T("world")); }, 500);
}
/* над чем палец с вещью: кнопка другого этажа или табличка на лестнице, а для живых и вся лестница */
function goal(x, y, alive){
  if (tab === "g" || !rooms()) return null; var to = tab === "u" ? "r" : "u", f = null; document.querySelectorAll('.wfl [data-f="' + to + '"],.wsi' + (alive ? ",.wst" : "")).forEach(function(e){ var r = e.getBoundingClientRect(); if (!f && x > r.left && x < r.right && y > r.top && y < r.bottom) f = e; });
  return f && {to:to, el:f};
}
function glow(g){ document.querySelectorAll(".aim").forEach(function(e){ if (!g || g.el !== e) e.classList.remove("aim"); }); if (g) g.el.classList.add("aim"); }
/* переезд на другой этаж: вещь встаёт на свободное место там, а мы идём за ней */
function carryTo(g, id){
  glow(null); tab = g.to; if (g.el.dataset.f === undefined) pan[tab] = tab === "u" ? 0 : 1; if (id){ var w = Pets.has(id) ? Pets.pos(id) : S.world[id], x = it(id), q = x ? spot(x) : {x:pane() * 100 + 50, y:92}; delete w.on; delete w.n; w.x = q.x; w.y = q.y; if (tab === "u") w.f = 1; else delete w.f; pan[tab] = Math.floor(w.x / 100) + 1; if (BEAST[id]) POSE[id] = "stand"; }
  A.save(); var y = scrollY; world(); window.scrollTo(0, y); Live.sfx("pop"); var e = id && thing(id); if (e){ e.classList.add("born"); Live.burstAt(e, ["💛","✨"], 7, 70); }
}
function places(t){ if (tab === "u") return upstairs(t); var o = opened(tab); return Yard.PLACE[tab].slice(0, o + 1).map(function(p, i){ var lk = i >= o; return '<div class="pl' + (lk ? " lk" : "") + '" style="--i:' + (i + 3) + '">' + Yard.svg(p.id, t) + (lk ? '<div class="plk"><b>' + p.ic + '</b><strong>' + I18.deep(p.n[li()]) + '</strong><span>🔒 ' + N("lk").replace("{n}", p.need - nAll()) + '</span><button class="cta sm" id="plb">' + N("lkB") + '</button></div>' : "") + '</div>' + Yard.edge(tab, i); }).join(""); }
/* открылось новое место: поздравляем один раз */
function grew(){
  var n = opened("r") + opened("g"); if (n <= (S.wr || 0)){ if (n < (S.wr || 0)) S.wr = n; return false; } var best = null; ["r", "g"].forEach(function(k){ Yard.PLACE[k].slice(0, opened(k)).forEach(function(p){ if (!best || p.need > best.p.need) best = {k:k, p:p}; }); });
  S.wr = n; A.save(); pop(best.p.ic, N("gr" + best.k).replace("{t}", I18.deep(best.p.n[li()])), "🏡 " + A.T("world")); return true;
}
function pane(){ return Math.max(-1, Math.min(lastP(), Math.round(pan[tab]) - 1)); }
function slide(to, calm){ var s = document.getElementById("wscr"); if (!s) return; if (calm) s.scrollLeft = to * s.clientWidth; else s.scrollTo({left:to * s.clientWidth, behavior:"smooth"}); }
function wide(){
  var s = document.getElementById("wscr"), L = document.getElementById("wl"), R = document.getElementById("wr"), D = document.querySelectorAll("#wdot i"), m = null, last = count() - 1;
  function mark(){ if (!s.clientWidth) return; var k = s.scrollLeft / s.clientWidth, n = Math.round(k); L.disabled = k < .1; R.disabled = k > last - .1; D.forEach(function(d, i){ d.className = i === n ? "on" : ""; }); }
  slide(pan[tab], true); mark();
  s.addEventListener("scroll", function(){ if (!s.clientWidth) return; pan[tab] = s.scrollLeft / s.clientWidth; mark(); }, {passive:true});
  L.onclick = function(){ Live.sfx("tap"); slide(Math.max(0, Math.ceil(pan[tab] - .1) - 1)); }; R.onclick = function(){ Live.sfx("tap"); slide(Math.min(last, Math.floor(pan[tab] + .1) + 1)); };
  /* на компьютере фон тянут мышью */
  s.onpointerdown = function(e){ if (e.pointerType === "mouse" && !e.button && !e.target.closest(".thing,.pup")) m = {x:e.clientX, l:s.scrollLeft}; };
  s.onpointermove = function(e){ if (m && e.buttons) s.scrollLeft = m.l - e.clientX + m.x; else m = null; };
  s.onpointerup = s.onpointerleave = function(){ m = null; };
  var b = document.getElementById("plb"); if (b) b.onclick = function(){ if (tab === "u"){ open2(); return; } Live.sfx("pop"); HFA.go("subj"); };
}
window.addEventListener("resize", function(){ if (document.getElementById("wscr")) requestAnimationFrame(function(){ slide(pan[tab], true); place(); }); });
/* новая вещь встаёт на свободное место: сначала там, куда ребёнок сейчас смотрит, потом рядом */
function spot(x){
  var b = document.getElementById("wsc"), w = b.clientWidth || 350, h = b.clientHeight || 370, c = pane(), all = IT.filter(function(o){ return o !== x && out(o[0]) && here(o[0]); }).map(function(o){ var p = S.world[o[0]]; return {x:p.x, y:p.y, s:o[3]}; });
  var xs = [x[4]]; for (var n = 8; n <= 92; n += 7) xs.push(n); xs.sort(function(a, d){ return Math.abs(a - x[4]) - Math.abs(d - x[4]); });
  var order = [c]; for (var m = 0; m <= lastP(); m++) if (m !== c) order.push(m); if (c !== -1) order.push(-1);
  var ys = [x[5]].concat(x[5] > 74 ? [98, 91, 84, 78] : x[5] < 45 ? [22, 32, 42] : []);
  for (var j = 0; j < order.length; j++) for (var i = 0; i < ys.length; i++) for (var k = 0; k < xs.length; k++){
    var q = xs[k] + order[j] * 100, v = ys[i]; if (v > 55 && ["hd", "fox"].some(function(f){ var p = spotOf(f); return !onSeat(p) && Math.abs(p.x - q) < 17; })) continue; /* здесь стоят Hadija и Fox */
    if (all.every(function(o){ var r = (o.s + x[3]) * .45; return Math.abs(o.x - q) * w / 100 > r || Math.abs(o.y - v) * h / 100 > r; })) return {x:q, y:v};
  }
  return {x:x[4] + c * 100, y:x[5]};
}
function world(){
  S.world = S.world || {}; var t = Live.hour(), Z; if (!rooms()){ if (tab === "u") tab = "r"; Object.keys(S.world).forEach(function(k){ delete S.world[k].f; }); } Z = zone();
  A.screen("world", A.top(A.T("world"), "home") + '<div class="tabs"><button data-t="g" class="' + (tab === "g" ? "on" : "") + '">🌳 ' + N("yard") + '</button><button data-t="r" class="' + (Z === "r" ? "on" : "") + '">🏠 ' + N("room") + '</button></div>' +
    '<div class="scene wide t-' + t + '" id="wsc"><div class="wscr" id="wscr" dir="ltr"><div class="wrl" style="--n:' + count() + '">' + (tab === "g" ? Live.backdrop(t, true) : tab === "r" ? room(t) : "") + places(t) + steps() + who() +
    IT.filter(function(x){ return out(x[0]) && here(x[0]); }).map(function(x){ var p = S.world[x[0]], lv = LIFE[x[0]]; if (p.x > edgeX()) p.x = edgeX() - 6; return '<button class="thing' + (lv ? " liv" + (lv.fly ? " flo" : "") : "") + '" data-id="' + x[0] + '" aria-label="' + x[8][li()] + '" style="--x:' + p.x + ';top:' + p.y + '%;font-size:' + x[3] + 'px;z-index:' + Math.round(p.y) + '"><span>' + (BEAST[x[0]] ? Yard.beast(x[0], POSE[x[0]] || "stand") : x[1]) + '</span></button>'; }).join("") + Pets.things(tab === "u") + '</div></div><button class="wgo" id="wl" aria-label="' + N("lft") + '">‹</button><button class="wgo r" id="wr" aria-label="' + N("rgt") + '">›</button><span class="wdot" id="wdot" aria-hidden="true">' + "<i></i>".repeat(count()) + '</span>' + floors() + '</div>' +
    '<p class="sub">' + N("drag") + (Z === "r" ? " " + N("sit") + (rooms() ? " " + N("mv") : "") : "") + '</p><div class="shoph"><b>' + N("shop") + '</b><span class="pill">🪙 ' + S.coins + '</span></div><div class="shsel">' + [""].concat(SH[Z]).map(function(k){ return '<button data-sh="' + k + '" class="' + (shelf[Z] === k ? "on" : "") + '">' + (k ? SI[k] + " " : "") + N("sh" + (k || "all")) + '</button>'; }).join("") + '</div><div class="shop">' +
    IT.filter(function(x){ return x[6] === Z && (!shelf[Z] || x[9] === shelf[Z]); }).sort(function(a, b){ return a[2] - b[2]; }).map(function(x){ var own = S.world[x[0]]; return '<button class="good1' + (own ? " own" : S.coins < x[2] ? " far" : "") + '" data-buy="' + x[0] + '"><span>' + (BEAST[x[0]] ? Yard.beast(x[0], "sit") : x[1]) + '</span><b>' + x[8][li()] + '</b><small>' + (own ? own.off ? "📦 " + N("box") : "✓ " + N("mine") : "🪙 " + x[2]) + '</small></button>'; }).join("") + '</div>' + (IT.some(function(x){ return S.world[x[0]]; }) ? '<p class="sub sm">' + N("boxT") + '</p>' : "") + Pets.shelf());
  wide(); A.wire(); A.pokes(); Pets.wire(function(){ var y = scrollY; world(); window.scrollTo(0, y); });
  A.app.querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ if (tab === b.dataset.t) return; tab = b.dataset.t; Live.sfx("tap"); world(); }; });
  A.app.querySelectorAll("[data-sh]").forEach(function(b){ b.onclick = function(){ shelf[Z] = b.dataset.sh; Live.sfx("tap"); var y = scrollY; world(); window.scrollTo(0, y); }; });
  A.app.querySelectorAll("[data-f]").forEach(function(b){ b.onclick = function(){ floor(b.dataset.f); }; }); var st = document.getElementById("wst"); if (st) st.onclick = function(){ if (tab === "r") pan.u = 0; else pan.r = 1; floor(tab === "r" ? "u" : "r"); };
  A.app.querySelectorAll("[data-buy]").forEach(function(b){ b.onclick = function(){ buy(b.dataset.buy); }; });
  A.app.querySelectorAll(".thing").forEach(drag); place(true); A.app.querySelectorAll(".who").forEach(carry); live(); setTimeout(function(){ if (document.getElementById("wsc")) grew(); }, 900);
}
function it(id){ return IT.filter(function(x){ return x[0] === id; })[0]; }
function buy(id){
  var x = it(id), sc = document.querySelector(".shop"), keep = sc.scrollLeft;
  if (S.world[id]){
    var w = S.world[id], y0 = scrollY; if (w.off){ delete w.off; if (!here(id)){ var q = spot(x); w.x = q.x; w.y = q.y; if (tab === "u") w.f = 1; else delete w.f; } } else w.off = 1; A.save(); if (!w.off) pan[tab] = Math.floor(w.x / 100) + 1; world(); window.scrollTo(0, y0); document.querySelector(".shop").scrollLeft = keep;
    if (w.off){ Live.sfx("tap"); A.toast("📦 " + N("put")); } else { var e0 = document.querySelector('.thing[data-id="' + id + '"]'); e0.classList.add("born"); wiggle(e0, x); }
    return;
  }
  if (S.coins < x[2]){ Live.sfx("no"); A.toast(N("few").replace("{n}", x[2] - S.coins)); return; }
  S.coins -= x[2]; S.world[id] = spot(x); if (tab === "u") S.world[id].f = 1; A.save(); pan[tab] = Math.floor(S.world[id].x / 100) + 1; var y = scrollY; world(); window.scrollTo(0, y); document.querySelector(".shop").scrollLeft = keep;
  var el = document.querySelector('.thing[data-id="' + id + '"]'); el.classList.add("born"); Live.sfx("buy"); if (LIFE[id]) setTimeout(function(){ voice(id); }, 500); Live.burstAt(el, ["✨","⭐","🎉"], 14, 120); Live.act(document.querySelector(".who[data-who=fox] .pup"), "hop");
  A.toast(N("bought"), "h_excited"); setTimeout(check, 1600);
}
function wiggle(el, x){ if (!el) return; var s = el.firstChild; s.className = ""; void s.offsetWidth; s.className = "m-" + x[7] + " once"; Live.sfx("pop"); Live.burstAt(el, ["💛","✨"], 7, 70); setTimeout(function(){ s.className = ""; }, 1700); }
/* Hadija и Fox: их можно взять, если чуть подержать, и посадить. Места хранятся в S.who: x, y как у вещей, on: на чём сидят, n: какое место.
   SEAT: сколько мест и как высоко сиденье от низа картинки (доля размера) */
var SEAT = {sofa:[2, .36], bed:[2, .36], chair:[1, .42], swing:[1, .42], horse:[1, .56], unicorn:[1, .5]};
var HOME = {g:{hd:{x:29, y:97}, fox:{x:62, y:97}}, r:{hd:{x:34, y:97}, fox:{x:63, y:97}}, u:{hd:{x:-74, y:97}, fox:{x:-43, y:97}}};
function spotOf(w){ var a = S.who = S.who || {}, b = a[tab] = a[tab] || {}; return b[w] = b[w] || {x:HOME[tab][w].x, y:HOME[tab][w].y}; }
/* звери живут: гуляют, садятся, ложатся и подают голос. pace: шаг, точек в секунду; fly: летает или плавает; v: настоящий голос из voice/snd.js */
var LIFE = {puppy:{pace:46, v:"dog"}, cat:{pace:36, v:"cat"}, hamster:{pace:30}, rabbit:{pace:40}, turtle:{pace:9}, hedge:{pace:18}, duck:{pace:20, v:"duck"}, horse:{pace:48, v:"horse"}, unicorn:{pace:48, v:"horse"}, peacock:{pace:14}, dino:{pace:16},
  butter:{pace:26, fly:1}, parrot:{pace:34, fly:1, v:"bird"}, fish:{pace:16, fly:1}};
/* у этих двоих есть позы, и на диване они ложатся */
var BEAST = {puppy:1, cat:1}, POSE = {}, heard = 0;
function thing(id){ return document.querySelector('.thing[data-id="' + id + '"]'); }
function pose(id, n){ var el = thing(id); if (!el || POSE[id] === n) return; POSE[id] = n; el.firstChild.innerHTML = Yard.beast(id, n); }
function voice(id, vol){ var v = LIFE[id] && LIFE[id].v, el = thing(id); if (!v || !el) return false; if (S.snd && window.Vox) Vox.snd(v, vol || .9, true); el.classList.add("say"); clearTimeout(el._v); el._v = setTimeout(function(){ el.classList.remove("say"); }, 1100); return true; }
/* кто уже сидит на этой вещи, кроме самого p */
function taken(id, p){ var o = ["hd", "fox"].map(spotOf).concat(Object.keys(BEAST).filter(out).map(function(b){ return S.world[b]; })); return o.filter(function(q){ return q !== p && q.on === id; }); }
function free(id, p, right){ var t = taken(id, p), n = SEAT[id][0] > 1 && right ? 1 : 0; if (t.length >= SEAT[id][0]) return -1; return t.some(function(q){ return (q.n || 0) === n; }) ? 1 - n : n; }
function rest(id, p){ return p.on === "chair" ? "sit" : "nap"; }
/* где зверь сейчас на самом деле: он мог быть в пути */
function seen(el){ var w = document.querySelector(".wrl").getBoundingClientRect(), r = el.getBoundingClientRect(); return (r.left + r.width / 2 - w.left) / w.width * count() * 100 - 100; }
function still(el){ el.classList.remove("walk"); el.style.transition = ""; }
/* взяли на руки */
function lift(el, id, P){ P.x = seen(el); if (P.on) P.y = parseFloat(el.style.top); delete P.on; delete P.n; still(el); if (BEAST[id]) pose(id, "stand"); }
/* отпустили: на диван, на кровать, на стул или на пол */
function drop(el, id, P){
  if (LIFE[id].fly) return; var scr = document.getElementById("wscr"), W0 = scr.clientWidth, H0 = scr.clientHeight, best = null;
  if (BEAST[id]) ["sofa", "bed", "chair"].forEach(function(s){
    if (!out(s) || !here(s)) return; var o = S.world[s], z = it(s)[3], dx = (P.x - o.x) * W0 / 100, dy = (P.y - o.y) * H0 / 100 + z * SEAT[s][1], n; if (Math.abs(dx) > z * .55 + 14 || Math.abs(dy) > 50 || (n = free(s, P, dx > 0)) < 0) return;
    if (!best || Math.abs(dx) + Math.abs(dy) < best.d) best = {s:s, n:n, d:Math.abs(dx) + Math.abs(dy)};
  });
  if (best){ P.on = best.s; P.n = best.n; } else P.y = Math.max(78, P.y);
  el._t = 5; voice(id); place();
}
/* раз в секунду решаем, кому что делать */
var beat = 0;
function live(){
  clearInterval(beat); if (window.Vox && S.snd && Object.keys(LIFE).some(out)) Vox.load("snd"); beat = setInterval(function(){
    var scr = document.getElementById("wscr"); if (!scr){ clearInterval(beat); return; } if (document.hidden) return;
    var W0 = scr.clientWidth, calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".liv").forEach(function(el){
      var id = el.dataset.id, L = LIFE[id], P = S.world[id]; if (el.classList.contains("held") || !P) return; if (el._t === undefined) el._t = 1 + Math.random() * 4; if ((el._t -= 1) > 0) return;
      if (P.on){ pose(id, rest(id, P)); el._t = 6; return; }
      still(el); var r = Math.random();
      if (BEAST[id] && r < .5){ var next = r < .22 ? "sit" : POSE[id] === "lie" ? "nap" : "lie"; pose(id, next); el._t = next === "nap" ? 14 : 5 + Math.random() * 5; if (next === "sit" && r < .1 && Date.now() - heard > 25000 && Math.abs(P.x / 100 + 1 - pan[tab]) < 1){ heard = Date.now(); voice(id, .45); } return; }
      if (calm || SEAT[id] && taken(id).length){ el._t = 6; return; }
      var x = seen(el), base = Math.floor(P.x / 100) * 100, to = Math.max(base + 8, Math.min(base + 92, P.x + (Math.random() * 2 - 1) * 30)), d = Math.abs(to - x) * W0 / 100, s = d / L.pace; if (d < 14){ el._t = 2; return; }
      if (BEAST[id]) pose(id, "stand"); el.style.setProperty("--f", (to > x) === !!BEAST[id] ? 1 : -1); el.style.transition = "left " + s.toFixed(2) + "s linear"; el.classList.add("walk"); el.style.setProperty("--x", to);
      if (L.fly) el.style.top = Math.max(16, Math.min(99, P.y + Math.random() * 10 - 5)) + "%"; el._t = s + (L.fly ? 1 : 2 + Math.random() * 5); setTimeout(function(){ if (el.isConnected && !el.classList.contains("held")) el.classList.remove("walk"); }, s * 1000);
    });
  }, 1000);
}
function onSeat(p){ return p.on && SEAT[p.on] && out(p.on) && here(p.on); }
function face(w, sit){ return Live.pup(w === "hd" ? "hd" : tab === "g" && !sit ? "fh" : "fx", sit ? "sit" : ""); }
function who(){ return ["hd", "fox"].map(function(w){ var s = onSeat(spotOf(w)); return '<span class="who' + (s ? " st" : "") + '" data-who="' + w + '">' + face(w, s) + '</span>'; }).join(""); }
/* где стоит или сидит; чем дальше по полу, тем меньше */
function far(y){ return .72 + .28 * Math.max(0, Math.min(1, (y - 78) / 19)); }
function place(calm){
  var scr = document.getElementById("wscr"); if (!scr) return; var W0 = scr.clientWidth || 350, H0 = scr.clientHeight || 370;
  document.querySelectorAll(".liv").forEach(function(el){
    var id = el.dataset.id, p = S.world[id]; if (el.classList.contains("held") || LIFE[id].fly) return;
    if (p.on && !onSeat(p)){ delete p.on; delete p.n; p.y = Math.max(78, Math.min(97, p.y)); if (BEAST[id]) pose(id, "stand"); }
    if (!p.on){ if (!el.classList.contains("walk")){ el.style.setProperty("--k", far(p.y).toFixed(3)); el.style.top = p.y + "%"; el.style.zIndex = Math.round(p.y); if (!calm) el.style.setProperty("--x", p.x); } return; }
    var o = S.world[p.on], q = it(p.on), t = SEAT[p.on]; still(el); pose(id, POSE[id] === "lie" && el._t > 0 ? "lie" : rest(id, p));
    el.style.setProperty("--k", ".8"); el.style.setProperty("--x", o.x + (t[0] > 1 ? (p.n ? 1 : -1) * q[3] * .25 / W0 * 100 : 0)); el.style.setProperty("--f", p.n ? -1 : 1); el.style.top = (o.y - (q[3] * t[1] - 6) / H0 * 100) + "%"; el.style.zIndex = Math.round(o.y) + 1;
  });
  document.querySelectorAll(".who").forEach(function(el){
    var w = el.dataset.who, p = spotOf(w), s = onSeat(p), x = p.x, y = p.y, k, z; if (el.classList.contains("held")) return; if (p.x > edgeX()) p.x = x = edgeX() - 30;
    if (p.on && !s){ delete p.on; delete p.n; p.y = y = Math.max(78, Math.min(97, y)); }
    if (el.classList.contains("st") !== !!s) dress(el, w, s);
    if (s){
      var o = S.world[p.on], q = it(p.on), t = SEAT[p.on], h = el.firstChild.offsetHeight; k = .72 * Math.min(1.15, W0 / 350); if (t[0] === 1) k *= .92;
      x = o.x + (t[0] > 1 ? (p.n ? 1 : -1) * q[3] * .25 / W0 * 100 : 0); y = o.y + (h * k * (w === "hd" ? .355 : .22) - q[3] * t[1]) / H0 * 100; z = Math.round(o.y) + 1;
    } else { k = far(y); z = Math.round(y); }
    el.classList.toggle("go", !calm); el.style.setProperty("--x", x); el.style.setProperty("--k", k.toFixed(3)); el.style.top = y + "%"; el.style.zIndex = z;
  });
}
/* пока палец на экране, прежнюю картинку только прячем: если её убрать, телефон решит, что листают страницу */
function dress(el, w, sit, held){ el.classList.toggle("st", !!sit); if (held){ el.firstChild.style.display = "none"; el.insertAdjacentHTML("afterbegin", face(w, sit)); } else el.innerHTML = face(w, sit); A.pokes(); }
/* отпустили: если под ним диван, кровать, стул или лошадка со свободным местом, садится */
function land(el, w, p){
  var scr = document.getElementById("wscr"), W0 = scr.clientWidth, H0 = scr.clientHeight, h = el.firstChild.offsetHeight * far(p.y), hip = p.y * H0 / 100 - h * (w === "hd" ? .36 : .22), best = null;
  Object.keys(SEAT).forEach(function(id){
    if (!out(id) || !here(id)) return; var o = S.world[id], z = it(id)[3], dx = (p.x - o.x) * W0 / 100, dy = hip - (o.y * H0 / 100 - z * SEAT[id][1]), d = Math.abs(dx) + Math.abs(dy); if (Math.abs(dx) > z * .55 + 12 || Math.abs(dy) > 55) return;
    var n = free(id, p, dx > 0); if (n < 0) return; if (!best || d < best.d) best = {id:id, n:n, d:d};
  });
  if (best){ p.on = best.id; p.n = best.n; Live.sfx("pop"); } else { p.y = Math.max(78, Math.min(97, p.y)); Live.sfx("tap"); }
  place(); A.save(); if (best) Live.burstAt(el, ["💛","✨"], 7, 70);
}
function carry(el){
  var w = el.dataset.who, p = spotOf(w), t = 0, hold = false, moved = false;
  function grab(){ hold = true; var s = document.getElementById("wscr"); if (p.on){ p.x = +el.style.getPropertyValue("--x"); p.y = Math.min(99, parseFloat(el.style.top)); delete p.on; delete p.n; dress(el, w, false, true); } el.classList.remove("go"); el.style.setProperty("--k", far(p.y).toFixed(3)); el.classList.add("held"); Live.sfx("tap"); return s; }
  var mv = mover(el, p, 40, 99, function(){ el.style.setProperty("--k", far(p.y).toFixed(3)); }, true);
  el.addEventListener("touchmove", function(e){ if (hold && e.cancelable) e.preventDefault(); }, {passive:false});
  el.oncontextmenu = function(e){ e.preventDefault(); };
  el.onpointerdown = function(e){ if (e.button) return; moved = false; var x = e.clientX, y = e.clientY, id = e.pointerId; clearTimeout(t); el._s = [x, y]; t = setTimeout(function(){ if (!el._s) return; grab(); try { el.setPointerCapture(id); } catch(_){} mv.start(x, y); }, e.pointerType === "mouse" ? 120 : 220); };
  el.onpointermove = function(e){ if (!el._s) return; if (!hold){ if (Math.abs(e.clientX - el._s[0]) + Math.abs(e.clientY - el._s[1]) > 9){ clearTimeout(t); el._s = null; } return; } if (Math.abs(e.clientX - el._s[0]) + Math.abs(e.clientY - el._s[1]) > 6) moved = true; mv.move(e.clientX, e.clientY); };
  el.onpointerup = el.onpointercancel = function(){ clearTimeout(t); el._s = null; if (!hold) return; hold = false; mv.end(); el.classList.remove("held"); var g = mv.over(); if (g){ S.who[tab][w] = {x:HOME[tab][w].x, y:HOME[tab][w].y}; carryTo(g); return; } while (el.children.length > 1) el.lastChild.remove(); land(el, w, p); };
  /* после переноса нажатие не считается */
  el.addEventListener("click", function(e){ if (moved){ moved = false; e.stopPropagation(); e.preventDefault(); } }, true);
}
/* общее движение за пальцем. У края экрана сцена едет сама, и вещь можно унести в соседнюю комнату */
function mover(el, P, y0, y1, also, alive){
  var g = null, st = null, raf = 0, box = document.getElementById("wsc"), scr = document.getElementById("wscr");
  function edge(now){
    raf = 0; if (!st || g || !el.isConnected) return; var r = box.getBoundingClientRect(), v = st.cx < r.left + 34 ? -1 : st.cx > r.right - 34 ? 1 : 0; if (!v){ st.at = 0; return; }
    var was = scr.scrollLeft; scr.scrollLeft = was + v * Math.min(24, Math.max(1, (now - (st.at || now - 16)) * .42)); st.at = now; if (scr.scrollLeft !== was) put(); raf = requestAnimationFrame(edge);
  }
  function put(){
    P.x = Math.max(-96, Math.min(edgeX(), st.l + (st.cx - st.x + scr.scrollLeft - st.s) / scr.clientWidth * 100)); P.y = Math.max(y0, Math.min(y1, st.t + (st.cy - st.y) / scr.clientHeight * 100));
    el.style.setProperty("--x", P.x); el.style.top = P.y + "%"; el.style.zIndex = Math.round(P.y); if (also) also();
  }
  return {start:function(x, y){ st = {x:x, y:y, cx:x, cy:y, s:scr.scrollLeft, l:P.x, t:P.y}; }, move:function(x, y){ if (!st) return; st.cx = x; st.cy = y; put(); glow(g = goal(x, y, alive)); if (!raf) raf = requestAnimationFrame(edge); }, end:function(){ st = null; }, over:function(){ var o = g; g = null; glow(null); return o; }};
}
function drag(el){
  var st = null, id = el.dataset.id, pt = Pets.has(id), x = it(id), P = pt ? Pets.pos(id) : S.world[id], mv = mover(el, P, 16, 99, SEAT[id] ? function(){ place(true); } : null, !!LIFE[id]);
  el.onpointerdown = function(e){ st = {x:e.clientX, y:e.clientY, mv:false}; mv.start(e.clientX, e.clientY); try { el.setPointerCapture(e.pointerId); } catch(_){} };
  el.onpointermove = function(e){
    if (!st) return; if (!st.mv && Math.abs(e.clientX - st.x) + Math.abs(e.clientY - st.y) < 7) return;
    if (!st.mv){ st.mv = true; if (LIFE[id]){ lift(el, id, P); mv.start(st.x, st.y); } el.classList.add("held"); } mv.move(e.clientX, e.clientY);
  };
  el.onpointerup = el.onpointercancel = function(e){ if (!st) return; var m = st.mv; st = null; mv.end(); el.classList.remove("held"); var g = mv.over(); if (m && g){ carryTo(g, id); return; } if (m){ if (LIFE[id]) drop(el, id, P); A.save(); Live.sfx("tap"); } else if (e.type === "pointerup") poke(); };
  /* собака и кошка по нажатию подают голос и меняют позу, на диване просыпаются */
  function poke(){ if (BEAST[id]){ still(el); if (!P.on) P.x = seen(el), el.style.setProperty("--x", P.x); pose(id, P.on ? "lie" : {stand:"sit", sit:"lie"}[POSE[id] || "stand"] || "stand"); el._t = 6; voice(id); Live.burstAt(el, ["💛","✨"], 7, 70); return; } if (LIFE[id] && voice(id)){ wiggle(el, x); return; } if (pt) Pets.squeeze(el, id); else wiggle(el, x); }
  el.onclick = function(e){ if (!e.detail) poke(); };
}

/* ---------- Достижения ---------- */
/* 0 английский, 1 начальная математика, 2 старшие классы, 3 олимпиада */
function nDone(s){ return Object.keys(S.done).filter(function(k){ return ({"m-":1, "s-":2, "g-":2, "l-":2, "x-":1, "o-":3, "oe":3, "or":3, "ou":3, "i-":4}[k.slice(0, 2)] || 0) === (s || 0); }).length; }
function nAll(){ return Object.keys(S.done).length; }
function nWords(){ return Object.keys(S.words).filter(function(k){ return S.words[k].ok > 0; }).length; }
/* знает: вспомнил в три разных дня */
function nKnow(){ return Object.keys(S.words).filter(function(k){ return S.words[k].n > 2; }).length; }
function isl(id){ var I = window.ISL.filter(function(x){ return x.id === id; })[0]; return I.L.filter(function(l){ return S.done[l.id]; }).length; }
var AC = [
 ["first","🐣",1,nAll,["Первый шаг","Birinchi qadam","First step"],["Пройди 1 урок","1 ta dars o‘t","Finish 1 lesson"]],
 ["abc","🔤",5,function(){ return isl("abc"); },["Знаток букв","Harflar bilimdoni","Letter expert"],["Пройди Остров букв","Harflar orolini o‘t","Finish Alphabet Island"]],
 ["les10","🎒",10,nAll,["Ученик академии","Akademiya o‘quvchisi","Academy student"],["Пройди 10 уроков","10 ta dars o‘t","Finish 10 lessons"]],
 ["les30","🎓",30,nAll,["Выпускник","Bitiruvchi","Graduate"],["Пройди 30 уроков","30 ta dars o‘t","Finish 30 lessons"]],
 ["w20","💬",20,nWords,["Говорун","So‘zamol","Chatterbox"],["Узнай 20 слов","20 ta so‘z o‘rgan","Learn 20 words"]],
 ["w80","📚",80,nWords,["Книжный герой","Kitob qahramoni","Book hero"],["Узнай 80 слов","80 ta so‘z o‘rgan","Learn 80 words"]],
 ["m5","➕",5,function(){ return nDone(1); },["Счётчик","Hisobchi","Counter"],["Пройди 5 тем математики","5 ta matematika mavzusi","Finish 5 maths topics"]],
 ["m16","🧮",16,function(){ return nDone(1); },["Мастер чисел","Sonlar ustasi","Number master"],["Пройди 16 тем математики","16 ta matematika mavzusi","Finish 16 maths topics"]],
 ["s13","🧭",13,function(){ return nDone(2); },["Путь к вершине","Cho‘qqi sari yo‘l","Road to the top"],["Пройди 13 тем алгебры, геометрии или логики","Algebra, geometriya yoki mantiqdan 13 mavzu o‘t","Finish 13 topics in algebra, geometry or logic"]],
 ["o5","🥇",5,function(){ return nDone(3); },["Олимпиец","Olimpiadachi","Olympian"],["Пройди 5 тем олимпиады","Olimpiadaning 5 mavzusini o‘t","Finish 5 olympiad topics"]],
 ["i10","🎧",10,function(){ return nDone(4); },["Готов к экзамену","Imtihonga tayyor","Exam explorer"],["Пройди 10 уроков IELTS","IELTSning 10 darsini o‘t","Finish 10 IELTS lessons"]],
 ["perf","🌟",5,function(){ return Object.keys(S.done).filter(function(k){ return S.done[k].stars === 3; }).length; },["Звездочёт","Yulduz yig‘uvchi","Star collector"],["Получи 3 звезды в 5 уроках","5 ta darsda 3 yulduz ol","Get 3 stars in 5 lessons"]],
 ["combo","🔥",10,function(){ return S.best || 0; },["В ударе","Olov","On fire"],["10 верных ответов подряд","Ketma-ket 10 ta to‘g‘ri javob","10 right answers in a row"]],
 ["st3","📅",3,function(){ return S.dn || 0; },["Три дня вместе","Uch kun birga","Three days"],["Занимайся в 3 разных дня","3 xil kunda shug‘ullan","Learn on 3 different days"]],
 ["st7","🏆",7,function(){ return S.dn || 0; },["Семь дней вместе","Yetti kun birga","Seven days"],["Занимайся в 7 разных дней","7 xil kunda shug‘ullan","Learn on 7 different days"]],
 ["chest","🎁",5,function(){ return S.chests || 0; },["Искатель сокровищ","Xazina izlovchi","Treasure hunter"],["Открой 5 сундуков дня","5 ta kun sandig‘ini och","Open 5 daily chests"]],
 ["deco","🏡",5,function(){ return Object.keys(S.world || {}).length; },["Дизайнер","Dizayner","Designer"],["Поставь 5 вещей в своём мире","Dunyoingga 5 ta buyum qo‘y","Place 5 things in your world"]]
];
function check(){
  S.ach = S.ach || {}; var got = AC.filter(function(a){ return !S.ach[a[0]] && a[3]() >= a[2]; }); setTimeout(grew, 300); if (!got.length) return;
  got.forEach(function(a){ S.ach[a[0]] = Date.now(); S.coins += 20; }); A.save();
  got.forEach(popA);
  var c = document.getElementById("cn"); if (c) c.textContent = "🪙 " + S.coins;
}
function popA(a){ pop(a[1], N("newA").replace("{t}", I18.deep(a[4][li()])), "🪙 +20"); }
/* поздравления идут по очереди */
var line = [];
function pop(ic, t, s){ line.push([ic, t, s]); if (line.length === 1) show(); }
function show(){
  var ic = line[0][0], t = line[0][1], s = line[0][2];
  var o = document.querySelector(".achp"); if (o) o.remove();
  var d = document.createElement("div"); d.className = "achp"; d.setAttribute("role", "status"); d.innerHTML = '<span class="medal">' + ic + '</span><span><b>' + t + '</b><small>' + s + '</small></span>'; document.body.appendChild(d);
  Live.sfx("open"); Live.burstAt(d.querySelector(".medal"), ["⭐","✨"], 12, 90); setTimeout(function(){ d.remove(); line.shift(); if (line.length) setTimeout(show, 200); }, 2800);
}
function ach(){
  check(); var n = AC.filter(function(a){ return S.ach[a[0]]; }).length, up = S.stars % 100;
  A.screen("ach", A.top(A.T("ach"), "home") + '<div class="card lvl"><img src="' + Live.hpic("h_excited") + '" alt=""><div><b class="big">' + A.T("lvl") + ' ' + A.level() + '</b><div class="prog big"><i style="width:' + up + '%"></i></div><small>⭐ ' + up + ' / 100 · 🏅 ' + n + ' / ' + AC.length + '</small></div></div><div class="achs">' +
    AC.map(function(a, i){ var v = Math.min(a[2], a[3]()), on = S.ach[a[0]]; return '<div class="ach' + (on ? " on" : "") + '" style="animation-delay:' + i * 35 + 'ms"><span class="medal">' + a[1] + '</span><b>' + a[4][li()] + '</b><small>' + a[5][li()] + '</small>' + (on ? '<em>✓ ' + N("got") + '</em>' : '<span class="prog"><i style="width:' + v / a[2] * 100 + '%"></i></span><small>' + v + ' / ' + a[2] + '</small>') + '</div>'; }).join("") + '</div>');
  A.wire(); A.app.querySelectorAll(".ach.on .medal").forEach(function(m){ m.onclick = function(){ Live.act(m, "spin"); Live.sfx("star", 1); Live.burstAt(m, ["⭐","✨"], 9, 70); }; });
}

/* ---------- Задания дня ---------- */
var TK = {toon:["🎬",1], okE:["🔤",12], okM:["🔢",8], lesson:["🏝️",1], perf:["🌟",1], fresh:["🧭",1], rev:["🔁",1]};
function key(d){ return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function day(){
  var k = key(new Date());
  if (!S.day || S.day.k !== k){
    var n = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), rev = nDone() > 0 && (n % 2 || A.toRepeat().length > 5);
    S.day = {k:k, t:[rev ? "rev" : "okE", "okM", ["lesson", "perf", "fresh"][n % 3]], p:{}, c:{}, chest:0}; A.save();
  }
  /* мультик дня первым, пока сундук не открыт; дошкольникам он ещё труден */
  if (window.Toon && Toon.fits() && !S.day.chest && S.day.t.indexOf("toon") < 0){ S.day.t.unshift("toon"); A.save(); }
  return S.day;
}
function dayOk(t){ return (day().p[t] || 0) >= TK[t][1]; }
function track(w){
  var D = day(); D.p[w] = (D.p[w] || 0) + 1;
  if (w === "lesson"){ Rep.lesson(); var d = A.dayN(); S.days = S.days || []; if (S.days.indexOf(d) < 0){ S.days = S.days.slice(-13).concat(d); S.dn = (S.dn || 0) + 1; } }
}
/* Дни занятий только копятся и не сгорают. Из прежних версий берём лучшую серию. */
function days0(){
  if (S.dn !== undefined) return; var s = S.streak || {}, d = A.dayN(), i; S.dn = Math.max(s.max || 0, s.n || 0); S.days = [];
  if (s.last === key(new Date())) for (i = Math.min(s.n, 7) - 1; i >= 0; i--) S.days.push(d - i);
}
/* дни текущей недели, понедельник первый */
function week(){ var d = A.dayN(), mon = d - (new Date().getDay() + 6) % 7, w = []; for (var i = 0; i < 7; i++) w.push((S.days || []).indexOf(mon + i) >= 0); return w; }
function wdays(){ return {tg:"ДСЧПҶШЯ", kk:"ДСССЖСЖ", ar:"نثرخجسح", fr:"LMMJVSD", es:"LMXJVSD", pt:"STQQSSD"}[S.lang] || N("wd"); }
function dailyLeft(){ var D = day(); return D.chest ? 0 : D.t.filter(function(t){ return !D.c[t]; }).length || 1; }
function daily(){
  var D = day(), all = D.t.every(function(t){ return D.c[t]; }), wk = week(), wn = wk.filter(Boolean).length;
  A.screen("daily", A.top(A.T("daily"), "home") + '<div class="fox-talk">' + Live.pup("fr") + '<div class="bubble">' + N("dayT") + '</div></div><div class="card strk"><span>🌱</span><b>' + N("week").replace("{n}", wn) + '<small>' + N("total").replace("{n}", S.dn || 0) + '</small></b><span class="days" data-nt="1">' + wk.map(function(on, i){ return '<i class="' + (on ? "on" : "") + '">' + wdays()[i] + '</i>'; }).join("") + '</span></div>' +
    D.t.map(function(t, i){ var v = Math.min(TK[t][1], D.p[t] || 0), ok = dayOk(t), c = D.c[t]; return '<div class="les task' + (c ? " done" : ok ? " cur" : "") + '" style="animation-delay:' + i * 60 + 'ms"><span class="ic">' + TK[t][0] + '</span><span class="tx"><b>' + N(t) + '</b><span class="prog"><i style="width:' + v / TK[t][1] * 100 + '%"></i></span><small>' + v + ' / ' + TK[t][1] + ' · 🪙 10</small></span>' + (c ? '<span class="ok">✅</span>' : '<button class="' + (ok ? "take" : "goB") + '" data-k="' + t + '">' + N(ok ? "take" : "goT") + '</button>') + '</div>'; }).join("") +
    '<div class="card c chest' + (all && !D.chest ? " rdy" : D.chest ? " opn" : "") + '"><button id="ch" aria-label="' + N("chest") + '"><svg viewBox="0 0 120 100"><ellipse cx="60" cy="92" rx="50" ry="7" fill="#0002"/><g class="glow"><path d="M60 50L10 6M60 50L34 -4M60 50V-10M60 50L86 -4M60 50L110 6" stroke="#ffe98a" stroke-width="7" stroke-linecap="round"/></g><rect x="14" y="48" width="92" height="42" rx="6" fill="#a8672a"/><path d="M14 62h92M14 76h92" stroke="#8a5220" stroke-width="2.5"/><g class="ld"><path d="M14 50C14 18 106 18 106 50Z" fill="#c27f37"/><path d="M14 50h92v-6H14z" fill="#ffd84a"/></g><rect x="26" y="46" width="8" height="44" fill="#ffd84a"/><rect x="86" y="46" width="8" height="44" fill="#ffd84a"/><rect x="51" y="44" width="18" height="21" rx="5" fill="#ffe98a"/><circle cx="60" cy="53" r="3.4" fill="#7a4a1c"/><path d="M58.6 54h2.8v6h-2.8z" fill="#7a4a1c"/></svg></button><b class="big">' + N("chest") + '</b><p class="sub">' + (D.chest ? N("chestD") : N("chestP")) + '</p></div>');
  A.wire(); A.pokes();
  A.app.querySelectorAll(".take").forEach(function(b){ b.onclick = function(){ D.c[b.dataset.k] = 1; S.coins += 10; A.save(); Live.sfx("coin"); Live.burstAt(b, ["🪙"], 10, 100); setTimeout(function(){ if (A.app.classList.contains("s-daily")){ var y = scrollY; daily(); window.scrollTo(0, y); } }, 550); b.disabled = true; }; });
  A.app.querySelectorAll(".goB").forEach(function(b){ b.onclick = function(){ var k = b.dataset.k; Live.sfx("pop"); if (k === "toon"){ Toon.day(function(ok){ if (ok >= 0) track("toon"); A.save(); daily(); }); return; } if (k === "rev" && A.review()) return; if (k === "okM") HFA.setSubj(/^1/.test(S.age) ? "alg" : "math"); else if (k === "okE" || k === "rev" && !LNGS.of(S.subj)) HFA.setSubj("eng"); HFA.map(); }; });
  document.getElementById("ch").onclick = function(){
    if (D.chest) return; if (!all){ Live.sfx("no"); Live.act(this, "shy"); A.toast(N("chestP")); return; }
    D.chest = 1; S.chests = (S.chests || 0) + 1; var g = 45; S.coins += g; A.save();
    this.closest(".chest").classList.add("opn"); this.closest(".chest").classList.remove("rdy"); this.closest(".chest").querySelector(".sub").textContent = N("chestD"); Live.sfx("win"); Live.confetti(); Live.burstAt(this, ["🪙","⭐","💎"], 18, 150); A.toast(N("loot").replace("{n}", g), "h_wow"); setTimeout(check, 3000);
    if (S.snd && A.H && A.H.live && A.H.live(A.LANG(), "До завтра!")) setTimeout(function(){ if (A.app.classList.contains("s-daily")) A.H.say([["ru", "До завтра!"]]); }, 1500);
  };
}

/* ---------- Родителям ---------- */
function parents(){
  var st = S.stat || {ok:0, err:0}, tot = st.ok + st.err, E = window.ISL, M = window.MATH;
  function rows(L){ return L.map(function(I){ var d = I.L.filter(function(l){ return S.done[l.id]; }).length; return '<div class="prow"><span>' + I.ic + '</span><b>' + A.tr(I.t) + '</b><span class="prog"><i style="width:' + d / I.L.length * 100 + '%"></i></span><small>' + d + '/' + I.L.length + '</small></div>'; }).join(""); }
  /* одна строка на весь предмет */
  function sum(t, L){ var n = 0, d = 0; L.forEach(function(I){ I.L.forEach(function(l){ n++; if (S.done[l.id]) d++; }); }); return '<div class="prow"><span>' + L[0].ic + '</span><b>' + t + '</b><span class="prog"><i style="width:' + d / n * 100 + '%"></i></span><small>' + d + '/' + n + '</small></div>'; }
  var nl = nAll();
  A.screen("par", A.top(N("pT"), "home") + '<div class="stats">' + [[nl, "less"], [nKnow(), "words"], [nWords() - nKnow(), "learn"], [tot ? Math.round(st.ok / tot * 100) + "%" : "–", "right"], [S.dn || 0, "days"], [week().filter(Boolean).length, "wk"]].map(function(x){ return '<div class="card c"><b class="big">' + x[0] + '</b><small>' + N(x[1]) + '</small></div>'; }).join("") + '</div><p class="sub sm">' + N("wNote") + '</p>' + Rep.card() + Errs.card() +
    '<div class="card"><b>' + N("tip") + '</b><p class="ph">' + A.T("eng") + '</p>' + rows(E) + '<p class="ph">' + A.T("math") + '</p>' + rows(M) + ["GRAM", "RUS", "OZB", "READ", "ALG", "GEO", "SCI", "EARTH", "HIST", "MENT", "LOGIC", "CHESS"].map(function(k){ return '<p class="ph">' + A.M("S")[{GRAM:"gram", RUS:"rus", OZB:"ozb", READ:"read", ALG:"alg", GEO:"geo", SCI:"sci", EARTH:"earth", HIST:"hist", MENT:"ment", LOGIC:"logic", CHESS:"chess"}[k]][0] + '</p>' + rows(window[k]); }).join("") + '<p class="ph">' + A.M("S").oly[0] + '</p>' + ["OLA", "OLG", "OLY", "OLE", "OLR", "OLU"].map(function(k){ return sum(A.M("olN")[k.toLowerCase()], window[k]); }).join("") + '<p class="ph">' + A.M("langs") + '</p>' + LNGS.all.map(function(g){ return sum(A.M("S")["l-" + g][0], LNGS.list[g]); }).join("") + '<p class="ph">IELTS</p>' + [["5", "IELTS"], ["6", "IE6"], ["7", "IE7"], ["7,5+", "IE8"]].map(function(x){ return sum(x[0], window[x[1]]); }).join("") + '</div>' +
    '<div class="card"><b>' + N("hard") + '</b><p class="rw">' + (A.toRepeat().length ? A.toRepeat().slice(0, 24).map(function(w){ return '<span>' + A.esc(w.replace(/^(ar|fr|es|pt|de):/, "")) + '</span>'; }).join("") : N("none")) + '</p></div>' +
    Acc.button() + '<button class="opt lngb" id="lng">🌐 <span>' + A.T("lang") + '</span><b>' + A.langName() + '</b></button><div class="card"><b>' + N("age") + '</b>' + A.clsGrid(typeof S.cls === "number" ? S.cls : -1) +
    [["snd", S.snd], ["mus", S.mus]].map(function(x){ return '<button class="tog' + (x[1] ? " on" : "") + '" role="switch" aria-checked="' + !!x[1] + '" data-s="' + x[0] + '">' + N(x[0]) + '<i></i></button>'; }).join("") + '</div>' +
    Rep.restCard() + Pin.row() + '<button class="opt" id="kdt" data-nt="1">🧸 ' + Kid.U.name[Kid.li()] + ': ' + Kid.U.tT[Kid.li()].toLowerCase() + '<span class="ck">→</span></button><p class="sub">' + (Acc.on() ? Acc.priv() + N("priv").replace(/^[^.]*\./, "") : N("priv")) + '</p>' + Info.rows(A.LANG()) + '<button class="opt" id="out">⎋ ' + A.T("exit") + '</button><button class="link red" id="rs">' + N("reset") + '</button>');
  A.wire();
  A.app.querySelectorAll("[data-c]").forEach(function(b){ b.onclick = function(){ A.setCls(+b.dataset.c); A.save(); var y = scrollY; parents(); window.scrollTo(0, y); }; });
  A.app.querySelectorAll("[data-s]").forEach(function(b){ b.onclick = function(){ var k = b.dataset.s; S[k] = !S[k]; A.save(); b.classList.toggle("on", S[k]); b.setAttribute("aria-checked", S[k]); if (S[k]) Live.sfx("pop"); }; });
  document.getElementById("lng").onclick = function(){ A.langScr("par"); };
  var ac = document.getElementById("acc"); if (ac) ac.onclick = function(){ Live.sfx("pop"); Acc.open(); };
  Errs.wire(); Rep.wire(); Pin.wire(function(){ var y = scrollY; parents(); window.scrollTo(0, y); });
  document.getElementById("out").onclick = A.askExit;
  document.getElementById("kdt").onclick = function(){ HFA.setSubj("kid"); Kid.tips(); };
  var sure = false; document.getElementById("rs").onclick = function(){
    if (!sure){ sure = true; this.textContent = N("sure"); return; }
    ["done","words","mlv","world","ach","streak","day","stat"].forEach(function(k){ S[k] = {}; }); S.day = null; S.streak = null; S.days = []; S.dn = 0; S.stat = null; S.mk = {}; S.mks = {}; ["iw","chg","chp","chw","tb"].forEach(function(k){ delete S[k]; }); Kid.forget(); Errs.clear(); Rep.clear(); S.review = []; S.stars = S.coins = S.best = S.chests = 0; A.save(); Acc.reset(); A.home();
  };
}
window.W = {init:function(a){ A = a; S = a.S; days0(); }, world:world, ach:ach, daily:daily, parents:parents, check:check, track:track, dailyLeft:dailyLeft};
})();
