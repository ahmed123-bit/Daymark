import React from 'react'
import {Check,ChevronLeft,ChevronRight,SlidersHorizontal,Clock3,ArrowUpRight} from 'lucide-react'
import {icons,Tick,Bar,Peaks as Landscape} from './ui'
const Peaks=React.memo(Landscape)
import {key,local,shift,dayNo,week,weekday,time,minutes,duration,schedule,done,progress,targets,pad} from './model'
import {deen} from './data/roadmap'
export default function Today({date,setDate,p,d,edit,now,go}){
 const real=key(now),live=date===real,m=live?minutes(now.toTimeString()):0,n=dayNo(date),w=week(date)
 if(date<real&&d.snapshot)p={...p,blocks:d.snapshot}
 const list=schedule(p,d,date),a=progress(p,d,date)
 const open=list.filter(b=>!b.optional&&!d.log?.[b.id])
 const focus=open.find(b=>b.at<=m&&m<b.end)||open.find(b=>b.at>m)||open[0]
 const active=focus&&live&&focus.at<=m&&focus.end>m
 const toggle=id=>{edit(day=>{day.log??={};day.log[id]=done(day,id)?'':'done';if(day.later)delete day.later[id]});navigator.vibrate?.(12)}
 const tick=(id,name,green=false)=><Tick label={name} green={green} on={done(d,id)} toggle={()=>toggle(id)}/>
 const move=offset=>setDate(shift(date,offset))
 const gym=p.gym[weekday(date)]
 return <>
 <div className="line heading"><div><small>{n<1?'STARTS DEC 21':n>90?'AFTER DAY 90':'DAY '+pad(n)+' / 90'} · {w<0?'FINISHED':'WEEK '+pad(w+1)}</small>
 <h1>{live?'Today':local(date).toLocaleDateString('en-US',{weekday:'long'})}</h1></div>
 <div className="line"><button aria-label="Previous day" onClick={()=>move(-1)}><ChevronLeft/></button><button className="date" onClick={()=>setDate(real)} title="Return to today">{local(date).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</button><button aria-label="Next day" onClick={()=>move(1)}><ChevronRight/></button></div></div>
 <div className="week grid grid-cols-7">{Array.from({length:7},(_,i)=>{
 let k=shift(date,i-weekday(date))
 return <button key={k} aria-pressed={k===date} onClick={()=>setDate(k)}><span>{'Mon Tue Wed Thu Fri Sat Sun'.split(' ')[i]}</span>{local(k).getDate()}</button>})}</div>
 <section className="hero card"><Peaks/>
 <small><i className="dot"/>{d.bad?'BAD DAY MODE':active?'NOW':focus&&focus.at>m?'UP NEXT':focus?'CHECK IN':'WIND DOWN'}</small>
 <h2>{focus?.name??(a.success?'Day complete':'Time to reflect')}</h2>
 {focus?<><div className="metric"><Clock3 size={15}/>{time(focus.at)} – {time(focus.end)} · {active?duration(focus.end-m)+' left':duration(focus.min)}</div>
 <p>{focus.id==='gym'?gym[0]+' · '+gym[1]:focus.note}</p>
 <button className="primary" onClick={()=>toggle(focus.id)}><Check size={18}/> Mark done</button></>:<p>{a.success?'You showed up today. Enjoy the rest.':'Review your recitation and hours below.'}</p>}</section>
 <div className="momentum"><div className="line"><b>{a.success?'Daily goal met':a.count+' of '+a.max+' check-ins'}</b><code>{+a.total.toFixed(2)} / {d.bad?0.5:5}h coding</code></div><Bar value={a.count} max={a.max}/></div>
 <div className="line"><h2>Daily timeline</h2><button className="text" onClick={()=>go(2)}><SlidersHorizontal size={16}/> Edit</button></div>
 {!p.configured&&<button className="hint" onClick={()=>go(2)}>Sample times · Set your Namaz times <ArrowUpRight size={17}/></button>}
 <div className="card rows">{list.map(b=>{
 const Icon=icons[b.id]||Clock3,on=done(d,b.id),current=b===focus
 return <React.Fragment key={b.id}><div className={'blockrow '+(current?'current ':'')+(on?'complete':'')}>
 <code>{time(b.at)}</code><span className="symbol"><Icon size={19}/></span>
 <div><b>{b.name}</b><p>{duration(b.min)}{b.prayer?' · Screen off':b.id==='gym'?' · '+gym[0]:b.id==='push'?' · Git Push':''}{b.optional?' · Optional':''}{d.log?.[b.id]==='skip'?' · Skipped':''}{b.conflict?' · Check timing':''}</p></div>
 {tick(b.id,b.name,b.prayer)}</div></React.Fragment>})}</div>
 <h2>Quran recitation</h2><div className="card rows">{deen.map((v,i)=><div key={v} className="line"><b>{v}</b>{tick(i?'pm':'am',v,true)}</div>)}</div>
 <h2>Coding hours</h2><div className="card pad"><p>Check-ins log planned hours. Enter actual hours to override.</p><div className="grid grid-cols-3 gap-3">{['Learn','Practice','Build'].map((label,i)=><label key={i}>{label}<input type="number" min="0" max="24" step="any" value={d.hours?.[i]??''} placeholder={String(a.hours[i])} onChange={e=>{let v=e.target.value;edit(day=>{day.hours??={};if(!v)delete day.hours[i];else day.hours[i]=Math.min(24,Math.max(0,+v))})}}/>Goal {targets(date)[i]}h</label>)}</div></div>
 {w>=0&&<button className="hint" onClick={()=>go(1)}>Week {w+1} · {p.weeks[w].name}<ArrowUpRight/></button>}
 </>
}
