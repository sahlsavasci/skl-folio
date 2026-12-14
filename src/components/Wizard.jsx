import { JURUSAN, JURUSAN_KEYS } from '../lib/templates.js';
import QuickAdd from './QuickAdd.jsx';
import { GoalPicker } from './TargetView.jsx';

const STEPS = ['Kamu', 'Karya pertama', 'Tujuan', 'Hasil'];

export function Progress({ step }) {
  return (
    <ol className="progress" aria-label={`Langkah ${step + 1} dari ${STEPS.length}`}>
      {STEPS.map((s, i) => (
        <li key={s} className={i < step ? 'done' : i === step ? 'now' : ''}>
          <span className="pdot">{i < step ? '✓' : i + 1}</span>{s}
        </li>
      ))}
    </ol>
  );
}

export default function Wizard({ step, setStep, data, target, onProfile, onAdd, onTarget, onSample }) {
  const p = data.profile;
  const hasEntries = data.entries.length > 0;

  if (step === 0) {
    return (
      <div className="screen screen--narrow wizard">
        <Progress step={0} />
        <h1 className="screen-title big">Hai! Kenalan dulu, ya.</h1>
        <p className="screen-sub">Folio menyimpan karya SKL-mu, lalu membuatkan CV yang cocok untuk PKL, kerja, atau kuliah.</p>
        <div className="profile-form big-form">
          <label className="field"><span>Nama lengkap</span><input autoFocus value={p.name} onChange={(e) => onProfile({ ...p, name: e.target.value })} placeholder="Contoh: Raka Pratama" /></label>
          <div className="field">
            <span>Jurusan</span>
            <div className="jurusan-big">
              {JURUSAN_KEYS.map((k) => (
                <button type="button" key={k} className={p.jurusan === k ? 'on' : ''} onClick={() => onProfile({ ...p, jurusan: k })}>
                  <strong>{JURUSAN[k].short}</strong><small>{JURUSAN[k].label}</small>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="screen-cta">
          <button type="button" className="btn btn-primary btn-lg" disabled={!p.name.trim()} onClick={() => setStep(1)}>Lanjut</button>
          {!p.name.trim() && <p className="muted small">Isi namamu dulu untuk lanjut.</p>}
        </div>
        <div className="try-sample">
          <div><strong>Mau lihat hasilnya dulu?</strong><small>Kami isi dengan contoh karya siswa {JURUSAN[p.jurusan]?.short || 'RPL'}. Bisa dihapus kapan saja.</small></div>
          <button type="button" className="btn btn-ghost" onClick={onSample}>Coba dengan contoh data</button>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="screen screen--narrow wizard">
        <Progress step={1} />
        <h1 className="screen-title">Catat satu karyamu</h1>
        <p className="screen-sub">Pilih satu proyek atau sertifikat SKL yang paling kamu banggakan. Sisanya bisa ditambah nanti.</p>
        <div className="panel">
          <QuickAdd big jurusan={p.jurusan} submitLabel={hasEntries ? 'Simpan & tambah lagi' : 'Simpan & lanjut'} onSave={(e) => { onAdd(e); if (!hasEntries) setStep(2); }} />
        </div>
        <div className="wizard-nav">
          <button type="button" className="link-btn" onClick={() => setStep(0)}>← Kembali</button>
          {hasEntries
            ? <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>Lanjut ke tujuan →</button>
            : <button type="button" className="link-btn muted-link" onClick={() => setStep(2)}>Lewati dulu</button>}
        </div>
      </div>
    );
  }

  return (
    <div className="screen screen--narrow wizard">
      <Progress step={2} />
      <h1 className="screen-title">CV-nya untuk apa?</h1>
      <p className="screen-sub">Folio akan memilih karyamu yang paling cocok untuk tujuan ini. Bisa diganti kapan saja.</p>
      <GoalPicker data={data} target={target} onTarget={onTarget} />
      <div className="screen-cta">
        <button type="button" className="btn btn-primary btn-lg" disabled={!hasEntries} onClick={() => setStep(3)}>Buat CV saya</button>
        {!hasEntries && <p className="muted small">Belum ada karya. <button type="button" className="link-btn" onClick={() => setStep(1)}>Catat satu karya dulu</button></p>}
      </div>
      <div className="wizard-nav"><button type="button" className="link-btn" onClick={() => setStep(1)}>← Kembali</button></div>
    </div>
  );
}
