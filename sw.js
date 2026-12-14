// Offline-Cache: zuerst Netz (immer frisch beim Server nachfragen), bei fehlender Verbindung die gespeicherte Version.
// Bei Änderungen an der Dateiliste den Namen C hochzählen.
const C='wertermittlung-v2';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  // cache:'no-cache' = Browser-Zwischenspeicher umgehen und beim Server prüfen, ob es eine neue Version gibt
  e.respondWith(fetch(u.href,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('./'))));});
