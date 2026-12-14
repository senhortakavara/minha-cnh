const key="minhacnh-2026-v3";
const files=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("minhacnh-")&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>caches.match("./")));else if(files.some(s=>new URL(s,self.registration.scope).href===e.request.url))e.respondWith(caches.match(e.request).then(x=>x||fetch(e.request)));});
