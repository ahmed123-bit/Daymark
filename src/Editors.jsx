import React,{useState} from 'react'
import {ChevronUp,ChevronDown,Trash2,Plus,Pencil,Check} from 'lucide-react'
import {Clock,Bar,Tick} from './ui'
import {months,defaults,baseline} from './data/roadmap'
import {valid,weekday,schedule,time,week} from './model'
import {supported,allowed,show} from './notifications'
function Field({label,value,set,num=false}){
 return <label>{label}<input type={num?'number':'text'} min={num?1:undefined} max={num?1439:undefined} value={value} onChange={e=>set(num?Math.max(1,Math.min(1439,Math.floor(+e.target.value))):e.target.value)}/></label>
}
function Toggle({label,value,set}){
 return <label className="line toggle">{label}<input type="checkbox" checked={!!value} onChange={e=>set(e.target.checked)}/></label>
}
export function Roadmap({s,save,date}){
 const [editing,set]=useState(false)
 return <><div className="line"><h1>Roadmap</h1><button className="text" onClick={()=>set(!editing)}>{editing?<Check/>:<Pencil/>}{editing?'Finish':'Edit'}</button></div>
 <div className="card pad"><small>21 DEC 2026 — 20 MAR 2027</small><h2>{s.milestones.length} of 12 milestones</h2><Bar value={s.milestones.length} max={12}/><p>8+ live projects · 450 hours of coding</p><p>Keep tutorials to 35% or less. Spend 65% or more writing code, debugging and building.</p><details><summary>Starting point</summary><p>{baseline}</p></details></div>
 {months.map(([title,h],i)=><section key={title}><small>MONTH 0{i+1}</small><h2>{title}</h2><p>Learn {h[0]}h · Practice {h[1]}h · Build {h[2]}h</p>
 <div className="card rows">{s.plan.weeks.slice(i*4,i*4+4).map((w,j)=>{
 let n=i*4+j,on=s.milestones.includes(n)
 return <div className="milestone" key={n}><Tick label={'Week '+(n+1)} on={on} toggle={()=>save(t=>{t.milestones=on?t.milestones.filter(x=>x!==n):[...t.milestones,n]})}/>
 <div><small>W{n+1} · {w.dates}{week(date)===n?' · Selected':''}</small>
 {editing?['name','target','focus'].map(k=><Field key={k} label={k} value={w[k]} set={v=>save(t=>t.plan.weeks[n][k]=v)}/>):<><h3>{w.name}</h3><p>{w.target}</p><p>{w.focus}</p></>}</div></div>
 })}</div></section>)}</>
}
export function Routine({s,p,d,edit,date,save,alerts,banner}){
 const change=fn=>save(t=>fn(t.plan))
 const rows=schedule(p,{},date)
 const update=(i,k,v)=>change(a=>a.blocks[i][k]=v)
 function move(i,delta){change(a=>{
  const list=a.blocks
  list.splice(i+delta,0,...list.splice(i,1))
 })}
 const [message,msg]=useState('')
 async function test(){
  const event={title:'Daymark test',body:'Your reminder is ready.',token:'test'}
  banner(event)
  try{await show(event);msg('Test sent. Check your notification center.')}catch{msg('In-app test shown. System notifications are unavailable.')}
 }
 async function restore(e){
  const file=e.target.files[0];e.target.value=''
  if(!file)return
  try{const data=JSON.parse(await file.text())
   if(!valid(data))throw Error()
   if(confirm('Replace your schedule and history with this backup?'))save(t=>Object.assign(t,data))
  }catch{alert('Choose a valid Daymark JSON backup. Your data is unchanged.')}
 }
 return <><h1>Routine</h1>
 <div className="card pad"><Toggle label={'Bad Day Mode · '+date} value={d.bad} set={v=>edit(day=>day.bad=v)}/><p>30 minutes of practice, Namaz, Quran and your workout or Sunday walk. Other coding blocks become optional.</p></div>
 <h2>Prayer anchors</h2><div className="card pad"><p>{p.configured?'Times use your device clock.':'These are examples. Set your local prayer times before enabling reminders.'} Step away from screens for 10–15 minutes at each azan.</p>
 <div className="grid grid-cols-2 gap-3">{p.blocks.map((b,i)=>b.prayer&&<Clock key={b.id} label={b.name} value={b.at} set={v=>update(i,'at',v)}/>)}</div>
 <button className="text" onClick={()=>change(a=>a.configured=true)}>{p.configured?'✓ Saved automatically':'Confirm prayer times'}</button>
 <p>After Fajr, read 2–4 pages or half a para with translation for 15–20 minutes. After Isha, read a short surah or last rukoo for 5–10 minutes.</p></div>
 <h2>Edit timeline</h2><p>Expand a block to edit. Automatic starts follow the previous block. Fixed times stay in place. Changes save as you type.</p>
 {rows.some(b=>b.conflict)&&<p role="alert">Timing conflict. Adjust fixed times or durations marked below.</p>}
 <div className="card rows">{p.blocks.map((b,i)=><details key={b.id}><summary><code>{time(rows[i].at)}</code> {b.name} {rows[i].conflict?' • Overlap / next day':''}</summary>
 <Field label="Block name" value={b.name} set={v=>update(i,'name',v)}/>
 <Field label="Minutes" num value={b.min} set={v=>update(i,'min',v)}/>
 {!b.prayer&&<Toggle label="Follow previous block" value={b.at===null} set={v=>update(i,'at',v?null:rows[i].at%1440)}/>}
 {b.at!==null&&<Clock label="Start time" value={b.at} set={v=>update(i,'at',v)}/>}
 <Field label="Reminder text" value={b.note} set={v=>update(i,'note',v)}/>
 {!b.prayer&&<label>Log hours as<select value={b.category??''} onChange={e=>update(i,'category',e.target.value===''?null:+e.target.value)}><option value="">No coding hours</option><option value="0">Learn</option><option value="1">Practice</option><option value="2">Build</option></select></label>}
 <Toggle label="Block reminders" value={b.notify} set={v=>update(i,'notify',v)}/>
 <div className="line"><button disabled={!i} onClick={()=>move(i,-1)}><ChevronUp/>Up</button><button disabled={i===rows.length-1} onClick={()=>move(i,1)}><ChevronDown/>Down</button><button aria-label={'Delete '+b.name} onClick={()=>confirm('Remove '+b.name+'?')&&change(a=>a.blocks.splice(i,1))}><Trash2/></button></div></details>)}
 <button className="text" onClick={()=>change(a=>a.blocks.push({id:crypto.randomUUID(),name:'New block',at:null,min:30,prayer:false,category:null,note:'',notify:true}))}><Plus/> Add block</button></div>
 <h2>Gym split</h2><div className="card rows">{p.gym.map((g,i)=><details key={i}><summary>{'Mon Tue Wed Thu Fri Sat Sun'.split(' ')[i]} · {g[0]} · {g[2]}m</summary><p>{g[1]}</p>{g.map((v,j)=><Field key={j} label={['Workout','Exercises','Target minutes'][j]} value={v} num={j===2} set={val=>change(a=>a.gym[i][j]=val)}/>)}</details>)}</div>
 <h2 id="alerts">Reminders</h2><div className="card pad">
 <Toggle label="Enable reminders" value={p.enabled} set={v=>change(a=>a.enabled=v)}/>
 <p>Keep Daymark open for scheduled alerts. Sleep and Maghrib family time mute non-prayer alerts. Suspended or closed apps can miss reminders.</p>
 <p>{allowed()?'System permission granted.':'In-app banners available.'} {!p.configured&&'Confirm prayer times to start.'}</p>
 {supported()&&!allowed()&&<button className="primary" onClick={async()=>{const status=await Notification.requestPermission();msg(status==='granted'?'Permission granted.':'Use browser settings to allow alerts.')}}>Allow notifications</button>}
 <button className="text" onClick={test}>Send test alert</button><p role="status">{message}</p>
 {['recap','sleep','wake'].map((k,i)=><Clock key={k} label={['Evening recap','Quiet from','Quiet until'][i]} value={p[k]} set={v=>change(a=>a[k]=v)}/>)}</div>
 <h2>Data & backup</h2><div className="card pad"><p>Stored on this device. Export regularly, especially before clearing browser data.</p>
 <a className="text" download={'daymark-'+date+'.json'} href={'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(s))}>Export JSON</a>
 <label>Import JSON<input type="file" accept=".json" onChange={restore}/></label>
 <button onClick={()=>confirm('Restore the PDF schedule, projects and settings? Your logged days and milestone checks will stay.')&&change(a=>Object.assign(a,structuredClone(defaults)))}>Reset to PDF Default</button></div></>
}
