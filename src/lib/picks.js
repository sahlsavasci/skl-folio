import { isValidUrl, linkInfo } from './links.js';

// Saran "5 teratas": skor sederhana yang bisa dijelaskan ke juri.
const GENERIC = /(webinar|seminar|peserta|kehadiran|workshop)/i;

export function scoreEntry(e, now = Date.now()) {
  let score = 0;
  const reasons = [];
  if (e.date) {
    const months = (now - new Date(`${e.date}T00:00:00`).getTime()) / (30 * 864e5);
    const pts = Math.max(0, 30 - months * 2);
    score += pts;
    if (months <= 6) reasons.push('baru');
  }
  if (e.type === 'proyek') { score += 25; reasons.push('proyek nyata'); }
  else if (GENERIC.test(`${e.title} ${e.result}`)) { score -= 20; }
  else { score += 10; reasons.push('sertifikasi resmi'); }
  if (isValidUrl(e.url)) {
    score += 15;
    const k = linkInfo(e.url).kind;
    if (k === 'repo' || k === 'live' || k === 'play') { score += 8; reasons.push('ada bukti yang bisa dibuka'); }
    else if (k === 'cert') { score += 6; reasons.push('bisa diverifikasi'); }
    else reasons.push('ada tautan');
  } else reasons.push('belum ada tautan');
  if (/\d/.test(e.result)) { score += 12; reasons.push('hasil terukur'); }
  if ((e.result || '').length > 50) score += 5;
  score += Math.min(e.tags.length, 3) * 3;
  if (/juara|lomba|lks/i.test(e.title)) { score += 12; reasons.push('prestasi'); }
  return { score: Math.round(score), reasons: reasons.filter((r) => r !== 'belum ada tautan' || true).slice(0, 3) };
}

export function topPicks(entries, n = 5) {
  return entries
    .map((e) => ({ entry: e, ...scoreEntry(e) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n);
}
