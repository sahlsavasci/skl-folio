import { isValidUrl, linkInfo } from './links.js';
import { matchSkill } from './roles.js';
import { getTemplate } from './templates.js';

const GENERIC = /(webinar|seminar|peserta|kehadiran)/i;
const PRESTASI = /(juara|lomba|lks|olimpiade|finalis|10 besar|kompetisi)/i;

// Menilai satu catatan terhadap tujuan. Mengembalikan skor dan alasan singkat.
export function scoreForTarget(e, target, now = Date.now()) {
  let score = 0;
  const reasons = [];
  const matched = target.skills.filter((s) => matchSkill(e, s));
  if (matched.length) {
    score += 18 + matched.length * 12;
    reasons.push(`cocok: ${matched.slice(0, 3).map((s) => s.name).join(', ')}`);
  } else {
    score -= 15;
  }
  if (e.type === 'proyek') { score += target.weights.proyek; reasons.push('proyek nyata'); }
  else if (GENERIC.test(`${e.title} ${e.result}`)) { score -= 25; reasons.push('sertifikat umum'); }
  else { score += target.weights.sertifikat; }
  if (PRESTASI.test(`${e.title} ${e.result}`)) { score += target.weights.prestasi + 6; reasons.push('prestasi'); }
  if (e.date) {
    const months = (now - new Date(`${e.date}T00:00:00`).getTime()) / (30 * 864e5);
    score += Math.max(0, 20 - months * 1.5);
    if (months <= 6) reasons.push('baru');
  }
  if (isValidUrl(e.url)) {
    const k = linkInfo(e.url).kind;
    score += 10;
    if (k === 'repo' || k === 'live' || k === 'play' || k === 'visual') { score += 6; reasons.push('bukti bisa dibuka'); }
    else if (k === 'cert') { score += 6; reasons.push('bisa diverifikasi'); }
  } else {
    score -= 8; reasons.push('tanpa tautan');
  }
  if (/\d/.test(e.result)) { score += 8; reasons.push('hasil terukur'); }
  return { score: Math.round(score), reasons: reasons.slice(0, 4), matched: matched.map((s) => s.id) };
}

export const MAX_PICKS = { proyek: 4, sertifikat: 3 };

// Semua catatan dinilai (termasuk arsip). Pilihan otomatis: skor tertinggi per jenis, lalu ditimpa pilihan manual.
export function rankForTarget(entries, target, overrides = {}) {
  const scored = entries.map((e) => ({ entry: e, ...scoreForTarget(e, target) })).sort((a, b) => b.score - a.score);
  const count = { proyek: 0, sertifikat: 0 };
  for (const s of scored) {
    const t = s.entry.type;
    s.auto = s.score >= 45 && count[t] < MAX_PICKS[t];
    if (s.auto) count[t] += 1;
    const o = overrides[s.entry.id];
    s.manual = o === true || o === false;
    s.selected = s.manual ? o : s.auto;
  }
  return scored;
}

// Peta keahlian: semua keahlian target + tag lain, dengan jumlah bukti per jenis.
export function skillMap(entries, target) {
  const rows = target.skills.map((s) => {
    const ev = entries.filter((e) => matchSkill(e, s));
    return {
      ...s,
      proyek: ev.filter((e) => e.type === 'proyek').length,
      sertifikat: ev.filter((e) => e.type === 'sertifikat').length,
      evidence: ev.map((e) => e.title),
    };
  });
  const covered = new Set();
  for (const e of entries) for (const s of target.skills) if (matchSkill(e, s)) e.tags.forEach((t) => covered.add(t.toLowerCase()));
  const other = new Map();
  for (const e of entries) for (const t of e.tags) {
    if (covered.has(t.toLowerCase())) continue;
    const cur = other.get(t) || { name: t, proyek: 0, sertifikat: 0 };
    cur[e.type] += 1;
    other.set(t, cur);
  }
  const gaps = rows.filter((r) => r.proyek + r.sertifikat === 0);
  const thin = rows.filter((r) => r.proyek === 0 && r.sertifikat > 0);
  return { rows, other: [...other.values()].sort((a, b) => (b.proyek + b.sertifikat) - (a.proyek + a.sertifikat)), gaps, thin, ready: rows.length - gaps.length };
}

// Ringkasan profil otomatis untuk CV.
export function autoSummary(profile, target, picks, map) {
  const tpl = getTemplate(profile.jurusan);
  const strong = map.rows.filter((r) => r.proyek + r.sertifikat > 0).sort((a, b) => (b.proyek * 2 + b.sertifikat) - (a.proyek * 2 + a.sertifikat)).slice(0, 3).map((r) => r.name);
  const nP = picks.filter((p) => p.type === 'proyek').length;
  const nS = picks.length - nP;
  const best = picks.find((p) => p.type === 'proyek' && p.result) || picks[0];
  const skills = strong.length ? strong.join(', ').replace(/, ([^,]*)$/, ', serta $1') : tpl.label;
  const evidence = `${nP ? `${nP} proyek` : ''}${nP && nS ? ' dan ' : ''}${nS ? `${nS} sertifikat` : ''}`;
  const bestLine = best?.result ? ` Salah satunya: ${best.title.replace(/[.]$/, '')}, ${lowerFirst(best.result.replace(/\.$/, ''))}.` : '';
  const kelas = profile.kelas ? `kelas ${profile.kelas} ` : '';
  if (target.goal === 'pkl') return `Siswa ${kelas}jurusan ${tpl.label} yang mencari tempat PKL di bidang ${target.field}. Terbiasa dengan ${skills}, dibuktikan lewat ${evidence || 'karya sekolah'}.${bestLine} Siap belajar cepat dan bekerja dalam tim.`;
  if (target.goal === 'kuliah') return `Siswa ${kelas}jurusan ${tpl.label} yang ingin melanjutkan studi di bidang ${target.field}. Memiliki pengalaman di ${skills} lewat ${evidence || 'karya sekolah'}.${bestLine} Senang mendalami masalah dan mendokumentasikan proses.`;
  return `Lulusan SMK jurusan ${tpl.label} yang siap bekerja sebagai ${target.label}. Berpengalaman di ${skills}, dibuktikan lewat ${evidence || 'karya sekolah'}.${bestLine}`;
}

function lowerFirst(s) { return s ? s[0].toLowerCase() + s.slice(1) : s; }
