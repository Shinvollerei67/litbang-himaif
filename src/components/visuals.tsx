"use client";

import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { attendance, attendanceRate, attendanceRows, decimal, pct, registrations, verified } from "@/lib/research";

export function Reveal({children}:{children:ReactNode}) {
  const reduce = useReducedMotion();
  return <motion.div className="reveal" initial={{y:8}} whileInView={{y:0}}
    viewport={{once:true}} transition={{duration:reduce?0:0.32}}>{children}</motion.div>;
}

export function ChartIn({children}:{children:ReactNode}) {
  const reduce = useReducedMotion();
  return <motion.div className="chart-in" initial={{clipPath:"inset(0 100% 0 0)"}}
    animate={{clipPath:"inset(0 0% 0 0)"}} transition={{duration:reduce?0:0.5,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}

// Roll only the final digits into place; intermediate numbers aren't observations.
export function NumberRoll({value}:{value:number}) {
  const reduce = useReducedMotion();
  const label = Number.isInteger(value) ? String(value) : decimal(value);
  return <span className="digits" key={label}><span className="sr-only">{label}</span>
    {[...label].map((digit,i)=><motion.span key={i} aria-hidden initial={{y:"80%",opacity:0}}
      animate={{y:0,opacity:1}} transition={{duration:reduce?0:0.4,delay:reduce?0:0.04*i,ease:[0.22,1,0.36,1]}}>{digit}</motion.span>)}
  </span>;
}

export function Heading({title,children}:{title:string;children:ReactNode}) {
  return <div className="intro"><div><h1>{title}</h1><p>{children}</p></div></div>;
}
export function Jump({to,label}:{to:string;label:string}) {
  return <a className="jump" href={`#${to}`} title={label} aria-label={label}><ArrowUpRight/></a>;
}
export function Bars({values}:{values:Record<string,number>}) {
  const max = Math.max(...Object.values(values));
  return <ChartIn><div className="bars">{Object.entries(values).map(([name,value])=>
    <div key={name}><div className="between"><span>{name}</span><b>{value}</b></div>
      <div className="track"><i style={{width:`${value/max*100}%`}}/></div>
    </div>)}</div></ChartIn>;
}
export function Funnel() {
  return <ChartIn><div className="funnel">
    {([["Pendaftaran",registrations],["Hadir menurut presensi",attendance.present],["Umpan balik terhubung hadir",verified]] as const).map(([label,n])=>
      <div key={label}><div className="between"><span>{label}</span><b>{n} <small>{pct(n,registrations)}</small></b></div>
        <div className="track"><i style={{width:`${100*n/registrations}%`}}/></div>
      </div>)}
  </div></ChartIn>;
}
export function Donut() {
  const stripe = useId();
  const [selected,setSelected] = useState(0);
  const arc = 100*attendance.present/attendanceRows;
  const options = [["Hadir",attendance.present,attendanceRate],["Tidak hadir",attendance.absent,pct(attendance.absent,attendanceRows)]] as const;
  return <div className="donut-body">
    <div className="donut">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs><pattern id={stripe} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="var(--surface)"/>
          <path d="M-1 1L1 -1M0 5L5 0M4 6L6 4" stroke="var(--stripe)" strokeWidth="1.6"/>
        </pattern></defs>
        {options.map(([label],i)=><circle key={label} cx="100" cy="100" r="81" fill="none" pathLength="100"
          stroke={i?`url(#${stripe})`:"var(--fg)"} strokeWidth={selected===i?35:32}
          strokeDasharray={`${(i?100-arc:arc)-0.65} 100`} strokeDashoffset={i?-arc-0.325:-0.325}
          transform="rotate(-90 100 100)" onPointerEnter={()=>setSelected(i)} onClick={()=>setSelected(i)}/>)}
      </svg>
      <div aria-live="polite"><b>{options[selected][2]}</b><small>{options[selected][0]}</small></div>
    </div>
    <div className="legend-list">{options.map(([label,n,percent],i)=>
      <button key={label} aria-pressed={i===selected} onFocus={()=>setSelected(i)} onClick={()=>setSelected(i)} onMouseEnter={()=>setSelected(i)}>
        <i className={i?"hatched":""}/>{label}<b>{n}</b><span>{percent}</span>
      </button>)}</div>
  </div>;
}
