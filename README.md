# SKL Folio

**Catat sekali saat SKL, portofolio jadi sendiri.** Dibuat oleh Tim King RX.

Website statis (Vite + React), semua berjalan di browser. Data disimpan di localStorage, tidak ada server.

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil di folder dist/, siap untuk Vercel
```

Deploy ke Vercel: impor folder ini, framework "Vite", build `npm run build`, output `dist`.

## Alur

1. **Catat** – kartu cepat (±30 detik) setiap kali mengumpulkan SKL: judul, jenis, tautan (platform dikenali otomatis), tanggal, satu kalimat hasil, tag, saklar "masuk portofolio".
2. **Kurasi** – sorotan (★), sembunyikan/arsip, urutkan (seret atau ↑↓), filter, cari.
3. **Tujuan** – PKL, Kerja (pilih posisi, atau tulis sendiri), Kuliah. Semua catatan (termasuk arsip) dinilai: kecocokan keahlian, kebaruan, proyek di atas sertifikat umum, tautan, hasil terukur. Maks 4 proyek + 3 sertifikat terpilih otomatis, bisa ditimpa manual.
4. **Hasil** – CV satu halaman A4 (ramah ATS, bisa diedit, QR portofolio, cetak/simpan PDF) dan peta keahlian (bukti per keahlian, celah + saran konkret).
   Penulis cerita proyek: tombol "Cerita" di kartu proyek, 4 pertanyaan jadi studi kasus, baris CV, dan teks LinkedIn/Behance.
   Opsi lainnya: portofolio web (.html), cetak portofolio, teks LinkedIn.

Menu **Data**: contoh data per jurusan, cadangan JSON (ekspor/impor), hapus semua (bisa diurungkan).

## Struktur

- `src/config.js` – nama produk dan nama tim (ganti nama di sini saja)
- `src/components/Portfolio.jsx` + `src/portfolio.css` – halaman portofolio (dipakai juga untuk ekspor HTML)
- `src/lib/roles.js` – tujuan, posisi, keahlian + kata kunci + saran (tambah posisi baru di sini)
- `src/lib/target.js` – skor per tujuan, pilihan otomatis, peta keahlian, ringkasan CV
- `src/components/CvSheet.jsx` – CV A4
- `src/lib/story.js`, `src/components/StoryModal.jsx` – penulis cerita proyek (tombol "Cerita" di kartu proyek)
- `src/lib/templates.js` – template portofolio web per jurusan
- `src/lib/sample.js` – contoh data
- `src/lib/picks.js` – skor saran 5 teratas
- `src/lib/exporters.js`, `src/lib/linkedin.js` – ekspor HTML dan teks LinkedIn
