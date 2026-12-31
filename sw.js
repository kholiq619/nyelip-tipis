// simpan game supaya bisa dibuka lagi tanpa internet; halaman utama selalu dicek yang terbaru dulu
const V="nyelip-64319c92ff",INTI=["./","aset/game.11505aa9d5.js","aset/three.min.js","aset/huruf.css","aset/barlow-600n.woff2","aset/barlow-800i.woff2","aset/barlow-800n.woff2","aset/barlow-900i.woff2","aset/o-bayu.7e92accf.json","aset/o-raka.582b3cbf.json","aset/o-slamet.2abd38a6.json","aset/o-dimas.a89fb60e.json","aset/o-sari.5fa9a346.json","aset/o-nadia.498a9a10.json","aset/o-tini.19bdd388.json","aset/suara.4f0d572d.json","aset/vokal.d28e732d.json","ikon-192.png","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(INTI)).then(()=>caches.open("peta-1")).then(c=>Promise.all(["induk","-1_1","-1_2","0_1","0_2"].map(n=>c.match("peta/"+n+".bin").then(q=>q||c.add("peta/"+n+".bin")).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("nyelip-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(q=>{if(q.ok){const s=q.clone();caches.open(V).then(c=>c.put("./",s));}return q;}).catch(()=>caches.match("./")));return;}
 if(r.url.includes("/peta/")){e.respondWith(caches.open("peta-1").then(c=>c.match(r).then(q=>q||fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n;}))));return;}
 e.respondWith(caches.match(r).then(q=>q||fetch(r)));});
