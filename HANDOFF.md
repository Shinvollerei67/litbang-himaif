# Litbang. — serah terima, 13 Desember 2026

Dashboard evaluasi Seminar Flutter Experience 2026 berjalan secara lokal. Hasil build tersedia di `.next/` (Next.js) dan `out/` (statis). Aplikasi hanya membaca agregat terbundel, tanpa basis data, API berbayar, atau koneksi langsung ke spreadsheet.

## Status rilis — 13 Desember 2026

| Tahap | Status |
| --- | --- |
| Git | Kandidat rilis lokal di `main`, 28 berkas. |
| GitHub | Menunggu otorisasi. Remote belum dikonfigurasi, belum ada push. |
| Vercel | Build Next.js produksi berhasil secara lokal. Menunggu otorisasi untuk proyek gratis dan publikasi. |
| URL produksi | Belum tersedia. Pengujian di domain produksi belum dilakukan. |

- Pemeriksaan rilis: 34 segmen dan 30 distribusi Likert dihitung ulang dari tiga tab sumber di memori, sesuai dengan data aplikasi. Label dan pengodean tema diperiksa terhadap HTML referensi. Lima tes data, lint, TypeScript dan build produksi lulus.
- Audit mencakup berkas yang akan di-commit, riwayat Git, aset dan metadata gambar, CSV agregat serta keluaran Next.js. Pemindaian pola rahasia dan pencocokan isian sumber tidak menunjukkan identitas peserta, kutipan mentah atau kredensial yang terpublikasi. Uji HTTP lokal: halaman utama, ikon dan kedua aset navigasi memberikan 200; jalur referensi, data, QA, dokumentasi, kode sumber dan folder privat memberikan 404.
- Konfigurasi Vercel: preset Next.js, Node 24.x, root proyek, lockfile npm dengan paket Linux x64, build `npm run build`, direktori keluaran bawaan. Pemeriksaan `npm ci --dry-run` pada salinan manifest berhasil. Gunakan paket gratis saja.
- Verifikasi setelah publikasi: buka URL produksi tanpa login dan uji `/`, `#overview`, `#audience`, `#attendance`, `#feedback`, `#findings`, `#statistics`, `#strategy`, `#simulator`, `#audit` dan `#method`. Ini adalah tampilan berbasis hash pada satu rute. Periksa grafik, tema, ukuran layar, presentasi, serta pembatasan akses berkas.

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
2. Untuk Vercel, gunakan sumber proyek yang sudah ditinjau melalui Git, preset Next.js, direktori root proyek, build `npm run build`, pengaturan output bawaan, tanpa `STATIC_EXPORT`. Tidak perlu variabel rahasia. Kompatibilitas diperiksa lewat build lokal, belum lewat layanan Vercel.
3. Untuk hosting statis, set `STATIC_EXPORT=1` sebelum `npm run build`, lalu sajikan **hanya** isi `out/` melalui HTTP. Di PowerShell: `$env:STATIC_EXPORT='1'`, jalankan build, kemudian `Remove-Item Env:STATIC_EXPORT`. Jalankan ulang build biasa sebelum memakai `npm start`.
4. Pembaruan riset: cocokkan ulang sumber secara privat, ubah agregat di `src/lib/research.ts`, tinjau angka narasi di `src/lib/findings.ts` dan `src/components/`, perbarui ekspektasi tes, lalu ulangi verifikasi. Jangan sertakan identitas, kutipan mentah atau tautan sumber dalam aset publik.
