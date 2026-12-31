// Permite abrir formulas.html sem internet. Não mexe nas outras páginas do site.
const C='formulas-v1',P='./formulas.html';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request(P,{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(P,k)))}return r}).catch(()=>caches.match(P)));
});
