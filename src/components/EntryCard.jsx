import { useEffect, useRef, useState } from 'react';
import { formatDate } from '../lib/store.js';
import { isValidUrl, linkInfo, normalizeUrl } from '../lib/links.js';

export default function EntryCard({ entry, index, total, onChange, onEdit, onDelete, onMove, onStory, drag }) {
  const [menu, setMenu] = useState(false);
  const ref = useRef(null);
  const info = isValidUrl(entry.url) ? linkInfo(entry.url) : null;
  const cls = ['card', entry.pinned && 'card--pinned', !entry.show && 'card--hidden', drag?.over && 'card--over'].filter(Boolean).join(' ');

  useEffect(() => {
    if (!menu) return undefined;
    const close = (e) => { if (!ref.current?.contains(e.target)) setMenu(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [menu]);

  const act = (fn) => () => { setMenu(false); fn(); };

  return (
    <article className={cls} draggable={!!drag} {...(drag?.handlers || {})}>
      {drag && <span className="grip" title="Seret untuk mengurutkan" aria-hidden="true">⋮⋮</span>}
      <div className="card-main">
        <h3>{entry.title}</h3>
        <p className="card-meta">
          {entry.type === 'proyek' ? 'Proyek' : 'Sertifikat'}
          {entry.date && <> · {formatDate(entry.date)}</>}
          {info && <> · <a href={normalizeUrl(entry.url)} target="_blank" rel="noopener noreferrer">{info.name} ↗</a></>}
          {!entry.show && <> · <span className="muted">tidak tampil di portofolio web</span></>}
        </p>
        {entry.result && <p className="card-result">{entry.result}</p>}
      </div>
      <div className="card-actions">
        {onMove && <>
          <button type="button" className="icon-btn" title="Naikkan" disabled={index === 0} onClick={() => onMove(-1)}>↑</button>
          <button type="button" className="icon-btn" title="Turunkan" disabled={index === total - 1} onClick={() => onMove(1)}>↓</button>
        </>}
        <button type="button" className={`star ${entry.pinned ? 'on' : ''}`} aria-pressed={entry.pinned}
          title={entry.pinned ? 'Hapus dari andalan' : 'Jadikan andalan (tampil paling atas di portofolio web)'}
          onClick={() => onChange({ pinned: !entry.pinned, show: entry.pinned ? entry.show : true })}>★</button>
        <div className="menu-wrap" ref={ref}>
          <button type="button" className="icon-btn" aria-label="Pilihan lain" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>⋯</button>
          {menu && (
            <div className="menu menu--small">
              <button type="button" onClick={act(onEdit)}>Ubah</button>
              {onStory && entry.type === 'proyek' && <button type="button" onClick={act(onStory)}>Tulis cerita proyek</button>}
              <button type="button" onClick={act(() => onChange({ show: !entry.show, pinned: entry.show ? false : entry.pinned }))}>
                {entry.show ? 'Sembunyikan dari portofolio web' : 'Tampilkan di portofolio web'}
              </button>
              <hr />
              <button type="button" className="danger" onClick={act(onDelete)}>Hapus</button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
