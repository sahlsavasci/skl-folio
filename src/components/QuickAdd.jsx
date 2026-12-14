import { useEffect, useRef, useState } from 'react';
import TagInput from './TagInput.jsx';
import { getTemplate } from '../lib/templates.js';
import { guessType, isValidUrl, linkInfo } from '../lib/links.js';
import { today } from '../lib/store.js';

const blank = () => ({ title: '', type: 'proyek', url: '', date: today(), result: '', issuer: '', tags: [], show: true });

// Kalau keahlian tidak diisi, tebak dari judul dan hasil supaya pencocokan tujuan tetap jalan.
function inferTags(f, suggestions) {
  if (f.tags.length) return f.tags;
  const text = ` ${f.title} ${f.result} `.toLowerCase();
  return suggestions.filter((t) => text.includes(t.toLowerCase())).slice(0, 4);
}

export default function QuickAdd({ initial, prefill, jurusan, onSave, onCancel, submitLabel, autoFocus = true, big = false }) {
  const [f, setF] = useState(() => (initial ? { ...initial } : { ...blank(), ...(prefill ? { tags: prefill.tags } : {}) }));
  const [more, setMore] = useState(!!initial || !!prefill);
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
    if (!f.title.trim()) { setError('Isi dulu nama karyanya.'); titleRef.current?.focus(); return; }
    if (f.url && !isValidUrl(f.url)) { setError('Link-nya sepertinya belum lengkap. Contoh: github.com/nama/proyek'); return; }
    setError('');
    onSave({ ...f, title: f.title.trim(), url: f.url.trim(), result: f.result.trim(), issuer: f.issuer.trim(), tags: inferTags(f, tpl.tags) });
    if (!initial) { setF(blank()); setTouchedType(false); setMore(false); titleRef.current?.focus(); }
  };

  const info = isValidUrl(f.url) ? linkInfo(f.url) : null;
  const isProject = f.type === 'proyek';

  return (
    <form className={`qa ${big ? 'qa--big' : ''}`} onSubmit={submit} onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit(e); }}>
      <div className="qa-type" role="radiogroup" aria-label="Jenis karya">
        {[['proyek', 'Proyek / karya'], ['sertifikat', 'Sertifikat']].map(([t, l]) => (
          <button type="button" key={t} role="radio" aria-checked={f.type === t}
            className={f.type === t ? 'on' : ''} onClick={() => { set('type', t); setTouchedType(true); }}>{l}</button>
        ))}
      </div>

      <label className="field">
        <span>{isProject ? 'Nama karya' : 'Nama sertifikat'}</span>
        <input ref={titleRef} value={f.title} maxLength={160} onChange={(e) => set('title', e.target.value)}
          placeholder={isProject ? 'Contoh: Website Absensi Kelas' : 'Contoh: MikroTik MTCNA'} />
      </label>

      <label className="field">
        <span>Link {info && <em className="detected">{info.name}</em>}</span>
        <input value={f.url} onChange={(e) => onUrl(e.target.value)} placeholder="Tempel link di sini" />
        <small className="help">Link GitHub, Figma, Canva, Drive, YouTube, atau link sertifikat. Boleh dikosongkan.</small>
      </label>

      <label className="field">
        <span>{isProject ? 'Hasilnya apa?' : 'Apa yang kamu pelajari?'} <em className="opt">1 kalimat</em></span>
        <input value={f.result} maxLength={300} onChange={(e) => set('result', e.target.value)}
          placeholder={isProject ? 'Contoh: dipakai 30 teman sekelas setiap pagi' : 'Contoh: lulus dengan nilai 87'} />
        <small className="help">Pakai angka kalau bisa. Kalimat ini akan muncul di CV-mu.</small>
      </label>

      {!more && (
        <button type="button" className="more-btn" onClick={() => setMore(true)}>+ Tambah detail <span>(tanggal, keahlian yang dipakai{isProject ? '' : ', penerbit'})</span></button>
      )}
      {more && (
        <div className="qa-more">
          <div className="field-row">
            <label className="field date">
              <span>Tanggal</span>
              <input type="date" value={f.date} onChange={(e) => set('date', e.target.value)} />
            </label>
            {!isProject && (
              <label className="field grow">
                <span>Penerbit</span>
                <input value={f.issuer} maxLength={100} onChange={(e) => set('issuer', e.target.value)} placeholder="Contoh: Cisco, Dicoding" />
              </label>
            )}
          </div>
          <div className="field">
            <span>Keahlian yang dipakai</span>
            <TagInput id="qa-tags" value={f.tags} onChange={(v) => set('tags', v)} suggestions={tpl.tags} />
            <small className="help">Klik yang cocok. Ini dipakai untuk mencocokkan karyamu dengan pekerjaan.</small>
          </div>
          <label className="switch">
            <input type="checkbox" checked={f.show} onChange={(e) => set('show', e.target.checked)} />
            <span className="switch-track" aria-hidden="true" />
            <span><strong>Tampilkan di portofolio web</strong><small>Matikan kalau kurang penting. Tetap tersimpan.</small></span>
          </label>
        </div>
      )}

      {error && <p className="form-error" role="alert">{error}</p>}

      <div className="qa-actions">
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Batal</button>}
        <button type="submit" className={`btn btn-primary ${big ? 'btn-lg' : ''}`}>{submitLabel || (initial ? 'Simpan perubahan' : 'Simpan karya')}</button>
      </div>
    </form>
  );
}
