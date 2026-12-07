/* R3D-SW-1 · Remix 3D offline cache */
const C='r3d-e1b2afd2f9'; const URLS=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "dino-rise/", "dino-rise/manifest.webmanifest", "dino-rise/icon-192.png"];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>Promise.all(URLS.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))); });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('r3d-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url); if(u.origin!==location.origin||!r.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(r).then(res=>{ if(res&&res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put(r,cp)); } return res; }).catch(()=>caches.match(r,{ignoreSearch:true}))); });
