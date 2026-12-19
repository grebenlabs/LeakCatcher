const scope=self.registration.scope,key='lc-211-1-'+scope
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(['index.html','icon.png','app.webmanifest','guide.html','feedback.html','cover.jpg','play.jpg','bonus.jpg','menu.jpg','leak-catcher-2-night-shift.png','art/menu.webp','art/collector.webp','art/race.webp','art/moscow.webp'].map(path=>new Request(new URL(path,scope),{cache:'reload'})))
})())
self.onactivate=e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith('lc-')&&old.endsWith('-'+scope)&&old!==key)await caches.delete(old)
 await self.clients.claim()
})())
self.onfetch=e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const name=req.url.slice(scope.length).split('?')[0]||'index.html'
 if(!['index.html','icon.png','app.webmanifest','guide.html','feedback.html','cover.jpg','play.jpg','bonus.jpg','menu.jpg','leak-catcher-2-night-shift.png','art/menu.webp','art/collector.webp','art/race.webp','art/moscow.webp'].includes(name))return
 e.respondWith((async()=>{
 const cache=await caches.open(key)
 try{const response=await fetch(req);if(response.ok)return response;return await cache.match(name)||response}
 catch(err){return await cache.match(name)||Response.error()}
 })())
}
