import { uid } from './store.js';

// Data contoh yang realistis untuk demo, satu set per jurusan.
// Bentuk baris: [judul, jenis, tautan, tanggal, hasil, tag, penerbit, tampil, sematkan]
const SETS = {
  TKJ: {
    portfolio: 'https://rakapratama.vercel.app',
    profile: { name: 'Raka Pratama', kelas: 'XII TKJ 2', sekolah: 'SMK Negeri 1 Nusantara', bio: 'Siswa TKJ yang suka merapikan jaringan yang berantakan. Fokus di routing MikroTik, server Linux, dan keamanan jaringan sekolah.', email: 'raka.pratama@email.com', link: 'linkedin.com/in/rakapratama' },
    rows: [
      ['MikroTik Certified Network Associate (MTCNA)', 'sertifikat', 'mikrotik.com/training/certificates/c4f1a9', '2026-10-18', 'Lulus ujian MTCNA dengan nilai 87, mencakup routing, bridging, firewall, dan QoS.', ['MikroTik', 'Routing', 'Firewall'], 'MikroTik', true, true],
      ['Redesain Jaringan Lab Komputer 3', 'proyek', 'drive.google.com/file/d/lab3-topologi', '2026-09-02', 'Memecah 40 PC ke 3 VLAN dan memangkas waktu login dari 2 menit jadi 15 detik.', ['VLAN', 'MikroTik'], '', true, true],
      ['Hotspot Voucher untuk Kantin Sekolah', 'proyek', 'github.com/rakapratama/hotspot-kantin', '2026-08-11', 'Hotspot berbasis voucher dengan batas 2 jam per siswa, dipakai 300+ siswa tiap hari.', ['Mikrotik Hotspot', 'Wireless'], '', true, false],
      ['Cisco CCNA: Introduction to Networks', 'sertifikat', 'netacad.com/certificate/ccna-itn-88213', '2026-05-20', 'Menyelesaikan modul ITN dengan nilai akhir 92%.', ['Cisco', 'Routing'], 'Cisco Networking Academy', true, false],
      ['Server DNS & Web Internal Sekolah', 'proyek', 'github.com/rakapratama/debian-server-sekolah', '2026-03-14', 'Memasang Debian dengan BIND9 dan Nginx untuk domain internal sekolah.smk.', ['Linux Server', 'DNS'], '', true, false],
      ['Pelatihan Penyambungan Fiber Optik', 'sertifikat', 'drive.google.com/file/d/sertif-fo', '2025-11-30', 'Praktik splicing dan pengukuran OTDR selama 3 hari.', ['Fiber Optik'], 'Telkom Akses', true, false],
      ['Webinar Dasar Keamanan Siber', 'sertifikat', '', '2025-08-09', 'Sertifikat kehadiran webinar 2 jam.', ['Firewall'], 'Kominfo', false, false],
    ],
  },
  RPL: {
    portfolio: 'https://nadiarahma.vercel.app',
    profile: { name: 'Nadia Putri Rahma', kelas: 'XII RPL 1', sekolah: 'SMK Negeri 1 Nusantara', bio: 'Pengembang web yang senang membuat aplikasi kecil untuk masalah nyata di sekolah. Nyaman di React dan Laravel.', email: 'nadia.rahma@email.com', link: 'github.com/nadiarahma' },
    rows: [
      ['Sistem Peminjaman Alat Lab', 'proyek', 'github.com/nadiarahma/pinjam-lab', '2026-11-05', 'Aplikasi Laravel yang menggantikan buku pinjam manual, dipakai 4 lab dan 600+ transaksi.', ['Laravel', 'MySQL', 'REST API'], '', true, true],
      ['Kantin Pre-Order (PWA)', 'proyek', 'kantin-po.vercel.app', '2026-09-21', 'Siswa pesan makanan sebelum istirahat, antrean kantin berkurang sekitar 40%.', ['React', 'JavaScript', 'UI/UX'], '', true, true],
      ['Belajar Membuat Aplikasi Back-End untuk Pemula', 'sertifikat', 'dicoding.com/certificates/1OP8JL2N3XQK', '2026-07-30', 'Membangun RESTful API dengan Node.js dan Hapi.', ['REST API', 'JavaScript'], 'Dicoding', true, false],
      ['Bot Absensi Ekskul via Telegram', 'proyek', 'github.com/nadiarahma/absen-bot', '2026-06-12', 'Bot Python yang mencatat kehadiran 5 ekskul dan mengirim rekap mingguan ke pembina.', ['Python'], '', true, false],
      ['Juara 2 LKS Web Technologies Kabupaten', 'sertifikat', 'drive.google.com/file/d/lks-web', '2026-04-08', 'Membangun aplikasi lengkap dalam 2 hari lomba.', ['Laravel', 'JavaScript'], 'Dinas Pendidikan', true, false],
      ['Landing Page OSIS', 'proyek', 'github.com/nadiarahma/osis-web', '2025-10-17', 'Halaman informasi kegiatan OSIS dengan HTML dan CSS.', ['UI/UX'], '', true, false],
      ['Sertifikat Seminar Teknologi', 'sertifikat', '', '2025-09-01', 'Peserta seminar.', [], 'Panitia Seminar', false, false],
    ],
  },
  GAME: {
    portfolio: 'https://dimasarya.itch.io',
    profile: { name: 'Dimas Arya Saputra', kelas: 'XII PPLG 3', sekolah: 'SMK Negeri 1 Nusantara', bio: 'Game developer pemula yang sudah merilis 3 gim kecil. Paling betah di Godot dan senang mengikuti game jam.', email: 'dimas.arya@email.com', link: 'dimasarya.itch.io' },
    rows: [
      ['Pasar Malam: Gim Manajemen Lapak', 'proyek', 'dimasarya.itch.io/pasar-malam', '2026-10-28', 'Gim manajemen 2D dengan 12 level, diunduh 1.200 kali di itch.io.', ['Godot', 'Game Design', 'Pixel Art'], '', true, true],
      ['Game Jam Nasional 2026: "Mudik Rush"', 'proyek', 'dimasarya.itch.io/mudik-rush', '2026-08-17', 'Dibuat dalam 48 jam bersama tim 3 orang, masuk 10 besar dari 140 tim.', ['Game Jam', 'Unity', 'C#'], '', true, true],
      ['Unity Certified User: Programmer', 'sertifikat', 'credly.com/badges/unity-programmer-88a1', '2026-06-03', 'Lulus ujian sertifikasi pemrograman Unity.', ['Unity', 'C#'], 'Unity Technologies', true, false],
      ['Level Editor untuk Gim Platformer', 'proyek', 'github.com/dimasarya/platformer-editor', '2026-04-22', 'Alat bantu desain level berbasis tile yang mempercepat pembuatan level 3x.', ['Godot', 'Level Design'], '', true, false],
      ['Aset 3D Ruang Kelas Low-Poly', 'proyek', 'drive.google.com/file/d/aset-kelas', '2025-12-09', 'Paket 25 model low-poly untuk gim edukasi sekolah.', ['Blender', '3D Modeling'], '', true, false],
      ['Kelas Online Dasar Game Design', 'sertifikat', '', '2025-07-15', 'Kursus 4 minggu.', ['Game Design'], 'Coursera', false, false],
    ],
  },
  DESAIN: {
    portfolio: 'https://behance.net/salsakirana',
    profile: { name: 'Salsabila Kirana', kelas: 'XII DKV 2', sekolah: 'SMK Negeri 1 Nusantara', bio: 'Desainer visual yang suka identitas merek dan ilustrasi. Percaya desain yang baik itu jelas dulu, cantik kemudian.', email: 'salsa.kirana@email.com', link: 'behance.net/salsakirana' },
    rows: [
      ['Rebranding Koperasi Sekolah "KopSis"', 'proyek', 'behance.net/gallery/kopsis-rebrand', '2026-11-02', 'Logo, palet warna, dan kemasan baru. Penjualan merchandise naik 2x di bulan pertama.', ['Branding', 'Illustrator', 'Tipografi'], '', true, true],
      ['Seri Poster Kampanye Anti-Bullying', 'proyek', 'behance.net/gallery/poster-antibullying', '2026-09-10', '5 poster yang dipasang di 12 SMK se-kabupaten.', ['Poster', 'Ilustrasi'], '', true, true],
      ['Desain UI Aplikasi Perpustakaan', 'proyek', 'figma.com/file/perpus-app-ui', '2026-07-19', 'Prototipe 18 layar dengan design system sederhana, diuji ke 10 siswa.', ['UI Design', 'Figma'], '', true, false],
      ['Adobe Certified Professional: Visual Design', 'sertifikat', 'credly.com/badges/adobe-visual-design', '2026-05-27', 'Sertifikasi Photoshop dan Illustrator.', ['Photoshop', 'Illustrator'], 'Adobe', true, false],
      ['Ilustrasi Buku Cerita Anak "Si Kancil Modern"', 'proyek', 'canva.com/design/kancil-modern', '2026-02-14', '14 ilustrasi digital untuk buku cerita yang dicetak 200 eksemplar.', ['Ilustrasi'], '', true, false],
      ['Juara 1 Lomba Desain Poster HUT Kota', 'sertifikat', 'drive.google.com/file/d/juara-poster', '2025-08-20', 'Poster bertema "Kota Ramah Pejalan Kaki".', ['Poster'], 'Pemerintah Kota', true, false],
      ['Workshop Fotografi Produk', 'sertifikat', '', '2025-06-11', 'Workshop 1 hari.', ['Fotografi'], 'Komunitas Foto', false, false],
    ],
  },
};

const DEFAULT_ROLE = { TKJ: 'netadmin', RPL: 'webdev', GAME: 'gamedev', DESAIN: 'grafis' };

export function sampleData(jurusan) {
  const set = SETS[jurusan] || SETS.RPL;
  const now = Date.now();
  const key = SETS[jurusan] ? jurusan : 'RPL';
  return {
    onboarded: true,
    profile: { ...set.profile, jurusan: key },
    target: { goal: 'kerja', role: DEFAULT_ROLE[key], customName: '', customSkills: '', overrides: {} },
    cv: { headline: '', summary: '', phone: '0812-3456-7890', city: 'Bandung, Jawa Barat', portfolioUrl: set.portfolio, showQr: true },
    entries: set.rows.map(([title, type, url, date, result, tags, issuer, show, pinned], i) => ({
      id: uid(), title, type, url: url ? `https://${url}` : '', date, result, tags, issuer, show, pinned, order: i, createdAt: now - i * 1000,
    })),
  };
}
