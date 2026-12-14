// Mengenali platform dari tautan, supaya kartu bisa menulis "Lihat repo", "Buka desain", dst.
const PLATFORMS = [
  { re: /github\.com/i, name: 'GitHub', verb: 'Lihat repo', kind: 'repo' },
  { re: /gitlab\.com/i, name: 'GitLab', verb: 'Lihat repo', kind: 'repo' },
  { re: /itch\.io/i, name: 'itch.io', verb: 'Mainkan', kind: 'play' },
  { re: /figma\.com/i, name: 'Figma', verb: 'Buka desain', kind: 'visual' },
  { re: /canva\.(com|link)/i, name: 'Canva', verb: 'Buka desain', kind: 'visual' },
  { re: /behance\.net/i, name: 'Behance', verb: 'Lihat karya', kind: 'visual' },
  { re: /dribbble\.com/i, name: 'Dribbble', verb: 'Lihat karya', kind: 'visual' },
  { re: /(youtube\.com|youtu\.be)/i, name: 'YouTube', verb: 'Tonton video', kind: 'video' },
  { re: /drive\.google\.com|docs\.google\.com/i, name: 'Google Drive', verb: 'Buka berkas', kind: 'file' },
  { re: /linkedin\.com/i, name: 'LinkedIn', verb: 'Lihat postingan', kind: 'post' },
  { re: /credly\.com/i, name: 'Credly', verb: 'Verifikasi', kind: 'cert' },
  { re: /dicoding\.com/i, name: 'Dicoding', verb: 'Verifikasi', kind: 'cert' },
  { re: /netacad\.com|cisco\.com/i, name: 'Cisco', verb: 'Verifikasi', kind: 'cert' },
  { re: /mikrotik\.com/i, name: 'MikroTik', verb: 'Verifikasi', kind: 'cert' },
  { re: /coursera\.org/i, name: 'Coursera', verb: 'Verifikasi', kind: 'cert' },
  { re: /vercel\.app|netlify\.app|github\.io/i, name: 'Live demo', verb: 'Buka demo', kind: 'live' },
];

export function linkInfo(url) {
  if (!url) return null;
  const hit = PLATFORMS.find((p) => p.re.test(url));
  if (hit) return hit;
  let host = '';
  try { host = new URL(normalizeUrl(url)).hostname.replace(/^www\./, ''); } catch { host = url; }
  return { name: host, verb: 'Buka tautan', kind: 'link' };
}

export function normalizeUrl(url) {
  const u = (url || '').trim();
  if (!u) return '';
  return /^https?:\/\//i.test(u) ? u : `https://${u}`;
}

export function isValidUrl(url) {
  if (!url) return false;
  try {
    const u = new URL(normalizeUrl(url));
    return u.hostname.includes('.');
  } catch { return false; }
}

// Tebakan jenis dari tautan: platform sertifikat berarti sertifikat.
export function guessType(url) {
  const info = linkInfo(url);
  return info && info.kind === 'cert' ? 'sertifikat' : null;
}
