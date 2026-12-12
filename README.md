# Litbang. — HIMAIF UBSI 2027

Dashboard evaluasi Seminar Flutter Experience 2026. Antarmuka berbahasa Indonesia, Next.js App Router, TypeScript dan agregat statis.

## Menjalankan

Gunakan Node.js 24 dan npm. Pada mesin baru, jalankan `npm ci` dari direktori proyek, kemudian `npm run dev`. Buka `http://localhost:3000` atau alamat yang tercetak di terminal.

Untuk mode produksi, jalankan `npm run build`, lalu `npm start`. Untuk pengujian: `npm test`, `npm run lint` dan `npx tsc --noEmit`.

## Diskusi

- **Presentasi** membuka lima halaman dengan catatan pembicara. Gunakan tombol panah atau geser horizontal.
- **Temuan riset** merangkum bukti, interpretasi, batasan dan saran. **Audit data** menjelaskan perbedaan basis hitung.
- **Ekspor** mengunduh seluruh agregat dalam format CSV atau mencetak ringkasan dua halaman melalui dialog peramban.

Detail verifikasi dan penerbitan ada di [HANDOFF.md](HANDOFF.md). Sumber aplikasi berada di `src/lib/research.ts`. Jangan memasukkan baris peserta atau berkas referensi ke repositori, `public/`, atau hasil ekspor.
