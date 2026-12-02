/* NEXT-SW-1 · Remix NEXT offline cache (scope /remix-games/next/). Built by build.py — the version below changes on every new build. */
const C='rnx-b62de89e69';
const URLS=["./", "games.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "hole-munch/", "crowd-rush/", "card-clash/", "hex-stack/", "swarm-siege/", "turf-grab/", "knife-rush/", "triple-tile/", "boulder-blast/", "stick-bridge/", "putt-party/", "beat-bounce/", "flip-runner/", "squad-strike/", "hole-munch/manifest.webmanifest", "crowd-rush/manifest.webmanifest", "card-clash/manifest.webmanifest", "hex-stack/manifest.webmanifest", "swarm-siege/manifest.webmanifest", "turf-grab/manifest.webmanifest", "knife-rush/manifest.webmanifest", "triple-tile/manifest.webmanifest", "boulder-blast/manifest.webmanifest", "stick-bridge/manifest.webmanifest", "putt-party/manifest.webmanifest", "beat-bounce/manifest.webmanifest", "flip-runner/manifest.webmanifest", "squad-strike/manifest.webmanifest", "hole-munch/icon-192.png", "crowd-rush/icon-192.png", "card-clash/icon-192.png", "hex-stack/icon-192.png", "swarm-siege/icon-192.png", "turf-grab/icon-192.png", "knife-rush/icon-192.png", "triple-tile/icon-192.png", "boulder-blast/icon-192.png", "stick-bridge/icon-192.png", "putt-party/icon-192.png", "beat-bounce/icon-192.png", "flip-runner/icon-192.png", "squad-strike/icon-192.png"];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>Promise.all(URLS.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))); });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rnx-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
function put(req,res){ if(res&&res.ok&&res.type==='basic'){ const cp=res.clone(); caches.open(C).then(c=>c.put(req,cp)); } return res; }
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  if(u.origin!==location.origin || !r.url.startsWith(self.registration.scope)) return;
  const home = u.pathname===new URL(self.registration.scope).pathname || u.pathname.endsWith('/next/index.html');
  if(home){ // home page: fresh from the network when online (3 s), the saved copy when offline
    e.respondWith(Promise.race([fetch(r).then(res=>put(r,res)), new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))); return; }
  // game pages and everything else: saved copy first (instant, works offline), update it in the background
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{ const net=fetch(r).then(res=>put(r,res)); if(m){ e.waitUntil(net.catch(()=>{})); return m; } return net; }));
});
