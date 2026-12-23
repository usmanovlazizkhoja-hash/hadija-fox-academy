/* Hadija & Fox Academy — настоящая оплата через App Store и Google Play.
   Пока приложения нет в магазинах, ON = false: игрушки берут на пробу бесплатно, денег никто не платит.
   Перед выпуском: завести товары с этими именами в App Store Connect и Google Play Console, потом поставить ON = true.
   Цены в коде нет: её присылает магазин. */
(function(){
"use strict";
var ON = false, PRE = "uz.hadija.", TOY = PRE + "toy.", FULL = {month:PRE + "full.month", year:PRE + "full.year"};
function plug(){ var C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.NativePurchases || null; }
function good(t){ return t && !t.revocationDate && t.isActive !== false && (t.purchaseState === undefined || String(t.purchaseState) === "1"); }
function list(P, type){ return P.getPurchases({productType:type, onlyCurrentEntitlements:true}).then(function(r){ return (r.purchases || []).filter(good).map(function(t){ return t.productIdentifier; }); }); }
/* всё, что куплено на этот аккаунт магазина: {toys:["puf"], full:true} */
function owned(P){ return Promise.all([list(P, "inapp"), list(P, "subs")]).then(function(a){ return sort(a[0].concat(a[1])); }); }
function sort(ids){ return {toys:ids.filter(function(x){ return x.indexOf(TOY) === 0; }).map(function(x){ return x.slice(TOY.length); }), full:ids.indexOf(FULL.month) >= 0 || ids.indexOf(FULL.year) >= 0}; }
function make(P){
  return {
    price:function(id, sub){ var pid = sub ? FULL[id] : TOY + id; return P.getProducts({productIdentifiers:[pid], productType:sub ? "subs" : "inapp"}).then(function(r){ var p = (r.products || []).filter(function(x){ return x.identifier === pid || x.planIdentifier === id; })[0]; if (!p) throw new Error("no product"); return p.priceString; }); },
    buy:function(id, sub){
      var o = {productIdentifier:sub ? FULL[id] : TOY + id, productType:sub ? "subs" : "inapp", quantity:1}; if (sub) o.planIdentifier = id;
      return P.purchaseProduct(o).then(function(t){ if (!good(t)) throw new Error("pending"); return true; }).catch(function(e){
        var m = String(e && (e.code || "") + " " + (e.message || ""));
        if (/pending|not purchased/i.test(m)) throw "wait";
        if (/cancel/i.test(m)) throw "stop";
        /* уже куплено раньше: магазин отказывает, но вещь принадлежит этой семье */
        return owned(P).then(function(w){ if (sub ? w.full : w.toys.indexOf(id) >= 0) return true; throw "fail"; }, function(){ throw "fail"; });
      });
    },
    owned:function(){ return owned(P); },
    restore:function(){ return P.restorePurchases().then(function(){ return owned(P); }); },
    /* покупка, которую взрослый подтвердил позже, приходит сама */
    later:function(f){ P.addListener("transactionUpdated", function(t){ if (good(t)) f(sort([t.productIdentifier])); }); }
  };
}
window.Store = {make:make, provider:function(){ var P = ON && plug(); return P ? make(P) : null; }};
})();
