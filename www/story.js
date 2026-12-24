/* Hadija & Fox Academy — урок-история «Где котёнок?»: встреча, поиски, игра на слух, вопрос вслух, развязка.
   Все пять языков здесь: [ru, uz, en, tg, kk]. Ошибок и проигрыша в истории нет. */
(function(){
"use strict";
var A, S, ID = "st-cat";
var U = {
 name:["Где котёнок?","Mushukcha qani?","Where is the kitten?","Гурбача куҷост?","Марғау қайда?"],
 kind:["Английский в истории · 5 минут","Hikoyada ingliz tili · 5 daqiqa","English in a story · 5 minutes","Англисӣ дар ҳикоя · 5 дақиқа","Хикаядағы ағылшын тілі · 5 минут"],
 s1:["Ой! Котёнок потерялся. Поможешь нам его найти?","Voy! Mushukcha yo‘qolib qoldi. Uni topishga yordam berasanmi?","Oh no! The kitten is lost. Will you help us find it?","Вой! Гурбача гум шуд. Барои ёфтанаш ёрӣ медиҳӣ?","Ой! Марғау жоғалып кетті. Оны табуға көмектесесің бе?"],
 go:["Помогу!","Yordam beraman!","I will help!","Ёрӣ медиҳам!","Көмектесемін!"],
 next:["Дальше","Keyingi","Next","Баъдӣ","Әрі қарай"],
 s2:["Познакомься с животными фермы. Нажми на каждого!","Ferma hayvonlari bilan tanish. Har birini bos!","Meet the farm animals. Tap each one!","Бо ҳайвонҳои ферма шинос шав. Ҳар якеро пахш кун!","Фермадағы жануарлармен таныс. Әрқайсысын бас!"],
 s3:["Кто здесь спрятался? Загляни всюду!","Bu yerga kim yashiringan? Hamma joyga qara!","Who is hiding here? Look everywhere!","Дар ин ҷо кӣ пинҳон шуд? Ба ҳама ҷо нигоҳ кун!","Мұнда кім тығылды? Бәрін қарап шық!"],
 s3e:["Смотри, следы котёнка! Спросим у друзей.","Qara, mushukchaning izlari! Do‘stlardan so‘raymiz.","Look, the kitten’s footprints! Let’s ask our friends.","Нигоҳ кун, изҳои гурбача! Аз дӯстон мепурсем.","Қара, марғаудың іздері! Достардан сұрайық."],
 s4:["Я зову друзей по-английски. Послушай и нажми, кого я зову.","Do‘stlarni inglizcha chaqiraman. Tingla va kimni chaqirayotganimni bos.","I am calling our friends. Listen and tap the one I call.","Дӯстонро ба англисӣ ҷеғ мезанам. Гӯш кун ва онеро, ки ҷеғ мезанам, пахш кун.","Достарды ағылшынша шақырамын. Тыңда да, кімді шақырғанымды бас."],
 s4h:["Это {a}. А зовём мы вот кого!","Bu {a}. Biz esa mana buni chaqiryapmiz!","This is {a}. Here is the one we are calling!","Ин {a}. Мо бошад, инро ҷеғ мезанем!","Бұл {a}. Ал біз мынаны шақырып жатырмыз!"],
 s5:["Спросим по-английски! Послушай и повтори за мной.","Inglizcha so‘raymiz! Tingla va mendan keyin takrorla.","Let’s ask! Listen and say it after me.","Ба англисӣ мепурсем! Гӯш кун ва аз пайи ман такрор кун.","Ағылшынша сұраймыз! Тыңда да, менен кейін қайтала."],
 said:["Мы сказали!","Aytdik!","We said it!","Гуфтем!","Айттық!"],
 s5b:["А теперь собери английский вопрос из слов.","Endi so‘zlardan savol tuz.","Now build the question.","Акнун аз калимаҳо савол тартиб деҳ.","Енді сөздерден сұрақ құрастыр."],
 more:["Почти! Сначала идёт это слово.","Oz qoldi! Avval mana bu so‘z keladi.","Almost! This word goes first.","Қариб! Аввал ин калима меояд.","Сәл қалды! Алдымен мына сөз келеді."],
 s6:["Ура! Котёнок сидел на дереве. Теперь он дома!","Ura! Mushukcha daraxtda o‘tirgan ekan. Endi u uyida!","Hooray! The kitten was up in the tree. Now it is home!","Ура! Гурбача дар дарахт нишаста будааст. Акнун ӯ дар хона аст!","Алақай! Марғау ағашта отыр екен. Енді ол үйінде!"],
 off:["Игра без телефона: спрячьте игрушку и спрашивайте друг друга: Where is the cat?","Telefonsiz o‘yin: o‘yinchoqni yashiring va bir-biringizdan so‘rang: Where is the cat?","A game without the phone: hide a toy and ask each other: Where is the cat?","Бозӣ бе телефон: бозичаро пинҳон кунед ва аз якдигар пурсед: Where is the cat?","Телефонсыз ойын: ойыншықты тығып, бір-біріңізден сұраңыздар: Where is the cat?"],
 end:["Забрать награду","Mukofotni olish","Take the reward","Гирифтани мукофот","Сыйлықты алу"],
 ph:["Где кошка?","Mushuk qayerda?","","Гурба куҷост?","Мысық қайда?"]
};
var AN = {
 dog:["🐕","a dog",["собака","it","","саг","ит"]], cow:["🐄","a cow",["корова","sigir","","гов","сиыр"]],
 duck:["🦆","a duck",["утка","o‘rdak","","мурғобӣ","үйрек"]], horse:["🐎","a horse",["лошадь","ot","","асп","ат"]],
 cat:["🐈","a cat",["кошка","mushuk","","гурба","мысық"]]
}, FR = ["dog", "cow", "duck", "horse"];
/* где кто стоит: x, y в процентах */
var AT = {dog:[17, 97], cow:[50, 72], duck:[83, 92], horse:[24, 71]};
function li(){ return Math.max(0, ["ru", "uz", "en", "tg", "kk"].indexOf(A.LANG())); }
function lang(){ return ["ru", "uz", "en", "tg", "kk"][li()]; }
function u(k){ return U[k][li()]; }
/* Fox сначала говорит на языке ребёнка, потом по-английски. Нет голоса для языка: остаётся текст в пузыре.
   Нажатие на пузырь повторяет сказанное */
var last = [], SPK = ' <i class="spkb" aria-hidden="true">🔊</i>';
function own(){ return lang() !== "en" && A.H && A.H.canSay(lang()); }
function speak(q){ last = q; if (q.length) A.say(q); }
function tell(k, en){ speak([[lang(), u(k)]].concat(en ? [["en", en]] : [])); }
function both(en, k){ A.say([["en", en]].concat(own() ? [[lang(), AN[k][2][li()]]] : [], [["snd", k]])); }

function farm(eve){
  var a = eve ? "#5a4fae" : "#7fd0ff", b = eve ? "#ffb48a" : "#dff5ff";
  return '<svg viewBox="0 0 360 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="360" height="190" fill="url(#sg)"/>' +
    (eve ? '<circle cx="236" cy="42" r="20" fill="#fff6cf"/><circle cx="60" cy="34" r="2" fill="#fff"/><circle cx="130" cy="58" r="2" fill="#fff"/><circle cx="215" cy="28" r="2" fill="#fff"/>' : '<circle cx="236" cy="42" r="22" fill="#ffe27a"/><g fill="#fff"><ellipse cx="70" cy="48" rx="30" ry="12"/><ellipse cx="92" cy="40" rx="20" ry="12"/><ellipse cx="205" cy="66" rx="24" ry="9"/></g>') +
    '<path d="M0 168q70 -46 150 -16t210 -14v202H0z" fill="#a5e08a"/><path d="M0 204q90 -34 190 -10t170 -10v156H0z" fill="#7fce68"/><path d="M0 262q120 -26 360 -4v82H0z" fill="#69bd58"/>' +
    '<g><path d="M22 176V116l44 -32 44 32v60z" fill="#d9523f"/><path d="M14 120L66 80l52 40" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><rect x="48" y="134" width="36" height="42" fill="#7a2a22"/><path d="M48 134l36 42M84 134l-36 42" stroke="#fff" stroke-width="3"/><rect x="56" y="104" width="20" height="16" rx="3" fill="' + (eve ? "#ffe98a" : "#7a2a22") + '"/></g>' +
    '<g><path d="M296 214q-4 -44 -2 -74h16q0 34 6 74z" fill="#9a6234"/><path d="M306 128l24 -16" stroke="#9a6234" stroke-width="8" stroke-linecap="round"/><circle cx="302" cy="104" r="38" fill="#4fae4a"/><circle cx="274" cy="124" r="25" fill="#5dbd55"/><circle cx="332" cy="120" r="25" fill="#5dbd55"/><circle cx="306" cy="80" r="26" fill="#68c95f"/></g>' +
    '<g stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"><path d="M130 176v26M156 172v26M182 172v26M208 172v26M234 174v26"/><path d="M122 184q60 -8 120 -2M122 195q60 -8 120 -2" stroke-width="4"/></g>' +
    '<ellipse cx="292" cy="296" rx="66" ry="24" fill="#5bb8ee"/><ellipse cx="292" cy="293" rx="54" ry="17" fill="#8ad4f8"/><path d="M262 292h22M296 299h24" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
}
/* укрытия: куст, стог, камыш, бочка. ширина в %, место, кто внутри */
var HD = [
 ["dog", 26, 17, 99, '<svg viewBox="0 0 100 70"><path d="M8 70q-14 -30 12 -34 4 -28 32 -24 26 -8 32 20 26 6 10 38z" fill="#3f9a45"/><circle cx="32" cy="38" r="4" fill="#ff8fb8"/><circle cx="58" cy="28" r="4" fill="#ff8fb8"/><circle cx="72" cy="50" r="4" fill="#ff8fb8"/></svg>'],
 ["horse", 30, 22, 74, '<svg viewBox="0 0 100 74"><path d="M4 74Q8 14 50 6q42 8 46 68z" fill="#f0c24a"/><path d="M20 66Q26 30 44 14M40 70Q44 36 52 12M62 70Q62 38 58 14M82 66Q78 34 64 18" stroke="#c99422" stroke-width="3" fill="none"/></svg>'],
 ["cow", 28, 52, 76, '<svg viewBox="0 0 100 74"><rect x="4" y="16" width="92" height="58" rx="6" fill="#b9793e"/><path d="M4 34h92M4 54h92" stroke="#8a5220" stroke-width="3"/><path d="M0 18L50 0l50 18z" fill="#d9995a"/></svg>'],
 ["duck", 27, 83, 97, '<svg viewBox="0 0 100 80"><g stroke="#3f8f3c" stroke-width="7" stroke-linecap="round"><path d="M12 80Q14 40 8 14M30 80Q30 36 34 6M50 80V16M68 80Q70 40 66 4M88 80Q86 44 94 16"/></g><g fill="#8a5a2c"><rect x="29" y="0" width="10" height="24" rx="5"/><rect x="61" y="0" width="10" height="24" rx="5"/></g></svg>']
];
function an(k, x, y, c, lab){ var a = AN[k]; return '<button class="an ' + (c || "") + '" data-a="' + k + '" aria-label="' + a[1] + '" style="left:' + x + '%;top:' + y + '%"><span>' + a[0] + '</span>' + (lab ? tag(k) : "") + '</button>'; }
function tag(k){ var t = AN[k][2][li()]; return '<em>' + AN[k][1] + (t ? '<small>' + t + '</small>' : "") + '</em>'; }

function play(){
  A.setSubj("eng"); A.save(); var step = 0, alive = {};
  function draw(txt, inner, foot, eve, keep){
    A.screen("game sty", '<div class="gbar" data-nt="1"><button class="x" id="ex">✕</button><button class="snd" id="snd">' + (S.snd ? "🔊" : "🔇") + '</button><span class="gprog"><i style="width:' + step / 6 * 100 + '%"></i></span></div>' +
      '<div data-nt="1"><div class="fox-talk">' + Live.pup("fr") + '<div class="bubble" id="sb" role="button"><span>' + txt + '</span>' + SPK + '</div></div><div class="stw' + (eve ? " eve" : "") + '">' + farm(eve) + inner + '</div><div id="sf">' + (foot || "") + '</div></div>', keep);
    alive = {}; Live.sky("adv"); A.pokes();
    $("sb").onclick = function(){ if (last.length) A.say(last); };
    $("ex").onclick = function(){ A.map(); };
    $("snd").onclick = function(){ S.snd = !S.snd; A.save(); this.textContent = S.snd ? "🔊" : "🔇"; };
  }
  function $(i){ return document.getElementById(i); }
  function all(q){ return [].slice.call(A.app.querySelectorAll(q)); }
  function bub(t){ $("sb").innerHTML = "<span>" + t + "</span>" + SPK; }
  function cta(t, f, id){ $("sf").innerHTML = '<button class="cta" id="' + (id || "nx") + '">' + t + '</button>'; $(id || "nx").onclick = function(){ this.disabled = true; Live.sfx("open"); f(); }; $("sf").scrollIntoView({block:"nearest", behavior:"smooth"}); }

  function s1(){ step = 0; draw(u("s1"), an("cat", 50, 78, "up")); A.later(function(){ var c = all(".an")[0]; if (c){ c.style.transition = "left 1.1s,top 1.1s"; c.style.left = "112%"; c.style.top = "60%"; } }, 1500); A.later(function(){ tell("s1", "Where is the cat?"); }, 500); cta(u("go"), s2); }
  /* знакомство: порядок любой */
  function s2(){
    step = 1; draw(u("s2"), FR.map(function(k){ return an(k, AT[k][0], AT[k][1], "up"); }).join("")); A.later(function(){ tell("s2"); }, 300); var met = {};
    all(".an").forEach(function(b){ b.onclick = function(){
      var k = b.dataset.a; all(".an em").forEach(function(e){ e.remove(); }); b.insertAdjacentHTML("beforeend", tag(k)); b.classList.add("met"); Live.sfx("pop"); Live.burstAt(b, ["✨", "💛"], 6, 60); both(AN[k][1], k);
      met[k] = 1; if (Object.keys(met).length === 4 && !$("nx")) A.later(function(){ cta(u("next") + " →", s3); }, 700);
    }; });
  }
  /* поиски: за каждым укрытием кто-то есть, в конце следы котёнка */
  function s3(){
    step = 2; draw(u("s3"), HD.map(function(h, i){ return '<button class="sp8" data-h="' + i + '" aria-label="?" style="left:' + h[2] + '%;top:' + h[3] + '%;width:' + h[1] + '%">' + h[4] + '</button>'; }).join("")); A.later(function(){ tell("s3"); }, 300); var n = 0;
    all(".sp8").forEach(function(b){ b.onclick = function(){
      if (b.classList.contains("op")) return; b.classList.add("op"); var h = HD[+b.dataset.h], k = h[0]; Live.sfx("open"); all(".an em").forEach(function(e){ e.remove(); });
      b.insertAdjacentHTML("beforebegin", an(k, h[2], h[3] - 13, "up", 1)); both("It is " + AN[k][1] + "!", k);
      if (++n === 4) A.later(function(){
        all(".an em").forEach(function(e){ e.remove(); });
        [[40, 88], [50, 82], [60, 78], [69, 72], [77, 66]].forEach(function(p, i){ $("sb").closest("[data-nt]").querySelector(".stw").insertAdjacentHTML("beforeend", '<i class="paw" style="left:' + p[0] + '%;top:' + p[1] + '%;animation-delay:' + i * .25 + 's">🐾</i>'); });
        bub(u("s3e")); tell("s3e"); Live.sfx("star", 1); cta(u("next") + " →", s4);
      }, 4200);
    }; });
  }
  /* игра на слух: не угадал, животное называет себя, а нужное подпрыгивает */
  function s4(){
    step = 3; var q = A.shuffle(FR), i = 0, busy = false, miss = 0;
    function ask(first){ miss = 0; busy = false; bub(u("s4")); last = [["en", "Where is the " + q[i] + "?"]]; if (first) tell("s4", "Where is the " + q[i] + "?"); else call(); }
    function call(){ A.say("Where is the " + q[i] + "?"); }
    draw(u("s4"), FR.map(function(k){ return an(k, AT[k][0], AT[k][1], "up"); }).join("")); A.later(function(){ ask(true); }, 350);
    all(".an").forEach(function(b){ b.onclick = function(){
      if (busy) return; var k = b.dataset.a;
      if (k !== q[i]){
        miss++; A.wordRes(q[i], false); Live.sfx("no"); Live.act(A.app.querySelector(".fox-talk .pup"), "nod"); bub(u("s4h").replace("{a}", "<b>" + AN[k][1] + "</b>")); all(".an").forEach(function(x){ x.classList.toggle("tip", x.dataset.a === q[i]); });
        A.say((own() ? [[lang(), u("s4h").replace("{a}", AN[k][2][li()])]] : [["en", "This is " + AN[k][1] + "."]]).concat([["en", "Where is the " + q[i] + "?"]])); return;
      }
      busy = true; if (!miss) A.wordRes(k, true); all(".an").forEach(function(x){ x.classList.remove("tip"); }); Live.sfx("ok"); Live.burstAt(b, ["⭐", "✨", "💛"], 10, 90); b.insertAdjacentHTML("beforeend", tag(k)); A.say([["en", "Here is the " + k + "!"], ["snd", k]]);
      A.later(function(){ all(".an em").forEach(function(e){ e.remove(); }); if (++i < 4) ask(); else s5(); }, S.snd ? 3000 : 1700);
    }; });
  }
  /* вопрос вслух; кто уже читает, ещё и собирает его из слов */
  function s5(){
    step = 4; draw(u("s5"), FR.map(function(k){ return an(k, AT[k][0], AT[k][1]); }).join("")); A.later(function(){ tell("s5", "Where is the cat?"); }, 300);
    $("sf").innerHTML = '<button class="sph" id="ph">🔊 <span>Where is the cat?' + (u("ph") ? '<small>' + u("ph") + '</small>' : "") + '</span></button><button class="cta" id="nx" disabled>🗣️ ' + u("said") + '</button>';
    $("ph").onclick = function(){ A.say("Where is the cat?"); Live.act(this, "hop"); };
    A.later(function(){ $("nx").disabled = false; }, 4500);
    $("nx").onclick = function(){ this.disabled = true; Live.sfx("ok"); if (S.age === "5-6") s6(); else s5b(); };
  }
  function s5b(){
    var W = ["Where", "is", "the", "cat?"], n = 0, mix = A.shuffle(W); step = 5; bub(u("s5b")); tell("s5b", "Where is the cat?");
    $("sf").innerHTML = '<div class="sline">' + '<span class="ph">…</span></div><div class="letters">' + mix.map(function(w){ return '<button class="t wtile" data-w="' + w + '">' + w + '</button>'; }).join("") + '</div>';
    all(".letters .wtile").forEach(function(b){ b.onclick = function(){
      if (b.classList.contains("used")) return;
      if (b.dataset.w !== W[n]){ Live.sfx("no"); bub(u("more")); tell("more", W[n].replace("?", "")); all(".letters .wtile").forEach(function(x){ x.classList.toggle("tip", x.dataset.w === W[n]); }); return; }
      all(".tip").forEach(function(x){ x.classList.remove("tip"); }); b.classList.add("used"); Live.sfx("pop"); if (n < 3) A.say(b.dataset.w); n++; A.app.querySelector(".sline").innerHTML = W.slice(0, n).map(function(w){ return '<span class="wtile in">' + w + '</span>'; }).join("");
      if (n === 4){ A.app.querySelector(".sline").classList.add("good"); A.say("Where is the cat?"); A.later(s6, 1500); } 
    }; });
  }
  function s6(){
    step = 6; draw(u("s6"), an("cat", 84, 40, "up") + FR.map(function(k){ return an(k, AT[k][0], AT[k][1]); }).join(""), "", true);
    A.later(function(){ A.say([["en", "Here is the cat!"], ["snd", "cat"]]); }, 400);
    A.later(function(){ var c = all('[data-a="cat"]')[0]; c.style.transition = "left 1.2s ease-in-out,top 1.2s ease-in"; c.style.left = "50%"; c.style.top = "97%"; }, 1500);
    A.later(function(){ var c = all('[data-a="cat"]')[0]; c.insertAdjacentHTML("beforeend", tag("cat")); Live.sfx("win"); Live.confetti(); tell("s6"); }, 2900);
    $("sf").innerHTML = '<div class="stwd">' + ["cat"].concat(FR).map(function(k){ return '<button data-w="' + AN[k][1] + '">' + AN[k][0] + ' ' + AN[k][1] + '</button>'; }).join("") + '</div><div class="card stof">🏠 ' + u("off") + '</div><button class="cta" id="nx">🎁 ' + u("end") + '</button>';
    all(".stwd button").forEach(function(b){ b.onclick = function(){ A.say(b.dataset.w); Live.act(b, "hop"); }; });
    $("nx").onclick = function(){ this.disabled = true; A.wordRes("cat", true); var l = {id:ID, L:[]}; A.reward({l:l, I:{id:"adv", L:[l]}, i:0, j:0, story:true, noAcc:true}, 1, 1, null, ""); };
  }
  s1();
}
window.Story = {init:function(a){ A = a; S = a.S; }, play:play, done:function(){ return !!S.done[ID]; },
  /* история для дошкольников и 1–4 класса */
  fits:function(){ return !(S.cls > 4); },
  card:function(id){ return '<button class="stcd on" id="' + id + '" data-nt="1"><span>🐾</span><b>' + u("name") + (S.done[ID] ? " ✓" : "") + '</b><small>' + u("kind") + '</small></button>'; }};
})();
