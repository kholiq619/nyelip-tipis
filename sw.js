// simpan game supaya bisa dibuka lagi tanpa internet; halaman utama selalu dicek yang terbaru dulu
const V="nyelip-6d00469de9",INTI=["./","aset/game.2f1cad367f.js","aset/three.min.js","aset/huruf.css","aset/barlow-600n.woff2","aset/barlow-800i.woff2","aset/barlow-800n.woff2","aset/barlow-900i.woff2","ikon-192.png","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(INTI)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("nyelip-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(q=>{if(q.ok){const s=q.clone();caches.open(V).then(c=>c.put("./",s));}return q;}).catch(()=>caches.match("./")));return;}
 e.respondWith(caches.match(r).then(q=>q||fetch(r)));});
