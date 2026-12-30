// Guarda a página e as bibliotecas de PDF para o caderno abrir sem internet.
const C='caderno-v2',B='https://cdnjs.cloudflare.com/ajax/libs/';
const LIBS=[B+'jspdf/2.5.1/jspdf.umd.min.js',B+'pdf.js/3.11.174/pdf.min.js',B+'pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{
  await c.addAll(['./','manifest.webmanifest','icon.png']);
  await Promise.allSettled(LIBS.map(u=>c.add(new Request(u,{mode:'cors'}))));
}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('caderno-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(LIBS.includes(r.url)){e.respondWith(caches.match(r.url).then(m=>m||fetch(r)));return}
  if(!r.url.startsWith(self.registration.scope))return;
  // primeiro a internet (para receber versões novas), depois a cópia guardada
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./'):Response.error()))));
});
