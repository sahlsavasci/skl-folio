// Template per jurusan: menentukan urutan bagian, judul, dan gaya kartu di halaman portofolio.
export const JURUSAN = {
  TKJ: {
    label: 'Teknik Komputer & Jaringan',
    short: 'TKJ',
    role: 'Network & System Administrator',
    order: ['sertifikat', 'proyek'],
    titles: { sertifikat: 'Sertifikasi & Kompetensi', proyek: 'Proyek Jaringan' },
    style: 'tkj',
    tags: ['MikroTik', 'Cisco', 'Routing', 'VLAN', 'Linux Server', 'Firewall', 'Fiber Optik', 'Wireless', 'Mikrotik Hotspot', 'DNS', 'Monitoring'],
  },
  RPL: {
    label: 'Rekayasa Perangkat Lunak',
    short: 'RPL',
    role: 'Software Developer',
    order: ['proyek', 'sertifikat'],
    titles: { proyek: 'Proyek & Repositori', sertifikat: 'Sertifikat' },
    style: 'rpl',
    tags: ['React', 'Laravel', 'JavaScript', 'PHP', 'Python', 'MySQL', 'Flutter', 'REST API', 'UI/UX', 'Git'],
  },
  GAME: {
    label: 'Pengembangan Perangkat Lunak & Gim',
    short: 'Game Dev',
    role: 'Game Developer',
    order: ['proyek', 'sertifikat'],
    titles: { proyek: 'Gim & Proyek', sertifikat: 'Sertifikat' },
    style: 'game',
    tags: ['Unity', 'Godot', 'C#', 'Game Design', 'Pixel Art', 'Level Design', '3D Modeling', 'Blender', 'Game Jam'],
  },
  DESAIN: {
    label: 'Desain Komunikasi Visual',
    short: 'Desain',
    role: 'Visual Designer',
    order: ['proyek', 'sertifikat'],
    titles: { proyek: 'Karya Visual', sertifikat: 'Sertifikat' },
    style: 'desain',
    tags: ['Branding', 'Ilustrasi', 'Poster', 'UI Design', 'Figma', 'Photoshop', 'Illustrator', 'Tipografi', 'Fotografi', 'Motion'],
  },
};

export const JURUSAN_KEYS = Object.keys(JURUSAN);

export function getTemplate(key) {
  return JURUSAN[key] || JURUSAN.RPL;
}
