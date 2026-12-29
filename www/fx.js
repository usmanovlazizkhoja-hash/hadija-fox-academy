/* Живой вид: вода на видеокарте, лучи, мягкие тени, перелёт острова, награды.
   Всё рисуется здесь же, без сети. В уроках ничего не включается.
   Если телефон не успевает или просит меньше движения, остаётся простой вид. */
(function(){
"use strict";
var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
var force = window.FX_FORCE, KEY = "hfa_fx";       /* FX_FORCE только для снимков и проверок */
var lite = calm || (!force && (function(){ try { return +localStorage.getItem(KEY) > Date.now(); } catch(e){ return false; } })());
var root = document.documentElement;
root.classList.add(lite ? "fx0" : "fx");

/* ---------- вода ---------- */
var VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
var FS = "precision highp float;uniform vec2 R;uniform float T,S,M,X,N;uniform vec3 A,B,C;" +
  "float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}" +
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}" +
  /* солнечная сетка на дне: два слоя волн, свет там, где они сходятся */
  "float web(vec2 p){vec2 w=vec2(n(p*.8+T*.22),n(p*.8+7.-T*.19))*1.5;float a=1.-abs(2.*n(p+w+T*.16)-1.),b=1.-abs(2.*n(p*1.27-w.yx+3.7-T*.13)-1.);return pow(min(a,b),4.);}" +
  "void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);" +
  "if(M<.5){vec2 w=vec2(q.x,q.y+S);float d=n(w*.0085+T*.02)*.65+n(w*.021)*.35;vec3 c=mix(A,B,smoothstep(.25,.75,d));" +
    "float e=web(w*.034);c+=C*(e*.42+web(w*.071+9.)*.13)*(1.1-.7*d);" +
    /* тени облаков */
    "float k=smoothstep(.56,.74,n(vec2(w.x-T*9.,w.y-T*3.)*.0055+20.));c*=1.-.13*k;" +
    /* лучи с левого верхнего угла */
    "vec2 r=q-vec2(-.15*R.x,-.12*R.y);float g=atan(r.x,r.y),l=n(vec2(g*9.+T*.05,T*.07))*n(vec2(g*21.-T*.04,3.));c+=vec3(1.,.96,.8)*l*.5*exp(-length(r)/(R.y*.55));" +
    "gl_FragColor=vec4(c,1.);}" +
  "else{float y=q.y/R.y,z=1./(y*1.35+.09);vec2 w=vec2((q.x-X)*z*.012,z*2.6);" +
    "float a=n(w*vec2(1.6,3.2)+vec2(T*.25,T*.9)),b=n(w*vec2(3.7,7.)+vec2(-T*.4,T*1.3));float v=a*.6+b*.4;" +
    "vec3 c=mix(A,B,smoothstep(0.,.85,y+(v-.5)*.35));" +
    /* дорожка от солнца или луны */
    "float s=abs(q.x-X)/(18.+y*120.);float g=exp(-s*s*1.6)*smoothstep(.48-.1*(1.-y),.72,v);c=mix(c,C,g*N);" +
    "c+=C*pow(v,9.)*2.2*(1.-N*.5);c=mix(C,c,smoothstep(0.,.05,y)*.35+.65);" +
    "gl_FragColor=vec4(c,1.);}}";
var cv, gl, U, raf = 0, on = false, mode = 0, bad = 0, seen = 0, last = 0, wPx = 0, hPx = 0, t0 = performance.now(), look, hold = 0;
function boot(){
  if (gl !== undefined) return gl;
  gl = null; cv = document.createElement("canvas"); cv.className = "fxw"; cv.setAttribute("aria-hidden", "true");
  try {
    var g = cv.getContext("webgl", {alpha:false, antialias:false, depth:false, stencil:false, powerPreference:"low-power", preserveDrawingBuffer:!!force});
    if (!g) return null;
    var pr = g.createProgram();
    [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].forEach(function(x){ var s = g.createShader(x[0]); g.shaderSource(s, x[1]); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s) || "shader"); g.attachShader(pr, s); });
    g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw Error("link"); g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), g.STATIC_DRAW);
    var a = g.getAttribLocation(pr, "p"); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    U = {}; "RTSMXNABC".split("").forEach(function(k){ U[k] = g.getUniformLocation(pr, k); });
    cv.addEventListener("webglcontextlost", function(){ stop(); gl = null; });
    gl = g;
  } catch(e){ gl = null; }
  return gl;
}
var SEA = {
  day:[[.50,.83,.96],[.13,.55,.84],[1,.99,.90],.8], morning:[[1,.86,.74],[.25,.62,.86],[1,.93,.78],.95],
  evening:[[1,.70,.52],[.38,.38,.72],[1,.85,.58],1], night:[[.23,.31,.62],[.08,.14,.36],[.93,.93,1],.75]
};
function stop(){ on = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (cv && cv.parentNode) cv.remove(); root.classList.remove("fxgl"); }
/* мало кадров: на трое суток простой вид, потом пробуем снова */
function slow(){ stop(); lite = true; root.classList.remove("fx"); root.classList.add("fx0"); try { localStorage.setItem(KEY, Date.now() + 2592e5); } catch(e){} }
function size(){
  var k = mode ? .75 : .5, w = Math.max(2, Math.round(cv.clientWidth * k)), h = Math.max(2, Math.round(cv.clientHeight * k));
  if (w !== wPx || h !== hPx){ cv.width = wPx = w; cv.height = hPx = h; gl.viewport(0, 0, w, h); }
  return k;
}
function draw(now){
  var k = size(); gl.uniform2f(U.R, wPx / k, hPx / k); gl.uniform1f(U.T, (now - t0) / 1000 % 3600); gl.uniform1f(U.S, mode ? 0 : scrollY); gl.uniform1f(U.M, mode); gl.uniform1f(U.X, look.x); gl.uniform1f(U.N, look.n);
  gl.uniform3fv(U.A, look.a); gl.uniform3fv(U.B, look.b); gl.uniform3fv(U.C, look.c); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function tick(now){
  raf = 0; if (!on) return; if (!cv.isConnected){ on = false; return; } raf = requestAnimationFrame(tick);
  if (document.hidden){ last = 0; return; }
  if (last && !force && now > hold){ var d = now - last; if (d < 1000){ seen++; if (d > 45) bad++; if (seen >= 45){ if (bad > 24){ slow(); return; } seen = bad = 0; } } }
  last = now; odd = !odd; if (odd || scrollY !== lastY){ lastY = scrollY; draw(now); }
}
var odd = false, lastY = 0;
function water(host, before, m, st){
  if (lite || !boot()) return false;
  mode = m; look = st; host.insertBefore(cv, before); root.classList.add("fxgl"); wPx = 0; on = true; last = 0; seen = bad = 0; hold = performance.now() + 900;
  draw(performance.now()); if (!raf) raf = requestAnimationFrame(tick); return true;
}
function seaIn(scene){
  /* горизонт берём у нарисованного моря, чтобы вода легла ровно под небо */
  var bd = scene.querySelector(".bd"), rc = bd && bd.querySelector(".wat"); if (!rc) return;
  var t = Live.hour(), W = bd.clientWidth || 390, H = bd.clientHeight || 300, s = Math.max(W / bd.viewBox.baseVal.width, H / 300), P = SEA[t] || SEA.day;
  var ok = water(scene, scene.firstChild, 1, {a:P[0], b:P[1], c:P[2], n:P[3], x:scene.clientWidth / 2 + (330 - 200) * s});
  if (!ok) return;
  cv.className = "fxw in"; cv.style.cssText = "top:auto;bottom:" + Math.floor(58 * s + parseFloat(getComputedStyle(bd).bottom || 0)) + "px;height:" + Math.ceil(74 * s + 1) + "px"; draw(performance.now());
}

/* ---------- лучи и пылинки ---------- */
function rays(t){ return t === "night" ? "" : '<span class="rays" aria-hidden="true"></span>'; }
function motes(t){ var h = '<span class="motes' + (t === "night" || t === "evening" ? " fire" : "") + '" aria-hidden="true">'; for (var i = 0; i < 9; i++) h += '<i style="left:' + (i * 41 + 7) % 100 + '%;top:' + (38 + i * 23 % 50) + '%;animation-delay:-' + (i * 1.3).toFixed(1) + 's;animation-duration:' + (7 + i % 4 * 1.7).toFixed(1) + 's"></i>'; return h + '</span>'; }

/* ---------- перелёт острова: карта превращается в остров и обратно ---------- */
var from = null, dir = "";
document.addEventListener("click", function(e){
  from = null; dir = ""; if (!e.target.closest) return;
  var m = e.target.closest(".mrow"), b = e.target.closest("[data-back]"), s;
  if (m && !m.classList.contains("lk")){ s = m.querySelector(".isle"); from = {r:s.getBoundingClientRect(), i:+m.dataset.i, to:"isl"}; at = from.i; }
  else if (b && b.dataset.back === "map" && (s = document.querySelector(".banner .isle"))) from = {r:s.getBoundingClientRect(), i:at, to:"map"};
  if (b) dir = "back";
}, true);
var at = -1;
function glide(app, to){
  var f = from; from = null; if (!f || f.to !== to || lite) return;
  requestAnimationFrame(function(){
    var el = to === "isl" ? app.querySelector(".banner .isle") : f.i >= 0 && app.querySelector('.mrow[data-i="' + f.i + '"] .isle'); if (!el || !el.animate) return;
    app.style.animation = "none"; /* экран не прыгает, пока летит остров */
    var r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    el.style.animation = "none"; var n = el.getBoundingClientRect(), k = f.r.width / n.width, x = f.r.left + f.r.width / 2 - n.left - n.width / 2, y = f.r.top + f.r.height / 2 - n.top - n.height / 2;
    var box = el.parentNode; box.classList.add("fly");
    var a = el.animate([{transform:"translate(" + x + "px," + y + "px) scale(" + k + ")"}, {transform:"none"}], {duration:560, easing:"cubic-bezier(.22,1.12,.36,1)"});
    var end = function(){ el.style.animation = ""; box.classList.remove("fly"); }; a.onfinish = a.oncancel = end;
    if (to === "isl") app.querySelectorAll(".les,.card.slim").forEach(function(c, i){ c.style.animationDelay = Math.min(i, 8) * 45 + 160 + "ms"; });
  });
}

/* ---------- награда ---------- */
function words(el){
  /* живая надпись: слова по одному, буквы не режем, чтобы не сломать арабский */
  if (!el || lite) return; var w = el.textContent.split(" "); el.textContent = "";
  w.forEach(function(x, i){ if (i) el.appendChild(document.createTextNode(" ")); var s = document.createElement("span"); s.className = "lw"; s.style.animationDelay = (.25 + i * .12) + "s"; s.textContent = x; el.appendChild(s); });
}
function prize(app){
  if (lite) return;
  var duo = app.querySelector(".duo.win"), st = app.querySelectorAll(".stars3 span"), up = app.querySelectorAll("[data-up]"), pill = up[1] || up[0];
  if (duo){ duo.insertAdjacentHTML("afterbegin", '<span class="halo" aria-hidden="true"></span>'); }
  st.forEach(function(s, i){ if (s.classList.contains("on")) s.insertAdjacentHTML("beforeend", '<i class="ring" style="animation-delay:' + (i * .35 + .28) + 's"></i>'); });
  words(app.querySelector(".ribbon"));
  if (pill && +pill.dataset.up && duo) setTimeout(function(){
    if (!pill.isConnected) return; var a = duo.getBoundingClientRect(), b = pill.getBoundingClientRect(), box = document.createElement("div"); box.className = "coins"; box.setAttribute("aria-hidden", "true"); document.body.appendChild(box);
    for (var i = 0; i < 9; i++) (function(i){
      var c = document.createElement("i"), x0 = a.left + a.width * (.3 + i % 5 * .1), y0 = a.top + a.height * .55, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2, mx = x0 + (i % 2 ? 1 : -1) * (30 + i * 7), my = y0 - 60 - i * 6; c.textContent = "🪙"; box.appendChild(c);
      if (!c.animate) return;
      c.animate([{transform:"translate(" + x0 + "px," + y0 + "px) scale(.2)", opacity:0}, {transform:"translate(" + mx + "px," + my + "px) scale(1.15) rotate(160deg)", opacity:1, offset:.42, easing:"cubic-bezier(.5,0,.9,.6)"}, {transform:"translate(" + x1 + "px," + y1 + "px) scale(.5) rotate(360deg)", opacity:.9}], {duration:760, delay:i * 55, fill:"both", easing:"cubic-bezier(.2,.8,.4,1)"});
    })(i);
    setTimeout(function(){ box.remove(); if (pill.isConnected){ var p = pill.closest("p"); p.classList.add("bump"); } }, 1300);
  }, 700);
}

/* ---------- вызывается каждый раз, когда нарисован новый экран ---------- */
function screen(cls, app){
  stop(); var k = cls.split(" ")[0]; app.classList.toggle("bk", dir === "back"); dir = "";
  if (lite) return;
  if (k === "map"){ if (water(document.body, app, 0, {a:[.36,.80,.93], b:[.10,.55,.82], c:[.62,.86,.80], n:1, x:0})){ cv.className = "fxw"; cv.style.cssText = ""; draw(performance.now()); } glide(app, "map"); }
  else if (k === "isl"){
    var bn = app.querySelector(".banner");
    if (bn && water(bn, bn.firstChild, 1, {a:[.55,.86,.96], b:[.16,.60,.86], c:[1,1,.94], n:.55, x:innerWidth * .2})){ cv.className = "fxw in"; cv.style.cssText = "top:auto;bottom:0;height:104px"; draw(performance.now()); }
    glide(app, "isl");
  }
  else if (k === "home" || k === "world"){
    var sc = app.querySelector(".scene"); if (sc && sc.querySelector(".wat")){ var t = Live.hour(); seaIn(sc); sc.insertAdjacentHTML("afterbegin", rays(t)); sc.insertAdjacentHTML("beforeend", motes(t)); }
  } else if (k === "reward") prize(app);
}
/* общие краски островов лежат один раз в начале страницы */
var DEF = '<svg width="0" height="0" style="position:absolute;left:0;top:0;overflow:hidden" aria-hidden="true"><defs>' +
  '<radialGradient id="fxS" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff4cf"/><stop offset=".6" stop-color="#fbe0a2"/><stop offset="1" stop-color="#e8bd74"/></radialGradient>' +
  '<radialGradient id="fxG" cx=".36" cy=".2" r=".95"><stop offset="0" stop-color="#b4f08c"/><stop offset=".45" stop-color="#7ed666"/><stop offset="1" stop-color="#4fb04f"/></radialGradient>' +
  '<radialGradient id="fxW"><stop offset=".55" stop-color="#d8fff4" stop-opacity=".95"/><stop offset=".8" stop-color="#8ff0e4" stop-opacity=".5"/><stop offset="1" stop-color="#6fdcf0" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="fxD"><stop offset="0" stop-color="#1c4a2a" stop-opacity=".42"/><stop offset=".6" stop-color="#1c4a2a" stop-opacity=".2"/><stop offset="1" stop-color="#1c4a2a" stop-opacity="0"/></radialGradient></defs></svg>';
document.body.insertAdjacentHTML("afterbegin", DEF);
window.Fx = {screen:screen, stop:stop, lite:function(){ return lite; }, slow:slow};
})();
