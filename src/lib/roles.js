// Definisi tujuan dan peran. Tambah peran baru cukup di file ini.
// Setiap keahlian: name, kw (kata kunci yang dicari di tag, judul, dan hasil catatan), tip (saran konkret kalau masih celah).

const S = {
  routing: { name: 'Routing & Switching', kw: ['routing', 'mikrotik', 'cisco', 'ccna', 'mtcna', 'ospf', 'router', 'switch'], tip: 'Buat lab routing statis + OSPF di Packet Tracer atau GNS3, lalu unggah file topologi dan tangkapan layarnya ke Drive.' },
  vlan: { name: 'VLAN & Segmentasi', kw: ['vlan', 'segmentasi', 'subnet', 'trunk'], tip: 'Rancang ulang jaringan satu lab jadi 3 VLAN (guru, siswa, server) dan dokumentasikan tabel IP-nya.' },
  linux: { name: 'Server Linux', kw: ['linux', 'debian', 'ubuntu', 'server', 'nginx', 'apache', 'bind'], tip: 'Pasang Debian di VirtualBox dengan web server Nginx dan DNS lokal, tulis langkahnya di README GitHub.' },
  security: { name: 'Keamanan Jaringan', kw: ['firewall', 'keamanan', 'security', 'vpn', 'filter', 'siber'], tip: 'Ikuti kelas gratis Cisco "Introduction to Cybersecurity" di NetAcad, lalu terapkan aturan firewall sederhana di MikroTik.' },
  wireless: { name: 'Wireless & Hotspot', kw: ['wireless', 'wifi', 'hotspot', 'access point', 'radius'], tip: 'Atur hotspot dengan login voucher di MikroTik dan catat berapa pengguna yang dilayani.' },
  monitoring: { name: 'Monitoring Jaringan', kw: ['monitoring', 'zabbix', 'grafana', 'cacti', 'the dude', 'uptime'], tip: 'Pasang The Dude atau Zabbix untuk memantau perangkat di lab, simpan grafik seminggu sebagai bukti.' },
  fiber: { name: 'Fiber Optik', kw: ['fiber', 'fo', 'otdr', 'splicing', 'ftth'], tip: 'Ikut pelatihan splicing di sekolah atau mitra ISP, minta sertifikat dan foto hasil sambungan.' },
  hardware: { name: 'Perakitan & Perbaikan PC', kw: ['rakit', 'hardware', 'perbaikan', 'troubleshoot', 'instal', 'install', 'pc'], tip: 'Dokumentasikan perakitan atau perbaikan 1 PC dari awal sampai menyala (foto tiap langkah + checklist).' },
  helpdesk: { name: 'Layanan Pengguna', kw: ['helpdesk', 'support', 'pengguna', 'siswa', 'guru', 'layanan'], tip: 'Bantu jadi helpdesk IT saat ujian sekolah, catat jumlah masalah yang kamu tangani.' },

  html: { name: 'HTML, CSS & JavaScript', kw: ['javascript', 'html', 'css', 'js', 'typescript', 'web', 'landing'], tip: 'Buat satu halaman responsif (misal profil kelas) dan deploy gratis di Vercel atau GitHub Pages.' },
  frontend: { name: 'Framework Frontend', kw: ['react', 'vue', 'next', 'svelte', 'angular', 'pwa', 'tailwind'], tip: 'Bangun ulang satu proyek lama memakai React + Vite dan deploy ke Vercel.' },
  backend: { name: 'Backend & API', kw: ['laravel', 'php', 'node', 'express', 'api', 'rest', 'back-end', 'backend', 'python', 'django'], tip: 'Buat REST API sederhana (CRUD data siswa) dengan Laravel atau Express, dokumentasikan endpoint-nya di README.' },
  database: { name: 'Database', kw: ['mysql', 'database', 'sql', 'postgres', 'mongodb', 'firebase', 'transaksi'], tip: 'Rancang ERD untuk satu aplikasi sekolah dan sertakan file .sql di repo GitHub.' },
  git: { name: 'Git & Kolaborasi', kw: ['git', 'github', 'gitlab', 'tim', 'kolaborasi'], tip: 'Pindahkan semua proyek ke GitHub dengan README yang rapi dan riwayat commit yang jelas.' },
  mobile: { name: 'Aplikasi Mobile', kw: ['flutter', 'android', 'kotlin', 'mobile', 'react native'], tip: 'Buat aplikasi Flutter kecil (to-do atau jadwal pelajaran) dan bagikan APK-nya lewat Drive.' },
  uiux: { name: 'UI/UX', kw: ['ui/ux', 'ui', 'ux', 'figma', 'prototipe', 'prototype', 'wireframe', 'design system', 'layar'], tip: 'Desain ulang satu aplikasi yang sering dipakai siswa di Figma, uji ke 5 teman, dan tulis temuannya.' },

  engine: { name: 'Game Engine', kw: ['unity', 'godot', 'unreal', 'construct', 'gamemaker'], tip: 'Selesaikan satu gim kecil yang bisa dimainkan dari awal sampai akhir di Godot atau Unity, unggah ke itch.io.' },
  gamecode: { name: 'Pemrograman Gim', kw: ['c#', 'gdscript', 'c++', 'programmer', 'editor', 'script'], tip: 'Tulis sistem gim sendiri (inventory atau dialog) dan unggah kodenya ke GitHub.' },
  gamedesign: { name: 'Game Design', kw: ['game design', 'level', 'mekanik', 'gameplay', 'manajemen', 'platformer'], tip: 'Tulis game design document 2 halaman untuk satu ide gim, lalu buat prototipe satu level.' },
  jam: { name: 'Game Jam & Rilis', kw: ['game jam', 'jam', 'itch', 'rilis', 'diunduh', 'download'], tip: 'Ikut game jam online berikutnya di itch.io (misal GMTK atau Indonesia Game Jam) dan selesaikan dalam 48 jam.' },
  art: { name: 'Aset Visual Gim', kw: ['pixel art', 'pixel', '3d', 'blender', 'low-poly', 'sprite', 'aset', 'modeling'], tip: 'Buat paket 10 sprite atau 10 model low-poly bertema sama dan pamerkan di itch.io atau ArtStation.' },

  branding: { name: 'Branding & Logo', kw: ['branding', 'logo', 'identitas', 'rebrand', 'kemasan'], tip: 'Buat identitas merek lengkap (logo, warna, font, contoh penerapan) untuk UMKM di sekitar rumah.' },
  illustration: { name: 'Ilustrasi', kw: ['ilustrasi', 'illustration', 'gambar', 'buku cerita', 'karakter'], tip: 'Buat seri 5 ilustrasi bertema sama dan unggah sebagai satu proyek di Behance.' },
  layout: { name: 'Layout & Tipografi', kw: ['poster', 'tipografi', 'layout', 'majalah', 'brosur', 'publikasi'], tip: 'Rancang ulang satu brosur sekolah dengan grid dan hierarki tipografi yang rapi, tampilkan versi sebelum dan sesudah.' },
  tools: { name: 'Adobe / Software Desain', kw: ['photoshop', 'illustrator', 'adobe', 'coreldraw', 'affinity', 'canva'], tip: 'Ambil sertifikasi Adobe Certified Professional atau selesaikan kursus gratis Adobe Express.' },
  photo: { name: 'Fotografi & Editing', kw: ['fotografi', 'foto', 'photo', 'editing', 'retouch'], tip: 'Buat seri foto produk untuk kantin sekolah lengkap dengan hasil edit sebelum dan sesudah.' },
  motion: { name: 'Motion & Video', kw: ['motion', 'video', 'animasi', 'after effects', 'premiere'], tip: 'Buat video motion 15 detik untuk promosi kegiatan OSIS dan unggah ke YouTube atau Instagram.' },

  prestasi: { name: 'Prestasi & Lomba', kw: ['juara', 'lomba', 'lks', 'olimpiade', 'finalis', 'besar', 'kompetisi', 'jam'], tip: 'Ikut satu lomba tingkat kota atau provinsi (LKS, lomba desain, atau hackathon pelajar), sertifikat finalis pun bernilai.' },
  certification: { name: 'Sertifikasi Resmi', kw: ['certified', 'sertifikasi', 'mtcna', 'ccna', 'bnsp', 'unity certified', 'adobe certified', 'dicoding'], tip: 'Ambil satu sertifikasi resmi yang terjangkau: Dicoding (gratis), Cisco NetAcad, atau MTCNA lewat sekolah.' },
  impact: { name: 'Dampak Terukur', kw: ['dipakai', 'siswa', 'naik', 'berkurang', 'lebih cepat', 'diunduh', '%'], tip: 'Tambahkan angka di setiap hasil proyek: berapa orang yang memakai, berapa waktu yang dihemat.' },
  documentation: { name: 'Dokumentasi & Tulisan', kw: ['dokumentasi', 'laporan', 'readme', 'artikel', 'tulisan', 'presentasi'], tip: 'Tulis artikel 500 kata tentang proyek terbaikmu di Medium atau LinkedIn: masalah, proses, hasil.' },
  leadership: { name: 'Organisasi & Kepemimpinan', kw: ['osis', 'ketua', 'organisasi', 'ekskul', 'panitia', 'tim'], tip: 'Catat peranmu di OSIS, ekskul, atau kepanitiaan sebagai entri baru beserta hasilnya.' },
};

