import { useState } from 'react';
import CvSheet from './CvSheet.jsx';
import SkillMap from './SkillMap.jsx';
import Portfolio from './Portfolio.jsx';
import ProfileForm from './ProfileForm.jsx';
import LinkedInModal from './LinkedInModal.jsx';
import { download, slug } from '../lib/util.js';

export default function ResultsView({ data, target, picks, map, summary, onProfile, onCv, onAddFor, onGoTarget, toast, wizard, onFinish }) {
  const [view, setView] = useState('cv');
  const [li, setLi] = useState(false);
  const [moreText, setMoreText] = useState(false);
  const [more, setMore] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const cv = data.cv;
  const p = data.profile;
  const setCv = (patch) => onCv({ ...cv, ...patch });
  const setP = (patch) => onProfile({ ...p, ...patch });
  const name = p.name || 'Saya';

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
    download(`portofolio-${slug(p.name)}.html`, buildPortfolioHtml(data), 'text/html');
    toast('Portofolio web diunduh (.html).');
  };

  return (
    <div className="results-screen">
      <div className="results-top no-print">
        <div>
          <h1 className="screen-title">{view === 'web' ? 'Portofolio web' : view === 'map' ? 'Peta keahlian' : 'CV kamu'}</h1>
          <p className="screen-sub">Untuk <strong>{target.label}</strong> · <button type="button" className="link-btn" onClick={onGoTarget}>Ganti tujuan</button></p>
        </div>
        <div className="seg seg--big">
          {[['cv', 'CV'], ['map', 'Peta keahlian']].map(([k, l]) => (
            <button type="button" key={k} className={view === k ? 'on' : ''} onClick={() => setView(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="results">
        <aside className="side no-print">
          {view === 'cv' && (
            <>
              <button type="button" className="btn btn-primary btn-lg block" onClick={() => printAs('cv', `CV ${name}`)}>Simpan CV sebagai PDF</button>
              <p className="muted small center-text">Di jendela cetak, pilih “Simpan sebagai PDF”.</p>
              <section className="side-sec">
                <h3>Lengkapi CV</h3>
                <div className="profile-form">
                  <label className="field"><span>Sekolah</span><input value={p.sekolah} onChange={(e) => setP({ sekolah: e.target.value })} placeholder="SMK Negeri …" /></label>
                  <div className="field-row">
                    <label className="field"><span>Kelas</span><input value={p.kelas} onChange={(e) => setP({ kelas: e.target.value })} placeholder={`XII ${p.jurusan === 'GAME' ? 'PPLG' : p.jurusan === 'DESAIN' ? 'DKV' : p.jurusan} 1`} /></label>
                    <label className="field grow"><span>Kota</span><input value={cv.city} onChange={(e) => setCv({ city: e.target.value })} placeholder="Kota" /></label>
                  </div>
                  <label className="field"><span>Email</span><input type="email" value={p.email} onChange={(e) => setP({ email: e.target.value })} placeholder="nama@email.com" /></label>
                  <label className="field"><span>No. HP</span><input value={cv.phone} onChange={(e) => setCv({ phone: e.target.value })} placeholder="08…" /></label>
                </div>
                {!moreText ? (
                  <button type="button" className="more-btn" onClick={() => setMoreText(true)}>+ Ubah teks lainnya <span>(judul, ringkasan, link portofolio)</span></button>
                ) : (
                  <div className="profile-form more-gap">
                    <label className="field"><span>Judul di bawah nama</span><input value={cv.headline} onChange={(e) => setCv({ headline: e.target.value })} placeholder="Otomatis dari tujuan" /></label>
                    <label className="field">
                      <span>Ringkasan diri {cv.summary && <button type="button" className="link-btn mini" onClick={() => setCv({ summary: '' })}>Pakai teks otomatis</button>}</span>
                      <textarea rows={6} value={cv.summary || summary} onChange={(e) => setCv({ summary: e.target.value })} />
                      <small className="help">Dibuat otomatis dari karyamu. Boleh diubah.</small>
                    </label>
                    <label className="field"><span>Link portofolio</span><input value={cv.portfolioUrl} onChange={(e) => setCv({ portfolioUrl: e.target.value })} placeholder={p.link || 'namamu.vercel.app'} /></label>
                    <label className="switch">
                      <input type="checkbox" checked={cv.showQr} onChange={(e) => setCv({ showQr: e.target.checked })} />
                      <span className="switch-track" aria-hidden="true" />
                      <span><strong>Kode QR</strong><small>Orang bisa memindai CV cetak untuk membuka portofoliomu.</small></span>
                    </label>
                  </div>
                )}
              </section>
            </>
          )}

          {view === 'map' && (
            <section className="side-sec">
              <h3>Apa ini?</h3>
              <p className="muted small">Folio membandingkan semua karyamu dengan keahlian yang biasa dicari untuk {target.label}. Setiap bar adalah bukti dari karyamu.</p>
              <button type="button" className="btn btn-ghost block" onClick={() => setView('cv')}>Kembali ke CV</button>
            </section>
          )}

          {view === 'web' && (
            <section className="side-sec">
              <p className="muted small">Halaman portofolio dari karya yang ditampilkan. Bisa diunggah ke Vercel atau GitHub Pages.</p>
              <button type="button" className="btn btn-primary block" onClick={exportHtml}>Unduh (.html)</button>
              <button type="button" className="btn btn-ghost block" onClick={() => printAs('web', `Portofolio ${name}`)}>Cetak</button>
              <button type="button" className="btn btn-ghost block" onClick={() => setView('cv')}>Kembali ke CV</button>
            </section>
          )}

          <section className="side-sec">
            <button type="button" className="disclosure-btn" onClick={() => setMore((s) => !s)} aria-expanded={more}>{more ? '▾' : '▸'} Lainnya</button>
            {more && (
              <div className="other-links">
                <button type="button" onClick={onGoTarget}>Pilih karya yang masuk CV</button>
                <button type="button" onClick={() => setView('web')}>Lihat portofolio web</button>
                <button type="button" onClick={() => setLi(true)}>Teks siap tempel untuk LinkedIn</button>
                <button type="button" onClick={() => setProfileOpen(true)}>Ubah profil (nama, jurusan, bio)</button>
              </div>
            )}
          </section>
        </aside>

        <div className="results-main">
          {view === 'cv' && <div className="sheet-wrap"><CvSheet profile={p} cv={cv} target={target} picks={picks} map={map} summary={cv.summary || summary} /></div>}
          {view === 'map' && <SkillMap target={target} map={map} onAddFor={onAddFor} />}
          {view === 'web' && (
            <div className="pv-stage">
              <div className="pv-bar no-print"><span className="pv-dots"><i /><i /><i /></span><span className="pv-url">portofolio-{slug(p.name)}.html</span></div>
              <div className="pv-paper"><Portfolio data={data} /></div>
            </div>
          )}
        </div>
      </div>

      {wizard && (
        <div className="wizard-finish no-print">
          <span>CV dan peta keahlianmu sudah siap. Semua tersimpan di browser ini.</span>
          <button type="button" className="btn btn-primary" onClick={onFinish}>Selesai, ke beranda</button>
        </div>
      )}

      {li && <LinkedInModal data={data} onClose={() => setLi(false)} />}
      {profileOpen && (
        <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && setProfileOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="Ubah profil">
            <div className="modal-head"><h2>Profil</h2><button type="button" className="icon-btn" onClick={() => setProfileOpen(false)} aria-label="Tutup">×</button></div>
            <ProfileForm profile={p} onChange={onProfile} />
            <div className="qa-actions"><button type="button" className="btn btn-primary" onClick={() => setProfileOpen(false)}>Selesai</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
