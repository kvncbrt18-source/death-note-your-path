// Oyun kaldırıldı: eski kurulumların sakladığı dosyaları siler ve kendini kapatır
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())await caches.delete(k);await self.clients.claim();const l=await self.clients.matchAll({type:"window"});await self.registration.unregister();for(const c of l)try{await c.navigate(c.url)}catch{}})()));
