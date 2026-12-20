const version='kare-v4',files=['./','index.html','app.js','style.css','app.webmanifest','192.png','512.png','night.webp','dict.json','examples.json','eng.traineddata.gz','worker.min.js','tesseract.min.js','tesseract-core-lstm.wasm.js','manrope-latin-wght-normal.woff2','manrope-latin-ext-wght-normal.woff2']
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>Promise.all(files.map(async file=>{const res=await fetch(file+"?build="+version,{cache:"reload"});if(!res.ok)throw Error(file);await c.put(file,res)}))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kare-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}



