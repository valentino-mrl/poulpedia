// Garde toute l'appli sur l'appareil. Fabriqué par outils/preparer.cjs : ne pas modifier sw.js à la main.
const VERSION='poulpedia-__VERSION__',IMAGES='poulpedia-images';
const FILES='__FICHIERS__';
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('poulpedia-')&&x!=VERSION&&x!=IMAGES).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(/wikipedia\.org$|wikimedia\.org$/.test(u.hostname)||u.origin==location.origin&&u.pathname.includes('/photos/')){e.respondWith(caches.open(IMAGES).then(async c=>{const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r}));return}
 if(u.origin==location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request)));
});
