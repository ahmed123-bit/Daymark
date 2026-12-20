import {start,weeks,defaults,months} from './data/roadmap.js'
export const initial=()=>({version:1,plan:structuredClone(defaults),days:{},milestones:[]})
export const pad=n=>String(n).padStart(2,'0')
export const key=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
export const local=k=>new Date(k+'T12:00:00')
export function shift(k,n){const d=local(k);d.setDate(d.getDate()+n);return key(d)}
export const dayNo=k=>1+Math.round((Date.parse(k)-Date.parse(start))/86400000)
export const weekday=k=>(local(k).getDay()+6)%7
export function week(k){
 let n=dayNo(k)
 return weeks.findIndex(w=>(n-=w.length)<=0)
}
export const targets=k=>months[Math.floor((week(k)<0?11:week(k))/4)][1]
export const time=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60)
export const minutes=v=>Number(v.slice(0,2))*60+Number(v.slice(3,5))
export const duration=m=>m>=60?Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':''):m+'m'
export function schedule(plan,day={},date){
 let cursor=0
 return plan.blocks.map(b=>{
  const at=b.at??cursor
  const min=day.bad&&b.id==='practice'?30:b.min
  const conflict=at<cursor||at+min>1440
  cursor=at+min
  return {...b,at,min,conflict,end:cursor,optional:day.bad&&b.category!==null&&b.id!=='practice',
   note:b.id==='gym'&&weekday(date)===6?plan.gym[6][1]:b.note}
 })
}
export const done=(d,id)=>d.log?.[id]==='done'
export function progress(plan,d,k){
 const list=schedule(plan,d,k), ids=list.filter(b=>!b.optional).map(b=>b.id).concat('am','pm')
 const hours=[0,1,2].map(i=>d.hours?.[i]??+(list.reduce((v,b)=>v+(b.category===i&&done(d,b.id)?b.min:0),0)/60).toFixed(2))
 const total=hours.reduce((a,b)=>a+b,0)
 const essential=ids.filter(id=>!list.some(b=>b.id===id&&b.category!==null))
 const success=essential.every(id=>done(d,id))&&(d.bad?total>=.5:total>=5&&(!list.some(b=>b.id==='push')||done(d,'push')))
 return {hours,total,success,count:ids.filter(id=>done(d,id)).length,max:ids.length}
}
export function valid(s){
 const p=s?.plan
 const str=x=>typeof x==='string',clock=x=>Number.isInteger(x)&&x>=0&&x<1440
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)
 return s?.version===1&&obj(p)&&obj(s.days)&&Array.isArray(s.milestones)&&
 [p.sleep,p.wake,p.recap].every(clock)&&Array.isArray(p.weeks)&&p.weeks.length===12&&p.weeks.every(w=>w&&[w.name,w.target,w.focus,w.dates].every(str))&&
 Array.isArray(p.gym)&&p.gym.length===7&&p.gym.every(g=>Array.isArray(g)&&str(g[0])&&str(g[1])&&clock(g[2]))&&
 Array.isArray(p.blocks)&&p.blocks.every(b=>b&&str(b.id)&&str(b.name)&&str(b.note)&&clock(b.min)&&b.min>0&&(b.at===null||clock(b.at))&&[null,0,1,2].includes(b.category))&&
 Object.values(s.days).every(d=>obj(d)&&(!d.snapshot||Array.isArray(d.snapshot)&&d.snapshot.every(b=>b&&str(b.name)&&str(b.id)&&str(b.note)&&clock(b.min)))&&['log','later','hours','sent'].every(k=>d[k]==null||obj(d[k]))&&Object.values(d.hours||{}).every(Number.isFinite))
}
