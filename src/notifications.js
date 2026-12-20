import {time,minutes,shift,week,schedule,done,progress,duration,key} from './model.js'
export const supported=()=>globalThis.isSecureContext&&'Notification'in window&&'serviceWorker'in navigator
export const allowed=()=>supported()&&Notification.permission==='granted'
export async function show(event){
 if(!allowed())throw Error('Use in-app alerts')
 const reg=await navigator.serviceWorker.getRegistration()
 if(!reg?.active)throw Error('Use the installed build')
 const actions=event.id?[{action:'done',title:'Done'},{action:'later',title:'Snooze 15m'},{action:'skip',title:'Skip'}].slice(0,Notification.maxActions??3):[]
 await reg.showNotification(event.title,{body:event.body,icon:'/192.png',tag:event.token,data:event,actions})
}
export function due(s,now){
 const date=key(now),p=s.plan,d=s.days[date]||{},m=minutes(now.toTimeString()),list=schedule(p,d,date)
 const quiet=(p.sleep>p.wake?m>=p.sleep||m<p.wake:m>=p.sleep&&m<p.wake)||list.some(b=>b.id==='maghrib'&&m>=b.at&&m<b.end)
 const events=[]
 function add(token,title,body,id){
  if(!d.sent?.[token])events.push({date,token,title,body,id})
 }
 for(const b of list){
  if(!b.notify||b.optional||d.log?.[b.id]||(!b.prayer&&quiet))continue
  const later=d.later?.[b.id]
  if(later){
   if(later<=now.getTime())add('again'+b.id+later,b.name+' · Completed?',b.note,b.id)
  }else if(m===b.at)add('start'+b.id,b.name+' · '+duration(b.min),b.prayer?'Time for Namaz. Take 10–15 minutes away from screens.':b.note,b.id)
  else if(m===b.end)add('end'+b.id,b.name+' · Completed?','Check in when you’re ready.',b.id)
 }
 if(m===p.recap&&!quiet){
  const left=list.filter(b=>!b.optional&&!done(d,b.id)).map(b=>b.id==='push'?'Git Push':b.name)
  if(!done(d,'am')||!done(d,'pm'))left.push('Quran')
  const w=week(shift(date,1))
  add('recap','Evening recap',(left.length?left.join(' + ')+' pending.':'All done.')+(w<0?' Roadmap complete.':' Tomorrow · W'+(w+1)+' '+p.weeks[w].target))
 }
 return events
}
