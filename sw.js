// Garde toute l'appli sur l'appareil. Fabriqué par outils/preparer.cjs : ne pas modifier sw.js à la main.
const VERSION='poulpedia-cc06a3ed',IMAGES='poulpedia-images';
const FILES=["./","index.html","style.css","polices.css","manifest.webmanifest","questions-1.js","questions-2.js","questions-3.js","questions-4.js","questions-5.js","questions-6.js","questions-7.js","questions-8.js","collections.js","collections-2.js","jours.js","ciel.js","drapeaux.js","pays-1.js","pays-2.js","pays-3.js","art.js","art-2.js","engine.js","tresors.js","perso.js","app.js","arcade.js","ecrans.js","jeu.js","polices/baloo-2-latin-700.woff2","polices/baloo-2-latin-800.woff2","polices/figtree-latin-400.woff2","polices/figtree-latin-600.woff2","polices/figtree-latin-700.woff2","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('poulpedia-')&&x!=VERSION&&x!=IMAGES).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(/wikipedia\.org$|wikimedia\.org$/.test(u.hostname)){e.respondWith(caches.open(IMAGES).then(async c=>{const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r}));return}
 if(u.origin==location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request)));
});
