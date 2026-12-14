import { useState } from 'react';
import { GOALS, ROLES } from '../lib/roles.js';
import { getTemplate, JURUSAN_KEYS } from '../lib/templates.js';
import { formatDate } from '../lib/store.js';

export function GoalPicker({ data, target, onTarget }) {
  const t = data.target;
  const jurusan = data.profile.jurusan;
  const set = (patch) => onTarget({ ...t, ...patch });
  const own = ROLES.filter((r) => r.jurusan === jurusan);
  const ownIds = own.map((r) => r.id);
  const [others, setOthers] = useState(() => t.role === 'custom' || (t.role && !ownIds.includes(t.role)));
  const activeRole = t.role === 'custom' ? 'custom' : target.role;

  return (
    <div className="goal-picker">
      <div className="goal-cards">
        {GOALS.map((g) => (
          <button type="button" key={g.id} className={`goal-card ${t.goal === g.id ? 'on' : ''}`} onClick={() => set({ goal: g.id, overrides: {} })} aria-pressed={t.goal === g.id}>
            <span className="goal-label">{g.label}</span>
            <small>{g.desc}</small>
          </button>
        ))}
      </div>

      {t.goal === 'kerja' && (
        <div className="role-pick">
          <p className="role-q">Kerja sebagai apa?</p>
          <div className="role-chips">
            {own.map((r) => (
              <button type="button" key={r.id} className={`chip chip--lg ${activeRole === r.id ? 'chip--on' : ''}`} onClick={() => set({ role: r.id, overrides: {} })}>{r.label}</button>
            ))}
            {!others && <button type="button" className="link-btn" onClick={() => setOthers(true)}>Posisi lain…</button>}
          </div>
          {others && (
            <div className="role-others">
              {JURUSAN_KEYS.filter((k) => k !== jurusan).map((k) => (
                <div key={k} className="role-group">
                  <span className="label">{getTemplate(k).short}</span>
                  {ROLES.filter((r) => r.jurusan === k).map((r) => (
                    <button type="button" key={r.id} className={`chip ${activeRole === r.id ? 'chip--on' : ''}`} onClick={() => set({ role: r.id, overrides: {} })}>{r.label}</button>
                  ))}
                </div>
              ))}
              <div className="role-group">
                <span className="label">Tidak ada di daftar</span>
                <button type="button" className={`chip ${activeRole === 'custom' ? 'chip--on' : ''}`} onClick={() => set({ role: 'custom', overrides: {} })}>Tulis sendiri</button>
              </div>
            </div>
          )}
          {t.role === 'custom' && (
            <div className="field-row custom-role">
              <label className="field"><span>Nama posisi</span><input value={t.customName} onChange={(e) => set({ customName: e.target.value })} placeholder="Contoh: Video Editor" /></label>
              <label className="field grow"><span>Keahlian yang dicari</span><input value={t.customSkills} onChange={(e) => set({ customSkills: e.target.value })} placeholder="Pisahkan dengan koma: Premiere, Motion" /></label>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TargetView({ data, target, ranked, onTarget, onNext, onGoAdd }) {
  const t = data.target;
  const [showList, setShowList] = useState(false);
  const selected = ranked.filter((r) => r.selected);
  const manualCount = ranked.filter((r) => r.manual).length;
  const toggle = (r) => {
    const overrides = { ...t.overrides };
    const next = !r.selected;
    if (next === r.auto) delete overrides[r.entry.id]; else overrides[r.entry.id] = next;
    onTarget({ ...t, overrides });
  };

  return (
    <div className="screen screen--narrow">
      <h1 className="screen-title">CV-nya untuk apa?</h1>
      <p className="screen-sub">Pilih tujuanmu. Folio akan memilih karya yang paling cocok untuk tujuan itu.</p>
      <GoalPicker data={data} target={target} onTarget={onTarget} />

      <div className="screen-cta">
        <button type="button" className="btn btn-primary btn-lg" onClick={onNext} disabled={!ranked.length}>Lihat CV saya</button>
        {!ranked.length && <p className="muted">Belum ada karya. <button type="button" className="link-btn" onClick={onGoAdd}>Tambah karya dulu</button></p>}
      </div>

      {ranked.length > 0 && (
        <div className="disclosure">
          <button type="button" className="disclosure-btn" onClick={() => setShowList((s) => !s)} aria-expanded={showList}>
            {showList ? '▾' : '▸'} Karya yang dipakai di CV: <strong>{selected.length} dari {ranked.length}</strong>
          </button>
          {showList && (
            <div className="rank-box">
              <p className="muted small">Folio memilih paling banyak 4 proyek dan 3 sertifikat yang paling cocok, supaya CV muat 1 halaman. Centang atau hapus centang untuk mengubah.
                {manualCount > 0 && <> <button type="button" className="link-btn" onClick={() => onTarget({ ...t, overrides: {} })}>Kembalikan pilihan otomatis</button></>}
              </p>
              <ol className="rank-list">
                {ranked.map((r) => (
                  <li key={r.entry.id} className={`rank ${r.selected ? 'rank--on' : ''}`}>
                    <label className="rank-check">
                      <input type="checkbox" checked={r.selected} onChange={() => toggle(r)} />
                      <span className="check-box" aria-hidden="true">✓</span>
                    </label>
                    <div className="rank-main">
                      <h4>{r.entry.title}</h4>
                      <p className="rank-why">{r.entry.type === 'proyek' ? 'Proyek' : 'Sertifikat'}{r.entry.date ? ` · ${formatDate(r.entry.date)}` : ''} · {r.reasons.join(', ')}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
