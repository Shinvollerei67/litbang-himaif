"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import {
  ArrowDownToLine, BookOpen, ChartColumn, Check, ChevronDown, ChevronRight,
  ClipboardCheck, FileSpreadsheet, Goal, LayoutGrid, Lightbulb, Menu,
  MessagesSquare, Monitor, Moon, PanelLeft, Presentation, Printer, ScanLine,
  SlidersHorizontal, Sun, Users, X,
} from "lucide-react";
import { aggregateCsv } from "@/lib/research";
import { Overview, Audience, Attendance, Feedback } from "./analysis";
import { Findings, Statistics, Strategy, Simulator, Audit, Method, PrintReport } from "./report";
import { Slides } from "./slides";
import { OfflineStatus } from "./offline-status";

const routes = {
  overview: ["Ringkasan", LayoutGrid, Overview],
  audience: ["Audiens", Users, Audience],
  attendance: ["Kehadiran", ClipboardCheck, Attendance],
  feedback: ["Umpan balik", MessagesSquare, Feedback],
  findings: ["Temuan riset", Lightbulb, Findings],
  statistics: ["Statistik", ChartColumn, Statistics],
  strategy: ["Strategi 2027", Goal, Strategy],
  simulator: ["Simulator KPI", SlidersHorizontal, Simulator],
  audit: ["Audit data", ScanLine, Audit],
  method: ["Metodologi", BookOpen, Method],
} as const;
type Route = keyof typeof routes;
const sections: [string,Route[]][] = [
  ["Evaluasi", ["overview","audience","attendance","feedback"]],
  ["Analisis", ["findings","statistics","strategy","simulator"]],
  ["Riset", ["audit","method"]],
];
function current(): Route {
  const key = location.hash.slice(1);
  return Object.hasOwn(routes,key) ? key as Route : "overview";
}
function subscribe(listener: () => void) {
  window.addEventListener("hashchange",listener);
  return () => window.removeEventListener("hashchange",listener);
}

function Navigation({active, close}: {active: Route; close?: () => void}) {
  return <>
    <div className="brand">
      <a href="#overview" aria-label="Shin Vollerei — Ringkasan" onClick={close}>
        <Image src="/shin-vollerei.webp" alt="" width={40} height={40} unoptimized/>
        <span>Shin Vollerei</span>
      </a>
      {close && <button className="icon" onClick={close} aria-label="Tutup menu"><X/></button>}
    </div>
    <nav aria-label="Navigasi riset">
      {sections.map(([group,items]) => <div key={group}>
        <p>{group}</p>
        {items.map(key => {
          const [label,Icon] = routes[key];
          return <a key={key} href={`#${key}`} aria-label={label} title={label}
            aria-current={active===key ? "page" : undefined} onClick={close}>
            {active===key && <motion.i layoutId={close ? "drawer-link" : "sidebar-link"} transition={{duration:0.24}}/>}
            <Icon/><span>{label}</span>
          </a>;
        })}
      </div>)}
    </nav>
    <div className="identity">
      <Image src="/logo-himaif.webp" alt="" width={36} height={36} unoptimized/>
      <div><b>HIMAIF UBSI</b><small>Divisi Litbang 2027</small></div>
    </div>
  </>;
}

