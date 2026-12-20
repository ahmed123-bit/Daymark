import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,valid,schedule,progress,week,dayNo,targets,shift} from './src/model.js'
import {due} from './src/notifications.js'
import {defaults,start,end} from './src/data/roadmap.js'
test('all 90 dates and monthly boundaries',()=>{
 assert.equal(dayNo(end),90)
 const counts=Array(12).fill(0)
 for(let i=0;i<90;i++){
  const k=shift(start,i);counts[week(k)]++
  assert.equal(targets(k).reduce((a,b)=>a+b),5)
 }
 assert.deepEqual(counts,[7,7,7,10,7,7,7,10,7,7,7,7])
 assert.equal(week('2027-01-21'),4);assert.equal(week('2027-02-21'),8)
})
test('prayer shifts move automatic blocks only',()=>{
 const p=initial().plan;p.blocks[0].at+=10
 const b=schedule(p,{},start)
 assert.equal(b[1].at,410);assert.equal(b[3].at,780)
 assert.equal(b.length,10);assert.ok(!b.some(x=>x.conflict))
})
test('timeline hours and bad day',()=>{
 const d={log:Object.fromEntries(defaults.blocks.map(b=>[b.id,'done']))}
 assert.equal(progress(defaults,d,start).total,5.5)
 d.bad=true;d.log.am=d.log.pm='done'
 for(const id of ['push','learn','build'])delete d.log[id]
 let a=progress(defaults,d,start)
 assert.ok(a.success);assert.equal(a.total,.5)
 delete d.log.asr;assert.ok(!progress(defaults,d,start).success)
})
test('quiet hours, deduplication, prayer exemption, snooze and recap',()=>{
 const s=initial(),now=t=>new Date(start+'T'+t)
 s.plan.wake=480
 assert.equal(due(s,now('06:00'))[0].id,'fajr')
 assert.ok(!due(s,now('06:40')).some(x=>x.id==='learn'))
 assert.equal(due(s,now('17:45')).length,1)
 assert.match(due(s,now('19:35'))[0].body,/Vercel/)
 s.days[start]={sent:{startbuild:true,endzuhr:true}}
 assert.equal(due(s,now('14:00')).length,0)
 s.days[start].later={build:+now('14:15')}
 assert.equal(due(s,now('14:14')).length,0)
 assert.equal(due(s,now('14:15'))[0].id,'build')
})
test('JSON round trip',()=>{
 assert.ok(valid(JSON.parse(JSON.stringify(initial()))))
 assert.ok(!valid({version:1}))
})
