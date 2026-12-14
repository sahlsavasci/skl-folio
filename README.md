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

**Pertama kali (panduan 4 langkah):** 1 Kamu (nama, jurusan) → 2 Karya pertama → 3 Tujuan (PKL, Kerja + posisi, Kuliah) → 4 Hasil (CV, lalu peta keahlian). Ada tombol "Coba dengan contoh data" di langkah 1.

**Setelah itu (Beranda):** tiga tombol besar: Tambah karya, Lihat karya saya, Buat CV & peta keahlian.

- **Tambah karya**: hanya 4 isian utama (jenis, nama, link, hasil). Tanggal, keahlian, dan opsi portofolio ada di "Tambah detail". Kalau keahlian kosong, ditebak dari judul dan hasil.
- **Karya saya**: ★ untuk andalan, menu ⋯ untuk Ubah, Tulis cerita proyek, Sembunyikan, Hapus. Cari, filter, urutkan, dan "Pilihkan 5 andalan otomatis" ada di tombol "Cari & atur".
- **CV & keahlian**: pilih tujuan, lalu CV satu halaman A4 (simpan sebagai PDF, QR portofolio) dan peta keahlian (bukti per keahlian + saran untuk yang belum ada). Daftar karya yang dipakai di CV bisa dibuka dan diubah. Portofolio web (.html), teks LinkedIn, dan ubah profil ada di "Lainnya".
- Menu ⋯ di kanan atas: contoh data per jurusan, unduh/pulihkan file cadangan, hapus semua data.

## Struktur

- `src/config.js` – nama produk dan nama tim (ganti nama di sini saja)
- `src/components/Portfolio.jsx` + `src/portfolio.css` – halaman portofolio (dipakai juga untuk ekspor HTML)
- `src/lib/roles.js` – tujuan, posisi, keahlian + kata kunci + saran (tambah posisi baru di sini)
- `src/lib/target.js` – skor per tujuan, pilihan otomatis, peta keahlian, ringkasan CV
- `src/components/Wizard.jsx`, `Home.jsx` – panduan pertama kali dan beranda
- `src/components/CvSheet.jsx` – CV A4
- `src/lib/story.js`, `src/components/StoryModal.jsx` – penulis cerita proyek (tombol "Cerita" di kartu proyek)
- `src/lib/templates.js` – template portofolio web per jurusan
- `src/lib/sample.js` – contoh data
- `src/lib/picks.js` – skor saran 5 teratas
- `src/lib/exporters.js`, `src/lib/linkedin.js` – ekspor HTML dan teks LinkedIn