function download() {
  const url = URL.createObjectURL(new Blob([aggregateCsv()],{type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "litbang_agregat_2026.csv";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}

function Actions() {
  const {theme,setTheme} = useTheme();
  const [panel,setPanel] = useState<"theme"|"export"|null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!panel) return;
    function outside(event: Event) {
      if(!ref.current?.contains(event.target as Node)) setPanel(null);
    }
    function escape(event: KeyboardEvent) {
      if(event.key==="Escape") {
        ref.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
        setPanel(null);
      }
    }
    document.addEventListener("pointerdown",outside);
    document.addEventListener("focusin",outside);
    document.addEventListener("keydown",escape);
    return ()=>{
      document.removeEventListener("pointerdown",outside);
      document.removeEventListener("focusin",outside);
      document.removeEventListener("keydown",escape);
    };
  },[panel]);
  function finish() {
    ref.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
    setPanel(null);
  }
  return <div className="actions" ref={ref}>
    <div className="relative">
      <button aria-label="Tema" title="Tema" className="icon" aria-expanded={panel==="theme"} onClick={()=>setPanel(panel==="theme"?null:"theme")}>
        <Sun className="light-icon"/><Moon className="dark-icon"/>
      </button>
      {panel==="theme" && <div className="popup themes">
        {([["light",Sun,"Terang"],["dark",Moon,"Gelap"],["system",Monitor,"Sistem"]] as const).map(([value,Icon,label])=>
          <button key={value} aria-pressed={theme===value} onClick={()=>{setTheme(value);finish();}}>
            <Icon/>{label}{theme===value && <Check className="ml-auto"/>}
          </button>)}
      </div>}
    </div>
    <div className="relative">
      <button aria-label="Ekspor" title="Ekspor" className="btn" aria-expanded={panel==="export"} onClick={()=>setPanel(panel==="export"?null:"export")}>
        <ArrowDownToLine/><span>Ekspor</span><ChevronDown className="chevron"/>
      </button>
      {panel==="export" && <div className="popup">
        <button onClick={()=>{finish(); download();}}><FileSpreadsheet/>Unduh CSV agregat</button>
        <button onClick={()=>{finish(); window.print();}}><Printer/>Cetak / Simpan PDF</button>
      </div>}
    </div>
  </div>;
}

function Workspace() {
  const active = useSyncExternalStore<Route>(subscribe,current,()=>"overview");
  const [title,,View] = routes[active];
  const [collapsed,setCollapsed] = useState(false);
  const [slides,setSlides] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const present = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(()=>{
    document.title = `${title} · Litbang Intelligence`;
    window.scrollTo(0,0);
    if(location.hash) main.current?.focus({preventScroll:true});
  },[title]);
  useEffect(()=>{
    const resize = () => {if(window.innerWidth>=960) drawer.current?.close();};
    window.addEventListener("resize",resize);
    return ()=>window.removeEventListener("resize",resize);
  },[]);
  return <>
    <div className={`app ${collapsed?"compact":""}`}>
      <a className="skip" href="#content" onClick={e=>{e.preventDefault();main.current?.focus();}}>Lewati navigasi</a>
      <aside><Navigation active={active}/></aside>
      <dialog aria-label="Menu utama" className="drawer" ref={drawer} onClick={e=>{if(e.clientX>e.currentTarget.getBoundingClientRect().right)e.currentTarget.close();}}>
        <Navigation active={active} close={()=>drawer.current?.close()}/>
      </dialog>
      <header className="toolbar">
        <button className="icon desktop" aria-label={collapsed?"Perluas navigasi":"Ciutkan navigasi"} aria-expanded={!collapsed} onClick={()=>setCollapsed(v=>!v)}><PanelLeft/></button>
        <button className="icon mobile" aria-label="Buka menu" onClick={()=>drawer.current?.showModal()}><Menu/></button>
        <div className="location">
          <div className="crumb"><span>Litbang Intelligence</span><ChevronRight/><b>{title}</b></div>
          {process.env.NODE_ENV==="production" && <OfflineStatus/>}
        </div>
        <Actions/>
        <button ref={present} className="btn primary" aria-label="Presentasi" onClick={()=>setSlides(true)}><Presentation/><span>Presentasi</span></button>
      </header>
      <main ref={main} id="content" tabIndex={-1} aria-label={title}>
        <motion.div key={active} initial={{y:6}} animate={{y:0}} transition={{duration:reduced?0:0.28,ease:"easeOut"}}>
          <View/>
        </motion.div>
      </main>
    </div>
    {slides && <Slides close={()=>{setSlides(false);present.current?.focus();}}/>}
    <PrintReport/>
  </>;
}

export default function Dashboard() {
  return <MotionConfig reducedMotion="user"><Workspace/></MotionConfig>;
}
