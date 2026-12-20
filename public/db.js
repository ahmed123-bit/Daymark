// Shared by the window and service worker. Serialize updates across tabs.
self.dayDB=(async()=>{
 const open=indexedDB.open('daymark',1)
 open.onupgradeneeded=()=>open.result.createObjectStore('data')
 const db=await new Promise((resolve,reject)=>{open.onsuccess=()=>resolve(open.result);open.onerror=()=>reject(open.error)})
 return change=>new Promise((resolve,reject)=>{
  const tx=db.transaction('data','readwrite'),store=tx.objectStore('data'),req=store.get('state')
  let value
  req.onsuccess=()=>{
   value=req.result
   if(change){value=change(value);store.put(value,'state')}
  }
  tx.oncomplete=()=>{resolve(value);if(change&&self.BroadcastChannel){const c=new BroadcastChannel('daymark');c.postMessage('refresh');c.close()}}
  tx.onabort=()=>reject(tx.error)
 })
})()
self.respond=(s,{date,id},action)=>{
 const day=s.days[date]??={}
 day.snapshot??=s.plan.blocks
 day.log??={}
 day.later??={}
 if(action==='later')day.later[id]=Date.now()+900000
 else{delete day.later[id];day.log[id]=action}
 return s
}
