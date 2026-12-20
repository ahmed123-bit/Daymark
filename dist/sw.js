importScripts('/db.js')
const version='daymark-1797757855088', files=[["/","/192.png","/512.png","/db.js","/index.html","/manifest.json","/assets/index-BDsjH-Aj.css","/assets/index-DB50WA76.js"]].flat()
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('daymark-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})())
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(url.origin===location.origin&&e.request.method==='GET'&&files.includes(url.pathname))
  e.respondWith(caches.open(version).then(async c=>(await c.match(url.pathname))||fetch(e.request)))
}
self.onnotificationclick=e=>{
 const {data}=e.notification
 e.notification.close()
 e.waitUntil((async()=>{
  if(data?.id&&['done','skip','later'].includes(e.action)){
   await (await self.dayDB)(s=>self.respond(s,data,e.action))
   return
  }
  const [win]=await clients.matchAll({type:'window'})
  if(win){await win.focus();win.postMessage(data)}else await clients.openWindow('/')
 })())
}
