var C="salih-v26",F=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-180.png","splash.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}))});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(function(r){if(r&&r.status===200){var c2=r.clone();caches.open(C).then(function(c){return c.put(e.request,c2)}).catch(function(){})}return r}).catch(function(){return caches.match(e.request)}))});
