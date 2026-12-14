import { getTemplate } from './templates.js';
import { normalizeUrl, isValidUrl } from './links.js';
import { sortEntries } from './store.js';

// Teks siap tempel untuk bagian "Unggulan / Featured" dan "Tentang" di LinkedIn.
export function buildLinkedInText(data) {
  const { profile } = data;
  const tpl = getTemplate(profile.jurusan);
  const visible = sortEntries(data.entries.filter((e) => e.show));
  const ordered = [...visible.filter((e) => e.pinned), ...visible.filter((e) => !e.pinned)];
  const top = ordered.slice(0, 5);
  const skills = [...new Set(visible.flatMap((e) => e.tags))].slice(0, 8);

  const headline = `${tpl.role} | Siswa ${tpl.short}${profile.sekolah ? ` ${profile.sekolah}` : ''}${skills.length ? ` | ${skills.slice(0, 3).join(' · ')}` : ''}`;

  const about = [
    profile.bio || `Siswa ${tpl.label} yang fokus pada ${skills.slice(0, 3).join(', ') || 'bidang keahlian saya'}.`,
    '',
    `Sejauh ini saya telah menyelesaikan ${visible.filter((e) => e.type === 'proyek').length} proyek dan ${visible.filter((e) => e.type === 'sertifikat').length} sertifikat, antara lain:`,
    ...top.map((e) => `• ${e.title}${e.result ? `: ${e.result.replace(/\.$/, '')}` : ''}`),
    '',
    skills.length ? `Keahlian: ${skills.join(', ')}` : '',
  ].filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n').trim();

  const featured = top.map((e, i) => {
    const lines = [`${i + 1}. ${e.title}`];
    if (e.result) lines.push(`   Deskripsi: ${e.result}`);
    if (isValidUrl(e.url)) lines.push(`   Tautan: ${normalizeUrl(e.url)}`);
    if (e.tags.length) lines.push(`   Keahlian: ${e.tags.join(', ')}`);
    return lines.join('\n');
  }).join('\n\n');

  return { headline, about, featured };
}
