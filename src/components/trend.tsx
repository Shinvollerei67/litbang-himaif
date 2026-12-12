"use client";

import { useState } from "react";
import { AreaChart, Area, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { days } from "@/lib/research";

export default function Trend({cumulative}:{cumulative:boolean}) {
  const [narrow,setNarrow] = useState(true);
  return <ResponsiveContainer width="100%" height="100%" minWidth={0} onResize={w=>setNarrow(w<460)}>
    <AreaChart data={days} margin={{top:9,right:narrow?12:26,left:0,bottom:0}} accessibilityLayer
      title="Jumlah pendaftar per tanggal, 24 sampai 31 Juli 2026">
      <defs>
        <pattern id="ink" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="var(--secondary)"/>
          <path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="var(--lines)" strokeWidth="1"/>
        </pattern>
      </defs>
      <CartesianGrid vertical={false} stroke="var(--lines)" strokeDasharray="3 4"/>
      <XAxis dataKey="date" axisLine={false} tickLine={false} tickMargin={12} height={32} interval={0}
        tickFormatter={d=>narrow?d:`${d} Jul`} tick={{fill:"var(--muted)",fontSize:12}}/>
      <YAxis axisLine={false} tickLine={false} tickMargin={10} width={cumulative?40:34} domain={[0,cumulative?100:25]}
        ticks={cumulative?[0,20,40,60,80,100]:[0,5,10,15,20,25]} tick={{fill:"var(--muted)",fontSize:12}}/>
      <Tooltip cursor={{stroke:"var(--muted)",strokeDasharray:"4 3"}} isAnimationActive={false}
        content={({active,payload,label})=>active && payload?.length ?
          <div role="status" className="tip">{label} Juli 2026<b>{payload[0].value} pendaftar {cumulative?"kumulatif":""}</b></div> : null}/>
      <Area type="monotone" dataKey={cumulative?"cumulative":"daily"} stroke="var(--fg)" strokeWidth={2.4}
        fill="url(#ink)" fillOpacity={1} isAnimationActive={false}
        dot={{r:3.6,strokeWidth:2,fill:"var(--bg)"}} activeDot={{r:5,fill:"var(--fg)",stroke:"var(--bg)"}}/>
    </AreaChart>
  </ResponsiveContainer>;
}
