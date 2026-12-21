const prefix='tarot:'+self.registration.scope+':'
const version=prefix+'1'
const files=['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png','./apple.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 event.respondWith(caches.open(version).then(async cache=>await cache.match(event.request,{ignoreSearch:true})||fetch(event.request)))
})
