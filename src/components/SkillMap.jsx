export default function SkillMap({ target, map, onAddFor }) {
  const total = map.rows.length || 1;
  const pct = Math.round((map.ready / total) * 100);
  const maxEv = Math.max(3, ...map.rows.map((r) => r.proyek + r.sertifikat));
  return (
    <div className="smap">
      <section className="smap-hero">
        <div className="ring" style={{ '--p': pct }}>
          <span>{map.ready}<small>/{map.rows.length}</small></span>
        </div>
        <div>
          <p className="eyebrow">Kesiapan untuk {target.label}</p>
          <h2>{pct >= 80 ? 'Sudah sangat siap.' : pct >= 50 ? 'Sudah di jalur yang benar.' : 'Masih ada beberapa celah.'}</h2>
          <p className="muted">{map.ready} dari {map.rows.length} keahlian yang dicari sudah punya bukti nyata di catatanmu. {map.gaps.length ? `${map.gaps.length} celah bisa ditutup dengan saran di bawah.` : 'Pertahankan dan terus tambah karya baru.'}</p>
        </div>
        <div className="smap-legend">
          <span><i className="lg lg--p" />Proyek</span>
          <span><i className="lg lg--s" />Sertifikat</span>
        </div>
      </section>

      <section className="smap-bars">
        {map.rows.map((r) => {
          const n = r.proyek + r.sertifikat;
          return (
            <div key={r.id} className={`sbar ${n === 0 ? 'sbar--gap' : ''}`} title={r.evidence.join('\n')}>
              <span className="sbar-name">{r.name}</span>
              <div className="sbar-track">
                {Array.from({ length: r.proyek }).map((_, i) => <i key={`p${i}`} className="seg seg--p" style={{ width: `${100 / maxEv}%` }} />)}
                {Array.from({ length: r.sertifikat }).map((_, i) => <i key={`s${i}`} className="seg seg--s" style={{ width: `${100 / maxEv}%` }} />)}
                {n === 0 && <em>Belum ada bukti</em>}
              </div>
              <span className="sbar-count">{n === 0 ? 'Celah' : [r.proyek && `${r.proyek} proyek`, r.sertifikat && `${r.sertifikat} sertifikat`].filter(Boolean).join(', ')}</span>
            </div>
          );
        })}
      </section>

      {(map.gaps.length > 0 || map.thin.length > 0) && (
        <section className="smap-gaps">
          <h3>Celah & langkah berikutnya</h3>
          <div className="gap-list">
            {map.gaps.map((g) => (
              <article key={g.id} className="gap">
                <span className="gap-tag">Celah</span>
                <h4>{g.name}</h4>
                <p>{g.tip}</p>
                <button type="button" className="link-btn" onClick={() => onAddFor(g)}>Sudah pernah? Catat sekarang →</button>
              </article>
            ))}
            {map.thin.map((g) => (
              <article key={g.id} className="gap gap--thin">
                <span className="gap-tag">Baru sertifikat</span>
                <h4>{g.name}</h4>
                <p>Perusahaan lebih percaya bukti praktik. {g.tip}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {map.other.length > 0 && (
        <section className="smap-other">
          <h3>Keahlian lain di luar target</h3>
          <div className="tag-filter">
            {map.other.map((o) => <span key={o.name} className="chip">{o.name} <sup>{o.proyek + o.sertifikat}</sup></span>)}
          </div>
        </section>
      )}
    </div>
  );
}
