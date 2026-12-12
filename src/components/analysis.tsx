"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowUpRight, CalendarDays, MessagesSquare, Users, UserRoundCheck, UserRoundX } from "lucide-react";
import {
  attendance, attendanceRate, attendanceRows, days, decimal, dimensions, labels, matched,
  mean, pct, ratings, registrations, scopes, score, segments, sum, themes, verified,
  type Dimension, type Scope,
} from "@/lib/research";
import { Bars, ChartIn, Donut, Funnel, Heading, Jump, NumberRoll, Reveal } from "./visuals";
import { findings } from "@/lib/findings";

const Trend = dynamic(()=>import("./trend"), {ssr:false});
const metrics = [
  ["Total pendaftar", Users, registrations, "24–31 Juli 2026", "audience"],
  ["Peserta hadir", UserRoundCheck, attendance.present, `${attendanceRate} dari daftar hadir`, "attendance"],
  ["Tidak hadir", UserRoundX, attendance.absent, `${pct(attendance.absent,attendanceRows)} dari daftar hadir`, "attendance"],
  ["Umpan balik", MessagesSquare, verified, `Dari ${attendance.present} peserta hadir`, "feedback"],
] as const;

function RegistrationTrend() {
  const [cumulative,setCumulative] = useState(false);
  return <section className="panel trend-panel">
    <div className="between">
      <h2>Tren pendaftaran<span className="month">Juli 2026</span></h2>
      <div className="switch" role="group" aria-label="Tampilan pendaftaran">
        {["Harian","Kumulatif"].map((name,i)=><button key={name} aria-pressed={cumulative===!!i}
          onClick={()=>setCumulative(!!i)}>{name}</button>)}
      </div>
    </div>
    <div className="plot">
      <ChartIn key={String(cumulative)}><Trend cumulative={cumulative}/></ChartIn>
    </div>
    <div className="sr-only" aria-live="polite">
      {days.map(d=>`${d.date} Juli: ${cumulative?d.cumulative:d.daily} pendaftar ${cumulative?"kumulatif":""}`).join("; ")}
    </div>
  </section>;
}

export function Overview() {
  return <>
    <div className="intro">
      <div><h1>Ringkasan evaluasi</h1><p>Seminar Flutter Experience 2026</p></div>
      <div className="date"><CalendarDays/>Diskusi · 13 Desember 2026</div>
    </div>
    <section aria-label="Indikator utama" className="metrics">
      {metrics.map(([name,Icon,n,detail,to])=><a key={name} href={`#${to}`}>
        <div><Icon/>{name}</div><strong><NumberRoll value={n}/></strong><small>{detail}</small>
      </a>)}
    </section>
    <div className="overview-charts">
      <RegistrationTrend/>
      <section className="panel">
        <div className="between"><h2>Status kehadiran</h2><Jump to="attendance" label="Lihat analisis kehadiran"/></div>
        <Donut/>
      </section>
    </div>
    <Reveal><section className="highlights">
      <div className="between"><h2>Temuan utama</h2><a className="text-link" href="#findings">Lihat semua <ArrowRight/></a></div>
      {findings.slice(0,3).map((f,i)=><a className="highlight" key={f.title} href={`#${f.to}`}>
        <span className="index">0{i+1}</span><b>{f.title}</b><span>{f.summary}</span><ArrowUpRight/>
      </a>)}
    </section></Reveal>
  </>;
}

function Breakdown({initial}:{initial:Dimension}) {
  const [dimension,setDimension] = useState(initial);
  const rows = segments(dimension);
  const total = sum(rows.map(r=>r.total));
  const max = Math.max(...rows.map(r=>r.total));
  return <section className="panel">
    <div className="between wrap">
      <h2>Segmentasi pendaftar</h2>
      <select aria-label="Kelompok pendaftar" value={dimension} onChange={e=>setDimension(e.target.value as Dimension)}>
        {Object.entries(dimensions).map(([key,name])=><option key={key} value={key}>{name}</option>)}
      </select>
    </div>
    <p className="note" aria-live="polite">{total} pendaftar {total===66?"mahasiswa UBSI":"dari semua kategori"} · {sum(rows.map(r=>r.matched))} cocok dengan presensi</p>
    <div className="key">{["Hadir","Tidak hadir","Belum cocok"].map((v,i)=><span key={v}><i className={`s${i}`}/>{v}</span>)}</div>
    <ChartIn key={dimension}><div className="segments" aria-hidden>
      {rows.map(r=><div key={r.name}><span>{r.name}</span>
        <div className="stack">{r.counts.map((v,i)=><i key={i} className={`s${i}`} style={{width:`${100*v/max}%`}}/>)}</div>
        <b>{r.total}</b></div>)}
    </div></ChartIn>
    <div className="table-window" tabIndex={0} role="region" aria-label="Rincian segmentasi">
      <table><thead><tr>{["Segmen","Daftar","Hadir","Tidak hadir","Belum cocok","Hadir / cocok"].map(t=><th key={t}>{t}</th>)}</tr></thead>
        <tbody>{rows.map(r=><tr key={r.name}><th scope="row">{r.name}{r.matched<5?" *":""}</th>
          <td>{r.total}</td><td>{r.present}</td><td>{r.absent}</td><td>{r.unresolved}</td><td>{r.rate}</td></tr>)}</tbody></table>
    </div>
    <p className="note">Persentase hadir memakai pasangan unik saja: hadir ÷ (hadir + tidak hadir). Status belum cocok tidak dihitung sebagai absen. {rows.some(r=>r.matched<5)&&"* Kurang dari 5 pasangan. Tanda (—) berarti belum ada pasangan unik."}</p>
  </section>;
}