export const ROLES = [
  { id: 'netadmin', label: 'Network Administrator', jurusan: 'TKJ', skills: ['routing', 'vlan', 'linux', 'security', 'monitoring', 'wireless'] },
  { id: 'teknisi', label: 'Teknisi Jaringan', jurusan: 'TKJ', skills: ['fiber', 'wireless', 'routing', 'hardware', 'vlan'] },
  { id: 'itsupport', label: 'IT Support', jurusan: 'TKJ', skills: ['hardware', 'helpdesk', 'linux', 'wireless', 'security'] },
  { id: 'webdev', label: 'Junior Web Developer', jurusan: 'RPL', skills: ['html', 'frontend', 'backend', 'database', 'git', 'uiux'] },
  { id: 'mobiledev', label: 'Junior Mobile Developer', jurusan: 'RPL', skills: ['mobile', 'backend', 'database', 'git', 'uiux'] },
  { id: 'gamedev', label: 'Game Developer', jurusan: 'GAME', skills: ['engine', 'gamecode', 'gamedesign', 'jam', 'art', 'git'] },
  { id: 'gameartist', label: 'Game Artist', jurusan: 'GAME', skills: ['art', 'illustration', 'engine', 'jam', 'motion'] },
  { id: 'uiux', label: 'UI/UX Designer', jurusan: 'DESAIN', skills: ['uiux', 'layout', 'branding', 'tools', 'html'] },
  { id: 'grafis', label: 'Desainer Grafis', jurusan: 'DESAIN', skills: ['branding', 'illustration', 'layout', 'tools', 'photo', 'motion'] },
];

