import { useMemo, useState } from 'react';
import EntryCard from './EntryCard.jsx';
import { sortEntries } from '../lib/store.js';
import { topPicks } from '../lib/picks.js';

export default function Curate({ entries, onUpdate, onEdit, onStory, onDelete, onReorder, onApplyPicks, onLoadSample, onAdd }) {
  const [tools, setTools] = useState(false);
  const [type, setType] = useState('all');
  const [tag, setTag] = useState('');
  const [q, setQ] = useState('');
  const [dragId, setDragId] = useState(null);
  const [overId, setOverId] = useState(null);

  const sorted = useMemo(() => sortEntries(entries), [entries]);
  const allTags = useMemo(() => {
    const m = new Map();
    for (const e of entries) for (const t of e.tags) m.set(t, (m.get(t) || 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t).slice(0, 12);
  }, [entries]);

  const list = sorted.filter((e) =>
    (type === 'all' || e.type === type)
    && (!tag || e.tags.includes(tag))
    && (!q || `${e.title} ${e.result} ${e.issuer}`.toLowerCase().includes(q.toLowerCase())));
  const filtered = list.length !== sorted.length;

  const move = (id, dir) => {
    const ids = sorted.map((e) => e.id);
    const visibleIds = list.map((e) => e.id);
    const target = visibleIds[visibleIds.indexOf(id) + dir];
    if (target === undefined) return;
    const i = ids.indexOf(id); const j = ids.indexOf(target);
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
      <div className="screen screen--narrow center-screen">
        <h1 className="screen-title">Belum ada karya</h1>
        <p className="screen-sub">Tambahkan proyek atau sertifikat yang pernah kamu kumpulkan di SKL.</p>
        <div className="screen-cta">
          <button type="button" className="btn btn-primary btn-lg" onClick={onAdd}>Tambah karya pertama</button>
          <button type="button" className="link-btn" onClick={onLoadSample}>atau lihat contoh data</button>
        </div>
      </div>
    );
  }

  const nPin = entries.filter((e) => e.pinned).length;

  return (
    <div className="screen screen--mid">
      <div className="screen-head">
        <div>
          <h1 className="screen-title">Karya saya</h1>
          <p className="screen-sub">{entries.length} karya tersimpan. Klik ★ untuk menandai karya andalanmu.</p>
        </div>
        <div className="head-actions">
          <button type="button" className={`btn btn-ghost ${tools ? 'on' : ''}`} onClick={() => setTools((t) => !t)} aria-expanded={tools}>Cari & atur</button>
          <button type="button" className="btn btn-primary" onClick={onAdd}>+ Tambah karya</button>
        </div>
      </div>

      {tools && (
        <div className="tools-bar">
          <input className="search" type="search" placeholder="Cari karya…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="seg">
            {[['all', 'Semua'], ['proyek', 'Proyek'], ['sertifikat', 'Sertifikat']].map(([k, l]) => (
              <button type="button" key={k} className={type === k ? 'on' : ''} onClick={() => setType(k)}>{l}</button>
            ))}
          </div>
          {allTags.length > 0 && (
            <select className="select" value={tag} onChange={(e) => setTag(e.target.value)} aria-label="Filter keahlian">
              <option value="">Semua keahlian</option>
              {allTags.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          )}
          <button type="button" className="link-btn" onClick={() => onApplyPicks(topPicks(entries, 5).map((p) => p.entry.id))}>Pilihkan 5 andalan otomatis</button>
          <p className="muted small tools-hint">Urutkan dengan tombol ↑↓ atau seret kartu. Urutan ini dipakai di portofolio web.</p>
        </div>
      )}

      {nPin === 0 && !tools && <p className="hint">Tips: tandai 2 sampai 5 karya terbaik dengan ★. Karya andalan tampil paling atas di portofolio web.</p>}

      <div className="cards">
        {list.map((e, i) => (
          <EntryCard key={e.id} entry={e} index={i} total={list.length}
            onChange={(patch) => onUpdate(e.id, patch)}
            onEdit={() => onEdit(e)} onStory={() => onStory(e)} onDelete={() => onDelete(e)}
            onMove={tools ? (d) => move(e.id, d) : null}
            drag={tools && !filtered ? {
              over: overId === e.id && dragId !== e.id,
              handlers: {
                onDragStart: (ev) => { setDragId(e.id); ev.dataTransfer.effectAllowed = 'move'; },
                onDragOver: (ev) => { ev.preventDefault(); setOverId(e.id); },
                onDragLeave: () => setOverId((o) => (o === e.id ? null : o)),
                onDrop: (ev) => { ev.preventDefault(); dropOn(e.id); setDragId(null); setOverId(null); },
                onDragEnd: () => { setDragId(null); setOverId(null); },
              },
            } : null} />
        ))}
        {!list.length && <p className="muted center">Tidak ada karya yang cocok.</p>}
      </div>
    </div>
  );
}