export function Audience() {
  return <>
    <Heading title="Profil audiens">Siapa yang mendaftar ke Seminar Flutter Experience 2026?</Heading>
    <div className="summary">
      <div>Mahasiswa UBSI<b>{pct(66,registrations)}</b><small>66 dari 93 pendaftar</small></div>
      <div>Semester 2<b>{pct(48,66)}</b><small>48 dari 66 mahasiswa UBSI</small></div>
      <div>Informatika<b>{pct(38,66)}</b><small>38 dari 66 mahasiswa UBSI</small></div>
    </div>
    <Breakdown initial="cat"/>
    <section className="copy"><h2>Implikasi untuk materi</h2><p>Mayoritas pendaftar UBSI berada di semester 2. Tanyakan pengalaman Flutter sebelum acara, lalu siapkan pengantar singkat, demo dan latihan bertahap. Semester saja tidak menunjukkan kemampuan awal.</p></section>
    <RegistrationTrend/>
  </>;
}

export function Attendance() {
  return <>
    <Heading title="Analisis kehadiran">Daftar hadir mencatat {attendance.present} hadir dan {attendance.absent} tidak hadir dari {attendanceRows} baris.</Heading>
    <div className="split">
      <section className="panel"><h2>Partisipasi per tahap</h2><Funnel/><p className="note">Persentase di atas memakai 93 pendaftaran sebagai acuan. Cakupan umpan balik konservatif: {verified}/{attendance.present} ({pct(verified,attendance.present)}), bukan tingkat respons final.</p></section>
      <section className="panel"><h2>Presensi resmi</h2><Donut/></section>
    </div>
    <section className="copy"><h2>{matched} dari {registrations} pendaftaran cocok ({pct(matched,registrations)})</h2>
      <p>Perbandingan segmen memakai 61 pasangan hadir dan 25 pasangan tidak hadir. Tujuh pendaftaran belum punya pasangan unik sehingga total segmen berbeda dari presensi resmi.</p></section>
    <Breakdown initial="camp"/>
    <section className="copy"><h2>Apakah lokasi berpengaruh?</h2>
      <p>Kramat 18/25 (72,0%), Kaliabang 17/22 (77,3%) dan Margonda 8/11 (72,7%). Proporsinya berdekatan. Asal kampus tidak menunjukkan jarak rumah. Survei alasan absen dan preferensi lokasi diperlukan untuk menguji dugaan ini.</p>
      <a className="text-link" href="#statistics">Bandingkan tahap studi <ArrowRight/></a></section>
  </>;
}

const levels = ["Sangat kurang","Kurang","Cukup","Baik","Sangat baik"];
export function Feedback() {
  const [scope,setScope] = useState<Scope>("verified");
  const data = ratings[scope];
  const n = sum(data[0]);
  const sorted = data.map((counts,i)=>({counts,label:labels[i],avg:mean(counts)})).sort((a,b)=>b.avg-a.avg);
  return <>
    <Heading title="Umpan balik">Bandingkan penilaian peserta pada sepuluh aspek seminar.</Heading>
    <section className="panel">
      <div className="between wrap"><h2>Distribusi penilaian</h2>
        <select aria-label="Cakupan umpan balik" value={scope} onChange={e=>setScope(e.target.value as Scope)}>
          {Object.entries(scopes).map(([k,v])=><option key={k} value={k}>{v} · {sum(ratings[k as Scope][0])}</option>)}
        </select></div>
      <div className="summary" aria-live="polite">
        <div>Respons<b>{n}</b></div><div>Penilaian umum baik / sangat baik<b>{pct(data[0][3]+data[0][4],n)}</b></div>
        <div>Selisih skor tertinggi dan terendah<b>{decimal(sorted[0].avg-sorted[9].avg)}</b></div>
      </div>
      <div className="key">{levels.map((name,i)=><span key={name}><i className={`level${i}`}/>{i+1} · {name}</span>)}</div>
      <ChartIn key={scope}><div className="bars">
        {sorted.map(({counts,label})=><div key={label}>
          <div className="between"><span>{label}</span><b>{score(counts)} / 5</b></div>
          <div className="stack" aria-hidden>{counts.map((c,i)=><i key={i} className={`level${i}`} style={{width:`${100*c/n}%`}}/>)}</div>
          <small>Skor 1–5: {counts.join(" / ")} · Baik atau sangat baik: {pct(counts[3]+counts[4],n)}</small>
        </div>)}
      </div></ChartIn>
      <p className="note">Rata-rata deskriptif mengasumsikan jarak antarskor sama. Kualitas materi selalu mendapat skor tertinggi, durasi terendah di ketiga cakupan. Persepsi manfaat belum mengukur peningkatan kemampuan.</p>
    </section>
    <section className="copy"><h2>Tema perbaikan dari seluruh respons</h2>
      <p>47 dari 64 respons berisi teks, termasuk isian singkat dan tanda baca. Grafik menghitung penyebutan tema eksplisit. Satu respons bisa memuat beberapa tema. Filter penilaian tidak mengubah bagian ini.</p></section>
    <div className="split">
      <section className="panel"><h3>Jumlah masukan per tema</h3><Bars values={themes}/></section>
      <section className="copy"><h3>Ringkasan masukan anonim</h3>
        <p>Peserta meminta acara mulai tepat waktu dan mengikuti susunan acara. Ada juga masukan tentang pembagian konsumsi dan kejelasan pengiriman sertifikat.</p>
        <p>Beberapa masukan menyebut perlunya materi dasar, penyampaian yang lebih bervariasi dan penjelasan yang tidak terlalu rinci. Tampilan proyektor juga dinilai kurang jelas.</p>
        <a className="text-link" href="#audit">Periksa cakupan respons <ArrowRight/></a></section>
    </div>
  </>;
}
