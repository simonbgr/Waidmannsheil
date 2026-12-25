// Macht das Spiel offline spielbar. Bei einer neuen Version die Nummer erhoehen.
const V='waidmannsheil-1',F=['./','index.html','fflate.js','daten.js','laufzeit.js','spiel.js','start.js','manifest.webmanifest','icon180.png','icon192.png','icon512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('waidmannsheil')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
