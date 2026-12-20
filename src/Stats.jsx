import React from 'react'
import {ChevronLeft,ChevronRight} from 'lucide-react'
import {progress,done,shift,weekday,local,key} from './model'
export default function Stats({s,date,setDate,now}){
 const monday=shift(date,-weekday(date))
 function info(k){
  const d=s.days[k]||{},plan={...s.plan,blocks:d.snapshot||s.plan.blocks}
  const prayers=plan.blocks.filter(b=>b.prayer)
  return {...progress(plan,d,k),marks:[done(d,'gym'),prayers.filter(b=>done(d,b.id)).length,done(d,'am')&&done(d,'pm'),done(d,'push')]}
 }
 const days=Array.from({length:7},(_,i)=>info(shift(monday,i)))
 const labels=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
 const sum=days.reduce((a,b)=>a+b.total,0)
 const peak=Math.max(5,...days.map(d=>d.total))
 function streak(test){
  let k=key(now),n=0
  if(!test(info(k)))k=shift(k,-1)
  while(s.days[k]&&test(info(k))){n++;k=shift(k,-1)}
  return n
 }
 return <><h1>Stats</h1><div className="line"><button aria-label="Previous week" onClick={()=>setDate(shift(date,-7))}><ChevronLeft/></button><b>Week of {local(monday).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</b><button aria-label="Next week" onClick={()=>setDate(shift(date,7))}><ChevronRight/></button></div>
 <div className="card pad"><small>WEEKLY CODING</small><h1>{+sum.toFixed(2)} / 35h</h1>
 <div className="chart">{days.map((d,i)=><div key={i}>{d.hours.map((h,j)=><i key={j} className={'bar'+j} style={{height:h/peak*100+'%'}}/>)}</div>)}</div>
 <div className="line">{labels.map(l=><code key={l}>{l}</code>)}</div>
 <div className="line">{['Learn','Practice','Build'].map((l,i)=><p key={l}><i className={'dot bar'+i}/>{l}</p>)}</div></div>
 <h2>Habit log</h2><p>Hours shown as Learn / Practice / Build. Sunday gym means a walk.</p>
 <div className="card tablewrap"><table><thead><tr>{['Day','L','P','B','Gym','Namaz','Quran','Git'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{days.map((d,i)=><tr key={i}><th>{labels[i]}</th>{d.hours.map((h,j)=><td key={j}>{h}</td>)}{d.marks.map((v,j)=><td key={j}>{j===1?v+'/5':v?'✓':'–'}</td>)}</tr>)}</tbody></table></div>
 <h2>Current streaks</h2><div className="card rows">{['Daily goal','Gym / walk','5 Namaz','Quran','Git push','Coding'].map((l,i)=><div key={l} className="line"><b>{l}</b><code>{streak(d=>i===0?d.success:i===2?d.marks[1]===5:i===5?d.total>=.5:d.marks[i-1])} days</code></div>)}</div></>
}
