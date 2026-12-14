import { useState } from 'react';
import { buildStory } from '../lib/story.js';

const QUESTIONS = [
  ['problem', 'Masalah apa yang diselesaikan?', 'Misal: buku pinjam alat lab sering hilang dan data tidak rapi'],
  ['role', 'Apa peranmu?', 'Misal: membuat backend dan database sendirian'],
  ['tools', 'Alat atau teknologi apa yang dipakai?', 'Misal: Laravel, MySQL, Figma'],
  ['outcome', 'Apa hasilnya? Pakai angka kalau bisa.', 'Misal: dipakai 4 lab dengan 600+ transaksi'],
];

function Copy({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="btn btn-small" onClick={async () => { try { await navigator.clipboard.writeText(text); } catch { /* diabaikan */ } setDone(true); setTimeout(() => setDone(false), 1500); }}>
      {done ? 'Tersalin ✓' : 'Salin'}
    </button>
  );
}

export default function StoryModal({ entry, onSave, onClose }) {
  const [a, setA] = useState(() => ({
    problem: entry.story?.problem || '',
    role: entry.story?.role || '',
    tools: entry.story?.tools || entry.tags.join(', '),
    outcome: entry.story?.outcome || entry.result || '',
  }));
  const [tab, setTab] = useState('caseStudy');
  const s = buildStory(entry, a);
  const filled = Object.values(a).filter((v) => v.trim()).length;
  const texts = { cv: s.cv, caseStudy: s.caseStudy, linkedin: s.linkedin };

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--story" role="dialog" aria-modal="true" aria-label="Tulis cerita proyek">
        <div className="modal-head">
          <div>
            <p className="eyebrow">Penulis cerita proyek · {filled}/4</p>
            <h2>{entry.title}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup">×</button>
        </div>
        <div className="story">
          <div className="story-q">
            {QUESTIONS.map(([k, q, ph], i) => (
              <label className="field" key={k}>
                <span><em className="qno">{i + 1}</em>{q}</span>
                <textarea rows={2} value={a[k]} placeholder={ph} onChange={(e) => setA({ ...a, [k]: e.target.value })} />
              </label>
            ))}
          </div>
          <div className="story-out">
            <div className="seg">
              {[['caseStudy', 'Studi kasus'], ['cv', 'Baris CV'], ['linkedin', 'LinkedIn / Behance']].map(([k, l]) => (
                <button type="button" key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
              ))}
            </div>
            <div className="story-text">{texts[tab]}</div>
            <div className="story-actions">
              <Copy text={texts[tab]} />
              <button type="button" className="btn btn-primary" onClick={() => onSave({ story: a, result: s.cv.slice(0, 300) })}>Simpan & pakai baris CV</button>
            </div>
            <p className="muted small">“Simpan” menyimpan jawabanmu dan memakai baris CV sebagai kalimat hasil di catatan ini.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
