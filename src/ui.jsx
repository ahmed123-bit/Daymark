import React from 'react'
import {Check,Sunrise,BookOpen,CodeXml,Sun,PanelsTopLeft,SunMedium,Dumbbell,Sunset,GitBranch,Moon,Clock3} from 'lucide-react'
import {time,minutes} from './model'
export const icons={fajr:Sunrise,learn:BookOpen,practice:CodeXml,zuhr:Sun,build:PanelsTopLeft,asr:SunMedium,gym:Dumbbell,maghrib:Sunset,push:GitBranch,isha:Moon}
export function Tick({on,toggle,label,green}){
 return <button className={'tick '+(on?'checked ':'')+(green?'green':'')} aria-label={label} aria-pressed={on} onClick={toggle}><span>{on&&<Check size={16} strokeWidth={3}/>}</span></button>
}
export function Clock({value,set,label}){
 return <label>{label}<input aria-label={label} type="time" value={time(value)} onChange={e=>e.target.value&&set(minutes(e.target.value))}/></label>
}
export function Bar({value,max}){
 return <div className="bar" role="progressbar" aria-label="Progress" aria-valuenow={Math.min(max,value)} aria-valuemin={0} aria-valuemax={max}><i style={{width:Math.min(100,value/max*100)+'%'}}/></div>
}
export function Peaks(){
 // Layered contours following three ridgelines
 const ridges=[[102,103,89,82,78,64,68,55,48,60,59,70,77,66,55,59,52],
 [138,128,121,105,106,92,86,81,70,74,56,41,25,37,49,58,64],
 [150,149,142,130,121,122,104,98,96,86,83,79,72,70,59,48,36]]
 return <svg className="peaks" aria-hidden="true" viewBox="0 0 240 150">
 <circle fill="#2451ff" cx="110" cy="39" r="20"/>
 {ridges.map((ridge,i)=><g key={i}>
 <polygon points={'0,170 '+ridge.map((y,j)=>[j*15,y].join(',')).join(' ')+' 240,170'} fill={['#fff','#f4f6ff','#e3eaff'][i]}/>
 {Array.from({length:50},(_,n)=><polyline key={n} fill="none" stroke="#2451ff" opacity={.34+i*.26} strokeWidth={.8+i*.14} points={ridge.map((y,j)=>[j*15+Math.sin(j*.9+n*.15)*n*.25,y+n*(3.3-i*.55)+Math.sin(j+n*.2)*n*.25].join(',')).join(' ')}/>)}</g>)}
 <path d="M180 25V4l14 4-14 5" stroke="#141413" fill="#141413" strokeWidth="1.6"/></svg>
}
