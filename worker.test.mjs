import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {initial} from './src/model.js'

test('offline cache includes bundle, icons and entry point, and serves cached page',async()=>{
 const stored=new Map()
 const cache={addAll(paths){for(const path of paths)stored.set(path,readFileSync('dist'+(path==='/'?'/index.html':path)))},match:path=>stored.get(path)}
 const self={skipWaiting(){}}
 const ctx=vm.createContext({self,caches:{open:async()=>cache},importScripts(){},URL,location:{origin:'https://local.test'}})
 vm.runInContext(readFileSync('dist/sw.js','utf8'),ctx)
 let promise
 self.oninstall({waitUntil:p=>promise=p});await promise
 assert.ok(stored.has('/512.png')&&stored.has('/db.js'))
 assert.ok([...stored.keys()].some(k=>k.endsWith('.css')))
 self.onfetch({request:{url:'https://local.test/',method:'GET'},respondWith:p=>promise=p})
 assert.match((await promise).toString(),/Daymark/)
})
test('service worker actions persist completion, skip and snooze',async()=>{
 const self={},state=initial()
 const ctx=vm.createContext({self,importScripts(){}})
 vm.runInContext(readFileSync('public/db.js','utf8').split('self.respond=')[1].replace(/^/,'self.respond='),ctx)
 self.dayDB=async fn=>fn(state)
 vm.runInContext(readFileSync('public/sw.js','utf8'),ctx)
 for(const action of ['later','skip','done']){
 let promise
 self.onnotificationclick({notification:{close(){},data:{date:'2026-12-21',id:'gym'}},action,waitUntil:p=>promise=p})
 await promise
 const day=state.days['2026-12-21']
 if(action==='later')assert.ok(day.later.gym>Date.now()+899000)
 else assert.equal(day.log.gym,action)
 }
})
