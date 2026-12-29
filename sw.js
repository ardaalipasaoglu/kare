const version='kare-v11a'
const shell=['guncelle.html','kare6.html','kare7.html','kare8.html','kare9.html','kare10.html','kare11.html','backup10.js','context11a.js','kare-11a.js','kare-11.css']
const media=['meanings6.json','app.webmanifest','192.png','512.png','night.webp','dict.json','eng.traineddata.gz','worker.min.js','tesseract.min.js','tesseract-core-lstm.wasm.js','manrope-latin-wght-normal.woff2','manrope-latin-ext-wght-normal.woff2']
const scope=self.registration.scope
async function refresh(cache,file){
 const r=await fetch(file+'?release='+version,{cache:'no-store'})
 if(!r.ok)throw Error(file)
 await cache.put(file,r)
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await Promise.all(shell.map(file=>refresh(cache,file)))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 const cache=await caches.open(version)
 const old=(await caches.keys()).filter(k=>/^kare-v(?:[1-9]|10|11)$/.test(k))
 const status=await Promise.allSettled(media.map(async file=>{
   for(const name of old){
    const response=await (await caches.open(name)).match(file)
    if(response?.ok){await cache.put(file,response);return}
   }
   await refresh(cache,file)
 }))
 if(status.every(r=>r.status==='fulfilled'))await Promise.all(old.map(k=>caches.delete(k)))
})()))
async function openApp(request){
 const cache=await caches.open(version)
 try{
  const response=await fetch(request,{cache:'no-store'})
  if(response.ok&&(await response.clone().text()).includes('name="kare-release"'))return response
 }catch{}
 return cache.match('guncelle.html')
}
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const file=req.url.slice(scope.length).split('?')[0]
 if(['','index.html','guncelle.html','kare6.html','kare7.html','kare8.html','kare9.html','kare10.html','kare11.html'].includes(file)&&req.mode==='navigate'){
  event.respondWith(openApp(req))
 }else if([...shell,...media].includes(file)){
  event.respondWith((async()=>{
   const cache=await caches.open(version)
   const hit=await cache.match(req)
   if(hit)return hit
   const response=await fetch(req)
   if(response.ok)await cache.put(req,response.clone()).catch(()=>{})
   return response
  })())
 }
})


