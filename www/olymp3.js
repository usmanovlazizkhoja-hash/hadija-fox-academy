/* Hadija & Fox Academy — олимпиада по языкам: English, русский, ona tili.
   Язык заданий не зависит от языка меню. Строка: вопрос|верный ответ|неверные…|разбор. Вопросы составлены нами. */
(function(){
"use strict";
var isle = window.SK.isle, FL = {};
/* тема: набор строк; внутри раунда вопросы не повторяются */
function bank(id, ic, t, s, rows){
  var g = "b_" + id.replace(/\W/g, "_"), it = rows.map(function(r, i){ var a = r.split("|"); return {i:i, q:a[0], ok:a[1], o:a.slice(1, -1), s:a[a.length - 1]}; });
  window[g] = function(){ var x = pick(it); return {t:"mc", id:id.replace("-", ""), p:[x.i], q:x.q, ans:x.ok, o:shuffle(x.o), s:x.s, h:""}; };
  FL[id] = it;
  return {id:id, g:g, ic:ic, t:{ru:t, uz:t, en:t}, s:{ru:s, uz:s, en:s}, flat:1, n:it.length};
}
function mix(id, ic, t, s, L){ var g = "b_" + id.replace(/\W/g, "_"); window[g] = function(){ return window[pick(L).g](); }; return {id:id, g:g, ic:ic, t:{ru:t, uz:t, en:t}, s:{ru:s, uz:s, en:s}, flat:1, n:L.reduce(function(a, l){ return a + l.n; }, 0)}; }

/* ================= ENGLISH ================= */
var e1 = bank("oe-idi", "🗣️", "Idioms", "What does it really mean?", [
"“The exam was a piece of cake.” The exam was…|very easy|very long|very sweet|cancelled|“A piece of cake” means something very easy to do.",
"“She let the cat out of the bag.” She…|told a secret by mistake|lost her pet|bought a new bag|told a lie|To let the cat out of the bag is to reveal a secret, usually by accident.",
"“He was over the moon.” He was…|extremely happy|very tired|far away|confused|“Over the moon” means delighted.",
"“We’re in the same boat.” We…|are in the same difficult situation|are travelling by sea|agree about everything|are rivals|The idiom is about sharing a situation, usually a hard one.",
"“It costs an arm and a leg.” It is…|very expensive|dangerous|very cheap|painful|An arm and a leg stands for a very high price.",
"“Don’t beat around the bush.” Please…|say it directly|work in the garden|stop fighting|walk faster|To beat around the bush is to avoid the main point.",
"“I’ll do it once in a blue moon.” I’ll do it…|very rarely|every month|at night|immediately|A blue moon is a rare event, so the phrase means hardly ever.",
"“You hit the nail on the head.” You were…|exactly right|very careless|too loud|slightly late|It means to describe something precisely.",
"“He got cold feet before the show.” He…|became too nervous to do it|caught a cold|forgot his shoes|arrived early|To get cold feet is to lose courage at the last moment.",
"“The ball is in your court.” It is…|your turn to decide|your mistake|time to play tennis|too late|The image is from tennis: the next move is yours.",
"“She turned a blind eye to it.” She…|pretended not to notice|closed one eye|saw it clearly|became ill|To turn a blind eye is to ignore something on purpose.",
"“That rings a bell.” It…|sounds familiar|is very loud|is a warning|is the end|If something rings a bell, you half remember it."]);
var e2 = bank("oe-phr", "🔗", "Phrasal verbs", "Small words, big difference", [
"Choose the word: We had to call ___ the match because of the storm.|off|up|in|out|Call off = cancel. Call up = telephone; call out = shout.",
"Choose the word: I can’t put ___ with this noise any longer.|up|on|off|away|Put up with = tolerate.",
"Choose the word: She takes ___ her grandmother: the same eyes and the same laugh.|after|over|up|on|Take after = look or behave like an older relative.",
"Choose the word: We’ve run ___ of milk.|out|off|over|down|Run out of = have none left.",
"Choose the word: He came ___ an old photo while cleaning.|across|over|up|through|Come across = find by chance.",
"Choose the word: The plane took ___ on time.|off|up|out|over|Take off = leave the ground.",
"Choose the word: Could you look ___ my cat while I’m away?|after|for|into|up|Look after = take care of. Look for = search; look into = investigate.",
"Choose the word: They turned ___ our offer, so we asked someone else.|down|up|in|over|Turn down = refuse. Turn up = arrive.",
"Choose the word: The police are looking ___ the case.|into|after|down|up|Look into = investigate.",
"Choose the word: I get ___ well with my cousins.|on|off|over|up|Get on with somebody = have a good relationship.",
"Choose the word: It took her months to get ___ the illness.|over|on|by|in|Get over = recover from.",
"Choose the word: He gave ___ sugar two years ago.|up|out|in|off|Give up = stop doing or having something. Give in = surrender."]);
var e3 = bank("oe-frm", "🧱", "Word building", "Make the right form", [
"Complete: His sudden ___ surprised everyone. (DECIDE)|decision|deciding|decisive|decided|After an adjective we need a noun: decide → decision.",
"Complete: It was very ___ of you to forget her birthday. (THOUGHT)|thoughtless|thoughtful|thinking|unthought|Forgetting is not kind, so the negative form fits: thoughtless.",
"Complete: The bridge needs to be ___. (STRONG)|strengthened|strong|strongly|strength|Strong → strength → strengthen. After “to be” we need a participle.",
"Complete: She has an ___ memory. (BELIEVE)|unbelievable|believable|unbelieving|disbelief|Unbelievable = hard to believe. “An” also tells you that a vowel follows.",
"Complete: The film was ___ boring. (EXTREME)|extremely|extreme|extremity|extremes|An adverb describes an adjective: extremely boring.",
"Which word has a prefix that means “not”?|impossible|important|impress|improve|Im- means “not” in im-possible. In the other words it does not.",
"Which is the opposite of “legal”?|illegal|unlegal|dislegal|inlegal|Before l the prefix in- becomes il-: illegal, illogical.",
"Which is the opposite of “responsible”?|irresponsible|unresponsible|disresponsible|inresponsible|Before r the prefix in- becomes ir-: irregular, irresponsible.",
"Complete: The teacher praised her ___. (HONEST)|honesty|honestly|honestness|dishonest|The noun is honesty.",
"Complete: There was a lot of ___ about the new rule. (AGREE)|disagreement|disagree|agreeable|disagreeing|After “a lot of” we need a noun. “About” with an argument points to disagreement.",
"Which noun comes from “deep”?|depth|deepth|deepen|deepity|Deep → depth, just as wide → width, strong → strength.",
"Complete: The street was ___ after the flood. (RECOGNISE)|unrecognisable|recognition|recognising|unrecognition|Un + recognise + able: it could not be recognised."]);
var e4 = bank("oe-grm", "🧠", "Grammar traps", "Inversion, conditionals, articles", [
"Never ___ such a beautiful sunset.|have I seen|I have seen|I saw|did I saw|After “never” at the start, the auxiliary goes before the subject.",
"If I ___ about the test, I would have studied.|had known|knew|would know|have known|A third conditional: if + past perfect, would have + participle.",
"I’d rather you ___ here now.|didn’t smoke|don’t smoke|not smoke|won’t smoke|After “would rather” + another person we use the past to talk about now.",
"Hardly had we sat down ___ the phone rang.|when|than|then|as soon|Hardly… when, but no sooner… than.",
"No sooner had he left ___ it started to rain.|than|when|then|that|No sooner… than. “No sooner” contains a comparative, so “than” follows.",
"The news ___ good today.|is|are|were|have been|“News” looks plural but takes a singular verb.",
"She is used to ___ early.|getting up|get up|got up|gets up|Be used to = be accustomed to, and it takes a noun or -ing.",
"It’s high time we ___ home.|went|go|will go|have gone|After “it’s high time” we use the past form.",
"Neither the teacher nor the students ___ ready.|were|was|is|has been|With neither… nor the verb usually agrees with the nearer noun: students were.",
"Formal English: I suggested that he ___ a doctor.|see|sees|saw to|to see|After “suggest that” formal English uses the base form: that he see.",
"This is the ___ interesting book of the two.|more|most|much|very|With two things we use the comparative, even with “the”.",
"He made me ___ the whole story.|tell|to tell|telling|told|Make somebody do something: no “to” in the active voice."]);
var e5 = bank("oe-cnf", "👯", "Confusing pairs", "Almost the same, but not quite", [
"The weather didn’t ___ our plans.|affect|effect|infect|effort|Affect is the verb, effect is usually the noun.",
"Could you ___ me your pen?|lend|borrow|loan from|lent|You lend something to someone and borrow it from someone.",
"There were ___ people than last year.|fewer|less|little|least|Fewer goes with countable nouns, less with uncountable ones.",
"He is my school’s head: the ___.|principal|principle|principality|prince|The principal is a person, a principle is a rule or belief.",
"I need some ___ paper for the letter.|stationery|stationary|stationer|station|Stationery = paper and pens; stationary = not moving.",
"She gave me good ___.|advice|advise|advices|an advice|Advice is an uncountable noun; advise is the verb.",
"The shoes are too ___.|loose|lose|loss|lost|Loose = not tight. Lose is a verb: to lose a game.",
"The dog wagged ___ tail.|its|it’s|it is|his’s|Its shows possession. It’s = it is or it has.",
"He spoke so ___ that I couldn’t hear.|quietly|quite|quiet|quitely|Quiet is an adjective, quite means “rather”. Here we need the adverb.",
"The Sahara is a ___.|desert|dessert|deserted|dessart|Desert = dry land; dessert = sweet food.",
"___ is a big difference between them.|There|Their|They’re|Theirs|There is / there are. Their = belonging to them; they’re = they are.",
"I’m looking forward to ___ from you.|hearing|hear|heard|listen|Here “to” is a preposition, so -ing follows."]);
var e6 = bank("oe-puz", "🧩", "Word puzzles", "For real word lovers", [
"Which word can go after “sun” and before “house”?|light|shine|moon|rise|Sunlight and lighthouse.",
"Which word can go after “foot” and before “room”?|ball|step|print|path|Football and ballroom.",
"Which word is an anagram of LISTEN?|silent|linens|listed|lister|Both words use E, I, L, N, S, T.",
"Which word reads the same backwards?|level|lever|label|lapel|L-E-V-E-L is a palindrome.",
"Which word has a silent letter?|knee|kind|king|keep|The k in “knee” is not pronounced.",
"Which word does not rhyme with the others?|bear|near|hear|dear|“Bear” rhymes with “hair”; near, hear and dear rhyme together.",
"What is the plural of “phenomenon”?|phenomena|phenomenons|phenomenas|phenomenae|The word is Greek: phenomenon → phenomena, criterion → criteria.",
"A group of lions is called a…|pride|pack|flock|school|A pride of lions, a pack of wolves, a flock of birds, a school of fish.",
"Which word means both “a side of a river” and “a place for money”?|bank|shore|coast|safe|Such words are called homonyms.",
"I have cities but no houses, rivers but no water. What am I?|a map|a desert|a dream|a story|A map shows cities and rivers but contains none.",
"Which sentence uses every letter of the alphabet?|The quick brown fox jumps over the lazy dog|The quick red fox ran over the dog|A lazy dog sleeps under the brown tree|Five foxes jump over quiet dogs|Such a sentence is called a pangram.",
"Add one letter to “host” to get a scary creature.|ghost|hoist|hosts|whost|G + host = ghost, and the h is silent."]);

/* ================= РУССКИЙ ================= */
var r1 = bank("or-uda", "🎵", "Ударения", "Где ударный слог?", [
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|звонИт|звОнит|звОнят|позвОнит|Правильно: звонит, звонят, позвонит, с ударением на последний слог.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|тОрты|тортЫ|бантЫ|шарфЫ|Торты, банты, шарфы: ударение всегда на основе.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|каталОг|катАлог|диАлог|некрОлог|Каталог, диалог, некролог: ударение на последнем слоге.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|красИвее|красивЕе|красивеЕ|крАсивее|Красивый → красивее, ударение не сдвигается.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|жалюзИ|жАлюзи|жалЮзи|Слово пришло из французского, где ударение падает на последний слог.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|щавЕль|щАвель|свеклА|сливОвый|Щавель как мель; свёкла и сливовый с ударением на первом слоге.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|договОр|дОговор|приговорЫ|догОвор|Договор, приговор: литературная норма ставит ударение на последний слог.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|пОняв|понЯв|начАв|прИнять|Поняв, начав (на первом слоге), но принять, начать.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|балОванный|бАлованный|бАловать|избАлованный|Баловать, балованный, избалованный: ударение на О.",
"В каком слове ударение поставлено верно? (Большая буква показывает ударение.)|срЕдства|средствА|средствАм|средствАми|Средство, средства, средствам: ударение всегда на первом слоге.",
"Слово «замок» с ударением на первом слоге значит…|дворец|устройство, которое запирает дверь|ключ|сторож|Замок с ударением на первом слоге это дворец или крепость, на втором то, что закрывают ключом."]);
var r2 = bank("or-fra", "💬", "Фразеологизмы", "Что это значит на самом деле?", [
"«Бить баклуши» значит…|бездельничать|громко шуметь|драться|мастерить посуду|Баклуша это чурка для ложки. Колоть их считалось самой лёгкой работой.",
"«Водить за нос» значит…|обманывать|показывать дорогу|дразнить|ухаживать|Так водили за кольцо медведей: обещали и не давали.",
"«Спустя рукава» значит…|небрежно|очень быстро|с радостью|тайком|С длинными спущенными рукавами работать неудобно. Противоположное: засучив рукава.",
"Какой фразеологизм значит «очень близко»?|рукой подать|за тридевять земель|куда Макар телят не гонял|у чёрта на куличках|Остальные три говорят о том, что очень далеко.",
"«Ахиллесова пята» это…|слабое место|большая сила|быстрый бег|старая рана|По мифу, Ахилла можно было поразить только в пятку.",
"«Зарубить на носу» значит…|крепко запомнить|пораниться|обидеться|поссориться|Носом называли дощечку для зарубок на память, её носили с собой.",
"«Яблоко раздора» это…|причина ссоры|вкусный подарок|запретный плод|награда|Из-за яблока с надписью «прекраснейшей» поссорились три богини.",
"Какой фразеологизм противоположен по смыслу «кот наплакал»?|хоть пруд пруди|капля в море|раз-два и обчёлся|с гулькин нос|«Кот наплакал» значит очень мало, «хоть пруд пруди» очень много.",
"«Сизифов труд» это…|тяжёлая и бесполезная работа|домашнее задание|работа в горах|любимое дело|Сизиф вечно вкатывал на гору камень, который скатывался вниз.",
"«Кануть в Лету» значит…|исчезнуть и забыться|уехать на лето|утонуть в море|наступить внезапно|Лета это река забвения в греческих мифах, поэтому слово пишут с большой буквы.",
"«Положа руку на сердце» значит…|честно, откровенно|очень устало|торжественно|с тревогой|Так говорят, когда признаются искренне."]);
var r3 = bank("or-lex", "👯", "Паронимы и значения", "Похожие слова, разный смысл", [
"Какое слово подходит: «Мама ___ на ребёнка пальто»?|надела|одела|одевала|наряжала|Надеть можно что-то, одеть кого-то. Проверка: надеть одежду, одеть Надежду.",
"Какое слово подходит: «Он показал ___ удостоверение»?|командировочное|командированное|командующее|командное|Командировочный относится к командировке, командированный это человек, которого туда отправили.",
"Кто такой «невежда»?|тот, кто мало знает|грубый человек|незнакомец|тот, кто спешит|Невежда не знает, невежа не умеет себя вести.",
"Какое слово подходит: «Это был очень ___ разговор: он всё сказал в лицо»?|прямой|тактичный|скрытный|дипломатичный|Сказать всё в лицо значит говорить прямо, а не мягко.",
"В каком ряду все слова синонимы?|храбрый, смелый, отважный|храбрый, трусливый, смелый|смелый, сильный, умный|отважный, честный, добрый|Синонимы близки по смыслу. Во втором ряду есть антоним.",
"Какая пара слов антонимы?|щедрый и скупой|щедрый и добрый|скупой и жадный|богатый и щедрый|Антонимы противоположны по смыслу.",
"В каком предложении слово «ключ» значит «родник»?|Из-под камня бил холодный ключ.|Он потерял ключ от дома.|Нужен гаечный ключ.|Скрипичный ключ стоит в начале строки.|Это омонимы: пишутся одинаково, а смысл разный.",
"Какое слово лишнее во фразе «свободная вакансия»?|свободная|вакансия|оба нужны|ни одно|Вакансия это и есть свободное место. Такая ошибка называется плеоназм.",
"Какое слово подходит: «Врач дал дельный ___»?|совет|советник|советчик|совещание|Дельный совет значит полезный.",
"Что значит слово «визави»?|тот, кто находится напротив|старый друг|быстрый визит|гость|От французского vis-à-vis, лицом к лицу.",
"Какое слово устарело?|очи|глаза|веки|ресницы|Очи, уста, чело это архаизмы: вместо них говорят глаза, губы, лоб."]);
var r4 = bank("or-orf", "✏️", "Орфография", "Самые коварные слова", [
"Какое слово написано верно?|искусство|исскуство|искуство|исскусство|Две буквы С в суффиксе: искус-ств-о.",
"Какое слово написано верно?|будущий|будующий|будушчий|будуший|Проверь: будущее, а не «будующее».",
"Какое слово написано верно?|участвовать|учавствовать|учавствавать|участвавать|Слово от «участие», поэтому буквы В в корне нет.",
"Какое слово написано верно?|ровесник|равесник|ровестник|равестник|Ровесник: корень -ровес-, без Т. Сверстник пишется с Т.",
"Какое слово написано верно?|серебряный|серебрянный|серебренный|серебрянной|Суффикс -ян- в прилагательных пишется с одной Н. Исключения: стеклянный, оловянный, деревянный.",
"Какое слово написано верно?|расчёт|рассчёт|росчёт|расщёт|Расчёт с одной С, но рассчитать с двумя.",
"Какое слово написано слитно с НЕ?|(не)взрачный|(не)был|(не)хочу|(не)рад|Без «не» слово невзрачный не употребляется.",
"Где слово со скобкой пишется через дефис?|(По)моему, пойдёт дождь.|(По)моему плану мы успеем.|Идём (по)новому мосту.|Идём (по)этому пути.|Наречие «по-моему» пишется через дефис. Предлог с местоимением или прилагательным пишется раздельно.",
"В каком слове пишется И?|ц_рк|ц_ган|ц_плёнок|ц_почки|В корне после Ц пишется И: цирк. Исключения: цыган, цыплёнок, цыпочки, цыкнуть, цыц.",
"Какое слово написано верно?|прийти|придти|притти|прити|Современная норма: прийти, но идти и приду.",
"В каком слове пишется НН?|деревя…ый|ветре…ый|серебря…ый|ю…ый|Деревянный это исключение, как стеклянный и оловянный. Ветреный, серебряный и юный пишутся с одной Н."]);
var r5 = bank("or-mor", "🧱", "Состав и части речи", "Разбираем слова", [
"Какой частью речи является слово «около» в предложении «Около дома растёт дуб»?|предлогом|наречием|частицей|союзом|Оно связывает слова и стоит перед существительным. В «он живёт около» это наречие.",
"Сколько звуков в слове «ёжик»?|5|4|6|3|Буква Ё в начале слова даёт два звука: [й’ о ж ы к].",
"В каком слове звуков больше, чем букв?|яма|конь|солнце|мел|Я в начале слова это два звука: букв 3, звуков 4.",
"Какой корень в слове «подснежник»?|-снеж-|-под-|-снежник-|-нежн-|Снег → снежный → подснежник: в корне чередуются Г и Ж.",
"В каком слове нет окончания?|вчера|окно|стол|читал|Наречия не изменяются, поэтому окончания нет совсем. У слова «стол» оно нулевое.",
"Какое слово образовано приставочно-суффиксальным способом?|подоконник|перечитать|домик|водовоз|Под + окон + ник: и приставка, и суффикс появились сразу.",
"Какого рода слово «шампунь»?|мужского|женского|среднего|общего|Мой шампунь, хороший шампунь. Мужского рода и слова рояль, тюль, толь.",
"Какого рода слово «кофе» по строгой норме?|мужского|женского|общего|только множественного числа|Крепкий кофе. Средний род допускают лишь в разговорной речи.",
"Какое слово общего рода?|умница|девочка|учитель|дитя|Он умница, она умница: слово подходит обоим.",
"В какой форме слово стоит правильно?|пять килограммов помидоров|пять килограмм помидор|пять килограммов помидор|пять килограмма помидоров|Литературная норма: килограммов, помидоров, апельсинов, но яблок.",
"Какая форма верна?|поезжай|ехай|едь|ехайте|Повелительное наклонение глагола «ехать»: поезжай, а с «не» говорят не езди."]);
var r6 = bank("or-syn", "🔎", "Предложение и запятые", "Где поставить знак?", [
"Где запятая нужна?|Когда стемнело(,) мы вернулись.|Мы вернулись(,) поздно вечером.|Он читал(,) и писал.|Дождь(,) шёл весь день.|Придаточная часть «когда стемнело» отделяется запятой.",
"Сколько грамматических основ в предложении «Стемнело, и мы пошли домой»?|две|одна|три|ни одной|«Стемнело» это безличное предложение, а «мы пошли» вторая основа.",
"В каком предложении слово «кажется» вводное и нужны запятые? (Знаки не расставлены.)|Он кажется заболел.|Дом кажется большим.|Это кажется странным.|Она кажется весёлой.|Вводное слово можно убрать: он заболел. В остальных предложениях «кажется» это сказуемое.",
"Какое предложение построено верно?|Подъезжая к станции, я увидел дождь.|Подъезжая к станции, у меня слетела шляпа.|Подъезжая к станции, пошёл дождь.|Подъезжая к станции, было темно.|Деепричастие и сказуемое должны относиться к одному лицу: я подъезжал и я увидел.",
"Чем является слово «читать» в предложении «Читать полезно»?|подлежащим|сказуемым|дополнением|обстоятельством|Инфинитив называет то, о чём говорится: что полезно? Читать.",
"Где нужно тире?|Москва (—) столица России.|Москва (—) красивая.|Он (—) не врач.|Этот дом (—) как дворец.|Тире ставят между двумя существительными в именительном падеже. Перед «не» и «как» обычно не ставят.",
"Какое предложение безличное?|Мне холодно.|Идёт снег.|Мы читаем.|Наступил вечер.|В нём нет подлежащего и быть не может.",
"В каком предложении есть обращение?|Лола, открой окно.|Лола открыла окно.|Окно открыла Лола.|Я вижу Лолу.|Обращение называет того, к кому говорят, и отделяется запятой.",
"Где тире поставлено верно?|Книги, тетради, ручки — всё лежало на столе.|Всё — лежало на столе.|Книги — и тетради лежали.|На — столе лежали книги.|Тире стоит перед обобщающим словом после однородных членов.",
"Какой союз сочинительный?|но|чтобы|если|потому что|«Но» соединяет равноправные части. Остальные союзы подчинительные.",
"Какую ошибку содержит фраза «оплатить за проезд»?|лишний предлог|неверный род|неверное число|ошибки нет|Правильно: оплатить проезд или заплатить за проезд."]);

/* ================= ONA TILI ================= */
var u1 = bank("ou-iml", "✏️", "Imlo", "Qaysi yozuv to‘g‘ri?", [
"Qaysi so‘z to‘g‘ri yozilgan?|shahar|shaxar|shahr|shaxr|Shahar so‘zi h bilan yoziladi.",
"Qaysi so‘z to‘g‘ri yozilgan?|baxt|baht|baxit|bahit|Baxt so‘zi x bilan yoziladi: baxtli, baxtiyor.",
"Qaysi so‘z to‘g‘ri yozilgan?|maslahat|maslaxat|masalahat|masliyat|Maslahat so‘zi h bilan yoziladi.",
"Qaysi so‘z to‘g‘ri yozilgan?|mehmon|mexmon|memon|mehimon|Mehmon, mehnat, mehr so‘zlari h bilan yoziladi.",
"Qaysi so‘z to‘g‘ri yozilgan?|taassurot|tasurot|taasurot|tassurot|Ikki a va ikki s yoziladi: ta-as-su-rot.",
"Qaysi so‘z to‘g‘ri yozilgan?|mutolaa|mutola|mutollaa|mutalaa|So‘z oxirida ikki a yoziladi: mutolaa, mudofaa.",
"Qaysi so‘z to‘g‘ri yozilgan?|tabiiy|tabiy|tabbiy|tabii|Tabiat so‘zidan: tabi + iy, ikki i yoziladi.",
"Qaysi so‘zda tutuq belgisi to‘g‘ri qo‘yilgan?|san’at|sa’nat|sana’t|sanat’|Tutuq belgisi n dan keyin turadi: san’at.",
"Qaysi so‘zda tutuq belgisi tushib qolgan?|ma…no|ma…za|ma…yda|ma…hal|Ma’no so‘zida tutuq belgisi yoziladi. Maza, mayda va mahal so‘zlarida u yo‘q.",
"Qaysi so‘z to‘g‘ri yozilgan?|xursand|hursand|xursant|hursant|Xursand so‘zi x bilan boshlanadi va d bilan tugaydi.",
"Qaysi so‘z to‘g‘ri yozilgan?|bahor|baxor|bahar|baxar|Bahor so‘zi h bilan yoziladi.",
"Qaysi so‘z to‘g‘ri yozilgan?|ketdi|ketti|kettdi|keddi|Aytilishida «ketti» eshitiladi, lekin asos va qo‘shimcha saqlanadi: ket + di."]);
var u2 = bank("ou-ibo", "💬", "Iboralar", "Asl ma’nosi nima?", [
"«Og‘zi qulog‘ida» iborasining ma’nosi nima?|juda xursand|juda och|ko‘p gapiradi|quloq soladi|Inson keng jilmayganda og‘zi qulog‘iga yetgandek ko‘rinadi.",
"«Mum tishlamoq» iborasining ma’nosi nima?|jim turmoq|ovqat yemoq|xafa bo‘lmoq|yolg‘on gapirmoq|Og‘zida mum bor odam gapira olmaydi.",
"«Tarvuzi qo‘ltig‘idan tushdi» iborasining ma’nosi nima?|umidi puchga chiqdi|bozordan qaytdi|juda charchadi|sevinib ketdi|Kutgani amalga oshmay, hafsalasi pir bo‘lgan odam haqida aytiladi.",
"«Qo‘li ochiq» iborasining ma’nosi nima?|saxiy|bekorchi|epchil|qo‘pol|Qo‘li ochiq odam borini boshqalar bilan bo‘lishadi.",
"«Boshi osmonga yetdi» iborasining ma’nosi nima?|juda quvondi|bo‘yi o‘sdi|mag‘rurlandi va kerildi|tog‘ga chiqdi|Bu ibora katta quvonchni bildiradi.",
"«Oyog‘ini qo‘liga olib» iborasining ma’nosi nima?|juda tez|sekin|yiqilib|ehtiyot bo‘lib|Masalan: oyog‘ini qo‘liga olib yugurdi, ya’ni juda tez yugurdi.",
"«Qovog‘idan qor yog‘adi» iborasi qanday odam haqida?|badqovoq, xafa|quvnoq|sovuqdan titragan|keksa|Qovog‘i soliq, gapirgisi yo‘q odam haqida aytiladi.",
"«Yuragi qinidan chiqayozdi» iborasining ma’nosi nima?|qattiq hayajonlandi yoki qo‘rqdi|kasal bo‘ldi|uxlab qoldi|achchiqlandi|Kuchli hayajon yoki qo‘rquvda yurak tez uradi.",
"«Tepa sochi tikka bo‘ldi» iborasining ma’nosi nima?|qattiq g‘azablandi yoki qo‘rqdi|sochini taradi|quvondi|uyg‘ondi|Kuchli his-tuyg‘uni bildiradi.",
"Qaysi ibora «juda kam» degan ma’noni beradi?|dengizdan tomchi|og‘zi qulog‘ida|qo‘li gul|ko‘ngli ochiq|Dengiz oldida bir tomchi hech narsa.",
"«Qo‘li gul» iborasi qanday odam haqida?|mohir, hunarli|bog‘bon|nozik|dangasa|Har ishni chiroyli qiladigan usta haqida aytiladi."]);
var u3 = bank("ou-maq", "🌿", "Maqollar", "Davomini top", [
"Maqolni davom ettir: «Yetti o‘lchab…»|bir kes|ikki kes|yana o‘lcha|tez kes|Ishni boshlashdan oldin yaxshilab o‘ylash kerak.",
"Maqolni davom ettir: «Mehnatning tagi…»|rohat|charchoq|uyqu|boylik|Mehnat qilgan odam keyin rohatini ko‘radi.",
"Maqolni davom ettir: «Birlashgan o‘zar…»|birlashmagan to‘zar|birlashmagan ham o‘zar|yolg‘iz yutar|kuchli qolar|Birdamlik haqida: birga bo‘lganlar yutadi.",
"Maqolni davom ettir: «Toma-toma…»|ko‘l bo‘lur|tosh bo‘lur|qurib qolur|yo‘l bo‘lur|Oz-ozdan yig‘ilsa, ko‘p bo‘ladi.",
"Maqolni davom ettir: «Vaqting ketdi…»|naqding ketdi|omading keldi|yana keladi|ishing bitdi|Vaqt puldek qimmatli.",
"Maqolni davom ettir: «Do‘st achitib gapirar…»|dushman kuldirib|dushman yig‘latib|do‘st kuldirib|qo‘shni jim turar|Haqiqiy do‘st achchiq bo‘lsa ham rostini aytadi.",
"Maqolni davom ettir: «Bugungi ishni…»|ertaga qo‘yma|kechaga qo‘y|tez unut|do‘stingga ber|Ishni o‘z vaqtida bajarish kerak.",
"Maqolni davom ettir: «Til bilgan…»|el biladi|pul topadi|jim turadi|ko‘p gapiradi|Til bilish odamlarni tushunishga yo‘l ochadi.",
"«Oltin olma, duo ol» maqoli nimani o‘rgatadi?|yaxshilik boylikdan qimmat|olma yeyish foydali|oltin yig‘ish kerak|so‘rab olish yaxshi|Bu yerda «olma» meva emas, «ol» fe’lining bo‘lishsiz shakli.",
"Qaysi maqol ilm haqida?|Ilm — aql chirog‘i|Toma-toma ko‘l bo‘lur|Yetti o‘lchab, bir kes|Vaqting ketdi, naqding ketdi|Ilm aqlni chiroqdek yoritadi.",
"«Daryo suvini bahor toshirar, odam qadrini mehnat oshirar» maqoli nima haqida?|mehnat qadri|bahor go‘zalligi|suvni tejash|daryo xavfi|Odamni mehnati ulug‘laydi."]);
var u4 = bank("ou-man", "👯", "So‘z ma’nolari", "Ma’nodosh, zid, shakldosh", [
"Qaysi so‘z ham sonni, ham insonning bir qismini bildiradi?|yuz|qo‘l|o‘n|ko‘z|Yuz: 100 soni va inson yuzi. Bunday so‘zlar omonim deyiladi.",
"Qaysi so‘z shakldosh (omonim)?|ot|daraxt|kitob|maktab|Ot: hayvon, ism va «otmoq» fe’lining buyruq shakli.",
"Qaysi juftlik zid ma’noli?|saxiy va baxil|saxiy va himmatli|go‘zal va chiroyli|katta va ulkan|Saxiy beradi, baxil qizg‘anadi.",
"Qaysi so‘z «go‘zal» so‘ziga ma’nodosh?|chiroyli|xunuk|baland|kuchli|Ma’nodosh so‘zlar bir-biriga yaqin ma’noni bildiradi.",
"Qaysi so‘z salbiy bo‘yoqqa ega?|bashara|chehra|yuz|jamol|Chehra va jamol ijobiy, yuz betaraf, bashara esa salbiy ma’noda ishlatiladi.",
"Qaysi gapda «ko‘k» so‘zi osmonni bildiradi?|Ko‘kda oy charaqlaydi.|Ko‘k ko‘ylak kiydim.|Bozordan ko‘k oldik.|Ko‘k qalamni ber.|Ko‘k: rang, ko‘kat va osmon ma’nolariga ega.",
"Qaysi gapda «qulog‘i» ko‘chma ma’noda?|Qozonning qulog‘i issiq.|Uning qulog‘i og‘ridi.|Quyonning qulog‘i uzun.|Bolaning qulog‘i qizardi.|Qozonning haqiqiy qulog‘i yo‘q, u o‘xshatib shunday atalgan.",
"«Shirin so‘z» birikmasida «shirin» qanday ma’noda?|ko‘chma|o‘z ma’nosida|zid|eskirgan|So‘zning ta’mi yo‘q, u yoqimli degan ma’noda.",
"Qaysi so‘z eskirgan?|mirza|o‘quvchi|telefon|daftar|Mirza: ilgari kotib ma’nosida ishlatilgan.",
"Qaysi juftlik ma’nodosh emas?|kecha va kunduz|baxt va saodat|vatan va yurt|dono va aqlli|Kecha va kunduz zid ma’noli so‘zlar.",
"«Olma» so‘zi nechta so‘z turkumiga kirishi mumkin?|ikkita: ot va fe’l|faqat ot|faqat fe’l|uchta: ot, sifat, son|Olma: meva (ot) va «ol» fe’lining bo‘lishsiz shakli."]);
var u5 = bank("ou-gra", "🧱", "Grammatika", "Qo‘shimcha, kelishik, turkum", [
"«Kitobni» so‘zi qaysi kelishikda?|tushum|qaratqich|jo‘nalish|chiqish|Tushum kelishigining qo‘shimchasi -ni: kimni? nimani?",
"«Maktabdan» so‘zi qaysi kelishikda?|chiqish|o‘rin-payt|jo‘nalish|tushum|Chiqish kelishigining qo‘shimchasi -dan: kimdan? qayerdan?",
"O‘zbek tilida nechta kelishik bor?|6|5|7|4|Bosh, qaratqich, tushum, jo‘nalish, o‘rin-payt, chiqish.",
"Bo‘sh joyga nima mos: «Lola… daftari yangi»?|-ning|-ni|-ga|-da|Daftar kimniki? Lolaning. Bu qaratqich kelishigi.",
"«Beshinchi» so‘zi qaysi turkumga kiradi?|son|sifat|ot|ravish|Nechanchi? so‘rog‘iga javob beradi, bu tartib son.",
"Qaysi so‘z ravish?|tez|chiroyli|besh|kitob|Tez yugurdi: harakat belgisini bildiradi. Chiroyli sifat, besh son.",
"«O‘qituvchi» so‘zi qanday yasalgan?|fe’lga qo‘shimcha qo‘shib|ikki so‘zni qo‘shib|yasalmagan|otga qo‘shimcha qo‘shib|O‘qit + uvchi: fe’ldan ot yasalgan.",
"Qaysi so‘z qo‘shma so‘z?|gulqaychi|gulchi|gulzor|gulli|Gul + qaychi: ikki asosdan tuzilgan. Qolganlari qo‘shimcha bilan yasalgan.",
"«Matematika» so‘zida nechta bo‘g‘in bor?|5|4|6|3|So‘zda nechta unli bo‘lsa, shuncha bo‘g‘in: ma-te-ma-ti-ka.",
"«Maktabimizda» so‘zida nechta qo‘shimcha bor?|2|1|3|4|Maktab + imiz (egalik) + da (kelishik).",
"«Shoshilmasdan gapir» gapida «shoshilmasdan» qaysi gap bo‘lagi?|hol|ega|kesim|aniqlovchi|Qanday gapir? Shoshilmasdan. Harakat holatini bildiradi."]);
var u6 = bank("ou-ada", "📜", "Adabiyot", "Kim yozgan?", [
"«O‘tkan kunlar» romanining muallifi kim?|Abdulla Qodiriy|Cho‘lpon|Oybek|G‘afur G‘ulom|Birinchi o‘zbek romani. Bosh qahramonlari Otabek va Kumush.",
"«Boburnoma» asarini kim yozgan?|Zahiriddin Muhammad Bobur|Alisher Navoiy|Amir Temur|Mirzo Ulug‘bek|Bobur unda o‘z hayoti va ko‘rgan yurtlarini tasvirlagan.",
"Turkiy tilda birinchi to‘liq «Xamsa» yozgan shoir kim?|Alisher Navoiy|Lutfiy|Bobur|Mashrab|Navoiyning «Xamsa»si besh dostondan iborat.",
"«Shum bola» qissasining muallifi kim?|G‘afur G‘ulom|Oybek|O‘tkir Hoshimov|Abdulla Qahhor|G‘afur G‘ulom unda bolalik yillarini kulgili tasvirlagan.",
"«Kecha va kunduz» romanining muallifi kim?|Cho‘lpon|Abdulla Qodiriy|Hamza|Fitrat|Abdulhamid Sulaymon o‘g‘li Cho‘lpon asari. Qahramoni Zebi.",
"«Dunyoning ishlari» asarining muallifi kim?|O‘tkir Hoshimov|Said Ahmad|Abdulla Oripov|Oybek|Asar yozuvchining onasiga bag‘ishlangan.",
"«Devonu lug‘otit turk» asarini kim yaratgan?|Mahmud Koshg‘ariy|Yusuf Xos Hojib|Ahmad Yugnakiy|Navoiy|XI asrda tuzilgan turkiy so‘zlar lug‘ati.",
"«Qutadg‘u bilig» dostonining muallifi kim?|Yusuf Xos Hojib|Mahmud Koshg‘ariy|Lutfiy|Bobur|XI asrda yozilgan, nomi «Saodatga yo‘llovchi bilim» deb izohlanadi.",
"O‘zbekiston Davlat madhiyasi matnini kim yozgan?|Abdulla Oripov|Erkin Vohidov|G‘afur G‘ulom|Zulfiya|Musiqasini Mutal Burhonov bastalagan.",
"«Navoiy» romanining muallifi kim?|Oybek|Abdulla Qodiriy|Cho‘lpon|Said Ahmad|Oybek, ya’ni Muso Toshmuhammad o‘g‘li, asari.",
"Navoiy «Xamsa»sining birinchi dostoni qaysi?|Hayrat ul-abror|Farhod va Shirin|Layli va Majnun|Saddi Iskandariy|Tartibi: Hayrat ul-abror, Farhod va Shirin, Layli va Majnun, Sab’ai sayyor, Saddi Iskandariy."]);

/* ---------- второе пополнение ---------- */
var e7 = bank("oe-col", "🧲", "Words that go together", "Make, do, heavy, strong", [
"Choose the word: Could you ___ me a favour?|do|make|give|take|We say do a favour, do homework, but make a mistake.",
"Choose the word: I ___ a mistake in the last question.|made|did|took|had|We make a mistake, make a promise, make noise.",
"Choose the word: We couldn’t drive because of the ___ rain.|heavy|strong|big|hard|Rain is heavy, wind is strong.",
"Choose the word: Please pay ___ to the road signs.|attention|interest|care|mind|The fixed phrase is pay attention to something.",
"Choose the word: He ___ a photo of the sunset.|took|made|did|caught|In English you take a photo.",
"Choose the word: She is a ___ sleeper: any sound wakes her.|light|soft|thin|weak|A light sleeper wakes easily, a heavy sleeper does not.",
"Choose the word: The two brothers have a lot in ___.|common|general|same|usual|Have something in common = share it.",
"Choose the word: He is good ___ chess.|at|in|on|with|Good at, bad at, clever at + an activity.",
"Choose the word: It depends ___ the weather.|on|of|from|with|The verb depend always takes on.",
"Choose the word: We are ___ to announce the winners.|delighted|exciting|pleasant|enjoyable|Delighted describes how people feel. Exciting describes things.",
"Choose the word: The bus was ___ schedule, so we waited an hour.|behind|under|below|after|Behind schedule = late, ahead of schedule = early.",
"Choose the word: She ___ the exam at the second attempt.|passed|succeeded|won|made|You pass an exam but succeed in doing something."]);
var e8 = bank("oe-err", "🔧", "Find the correct sentence", "Only one is right", [
"Which sentence is correct?|I have known him for ten years.|I know him since ten years.|I have known him since ten years.|I am knowing him for ten years.|For + a period of time, with the present perfect for something that is still true.",
"Which sentence is correct?|She doesn’t like coffee.|She don’t like coffee.|She doesn’t likes coffee.|She not like coffee.|After doesn’t the verb has no -s.",
"Which sentence is correct?|Do you know where he lives?|Do you know where does he live?|Do you know where he live?|Do you know where is he living?|In an indirect question the word order is the same as in a statement.",
"Which sentence is correct?|There are too many people here.|There are too much people here.|There is too many people here.|There are too many peoples here.|People is plural and countable, so many people.",
"Which sentence is correct?|I look forward to seeing you.|I look forward to see you.|I look forward for seeing you.|I am look forward to seeing you.|Here to is a preposition, so the -ing form follows.",
"Which sentence is correct?|He asked me what I wanted.|He asked me what did I want.|He asked to me what I wanted.|He asked me what do I want.|Reported questions use statement order and no do or did.",
"Which sentence is correct?|If it rains, we will stay at home.|If it will rain, we will stay at home.|If it rains, we would stay at home yesterday.|If it rain, we will stay at home.|After if we use the present simple for a real future condition.",
"Which sentence is correct?|My brother is taller than me.|My brother is more tall than me.|My brother is taller that me.|My brother is the taller than me.|Short adjectives take -er, followed by than.",
"Which sentence is correct?|She let me use her phone.|She let me to use her phone.|She let me using her phone.|She allowed me use her phone.|Let + person + verb without to. Allow takes to.",
"Which sentence is correct?|I have already finished my homework.|I have finished already my homework.|I already have finish my homework.|I have already finish my homework.|Already goes between have and the third form of the verb.",
"Which sentence is correct?|Neither answer is right.|Neither answers are right.|Neither answer are right.|Neither answer aren’t right.|Neither + singular noun + singular verb, and no second negative.",
"Which sentence is correct?|He has less money than I do.|He has fewer money than I do.|He has less coins than money.|He has few money than I do.|Money is uncountable, so less. Fewer is for things you can count."]);
var e9 = bank("oe-spl", "🐝", "Spelling bee", "Spell it right", [
"Which word is spelt correctly?|necessary|neccessary|necesary|neccesary|One c and two s: a shirt has one collar and two sleeves.",
"Which word is spelt correctly?|accommodation|accomodation|acommodation|acomodation|Double c and double m.",
"Which word is spelt correctly?|separate|seperate|separete|seperete|There is “a rat” in sep-a-rat-e.",
"Which word is spelt correctly?|definitely|definately|definitly|defenitely|Look for the word finite inside it.",
"Which word is spelt correctly?|receive|recieve|receeve|receve|After c, the letters go e, i.",
"Which word is spelt correctly?|believe|beleive|beleeve|belive|There is a lie in believe.",
"Which word is spelt correctly?|beginning|begining|beggining|begginning|Stress is on the last syllable of begin, so the n doubles.",
"Which word is spelt correctly?|embarrassed|embarassed|embarrased|embarased|Double r and double s.",
"Which word is spelt correctly?|tomorrow|tommorow|tommorrow|tomorow|One m and two r.",
"Which word is spelt correctly?|environment|enviroment|enviornment|envirnment|There is an n before -ment: environ + ment.",
"Which word is spelt correctly?|rhythm|rythm|rhythem|rythem|It has no usual vowel letters at all.",
"Which word is spelt correctly?|government|goverment|governmant|govenment|It comes from the verb govern."]);
var r7 = bank("or-lit", "📖", "Литература", "Кто написал и о чём", [
"Кто написал «Сказку о рыбаке и рыбке»?|А. С. Пушкин|П. П. Ершов|С. Я. Маршак|К. И. Чуковский|Пушкин написал её в 1833 году.",
"Кто автор «Конька-Горбунка»?|П. П. Ершов|А. С. Пушкин|И. А. Крылов|В. А. Жуковский|Пётр Ершов сочинил эту сказку ещё студентом.",
"Кто написал рассказ «Каштанка»?|А. П. Чехов|Л. Н. Толстой|И. С. Тургенев|М. М. Пришвин|Это рассказ Чехова о потерявшейся собаке.",
"Кто написал рассказ «Муму»?|И. С. Тургенев|А. П. Чехов|Н. В. Гоголь|Л. Н. Толстой|Главный герой, немой дворник Герасим, создан Тургеневым.",
"Кто написал повесть «Тарас Бульба»?|Н. В. Гоголь|А. С. Пушкин|М. Ю. Лермонтов|Л. Н. Толстой|Гоголь рассказал в ней о запорожских казаках.",
"Кто автор романа «Война и мир»?|Л. Н. Толстой|Ф. М. Достоевский|И. С. Тургенев|И. А. Гончаров|Лев Толстой писал его в 1860-е годы.",
"Чем заканчивается большинство басен?|моралью|загадкой|свадьбой|вопросом|Мораль это поучительный вывод. Она может стоять и в начале басни.",
"Как называется повтор одинаковых согласных: «Шипенье пенистых бокалов»?|аллитерация|рифма|гипербола|антитеза|Повтор звуков ш и п помогает услышать шипение.",
"Какой приём в словах «сто лет не виделись»?|гипербола|олицетворение|эпитет|сравнение|Гипербола это нарочитое преувеличение.",
"Какой приём в словах «ветер поёт»?|олицетворение|гипербола|сравнение|ирония|Ветру приписали действие человека.",
"Кто написал роман «Герой нашего времени»?|М. Ю. Лермонтов|А. С. Пушкин|Н. В. Гоголь|И. С. Тургенев|Главный герой романа Григорий Печорин.",
"Сколько строк в сонете?|14|12|16|10|Сонет всегда состоит из четырнадцати строк."]);
var r8 = bank("or-etm", "🌱", "Откуда слово?", "Происхождение и родня слов", [
"Какое слово родственно слову «окно»?|око|окунь|около|окоп|Окно как глаз дома: оба слова от «око».",
"Что по-гречески значит «биос» в слове «биология»?|жизнь|наука|земля|вода|Биология это наука о жизни.",
"Что по-гречески значит «гео» в слове «география»?|земля|карта|гора|море|География дословно «землеописание».",
"Что значит «теле» в словах «телефон» и «телескоп»?|далеко|быстро|громко|ясно|Телефон: звук издалека. Телескоп: смотрю далеко.",
"Какое слово родственно слову «столица»?|стол|столб|столетие|столкнуться|Стол раньше значил престол, а столица была местом престола.",
"Откуда пришло слово «бутерброд»?|из немецкого|из французского|из английского|из итальянского|По-немецки Butterbrot: хлеб с маслом.",
"Из какого языка пришли слова «пианино» и «опера»?|из итальянского|из немецкого|из английского|из турецкого|Многие музыкальные слова итальянские.",
"Что значит часть «аква» в слове «аквариум»?|вода|стекло|рыба|дом|Это латинское слово, оно же в слове «акварель».",
"Что значит часть «авто» в слове «автограф»?|сам|машина|быстро|рука|Автограф: написанное самим человеком.",
"Какое слово исконно русское?|берёза|алфавит|футбол|компьютер|Алфавит слово греческое, футбол и компьютер английские.",
"Что значило старое слово «перст»?|палец|кольцо|рука|перчатка|Отсюда «перчатка», «напёрсток» и «перстень».",
"Какое слово родственно слову «победа»?|беда|обед|бег|обида|У обоих слов один древний корень «бед-»."]);
var r9 = bank("or-puz", "🧩", "Лингвистические загадки", "Думай, а не вспоминай", [
"Какое слово читается одинаково слева направо и справа налево?|шалаш|машина|тетрадь|берег|Такие слова называются палиндромами.",
"Какое слово получится, если переставить буквы в слове «апельсин»?|спаниель|капель|спираль|паслён|Это анаграмма: все восемь букв те же самые.",
"В каком слове три буквы Е подряд?|длинношеее|зеленее|теснее|соседнее|Например, длинношеее животное: так говорят о жирафе.",
"Добавь одну букву в начало слова «лень», чтобы получился зверь.|олень|тюлень|лань|налим|О + лень = олень. У тюленя добавлено две буквы.",
"Какое слово спряталось в слове «победа»?|обед|дед|поле|база|Убери первую и последнюю букву: останется «обед».",
"Какое слово станет другим, если сменить ударение?|мука|книга|окно|песня|Мука для хлеба и мука от боли.",
"В каком слове только одна гласная буква, но шесть согласных?|всплеск|столбик|страна|взгляды|в-с-п-л-Е-с-к: шесть согласных и одна гласная.",
"Какое слово лишнее: стол, стул, шкаф, спать?|спать|стол|стул|шкаф|Это глагол, остальные существительные.",
"Какое числительное пишется с мягким знаком в середине?|пятьдесят|пятнадцать|девятнадцать|семнадцать|У чисел от 50 до 80 мягкий знак в середине, у чисел до 20 на конце.",
"Сколько букв в русском алфавите не обозначают звука?|2|1|3|4|Это твёрдый знак и мягкий знак.",
"Замени одну букву в слове «кот», чтобы получилось млекопитающее океана.|кит|рот|код|кол|Меняем О на И и получаем кита.",
"В каком слове буква Г читается как В?|синего|город|нога|много|В окончаниях -ого, -его буква Г читается как В, а в слове «много» нет."]);
var u7 = bank("ou-tin", "✒️", "Tinish belgilari", "Vergul qayerda kerak?", [
"Qaysi gapda vergul to‘g‘ri qo‘yilgan?|Bozordan olma, nok, uzum oldik.|Bozordan, olma nok uzum oldik.|Bozordan olma nok, uzum, oldik.|Bozordan olma nok uzum, oldik.|Uyushiq bo‘laklar orasiga vergul qo‘yiladi.",
"Qaysi gapda undalma to‘g‘ri ajratilgan?|Lola, eshikni och.|Lola eshikni, och.|Lola eshikni och,.|Lola: eshikni och.|Undalma gap boshida kelsa, undan keyin vergul qo‘yiladi.",
"So‘roq gap oxiriga qaysi belgi qo‘yiladi?|so‘roq belgisi|undov belgisi|nuqta|vergul|Masalan: Sen maktabga borasanmi?",
"«Qanday go‘zal bahor» gapi oxiriga qaysi belgi eng mos?|undov belgisi|vergul|ikki nuqta|tire|Gap kuchli his bilan aytilgan.",
"Sanashdan oldin umumlashtiruvchi so‘z kelsa, undan keyin nima qo‘yiladi?|ikki nuqta|nuqta|undov belgisi|qavs|Bog‘da hamma narsa bor: olma, o‘rik, shaftoli.",
"Qaysi gapda ega bilan kesim orasida tire kerak?|Toshkent (—) O‘zbekiston poytaxti.|Bolalar (—) o‘ynayapti.|Yomg‘ir (—) yog‘di.|Ukam (—) uxlayapti.|Ega ham, kesim ham ot bilan ifodalangan.",
"Qaysi gapda «ammo»dan oldin vergul to‘g‘ri qo‘yilgan?|Kun sovuq, ammo quyoshli edi.|Kun, sovuq ammo quyoshli edi.|Kun sovuq ammo, quyoshli edi.|Kun sovuq ammo quyoshli, edi.|Zidlov bog‘lovchisidan oldin vergul qo‘yiladi.",
"Ko‘chirma gap qaysi belgi ichiga olinadi?|qo‘shtirnoq|qavs|tire|ikki nuqta|Ali: «Men kelaman», — dedi.",
"Qaysi so‘z bosh harf bilan yoziladi?|Samarqand|kitob|daryo|bahor|Joy nomlari, ya’ni atoqli otlar bosh harf bilan yoziladi.",
"Qaysi gapda kirish so‘z to‘g‘ri ajratilgan?|Albatta, men boraman.|Albatta men, boraman.|Albatta men boraman,.|Albatta: men boraman.|Kirish so‘z vergul bilan ajratiladi.",
"Qaysi gap darak gap?|Bugun havo ochiq.|Bugun havo ochiqmi?|Derazani och!|Qani, ketdik!|Darak gap xabar beradi va nuqta bilan tugaydi.",
"Qisqartma so‘z qaysi?|BMT|dunyo|tashkilot|millat|BMT: Birlashgan Millatlar Tashkiloti."]);
var u8 = bank("ou-soz", "🧱", "So‘z yasaymiz", "Qo‘shimchalar siri", [
"Qaysi qo‘shimcha kasb nomini yasaydi?|-chi|-lar|-ning|-da|Temirchi, suvchi, baliqchi.",
"«Aql» so‘zidan belgi bildiruvchi so‘z yasa.|aqlli|aqlni|aqlda|aqlga|-li qo‘shimchasi otdan sifat yasaydi.",
"Qaysi so‘z «suvi yo‘q» degan ma’noni beradi?|suvsiz|suvli|suvchi|suvdan|-siz qo‘shimchasi yo‘qlikni bildiradi.",
"Qaysi so‘zda -lik qo‘shimchasi bor?|yaxshilik|chelak|kiyik|qoshiq|Yaxshi + lik: sifatdan ot yasalgan.",
"«Gul» so‘ziga qaysi qo‘shimcha qo‘shilsa, joy nomi bo‘ladi?|-zor|-li|-chi|-siz|Gulzor: gullar ko‘p o‘sadigan joy.",
"Qaysi so‘z yasama?|bog‘bon|bog‘|gul|suv|Bog‘ + bon: bog‘ga qaraydigan kishi.",
"«Kitoblarimizdan» so‘zining o‘zagi qaysi?|kitob|kitoblar|kitoblarimiz|kito|Kitob + lar + imiz + dan.",
"Qaysi so‘z juft so‘z?|ota-ona|qo‘lqop|temiryo‘l|oqqush|Ikki so‘z teng bog‘lanib, chiziqcha bilan yoziladi.",
"Qaysi so‘z takroriy so‘z?|asta-asta|aka-uka|qozon-tovoq|kecha-kunduz|Bir so‘zning o‘zi ikki marta aytilgan.",
"Qaysi so‘zda ko‘plik qo‘shimchasi bor?|daraxtlar|dilbar|doktor|bozor|Daraxt + lar: ko‘p daraxt.",
"Fe’lni toping.|yozdi|yozuv|yozuvchi|yozgi|Yozdi harakatni bildiradi, yozuv va yozuvchi ot, yozgi sifat.",
"«Ishchan» so‘zi qaysi turkumga kiradi?|sifat|ot|fe’l|son|Qanday odam? Ishchan."]);
var u9 = bank("ou-top", "🧩", "Topqirlik", "So‘zlar bilan o‘yin", [
"Qaysi so‘z teskarisiga ham bir xil o‘qiladi?|kiyik|kitob|daftar|olma|K-i-y-i-k: chapdan ham, o‘ngdan ham bir xil.",
"«Non» so‘zini teskari o‘qisang, nima chiqadi?|non|on|nom|yon|N-o-n: bu so‘z ham palindrom.",
"«Qish» so‘zining birinchi harfini «t»ga almashtir.|tish|tosh|tush|pish|Q o‘rniga t qo‘yamiz: tish.",
"Qaysi so‘z ortiqcha: olma, nok, sabzi, uzum?|sabzi|olma|nok|uzum|Sabzi sabzavot, qolganlari meva.",
"Qaysi so‘z ortiqcha: bahor, yoz, dushanba, kuz?|dushanba|bahor|yoz|kuz|Dushanba hafta kuni, qolganlari fasl.",
"O‘zbek lotin alifbosida «sh» nechta tovushni bildiradi?|1|2|3|4|Ikki belgi bilan yoziladi, lekin bitta tovush.",
"Topishmoq: «Qanoti yo‘q, uchadi, oyog‘i yo‘q, qochadi».|shamol|qush|baliq|samolyot|Shamol qanotsiz esadi.",
"Topishmoq: «Bir parcha patir, olamga tatir».|oy|quyosh|non|bulut|Dumaloq oy patirga o‘xshatilgan.",
"Qaysi so‘z alifbo tartibida birinchi keladi?|anor|bodom|gilos|olma|A harfi alifboda birinchi.",
"«Bosh» so‘zi qaysi birikmada ko‘chma ma’noda?|ishning boshi|bolaning boshi|otning boshi|boshi og‘ridi|Ishning boshi: ishning boshlanishi.",
"Qaysi juftlik zid ma’noli?|erta va kech|tez va ildam|katta va ulkan|botir va mard|Erta va kech bir-biriga qarama-qarshi.",
"Qaysi so‘zda uchta unli bor?|kapalak|daraxt|kitob|maktab|Ka-pa-lak: uchta unli, uchta bo‘g‘in."]);

function I1(id, ic, c, t, s, L){ return isle(id, ic, c, [t, t, t].join("|"), [s, s, s].join("|"), L); }
window.OLE = [
 I1("ole1", "🗣️", "#4a8cff", "Living English", "Idioms and phrasal verbs", [e1, e2]),
 I1("ole2", "🧠", "#33b07a", "Grammar and words", "Traps, forms, pairs", [e4, e3, e5]),
 I1("ole4", "🐝", "#8a6bd8", "Words at work", "Spelling, collocations, correct sentences", [e7, e8, e9]),
 I1("ole3", "🏆", "#f0665a", "Tournament", "Puzzles and mixed questions", [e6, mix("oe-mix", "🏆", "Tournament", "All topics, best with the timer", [e1, e2, e3, e4, e5, e6, e7, e8, e9])])];
window.OLR = [
 I1("olr1", "💬", "#4a8cff", "Живое слово", "Ударения, фразеологизмы, смысл", [r1, r2, r3]),
 I1("olr2", "✏️", "#33b07a", "Правила", "Орфография, состав, запятые", [r4, r5, r6]),
 I1("olr4", "📖", "#8a6bd8", "Книги и слова", "Литература, происхождение, загадки", [r7, r8, r9]),
 I1("olr3", "🏆", "#f0665a", "Турнир", "Вопросы вперемешку", [mix("or-mix", "🏆", "Турнир", "Все темы сразу, лучше на время", [r1, r2, r3, r4, r5, r6, r7, r8, r9])])];
window.OLU = [
 I1("olu1", "💬", "#4a8cff", "Tirik so‘z", "Ibora, maqol, ma’no", [u2, u3, u4]),
 I1("olu2", "✏️", "#33b07a", "Qoidalar", "Imlo va grammatika", [u1, u5]),
 I1("olu4", "🧩", "#8a6bd8", "So‘z ustasi", "Tinish belgilari, yasalish, topqirlik", [u7, u8, u9]),
 I1("olu3", "🏆", "#f0665a", "Adabiyot va turnir", "Mualliflar va aralash savollar", [u6, mix("ou-mix", "🏆", "Turnir", "Hamma mavzular, vaqtga yechgan yaxshi", [u1, u2, u3, u4, u5, u6, u7, u8, u9])])];
[window.OLE, window.OLR, window.OLU].forEach(function(A){ A.forEach(function(I){ I.oly = 1; }); });
window.OLBANK = FL;
})();
