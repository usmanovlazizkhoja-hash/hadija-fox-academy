/* Hadija & Fox Academy — новые острова English (6–20).
   Слово: картинка|английский|русский|узбекский|вид|произношение русскими буквами|предложение
   вид: u неисчисляемое, p множественное, s фраза или несколько слов. Произношение узбекскими буквами строится из русского. */
(function(){
"use strict";
var LAT = {"а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"x","ц":"ts","ч":"ch","ш":"sh","щ":"sh","ы":"i","э":"e","ю":"yu","я":"ya","ь":"","ъ":""};
function lat(s){ return s.split("").map(function(c){ return LAT[c] === undefined ? c : LAT[c]; }).join(""); }
function I(id, ic, c, ru, uz, en, sru, suz, sen, L){ return {id:id, ic:ic, c:c, t:{ru:ru, uz:uz, en:en}, s:{ru:sru, uz:suz, en:sen}, L:L}; }
function L(id, k, ru, uz, en, w){
  return {id:id, k:k, t:{ru:ru, uz:uz, en:en}, w:w.trim().split("\n").map(function(x){ var p = x.trim().split("|"); return [p[0], p[1], p[2], p[3], p[4] || "", p[5], lat(p[5]), p[6] || ""]; })};
}
window.ISL.push(
I("home", "🏠", "#e8873a", "Остров дома", "Uy oroli", "Home Island", "Комнаты, посуда и вещи", "Xonalar, idishlar va buyumlar", "Rooms, dishes and things", [
 L("ho1", "w", "В комнате", "Xonada", "In the room", `🛏️|bed|кровать|karavot||бэд
 🚪|door|дверь|eshik||до
 🪟|window|окно|deraza||уиндоу
 🛋️|sofa|диван|divan||соуфа
 💡|lamp|лампа|lampa||лэмп`),
 L("ho2", "w", "На кухне", "Oshxonada", "In the kitchen", `🥄|spoon|ложка|qoshiq||спун
 🔪|knife|нож|pichoq||найф
 🍽️|plate|тарелка|likop||плейт
 ☕|cup|чашка|piyola||кап
 🫖|teapot|чайник|choynak||типот`),
 L("ho3", "w", "В ванной", "Hammomda", "In the bathroom", `🧼|soap|мыло|sovun|u|соуп
 🪥|toothbrush|зубная щётка|tish cho‘tkasi||тусбраш
 🛁|bath|ванна|vanna||бас
 🚿|shower|душ|dush||шауэр
 🪞|mirror|зеркало|ko‘zgu||мирор`),
 L("ho4", "g", "Вещи дома", "Uydagi buyumlar", "Things at home", `📦|box|коробка|quti||бокс|The box is big.
 🧹|broom|метла|supurgi||брум|The broom is clean.
 🧺|basket|корзина|savat||баскит|The basket is full.
 🕯️|candle|свеча|sham||кэндл|The candle is hot.
 📱|phone|телефон|telefon||фоун|The phone is new.`)]),
I("wear", "👕", "#c05ad6", "Остров одежды", "Kiyim oroli", "Clothes Island", "Что надеть сегодня", "Bugun nima kiyamiz", "What to wear today", [
 L("we1", "w", "На каждый день", "Har kuni", "Every day", `👕|shirt|рубашка|ko‘ylak||шёрт
 🩳|shorts|шорты|shorti|p|шортс
 👢|boots|сапоги|etik|p|бутс
 🩴|sandals|сандалии|sandal|p|сэндалз
 🥿|slippers|тапочки|shippak|p|слипэрз`),
 L("we2", "w", "Украшения и мелочи", "Bezak va mayda buyumlar", "Little things", `💍|ring|кольцо|uzuk||ринг
 ⌚|watch|наручные часы|qo‘l soati||уотч
 👓|glasses|очки|ko‘zoynak|p|гласиз
 👛|purse|кошелёк|hamyon||пёрс
 👔|tie|галстук|galstuk||тай`),
 L("we3", "g", "Я ношу", "Men kiyaman", "I wear", `👗|dress|платье|ko‘ylak (ayollar)||дрэс|She has a red dress.
 🧥|coat|пальто|palto||коут|I wear a warm coat.
 🧢|cap|кепка|kepka||кэп|He has a blue cap.
 🧦|socks|носки|paypoq|p|сокс|My socks are white.
 👟|shoes|ботинки|poyabzal|p|шуз|My shoes are new.`),
 L("we4", "s", "Собираемся", "Kiyinamiz", "Getting dressed", `🧥|Put on your coat.|Надень пальто.|Paltoingni kiy.|s|пут он ё коут
 👟|Where are my shoes?|Где мои ботинки?|Poyabzalim qani?|s|уэа а май шуз
 👗|I like your dress.|Мне нравится твоё платье.|Ko‘ylaging menga yoqdi.|s|ай лайк ё дрэс
 🧤|It is cold today.|Сегодня холодно.|Bugun sovuq.|s|ит из коулд тудэй
 👍|I am ready.|Я готов.|Men tayyorman.|s|ай эм рэди`)]),
I("city", "🏙️", "#2f9fe0", "Остров города", "Shahar oroli", "City Island", "Здания, улицы, дорога", "Binolar, ko‘chalar, yo‘l", "Buildings, streets, the way", [
 L("ci1", "w", "Здания 1", "Binolar 1", "Buildings 1", `🏠|house|дом|uy||хаус
 🏥|hospital|больница|kasalxona||хоспитл
 🏦|bank|банк|bank||бэнк
 🏪|shop|магазин|do‘kon||шоп
 🏨|hotel|гостиница|mehmonxona||хоутэл`),
 L("ci2", "w", "Здания 2", "Binolar 2", "Buildings 2", `🏛️|museum|музей|muzey||мьюзиэм
 🏰|castle|замок|qasr||касл
 🕌|mosque|мечеть|masjid||моск
 🏭|factory|завод|zavod||фэктори
 🗽|statue|статуя|haykal||стэчу`),
 L("ci3", "w", "На улице", "Ko‘chada", "In the street", `🌉|bridge|мост|ko‘prik||бридж
 🛣️|road|дорога|yo‘l||роуд
 ⛲|fountain|фонтан|favvora||фаунтин
 🏞️|park|парк|park||пак
 🚦|traffic light|светофор|svetofor|s|трэфик лайт`),
 L("ci4", "g", "Куда идти?", "Qayoqqa boramiz?", "Which way?", `⬅️|left|налево|chapga|s|лэфт|Turn left here.
 ➡️|right|направо|o‘ngga|s|райт|Turn right at the bank.
 ⬆️|straight|прямо|to‘g‘riga|s|стрейт|Go straight on.
 🛑|stop|стоп|to‘xta|s|стоп|Stop at the red light.
 🗺️|map|карта|xarita||мэп|Look at the map.`)]),
I("trip", "🚂", "#33b07a", "Остров путешествий", "Sayohat oroli", "Travel Island", "Машины, вокзал, дорога", "Mashinalar, vokzal, yo‘l", "Vehicles, station, journeys", [
 L("tr1", "w", "Машины-помощники", "Yordamchi mashinalar", "Helping vehicles", `🚚|truck|грузовик|yuk mashinasi||трак
 🚜|tractor|трактор|traktor||трэктэр
 🚑|ambulance|скорая помощь|tez yordam||эмбьюлэнс
 🚒|fire engine|пожарная машина|o‘t o‘chirish mashinasi|s|файэр энджин
 🚓|police car|полицейская машина|politsiya mashinasi|s|пэлис ка`),
 L("tr2", "w", "Ещё транспорт", "Yana transport", "More transport", `🚋|tram|трамвай|tramvay||трэм
 🏍️|motorbike|мотоцикл|mototsikl||моутэбайк
 🛴|scooter|самокат|samokat||скутэр
 🚇|metro|метро|metro||мэтроу
 🛶|canoe|каноэ|kanoe||кэну`),
 L("tr3", "w", "На вокзале", "Vokzalda", "At the station", `🎫|ticket|билет|chipta||тикит
 🧳|suitcase|чемодан|chamadon||суткейс
 🛂|passport|паспорт|pasport||паспорт
 🎒|backpack|рюкзак|ryukzak||бэкпэк
 🧭|compass|компас|kompas||кампэс`),
 L("tr4", "g", "Как мы едем", "Nimada boramiz", "How we travel", `🚌|bus|автобус|avtobus||бас|I go to school by bus.
 🚂|train|поезд|poyezd||трейн|The train is very long.
 ✈️|plane|самолёт|samolyot||плейн|We go to London by plane.
 🚲|bike|велосипед|velosiped||байк|He can ride a bike.
 🚕|taxi|такси|taksi||тэкси|She takes a taxi home.`)]),
I("nature", "🌳", "#46b96c", "Остров природы", "Tabiat oroli", "Nature Island", "Лес, горы, небо", "O‘rmon, tog‘lar, osmon", "Forest, mountains, sky", [
 L("na1", "w", "В лесу", "O‘rmonda", "In the forest", `🌳|tree|дерево|daraxt||три
 🌸|flower|цветок|gul||флауэр
 🍁|leaf|лист|barg||лиф
 🍄|mushroom|гриб|qo‘ziqorin||машрум
 🌵|cactus|кактус|kaktus||кэктэс`),
 L("na2", "w", "Горы и море", "Tog‘ va dengiz", "Mountains and sea", `⛰️|mountain|гора|tog‘||маунтин
 🌊|sea|море|dengiz|u|си
 🏝️|island|остров|orol||айлэнд
 🏜️|desert|пустыня|cho‘l||дэзэрт
 🌋|volcano|вулкан|vulqon||волкейноу`),
 L("na3", "w", "На небе", "Osmonda", "In the sky", `🌙|moon|луна|oy||мун
 ⭐|star|звезда|yulduz||ста
 🌍|planet|планета|sayyora||плэнит
 ⚡|lightning|молния|chaqmoq|u|лайтнинг
 ☄️|comet|комета|kometa||комит`),
 L("na4", "g", "Какая погода?", "Ob-havo qanday?", "What is the weather?", `☀️|sunny|солнечно|quyoshli|s|сани|It is sunny today.
 🌧️|rainy|дождливо|yomg‘irli|s|рейни|It was rainy yesterday.
 💨|windy|ветрено|shamolli|s|уинди|It is windy in autumn.
 🌨️|snowy|снежно|qorli|s|сноуи|It is snowy in winter.
 ☁️|cloudy|облачно|bulutli|s|клауди|It is cloudy this morning.`)]),
I("zoo", "🦒", "#ffb21e", "Остров диких зверей", "Yovvoyi hayvonlar oroli", "Wild Animal Island", "Звери из разных стран", "Turli mamlakat hayvonlari", "Animals from many lands", [
 L("zo1", "w", "Саванна", "Savanna", "The savanna", `🦒|giraffe|жираф|jirafa||джираф
 🦛|hippo|бегемот|begemot||хипоу
 🦏|rhino|носорог|karkidon||райноу
 🐆|leopard|леопард|qoplon||лэпэрд
 🐪|camel|верблюд|tuya||кэмл`),
 L("zo2", "w", "Лес", "O‘rmon", "The forest", `🐺|wolf|волк|bo‘ri||уулф
 🦌|deer|олень|bug‘u||диэ
 🦔|hedgehog|ёж|tipratikan||хэджхог
 🐿️|squirrel|белка|olmaxon||скуирэл
 🐗|boar|кабан|to‘ng‘iz||бо`),
 L("zo3", "w", "Джунгли и пустыня", "Jungli va cho‘l", "Jungle and desert", `🐅|tiger|тигр|yo‘lbars||тайгэр
 🐍|snake|змея|ilon||снейк
 🐊|crocodile|крокодил|timsoh||крокэдайл
 🦎|lizard|ящерица|kaltakesak||лизэрд
 🦍|gorilla|горилла|gorilla||гэрилэ`),
 L("zo4", "g", "Что они умеют", "Ular nima qila oladi", "What they can do", `🐼|panda|панда|panda||пэндэ|The panda eats leaves.
 🦘|kangaroo|кенгуру|kenguru||кэнгэру|A kangaroo can jump high.
 🐢|turtle|черепаха|toshbaqa||тёртл|The turtle is very slow.
 🐘|elephant|слон|fil||элифэнт|An elephant is big and strong.
 🦇|bat|летучая мышь|ko‘rshapalak||бэт|A bat sleeps in the day.`)]),
I("ocean", "🐬", "#4a8cff", "Остров моря и неба", "Dengiz va osmon oroli", "Sea and Sky Island", "Рыбы, птицы, насекомые", "Baliqlar, qushlar, hasharotlar", "Fish, birds and insects", [
 L("oc1", "w", "Под водой", "Suv ostida", "Under water", `🐳|whale|кит|kit||уэйл
 🐬|dolphin|дельфин|delfin||долфин
 🦈|shark|акула|akula||шак
 🐙|octopus|осьминог|sakkizoyoq||октэпэс
 🦀|crab|краб|qisqichbaqa||крэб`),
 L("oc2", "w", "Птицы", "Qushlar", "Birds", `🦅|eagle|орёл|burgut||игл
 🦜|parrot|попугай|to‘tiqush||пэрэт
 🦉|owl|сова|boyo‘g‘li||аул
 🐧|penguin|пингвин|pingvin||пэнгуин
 🐔|chicken|курица|tovuq||чикин`),
 L("oc3", "w", "Насекомые", "Hasharotlar", "Insects", `🦋|butterfly|бабочка|kapalak||батэрфлай
 🐝|bee|пчела|ari||би
 🐜|ant|муравей|chumoli||энт
 🐞|ladybird|божья коровка|xonqizi||лейдибёрд
 🐌|snail|улитка|shilliqqurt||снейл`),
 L("oc4", "g", "Кто где живёт", "Kim qayerda yashaydi", "Where they live", `🐟|fish|рыба|baliq||фиш|Fish live in the sea.
 🦆|duck|утка|o‘rdak||дак|The duck swims in the lake.
 🐦|bird|птица|qush||бёрд|The bird lives in a tree.
 🕷️|spider|паук|o‘rgimchak||спайдэр|A spider has eight legs.
 🦭|seal|тюлень|tyulen||сил|The seal likes cold water.`)]),
I("food", "🍕", "#f0665a", "Остров вкусной еды", "Mazali taomlar oroli", "Tasty Food Island", "Овощи, фрукты, обед", "Sabzavot, meva, tushlik", "Vegetables, fruit, lunch", [
 L("fo1", "w", "Овощи", "Sabzavotlar", "Vegetables", `🥔|potato|картошка|kartoshka||пэтэйтоу
 🧅|onion|лук|piyoz||аньен
 🥒|cucumber|огурец|bodring||кьюкамбэр
 🌽|corn|кукуруза|makkajo‘xori|u|корн
 🍆|eggplant|баклажан|baqlajon||эгплант`),
 L("fo2", "w", "Фрукты и ягоды", "Meva va rezavorlar", "Fruit and berries", `🍋|lemon|лимон|limon||лэмэн
 🍐|pear|груша|nok||пэа
 🍒|cherry|вишня|gilos||чэри
 🍓|strawberry|клубника|qulupnay||стробэри
 🍑|peach|персик|shaftoli||пич`),
 L("fo3", "w", "Обед", "Tushlik", "Lunch", `🍕|pizza|пицца|pitsa|u|питсэ
 🍲|soup|суп|sho‘rva|u|суп
 🍚|rice|рис|guruch|u|райс
 🥗|salad|салат|salat|u|сэлэд
 🥪|sandwich|бутерброд|buterbrod||сэнуич`),
 L("fo4", "w", "Сладкое и приправы", "Shirinlik va ziravorlar", "Sweet and salty", `🍯|honey|мёд|asal|u|хани
 🧂|salt|соль|tuz|u|солт
 🧈|butter|сливочное масло|sariyog‘|u|батэр
 🍪|cookie|печенье|pechenye||куки
 🍫|chocolate|шоколад|shokolad|u|чоклит`),
 L("fo5", "g", "Я люблю", "Men yoqtiraman", "I like", `🍉|watermelon|арбуз|tarvuz||уотэрмэлэн|I like watermelon in summer.
 🥩|meat|мясо|go‘sht|u|мит|My father cooks meat.
 🍟|chips|картофель фри|fri kartoshka|p|чипс|We eat chips on Sunday.
 🥣|porridge|каша|bo‘tqa|u|порридж|I have porridge for breakfast.
 🥤|drink|напиток|ichimlik||дринк|Can I have a drink?`)]),
I("jobs", "👷", "#8a6bd8", "Остров профессий", "Kasblar oroli", "Jobs Island", "Кем я стану?", "Men kim bo‘laman?", "What will I be?", [
 L("jo1", "w", "Кем работают 1", "Kasblar 1", "Jobs 1", `🧑‍⚕️|doctor|врач|shifokor||доктэр
 🧑‍🍳|cook|повар|oshpaz||кук
 🧑‍🌾|farmer|фермер|fermer||фармэр
 🧑‍✈️|pilot|лётчик|uchuvchi||пайлэт
 👷|builder|строитель|quruvchi||билдэр`),
 L("jo2", "w", "Кем работают 2", "Kasblar 2", "Jobs 2", `🧑‍🚒|firefighter|пожарный|o‘t o‘chiruvchi||файэрфайтэр
 🧑‍🎤|singer|певец|qo‘shiqchi||сингэр
 🧑‍🎨|artist|художник|rassom||атист
 🧑‍🔬|scientist|учёный|olim||сайэнтист
 🧑‍🚀|astronaut|космонавт|kosmonavt||эстрэнот`),
 L("jo3", "w", "Инструменты", "Asboblar", "Tools", `🔨|hammer|молоток|bolg‘a||хэмэр
 ✂️|scissors|ножницы|qaychi|p|сизэрз
 🪜|ladder|лестница|narvon||лэдэр
 🖌️|brush|кисть|mo‘yqalam||браш
 📷|camera|фотоаппарат|fotoapparat||кэмэрэ`),
 L("jo4", "g", "Что они делают", "Ular nima qiladi", "What they do", `🧑‍🏫|teacher|учитель|o‘qituvchi||тичэр|A teacher works at school.
 🧑‍💻|programmer|программист|dasturchi||проугрэмэр|A programmer writes games.
 🧑‍🔧|mechanic|механик|mexanik||микэник|A mechanic repairs cars.
 👮|police officer|полицейский|politsiyachi|s|пэлис офисэр|A police officer helps people.
 🧑‍🎓|student|студент|talaba||стьюдэнт|A student reads many books.`)]),
I("sport", "⚽", "#2fae72", "Остров спорта и игр", "Sport va o‘yinlar oroli", "Sport and Games Island", "Спорт, музыка, игрушки", "Sport, musiqa, o‘yinchoqlar", "Sport, music, toys", [
 L("sp1", "w", "Спорт", "Sport", "Sports", `⚽|football|футбол|futbol|u|футбол
 🏀|basketball|баскетбол|basketbol|u|баскитбол
 🎾|tennis|теннис|tennis|u|тэнис
 🏐|volleyball|волейбол|voleybol|u|волибол
 ♟️|chess|шахматы|shaxmat|u|чэс`),
 L("sp2", "w", "Музыка", "Musiqa", "Music", `🎸|guitar|гитара|gitara||гита
 🎹|piano|пианино|pianino||пиэноу
 🥁|drum|барабан|baraban||драм
 🎺|trumpet|труба|karnay||трампит
 🎤|microphone|микрофон|mikrofon||майкрэфоун`),
 L("sp3", "w", "Игрушки", "O‘yinchoqlar", "Toys", `🪁|kite|воздушный змей|varrak||кайт
 🧸|teddy|плюшевый мишка|ayiqcha||тэди
 🤖|robot|робот|robot||роубот
 🧩|puzzle|головоломка|boshqotirma||пазл
 🪀|yoyo|йо-йо|yo-yo||йоуйоу`),
 L("sp4", "g", "Мы играем", "Biz o‘ynaymiz", "We play", `🏆|cup|кубок|kubok||кап|Our team wins the cup.
 🥅|goal|гол|gol||гоул|He kicks the ball into the goal.
 🎮|game|игра|o‘yin||гейм|I play a new game.
 🏊|swimming|плавание|suzish|u|суиминг|Swimming is good for you.
 🚴|cycling|велоспорт|velosport|u|сайклинг|We go cycling at the weekend.`)]),
I("verbs", "🏃", "#ff7a59", "Остров действий", "Harakatlar oroli", "Action Island", "Что я делаю каждый день", "Har kuni nima qilaman", "What I do every day", [
 L("ve1", "g", "Утром", "Ertalab", "In the morning", `⏰|wake up|просыпаться|uyg‘onmoq|s|уэйк ап|I wake up at seven.
 🧼|wash|мыть|yuvmoq|s|уош|I wash my face.
 👕|dress|одеваться|kiyinmoq|s|дрэс|I dress very quickly.
 🍳|cook|готовить|ovqat pishirmoq|s|кук|My mother cooks breakfast.
 🎒|go|идти|bormoq|s|гоу|I go to school at eight.`),
 L("ve2", "g", "В школе", "Maktabda", "At school", `📖|read|читать|o‘qimoq|s|рид|We read a story.
 ✍️|write|писать|yozmoq|s|райт|I write in my notebook.
 🎨|draw|рисовать|rasm chizmoq|s|дро|She draws a house.
 🔢|count|считать|sanamoq|s|каунт|We count to one hundred.
 🙋|ask|спрашивать|so‘ramoq|s|аск|I ask the teacher.`),
 L("ve3", "g", "Дома", "Uyda", "At home", `🧹|clean|убирать|tozalamoq|s|клин|I clean my room.
 🤝|help|помогать|yordam bermoq|s|хэлп|I help my mother.
 📺|watch|смотреть|tomosha qilmoq|s|уотч|We watch a film.
 📞|call|звонить|qo‘ng‘iroq qilmoq|s|кол|I call my grandmother.
 😴|sleep|спать|uxlamoq|s|слип|The baby sleeps a lot.`),
 L("ve4", "g", "На улице", "Ko‘chada", "Outside", `🚶|walk|идти пешком|piyoda yurmoq|s|уок|We walk in the park.
 🧗|climb|лазать|tirmashmoq|s|клайм|The boy can climb a tree.
 🛒|buy|покупать|sotib olmoq|s|бай|We buy bread and milk.
 🤾|throw|бросать|otmoq|s|сроу|Throw the ball to me.
 😂|laugh|смеяться|kulmoq|s|лаф|My friends laugh together.`)]),
I("feel", "😊", "#ff6fa5", "Остров чувств", "Tuyg‘ular oroli", "Feelings Island", "Чувства и слова «какой?»", "Tuyg‘ular va «qanday?» so‘zlari", "Feelings and describing words", [
 L("fe1", "g", "Как ты себя чувствуешь?", "O‘zingni qanday his qilyapsan?", "How do you feel?", `😀|happy|счастливый|baxtli|s|хэпи|I am very happy.
 😢|sad|грустный|xafa|s|сэд|Why are you sad?
 😠|angry|сердитый|jahldor|s|энгри|My brother is angry.
 😱|scared|испуганный|qo‘rqqan|s|скэад|The cat is scared.
 🥱|tired|уставший|charchagan|s|тайэд|I am tired today.`),
 L("fe2", "g", "Какой он?", "U qanday?", "What is it like?", `🐋|big|большой|katta|s|биг|A whale is big.
 🐭|small|маленький|kichik|s|смол|A mouse is small.
 🚀|fast|быстрый|tez|s|фаст|A rocket is fast.
 🐌|slow|медленный|sekin|s|слоу|A snail is slow.
 🦒|tall|высокий|baland|s|тол|A giraffe is tall.`),
 L("fe3", "g", "Какой на ощупь и вкус", "Ta’mi va harorati", "Touch and taste", `🔥|hot|горячий|issiq|s|хот|The fire is hot.
 🧊|cold|холодный|sovuq|s|коулд|The ice is cold.
 🍭|sweet|сладкий|shirin|s|суит|The candy is sweet.
 🍋|sour|кислый|nordon|s|сауэр|The lemon is sour.
 🌶️|spicy|острый|achchiq|s|спайси|The pepper is spicy.`),
 L("fe4", "s", "Поддержи друга", "Do‘stingni qo‘lla", "Be a good friend", `🤗|Don't worry.|Не волнуйся.|Xavotir olma.|s|доунт уори
 👏|Well done!|Молодец!|Barakalla!|s|уэл дан
 🙏|I am sorry.|Мне жаль, извини.|Kechir.|s|ай эм сори
 🤝|Let's be friends.|Давай дружить.|Kel, do‘st bo‘laylik.|s|лэтс би фрэндз
 💪|You can do it!|У тебя получится!|Sen uddalaysan!|s|ю кэн ду ит`)]),
I("nums", "📅", "#2f6fd0", "Остров чисел и дней", "Sonlar va kunlar oroli", "Numbers and Days Island", "Числа до 100, дни недели, время", "100 gacha sonlar, hafta kunlari, vaqt", "Numbers to 100, days, time", [
 L("nu1", "w", "Числа 11–15", "Sonlar 11–15", "Numbers 11–15", `11|eleven|одиннадцать|o‘n bir|s|илэвн
 12|twelve|двенадцать|o‘n ikki|s|туэлв
 13|thirteen|тринадцать|o‘n uch|s|сёртин
 14|fourteen|четырнадцать|o‘n to‘rt|s|фотин
 15|fifteen|пятнадцать|o‘n besh|s|фифтин`),
 L("nu2", "w", "Числа 16–20", "Sonlar 16–20", "Numbers 16–20", `16|sixteen|шестнадцать|o‘n olti|s|сикстин
 17|seventeen|семнадцать|o‘n yetti|s|сэвэнтин
 18|eighteen|восемнадцать|o‘n sakkiz|s|эйтин
 19|nineteen|девятнадцать|o‘n to‘qqiz|s|найнтин
 20|twenty|двадцать|yigirma|s|туэнти`),
 L("nu3", "w", "Десятки", "O‘nliklar", "Tens", `30|thirty|тридцать|o‘ttiz|s|сёрти
 40|forty|сорок|qirq|s|фоти
 50|fifty|пятьдесят|ellik|s|фифти
 80|eighty|восемьдесят|sakson|s|эйти
 100|hundred|сто|yuz|s|хандрэд`),
 L("nu4", "w", "Дни недели", "Hafta kunlari", "Days of the week", `1️⃣|Monday|понедельник|dushanba|s|мандей
 2️⃣|Tuesday|вторник|seshanba|s|тьюздей
 3️⃣|Wednesday|среда|chorshanba|s|уэнздей
 4️⃣|Thursday|четверг|payshanba|s|сёрздей
 5️⃣|Friday|пятница|juma|s|фрайдей
 6️⃣|Saturday|суббота|shanba|s|сэтэрдей
 7️⃣|Sunday|воскресенье|yakshanba|s|сандей`),
 L("nu5", "g", "Когда?", "Qachon?", "When?", `🌅|morning|утро|ertalab||монинг|I get up in the morning.
 🌇|evening|вечер|kechqurun||ивнинг|We read in the evening.
 🌃|night|ночь|tun||найт|Owls fly at night.
 📅|week|неделя|hafta||уик|There are seven days in a week.
 🎂|birthday|день рождения|tug‘ilgan kun||бёрсдей|My birthday is in May.`)]),
I("talk", "🛍️", "#d98a2b", "Остров встреч", "Uchrashuvlar oroli", "Meeting Island", "В магазине, в кафе, у врача", "Do‘konda, kafeda, shifokorda", "Shop, café, doctor", [
 L("ta1", "s", "В магазине", "Do‘konda", "At the shop", `🛒|Can I help you?|Вам помочь?|Sizga yordam beraymi?|s|кэн ай хэлп ю
 🍎|I want two apples.|Я хочу два яблока.|Menga ikkita olma kerak.|s|ай уонт ту эплз
 💵|How much is it?|Сколько это стоит?|Bu qancha turadi?|s|хау мач из ит
 💳|Can I pay by card?|Можно оплатить картой?|Karta bilan to‘lasam bo‘ladimi?|s|кэн ай пэй бай кад
 🛍️|Here you are.|Вот, пожалуйста.|Mana, marhamat.|s|хиэ ю а`),
 L("ta2", "s", "В кафе", "Kafeda", "At the café", `📋|The menu, please.|Меню, пожалуйста.|Menyu, iltimos.|s|зэ мэнью плиз
 🍲|I would like soup.|Я бы хотел суп.|Men sho‘rva istayman.|s|ай вуд лайк суп
 😋|It is delicious!|Это очень вкусно!|Bu juda mazali!|s|ит из дилишэс
 💧|Some water, please.|Воды, пожалуйста.|Suv bering, iltimos.|s|сам уотэр плиз
 🧾|The bill, please.|Счёт, пожалуйста.|Hisobni, iltimos.|s|зэ бил плиз`),
 L("ta3", "s", "На улице", "Ko‘chada", "In the street", `🤚|Excuse me!|Извините!|Kechirasiz!|s|икскьюз ми
 🏦|Where is the bank?|Где находится банк?|Bank qayerda?|s|уэа из зэ бэнк
 ⬅️|Turn left, please.|Поверните налево, пожалуйста.|Chapga buriling, iltimos.|s|тёрн лэфт плиз
 📏|Is it far?|Это далеко?|Bu uzoqmi?|s|из ит фа
 😕|I am lost.|Я заблудился.|Men adashib qoldim.|s|ай эм лост`),
 L("ta4", "s", "У врача", "Shifokorda", "At the doctor’s", `🤒|I feel ill.|Мне плохо.|Mazam yo‘q.|s|ай фил ил
 🤕|My head hurts.|У меня болит голова.|Boshim og‘riyapti.|s|май хэд хёртс
 😷|I have a cold.|Я простудился.|Men shamollab qoldim.|s|ай хэв э коулд
 💊|Take this medicine.|Прими это лекарство.|Bu dorini iching.|s|тейк зис мэдсин
 🛌|You need some rest.|Тебе нужно отдохнуть.|Senga dam olish kerak.|s|ю нид сам рэст`)]),
I("time", "🕰️", "#7b4fd6", "Остров времён", "Zamonlar oroli", "Time Machine Island", "Сейчас, вчера и завтра", "Hozir, kecha va ertaga", "Now, yesterday and tomorrow", [
 L("ti1", "g", "Сейчас", "Hozir", "Right now", `🏃|running|бежит|yuguryapti|s|ранинг|The boy is running now.
 🍽️|eating|ест|ovqat yeyapti|s|итинг|We are eating lunch now.
 📖|reading|читает|o‘qiyapti|s|ридинг|She is reading a book.
 💃|dancing|танцует|raqsga tushyapti|s|дансинг|They are dancing together.
 😴|sleeping|спит|uxlayapti|s|слипинг|The cat is sleeping.`),
 L("ti2", "g", "Каждый день", "Har kuni", "Every day", `🦷|brushes|чистит|tozalaydi|s|брашиз|He brushes his teeth every day.
 🥛|drinks|пьёт|ichadi|s|дринкс|She drinks milk every morning.
 ⚽|plays|играет|o‘ynaydi|s|плейз|He plays football after school.
 🎹|practises|занимается|mashq qiladi|s|прэктисиз|She practises the piano.
 🌙|goes|идёт|boradi|s|гоуз|He goes to bed at nine.`),
 L("ti3", "g", "Вчера", "Kecha", "Yesterday", `🏞️|went|пошёл|bordi|s|уэнт|We went to the park yesterday.
 🐒|saw|увидел|ko‘rdi|s|со|I saw a monkey yesterday.
 🍦|ate|съел|yedi|s|эйт|She ate ice cream.
 🎁|gave|дал|berdi|s|гейв|My father gave me a present.
 🏰|built|построил|qurdi|s|билт|They built a big castle.`),
 L("ti4", "g", "Завтра", "Ertaga", "Tomorrow", `✈️|will fly|полетит|uchadi|s|уил флай|We will fly to Samarkand.
 👵|will visit|навестит|boradi (mehmonga)|s|уил визит|I will visit my grandmother.
 🎬|will watch|посмотрит|tomosha qiladi|s|уил уотч|They will watch a film.
 🍰|will bake|испечёт|pishiradi|s|уил бейк|She will bake a cake.
 📝|will study|будет учиться|o‘qiydi|s|уил стади|He will study tomorrow.`)])
);
})();
