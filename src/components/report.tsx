"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { findings } from "@/lib/findings";
import {
  attendance, attendanceRate, audit, comparison, decimal, difference, links, matched,
  pct, pValue, raw, registrations, scenario, verified,
} from "@/lib/research";
import { Bars, Heading, Jump, NumberRoll, Reveal } from "./visuals";

export function Findings() {
  return <>
    <Heading title="Temuan riset">Empat temuan dari pendaftaran, presensi dan umpan balik seminar.</Heading>
    {findings.map((f,i)=><Reveal key={f.title}><article className="finding">
      <div><span className="index">0{i+1}</span><h2>{f.title}</h2><a className="text-link" href={`#${f.to}`}>Lihat data <ArrowRight/></a></div>
      <dl>{[["Bukti",f.summary],["Interpretasi",f.meaning],["Batasan",f.limit],["Saran",f.action]].map(([label,value])=>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </article></Reveal>)}
    <a className="btn primary" href="#strategy">Tinjau strategi 2027 <ArrowRight/></a>
  </>;
}

export function Statistics() {
  return <>
    <Heading title="Analisis statistik">Apakah tingkat kehadiran berbeda menurut tahap studi?</Heading>
    <section className="panel">
      <h2>Kehadiran mahasiswa UBSI</h2>
      <p className="note">62 pasangan unik · 2 calon mahasiswa yang cocok dan 2 pendaftar tanpa pasangan unik dikeluarkan dari perbandingan ini.</p>
      <div className="bars">{comparison.map(r=><div key={r.name}>
        <div className="between"><span>{r.name}</span><b>{r.present}/{r.matched} · {r.rate}</b></div>
        <div className="track"><i style={{width:`${100*r.present/r.matched}%`}}/></div>
      </div>)}</div>
      <div className="table-window fisher-table" tabIndex={0} role="region" aria-label="Tabel uji Fisher">
        <table><thead><tr><th>Tahap studi</th><th>Hadir</th><th>Tidak hadir</th><th>Total cocok</th></tr></thead>
          <tbody>{comparison.map(r=><tr key={r.name}><th scope="row">{r.name}</th><td>{r.present}</td><td>{r.absent}</td><td>{r.matched}</td></tr>)}</tbody></table>
      </div>
      <div className="summary"><div>Selisih (poin persentase)<b>{decimal(difference,1)}</b></div>
        <div>Fisher dua sisi<b>p = {decimal(pValue,3)}</b></div><div>Ambang uji<b>0,05</b></div></div>
    </section>
    <section className="copy"><h2>Belum cukup bukti perbedaan</h2>
      <p>Kelompok semester 2 memiliki proporsi hadir lebih tinggi pada seminar ini. Nilai p melebihi 0,05, sehingga data belum cukup untuk menolak hipotesis bahwa tahap studi dan status hadir tidak berhubungan. Hasil ini juga tidak membuktikan kedua kelompok setara.</p>
      <h3>Mengapa uji Fisher?</h3>
      <p>Kelompok semester 4–8 hanya mencakup 15 pasangan. Uji eksak Fisher menghitung peluang tabel 2 × 2 dengan total baris dan kolom tetap, lalu menjumlahkan peluang tabel yang sama atau lebih kecil daripada tabel teramati.</p>
      <p>Analisis ini eksploratif, mengasumsikan pengamatan independen dan terbatas pada satu acara. Identitas yang tidak cocok dapat mengubah komposisi sampel.</p></section>
  </>;
}

const actions = [
  ["P1 · Data","86/93 presensi cocok, 11 respons belum terhubung hadir","ID unik, presensi QR, evaluasi berbasis ID dan pemeriksaan manual.","≥98% presensi cocok, 0 entri uji di laporan","Litbang / Registrasi"],
  ["P1 · Kehadiran","26/93 tidak hadir","Pengingat H-3 dan H-1, konfirmasi ulang, survei absen dan daftar tunggu bila perlu.","≥85% hadir","Acara / Publikasi"],
  ["P1 · Waktu","Durasi 4,26/5 dan 3 masukan soal waktu","Simulasi acara, penjaga waktu dan cadangan 10 menit.","Durasi ≥4,5/5, keterlambatan ≤10 menit","Acara"],
  ["P2 · Materi","48/66 semester 2","Survei kemampuan awal, materi dasar, demo, praktik dan kuis sebelum serta sesudah sesi.","Materi ≥4,5/5, catat perubahan skor kuis","Materi / Pemateri"],
  ["P2 · Fasilitas","Fasilitas 4,32/5 dan kritik proyektor","Uji audio dan proyektor dari kursi belakang, jadwalkan konsumsi dan informasikan waktu pengiriman sertifikat.","Fasilitas ≥4,5/5","Perlengkapan"],
];
function ActionTable() {
  return <table className="actions-table"><thead><tr>{["Prioritas","Bukti 2026","Tindakan","Indikator 2027","PIC"].map(h=><th key={h}>{h}</th>)}</tr></thead>
    <tbody>{actions.map(([label,...rest])=><tr key={label}><th scope="row">{label}</th>{rest.map(v=><td key={v}>{v}</td>)}</tr>)}</tbody></table>;
}
export function Strategy() {
  return <>
    <Heading title="Strategi 2027">Prioritas, target dan penanggung jawab berikut adalah usulan untuk dibahas bersama HIMAIF.</Heading>
    <section>
      <div className="between"><h2>Rencana tindakan</h2><a className="text-link" href="#simulator">Uji target <ArrowRight/></a></div>
      <div className="table-window" role="region" tabIndex={0} aria-label="Usulan tindakan"><ActionTable/></div>
    </section>
    <div className="split">
      <section className="panel">
        <h2>Matriks dampak dan upaya</h2>
        <p className="note">Perkiraan awal untuk menentukan urutan uji coba.</p>
        <table className="matrix"><thead><tr><th>Dampak</th><th>Upaya kecil</th><th>Upaya besar</th></tr></thead>
          <tbody><tr><th>Tinggi</th><td>Konfirmasi ulang dan penjaga waktu</td><td>ID terintegrasi</td></tr>
            <tr><th>Sedang</th><td>Uji fasilitas</td><td>Modul praktik dan kuis</td></tr></tbody></table>
      </section>
      <section className="copy"><h2>Pengukuran siklus berikutnya</h2>
        <p><b>Sebelum acara.</b> Catat ID, kategori, pengalaman, ekspektasi, kanal promosi dan preferensi jadwal.</p>
        <p><b>Saat acara.</b> Catat presensi per sesi, waktu mulai aktual dan hasil kuis.</p>
        <p><b>Setelah acara.</b> Pisahkan evaluasi peserta dari survei absen, cocokkan data, lalu tinjau kembali target.</p></section>
    </div>
  </>;
}

export function Simulator() {
  const [target,setTarget] = useState(85);
  const {needed,extra,actual} = scenario(target);
  return <>
    <Heading title="Simulator KPI">Berapa peserta yang harus hadir untuk mencapai target?</Heading>
    <section className="panel simulator">
      <div className="between"><label htmlFor="target">Target kehadiran</label>
        <button className="btn" onClick={()=>setTarget(85)}><RotateCcw/>Atur ulang</button></div>
      <output htmlFor="target">{target}%</output>
      <input id="target" type="range" min="73" max="100" value={target} aria-valuetext={`${target} persen`} onChange={e=>setTarget(+e.target.value)}/>
      <div className="between"><small>73%</small><small>100%</small></div>
      <div className="summary" aria-live="polite">
        <div>Minimum hadir<b><NumberRoll value={needed}/></b></div>
        <div>Tambahan dari 2026<b>+<NumberRoll value={extra}/></b></div>
        <div>Setelah pembulatan<b>{actual}</b></div>
      </div>
      <div className="stack"><i className="s0" style={{width:`${100*attendance.present/registrations}%`}}/>
        <i className="s2" style={{width:`${100*extra/registrations}%`}}/></div>
      <div className="key"><span><i className="s0"/>Hadir 2026: {attendance.present}</span><span><i className="s2"/>Tambahan: {extra}</span></div>
    </section>
    <section className="copy"><h2>Cara membaca simulasi</h2>
      <p>Jumlah pendaftar tetap {registrations}. Target {target}% × {registrations} = {decimal(target*registrations/100)}, dibulatkan ke atas menjadi {needed} peserta. Dibandingkan tingkat kehadiran 2026 ({attendanceRate}), perlu tambahan {extra} peserta hadir.</p>
      <p>Ini skenario perencanaan, bukan prediksi. Target awal 85% masih perlu disepakati dan diuji pada kegiatan berikutnya.</p></section>
  </>;
}

export function Audit() {
  return <>
    <Heading title="Audit data">Bagaimana pendaftaran, presensi dan umpan balik saling terhubung?</Heading>
    <div className="summary">
      <div>Presensi cocok<b>{matched}/{registrations}</b><small>{pct(matched,registrations)} dari pendaftaran</small></div>
      <div>Respons terhubung pendaftar<b>61/{raw}</b><small>55 via email dan 6 via nama</small></div>
      <div>Cakupan konservatif<b>{pct(verified,attendance.present)}</b><small>53 respons dari 67 hadir</small></div>
    </div>
    <div className="split">
      <section><h2>Rekonsiliasi sumber</h2>
        <table><tbody>{Object.entries(audit).map(([k,v])=><tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
      </section>
      <section className="panel"><div className="between"><h2>Klasifikasi 64 respons</h2><Jump to="feedback" label="Lihat penilaian"/></div>
        <Bars values={links}/><p className="note">Satu dugaan entri uji termasuk dalam tiga respons tanpa pasangan pendaftaran. Jika dikeluarkan, tersisa 63 respons.</p></section>
    </div>
    <section className="copy"><h2>Perlu verifikasi panitia</h2>
      <p>Tujuh pendaftaran tidak memiliki pasangan presensi unik. Lima respons berkaitan dengan status tidak hadir. Perbedaan catatan tidak membuktikan kecurangan. Periksa sumber bersama panitia sebelum memperbarui hasil.</p>
      <a className="text-link" href="#method">Lihat prosedur pencocokan <ArrowRight/></a></section>
  </>;
}

const steps = [
  ["Baca tiga sumber","Gunakan tiga tab Seminar Flutter Experience 2026 dari LitbangGen7: 93 pendaftaran, 93 baris presensi dan 64 respons. Hitung tingkat hadir resmi langsung dari tab presensi."],
  ["Seragamkan isian","Gabungkan variasi nama kategori, kampus dan program studi. Ubah nama menjadi huruf kecil, hapus spasi dan tanda baca. Jangan gunakan isian kosong sebagai kunci."],
  ["Cocokkan secara konservatif","Pasangkan pendaftaran dengan presensi hanya untuk nama unik di kedua tab. Untuk umpan balik, cari email isian unik, lalu nama unik jika email tidak memberi pasangan tunggal. Jika keduanya bertentangan, sisihkan untuk pemeriksaan."],
  ["Hitung indikator","Hitung proporsi, tabulasi silang dan distribusi skor 1–5. Rata-rata adalah jumlah skor tertimbang dibagi jumlah respons pada cakupan yang dipilih. Bandingkan tahap studi dengan uji eksak Fisher dua sisi."],
  ["Tinjau masukan","Gunakan pengelompokan manual tema perbaikan dari referensi. Hitung hanya usulan eksplisit, izinkan lebih dari satu tema per respons dan jangan memaksakan kategori pada komentar ambigu."],
  ["Susun usulan","Hubungkan setiap temuan dengan tindakan dan indikator untuk diuji pada acara berikutnya. Tampilkan hanya agregat dan ringkasan anonim."],
];
export function Method() {
  return <>
    <Heading title="Metodologi riset">Evaluasi deskriptif satu seminar untuk diskusi HIMAIF, 13 Desember 2026.</Heading>
    <ol>{steps.map(([title,body],i)=><li className="step" key={title}><span className="index">0{i+1}</span>
      <div className="copy"><h2>{title}</h2><p>{body}</p></div></li>)}</ol>
    <section className="copy"><h2>Batas kesimpulan</h2><p>Data tidak mengukur jarak rumah, alasan absen, kemampuan awal, pengaruh promosi atau waktu mulai aktual. Kelompok kecil, pasangan yang hilang dan bias respons membatasi generalisasi ke program lain.</p>
      <p className="note">Sumber: LitbangGen7, Seminar Flutter Experience. Referensi 12 Desember 2026, dicocokkan ulang dengan tiga tab sumber pada 13 Desember 2026. Dashboard menggunakan salinan agregat statis.</p></section>
  </>;
}

export function PrintReport() {
  return <div className="print-report">
    <h1>Seminar Flutter Experience 2026</h1>
    <p>Litbang HIMAIF UBSI · Evaluasi 13 Desember 2026</p>
    <h2>Ringkasan temuan</h2>
    <p>Presensi resmi: 67 hadir (72,0%) dan 26 tidak hadir. Dari 93 pendaftaran, 86 cocok unik dengan presensi. Tujuh sisanya tidak dianggap absen.</p>
    {findings.map(f=><article key={f.title}><h3>{f.title}</h3><p><b>{f.summary}</b> {f.meaning} {f.limit}</p><p>Saran: {f.action}</p></article>)}
    <h2 className="page-break">Usulan strategi HIMAIF 2027</h2>
    <ActionTable/>
    <h2>Metode dan batasan</h2>
    <p>{steps[0][1]} {steps[2][1]}</p>
    <p>64 respons: 53 terhubung hadir, 5 tidak hadir, 3 presensi belum cocok dan 3 tanpa pendaftaran, termasuk satu dugaan entri uji. Cakupan konservatif 53/67 (79,1%). Skor rata-rata bersifat deskriptif.</p>
    <p>Semester 2: 36/47 hadir, semester 4–8: 9/15. Fisher dua sisi p = {decimal(pValue,3)}. Belum cukup bukti perbedaan pada ambang 0,05. Temuan hanya berlaku untuk seminar ini.</p>
  </div>;
}
