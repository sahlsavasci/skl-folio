import { GOALS, ROLES } from '../lib/roles.js';
import { getTemplate, JURUSAN_KEYS } from '../lib/templates.js';
import { formatDate } from '../lib/store.js';

export default function TargetView({ data, target, ranked, onTarget, onNext, onGoCatat }) {
  const t = data.target;
  const jurusan = data.profile.jurusan;
  const set = (patch) => onTarget({ ...t, ...patch });
  const selected = ranked.filter((r) => r.selected);
  const manualCount = ranked.filter((r) => r.manual).length;
  const toggle = (r) => {
    const overrides = { ...t.overrides };
    const next = !r.selected;
    if (next === r.auto) delete overrides[r.entry.id]; else overrides[r.entry.id] = next;
    set({ overrides });
  };
  const roleGroups = [jurusan, ...JURUSAN_KEYS.filter((k) => k !== jurusan)];
  const maxScore = Math.max(60, ...ranked.map((r) => r.score));

  return (
    <div className="target">
      <div className="target-head">
        <p className="eyebrow">Langkah 3 · Pilih tujuan</p>
        <h2 className="view-title">Mau dipakai untuk apa?</h2>
        <p className="view-sub">Folio menilai setiap catatanmu, termasuk arsip, terhadap tujuan ini lalu memilih yang paling kuat.</p>
      </div>

      <div className="goal-cards">
        {GOALS.map((g) => (
          <button type="button" key={g.id} className={`goal-card ${t.goal === g.id ? 'on' : ''}`} onClick={() => set({ goal: g.id, overrides: {} })} aria-pressed={t.goal === g.id}>
            <span className="goal-label">{g.label}</span>
            <strong>{g.title}</strong>
            <small>{g.desc}</small>
          </button>
        ))}
      </div>

      {t.goal === 'kerja' && (
        <section className="panel role-panel">
          <h3>Posisi yang dituju</h3>
          <div className="role-groups">
            {roleGroups.map((k) => (
              <div key={k} className="role-group">
                <span className="label">{getTemplate(k).short}{k === jurusan ? ' · jurusanmu' : ''}</span>
                <div className="role-chips">
                  {ROLES.filter((r) => r.jurusan === k).map((r) => (
                    <button type="button" key={r.id} className={`chip ${target.role === r.id && t.role !== 'custom' ? 'chip--on' : ''}`} onClick={() => set({ role: r.id, overrides: {} })}>{r.label}</button>
                  ))}
                </div>
              </div>
            ))}
            <div className="role-group">
              <span className="label">Lainnya</span>
              <div className="role-chips">
                <button type="button" className={`chip ${t.role === 'custom' ? 'chip--on' : ''}`} onClick={() => set({ role: 'custom', overrides: {} })}>Tulis sendiri…</button>
              </div>
            </div>
          </div>
          {t.role === 'custom' && (
            <div className="field-row custom-role">
              <label className="field"><span>Nama posisi</span><input value={t.customName} onChange={(e) => set({ customName: e.target.value })} placeholder="Misal: Video Editor" /></label>
              <label className="field grow"><span>Keahlian yang dicari (pisahkan koma)</span><input value={t.customSkills} onChange={(e) => set({ customSkills: e.target.value })} placeholder="Premiere, Motion, Fotografi" /></label>
            </div>
          )}
        </section>
      )}

      <section className="picks-board">
        <div className="picks-board-head">
          <div>
            <h3>Folio memilih <span className="red">{selected.length} karya</span> untuk {target.label}</h3>
            <p className="muted small">Maksimal 4 proyek dan 3 sertifikat agar CV muat satu halaman. Centang atau lepas untuk menimpa pilihan otomatis.
              {manualCount > 0 && <> <button type="button" className="link-btn" onClick={() => set({ overrides: {} })}>Kembalikan ke pilihan otomatis ({manualCount})</button></>}
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={onNext} disabled={!selected.length}>Lihat hasil: CV & peta keahlian →</button>
        </div>
        {!ranked.length && (
          <div className="empty small-empty"><p>Belum ada catatan untuk dinilai.</p><button type="button" className="btn btn-ghost" onClick={onGoCatat}>Catat karya pertama</button></div>
        )}
        <ol className="rank-list">
          {ranked.map((r) => (
            <li key={r.entry.id} className={`rank ${r.selected ? 'rank--on' : ''}`}>
              <label className="rank-check">
                <input type="checkbox" checked={r.selected} onChange={() => toggle(r)} />
                <span className="check-box" aria-hidden="true">✓</span>
              </label>
              <div className="rank-main">
                <div className="card-meta">
                  <span className={`type type--${r.entry.type}`}>{r.entry.type === 'proyek' ? 'Proyek' : 'Sertifikat'}</span>
                  {r.entry.date && <span>{formatDate(r.entry.date)}</span>}
                  {!r.entry.show && <span className="badge-hidden">dari arsip</span>}
                  {r.manual && <span className="badge-pin">{r.selected ? 'dipilih manual' : 'dilepas manual'}</span>}
                </div>
                <h4>{r.entry.title}</h4>
                <div className="rank-why">{r.reasons.map((x) => <span key={x} className={/^cocok/.test(x) ? 'why why--match' : /umum|tanpa/.test(x) ? 'why why--weak' : 'why'}>{x}</span>)}</div>
              </div>
              <div className="rank-score" title="Skor kecocokan">
                <span>{Math.max(0, r.score)}</span>
                <i style={{ width: `${Math.max(4, (Math.max(0, r.score) / maxScore) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