// Bidang inti per jurusan, dipakai untuk tujuan PKL dan Kuliah.
const CORE = {
  TKJ: { field: 'jaringan komputer', skills: ['routing', 'vlan', 'linux', 'hardware', 'wireless'] },
  RPL: { field: 'pengembangan perangkat lunak', skills: ['html', 'backend', 'database', 'git', 'frontend'] },
  GAME: { field: 'pengembangan gim', skills: ['engine', 'gamecode', 'gamedesign', 'art', 'jam'] },
  DESAIN: { field: 'desain komunikasi visual', skills: ['branding', 'illustration', 'layout', 'tools', 'uiux'] },
};

export const GOALS = [
  { id: 'pkl', label: 'PKL', title: 'Cari tempat PKL', desc: 'Tonjolkan keterampilan praktis inti jurusanmu dan bukti kamu cepat belajar.' },
  { id: 'kerja', label: 'Kerja', title: 'Melamar kerja', desc: 'Pilih posisi yang dituju. Folio mencocokkan karya dengan keahlian yang dicari perusahaan.' },
  { id: 'kuliah', label: 'Kuliah', title: 'Daftar kuliah / beasiswa', desc: 'Tonjolkan prestasi, sertifikasi resmi, dan proyek yang menunjukkan kedalaman.' },
];

export const SKILLS = S;

// Bentuk target lengkap dari pilihan siswa.
export function resolveTarget(target, jurusan) {
  const core = CORE[jurusan] || CORE.RPL;
  const goal = target?.goal || 'kerja';
  if (goal === 'pkl') {
    return {
      goal, label: `PKL bidang ${core.field}`, short: 'PKL', field: core.field,
      skills: [...core.skills, 'impact'].map((k) => ({ id: k, ...S[k] })),
      weights: { proyek: 25, sertifikat: 12, prestasi: 8 },
    };
  }
  if (goal === 'kuliah') {
    return {
      goal, label: `Kuliah bidang ${core.field}`, short: 'Kuliah', field: core.field,
      skills: ['prestasi', 'certification', 'documentation', 'leadership', ...core.skills.slice(0, 2)].map((k) => ({ id: k, ...S[k] })),
      weights: { proyek: 15, sertifikat: 18, prestasi: 22 },
    };
  }
  if (target?.role === 'custom') {
    const names = (target.customSkills || '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 8);
    return {
      goal, label: target.customName || 'Posisi lainnya', short: target.customName || 'Lainnya', field: target.customName || 'posisi pilihan',
      skills: names.map((n) => ({ id: `c-${n.toLowerCase()}`, name: n, kw: [n.toLowerCase()], tip: `Buat satu proyek kecil yang memakai ${n} dan catat hasilnya dengan angka.` })),
      weights: { proyek: 25, sertifikat: 10, prestasi: 8 },
    };
  }
  const role = ROLES.find((r) => r.id === target?.role) || ROLES.find((r) => r.jurusan === jurusan) || ROLES[0];
  return {
    goal, role: role.id, label: role.label, short: role.label, field: role.label,
    skills: role.skills.map((k) => ({ id: k, ...S[k] })),
    weights: { proyek: 25, sertifikat: 10, prestasi: 8 },
  };
}

// Teks yang dicocokkan dengan kata kunci keahlian.
export function entryText(e) {
  return ` ${[e.tags.join(' '), e.title, e.result, e.issuer].join(' ').toLowerCase()} `;
}

export function matchSkill(e, skill) {
  const tagsLower = e.tags.map((t) => t.toLowerCase());
  const text = entryText(e);
  return skill.kw.some((k) => tagsLower.includes(k) || (k.length <= 3 ? new RegExp(`[^a-z]${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^a-z]`).test(text) : text.includes(k)));
}
