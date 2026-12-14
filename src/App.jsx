import { useCallback, useMemo, useRef, useState } from 'react';
import { APP_NAME, TEAM_NAME } from './config.js';
import { EMPTY_DATA, sanitize, sortEntries, uid, useStore } from './lib/store.js';
import { sampleData } from './lib/sample.js';
import { download, slug } from './lib/util.js';
import { getTemplate } from './lib/templates.js';
import { resolveTarget } from './lib/roles.js';
import { autoSummary, rankForTarget, skillMap } from './lib/target.js';
import QuickAdd from './components/QuickAdd.jsx';
import Curate from './components/Curate.jsx';
import StoryModal from './components/StoryModal.jsx';
import TargetView from './components/TargetView.jsx';
import ResultsView from './components/ResultsView.jsx';
import Home from './components/Home.jsx';
import Wizard, { Progress } from './components/Wizard.jsx';

const NAV = [['home', 'Beranda'], ['karya', 'Karya saya'], ['tujuan', 'CV & keahlian']];

export default function App() {
  const [data, setData] = useStore();
  const [route, setRoute] = useState('home');
  const [step, setStep] = useState(0);
  const [editing, setEditing] = useState(null);
  const [story, setStory] = useState(null);
  const [prefill, setPrefill] = useState(null);
  const [justSaved, setJustSaved] = useState(null);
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
  const target = useMemo(() => resolveTarget(data.target, jurusan), [data.target, jurusan]);
  const ranked = useMemo(() => rankForTarget(entries, target, data.target.overrides), [entries, target, data.target.overrides]);
  const picks = useMemo(() => {
    const sel = ranked.filter((r) => r.selected).map((r) => r.entry);
    return [...sel.filter((e) => e.type === 'proyek'), ...sel.filter((e) => e.type === 'sertifikat')];
  }, [ranked]);
  const map = useMemo(() => skillMap(entries, target), [entries, target]);
  const summary = useMemo(() => autoSummary(data.profile, target, picks, map), [data.profile, target, picks, map]);

  const go = (r) => { setRoute(r); setJustSaved(null); setMenu(false); window.scrollTo(0, 0); };
  const setProfile = (profile) => setData((d) => ({ ...d, profile }));
  const setTarget = (t) => setData((d) => ({ ...d, target: t }));

  const addEntry = (e) => {
    setData((d) => {
      const minOrder = d.entries.reduce((m, x) => Math.min(m, x.order), 0);
      return { ...d, entries: [{ ...e, id: uid(), pinned: false, order: minOrder - 1, createdAt: Date.now() }, ...d.entries] };
    });
  };
  const updateEntry = (id, patch) => setData((d) => ({ ...d, entries: d.entries.map((e) => (e.id === id ? { ...e, ...patch } : e)) }));
  const deleteEntry = (entry) => {
    const snapshot = data;
    setData((d) => {
      const overrides = { ...d.target.overrides };
      delete overrides[entry.id];
      return { ...d, entries: d.entries.filter((e) => e.id !== entry.id), target: { ...d.target, overrides } };
    });
    toast(`“${entry.title}” dihapus.`, { label: 'Batalkan', run: () => setData(snapshot) });
  };
  const reorder = (ids) => setData((d) => ({ ...d, entries: d.entries.map((e) => ({ ...e, order: ids.indexOf(e.id) })) }));
  const applyPicks = (ids) => {
    setData((d) => ({ ...d, entries: d.entries.map((e) => ({ ...e, pinned: ids.includes(e.id), show: ids.includes(e.id) ? true : e.show })) }));
    toast('5 karya terbaik ditandai sebagai andalan.');
  };

  const loadSample = (key = jurusan, to = 'hasil') => {
    const snapshot = data;
    setData((d) => ({ ...d, version: 1, ...sampleData(key) }));
    setMenu(false);
    go(to);
    toast(`Contoh data siswa ${getTemplate(key).short} dimuat. Hapus lewat menu ⋯ kapan saja.`, snapshot.entries.length ? { label: 'Batalkan', run: () => setData(snapshot) } : null);
  };
  const exportJson = () => {
    download(`skl-folio-cadangan-${slug(data.profile.name)}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2), 'application/json');
    setMenu(false);
    toast('File cadangan diunduh. Simpan di Drive supaya aman.');
  };
  const importJson = async (file) => {
    setMenu(false);
    try {
      const parsed = sanitize(JSON.parse(await file.text()));
      if (!parsed) throw new Error('bad');
      const snapshot = data;
      setData({ ...parsed, onboarded: true });
      go('home');
      toast(`${parsed.entries.length} karya dipulihkan.`, { label: 'Batalkan', run: () => setData(snapshot) });
    } catch {
      toast('File ini bukan file cadangan SKL Folio.');
    }
  };
  const clearAll = () => {
    const snapshot = data;
    setData(EMPTY_DATA);
    setStep(0);
    setMenu(false);
    toast('Semua data dihapus.', { label: 'Batalkan', run: () => setData(snapshot) });
  };

  const inWizard = !data.onboarded;
  const finishWizard = () => { setData((d) => ({ ...d, onboarded: true })); go('home'); };
  const navActive = route === 'hasil' ? 'tujuan' : route === 'tambah' ? 'karya' : route;

  let content;
  if (inWizard && step < 3) {
    content = (
      <Wizard step={step} setStep={(s) => { setStep(s); window.scrollTo(0, 0); }} data={data} target={target}
        onProfile={setProfile} onTarget={setTarget}
        onAdd={(e) => { addEntry(e); toast(`“${e.title}” tersimpan.`); }}
        onSample={() => loadSample(jurusan, 'hasil')} />
    );
  } else if (inWizard || route === 'hasil') {
    content = (
      <>
        {inWizard && <div className="screen screen--wide no-print"><Progress step={3} /></div>}
        <ResultsView data={data} target={target} picks={picks} map={map} summary={summary} toast={toast}
          wizard={inWizard} onFinish={finishWizard}
          onProfile={setProfile} onCv={(cv) => setData((d) => ({ ...d, cv }))}
          onGoTarget={() => { if (inWizard) setStep(2); else go('tujuan'); }}
          onAddFor={(gap) => { setData((d) => ({ ...d, onboarded: true })); setPrefill({ key: Date.now(), tags: [gap.name] }); go('tambah'); }} />
      </>
    );
  } else if (route === 'tambah') {
    content = (
      <div className="screen screen--narrow">
        <h1 className="screen-title">Tambah karya</h1>
        <p className="screen-sub">Proyek atau sertifikat yang kamu kumpulkan di SKL.</p>
        {justSaved ? (
          <div className="panel saved">
            <p className="saved-mark">✓</p>
            <h2>“{justSaved}” tersimpan</h2>
            <p className="muted">CV dan peta keahlianmu ikut diperbarui otomatis.</p>
            <div className="screen-cta row">
              <button type="button" className="btn btn-primary" onClick={() => setJustSaved(null)}>Tambah karya lain</button>
              <button type="button" className="btn btn-ghost" onClick={() => go('karya')}>Lihat karya saya</button>
            </div>
          </div>
        ) : (
          <div className="panel">
            <QuickAdd big key={prefill?.key || 'qa'} prefill={prefill} jurusan={jurusan} onCancel={() => go('home')}
              onSave={(e) => { addEntry(e); setPrefill(null); setJustSaved(e.title); }} />
          </div>
        )}
      </div>
    );
  } else if (route === 'karya') {
    content = (
      <Curate entries={sortEntries(entries)} onUpdate={updateEntry} onEdit={setEditing} onStory={setStory} onDelete={deleteEntry}
        onReorder={reorder} onApplyPicks={applyPicks} onLoadSample={() => loadSample(jurusan, 'karya')} onAdd={() => go('tambah')} />
    );
  } else if (route === 'tujuan') {
    content = <TargetView data={data} target={target} ranked={ranked} onTarget={setTarget} onNext={() => go('hasil')} onGoAdd={() => go('tambah')} />;
  } else {
    content = <Home data={data} target={target} onGo={go} />;
  }

  return (
    <div className="app">
      <header className="top app-chrome">
        <a className="logo" href="#" onClick={(e) => { e.preventDefault(); if (!inWizard) go('home'); }}>
          <span className="logo-mark">S</span>
          <span className="logo-text">{APP_NAME}</span>
        </a>
        {!inWizard && (
          <nav className="nav" aria-label="Menu utama">
            {NAV.map(([k, l]) => (
              <button type="button" key={k} className={navActive === k ? 'on' : ''} onClick={() => go(k)} aria-current={navActive === k ? 'page' : undefined}>{l}</button>
            ))}
          </nav>
        )}
        <div className="menu-wrap top-menu">
          <button type="button" className="icon-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Pengaturan data">⋯</button>
          {menu && (
            <div className="menu" onMouseLeave={() => setMenu(false)}>
              <p className="menu-label">Contoh data</p>
              {['TKJ', 'RPL', 'GAME', 'DESAIN'].map((k) => (
                <button type="button" key={k} onClick={() => loadSample(k, 'hasil')}>Contoh siswa {getTemplate(k).short}</button>
              ))}
              <hr />
              <p className="menu-label">Cadangan</p>
              <button type="button" onClick={exportJson}>Unduh file cadangan</button>
              <button type="button" onClick={() => fileRef.current?.click()}>Pulihkan dari file cadangan</button>
              <hr />
              <button type="button" className="danger" onClick={clearAll}>Hapus semua data</button>
            </div>
          )}
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { if (e.target.files[0]) importJson(e.target.files[0]); e.target.value = ''; }} />
        </div>
      </header>

      <main className="main">{content}</main>

      <footer className="foot app-chrome">
        <span>{APP_NAME} · Data tersimpan di browser ini saja, tidak dikirim ke mana pun.</span>
        <span>Dibuat oleh <strong>{TEAM_NAME}</strong></span>
      </footer>

      {editing && (
        <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && setEditing(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="Ubah karya">
            <div className="modal-head">
              <h2>Ubah karya</h2>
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
