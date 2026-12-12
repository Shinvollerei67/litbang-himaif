# Litbang Intelligence — cakupan implementasi

Status 13 Desember 2026. Catatan ini menggantikan daftar persiapan yang menandai pengujian selesai sebelum aplikasi tersedia.

| Area | Implementasi | Bukti |
| --- | --- | --- |
| Data | Agregat bertipe, pemeriksaan proporsi, uji Fisher, ekspor CSV | `src/lib/research.ts`, `tests/research.test.mjs` |
| Navigasi | Sepuluh tampilan, hash URL, sidebar ringkas, dialog seluler, kontrol tema | `src/components/dashboard.tsx` |
| Evaluasi | Ringkasan, audiens, kehadiran, umpan balik, cakupan dan segmentasi | `analysis.tsx`, `trend.tsx`, `visuals.tsx` |
| Analisis | Temuan, statistik, strategi, simulator, audit, metodologi dan ringkasan cetak | `src/lib/findings.ts`, `src/components/report.tsx` |
| Diskusi | Lima slide, catatan, layar penuh, gestur dan keyboard | `src/components/slides.tsx` |
| Desain | Geist melalui `next/font`, variabel tema, tata letak adaptif, Motion dan pengurangan gerak | `src/app/layout.tsx`, `src/app/globals.css` |
| Uji dan penyerahan | Build Next.js dan ekspor statis lokal, tinjauan Playwright dan privasi | `HANDOFF.md` |

Kontrol memakai elemen HTML asli dan komponen khusus. Tidak perlu pemasangan komponen shadcn terpisah. [Produksi Vercel](https://litbang-himaif.vercel.app) sudah diverifikasi; hasil lengkap tercatat di `HANDOFF.md`.
