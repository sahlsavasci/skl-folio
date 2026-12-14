import { useState } from 'react';
import { buildLinkedInText } from '../lib/linkedin.js';

function CopyBlock({ label, hint, text, rows }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    setDone(true); setTimeout(() => setDone(false), 1600);
  };
  return (
    <div className="copy-block">
      <div className="copy-head">
        <div><strong>{label}</strong><small>{hint}</small></div>
        <button type="button" className="btn btn-small" onClick={copy}>{done ? 'Tersalin ✓' : 'Salin'}</button>
      </div>
      <textarea readOnly rows={rows} value={text} onFocus={(e) => e.target.select()} />
    </div>
  );
}

export default function LinkedInModal({ data, onClose }) {
  const t = buildLinkedInText(data);
  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--wide" role="dialog" aria-modal="true" aria-label="Teks untuk LinkedIn">
        <div className="modal-head">
          <h2>Teks siap tempel untuk LinkedIn</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup">×</button>
        </div>
        <CopyBlock label="Judul profil (Headline)" hint="Profil › Edit intro › Headline" text={t.headline} rows={2} />
        <CopyBlock label="Tentang (About)" hint="Profil › Tentang" text={t.about} rows={8} />
        <CopyBlock label="Unggulan (Featured)" hint="Profil › Tambah bagian › Unggulan › Tambah tautan. Satu tautan per karya." text={t.featured || 'Belum ada karya yang ditampilkan.'} rows={10} />
      </div>
    </div>
  );
}
