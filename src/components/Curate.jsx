import { useMemo, useState } from 'react';
import EntryCard from './EntryCard.jsx';
import TopPicks from './TopPicks.jsx';
import { sortEntries } from '../lib/store.js';

export default function Curate({ entries, onUpdate, onEdit, onStory, onDelete, onReorder, onApplyPicks, onLoadSample }) {
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const [tag, setTag] = useState('');
  const [q, setQ] = useState('');
  const [dragId, setDragId] = useState(null);
  const [overId, setOverId] = useState(null);

  const sorted = useMemo(() => sortEntries(entries), [entries]);
  const allTags = useMemo(() => {
    const m = new Map();
    for (const e of entries) for (const t of e.tags) m.set(t, (m.get(t) || 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [entries]);

  const list = sorted.filter((e) =>
    (type === 'all' || e.type === type)
    && (status === 'all' || (status === 'show' ? e.show : status === 'pinned' ? e.pinned : !e.show))
    && (!tag || e.tags.includes(tag))
    && (!q || `${e.title} ${e.result} ${e.issuer}`.toLowerCase().includes(q.toLowerCase())));
  const filtered = list.length !== sorted.length;

  const move = (id, dir) => {
    const ids = sorted.map((e) => e.id);
    const i = ids.indexOf(id);
    // Saat difilter, tukar dengan tetangga terdekat yang terlihat.
    const visibleIds = list.map((e) => e.id);
    const vi = visibleIds.indexOf(id);
    const target = visibleIds[vi + dir];
    if (target === undefined) return;
    const j = ids.indexOf(target);
    [ids[i], ids[j]] = [ids[j], ids[i]];
    onReorder(ids);
  };

  const dropOn = (targetId) => {
    if (!dragId || dragId === targetId) return;
    const ids = sorted.map((e) => e.id).filter((x) => x !== dragId);
    ids.splice(ids.indexOf(targetId), 0, dragId);
    onReorder(ids);
  };

  if (!entries.length) {
    return (
      <div className="empty">
        <h2>Belum ada catatan</h2>
        <p>Catat proyek atau sertifikat SKL pertamamu di tab <strong>Catat</strong>, atau muat contoh data untuk melihat cara kerjanya.</p>
        <button type="button" className="btn btn-primary" onClick={onLoadSample}>Muat contoh data</button>
      </div>
    );
  }

  const nShow = entries.filter((e) => e.show).length;
  const nPin = entries.filter((e) => e.pinned).length;

  return (
    <div className="curate">
      <div className="curate-main">
        <div className="curate-head">
          <div>
            <h2 className="view-title">Kurasi</h2>
            <p className="view-sub">{entries.length} catatan · <strong>{nShow}</strong> tampil di portofolio · <strong>{nPin}</strong> sorotan. Seret kartu untuk mengurutkan.</p>
          </div>
          <input className="search" type="search" placeholder="Cari judul atau hasil…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>

        <div className="filters">
          <div className="seg">
            {[['all', 'Semua'], ['proyek', 'Proyek'], ['sertifikat', 'Sertifikat']].map(([k, l]) => (
              <button type="button" key={k} className={type === k ? 'on' : ''} onClick={() => setType(k)}>{l}</button>
            ))}
          </div>
          <div className="seg">
            {[['all', 'Semua status'], ['pinned', '★ Sorotan'], ['show', 'Tampil'], ['hidden', 'Disembunyikan']].map(([k, l]) => (
              <button type="button" key={k} className={status === k ? 'on' : ''} onClick={() => setStatus(k)}>{l}</button>
            ))}
          </div>
        </div>
        {allTags.length > 0 && (
          <div className="tag-filter">
            <span className="label">Tag</span>
            {allTags.map((t) => (
              <button type="button" key={t} className={`chip ${tag === t ? 'chip--on' : ''}`} onClick={() => setTag(tag === t ? '' : t)}>{t}</button>
            ))}
          </div>
        )}

        <div className="cards">
          {list.map((e, i) => (
            <EntryCard key={e.id} entry={e} index={i} total={list.length}
              onChange={(patch) => onUpdate(e.id, patch)}
              onEdit={() => onEdit(e)} onStory={() => onStory(e)} onDelete={() => onDelete(e)} onMove={(d) => move(e.id, d)}
              drag={filtered ? null : {
                over: overId === e.id && dragId !== e.id,
                handlers: {
                  onDragStart: (ev) => { setDragId(e.id); ev.dataTransfer.effectAllowed = 'move'; },
                  onDragOver: (ev) => { ev.preventDefault(); setOverId(e.id); },
                  onDragLeave: () => setOverId((o) => (o === e.id ? null : o)),
                  onDrop: (ev) => { ev.preventDefault(); dropOn(e.id); setDragId(null); setOverId(null); },
                  onDragEnd: () => { setDragId(null); setOverId(null); },
                },
              }} />
          ))}
          {!list.length && <p className="muted center">Tidak ada catatan yang cocok dengan filter.</p>}
        </div>
      </div>
      <aside className="curate-side">
        <TopPicks entries={entries} onApply={onApplyPicks} />
      </aside>
    </div>
  );
}
