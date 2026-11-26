// Service worker do SnackFast: deixa o app abrir sem internet.
// Arquivos do próprio site: rede primeiro (pega atualizações), cache como reserva.
// Leitor de QR (jsQR, usado só em navegadores sem BarcodeDetector): cache depois do primeiro download.
const V = 'snackfast-v12';
const BASICO = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(BASICO)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
const guarda = (req, res) => { if (res && res.ok) { const cp = res.clone(); caches.open(V).then((c) => c.put(req, cp)); } return res; };
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin) {
    e.respondWith(fetch(r).then((res) => guarda(r, res)).catch(() => caches.match(r).then((m) => m || caches.match('index.html'))));
  } else if (u.hostname === 'cdnjs.cloudflare.com' && u.pathname.includes('/jsQR/')) {
    e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => guarda(r, res))));
  }
});
