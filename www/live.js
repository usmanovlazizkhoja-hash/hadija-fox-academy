/* Hadija & Fox Academy — живой мир: персонажи, острова, звуки, частицы */
(function(){
"use strict";
var opt = {snd:true, mus:true};
var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function rnd(a, b){ return a + Math.random() * (b - a); }

/* ---------- звук: всё синтезируется в телефоне, файлов нет ---------- */
var AC = null, master = null, musGain = null;
function audio(){
  if (AC) return AC;
  try { Away.ctx(function(c){
    AC = c; master = AC.createGain(); master.gain.value = .5; master.connect(AC.destination);
    musGain = AC.createGain(); musGain.gain.value = 0; musGain.connect(AC.destination);
    musOn = false; musT = 0; clearInterval(musTimer);
  }); } catch(e){ AC = null; }
  return AC;
}
function note(f, t, d, type, v, out, slide){
  var o = AC.createOscillator(), g = AC.createGain();
  o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v || .3, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g); g.connect(out || master); o.start(t); o.stop(t + d + .03);
}
/* шум: волны, всплеск, песок */
function hiss(t, d, f, v){
  var n = Math.ceil(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), x = b.getChannelData(0), s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain();
  for (var i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
  q.type = f > 3000 ? "highpass" : "lowpass"; q.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * (d > 1 ? .45 : .05)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.buffer = b; s.connect(q); q.connect(g); g.connect(master); s.start(t); s.stop(t + d + .02);
}
/* после касания: дождаться, пока телефон включит звук, но не дольше 0,7 секунды */
function ready(f){ var once = false, go = function(){ if (once) return; once = true; f(); }; if (!audio()) return go(); if (AC.state === "running") return go(); AC.resume().then(go).catch(go); setTimeout(go, 700); }
var FX = {
  /* музыка мультика, 8 секунд: волны, чайка, дельфин, песенка, два прыжка и название */
  intro:function(t){
    [0, 2.1, 4.2].forEach(function(x){ hiss(t + x, 2.6, 500, .16); });
    [[.35, 1500], [.6, 1300], [1.75, 1550]].forEach(function(g){ note(g[1], t + g[0], .2, "sine", .07, null, g[1] * .72); });
    note(500, t + 1.15, .35, "sine", .12, null, 1500); hiss(t + 1.65, .4, 1800, .16);
    /* песенка: бас, аккорды и мелодия */
    var B = [0, 0, 5, 5, 7, 7, 0, 0], M1 = [4, 7, 12, 7, 9, 12, 9, 5, 11, 7, 11, 14, 12];
    B.forEach(function(n, i){ note(hz(n - 24), t + .1 + i * .52, .5, "triangle", .3); [0, 4, 7].forEach(function(k){ note(hz(n - 12 + k), t + .36 + i * .52, .2, "sine", .09); }); hiss(t + .36 + i * .52, .06, 6000, .07); });
    M1.forEach(function(n, i){ note(hz(n), t + .1 + i * .32, .34, "triangle", .22); });
    /* прыжок Фокса, прыжок Хадиджи, приземления */
    note(330, t + 2.95, .55, "sine", .22, null, 1050); note(170, t + 3.7, .18, "sine", .5, null, 70); hiss(t + 3.7, .18, 700, .25);
    note(420, t + 3.45, .55, "sine", .2, null, 1250); note(190, t + 4.2, .18, "sine", .5, null, 80); hiss(t + 4.2, .18, 800, .22);
    /* буквы названия сыплются, потом фанфары */
    [523, 587, 659, 698, 784, 880, 784, 988, 1047].forEach(function(f, i){ note(f, t + 4.45 + i * .1, .26, "triangle", .24); });
    [262, 392, 523, 659, 784].forEach(function(f){ note(f, t + 5.5, 1.1, "triangle", .15); }); [349, 440, 523, 698].forEach(function(f){ note(f, t + 6.3, .6, "triangle", .13); }); [262, 392, 523, 659, 1047].forEach(function(f){ note(f, t + 6.85, 1.5, "triangle", .16); });
    [1568, 2093, 2637, 2093, 3136].forEach(function(f, i){ note(f, t + 5.65 + i * .12, .5, "sine", .08); });
  },
  tap:function(t){ note(620, t, .07, "sine", .16, null, 820); },
  pop:function(t){ note(320, t, .11, "sine", .3, null, 760); },
  ok:function(t){ note(784, t, .16, "triangle", .3); note(1175, t + .09, .26, "triangle", .3); },
  no:function(t){ note(392, t, .12, "sine", .18); note(440, t + .13, .2, "sine", .16); },
  coin:function(t){ note(1319, t, .07, "square", .07); note(1760, t + .07, .24, "square", .07); },
  star:function(t, i){ var f = [784, 988, 1319][i || 0]; note(f, t, .4, "triangle", .32); note(f * 2, t, .3, "sine", .12); },
  win:function(t){ [523, 659, 784, 1047, 784, 1047, 1319].forEach(function(f, i){ note(f, t + i * .11, .34, "triangle", .26); note(f / 2, t + i * .11, .3, "sine", .14); }); },
  open:function(t){ [392, 523, 659, 784, 1047, 1319].forEach(function(f, i){ note(f, t + i * .06, .45, "sine", .2); }); },
  buy:function(t){ note(523, t, .1, "triangle", .3); note(659, t + .08, .1, "triangle", .3); note(1047, t + .16, .32, "triangle", .3); },
  giggle:function(t){ [880, 1100, 930, 1180].forEach(function(f, i){ note(f, t + i * .08, .09, "sine", .2, null, f * 1.25); }); }
};
function sfx(n, a){ if (!opt.snd || !audio() || AC.state !== "running") return; try { FX[n](AC.currentTime + .005, a); } catch(e){} }

/* музыка: тихая калимба, играет только на главном, на карте и в «Моём мире» */
/* в мини-играх играет песенка повеселее (fast), под голос музыка становится тише (low) */
var TUNE = [[0,4,7,4,9,7,4,7],[5,9,12,9,14,12,9,5],[2,5,9,5,12,9,5,9],[7,11,14,11,12,11,9,7]], fast = false, low = false;
var MEL = [[0,4,7,9,7,4], [5,9,12,9,7,5], [9,12,16,12,9,7], [7,11,14,11,7,4]], bar = 0, musT = 0, musOn = false, musTimer = null;
function hz(n){ return 261.63 * Math.pow(2, n / 12); }
function sched(){
  if (!musOn || !AC) return;
  while (musT < AC.currentTime + 1.2){
    if (fast){
      var tn = TUNE[bar % 4];
      for (var j = 0; j < 8; j++){ if (j % 4 === 0) note(hz(tn[0] - 12), musT + j * .21, .3, "sine", .34, musGain); if (j % 4 === 2) note(hz(tn[2] - 12), musT + j * .21, .16, "sine", .2, musGain); if (j % 2 === 0 || Math.random() < .6) note(hz(tn[j]), musT + j * .21, .34, "triangle", .15, musGain); }
      musT += 1.68; bar++; continue;
    }
    var ch = MEL[bar % 4];
    note(hz(ch[0] - 12), musT, 2.2, "sine", .3, musGain);
    for (var i = 0; i < 6; i++) if (Math.random() < .78) note(hz(ch[Math.floor(Math.random() * 6)] + (Math.random() < .2 ? 12 : 0)), musT + i * .4, .9, "triangle", .13, musGain);
    musT += 2.4; bar++;
  }
}
function music(on, g){
  if (g !== undefined && g !== fast){ fast = g; if (musOn){ musOn = false; clearInterval(musTimer); } }
  musWant = on; on = on && opt.mus && !Away.on && (!fast || opt.snd);
  if (!AC || AC.state !== "running"){ return; }
  if (on === musOn) return;
  musOn = on; clearInterval(musTimer);
  musGain.gain.cancelScheduledValues(AC.currentTime); musGain.gain.setTargetAtTime(on ? vol() : 0, AC.currentTime, on ? .8 : .25);
  if (on){ musT = Math.max(musT, AC.currentTime + .1); sched(); musTimer = setInterval(sched, 500); }
}
var musWant = false;
function vol(){ return low ? .05 : .16; }
function duck(on){ if (on === low) return; low = on; if (AC && musOn){ musGain.gain.cancelScheduledValues(AC.currentTime); musGain.gain.setTargetAtTime(vol(), AC.currentTime, on ? .08 : .4); } }
function wake(){ if (!audio()) return; if (AC.state !== "running") AC.resume().then(function(){ music(musWant); }).catch(function(){}); else music(musWant); }
["pointerdown", "touchend", "click"].forEach(function(e){ document.addEventListener(e, wake, {capture:true, passive:true}); });
/* свернули приложение: музыку выключаем (сам звук останавливает away.js), вернулись: включаем */
function pause(){ var m = musWant; music(false); musWant = m; }
Away.hide(function(){ pause(); Away.back(function(){ if (AC) wake(); }); });

/* ---------- персонажи из слоёв: хвост, лапа, веки ---------- */
/* Одежда Хадиджи растёт вместе с классом: до 4 класса розовая толстовка, 5–8 бирюзовая, 9–11 куртка с белыми рукавами, после школы мантия */
function look(){ var c = window.HFA && HFA.S ? HFA.S.cls : undefined; return typeof c !== "number" || c < 5 ? "" : c < 9 ? "_a" : c < 12 ? "_b" : "_g"; }
function hpic(n){ return "img/" + n + look() + ".webp"; }
var LAY = {fh:["tail","arm","body","lid"], fr:["tail","arm","body","lid"], fw:["tail","arm","arm2","body"], fx:["body","lid"], hd:["pony","body","lid"]};
var NAME = {fh:"Fox", fr:"Fox", fw:"Fox", fx:"Fox", hd:"Hadija"};
function pup(k, cls){
  return '<span class="pup p-' + k + ' ' + (cls || "") + '" role="img" aria-label="' + NAME[k] + '" style="--d:' + (-rnd(0, 4)).toFixed(2) + 's"><span class="pin-b">' +
    LAY[k].map(function(l){ var o = look(); if (k === "hd" ? l === "lid" && o !== "_g" : l === "lid" || l === "tail" || k + l === "frarm") o = ""; return '<img class="l-' + l + '" src="img/' + k + '_' + (l === "body" && cls === "sit" ? "sit" : l) + o + '.webp" alt="" draggable="false">'; }).join("") + '</span></span>';
}
function act(el, name, ms){ if (!el) return; el.classList.remove("a-hop", "a-shy", "a-spin", "a-nod"); void el.offsetWidth; el.classList.add("a-" + name); setTimeout(function(){ el.classList.remove("a-" + name); }, ms || 900); }
function talk(on){ duck(!!on); document.querySelectorAll(".pup").forEach(function(p){ p.classList.toggle("talk", on); }); }

/* ---------- частицы ---------- */
function burst(x, y, set, n, power){
  if (calm) return;
  var box = document.createElement("div"); box.className = "burst"; box.style.left = x + "px"; box.style.top = y + "px";
  var h = ""; for (var i = 0; i < (n || 12); i++){ var a = rnd(0, 6.28), r = rnd(.45, 1) * (power || 90); h += '<i style="--x:' + (Math.cos(a) * r).toFixed(0) + 'px;--y:' + (Math.sin(a) * r - 20).toFixed(0) + 'px;--r:' + rnd(-240, 240).toFixed(0) + 'deg;--t:' + rnd(.6, 1.05).toFixed(2) + 's">' + set[i % set.length] + '</i>'; }
  box.innerHTML = h; document.body.appendChild(box); setTimeout(function(){ box.remove(); }, 1200);
}
function burstAt(el, set, n, p){ if (!el) return; var r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, set, n, p); }
function confetti(){
  if (calm) return;
  var c = document.createElement("canvas"), W = c.width = innerWidth, Hh = c.height = innerHeight; c.className = "conf"; document.body.appendChild(c);
  var g = c.getContext("2d"), col = ["#ff5f9e","#ffd84a","#7b4fd6","#4fd1ff","#2fbf71","#ff9a3c"], P = [], t0 = performance.now(), last = t0;
  for (var i = 0; i < 130; i++) P.push({x:W / 2 + rnd(-60, 60), y:Hh * .32, vx:rnd(-330, 330), vy:rnd(-620, -120), s:rnd(6, 12), r:rnd(0, 6), w:rnd(-7, 7), c:col[i % 6]});
  (function f(t){
    var dt = Math.min(.04, (t - last) / 1000); last = t; g.clearRect(0, 0, W, Hh);
    P.forEach(function(p){ p.vy += 640 * dt; p.vx *= 1 - .9 * dt; if (p.vy > 230) p.vy = 230; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.w * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(p.r * 1.7)); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); g.restore(); });
    if (t - t0 < 3600 && c.isConnected) requestAnimationFrame(f); else c.remove();
  })(t0);
}
/* значки, которые летают за уроком */
var AMB = {
  abc:["A","B","C","a","b","c"], words:["🍎","🐱","⭐","🍌","🦋","🌸"], grammar:["🧩","!","?","🧩","✏️","."], speak:["💬","🎵","👋","💬","🎵","Hi"], adv:["🌴","⭐","🐚","🗝️","🦜","⚓"],
  mcount:["1","2","3","+","−","="], mtimes:["×","⚙️",":","½","×","⚙️"], mmarket:["🍎","🪙","🍐","🥕","🪙","🍋"], mtime:["🕐","⏳","🕓","🌙","☀️","⏰"], mshapes:["▲","●","■","🚀","◆","⭐"],
  g5:["%","0,5","∠","%","🎈","1,2"], g6:["x","=","⚖️","½","x","🗺️"], g7:["x²","🚀","y","∑","⚡","x"], g8:["sin","△","cos","√","🏛️","△"], oly:["🥇","⭐","🏆","💡","⭐","?"]
};
function sky(theme){
  var a = document.getElementById("amb"); if (!a){ a = document.createElement("div"); a.id = "amb"; a.setAttribute("aria-hidden", "true"); document.body.insertBefore(a, document.body.firstChild); }
  document.body.dataset.th = (NEW[theme] || [])[0] || theme || "";
  if (a.dataset.th === (theme || "")) return; a.dataset.th = theme || "";
  var h = '<b class="cl c1"></b><b class="cl c2"></b><b class="cl c3"></b>';
  ((NEW[theme] || [])[1] || AMB[theme] || []).forEach(function(s, i){ h += '<i style="left:' + [6, 80, 26, 64, 88, 44][i] + '%;font-size:' + [34, 40, 26, 30, 28, 24][i] + 'px;animation-duration:' + [19, 23, 27, 21, 30, 25][i] + 's;animation-delay:-' + [2, 15, 9, 19, 6, 23][i] + 's">' + s + '</i>'; });
  a.innerHTML = h;
}
/* время суток для сцен */
function hour(){ var h = new Date().getHours(); return h < 5 || h >= 21 ? "night" : h < 9 ? "morning" : h < 18 ? "day" : "evening"; }

