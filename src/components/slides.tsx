"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Maximize, Minimize, NotebookPen, X } from "lucide-react";
import { attendanceRate, ratings, mean, score, scenario } from "@/lib/research";
import { Donut, Funnel } from "./visuals";

const deck = [
  {
    time:"00:00", label:"Pembuka", title:"Seminar Flutter Experience 2026",
    body:"Dari pendaftaran hingga evaluasi: apa yang perlu diperbaiki HIMAIF pada 2027?",
    notes:"Saya membandingkan tiga tab sumber dengan bantuan alat analisis. Saya memakai presensi untuk angka resmi, lalu mencocokkan data secara unik untuk melihat segmen peserta dan penilaian. Tujuannya mencari perbaikan yang bisa kita ukur.",
  },
  {
    time:"00:30", label:"Kehadiran", title:`${attendanceRate} tercatat hadir`,
    body:"26 dari 93 tercatat tidak hadir. Minta konfirmasi ulang pada H-3 dan H-1, lalu tanyakan alasan absen.",
    notes:"Daftar hadir mencatat 67 hadir dan 26 tidak hadir. Kita belum tahu penyebabnya. Hanya 86 pendaftaran yang cocok secara unik dengan presensi, jadi tujuh sisanya tidak saya golongkan sebagai absen saat membandingkan segmen.",
  },
  {
    time:"01:10", label:"Audiens", title:"Semester 2 mendominasi pendaftaran UBSI",
    body:"Mulai dengan materi dasar, lalu praktik terpandu. Tanyakan pengalaman Flutter sebelum acara.",
    notes:"Sebanyak 48 dari 66 mahasiswa UBSI berada di semester dua. Semester tidak otomatis menunjukkan kemampuan. Tingkat hadir dari tiga kampus terbesar relatif serupa. Kita tidak punya data jarak rumah atau alasan absen, jadi saya tidak menyimpulkan lokasi sebagai penyebab.",
  },
  {
    time:"01:50", label:"Umpan balik", title:"Pertahankan materi, perbaiki pengaturan waktu",
    body:"Dari 64 respons, 53 cocok dengan status hadir. Pada kelompok ini, kualitas materi tertinggi dan durasi terendah.",
    notes:"Lima respons cocok dengan status tidak hadir, tiga dengan presensi yang belum pasti, dan tiga tidak cocok dengan pendaftaran. Ini perlu rekonsiliasi. Selisih materi dan durasi 0,40 poin. Ada masukan soal susunan acara dan proyektor. Saya usulkan penjaga waktu, jeda 10 menit dan uji proyektor dari belakang.",
  },
  {
    time:"02:40", label:"Usulan 2027", title:"Satu ID untuk seluruh proses",
    body:"Hubungkan pendaftaran, presensi dan evaluasi. Uji target pada seminar berikutnya.",
    notes:"Saya mengusulkan ID terintegrasi, konfirmasi ulang dan pengelolaan waktu. Dengan 93 pendaftar, 85% berarti minimal 80 hadir, naik 13 dari 2026. Target kecocokan data minimal 98%. Ini usulan awal, bukan keputusan resmi. Kita perlu meninjau hasilnya untuk menilai apakah perbaikan berhasil.",
  },
];
function SlideVisual({index}:{index:number}) {
  if(index===0) return <Funnel/>;
  if(index===1) return <Donut/>;
  if(index===2) return <><strong>72,7%</strong><p>48 dari 66 mahasiswa UBSI</p><div className="track"><i style={{width:`${4800/66}%`}}/></div></>;
  const material = ratings.verified[1], duration = ratings.verified[8];
  const lines = index===3
    ? [["Kualitas materi",`${score(material)} / 5`,mean(material)/5],["Durasi",`${score(duration)} / 5`,mean(duration)/5]] as const
    : [[`Kehadiran · ${scenario(85).needed} dari 93`,"≥85%",0.85],["Kecocokan data","≥98%",0.98]] as const;
  return <div className="bars">{lines.map(([name,value,fraction])=><div key={name}>
    <div className="between"><span>{name}</span><b>{value}</b></div>
    <div className="track"><i style={{width:`${fraction*100}%`}}/></div>
  </div>)}</div>;
}

