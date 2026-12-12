# Litbang. — serah terima, 13 Desember 2026

Dashboard evaluasi Seminar Flutter Experience 2026 sudah diterbitkan dan diverifikasi di **[litbang-himaif.vercel.app](https://litbang-himaif.vercel.app)**. Aplikasi hanya membaca agregat terbundel, tanpa basis data, API berbayar, atau koneksi langsung ke spreadsheet.

## Status rilis — 13 Desember 2026

| Tahap | Status |
| --- | --- |
| Git | Rilis PWA [`d3a883d`](https://github.com/Shinvollerei67/litbang-himaif/commit/d3a883d4e137e2c3384b0ffad37bba4294026196), 35 berkas. Pembaruan dokumentasi setelah deployment terpisah dari commit aplikasi. |
| GitHub | [Shinvollerei67/litbang-himaif](https://github.com/Shinvollerei67/litbang-himaif), publik, cabang `main`. Seluruh 35 path dan hash berkas pada commit rilis cocok dengan GitHub. |
| Vercel | `litbang-himaif`, paket Hobby, Node 24.x, preset Next.js, status `READY`, target `production`. |
| URL produksi | [https://litbang-himaif.vercel.app](https://litbang-himaif.vercel.app) — HTTP 200 tanpa login, halaman dan interaksi diperiksa langsung di domain ini. |

- Pemeriksaan rilis: 34 segmen dan 30 distribusi Likert dihitung ulang dari tiga tab sumber di memori, sesuai dengan data aplikasi. Label dan pengodean tema diperiksa terhadap HTML referensi. Lima tes data, lint, TypeScript dan build produksi lulus.
- Audit mencakup berkas yang akan di-commit, riwayat Git, aset dan metadata gambar, CSV agregat serta keluaran Next.js. Pemindaian pola rahasia dan pencocokan isian sumber tidak menunjukkan identitas peserta, kutipan mentah atau kredensial yang terpublikasi. Uji HTTP lokal: halaman utama, ikon dan kedua aset navigasi memberikan 200; jalur referensi, data, QA, dokumentasi, kode sumber dan folder privat memberikan 404.
- Vercel membangun salinan yang identik dengan commit rilis melalui CLI. Build dan pemeriksaan TypeScript berhasil. npm memberi peringatan peer dependency plugin ESLint dan konfigurasi cache; lint lokal lulus. Integrasi Git otomatis belum diaktifkan. Push ke GitHub saja tidak menerbitkan ulang aplikasi.

### Presentasi offline di ponsel

1. Buka URL produksi saat online. Ketuk indikator di sebelah atau di bawah nama tampilan. Pilih **Pasang Litbang** jika tersedia, atau gunakan menu instalasi Chrome. Di Safari, pilih **Bagikan → Tambah ke Layar Utama**.
2. Buka aplikasi dari ikon HIMAIF saat masih online. Tunggu **Siap offline** di aplikasi tersebut. Ulangi langkah ini setelah pembaruan atau jika penyimpanan browser dibersihkan. Jika muncul **Muat ulang**, ketuk indikator dan muat ulang sebelum presentasi.
3. Coba mode pesawat, tutup lalu buka kembali aplikasi. Pilih **Presentasi**, geser ke kiri untuk maju dan ke kanan untuk kembali. Posisi tegak dan mendatar didukung. Mode `standalone` menyembunyikan bilah browser; kontrol layar penuh tambahan bergantung pada perangkat.

### Verifikasi PWA di domain produksi

- Playwright dengan profil Chromium persisten: manifest valid, tidak ada kesalahan kelayakan instalasi. Mulai dari `#feedback`, tunggu cache siap, kosongkan cache HTTP, tutup browser lalu jalankan kembali profil yang sama dengan jaringan diblokir. Dokumen berasal dari service worker. Grafik tren, font, data dan pemuatan ulang berfungsi tanpa jaringan.
- Sepuluh tampilan × sembilan ukuran layar (320×568, 375×667, 390×844, 568×320, 844×390, 768×1024, 1024×768, 1440×900, 1920×1080) lulus offline. Lima slide × enam ukuran layar lulus tanpa luapan. Geser dua arah, rotasi dan catatan diuji tanpa perpindahan riwayat browser. Ini uji emulasi, belum mencakup pemasangan pada perangkat fisik atau Safari.
- Sebanyak 29 pemeriksaan interaksi produksi lulus. CSV cocok dengan perhitungan lokal; PDF dua halaman. Tangkapan layar dua tema di 390, 768, 1440 dan 1920 px diperiksa kembali, beserta dialog instalasi dan presentasi offline (`qa/deployed-*.png`).
- `/sw.js` dan `/manifest.webmanifest` memberikan 200. Ikon aplikasi, maskable, Apple, favicon dan dua aset navigasi cocok dengan berkas lokal. Jalur uji data, privat, referensi, dokumentasi, QA dan kode sumber memberikan 404.
- `next.config.ts` menghasilkan `public/sw.js` dari `scripts/service-worker.js` saat build produksi. Setiap build memiliki cache `litbang-shell-<UUID>` sendiri. Rilis ini menyimpan 36 entri publik: halaman akar, manifest, ikon, gambar, CSS, font dan JavaScript termasuk grafik, agregat dan slide. Permintaan lain tidak ditambahkan. Uji lokal: saat satu aset gagal diunduh, cache lama tetap aktif. Pembaruan lengkap menggantinya tanpa menghapus cache lain. Entri yang dihapus berhasil dipulihkan ketika online.

### Verifikasi rilis awal

- Playwright Chromium membuka `/` dan memeriksa `#overview`, `#audience`, `#attendance`, `#feedback`, `#findings`, `#statistics`, `#strategy`, `#simulator`, `#audit` dan `#method`. Sepuluh tampilan berbasis hash pada satu rute, termasuk pemuatan ulang tautan langsung. Sebanyak 70 kombinasi tampilan × lebar (320, 375, 390, 768, 1024, 1440, 1920 px) lulus tanpa luapan horizontal halaman atau galat browser.
- Tangkapan layar produksi terang dan gelap 390, 768, 1440, 1920 px diperiksa, termasuk tinjauan tambahan pada umpan balik, strategi, temuan dan presentasi. Bukti lokal di `qa/production-*.png` dan `qa/prod-*.png`, di luar Git dan deployment.
- Sebanyak 29 pemeriksaan interaksi lulus: tema dan persistensi, pengurangan gerak, navigasi, filter, grafik, tooltip, statistik, KPI, ekspor, layar penuh, catatan, keyboard, gestur sentuh emulasi dan fokus. Kelima slide dibuka sampai selesai. CSV yang diunduh identik dengan 84 baris agregat dan header hasil perhitungan lokal. Chromium menghasilkan PDF dua halaman.
- Ikon dan dua gambar navigasi memberikan HTTP 200 dan cocok byte demi byte dengan aset lokal. Permintaan tanpa login ke jalur uji referensi HTML, data, QA, `HANDOFF.md`, folder privat, kode sumber dan rute yang tidak dikenal memberikan HTTP 404.

## Untuk diskusi 3–4 menit

Buka **Presentasi**. Gunakan ←/→, geser horizontal atau tombol di bawah. **Catatan** menampilkan naskah di layar yang sama, jadi tutup saat memproyeksikan jika catatan tidak perlu terlihat. Gunakan **Layar penuh** bila peramban mengizinkan. **Ekspor** menyediakan CSV seluruh agregat dan ringkasan cetak, terlepas dari filter aktif.

| Waktu | Pokok pembicaraan |
| --- | --- |
| 00:00 | Jelaskan tiga tab, tahap pencocokan, dan tujuan evaluasi. |
| 00:30 | Presensi mencatat 67/93 hadir. Usulkan konfirmasi ulang dan survei untuk mengetahui alasan 26 peserta absen. |
| 01:10 | Sebanyak 48/66 pendaftar mahasiswa UBSI berada di semester 2. Uji materi dasar dan praktik terpandu setelah mengukur pengalaman awal. |
| 01:50 | Pada 53 respons yang terhubung hadir, materi 4,66/5 dan durasi 4,26/5. Usulkan penjaga waktu dan jeda 10 menit. |
| 02:40 | Usulkan ID peserta lintas tahap, kecocokan ≥98% dan kehadiran ≥85%. Dengan 93 pendaftar, minimal 80 hadir, bertambah 13. Target dan PIC perlu kesepakatan panitia. |

## Sumber dan batas interpretasi

- Referensi HTML lokal tanggal 12 Desember tetap utuh. Tiga tab LitbangGen7 diperiksa ulang secara baca-saja pada 13 Desember, tanpa menyalin baris identitas ke proyek. Distribusi `groups`, `ratings`, `labels` dan `themes` dalam `src/lib/research.ts` cocok dengan referensi HTML. Tiga JSON persiapan yang keliru sudah dihapus. Data tidak diperbarui otomatis.
- Jumlah resmi berasal dari 93 baris presensi. Nama unik setelah normalisasi menghubungkan 86/93 pendaftaran (61 hadir, 25 tidak hadir). Tujuh sisanya tidak dialihkan ke kategori absen. Kategori dan tanggal meliputi 93 pendaftar. Kampus, semester dan prodi hanya mencakup 66 mahasiswa UBSI.
- Dari 64 respons, 55 terhubung melalui email isian unik dan 6 melalui nama unik. Hasilnya: 53 hadir, 5 tidak hadir, 3 status belum cocok, 3 tanpa pendaftaran. Satu dugaan entri uji ada di kelompok terakhir. Cakupan tanpa uji adalah 63, bukan 53. Angka 53/67 (79,1%) merupakan cakupan konservatif.
- Distribusi 10 aspek untuk ketiga cakupan diperiksa ulang dari spreadsheet. Tema perbaikan memakai kode manual referensi, tanpa pengodean ulang independen. Ada 47 isian teks nonkosong, termasuk isian singkat. Satu respons dapat memiliki beberapa tema.
- Fisher dua sisi pada pasangan unik semester 2 (36/47) dan semester 4–8 (9/15): p = 0,318. Hasil eksploratif, bukan bukti sebab-akibat. Data tidak menjawab jarak rumah, alasan absen, waktu mulai aktual atau perubahan kemampuan.

## Pemeriksaan yang dijalankan

Node 24.14.0, Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3, Tailwind 4.3.3, Motion 15.0.2, Recharts 3.11.3, Lucide React 1.91.0, next-themes 0.4.6. Versi terkunci di `package-lock.json`.

- `npm test`: 5 tes lulus (partisi, penilaian, Fisher, pembulatan KPI, CSV). Node memberi peringatan deteksi modul untuk impor TypeScript. `npx tsc --noEmit`, `npm run lint`, `npm run build` dan build `STATIC_EXPORT=1` berhasil. Rute `/`, `/_not-found` dan `/icon.png` statis.
- Playwright CLI di Chromium: 10 tampilan pada 320, 375, 390, 768, 1024, 1440 dan 1920 px tanpa halaman melebar. Tabel besar memiliki area gulir sendiri. Tangkapan layar ringkasan terang dan gelap pada 390, 768, 1440 dan 1920 px dibuat dan diperiksa (`qa/final-*.png`).
- Tiga putaran perbaikan: (1) jarak label grafik dan konteks tanggal; (2) tabel strategi, petunjuk gulir, fokus setelah presentasi; (3) tabel Fisher seluler, hierarki judul, kontras saat transisi dan konsistensi hidrasi untuk pengurangan gerak. Detektor Impeccable menandai Geist sebagai font populer; dipertahankan sesuai arahan desain.
- Axe-core setelah perbaikan: 0 pelanggaran otomatis pada sepuluh tampilan di 1440 px terang dan 390 px gelap, menu seluler, serta dua slide pertama yang diperiksa. Ini bukan sertifikasi aksesibilitas. Belum ada uji pembaca layar, Safari/Firefox atau ponsel fisik.
- Pada build produksi lokal: 29 pemeriksaan interaksi berhasil, termasuk tema tersimpan dan sistem, filter, tooltip keyboard, donut, sidebar, drawer, simulator, catatan, navigasi sentuh emulasi, layar penuh, Escape, fokus dan ekspor. Unduhan CSV cocok dengan hasil fungsi ekspor (85 baris termasuk header). Tombol cetak diuji dengan pengganti `window.print`; PDF A4 dua halaman dibuat melalui Chromium dan ditinjau. Bukti lokal: `qa/export.csv`, `qa/report.pdf`.
- Privasi: folder referensi, data mentah dan QA dikecualikan lewat `.gitignore` serta `.vercelignore`. Pemeriksaan teks `src`, `public`, `out`, `.next/static`, `.next/server/app` dan CSV tidak menemukan isian identitas atau komentar sumber sepanjang ≥8 karakter maupun ID spreadsheet. URL uji untuk berkas privat, referensi dan QA menghasilkan HTTP 404. Jangan unggah folder kerja utuh.

## Menjalankan dan menerbitkan

1. Dari direktori proyek pada mesin baru gunakan Node 24, `npm ci`, lalu `npm run dev`. Untuk simulasi produksi: `npm run build` lalu `npm start`. Font Geist diunduh saat build dan disajikan lokal oleh Next.js.
2. Untuk rilis berikutnya, ekspor commit yang sudah diaudit ke folder kosong dengan `git archive`. Dari salinan tersebut, gunakan `vercel deploy --project litbang-himaif --scope shinvollerei67s-projects --prod` setelah otorisasi. Gunakan preset Next.js, root proyek, `npm run build`, pengaturan output bawaan dan tanpa `STATIC_EXPORT`. Periksa kembali URL produksi setelah rilis.
3. Untuk hosting statis, set `STATIC_EXPORT=1` sebelum `npm run build`, lalu sajikan **hanya** isi `out/` melalui HTTP. Di PowerShell: `$env:STATIC_EXPORT='1'`, jalankan build, kemudian `Remove-Item Env:STATIC_EXPORT`. Jalankan ulang build biasa sebelum memakai `npm start`.
4. Pembaruan riset: cocokkan ulang sumber secara privat, ubah agregat di `src/lib/research.ts`, tinjau angka narasi di `src/lib/findings.ts` dan `src/components/`, perbarui ekspektasi tes, lalu ulangi verifikasi. Jangan sertakan identitas, kutipan mentah atau tautan sumber dalam aset publik.
