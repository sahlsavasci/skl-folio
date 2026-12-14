import QrCode from './QrCode.jsx';
import { getTemplate } from '../lib/templates.js';
import { formatDate } from '../lib/store.js';
import { isValidUrl, normalizeUrl } from '../lib/links.js';

const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

// CV satu halaman A4, satu kolom, teks asli (ramah ATS).
export default function CvSheet({ profile, cv, target, picks, map, summary }) {
  const tpl = getTemplate(profile.jurusan);
  const projects = picks.filter((e) => e.type === 'proyek');
  const certs = picks.filter((e) => e.type === 'sertifikat');
  const proven = map.rows.filter((r) => r.proyek + r.sertifikat > 0).map((r) => r.name);
  const tools = [...new Set(picks.flatMap((e) => e.tags))];
  const portfolio = cv.portfolioUrl || profile.link;
  const contact = [cv.city, cv.phone, profile.email, profile.link && profile.link !== portfolio ? short(profile.link) : ''].filter(Boolean);
  const headline = cv.headline || (target.goal === 'kerja' ? target.label : target.goal === 'pkl' ? `Calon Siswa PKL · ${capital(target.field)}` : `Calon Mahasiswa · ${capital(target.field)}`);

  return (
    <article className="cv">
      <header className="cv-head">
        <div className="cv-id">
          <h1>{profile.name || 'Nama Lengkap'}</h1>
          <p className="cv-headline">{headline}</p>
          <p className="cv-contact">{contact.join('  ·  ') || 'Kota · Telepon · Email'}</p>
        </div>
        {portfolio && isValidUrl(portfolio) && (
          <div className="cv-qr">
            {cv.showQr && <QrCode value={portfolio} size={78} />}
            <div>
              <span>Portofolio</span>
              <a href={normalizeUrl(portfolio)}>{short(portfolio)}</a>
            </div>
          </div>
        )}
      </header>

      <section className="cv-sec">
        <h2>Profil</h2>
        <p>{summary}</p>
      </section>

      {projects.length > 0 && (
        <section className="cv-sec">
          <h2>Pengalaman Proyek</h2>
          {projects.map((e) => (
            <div className="cv-item" key={e.id}>
              <div className="cv-item-head">
                <h3>{e.title}</h3>
                <span>{formatDate(e.date, { month: 'long', year: 'numeric' })}</span>
              </div>
              <ul>
                {e.result && <li>{e.result}</li>}
                {e.tags.length > 0 && <li>Teknologi: {e.tags.join(', ')}</li>}
              </ul>
              {isValidUrl(e.url) && <p className="cv-link">{short(e.url)}</p>}
            </div>
          ))}
        </section>
      )}

      {certs.length > 0 && (
        <section className="cv-sec">
          <h2>{target.goal === 'kuliah' ? 'Prestasi & Sertifikasi' : 'Sertifikasi'}</h2>
          {certs.map((e) => (
            <div className="cv-cert" key={e.id}>
              <h3>{e.title}</h3>
              <span>{[e.issuer, formatDate(e.date)].filter(Boolean).join(' · ')}</span>
            </div>
          ))}
        </section>
      )}

      <section className="cv-sec">
        <h2>Keahlian</h2>
        {proven.length > 0 && <p><strong>Kompetensi:</strong> {proven.join(', ')}</p>}
        {tools.length > 0 && <p><strong>Alat & teknologi:</strong> {tools.join(', ')}</p>}
      </section>

      <section className="cv-sec">
        <h2>Pendidikan</h2>
        <div className="cv-cert">
          <h3>{profile.sekolah || 'Nama Sekolah'}</h3>
          <span>{tpl.label}{profile.kelas ? ` · Kelas ${profile.kelas}` : ''}</span>
        </div>
      </section>
    </article>
  );
}

function capital(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
