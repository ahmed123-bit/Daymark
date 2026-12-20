import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {CalendarDays,Map,Repeat2,ChartNoAxesColumn,Bell,X} from 'lucide-react'
import Today from './Today'
import {Routine,Roadmap} from './Editors'
import Stats from './Stats'
import {initial,key} from './model'
import {due,show} from './notifications'
import './fonts.css'
import './style.css'

const pages=[Today,Roadmap,Routine,Stats],icons=[CalendarDays,Map,Repeat2,ChartNoAxesColumn]
if('serviceWorker'in navigator&&import.meta.env.PROD)navigator.serviceWorker.register('/sw.js').catch(console.error)
function App({db,state}){
 const [s,set]=useState(state),[now,tick]=useState(new Date()),[selected,setDate]=useState(null),[tab,choose]=useState(0),[events,queue]=useState([]),[error,warn]=useState('')
 const date=selected||key(now),p=s.plan,d=s.days[date]||{}
 const pending=React.useRef(0)
 function save(fn,optimistic=true){
  pending.current++
  if(optimistic){
   const copy=structuredClone(s)
   fn(copy)
   set(copy)
  }
  db(t=>{fn(t);return t}).then(t=>{
   if(!--pending.current)set(t)
  }).catch(()=>{pending.current--;warn('Save failed. Export a backup and check device storage.')})
 }
 function edit(fn){save(t=>{const day=t.days[date]??={};fn(day);day.snapshot=t.plan.blocks})}
 function go(i,alerts=false){
  choose(i)
  if(!i)setDate(null)
  requestAnimationFrame(()=>alerts?document.getElementById('alerts')?.scrollIntoView():window.scrollTo(0,0))
 }
 function banner(item){queue(q=>[item,...q.filter(x=>x.token!==item.token)])}
 useEffect(()=>{
  const timer=setInterval(()=>tick(new Date()),5000)
  const refresh=()=>{tick(new Date());db().then(t=>{if(!pending.current)set(t)})}
  const c=window.BroadcastChannel?new BroadcastChannel('daymark'):null
  if(c)c.onmessage=refresh
  window.addEventListener('focus',refresh)
  navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.title)banner(e.data);refresh()})
  return ()=>{clearInterval(timer);c?.close();window.removeEventListener('focus',refresh)}
 },[])
 useEffect(()=>{
  if(!p.enabled||!p.configured)return
  const items=due(s,now)
  if(!items.length)return
  save(t=>{
   for(const item of items){
    const day=t.days[item.date]??={}
    day.sent??={}
    if(day.sent[item.token])continue
    day.sent[item.token]=true
    day.snapshot=t.plan.blocks
    banner(item);show(item).catch(()=>{})
   }
  },false)
 },[now,p.enabled,p.configured])
 const Page=pages[tab]
 const event=events.find(e=>!e.id||(!s.days[e.date]?.log?.[e.id]&&key(now)===e.date))
 function answer(action){
  if(action)save(t=>{self.respond(t,event,action);t.days[event.date].snapshot=t.plan.blocks})
  queue(q=>q.filter(x=>x!==event))
 }
 return <><header className="line"><button className="brand" onClick={()=>go(0)}><img src="/192.png" alt="" width="32" height="32"/>Daymark</button><button aria-label="Reminder settings" className="bell" onClick={()=>go(2,true)}><Bell size={20}/>{p.enabled&&<i className="dot"/>}</button></header>
 {error&&<p role="alert">{error}</p>}
 {event&&<aside role="status" className="card pad"><div className="line"><b>{event.title}</b><button aria-label="Dismiss" onClick={()=>answer()}><X/></button></div><p>{event.body}</p>{event.id&&<div className="line">{['done','later','skip'].map((v,i)=><button key={v} className="text" onClick={()=>answer(v)}>{['Done','Snooze 15m','Skip'][i]}</button>)}</div>}</aside>}
 <main><Page {...{s,p,d,save,date,setDate,now,edit,go,banner}}/></main>
 <nav aria-label="Main">{icons.map((Icon,i)=><button key={i} aria-current={i===tab?'page':undefined} onClick={()=>go(i)}><Icon size={22}/>{['Today','Roadmap','Routine','Stats'][i]}</button>)}</nav></>
}
const root=createRoot(document.getElementById('root'))
async function start(){
 const db=await self.dayDB
 const state=await db()||await db(initial)
 root.render(<App db={db} state={state}/>)
}
start().catch(()=>root.render(<p>Daymark needs local storage. Allow site data and reload.</p>))
