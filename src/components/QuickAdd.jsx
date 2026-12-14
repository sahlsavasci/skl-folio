import { useEffect, useRef, useState } from 'react';
import TagInput from './TagInput.jsx';
import { getTemplate } from '../lib/templates.js';
import { guessType, isValidUrl, linkInfo } from '../lib/links.js';
import { today } from '../lib/store.js';

const blank = () => ({ title: '', type: 'proyek', url: '', date: today(), result: '', issuer: '', tags: [], show: true });

export default function QuickAdd({ initial, prefill, jurusan, onSave, onCancel, autoFocus = true }) {
  const [f, setF] = useState(() => (initial ? { ...initial } : { ...blank(), ...(prefill ? { tags: prefill.tags } : {}) }));
  const [touchedType, setTouchedType] = useState(!!initial);
  const [error, setError] = useState('');
  const titleRef = useRef(null);
  const tpl = getTemplate(jurusan);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => { if (autoFocus) titleRef.current?.focus(); }, [autoFocus]);

  const onUrl = (v) => {
    set('url', v);
    const g = guessType(v);
    if (g && !touchedType) set('type', g);
  };

  const submit = (e) => {
    e?.preventDefault();
    if (!f.title.trim()) { setError('Judul wajib diisi.'); titleRef.current?.focus(); return; }
    if (f.url && !isValidUrl(f.url)) { setError('Tautan sepertinya belum benar. Contoh: github.com/nama/proyek'); return; }
    setError('');
    onSave({ ...f, title: f.title.trim(), url: f.url.trim(), result: f.result.trim(), issuer: f.issuer.trim() });
    if (!initial) { setF(blank()); setTouchedType(false); titleRef.current?.focus(); }
  };

  const info = isValidUrl(f.url) ? linkInfo(f.url) : null;
  const left = 140 - f.result.length;

  return (
    <form className="qa" onSubmit={submit} onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit(e); }}>
      <div className="qa-type" role="radiogroup" aria-label="Jenis">
        {['proyek', 'sertifikat'].map((t) => (
          <button type="button" key={t} role="radio" aria-checked={f.type === t}
            className={f.type === t ? 'on' : ''} onClick={() => { set('type', t); setTouchedType(true); }}>
            {t === 'proyek' ? 'Proyek' : 'Sertifikat'}
          </button>
        ))}
      </div>

      <label className="field">
        <span>Judul</span>
        <input ref={titleRef} value={f.title} maxLength={160} onChange={(e) => set('title', e.target.value)}
          placeholder={f.type === 'proyek' ? 'Misal: Sistem Peminjaman Alat Lab' : 'Misal: MikroTik MTCNA'} />
      </label>

      <div className="field-row">
        <label className="field grow">
          <span>Tautan {info && <em className="detected">{info.name}</em>}</span>
          <input value={f.url} onChange={(e) => onUrl(e.target.value)} placeholder="github.com/…, figma.com/…, drive.google.com/…" />
        </label>
        <label className="field date">
          <span>Tanggal</span>
          <input type="date" value={f.date} onChange={(e) => set('date', e.target.value)} />
        </label>
      </div>

      {f.type === 'sertifikat' && (
        <label className="field">
          <span>Penerbit</span>
          <input value={f.issuer} maxLength={100} onChange={(e) => set('issuer', e.target.value)} placeholder="Misal: Cisco, Dicoding, BNSP" />
        </label>
      )}

      <label className="field">
        <span>Satu kalimat hasil <em className={left < 0 ? 'count over' : 'count'}>{left}</em></span>
        <input value={f.result} maxLength={300} onChange={(e) => set('result', e.target.value)}
          placeholder="Apa hasilnya? Pakai angka kalau bisa: dipakai 300 siswa, 2x lebih cepat…" />
      </label>

      <div className="field">
        <span>Tag keahlian</span>
        <TagInput id="qa-tags" value={f.tags} onChange={(v) => set('tags', v)} suggestions={tpl.tags} />
      </div>

      <label className="switch">
        <input type="checkbox" checked={f.show} onChange={(e) => set('show', e.target.checked)} />
        <span className="switch-track" aria-hidden="true" />
        <span><strong>Masuk portofolio</strong><small>Matikan untuk yang kurang penting, tetap tersimpan sebagai arsip.</small></span>
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}

      <div className="qa-actions">
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Batal</button>}
        <button type="submit" className="btn btn-primary">{initial ? 'Simpan perubahan' : 'Catat'} <kbd>Ctrl ↵</kbd></button>
      </div>
    </form>
  );
}
