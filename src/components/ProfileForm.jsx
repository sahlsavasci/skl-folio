import { JURUSAN, JURUSAN_KEYS } from '../lib/templates.js';

export default function ProfileForm({ profile, onChange }) {
  const set = (k) => (e) => onChange({ ...profile, [k]: e.target.value });
  return (
    <div className="profile-form">
      <label className="field"><span>Nama lengkap</span><input value={profile.name} onChange={set('name')} placeholder="Nama kamu" /></label>
      <div className="field">
        <span>Jurusan · menentukan template</span>
        <div className="jurusan-pick">
          {JURUSAN_KEYS.map((k) => (
            <button type="button" key={k} className={profile.jurusan === k ? 'on' : ''} onClick={() => onChange({ ...profile, jurusan: k })}>
              {k === 'GAME' ? 'Game' : JURUSAN[k].short}
            </button>
          ))}
        </div>
      </div>
      <div className="field-row">
        <label className="field"><span>Kelas</span><input value={profile.kelas} onChange={set('kelas')} placeholder="XII RPL 1" /></label>
        <label className="field grow"><span>Sekolah</span><input value={profile.sekolah} onChange={set('sekolah')} placeholder="SMK Negeri …" /></label>
      </div>
      <label className="field"><span>Bio singkat</span><textarea rows={3} maxLength={500} value={profile.bio} onChange={set('bio')} placeholder="Dua kalimat tentang dirimu dan fokus keahlianmu." /></label>
      <label className="field"><span>Email</span><input type="email" value={profile.email} onChange={set('email')} placeholder="nama@email.com" /></label>
      <label className="field"><span>Tautan utama</span><input value={profile.link} onChange={set('link')} placeholder="github.com/…, linkedin.com/in/…, behance.net/…" /></label>
    </div>
  );
}
