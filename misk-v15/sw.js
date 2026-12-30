
/* صفحات المصحف تُحفظ عند فتحها */
self.addEventListener("fetch",function(e){if(e.request.url.indexOf("zonetecde/mushaf-layout")<0)return;e.stopImmediatePropagation();e.respondWith(caches.open("misk-mushaf").then(function(c){return c.match(e.request).then(function(h){return h||fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r})})}))});

var C="salih-v42",F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-180.png", "splash.png", "css/app.css", "js/core.js", "js/pages.js", "js/effects.js", "js/prayer.js", "js/features.js", "js/calendar.js", "js/account.js", "js/onboarding.js", "js/boot.js","js/decl.js","js/extras.js","js/luxe.js","js/mushaf.js","img/pg-top.webp","img/pg-mid.webp","img/pg-bot.webp","img/pg-banner.webp","fonts/uthmani.woff2","fonts/amiri.woff2"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C&&x!="misk-mushaf"}).map(function(x){return caches.delete(x)}))}))});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(function(r){if(r&&r.status===200){var c2=r.clone();caches.open(C).then(function(c){return c.put(e.request,c2)}).catch(function(){})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