export function Slides({close}:{close:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<[number,number] | null>(null);
  const [index,setIndex] = useState(0);
  const [notes,setNotes] = useState(false);
  const [full,setFull] = useState(false);
  const [error,setError] = useState(false);
  const reduced = useReducedMotion();
  const slide = deck[index];
  useEffect(()=>{
    const el = dialog.current!;
    el.showModal();
    // Keep horizontal gestures in the deck without blocking vertical notes or pinch zoom.
    const preventHistorySwipe = (event: TouchEvent) => {
      if (!start.current || event.touches.length !== 1 || !event.cancelable) return;
      const [x,y] = start.current;
      const touch = event.touches[0];
      if (Math.abs(touch.clientX-x) > Math.abs(touch.clientY-y)*1.5) event.preventDefault();
    };
    el.addEventListener("touchmove",preventHistorySwipe,{passive:false});
    const sync = ()=>setFull(document.fullscreenElement===el.firstElementChild);
    document.addEventListener("fullscreenchange",sync);
    return ()=>{
      el.removeEventListener("touchmove",preventHistorySwipe);
      document.removeEventListener("fullscreenchange",sync);
      el.close();
    };
  },[]);
  async function toggleFull() {
    try {
      if(full) await document.exitFullscreen();
      else await dialog.current?.firstElementChild?.requestFullscreen();
    } catch {setError(true);}
  }
  function move(step:number) {
    setIndex(i=>Math.max(0,Math.min(deck.length-1,i+step)));
    dialog.current?.scrollTo(0,0);
    dialog.current?.firstElementChild?.scrollTo(0,0);
  }
  function finish() {
    if(full) void document.exitFullscreen();
    dialog.current?.close();
    close();
  }
  return <dialog className="slides" aria-label="Presentasi evaluasi" ref={dialog}
    onCancel={e=>{e.preventDefault();finish();}}
    onKeyDown={e=>{
      if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
        e.preventDefault();move(e.key==="ArrowRight"?1:-1);
      }
    }}
    onTouchStart={e=>{start.current=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;}}
    onTouchCancel={()=>{start.current=null;}}
    onTouchEnd={e=>{
      if(!start.current) return;
      const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];
      if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5) move(dx<0?1:-1);
      start.current=null;
    }}>
    <div className="slide-shell">
      <div className="between"><b>Litbang. <span>HIMAIF 2027</span></b>
        <div className="flex gap-2">
          <button className="icon" aria-label={full?"Keluar layar penuh":"Layar penuh"} title="Layar penuh" onClick={toggleFull}>{full?<Minimize/>:<Maximize/>}</button>
          <button className="icon" aria-label="Tutup presentasi" onClick={finish}><X/></button>
        </div>
      </div>
      {error&&<p role="status">Layar penuh tidak tersedia di peramban ini.</p>}
      <motion.div className="slide-body" aria-live="polite" key={index} initial={reduced?false:{x:12,opacity:0.4}}
        animate={{x:0,opacity:1}} transition={{duration:reduced?0:0.28}}>
        <div><span className="index">0{index+1} / {slide.label}</span><h2>{slide.title}</h2><p>{slide.body}</p></div>
        <div className="slide-viz"><SlideVisual index={index}/></div>
      </motion.div>
      {notes&&<div className="speaker"><b>{slide.time} · Catatan pembicara</b><p>{slide.notes}</p></div>}
      <div className="between">
        <button className="btn" onClick={()=>{
          setNotes(!notes);
          if(!notes) requestAnimationFrame(()=>dialog.current?.querySelector(".speaker")?.scrollIntoView({block:"nearest"}));
        }} aria-expanded={notes}><NotebookPen/>Catatan</button>
        <div className="controls"><button className="btn" disabled={!index} aria-label="Sebelumnya" onClick={()=>move(-1)}><ArrowLeft/></button>
          <span>{index+1} / {deck.length}</span>
          {index===deck.length-1?<button className="btn primary" onClick={finish}>Selesai</button>:<button className="btn primary" aria-label="Berikutnya" onClick={()=>move(1)}><ArrowRight/></button>}
        </div>
      </div>
      <div className="progress"><i style={{width:`${100*(index+1)/deck.length}%`}}/></div>
    </div>
  </dialog>;
}
