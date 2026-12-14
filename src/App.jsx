import { useCallback, useMemo, useRef, useState } from 'react';
import { APP_NAME, APP_TAGLINE, TEAM_NAME } from './config.js';
import { EMPTY_DATA, sanitize, sortEntries, uid, useStore } from './lib/store.js';
import { sampleData } from './lib/sample.js';
import { download, slug } from './lib/util.js';
import { getTemplate } from './lib/templates.js';
import QuickAdd from './components/QuickAdd.jsx';
import EntryCard from './components/EntryCard.jsx';
import Curate from './components/Curate.jsx';
import StoryModal from './components/StoryModal.jsx';
import TargetView from './components/TargetView.jsx';
import ResultsView from './components/ResultsView.jsx';
import { resolveTarget } from './lib/roles.js';
import { autoSummary, rankForTarget, skillMap } from './lib/target.js';

export default function App() {
  const [data, setData] = useStore();
  const [tab, setTab] = useState('catat');
  const [editing, setEditing] = useState(null);
  const [story, setStory] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const [menu, setMenu] = useState(false);
  const toastTimer = useRef(null);
  const fileRef = useRef(null);

  const toast = useCallback((text, action) => {
    clearTimeout(toastTimer.current);
    setToastMsg({ text, action, id: Date.now() });
    toastTimer.current = setTimeout(() => setToastMsg(null), action ? 6000 : 3200);
  }, []);

  const entries = data.entries;
  const jurusan = data.profile.jurusan;
  const [prefill, setPrefill] = useState(null);

  const target = useMemo(() => resolveTarget(data.target, jurusan), [data.target, jurusan]);
  const ranked = useMemo(() => rankForTarget(entries, target, data.target.overrides), [entries, target, data.target.overrides]);
  const picks = useMemo(() => {
    const sel = ranked.filter((r) => r.selected).map((r) => r.entry);
    return [...sel.filter((e) => e.type === 'proyek'), ...sel.filter((e) => e.type === 'sertifikat')];
  }, [ranked]);
  const map = useMemo(() => skillMap(entries, target), [entries, target]);
  const summary = useMemo(() => autoSummary(data.profile, target, picks, map), [data.profile, target, picks, map]);

  const addEntry = (e) => {
    setData((d) => {
      const minOrder = d.entries.reduce((m, x) => Math.min(m, x.order), 0);
      return { ...d, entries: [{ ...e, id: uid(), pinned: false, order: minOrder - 1, createdAt: Date.now() }, ...d.entries] };
    });
    toast(`“${e.title}” tercatat${e.show ? ' dan masuk portofolio' : ' sebagai arsip'}.`);
  };
  const updateEntry = (id, patch) => setData((d) => ({ ...d, entries: d.entries.map((e) => (e.id === id ? { ...e, ...patch } : e)) }));
  const deleteEntry = (entry) => {
    const snapshot = data;
    setData((d) => {
      const overrides = { ...d.target.overrides };
      delete overrides[entry.id];
      return { ...d, entries: d.entries.filter((e) => e.id !== entry.id), target: { ...d.target, overrides } };
    });
    toast(`“${entry.title}” dihapus.`, { label: 'Urungkan', run: () => setData(snapshot) });
  };
  const reorder = (ids) => setData((d) => ({ ...d, entries: d.entries.map((e) => ({ ...e, order: ids.indexOf(e.id) })) }));
  const applyPicks = (ids) => {
    setData((d) => ({ ...d, entries: d.entries.map((e) => ({ ...e, pinned: ids.includes(e.id), show: ids.includes(e.id) ? true : e.show })) }));
    toast('5 karya teratas dijadikan sorotan.');
  };

  const loadSample = (key = jurusan) => {
    const snapshot = data;
    setData((d) => ({ ...d, version: 1, ...sampleData(key) }));
    setMenu(false);
    toast(`Contoh data ${getTemplate(key).short} dimuat.`, snapshot.entries.length ? { label: 'Urungkan', run: () => setData(snapshot) } : null);
  };

  const exportJson = () => {
    download(`skl-folio-cadangan-${slug(data.profile.name)}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2), 'application/json');
    setMenu(false);
    toast('Cadangan JSON diunduh. Simpan di Drive agar aman.');
  };
  const importJson = async (file) => {
    setMenu(false);
    try {
      const parsed = sanitize(JSON.parse(await file.text()));
      if (!parsed) throw new Error('bad');
      const snapshot = data;
      setData(parsed);
      toast(`${parsed.entries.length} catatan dipulihkan dari cadangan.`, { label: 'Urungkan', run: () => setData(snapshot) });
    } catch {
      toast('File ini bukan cadangan SKL Folio yang valid.');
    }
  };
  const clearAll = () => {
    const snapshot = data;
    setData(EMPTY_DATA);
    setMenu(false);
    toast('Semua data dihapus.', { label: 'Urungkan', run: () => setData(snapshot) });
  };

  const recent = [...entries].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

  return (
    <div className="app">
      <header className="top app-chrome">
        <a className="logo" href="#" onClick={(e) => { e.preventDefault(); setTab('catat'); }}>
          <span className="logo-mark">S</span>
          <span className="logo-text">{APP_NAME}</span>
        </a>
        <nav className="tabs" aria-label="Menu utama">
          {[['catat', 'Catat', null], ['kurasi', 'Kurasi', entries.length], ['tujuan', 'Tujuan', null], ['hasil', 'Hasil', picks.length || null]].map(([k, l, n], i) => (
            <button type="button" key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)} aria-current={tab === k ? 'page' : undefined}>
              <span className="tab-no">{i + 1}</span>{l}{n != null && <span className="tab-count">{n}</span>}
            </button>
          ))}
        </nav>
        <div className="menu-wrap">
          <button type="button" className="btn btn-ghost" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>Data ▾</button>
          {menu && (
            <div className="menu" onMouseLeave={() => setMenu(false)}>
              <p className="menu-label">Contoh data</p>
              {['TKJ', 'RPL', 'GAME', 'DESAIN'].map((k) => (
                <button type="button" key={k} onClick={() => loadSample(k)}>Muat contoh {getTemplate(k).short}</button>
              ))}
              <hr />
              <p className="menu-label">Cadangan</p>
              <button type="button" onClick={exportJson}>Ekspor cadangan (.json)</button>
              <button type="button" onClick={() => fileRef.current?.click()}>Impor cadangan…</button>
              <hr />
              <button type="button" className="danger" onClick={clearAll}>Hapus semua data</button>
            </div>
          )}
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { if (e.target.files[0]) importJson(e.target.files[0]); e.target.value = ''; }} />
        </div>
      </header>

      <main className="main">
        {tab === 'catat' && (
          <div className="catat">
            <section className="catat-intro app-chrome">
              <p className="eyebrow">Dari SKL ke CV, otomatis</p>
              <h1>Catat karyamu sekali.<br /><em>Pilih tujuanmu.</em></h1>
              <p className="lead">Setiap kali mengumpulkan SKL di web sekolah, catat di sini dalam 30 detik. Saat butuh PKL, kerja, atau kuliah, Folio memilih karya terbaik untuk tujuan itu dan menyiapkan CV serta peta keahlianmu.</p>
              <ol className="steps">
                <li><b>Catat</b> proyek dan sertifikat SKL.</li>
                <li><b>Kurasi</b> yang penting dan yang arsip.</li>
                <li><b>Pilih tujuan</b>: PKL, kerja (pilih posisi), atau kuliah.</li>
                <li><b>Hasil</b>: CV satu halaman dan peta keahlian beserta celahnya.</li>
              </ol>
              {!entries.length && (
                <button type="button" className="btn btn-ghost" onClick={() => loadSample()}>Coba dengan contoh data →</button>
              )}
            </section>
            <section className="panel qa-panel">
              <div className="qa-head">
                <h2>Catat SKL baru</h2>
                <span className="timer">± 30 detik</span>
              </div>
              <QuickAdd key={prefill?.key || 'qa'} prefill={prefill} jurusan={jurusan} onSave={(e) => { addEntry(e); setPrefill(null); }} autoFocus={!!prefill} />
            </section>
            {recent.length > 0 && (
              <section className="recent">
                <div className="recent-head">
                  <h2>Baru dicatat</h2>
                  <button type="button" className="link-btn" onClick={() => setTab('kurasi')}>Lihat semua {entries.length} →</button>
                </div>
                <div className="cards">
                  {recent.map((e) => (
                    <EntryCard key={e.id} entry={e} compact onChange={(p) => updateEntry(e.id, p)} onEdit={() => setEditing(e)} onStory={() => setStory(e)} onDelete={() => deleteEntry(e)} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
        {tab === 'kurasi' && (
          <Curate entries={sortEntries(entries)} onUpdate={updateEntry} onEdit={setEditing} onStory={setStory} onDelete={deleteEntry}
            onReorder={reorder} onApplyPicks={applyPicks} onLoadSample={() => loadSample()} />
        )}
        {tab === 'tujuan' && (
          <TargetView data={data} target={target} ranked={ranked} onTarget={(t) => setData((d) => ({ ...d, target: t }))}
            onNext={() => setTab('hasil')} onGoCatat={() => setTab('catat')} />
        )}
        {tab === 'hasil' && (
          <ResultsView data={data} target={target} picks={picks} map={map} summary={summary} toast={toast}
            onProfile={(profile) => setData((d) => ({ ...d, profile }))}
            onCv={(cv) => setData((d) => ({ ...d, cv }))}
            onGoTarget={() => setTab('tujuan')}
            onAddFor={(gap) => { setPrefill({ key: Date.now(), tags: [gap.name] }); setTab('catat'); toast(`Catat karya yang menunjukkan ${gap.name}.`); }} />
        )}
      </main>

      <footer className="foot app-chrome">
        <span>{APP_NAME} · {APP_TAGLINE}</span>
        <span>Data tersimpan di browser ini saja · Dibuat oleh <strong>{TEAM_NAME}</strong></span>
      </footer>

      {editing && (
        <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && setEditing(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="Ubah catatan">
            <div className="modal-head">
              <h2>Ubah catatan</h2>
              <button type="button" className="icon-btn" onClick={() => setEditing(null)} aria-label="Tutup">×</button>
            </div>
            <QuickAdd initial={editing} jurusan={jurusan} onCancel={() => setEditing(null)}
              onSave={(e) => { updateEntry(editing.id, e); setEditing(null); toast('Perubahan disimpan.'); }} />
          </div>
        </div>
      )}

      {story && (
        <StoryModal entry={story} onClose={() => setStory(null)}
          onSave={(patch) => { updateEntry(story.id, patch); setStory(null); toast('Cerita proyek disimpan dan dipakai di CV.'); }} />
      )}

      {toastMsg && (
        <div className="toast app-chrome" role="status" key={toastMsg.id}>
          <span>{toastMsg.text}</span>
          {toastMsg.action && <button type="button" onClick={() => { toastMsg.action.run(); setToastMsg(null); }}>{toastMsg.action.label}</button>}
        </div>
      )}
    </div>
  );
}