/* ---------- как двигается картинка слова ---------- */
var MOVE = {
  hop:"🐱🐶🐰🐵🐸🦘🐴🐑🐻🦁🦊🐭🦓🐘🐄🏃💃👶👧👦", swim:"🐟🏊🚢⛵💧🦆", fly:"🐦✈️🚁💨☁️🚀", drive:"🚗🚌🚂🚲🚕👟", spin:"☀️⚽🟡🔴🔵🟢⚫⚪🟤🟣🟠❄️⏰", sway:"🌷🍂☂️🎻👗🧣👒🍇🌈🎤👋🙏🙋", fall:"🌧️🍎🍊🍅🥚🍌", beat:"👁️👂👃👄✋🙂🦷🦵🦶👩👨👵👴👪😊"
};
function move(e){ for (var k in MOVE) if (MOVE[k].indexOf(e) >= 0) return "m-" + k; return "m-beat"; }

/* ---------- острова ---------- */
function E(s, x, y, z, c){ return '<text x="' + x + '" y="' + y + '" font-size="' + z + '" text-anchor="middle"' + (c ? ' class="' + c + '"' : "") + '>' + s + '</text>'; }
function palm(x, y, s){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-3 0C-1 -18 2 -30 8 -44L13 -43C8 -28 5 -16 5 0Z" fill="#a9713c"/><path d="M-1 -10l5 1M1 -20l5 1M4 -30l5 1" stroke="#7d4f25" stroke-width="1.6"/><g class="sw" style="transform-origin:20% 40%"><path d="M10 -44C-6 -58 -22 -52 -28 -38C-16 -44 -4 -44 10 -44Z" fill="#2fa35b"/><path d="M10 -44C22 -62 38 -58 44 -44C32 -48 22 -46 10 -44Z" fill="#37b866"/><path d="M10 -44C0 -66 -14 -68 -22 -62C-10 -60 0 -54 10 -44Z" fill="#46c976"/><path d="M10 -44C18 -68 32 -72 38 -66C26 -62 18 -54 10 -44Z" fill="#2fa35b"/><path d="M10 -44C26 -44 34 -34 34 -22C26 -34 20 -40 10 -44Z" fill="#249150"/><circle cx="8" cy="-41" r="3.4" fill="#8a5426"/><circle cx="14" cy="-41" r="3.4" fill="#9c6130"/></g></g>'; }
function tree(x, y, s, c){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-3" y="-14" width="6" height="15" rx="2" fill="#94602f"/><g class="sw"><circle cx="-9" cy="-20" r="11" fill="' + (c || "#2fa35b") + '"/><circle cx="9" cy="-21" r="12" fill="' + (c || "#2fa35b") + '"/><circle cx="0" cy="-32" r="13" fill="' + (c || "#46c976") + '"/><circle cx="-4" cy="-36" r="5" fill="#fff" opacity=".22"/></g></g>'; }
function fl(x, y, c){ return '<g transform="translate(' + x + ' ' + y + ')"><circle r="2.1" cx="-2.4" fill="' + c + '"/><circle r="2.1" cx="2.4" fill="' + c + '"/><circle r="2.1" cy="-2.4" fill="' + c + '"/><circle r="2.1" cy="2.4" fill="' + c + '"/><circle r="1.7" fill="#ffd84a"/></g>'; }
function cube(x, y, s, c, d, t){ return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0l' + s * .3 + ' ' + -s * .22 + 'h' + s + 'l' + -s * .3 + ' ' + s * .22 + 'z" transform="translate(0 ' + -s + ')" fill="#fff" opacity=".75"/><path d="M' + s + ' 0v' + -s + 'l' + s * .3 + ' ' + -s * .22 + 'v' + s + 'z" fill="' + d + '"/><rect y="' + -s + '" width="' + s + '" height="' + s + '" rx="2.5" fill="' + c + '"/><text x="' + s / 2 + '" y="' + -s * .2 + '" font-size="' + s * .84 + '" text-anchor="middle" font-weight="900" fill="#fff">' + t + '</text></g>'; }
function gear(x, y, r, c, cls){ var t = ""; for (var i = 0; i < 8; i++) t += '<rect x="' + -r * .17 + '" y="' + -r * 1.25 + '" width="' + r * .34 + '" height="' + r * .5 + '" rx="1.5" transform="rotate(' + i * 45 + ')" fill="' + c + '"/>'; return '<g transform="translate(' + x + ' ' + y + ')"><g class="' + cls + '">' + t + '<circle r="' + r + '" fill="' + c + '"/><circle r="' + r * .4 + '" fill="#fff"/></g></g>'; }
var ART = {
  abc:function(){ return palm(-64, 4, .95) + cube(-34, 8, 30, "#ff6b6b", "#d94b4b", "A") + cube(8, 8, 30, "#4a8cff", "#2f68d0", "B") + '<g class="bob">' + cube(-13, -29, 30, "#ffb21e", "#dd8e00", "C") + '</g>' + fl(56, 10, "#ff8fc0") + fl(-52, 14, "#fff") + tree(66, 2, .7); },
  words:function(){ return tree(-60, 3, 1.05) + '<g transform="translate(2 4)"><path d="M0 -4C-14 -16 -34 -16 -46 -10V-52C-34 -58 -14 -56 0 -44Z" fill="#fff"/><path d="M0 -4C14 -16 34 -16 46 -10V-52C34 -58 14 -56 0 -44Z" fill="#f3f6ff"/><path d="M-46 -10C-34 -16 -14 -16 0 -4C14 -16 34 -16 46 -10V-3C32 -9 14 -8 0 3C-14 -8 -32 -9 -46 -3Z" fill="#33b07a"/><path d="M0 -44V-4" stroke="#cbd5ee" stroke-width="2"/><path d="M8 -24c10 -5 20 -6 30 -3M8 -17c10 -5 20 -6 30 -3" stroke="#b9c6e8" stroke-width="2.4" fill="none"/></g>' + E("🐱", -20, -24, 21) + E("🍎", 24, -38, 15) + '<g class="fl1">' + E("🦋", 44, -62, 15) + '</g><g class="fl2">' + E("⭐", -10, -68, 15) + '</g>' + fl(60, 8, "#ffd0e4") + fl(-34, 15, "#fff"); },
  grammar:function(){ function pz(x, y, c, r){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 0h11c-3 -8 11 -8 8 0h11v-11c8 3 8 -11 0 -8v-11h-30v11c8 -3 8 11 0 8z" fill="' + c + '"/><path d="M3 -27h24" stroke="#fff" stroke-width="2.4" opacity=".45" stroke-linecap="round"/></g>'; }
    return '<path d="M-78 6C-50 -34 -22 -34 6 6l-9 2C-24 -22 -48 -22 -68 8Z" fill="#c98a4b"/><path d="M-62 -8v-12M-46 -20v-12M-28 -20v-12M-12 -8v-12" stroke="#a66b31" stroke-width="3"/><path d="M-66 -18C-46 -44 -26 -44 -6 -18" stroke="#a66b31" stroke-width="3" fill="none"/>' + pz(12, 8, "#e8873a", 0) + pz(43, 8, "#7b4fd6", 0) + '<g class="bob">' + pz(28, -26, "#2fbf71", -8) + '</g>' + tree(-66, 4, .55) + fl(2, 14, "#fff"); },
  speak:function(){ return '<path d="M-14 6L-8 -60H12L18 6Z" fill="#fff"/><path d="M-12.6 -10L-11 -26H15L16.6 -10ZM-9.6 -42L-8 -58H12L13.6 -42Z" fill="#ff5f7e"/><rect x="-12" y="-66" width="28" height="7" rx="3" fill="#4b3a86"/><rect x="-7" y="-80" width="18" height="15" fill="#ffe98a"/><path d="M-10 -79L2 -92L14 -79Z" fill="#ff5f7e"/><path class="beam" d="M4 -73L92 -96V-52Z" fill="#fff3a8" opacity=".55"/><g class="pls"><path d="M-74 -56h40a8 8 0 0 1 8 8v14a8 8 0 0 1 -8 8h-10l-9 9v-9h-21a8 8 0 0 1 -8 -8v-14a8 8 0 0 1 8 -8z" fill="#c05ad6"/><text x="-54" y="-34" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">Hello!</text></g><g class="pls p2"><path d="M32 -36h26a7 7 0 0 1 7 7v10a7 7 0 0 1 -7 7h-12l-8 8v-8h-6a7 7 0 0 1 -7 -7v-10a7 7 0 0 1 7 -7z" fill="#fff"/><text x="45" y="-18" font-size="13" font-weight="900" fill="#c05ad6" text-anchor="middle">Hi!</text></g>' + palm(-50, 8, .6) + fl(62, 10, "#ffd0e4"); },
  adv:function(){ return '<path d="M-46 6L-6 -76L8 -76L52 6Z" fill="#8a7bb5"/><path d="M-6 -76L-18 -52L-8 -58L0 -46L9 -58L20 -53L8 -76Z" fill="#fff"/><path d="M8 -76L52 6H18Z" fill="#6f5f9e" opacity=".55"/><g class="smk"><circle cx="1" cy="-86" r="6" fill="#fff" opacity=".8"/><circle cx="8" cy="-95" r="4.5" fill="#fff" opacity=".6"/></g>' + palm(-62, 8, .85) + '<g transform="translate(30 10)"><rect x="-16" y="-14" width="34" height="16" rx="2" fill="#a8672a"/><g class="lid"><path d="M-16 -14C-16 -27 18 -27 18 -14Z" fill="#c27f37"/></g><rect x="-16" y="-16" width="34" height="4" fill="#ffd84a"/><rect x="-3" y="-17" width="8" height="9" rx="2" fill="#ffe98a"/></g><g class="tw">' + E("✨", 34, -20, 15) + '</g><path d="M-34 13l9 7m0 -7l-9 7" stroke="#e2343f" stroke-width="4" stroke-linecap="round"/>'; },
  mcount:function(){ function tw(x, w, h, c){ return '<rect x="' + (x - w / 2) + '" y="' + -h + '" width="' + w + '" height="' + (h + 6) + '" fill="' + c + '"/><path d="M' + (x - w / 2 - 3) + ' ' + -h + 'v-8h5v4h' + (w / 2 - 5) + 'v-4h6v4h' + (w / 2 - 5) + 'v-4h5v8z" fill="' + c + '"/>'; }
    function fg(x, y, c, t, d){ return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0V-26" stroke="#5a4a7a" stroke-width="2.2"/><g class="flag" style="animation-delay:' + d + 's"><path d="M0 -26h22l-5 8l5 8h-22z" fill="' + c + '"/><text x="8" y="-13" font-size="12" font-weight="900" fill="#fff" text-anchor="middle">' + t + '</text></g></g>'; }
    return tw(-34, 24, 34, "#c9d6f7") + tw(36, 24, 34, "#b6c6f0") + tw(1, 48, 44, "#dfe8ff") + '<path d="M-8 6v-16a9 9 0 0 1 18 0v16z" fill="#6a4a2c"/><rect x="-16" y="-32" width="9" height="12" rx="4.5" fill="#4a8cff"/><rect x="10" y="-32" width="9" height="12" rx="4.5" fill="#4a8cff"/>' + fg(-34, -42, "#ff5f7e", "1", 0) + fg(1, -52, "#ffb21e", "2", -.6) + fg(36, -42, "#2fbf71", "3", -1.1) + tree(-68, 6, .7) + tree(68, 6, .6) + fl(-18, 15, "#ffd0e4"); },
  mtimes:function(){ return '<rect x="-44" y="-34" width="74" height="40" fill="#f0a35c"/><path d="M-44 -34l18 -14v14l18 -14v14l18 -14v14l20 -14v14z" fill="#d97b2c"/><rect x="34" y="-66" width="15" height="72" fill="#b9603a"/><rect x="32" y="-70" width="19" height="7" rx="2" fill="#8f4526"/><g class="smk"><circle cx="42" cy="-80" r="7" fill="#fff" opacity=".85"/><circle cx="52" cy="-90" r="5.5" fill="#fff" opacity=".65"/></g><rect x="-36" y="-24" width="14" height="13" rx="2" fill="#ffe98a"/><rect x="-15" y="-24" width="14" height="13" rx="2" fill="#ffe98a"/><rect x="8" y="-18" width="14" height="24" rx="2" fill="#7a3f1f"/>' + gear(-54, -4, 14, "#7b8bb0", "rot") + gear(-34, 8, 8, "#a9b7d6", "rot r2") + '<text x="-8" y="-54" font-size="30" font-weight="900" fill="#fff" text-anchor="middle" class="bob" stroke="#e8873a" stroke-width="2">×</text>' + tree(68, 6, .65); },
  mmarket:function(){ var aw = ""; for (var i = 0; i < 6; i++) aw += '<path d="M' + (-42 + i * 14) + ' -52h14v16a7 7 0 0 1 -14 0z" fill="' + (i % 2 ? "#fff" : "#2fae72") + '"/>'; return '<rect x="-38" y="-46" width="4" height="52" fill="#a66b31"/><rect x="34" y="-46" width="4" height="52" fill="#a66b31"/><rect x="-42" y="-12" width="84" height="18" rx="2" fill="#c98a4b"/><rect x="-42" y="-14" width="84" height="5" fill="#e3ab6c"/>' + E("🍎", -28, -15, 16) + E("🍊", -10, -15, 16) + E("🍉", 9, -15, 17) + E("🍐", 28, -15, 16) + aw + '<rect x="-44" y="-56" width="88" height="7" rx="3" fill="#1f8f5a"/><g class="fl2">' + E("🪙", 0, -62, 17) + '</g>' + palm(-66, 8, .8) + E("🐄", 66, 12, 20) + fl(-20, 16, "#fff"); },
  mtime:function(){ return '<path d="M-20 6L-16 -62H20L24 6Z" fill="#d9b8f2"/><path d="M4 -62H20L24 6H8Z" fill="#c59be6"/><path d="M-22 -60L2 -94L26 -60Z" fill="#8a3fb0"/><circle cx="2" cy="-94" r="3.4" fill="#ffd84a"/><circle cx="2" cy="-40" r="17" fill="#fff" stroke="#8a3fb0" stroke-width="3.4"/><path d="M2 -54v3M2 -29v3M-12 -40h3M13 -40h3" stroke="#8a3fb0" stroke-width="2"/><g transform="translate(2 -40)"><g class="hnd h1"><path d="M0 2V-9" stroke="#24305e" stroke-width="3" stroke-linecap="round"/></g><g class="hnd h2"><path d="M0 2V-13" stroke="#e2343f" stroke-width="2" stroke-linecap="round"/></g></g><path d="M-6 6v-12a8 8 0 0 1 16 0v12z" fill="#6b2f8c"/>' + tree(-52, 5, 1) + tree(56, 6, .75) + '<g class="fl1">' + E("⏳", -48, -56, 17) + '</g>' + fl(38, 14, "#ffd84a"); },
  mshapes:function(){ return '<path d="M-68 6L-38 -46L-8 6Z" fill="#ffb21e"/><path d="M-38 -46L-8 6L-26 6Z" fill="#e08a00"/><path d="M-48 -29h20M-57 -12h38" stroke="#fff" stroke-width="1.6" opacity=".6"/><circle cx="8" cy="-8" r="15" fill="#ff6fa5"/><circle cx="3" cy="-14" r="5" fill="#fff" opacity=".5"/>' + cube(26, 8, 22, "#2f9fe0", "#1b78b4", "") + '<g class="rkt"><path d="M18 -52C18 -72 28 -88 34 -92C40 -88 50 -72 50 -52Z" fill="#fff"/><path d="M27 -83C30 -88 32 -91 34 -92C36 -91 38 -88 41 -83Z" fill="#e2343f"/><circle cx="34" cy="-68" r="5" fill="#4fb8ff" stroke="#24305e" stroke-width="1.6"/><path d="M18 -62L9 -46L19 -50ZM50 -62L59 -46L49 -50Z" fill="#e2343f"/><path class="flm" d="M26 -51L34 -32L42 -51Z" fill="#ff9a3c"/></g>' + fl(-56, 14, "#fff"); }
};
ART.g5 = function(){ function bl(x, y, r, c, s, d){ return '<g class="bob" style="animation-delay:-' + d + 's"><path d="M' + x + ' ' + (y + r) + 'q-4 14 0 ' + (6 - y - r) + '" stroke="#8aa0c0" stroke-width="1.6" fill="none"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/><ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .4) + '" rx="' + r * .2 + '" ry="' + r * .3 + '" fill="#fff" opacity=".6"/><text x="' + x + '" y="' + (y + r * .32) + '" font-size="' + r * .85 + '" font-weight="900" text-anchor="middle" fill="#fff">' + s + '</text></g>'; }
  return tree(-66, 4, .9) + bl(-32, -44, 19, "#ff6b6b", "50%", 0) + bl(6, -66, 23, "#2f9fe0", "100%", 1) + bl(43, -42, 18, "#ffb21e", "0,5", 2) + tree(68, 6, .75, "#46b96c") + fl(-14, 14, "#fff") + fl(26, 12, "#ff8fc0"); };
ART.g6 = function(){ return tree(-68, 4, .9) + '<path d="M-14 6h32l-6 -8h-20z" fill="#8a5426"/><rect x="-1" y="-64" width="6" height="64" fill="#a9713c"/><circle cx="2" cy="-68" r="6" fill="#ffd84a"/><g class="sw"><rect x="-46" y="-62" width="96" height="5" rx="2.5" fill="#c98a4b"/><path d="M-42 -58l-13 28h26zM46 -58l-13 28h26z" fill="none" stroke="#8a5426" stroke-width="1.6"/><path d="M-60 -30h36a18 12 0 0 1 -36 0zM28 -30h36a18 12 0 0 1 -36 0z" fill="#33b07a"/><rect x="-51" y="-47" width="18" height="17" rx="3" fill="#ff6b6b"/><text x="-42" y="-34" font-size="13" font-weight="900" text-anchor="middle" fill="#fff">x</text><rect x="37" y="-47" width="18" height="17" rx="3" fill="#4a8cff"/><text x="46" y="-34" font-size="13" font-weight="900" text-anchor="middle" fill="#fff">7</text></g>' + fl(-34, 14, "#ff8fc0") + fl(60, 12, "#fff"); };
ART.g7 = function(){ return '<path d="M-60 6V-30H-28V6Z" fill="#dfe8ff"/><path d="M-64 -30a20 18 0 0 1 40 0z" fill="#e8873a"/><path d="M-44 -40l16 -14" stroke="#5a4a7a" stroke-width="6" stroke-linecap="round"/><rect x="-50" y="-14" width="11" height="20" rx="5" fill="#6a4a2c"/><g class="bob"><path d="M10 -20c0 -34 8 -54 20 -66c12 12 20 32 20 66z" fill="#fff"/><path d="M18 -66c3 -8 7 -15 12 -20c5 5 9 12 12 20z" fill="#ff5f7e"/><path d="M10 -36l-11 20h11zM50 -36l11 20h-11z" fill="#ff5f7e"/><circle cx="30" cy="-48" r="7.5" fill="#4a8cff" stroke="#c9d6f7" stroke-width="3"/><path d="M20 -20h20l-10 20z" fill="#ffb21e"/></g><rect x="4" y="2" width="52" height="6" rx="3" fill="#8a7bb5"/>' + tree(72, 6, .7) + fl(-14, 14, "#fff"); };
ART.g8 = function(){ var c = ""; for (var i = 0; i < 4; i++) c += '<rect x="' + (-38 + i * 21) + '" y="-40" width="10" height="42" fill="#f3ecff"/><rect x="' + (-32 + i * 21) + '" y="-40" width="4" height="42" fill="#d9c9f5"/>';
  return palm(-70, 6, .8) + '<rect x="-46" y="1" width="88" height="7" rx="2" fill="#c9b6ea"/>' + c + '<rect x="-46" y="-47" width="88" height="7" fill="#e6dafb"/><path d="M-50 -47L-2 -82L46 -47Z" fill="#c05ad6"/><path d="M-26 -52H20V-70Z" fill="#fff" opacity=".9"/><g class="bob"><path d="M54 4H88L88 -26Z" fill="#ffb21e" stroke="#dd8e00" stroke-width="2" stroke-linejoin="round"/><path d="M81 4v-7h7" fill="none" stroke="#fff" stroke-width="1.6"/></g>' + fl(-56, 16, "#ff8fc0") + fl(50, 16, "#fff"); };
ART.oly = function(){ return tree(-70, 4, .85) + '<rect x="-46" y="-16" width="30" height="24" fill="#c9d6f7"/><rect x="-16" y="-30" width="32" height="38" fill="#e4ecff"/><rect x="16" y="-10" width="30" height="18" fill="#b6c6f0"/><text x="-31" y="2" font-size="14" font-weight="900" text-anchor="middle" fill="#5a6ea8">2</text><text x="0" y="-8" font-size="17" font-weight="900" text-anchor="middle" fill="#dd8e00">1</text><text x="31" y="4" font-size="12" font-weight="900" text-anchor="middle" fill="#5a6ea8">3</text><g class="bob"><path d="M-15 -74h-10c0 14 6 20 14 21M15 -74h10c0 14 -6 20 -14 21" fill="none" stroke="#dd8e00" stroke-width="4"/><path d="M-16 -80H16C16 -58 10 -50 3 -48V-40H10V-34H-10V-40H-3V-48C-10 -50 -16 -58 -16 -80Z" fill="#ffc83a"/><path d="M0 -75l3 6l7 1l-5 5l1 7l-6 -3l-6 3l1 -7l-5 -5l7 -1z" fill="#fff"/></g><path d="M66 6V-52" stroke="#5a4a7a" stroke-width="2.6"/><path class="flag" d="M66 -52h24l-6 8l6 8h-24z" fill="#33b07a"/>' + fl(56, 14, "#ff8fc0"); };
/* новые острова: [цвет неба, значки в воздухе, постройка, цвета, большие картинки [знак, x, y, размер]] */
var NEW = {
  ole4:["speak",["🐝","B","do","make","✓","ee"],"light",["#fff","#8a6bd8"],[["🐝",-50,4,30],["📒",50,10,26]]],
  olr4:["adv",["📖","🌱","А","Я","❓","✒️"],"shop",["#ecd9ff","#8a6bd8"],[["📚",-18,-10,24],["🌱",52,10,28]]],
  olu4:["speak",["🧩",",","!","?","A","🧱"],"blocks",["#d9b8f2","#8a6bd8"],[["🧩",-4,14,26],["✒️",58,10,26]]],
  ola5:["adv",["1","3","5","7","∑","%"],"slide",["#8a6bd8","#ffb21e"],[["🪜",-52,4,30],["🍄",58,8,26]]],
  olg5:["grammar",["⭕","△","π","∠","R","⌒"],"works",["#ffe1c9","#e8873a"],[["⭕",-54,6,28],["🗺️",48,8,28]]],
  oinv:["words",["♟️","☯️","0","1","∩","∪"],"gate",["#ecd9ff","#8a6bd8"],[["☯️",0,2,28],["♟️",58,10,26]]],
  oyng:["speak",["🐣","?","1","2","3","🎈"],"tent",["#ffe1ee","#ff8fb1"],[["🐣",-54,8,30],["🎈",52,-4,30]]],
  mneibr:["words",["19","20","21","+1","−1","🪜"],"house",["#e4ecff","#4a8cff"],[["🪜",46,4,30],["🏡",-60,6,28]]],
  mstory:["grammar",["📖","+","?","−","💭","="],"shop",["#ffe9c4","#e8873a"],[["📚",-18,-10,24],["🦉",52,4,28]]],
  mqueue:["speak",["🍪","🤝","1","2","3","💗"],"stall",["#fff","#e0559a"],[["🍪",-16,-14,22],["🐿️",54,8,28]]],
  mdates:["adv",["📅","⏰","7","12","60","🌙"],"tower",["#dfe8ff","#2f9fe0"],[["📅",-54,6,28],["⏰",50,6,26]]],
  mruler:["words",["cm","m","📏","▭","S","P"],"works",["#e6fbf0","#33b07a"],[["📏",-54,6,28],["🐌",52,14,24]]],
  mliter:["grammar",["kg","g","L","⚖️","💧","1000"],"shop",["#dfe8ff","#5a78d6"],[["⚖️",-18,-10,24],["🪣",52,10,28]]],
  mbrack:["adv",["(","×","+",")",":","✅"],"gate",["#ecd9ff","#8a6bd8"],[["🎓",0,2,28],["🧐",58,10,26]]],
  mbuild:["words",["🧱","🪚","5 − 1","🔨","📐","+1"],"blocks",["#ffd9bd","#c0693a"],[["🚧",-54,12,28],["🪚",52,10,26]]],
  mmagic:["speak",["🔮","7","★","3","?","9"],"tent",["#ecd9ff","#7b4fd6"],[["🔮",-54,8,28],["🎩",54,8,28]]],
  mchamp:["grammar",["🏆","🥇","1","🐇","🐓","★"],"tribune",["#fff0c8","#ffb21e"],[["🏆",-4,10,28],["🐇",60,10,26]]],
  alg5:["words",["🔢","%","0,5","➗","🔟","+"],"stall",["#fff","#2f9fe0"],[["🍎",-16,-14,22],["💯",52,8,30]]],
  alg6:["grammar",["x","⚖️","−","+","3/4","="],"house",["#e6fbf0","#33b07a"],[["⚖️",-58,6,30],["🍕",46,10,26]]],
  alg7:["adv",["x²","🚀","y","a·b","( )","="],"tower",["#ffe9c4","#e8873a"],[["🚀",-54,4,34],["📈",50,6,28]]],
  alg8:["speak",["√","x²","🎯","<","0","±"],"gate",["#e6c9f2","#c05ad6"],[["🎯",-4,4,28],["🎲",60,10,24]]],
  alg9:["grammar",["🏀","π","aₙ","sin","⛲","∑"],"tribune",["#ffe1ee","#e0559a"],[["🏀",-6,14,28],["🌈",56,-6,30]]],
  alg10:["words",["log","🪵","2ˣ","√","cos","🌿"],"mount",["#7d8fc0","#5c6ca0"],[["🪵",-56,10,28],["🌲",48,8,36]]],
  alg11:["adv",["∫","f′","⛰️","dx","🎯","∞"],"mount",["#6fb3ae","#4b8f8a"],[["⛰️",-54,2,30],["🧗",14,-20,26]]],
  geo5:["words",["📏","📐","cm²","🟦","✂️","⬛"],"shop",["#e4ecff","#2f9fe0"],[["📏",-20,-10,24],["📐",14,-10,24],["📦",50,10,26]]],
  geo6:["grammar",["🧭","⭕","x","y","🎡","π"],"light",["#fff","#33b07a"],[["🎡",-52,2,36],["🧭",50,10,26]]],
  geo7:["adv",["🔺","60°","∥","🔻","△","45°"],"tent",["#ffe1c9","#e8873a"],[["🔺",-54,8,28],["⛺",54,10,28]]],
  geo8:["speak",["a²","b²","c²","▱","◇","⭕"],"gate",["#ecd9ff","#c05ad6"],[["🏛️",0,2,32],["💎",58,10,24]]],
  geo9:["grammar",["🎯","sin","R","➡️","π","🍰"],"works",["#ffd1e3","#e0559a"],[["🎯",-54,6,30],["⚙️",46,8,28]]],
  geo10:["words",["🧊","90°","📌","⟂","💎","📖"],"blocks",["#a9b6e8","#6a7bc0"],[["🧊",-4,14,26],["💎",60,10,26]]],
  geo11:["adv",["🌍","V","🔺","S","🧱","πr²"],"tower",["#cfeeea","#1f8f8a"],[["🌍",-54,6,32],["🧱",50,8,28]]],
  ch1:["speak",["♞","♜","♝","♛","♟️","a1"],"tower",["#ecd9ff","#7b4fd6"],[["♞",-54,4,34],["♟️",52,8,28]]],
  ch2:["words",["⚖️","🏰","+","♚","=","👑"],"gate",["#dfe8ff","#2f9fe0"],[["🏰",0,2,30],["⚖️",60,8,26]]],
  ch3:["adv",["🎯","♚","🍴","♛","🛡️","!"],"light",["#fff","#e0559a"],[["🎯",-52,4,30],["♛",50,6,34]]],
  ch4:["grammar",["🏆","🐣","🐰","🦉","🐉","♟️"],"tribune",["#ffe1c9","#e8873a"],[["🏆",-4,-8,28],["♟️",60,8,28]]],
  me1:["words",["🧮","5","1","✋","10","0"],"stall",["#fff","#e8873a"],[["🧮",-4,-12,28],["🐿️",60,10,26]]],
  me2:["grammar",["🤝","5","10","🖐️","+","−"],"house",["#e6fbf0","#33b07a"],[["🤝",46,8,30],["🖐️",-60,8,26]]],
  me3:["speak",["⚡","7","3","⏱️","12","⚡"],"light",["#fff","#2f9fe0"],[["⚡",-50,4,30],["⏱️",50,10,26]]],
  me4:["adv",["🚀","×","11","35²","99","25"],"slide",["#c05ad6","#ffb21e"],[["🚀",-52,4,32],["🏁",58,4,28]]],
  olg1:["words",["📐","⭐","🧵","72°","∠","✂️"],"tower",["#dfe8ff","#2f9fe0"],[["📐",-54,8,28],["⭐",50,4,26]]],
  olg2:["grammar",["🧩","⬛","🕒","S","◇","✂️"],"shop",["#e6fbf0","#33b07a"],[["🧩",-18,-10,24],["🕒",50,8,28]]],
  olg3:["speak",["🧊","🎲","n³","📦","🖌️","1"],"blocks",["#d9b8f2","#a46ad0"],[["🧊",-4,14,26],["🎲",60,10,26]]],
  ola1:["words",["➗","=","∑","x","y","1+3"],"shop",["#e4ecff","#2f9fe0"],[["➗",-16,-10,24],["🧷",50,8,26]]],
  ola2:["grammar",["🔢","9","mod","🔑","7","?"],"gate",["#c7e8d6","#33b07a"],[["🔑",0,2,28],["🔢",58,10,26]]],
  ola3:["adv",["🏔️","max","min","🧬","f(x)","≥"],"mount",["#8b9cc0","#6a7aa0"],[["🏔️",-54,2,30],["🧬",48,8,26]]],
  ocnt:["grammar",["🎲","♟️","n!","🕹️","🤝","3"],"tent",["#dff5e8","#33b07a"],[["♟️",-54,6,28],["🎲",54,8,28]]],
  owor:["words",["🚂","⏰","🐝","🚿","🚶","?"],"station",["#ffe9c4","#e8873a"],[["🚂",12,14,34],["⏰",-64,6,24]]],
  ole1:["words",["A","🗣️","Hi","🐱","🌙","🍰"],"stall",["#fff","#4a8cff"],[["🍰",-16,-14,22],["🗣️",54,8,28]]],
  ole2:["grammar",["if","🧠","-ing","the","ed","👯"],"house",["#e6fbf0","#33b07a"],[["🧠",46,8,28],["📘",-60,8,26]]],
  olr1:["words",["А","💬","Ё","🎵","Ы","Я"],"shop",["#e4ecff","#4a8cff"],[["🎵",-18,-10,22],["💬",48,4,28]]],
  olr2:["grammar",["НН","✏️",",","—","НЕ","?"],"house",["#e6fbf0","#33b07a"],[["✏️",46,8,28],["📗",-60,8,26]]],
  olu1:["words",["O‘","💬","🌿","Sh","G‘","🍇"],"stall",["#fff","#1fa3a3"],[["🌿",-16,-14,22],["💬",52,4,28]]],
  olu2:["grammar",["-ni","✏️","x","h","’","-da"],"house",["#e6fbf0","#33b07a"],[["✏️",46,8,28],["📙",-60,8,26]]],
  toon:["words",["🎬","🐌","🚌","❓","⭐","🍯"],"tower",["#ffe3b0","#f08a24"],[["🎬",-54,8,30],["🚌",52,8,28]]],
  "ea-world":["adv",["🌍","🌊","🐼","🗺️","🦘","🌎"],"light",["#fff","#3b8fe0"],[["🌍",-54,6,32],["🐳",66,26,28]]],
  "ea-casia":["words",["🕌","🐪","🍇","⭐","🏔️","🌷"],"gate",["#ffe3b0","#1fa3a3"],[["🐪",-50,8,32],["🕌",58,6,30]]],
  "ea-euro":["speak",["🏰","🗼","🌷","🧀","⏰","🚲"],"tower",["#ecd9ff","#7b4fd6"],[["🗼",-56,6,34],["🏰",54,6,30]]],
  "ea-asia":["words",["🏯","🐼","🎋","🏮","🍜","🐉"],"house",["#ffe1ee","#e0559a"],[["🏯",-56,6,32],["🐼",52,8,26]]],
  "ea-amer":["adv",["🗽","🍁","🦙","🌵","🦅","🌽"],"mount",["#e0a070","#b06a40"],[["🗽",-56,4,34],["🦙",46,10,28]]],
  "ea-afri":["words",["🦁","🐘","🦒","🌴","🐨","☀️"],"tent",["#ffe9c4","#d99a00"],[["🦁",-52,6,30],["🐘",54,8,30]]],
  "ea-recs":["speak",["🏔️","🌋","💧","🐙","🏜️","🌊"],"mount",["#8fb7e8","#5a86c8"],[["🐫",-50,8,28],["🌋",56,4,28]]],
  "ea-globe":["grammar",["🧭","🌞","🌙","❄️","🗺️","⭐"],"tower",["#dfe8ff","#3b4a9a"],[["🧭",-54,6,28],["🌞",52,-30,28]]],
  "ea-read":["grammar",["🧭","📏","🗺️","🕐","🏝️","⭐"],"light",["#fff","#4a8cff"],[["🗺️",-54,6,30],["🧭",54,8,28]]],
  "ea-clim":["adv",["🌦️","🌲","❄️","🌡️","🦌","🌵"],"mount",["#8fcfa8","#1f9d6b"],[["🌲",-54,6,34],["🦌",52,10,28]]],
  "ea-land":["words",["💎","🏙️","☕","🥇","👕","⛏️"],"works",["#ffe3c4","#b8642a"],[["💎",-54,8,28],["🏙️",54,6,30]]],
  "ea-flags":["speak",["🚩","🎌","🏳️","⭐","🏁","🚩"],"tribune",["#ffe1dc","#e2475b"],[["🚩",-54,6,30],["🎌",54,4,28]]],
  sc1:["adv",["🚀","⭐","🪐","🌙","☄️","🛰️"],"tower",["#d7dcff","#3b4a9a"],[["🚀",-54,4,34],["🔭",52,8,28]]],
  sc2:["speak",["❤️","🧠","🦴","👂","👁️","🦷"],"house",["#ffe1e6","#e2475b"],[["❤️",-54,6,28],["🧠",52,8,28]]],
  sc3:["words",["🐋","🦇","🐝","🦒","🐙","🐆"],"slide",["#1fa3a3","#ffb21e"],[["🦒",-54,2,34],["🐙",56,8,28]]],
  sc4:["speak",["🌱","🌧️","❄️","🌈","🍃","🌻"],"mount",["#7fbf8f","#4f9a63"],[["🌻",-56,10,30],["🌈",52,-20,30]]],
  sc5:["grammar",["🧪","🧲","🔦","🧊","⚡","🍎"],"works",["#ece4ff","#8a6bd8"],[["🧪",-54,6,28],["🧲",54,8,26]]],
  sc7:["words",["🚦","🚸","🧯","🔒","🚲","☎️"],"light",["#fff","#e2574c"],[["🚦",-54,6,30],["🚲",54,10,26]]],
  sc8:["words",["⚡","💻","⚙️","🔌","🤖","🔋"],"blocks",["#d3dcf5","#4c6fd0"],[["🤖",-54,8,30],["⚙️",54,8,26]]],
  ru1:["words",["А","Б","В","Ж","Ш","Я"],"blocks",["#ffd9d3","#e5625a"],[["🪆",-54,8,28],["🌼",56,10,24]]],
  ru2:["words",["Ё","ЖИ","ШИ","ЧА","ЩУ","Ь"],"tower",["#ffd9d3","#e5625a"],[["✏️",-54,6,28],["🌲",56,8,30]]],
  ru3:["words",["Э","Ю","Ы","Ъ","Й","Ц"],"light",["#fff","#e5625a"],[["📚",-54,8,28],["🌳",56,8,30]]],
  ru4:["words",[",","!","?","—",":","«»"],"tower",["#ffc9c2","#c9473f"],[["🖋️",-54,6,28],["🍁",56,10,26]]],
  oz1:["words",["A","B","D","Oʻ","Gʻ","Sh"],"blocks",["#cdeeee","#1fa3a3"],[["🕌",-54,8,30],["🌷",56,10,24]]],
  oz2:["words",["Ch","Ng","Q","H","X","Z"],"tower",["#cdeeee","#1fa3a3"],[["🍇",-54,8,26],["🌳",56,8,30]]],
  oz3:["words",["-lar","-ni","-ga","-da","-dan","-im"],"light",["#fff","#1fa3a3"],[["📘",-54,8,28],["🍉",56,10,26]]],
  oz4:["words",[",","!","?","—",":","«»"],"tower",["#b6e3e3","#147c7c"],[["🖋️",-54,6,28],["🌻",56,10,26]]],
  sc6:["words",["💡","🛞","🧭","♻️","☀️","📜"],"light",["#fff","#d99a00"],[["💡",-52,4,30],["♻️",52,10,26]]],
  rd1:["words",["📖","🪁","🥧","⛄","🐢","⭐"],"shop",["#e6fbf0","#2fbf71"],[["📚",-18,-10,24],["🪁",52,-10,30]]],
  rd2:["speak",["🚂","🔑","🌻","🤖","🎻","📖"],"station",["#ffe9c4","#e8873a"],[["📖",-56,8,28],["🚂",54,10,30]]],
  rd3:["adv",["🌊","🔔","📷","♟️","💌","📖"],"gate",["#dfe8ff","#4a8cff"],[["📖",0,2,28],["🔔",58,10,26]]],
  gr1:["words",["a","an","am","is","are","🍎"],"blocks",["#cfe0ff","#4a8cff"],[["🍎",-56,12,28],["🌱",58,10,26]]],
  gr2:["grammar",["do","have","can","🚲","?","⏰"],"house",["#e6fbf0","#2fbf71"],[["🎒",-56,8,28],["🚲",50,10,28]]],
  gr3:["speak",["in","on","at","📅","🐘","?"],"tower",["#ffe9c4","#e8873a"],[["📅",-54,6,28],["🐘",54,8,30]]],
  gr4:["adv",["ing","ed","will","🔮","🕰️","🚀"],"tent",["#ecd9ff","#7b4fd6"],[["🕰️",-54,8,28],["🚀",56,4,30]]],
  "h-eg":["adv",["🏜️","👑","🐈","☀️","📜","🐪"],"mount",["#ffd98a","#d99a00"],[["🐈",-52,8,28],["🐪",54,8,30]]],
  "h-gr":["words",["🏛️","🦉","🏃","🎭","🏺","🌿"],"gate",["#fff","#4a8cff"],[["🏛️",-54,6,32],["🏺",54,8,28]]],
  "h-it":["speak",["🏟️","🌋","🔭","🍇","🦅","🏛️"],"tribune",["#ffe1dc","#e2475b"],[["🏟️",-6,12,32],["🌋",60,2,28]]],
  "h-cn":["words",["🐉","📜","🎆","🏺","🐼","🏮"],"stall",["#fff","#d8232f"],[["🐉",-54,6,32],["🏮",52,-22,24]]],
  "h-in":["adv",["🐘","♟️","0","🕌","🌸","🦚"],"tent",["#ffe9c4","#e8873a"],[["🐘",-52,8,32],["🦚",54,8,28]]],
  "h-uz":["grammar",["🕌","🐪","⭐","📐","🔢","🧵"],"gate",["#ffe3b0","#1fa3a3"],[["🕌",-54,6,32],["🐪",54,8,30]]],
  "h-jp":["words",["🗾","🌸","🌊","⚔️","🏯","🚂"],"tower",["#ffe1ee","#e0559a"],[["🏯",-54,6,30],["🌸",52,-10,24]]],
  "h-fr":["speak",["🗼","🎈","🛡️","🥐","🎨","👑"],"house",["#e4ecff","#3b8fe0"],[["🗼",-56,6,34],["🎈",50,-34,28]]],
  "h-gb":["grammar",["🎩","🍎","📮","🎭","🚂","☂️"],"station",["#efe6ff","#7b4fd6"],[["🎩",-54,6,28],["📮",54,8,28]]],
  "h-us":["adv",["🗽","💡","✈️","🌕","🎷","⭐"],"blocks",["#a9d6b8","#2fbf71"],[["🗽",-4,14,34],["✈️",54,-50,26]]],
  "h-ru":["speak",["🚀","🛰️","⚗️","⛵","🏰","❄️"],"works",["#dfe8ff","#3b4a9a"],[["🚀",-54,4,32],["⛵",54,10,28]]],
  lg1:["words",["🐵","🔴","?","🟣","➡️","🧩"],"slide",["#7b4fd6","#ffb21e"],[["🐵",-52,6,30],["🧩",56,8,28]]],
  lg2:["grammar",["🧐","1","2","?","🗂️","3"],"shop",["#efe6ff","#7b4fd6"],[["🗂️",-18,-10,24],["🧐",50,6,28]]],
  lg3:["adv",["🗝️","?","🔐","✔️","✖️","!"],"gate",["#b9a4e8","#7b4fd6"],[["🗝️",-20,-16,26],["🛡️",56,8,28]]],
  lg4:["speak",["🔢","⬜","4","🔡","2","1"],"blocks",["#a9b6e8","#6a7bc0"],[["🕵️",-4,14,28],["🔎",60,8,26]]],
  ola4:["adv",["🏆","⭐","🥇","⏱️","🎉","1"],"tribune",["#ffe1dc","#f0665a"],[["🏆",-6,12,30],["🥇",58,4,28]]],
  olg4:["adv",["🏆","⭐","🥇","⏱️","🎉","1"],"tribune",["#ffe1dc","#f0665a"],[["🏆",-6,12,30],["🥇",58,4,28]]],
  omix:["adv",["🏆","⭐","🥇","⏱️","🎉","1"],"tribune",["#ffe1dc","#f0665a"],[["🏆",-6,12,30],["🥇",58,4,28]]],
  ole3:["adv",["🏆","⭐","🥇","⏱️","🎉","1"],"tribune",["#ffe1dc","#f0665a"],[["🏆",-6,12,30],["🥇",58,4,28]]],
  olr3:["adv",["🏆","⭐","🥇","⏱️","🎉","1"],"tribune",["#ffe1dc","#f0665a"],[["🏆",-6,12,30],["🥇",58,4,28]]],
  olu3:["adv",["🏆","⭐","🥇","⏱️","🎉","1"],"tribune",["#ffe1dc","#f0665a"],[["🏆",-6,12,30],["🥇",58,4,28]]],
  ibase:["adv",["A","🧭","B","📖","C","✏️"],"station",["#e4ecff","#4a8cff"],[["🧭",-58,8,28],["📖",48,12,26]]],
  ilis:["speak",["🎧","🎵","💬","👂","🎵","🔊"],"light",["#fff","#e0559a"],[["🎧",-50,8,36],["📻",52,12,26]]],
  iread:["words",["📚","A","🔎","B","📖","C"],"house",["#e6fbf0","#2fbf71"],[["📚",42,8,34],["🔎",-62,8,24]]],
  iwri:["grammar",["✏️","📈","A","📝","📊","B"],"shop",["#fff1d6","#e8873a"],[["✍️",-14,-10,30],["📊",50,8,28]]],
  ispk:["speak",["💬","🎤","👋","💬","🎤","Hi"],"tent",["#efe6ff","#7b4fd6"],[["🎤",-50,6,34],["💬",50,-30,28]]],
  home:["grammar",["🛏️","🪞","🧺","☕","💡","🚪"],"house",["#fff1d6","#e8604c"],[["🛋️",40,6,34],["🪴",-62,4,26]]],
  wear:["speak",["👗","🧦","🧢","👟","💍","🧥"],"shop",["#f3e2ff","#c05ad6"],[["👗",-22,-10,26],["👕",8,-10,26],["👢",48,8,24]]],
  city:["adv",["🏦","🚦","🏥","🌉","🗺️","⛲"],"blocks",["#8fb7e8","#5a86c8"],[["🚕",-4,14,26],["🚦",62,2,26]]],
  trip:["words",["🎫","🧳","🚂","✈️","🧭","🚌"],"station",["#ffe9c4","#33b07a"],[["🚂",12,14,34],["🧳",-66,8,22],["✈️",-30,-66,28]]],
  nature:["words",["🌳","🍄","⭐","🍁","🌙","🌵"],"mount",["#7d9a8c","#5f7d70"],[["🌳",-58,6,38],["🍄",48,12,24],["🦌",18,10,28]]],
  zoo:["grammar",["🦒","🐆","🐾","🦔","🐾","🦎"],"gate",["#c98a4b","#8a5426"],[["🦒",-44,2,46],["🐘",0,8,32],["🐅",44,8,28]]],
  ocean:["adv",["🐬","🐚","🦀","🐙","🦋","🐧"],"light",["#fff","#ff5f7e"],[["🐧",-56,8,28],["🦀",-24,14,22],["🐳",66,26,30]]],
  food:["grammar",["🍕","🍋","🍓","🌽","🍪","🍒"],"stall",["#fff","#f0665a"],[["🍕",-22,-14,24],["🍓",4,-14,22],["🍋",28,-14,22],["🍉",-66,10,24]]],
  jobs:["adv",["🔨","✂️","🎨","📷","🔬","🪜"],"works",["#ffd27a","#8a6bd8"],[["👷",-54,6,32],["🧑‍🚀",50,8,32]]],
  sport:["words",["⚽","🏀","🎾","♟️","🎸","🪁"],"tribune",["#e4ecff","#2fae72"],[["⚽",-4,14,24],["🏆",52,4,30],["🏀",-62,10,24]]],
  verbs:["grammar",["🏃","✍️","📖","🎨","🧹","🚶"],"slide",["#ff7a59","#4a8cff"],[["🏃",-50,8,32],["🤾",56,8,28]]],
  feel:["speak",["😊","💛","😮","😢","💛","😄"],"tent",["#ffd1e3","#ff6fa5"],[["😀",-54,4,26],["🥳",54,6,28],["🎈",30,-56,28]]],
  nums:["adv",["11","20","50","📅","100","7"],"tower",["#dfe8ff","#2f6fd0"],[["🔢",-54,6,28],["📅",50,6,30]]],
  talk:["grammar",["💬","👋","🛍️","☕","💬","🙂"],"shop",["#ffe9c4","#d98a2b"],[["💬",-38,-58,26],["💬",36,-66,22],["☕",-14,-8,24],["🧑‍🍳",50,8,30]]],
  time:["speak",["⏳","🕰️","⏰","🌙","☀️","⌛"],"tower",["#ecd9ff","#7b4fd6"],[["⏳",-54,6,30],["🕰️",50,6,30]]],
  mgarden:["words",["🌻","🍎","1","2","🐝","3"],"stall",["#fff","#46b96c"],[["🌻",-62,6,34],["🍎",-16,-14,22],["🍐",12,-14,22],["🌻",62,8,30]]],
  mtens:["grammar",["10","100","🧱","1","1000","🧱"],"blocks",["#f0b27a","#c9783a"],[["🔟",-4,14,24],["🧱",60,10,28]]],
  mrace:["grammar",["🏁","🏎️","×2","🏁","+","⚡"],"tribune",["#ffe1dc","#f0665a"],[["🏎️",-8,16,34],["🏁",58,0,32]]],
  mtower:["adv",["1000","+","−","100","🏢","="],"works",["#cfdcff","#5a78d6"],[["🏢",-54,4,34],["💡",44,-2,26]]],
  mhills:["speak",["×","7","8","56","×","9"],"mount",["#9a86c8","#7a66b0"],[["🧗",12,-20,26],["🍬",-54,10,26],["⛺",48,10,28]]],
  mforge:["grammar",["×",":","⚒️","24","✨","12"],"works",["#e8c0a0","#c0693a"],[["⚒️",-54,6,30],["🔥",46,8,28]]],
  mbakery:["grammar",["1/2","🥐","3/4","🥧","1/3","🍞"],"shop",["#fff1d6","#d98a2b"],[["🥐",-20,-10,24],["🥧",10,-10,24],["🍞",52,8,26]]],
  mkeys:["speak",["🗝️","2","3","🔐","5","9"],"gate",["#b9a4e8","#7b4fd6"],[["🗝️",-26,-18,28],["🔐",18,2,28],["💎",56,10,22]]],
  mroad:["adv",["🚗","60","🛣️","🚌","⏱️","80"],"station",["#dff1ff","#2f9fe0"],[["🚌",10,14,32],["🚗",-60,12,26]]],
  mfamily:["speak",["🎂","8","💛","35","🎈","×3"],"house",["#ffe3ee","#ff6fa5"],[["👨‍👩‍👧",42,8,36],["🎂",-60,8,26]]],
  mworks:["adv",["⚙️","🧰","🔩","⚙️","📦","🔧"],"works",["#d5dfeb","#6b86a8"],[["📦",-54,8,28],["🤖",48,6,30]]],
  mscale:["words",["x","=","⚖️","📦","+","🍐"],"tent",["#d9f5e6","#33b07a"],[["⚖️",-52,6,34],["📦",52,10,28]]],
  mcubes:["grammar",["🧊","🎲","▲","⬡","🎲","■"],"blocks",["#ffd76a","#f0a030"],[["🎲",-6,14,24],["🧊",60,8,28]]],
  mcode:["adv",["XII","?","V","🔍","IX","→"],"light",["#dfe3f7","#4b5aa8"],[["🕵️",-54,6,32],["🔍",-22,14,22],["📜",52,10,26]]],
  mluck:["speak",["🎡","?","👕","🎲","6","🎡"],"tent",["#ffe0f0","#e0559a"],[["🎡",-50,0,44],["🎲",54,10,26]]]
};
function build(k, a, b){
  var r = function(x, y, w, h, c, q){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q || 0) + '" fill="' + c + '"/>'; }, p = function(d, c){ return '<path d="' + d + '" fill="' + c + '"/>'; }, win = "#ffe98a", i, s = "";
  if (k === "house") return r(-32, -40, 56, 46, a, 3) + p("M-42 -38L-4 -76L34 -38Z", b) + r(12, -74, 10, 24, "#a9713c") + r(-12, -20, 16, 26, "#8a5426", 3) + r(-26, -30, 11, 12, win, 2) + r(8, -30, 11, 12, win, 2) + '<g class="smk"><circle cx="17" cy="-84" r="6" fill="#fff" opacity=".8"/></g>';
  if (k === "shop"){ for (i = 0; i < 6; i++) s += p("M" + (-40 + i * 13.4) + " -48h13.4v12a6.7 6.7 0 0 1 -13.4 0z", i % 2 ? "#fff" : b); return r(-38, -46, 78, 52, a, 3) + s + r(-26, -66, 54, 15, b, 5) + r(-32, -27, 44, 20, "#ffffffc0", 3) + r(18, -24, 15, 30, "#8a5426", 3); }
  if (k === "blocks"){ [[-46, 44, 24], [-18, 72, 26], [12, 54, 24], [38, 34, 20]].forEach(function(q, j){ s += r(q[0], -q[1], q[2], q[1] + 8, j % 2 ? a : b, 2); for (var y = -q[1] + 7; y < -8; y += 12) s += r(q[0] + 4, y, 5, 6, win, 1) + r(q[0] + q[2] - 9, y, 5, 6, win, 1); }); return s; }
  if (k === "station") return r(-46, -36, 74, 42, a, 3) + p("M-54 -34h90l-10 -17h-70z", b) + r(-14, -70, 16, 22, a, 2) + p("M-18 -69L-6 -84L6 -69Z", b) + '<circle cx="-6" cy="-59" r="5.5" fill="#fff" stroke="' + b + '" stroke-width="2"/>' + r(-38, -26, 12, 14, win, 2) + r(-18, -26, 12, 14, win, 2);
  if (k === "mount") return p("M-34 6L6 -78L50 6Z", a) + p("M6 -78L50 6H16Z", b) + p("M6 -78L-7 -50L1 -55L7 -46L14 -55L21 -50Z", "#fff") + p("M-70 8L-40 -36L-8 8Z", b);
  if (k === "gate") return r(-58, -52, 9, 58, a, 2) + r(50, -52, 9, 58, a, 2) + p("M-64 -50C-30 -84 30 -84 64 -50L60 -40C30 -66 -30 -66 -60 -40Z", b) + '<circle cx="0" cy="-70" r="9" fill="#ffd84a"/>' + r(-49, -10, 99, 4, a) + r(-49, 2, 99, 4, a);
  if (k === "light") return p("M-2 6L4 -66H26L32 6Z", a) + p("M1.4 -34L3 -50H27.4L29 -34ZM-1 -2L.6 -18H30L31.4 -2Z", b) + r(2, -76, 26, 11, "#4b3a86", 3) + r(7, -90, 16, 15, win, 3) + p("M2 -89L15 -103L28 -89Z", b) + '<path class="ray" d="M20 -83L74 -98V-66Z" fill="#fff6b0" opacity=".55"/>';
  if (k === "stall"){ for (i = 0; i < 6; i++) s += p("M" + (-42 + i * 14) + " -56h14v15a7 7 0 0 1 -14 0z", i % 2 ? a : b); return r(-38, -50, 4, 56, "#a66b31") + r(36, -50, 4, 56, "#a66b31") + s + r(-42, -12, 86, 18, "#c98a4b", 3) + r(-42, -12, 86, 5, "#e0a566", 2); }
  if (k === "works") return r(-38, -38, 60, 44, a, 2) + p("M-38 -38l15 -13v13l15 -13v13l15 -13v13l15 -13v13z", b) + r(24, -66, 13, 72, b) + '<g class="smk"><circle cx="30" cy="-76" r="7" fill="#fff" opacity=".8"/><circle cx="38" cy="-90" r="5" fill="#fff" opacity=".6"/></g>' + r(-30, -24, 13, 11, win, 2) + r(-11, -24, 13, 11, win, 2) + r(6, -22, 11, 28, "#6a4a2c", 2);
  if (k === "tribune") return p("M-52 0V-34L48 -34V0Z", a) + r(-52, -34, 100, 7, b) + r(-52, -20, 100, 5, b) + r(-52, -7, 100, 5, b) + p("M-56 -40C-20 -66 20 -66 52 -40L48 -36H-52Z", b) + '<path d="M-40 -48V-78M36 -48V-78" stroke="#5a4a7a" stroke-width="2.4"/><g class="flag"><path d="M-40 -78h18l-5 6l5 6h-18z" fill="#ffb21e"/><path d="M36 -78h18l-5 6l5 6h-18z" fill="#4a8cff"/></g>';
  if (k === "slide") return r(-26, -52, 5, 58, "#8a5426") + r(-4, -52, 5, 58, "#8a5426") + r(-28, -54, 30, 6, b, 2) + p("M-30 -56L-13 -76L4 -56Z", a) + '<path d="M2 -50C22 -46 18 -6 46 2" stroke="' + a + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-24 -40h20M-24 -28h20M-24 -16h20M-24 -4h20" stroke="' + b + '" stroke-width="3"/>';
  if (k === "tent"){ for (i = 0; i < 6; i++) s += p("M0 -76L" + (-44 + i * 14.7) + " -36h14.7z", i % 2 ? "#fff" : b); return r(-38, -36, 76, 42, a) + r(-20, -36, 8, 42, "#fff") + r(12, -36, 8, 42, "#fff") + s + p("M-9 6v-20a9 9 0 0 1 18 0v20z", "#6a3a6a") + '<path d="M0 -76v-16" stroke="#5a4a7a" stroke-width="2"/><path class="flag" d="M0 -92h17l-4 5l4 5H0z" fill="#ffd84a"/>'; }
  /* tower с часами */
  return p("M-18 6L-15 -56H17L20 6Z", a) + p("M-20 -54L1 -90L22 -54Z", b) + '<circle cx="1" cy="-37" r="13" fill="#fff" stroke="' + b + '" stroke-width="3"/><g transform="translate(1 -37)"><path class="hnd" d="M0 0V-7" stroke="#3b2f63" stroke-width="2.6" stroke-linecap="round"/><path class="hnd h2" d="M0 0V-10" stroke="' + b + '" stroke-width="2" stroke-linecap="round"/></g>' + p("M-6 6v-11a7 7 0 0 1 14 0v11z", "#6a4a2c");
}
["6","7","8"].forEach(function(n){ [["lan","ibase"],["lis","ilis"],["rea","iread"],["wri","iwri"],["spk","ispk"]].forEach(function(p){ NEW["i" + n + p[0]] = NEW[p[1]]; }); });
Object.keys(NEW).forEach(function(id, n){ var d = NEW[id]; ART[id] = function(){
  return (n % 3 === 0 ? tree(-74, 0, .7) : n % 3 === 1 ? palm(-78, 4, .62) : "") + build(d[2], d[3][0], d[3][1]) + d[4].map(function(e, i){ return E(e[0], e[1], e[2], e[3], e[2] < -40 ? "bob" : ""); }).join("") + (n % 2 ? tree(76, 2, .6, "#46b96c") : fl(74, 10, "#ff8fc0")) + fl(-34, 18, "#fff") + fl(30, 20, "#ffd0e4"); }; });
function land(theme){
  return '<ellipse cx="0" cy="27" rx="116" ry="38" fill="url(#fxW)"/><ellipse class="foam" cx="0" cy="24" rx="99" ry="29" fill="#fff" opacity=".5"/><ellipse cx="0" cy="24" rx="92" ry="25" fill="#d9ab63"/><ellipse cx="0" cy="19" rx="91" ry="24" fill="url(#fxS)"/>' +
    '<path d="M-82 11C-82 -5 -44 -11 0 -11C46 -11 82 -4 82 11C82 24 44 33 0 33C-46 33 -82 25 -82 11Z" fill="#3f9a45"/><path d="M-82 8C-82 -8 -44 -14 0 -14C46 -14 82 -7 82 8C82 20 44 29 0 29C-46 29 -82 21 -82 8Z" fill="url(#fxG)"/><path d="M-66 4C-52 -7 -22 -10 4 -9C-20 -5 -46 -1 -66 4Z" fill="#d6ffb0" opacity=".5"/><ellipse cx="6" cy="9" rx="66" ry="13" fill="url(#fxD)"/>' + (ART[theme] || ART.abc)();
}
function isle(theme, box){ return '<svg class="isle" viewBox="' + (box || "-105 -104 210 162") + '" aria-hidden="true">' + land(theme) + '</svg>'; }
function boat(){
  return '<span class="boat"><svg viewBox="0 0 100 86" aria-hidden="true"><path d="M50 8V56" stroke="#8a5426" stroke-width="3.4"/><path class="flag" d="M50 8h24l-6 7l6 7H50z" fill="#ff5f9e"/><image href="img/face_hadija.webp" x="12" y="24" width="38" height="38"/><image href="img/face_fox.webp" x="50" y="26" width="37" height="37"/><path d="M4 54H96C93 72 82 80 66 80H34C18 80 7 72 4 54Z" fill="#c97a35"/><path d="M4 54H96L95 60H5Z" fill="#ffd84a"/><path d="M16 69H84" stroke="#a45e22" stroke-width="2"/></svg></span>';
}
/* большая сцена: небо по времени суток, море, холмы. Сад втрое шире (viewBox 1200): слева лужайка с домиком, справа пляж,
   середина стоит там же, где в обычной сцене, поэтому прежние вещи остаются на своих местах */
var LAWN = '<g fill="#fff" stroke="#d8dfe8" stroke-width=".8"><path d="M-400 228h152v4h-152zM-400 239h152v4h-152zM-76 236h50v4h-50zM-76 246h50v4h-50z"/>' + [-262, -284, -306, -328, -350, -372, -394].map(function(x){ return '<path d="M' + x + ' 250v-24l4 -5l4 5v24z"/>'; }).join("") + [-74, -56, -38].map(function(x){ return '<path d="M' + x + ' 257v-24l4 -5l4 5v24z"/>'; }).join("") + '</g>' +
  '<g transform="translate(-168 246)"><path d="M-40 0V-44H40V0Z" fill="#fff3dc"/><path d="M40 0V-44H26V0Z" fill="#f0dcb8"/><path d="M-50 -40L-6 -78H6L50 -40Z" fill="#e2705a"/><path d="M-50 -40L-6 -78H2L-34 -40Z" fill="#f0846c"/><path d="M20 -70v-14h10v22z" fill="#c9674f"/><path d="M-9 0v-25a9 9 0 0 1 18 0V0z" fill="#8a5a3a"/><circle cx="5" cy="-13" r="1.5" fill="#ffd45e"/><g fill="#9fdcff" stroke="#fff" stroke-width="2.4"><rect x="-33" y="-32" width="16" height="16" rx="3"/><rect x="17" y="-32" width="16" height="16" rx="3"/><circle cy="-52" r="7"/></g><path d="M-10 0H10L22 34H-26Z" fill="#ecd9a8"/><path d="M-37 -14h24v5h-24zM13 -14h24v5h-24z" fill="#c9674f"/></g>' +
  '<g fill="#4fae49"><ellipse cx="-222" cy="246" rx="17" ry="13"/><ellipse cx="-236" cy="250" rx="13" ry="10"/><ellipse cx="-112" cy="248" rx="16" ry="12"/></g>';
var BEACH = '<g transform="translate(452 172)"><path d="M-17 0H19L12 9H-10Z" fill="#c9674f"/><path d="M0 -2V-38L-15 -4Z" fill="#fff"/><path d="M3 -2V-32L17 -4Z" fill="#ffd45e"/></g><g transform="translate(574 252) rotate(8)"><path d="M-1.6 0V-62H1.6V0Z" fill="#a97a4a"/><path d="M-42 -50C-34 -84 34 -84 42 -50Z" fill="#ff7f6e"/><path d="M-22 -50C-20 -70 -8 -76 0 -76S20 -70 22 -50Z" fill="#fff"/><path d="M-8 -50C-8 -66 -4 -76 0 -76S8 -66 8 -50Z" fill="#ff7f6e"/></g><path d="M530 262l58 -8l16 10l-60 9z" fill="#7cc8f2"/><path d="M539 263.500l58 -8M546 267.500l50 -7" stroke="#fff" stroke-width="2.400"/>' +
  '<g transform="translate(486 268)" fill="#ff9a5a"><path d="M0 -8l2.400 5l5.600 .6l-4.200 3.700l1.200 5.500l-5 -2.800l-5 2.800l1.200 -5.500l-4.200 -3.700l5.600 -.6z"/></g><g transform="translate(520 286)"><path d="M-8 0a8 7 0 0 1 16 0q-8 5 -16 0z" fill="#ffd9e6"/><path d="M-4 0l2 -6M0 1v-7M4 0l-2 -6" stroke="#f0a3bd" stroke-width="1"/></g>';
/* вдали: у малышей острова с замком, у старших университет */
var UNI = '<g transform="translate(16 112)"><path d="M0 60V26H34V60ZM86 60V26H120V60Z" fill="#f3e7d2"/><path d="M34 60V16H86V60Z" fill="#fff6e6"/><path d="M28 18L60 -4L92 18Z" fill="#c9674f"/><path d="M-3 28L17 14L37 28ZM83 28L103 14L123 28Z" fill="#d97a5e"/><path d="M40 22h5v38h-5zM52 22h5v38h-5zM64 22h5v38h-5zM76 22h5v38h-5z" fill="#e3cfae"/><path d="M8 34h8v9H8zM20 34h8v9h-8zM94 34h8v9h-8zM106 34h8v9h-8z" fill="#7fa9d8"/><path d="M60 -4V-26" stroke="#8a6a4a" stroke-width="2.4"/><path class="flag" d="M60 -26h18l-5 6l5 6H60z" fill="#ffc93d"/><circle cx="60" cy="9" r="5" fill="#ffe08a"/></g><path d="M-10 172H150Q140 184 70 184T-10 178Z" fill="#6cc25f"/>';
function backdrop(t, garden, k){
  var st = ""; if (t === "night") for (var i = 0; i < 16; i++) st += '<circle class="tw" style="animation-delay:-' + (i * .37).toFixed(1) + 's" cx="' + (i * 53 + 17) % 400 + '" cy="' + (i * 37 + 9) % 130 + '" r="' + (1 + i % 3 * .6) + '" fill="#fff"/>';
  if (garden && st) st = '<g transform="translate(-400)">' + st + '</g>' + st + '<g transform="translate(400)">' + st + '</g>';
  return '<svg class="bd" viewBox="0 0 ' + (garden ? 1200 : 400) + ' 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + (garden ? '<g transform="translate(400)">' : "") + st +
    (garden ? '<g fill="#fff" opacity="' + (t === "night" ? .16 : .85) + '"><path d="M-190 62a15 15 0 0 1 27 -10a20 20 0 0 1 36 4a13 13 0 0 1 4 26H-184a11 11 0 0 1 -6 -20z"/><path d="M480 76a15 15 0 0 1 27 -10a20 20 0 0 1 36 4a13 13 0 0 1 4 26H486a11 11 0 0 1 -6 -20z"/></g>' : "") +
    (t === "night" ? '<circle cx="330" cy="48" r="24" fill="#fff6cf"/><circle cx="340" cy="42" r="21" fill="#24306b"/>' : '<g class="sun"><circle cx="330" cy="' + (t === "day" ? 46 : 92) + '" r="42" fill="#fff" opacity=".22"/><circle cx="330" cy="' + (t === "day" ? 46 : 92) + '" r="26" fill="' + (t === "evening" ? "#ff9a5a" : "#ffe27a") + '"/></g>') +
    '<g class="cla" fill="#fff" opacity="' + (t === "night" ? .18 : .9) + '"><path d="M30 70a15 15 0 0 1 27 -10a20 20 0 0 1 36 4a13 13 0 0 1 4 26H36a11 11 0 0 1 -6 -20z"/></g><g class="cla k2" fill="#fff" opacity="' + (t === "night" ? .14 : .75) + '"><path d="M210 40a11 11 0 0 1 20 -7a15 15 0 0 1 27 3a10 10 0 0 1 3 19H215a8 8 0 0 1 -5 -15z"/></g>' +
    '<rect class="wat" x="' + (garden ? -400 : 0) + '" y="168" width="' + (garden ? 1200 : 400) + '" height="80" fill="var(--sea,#3fb4e8)"/><path class="wv" d="M-40 184q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".45"/><path class="wv w2" d="M-40 200q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".3"/>' +
    (k === "k9" || k === "k12" ? UNI : '<g transform="translate(64 166) scale(.42)">' + land("mcount") + '</g><g class="mir" transform="translate(64 184) scale(.42 -.3)">' + land("mcount") + '</g>') + '<g transform="translate(214 160) scale(.3)">' + land("adv") + '</g>' +
    (garden ? '<path d="M-400 228C-330 200 -250 204 -180 220C-110 238 -50 254 0 236C70 196 150 206 220 220C300 236 350 214 400 212C450 210 480 226 520 262V300H-400Z" fill="#5fc257"/><path d="M400 300C420 254 470 238 540 236C640 234 720 242 800 238V300Z" fill="#fbe7b4"/><path d="M400 300C420 262 470 246 540 243C640 240 720 249 800 245V300Z" fill="#f4d694"/><path d="M-400 262C-330 238 -250 240 -170 250C-100 260 -50 272 0 256C90 222 190 236 260 246C320 254 370 244 400 238C430 234 462 258 474 300H-400Z" fill="#7fd36b"/>' + LAWN + BEACH + '</g>' :
    '<path d="M0 236C70 196 150 206 220 220C300 236 350 214 400 212V300H0Z" fill="#5fc257"/><path d="M0 256C90 222 190 236 260 246C320 254 370 244 400 238V300H0Z" fill="#7fd36b"/>' +
    fl(40, 268, "#ff8fc0") + fl(364, 262, "#fff") + fl(208, 284, "#ffd0e4") + fl(24, 288, "#fff") + fl(384, 286, "#ff8fc0")) + '</svg>' + (t === "night" ? "" : '<span class="bfly" aria-hidden="true">🦋</span>');
}
/* поле слова: какая буква какого цвета */
function calmMap(box){ if (!window.IntersectionObserver || !box) return; var o = new IntersectionObserver(function(L){ L.forEach(function(e){ e.target.classList.toggle("far", !e.isIntersecting); }); }, {rootMargin:"120px"}); box.querySelectorAll(".mrow").forEach(function(r){ o.observe(r); }); }
/* полоса под часами появляется, когда страницу прокрутили */
window.addEventListener("scroll", function(){ document.body.classList.toggle("scd", scrollY > 6); }, {passive:true});
window.Live = {look:look, hpic:hpic, ctx:audio, ready:ready, calmMap:calmMap, opt:opt, sfx:sfx, music:music, pup:pup, act:act, talk:talk, burst:burst, burstAt:burstAt, confetti:confetti, sky:sky, hour:hour, move:move, isle:isle, boat:boat, backdrop:backdrop, rnd:rnd};
})();
