import { formatDate } from '../lib/store.js';
import { isValidUrl, linkInfo, normalizeUrl } from '../lib/links.js';

export default function EntryCard({ entry, index, total, onChange, onEdit, onDelete, onMove, onStory, drag, compact }) {
  const info = isValidUrl(entry.url) ? linkInfo(entry.url) : null;
  const cls = ['card', entry.pinned && 'card--pinned', !entry.show && 'card--hidden', drag?.over && 'card--over'].filter(Boolean).join(' ');
  return (
    <article className={cls} draggable={!!drag} {...(drag?.handlers || {})}>
      {drag && <span className="grip" title="Seret untuk mengurutkan" aria-hidden="true">⋮⋮</span>}
      <div className="card-main">
        <div className="card-meta">
          <span className={`type type--${entry.type}`}>{entry.type === 'proyek' ? 'Proyek' : 'Sertifikat'}</span>
          {entry.date && <span>{formatDate(entry.date)}</span>}
          {entry.pinned && <span className="badge-pin">★ Sorotan</span>}
          {!entry.show && <span className="badge-hidden">Disembunyikan</span>}
        </div>
        <h3>{entry.title}</h3>
        {!compact && entry.result && <p className="card-result">{entry.result}</p>}
        {!compact && (
          <div className="card-foot">
            {entry.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            {info ? <a className="card-link" href={normalizeUrl(entry.url)} target="_blank" rel="noopener noreferrer">{info.name} ↗</a>
              : <span className="card-nolink">Belum ada tautan</span>}
          </div>
        )}
      </div>
      <div className="card-actions">
        <button type="button" className={`icon-btn ${entry.pinned ? 'on' : ''}`} title={entry.pinned ? 'Lepas dari sorotan' : 'Sematkan sebagai sorotan'}
          aria-pressed={entry.pinned} onClick={() => onChange({ pinned: !entry.pinned, show: entry.pinned ? entry.show : true })}>★</button>
        <button type="button" className={`icon-btn ${entry.show ? '' : 'off'}`} title={entry.show ? 'Sembunyikan dari portofolio' : 'Tampilkan di portofolio'}
          aria-pressed={!entry.show} onClick={() => onChange({ show: !entry.show, pinned: entry.show ? false : entry.pinned })}>
          {entry.show ? <EyeIcon /> : <EyeOffIcon />}
        </button>
        {onMove && <>
          <button type="button" className="icon-btn" title="Naikkan" disabled={index === 0} onClick={() => onMove(-1)}>↑</button>
          <button type="button" className="icon-btn" title="Turunkan" disabled={index === total - 1} onClick={() => onMove(1)}>↓</button>
        </>}
        {onStory && entry.type === 'proyek' && (
          <button type="button" className={`icon-btn story-btn ${entry.story ? 'has' : ''}`} title="Tulis cerita proyek" onClick={onStory}>Cerita</button>
        )}
        <button type="button" className="icon-btn" title="Ubah" onClick={onEdit}>✎</button>
        <button type="button" className="icon-btn danger" title="Hapus" onClick={onDelete}>🗑</button>
      </div>
    </article>
  );
}

function EyeIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>;
}
function EyeOffIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6" /></svg>;
}
