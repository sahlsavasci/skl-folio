import { useState } from 'react';
import CvSheet from './CvSheet.jsx';
import SkillMap from './SkillMap.jsx';
import Portfolio from './Portfolio.jsx';
import ProfileForm from './ProfileForm.jsx';
import LinkedInModal from './LinkedInModal.jsx';
import { download, slug } from '../lib/util.js';

export default function ResultsView({ data, target, picks, map, summary, onProfile, onCv, onAddFor, onGoTarget, toast }) {
  const [view, setView] = useState('cv');
  const [li, setLi] = useState(false);
  const [showProfile, setShowProfile] = useState(!data.profile.name);
  const cv = data.cv;
  const setCv = (patch) => onCv({ ...cv, ...patch });

  const printAs = (v, title) => {
    setView(v);
    setTimeout(() => {
      const old = document.title;
      document.title = title;
      window.print();
      document.title = old;
    }, 150);
  };
  const exportHtml = async () => {
    const { buildPortfolioHtml } = await import('../lib/exporters.js');
    download(`portofolio-${slug(data.profile.name)}.html`, buildPortfolioHtml(data), 'text/html');
    toast('File HTML portofolio diunduh.');
  };
  const name = data.profile.name || 'Saya';

  return (
    <div className="results">
      <aside className="pv-side no-print">
        <section className="panel target-summary">
          <p className="eyebrow">Tujuan</p>
          <h3>{target.label}</h3>
          <p className="muted small">{picks.length} karya terpilih · {map.ready}/{map.rows.length} keahlian terbukti</p>
          <button type="button" className="link-btn" onClick={onGoTarget}>Ganti tujuan atau pilihan →</button>
        </section>

        {view === 'cv' && (
          <section className="panel">
            <p className="eyebrow">Sesuaikan CV</p>
            <div className="profile-form">
              <label className="field"><span>Judul di bawah nama</span><input value={cv.headline} onChange={(e) => setCv({ headline: e.target.value })} placeholder="Otomatis dari tujuan" /></label>
              <label className="field">
                <span>Ringkasan profil {cv.summary && <button type="button" className="link-btn mini" onClick={() => setCv({ summary: '' })}>Kembalikan otomatis</button>}</span>
                <textarea rows={6} value={cv.summary || summary} onChange={(e) => setCv({ summary: e.target.value })} />
              </label>
              <div className="field-row">
                <label className="field"><span>Telepon</span><input value={cv.phone} onChange={(e) => setCv({ phone: e.target.value })} placeholder="08…" /></label>
                <label className="field grow"><span>Kota</span><input value={cv.city} onChange={(e) => setCv({ city: e.target.value })} placeholder="Kota, Provinsi" /></label>
              </div>
              <label className="field"><span>Tautan portofolio</span><input value={cv.portfolioUrl} onChange={(e) => setCv({ portfolioUrl: e.target.value })} placeholder={data.profile.link || 'namamu.vercel.app'} /></label>
              <label className="switch">
                <input type="checkbox" checked={cv.showQr} onChange={(e) => setCv({ showQr: e.target.checked })} />
                <span className="switch-track" aria-hidden="true" />
                <span><strong>Kode QR portofolio</strong><small>HRD tinggal pindai dari CV cetak.</small></span>
              </label>
            </div>
            <button type="button" className="btn btn-primary block print-btn" onClick={() => printAs('cv', `CV ${name}`)}>Cetak / Simpan CV (PDF)</button>
            <p className="muted small center-text">Pilih “Simpan sebagai PDF” dan ukuran A4.</p>
          </section>
        )}

        <section className="panel">
          <button type="button" className="collapse-head" onClick={() => setShowProfile((s) => !s)} aria-expanded={showProfile}>
            <span><span className="eyebrow">Profil</span><strong>{data.profile.name || 'Isi profilmu'}</strong></span>
            <span>{showProfile ? '−' : '+'}</span>
          </button>
          {showProfile && <ProfileForm profile={data.profile} onChange={onProfile} />}
        </section>

        <section className="panel others">
          <p className="eyebrow">Opsi lainnya</p>
          <div className="other-links">
            <button type="button" onClick={exportHtml}>Unduh portofolio web (.html)</button>
            <button type="button" onClick={() => printAs('web', `Portofolio ${name}`)}>Cetak portofolio web</button>
            <button type="button" onClick={() => setLi(true)}>Teks untuk LinkedIn</button>
          </div>
        </section>
      </aside>

      <div className="results-main">
        <div className="seg seg--big no-print">
          {[['cv', 'CV satu halaman'], ['map', 'Peta keahlian'], ['web', 'Portofolio web']].map(([k, l]) => (
            <button type="button" key={k} className={view === k ? 'on' : ''} onClick={() => setView(k)}>{l}</button>
          ))}
        </div>
        {view === 'cv' && <div className="sheet-wrap"><CvSheet profile={data.profile} cv={cv} target={target} picks={picks} map={map} summary={cv.summary || summary} /></div>}
        {view === 'map' && <SkillMap target={target} map={map} onAddFor={onAddFor} />}
        {view === 'web' && (
          <div className="pv-stage">
            <div className="pv-bar no-print"><span className="pv-dots"><i /><i /><i /></span><span className="pv-url">portofolio-{slug(data.profile.name)}.html</span><span className="pv-live">Pratinjau langsung</span></div>
            <div className="pv-paper"><Portfolio data={data} /></div>
          </div>
        )}
      </div>
      {li && <LinkedInModal data={data} onClose={() => setLi(false)} />}
    </div>
  );
}
