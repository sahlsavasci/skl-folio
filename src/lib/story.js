// Penulis cerita proyek: empat jawaban singkat jadi tiga versi teks siap salin.
const clean = (s) => (s || '').trim().replace(/\s+/g, ' ').replace(/[.。]+$/, '');
const lower = (s) => (s && !/^[A-Z]{2}/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const upper = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const list = (s) => clean(s).split(/\s*,\s*/).filter(Boolean).join(', ').replace(/, ([^,]*)$/, ', dan $1');

export function buildStory(entry, a) {
  const title = clean(entry.title);
  const problem = clean(a.problem);
  const role = clean(a.role);
  const tools = list(a.tools);
  const outcome = clean(a.outcome);

  // Baris CV tidak mengulang judul (judul sudah jadi heading di CV).
  const cv = [
    role ? `${upper(role)}${problem ? ` untuk mengatasi ${lower(problem)}` : ''}.` : problem ? `Mengatasi ${lower(problem)}.` : '',
    outcome ? `${upper(outcome)}.` : '',
  ].filter(Boolean).join(' ');

  const caseStudy = [
    problem && `${upper(problem)}.`,
    `Dalam proyek ${title}, ${role ? `peran saya adalah ${lower(role)}` : 'saya mencari solusinya'}.`,
    tools && `Saya memakai ${tools}.`,
    outcome && `Hasilnya, ${lower(outcome)}.`,
  ].filter(Boolean).join(' ');

  const tags = entry.tags.slice(0, 4).map((t) => `#${t.replace(/[^\p{L}\p{N}]/gu, '')}`).filter((t) => t.length > 1);
  const linkedin = [
    `Proyek SKL: ${title}`,
    '',
    problem && `Masalahnya: ${lower(problem)}.`,
    role && `Peran saya: ${lower(role)}.`,
    tools && `Alat yang saya pakai: ${tools}.`,
    outcome && `Hasilnya: ${lower(outcome)}.`,
    '',
    entry.url ? `Lihat hasilnya di sini: ${entry.url}` : '',
    '',
    ['#SMK', '#SKL', ...tags].join(' '),
  ].filter((l, i, arr) => l !== false && !(l === '' && arr[i - 1] === '')).join('\n').trim();

  return { cv, caseStudy, linkedin };
}
