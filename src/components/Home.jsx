export default function Home({ data, target, onGo }) {
  const first = (data.profile.name || '').trim().split(/\s+/)[0];
  const n = data.entries.length;
  const actions = [
    ['tambah', 'Tambah karya', 'Baru kumpulkan SKL? Catat di sini, cukup 30 detik.', '+'],
    ['karya', 'Lihat karya saya', n ? `${n} karya tersimpan. Ubah, tandai andalan, atau tulis ceritanya.` : 'Belum ada karya tersimpan.', '≡'],
    ['tujuan', 'Buat CV & peta keahlian', n ? `Terakhir untuk ${target.label}.` : 'Tambah karya dulu, lalu pilih tujuanmu.', '→'],
  ];
  return (
    <div className="screen screen--mid home">
      <h1 className="screen-title big">Halo{first ? `, ${first}` : ''}!</h1>
      <p className="screen-sub">Mau apa hari ini?</p>
      <div className="home-actions">
        {actions.map(([k, title, desc, icon], i) => (
          <button type="button" key={k} className={`home-card ${i === 0 ? 'primary' : ''}`} onClick={() => onGo(k)}>
            <span className="home-icon" aria-hidden="true">{icon}</span>
            <strong>{title}</strong>
            <small>{desc}</small>
          </button>
        ))}
      </div>
      <p className="hint">Kebiasaan yang membantu: setiap selesai mengumpulkan SKL di web sekolah, langsung tambahkan di sini.</p>
    </div>
  );
}
