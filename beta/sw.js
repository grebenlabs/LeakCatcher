const key='lc-beta311-2'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./index.html','./icon.png','./app.webmanifest'])))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const name=req.url.slice(self.registration.scope.length).split('?')[0]||'index.html'
 if(['index.html','icon.png','app.webmanifest'].includes(name))e.respondWith(fetch(req).catch(()=>caches.open(key).then(c=>c.match('./'+name))))
}
