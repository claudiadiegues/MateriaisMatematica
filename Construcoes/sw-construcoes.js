// Guarda a página de construções no tablet para funcionar sem internet.
// Com internet, vai sempre buscar a versão mais recente (e atualiza a cópia guardada).
const CACHE = 'construcoes-v1';
const FICHEIROS = ['construcoes.html', 'construcoes.webmanifest', 'construcoes-192.png', 'construcoes-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEIROS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('construcoes-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const nome = url.pathname.split('/').pop();
  if (!FICHEIROS.includes(nome)) return;           // só trata dos ficheiros desta página
  e.respondWith(
    fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
