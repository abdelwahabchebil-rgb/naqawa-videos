const N='planner-v1',F=['./','manifest.webmanifest','icon-180.png','icon-512.png','parisienne.woff2','yeseva.woff2','figtree.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// réseau d'abord, copie locale hors connexion
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;e.respondWith(fetch(q).then(r=>{if(r.ok&&!r.redirected){const c=r.clone();e.waitUntil(caches.open(N).then(k=>k.put(q,c)))}return r}).catch(async()=>await caches.match(q,{ignoreSearch:true})||(q.mode==='navigate'?caches.match('./'):Response.error())))});
