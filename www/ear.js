/* Hadija & Fox Academy — распознавание речи.
   В приложении работает плагин SpeechRecognition, в браузере Web Speech API. Если микрофон недоступен, экран предлагает набрать или надиктовать ответ с клавиатуры. */
(function(){
"use strict";
var WR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, on = false, got = false, solo = false, denied = false, base = "", cur = "", cb = null, t0 = 0;
function plug(){ var C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.SpeechRecognition || null; }
function mode(){ return denied ? "none" : plug() ? "native" : WR ? "web" : "none"; }
/* ---- запись голоса: громкость и «послушать себя». Живёт только в памяти, никуда не отправляется.
   На iPhone запись и распознавание иногда мешают друг другу. Если голос слышен, а слов нет, запись уступает микрофон распознаванию. */
var st = null, mr = null, ac = null, url = "", urls = [], noRec = false, turn = 0;
function canRec(){ return !plug() && !noRec && !solo && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); }
function media(){ return navigator.mediaDevices.getUserMedia({audio:true}); }
function free(){ turn++; if (st) st.getTracks().forEach(function(t){ t.stop(); }); st = null; if (ac) ac.close().catch(function(){}); ac = null; }
function level(v){ if (cb && cb.level) cb.level(v); }
function record(){
  if (!canRec()){ level(null); return; }
  var my = ++turn;
  media().then(function(s){
    if (!on || my !== turn){ s.getTracks().forEach(function(t){ t.stop(); }); return; }
    st = s; var parts = [], peak = 0, loud = 0, AC = window.AudioContext || window.webkitAudioContext, me = mr = new MediaRecorder(s);
    me.ondataavailable = function(e){ if (e.data && e.data.size) parts.push(e.data); };
    me.onstop = function(){ if (mr !== me) return; if (parts.length && peak > .015 && !solo) urls.push(url = URL.createObjectURL(new Blob(parts, {type:me.mimeType || "audio/mp4"}))); mr = null; free(); };
    me.start(500);
    ac = new AC(); if (ac.state === "suspended") ac.resume().catch(function(){});
    var an = ac.createAnalyser(), buf = new Float32Array(an.fftSize = 1024), last = Date.now(); ac.createMediaStreamSource(s).connect(an);
    (function look(){
      if (my !== turn || !on) return;
      an.getFloatTimeDomainData(buf); for (var i = 0, q = 0; i < buf.length; i++) q += buf[i] * buf[i];
      var v = Math.sqrt(q / buf.length), n = Date.now(); peak = Math.max(peak, v); if (v > .03) loud += n - last; last = n; level(Math.min(1, v * 6));
      if (WR && !denied && !got && loud > 4500){ solo = true; mr = null; try { me.stop(); } catch(e){} free(); level(null); if (rec){ var o = rec; rec = null; try { o.abort(); } catch(e){} } setTimeout(function(){ if (on) web(); }, 350); return; }
      setTimeout(look, 80);
    })();
  }).catch(function(){ noRec = true; level(null); if (cb && denied && cb.fail) cb.fail(); });
}
function emit(){ if (/\S/.test(cur)) got = true; if (cb) cb.text((base + " " + cur).replace(/\s+/g, " ").trim()); }
/* спросить разрешение заранее; ответ: можно или нельзя */
function ask(done){
  var P = plug();
  if (P){
    /* на iPhone available() смотрит на язык телефона, а нам нужен английский, поэтому там сразу спрашиваем разрешение */
    (Capacitor.getPlatform() === "ios" ? Promise.resolve({available:true}) : P.available()).then(function(a){ return a.available ? P.requestPermissions() : {speechRecognition:"denied"}; })
      .then(function(r){ denied = r.speechRecognition !== "granted"; done(!denied); }).catch(function(){ denied = true; done(false); });
    return;
  }
  /* сначала распознавание, потом запись голоса: страница спрашивает о них отдельно */
  var over = done; done = function(ok){ if (!canRec()){ over(ok); return; } media().then(function(s){ s.getTracks().forEach(function(t){ t.stop(); }); over(true); }).catch(function(){ noRec = true; over(ok); }); };
  if (!WR || denied){ done(false); return; }
  /* в браузере вопрос появляется при первом запуске распознавания, поэтому запускаем его на мгновение */
  var r = new WR(), said = false, fin = function(ok){ if (said) return; said = true; if (!ok) denied = true; try { r.abort(); } catch(e){} done(ok); };
  r.lang = "en-US"; r.onstart = function(){ setTimeout(function(){ fin(true); }, 350); }; r.onerror = function(e){ fin(!/not-allowed|service|capture/.test(e.error)); }; r.onend = function(){ fin(false); };
  try { r.start(); } catch(e){ fin(false); }
  setTimeout(function(){ fin(false); }, 20000);
}
function fail(){ denied = true; if (!canRec()) on = false; if (cb && cb.fail) cb.fail(); }
function web(){
  rec = new WR(); rec.lang = "en-US"; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
  var me = rec, bad = false;
  rec.onresult = function(e){ if (me !== rec) return; var s = ""; for (var i = 0; i < e.results.length; i++) s += " " + e.results[i][0].transcript; cur = s; emit(); };
  rec.onerror = function(e){ if (me !== rec) return; if (/not-allowed|service|capture/.test(e.error)){ bad = true; fail(); } };
  /* после паузы браузер сам останавливает распознавание: продолжаем, пока не нажали «готово» */
  rec.onend = function(){ if (me !== rec || !on || bad) return; base += " " + cur; cur = ""; setTimeout(function(){ if (on && me === rec) try { me.start(); } catch(e){} }, 120); };
  try { rec.start(); } catch(e){ fail(); }
}
function native(){
  var P = plug(), go = function(){ if (on) P.start({language:"en-US", maxResults:1, partialResults:true, popup:false}).catch(function(){}); };
  P.removeAllListeners().catch(function(){}).then(function(){
    var wait = 0;
    P.addListener("partialResults", function(d){ cur = d.matches && d.matches[0] || cur; emit(); });
    /* Android присылает последние слова уже после «stopped», поэтому немного ждём */
    P.addListener("listeningState", function(d){ if (!on || d.status !== "stopped") return; clearTimeout(wait); wait = setTimeout(function(){ base += " " + cur; cur = ""; go(); }, 600); });
    go();
  });
}
Away.hide(function(){ if (on) Ear.stop(); });
window.Ear = {mode:mode, canRec:canRec, any:function(){ return mode() !== "none" || canRec(); }, native:function(){ return !!plug(); }, clip:function(){ return url; }, has:function(u){ return urls.indexOf(u) >= 0; }, forget:function(){ urls.forEach(function(u){ URL.revokeObjectURL(u); }); urls = []; url = ""; }, ask:ask,
  start:function(h){ cb = h; base = cur = ""; got = false; on = true; t0 = Date.now(); if (url) url = ""; if (plug()){ level(null); native(); return; } if (WR && !denied) web(); if (h.level) record(); if (!WR) denied = true; },
  stop:function(){ if (!on && !rec) return; on = false; if (mr && mr.state !== "inactive") try { mr.stop(); } catch(e){} else free(); var P = plug(); if (P){ P.stop().catch(function(){}); return; } if (rec){ var r = rec; try { r.stop(); } catch(e){} } },
  secs:function(){ return (Date.now() - t0) / 1000; },
  /* взрослый не разрешил микрофон: до перезапуска отвечаем с клавиатуры */
  off:function(){ denied = noRec = this.skipped = true; },
  drop:function(){ cb = null; on = false; if (mr){ var m = mr; mr = null; try { m.stop(); } catch(e){} } free(); var P = plug(); if (P) P.stop().catch(function(){}); if (rec){ var r = rec; rec = null; try { r.abort(); } catch(e){} } }
};
})();
