import { useState } from 'react';

export default function SkillMap({ target, map, onAddFor }) {
  const [all, setAll] = useState(false);
  const gaps = all ? map.gaps : map.gaps.slice(0, 3);
  const thin = all || map.gaps.length < 3 ? map.thin : [];
  const hiddenCount = map.gaps.length + map.thin.length - gaps.length - thin.length;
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
          <h2>{pct >= 80 ? 'Kamu sudah sangat siap.' : pct >= 50 ? 'Kamu sudah di jalur yang benar.' : 'Masih ada yang perlu ditambah.'}</h2>
          <p className="muted">Untuk {target.label}, ada {map.rows.length} keahlian yang biasanya dicari. {map.ready} di antaranya sudah ada buktinya di karyamu.</p>
        </div>
      </section>

      <section className="smap-bars">
        <div className="smap-legend"><span><i className="lg lg--p" />Proyek</span><span><i className="lg lg--s" />Sertifikat</span></div>
        {map.rows.map((r) => {
          const n = r.proyek + r.sertifikat;
          return (
            <div key={r.id} className={`sbar ${n === 0 ? 'sbar--gap' : ''}`} title={r.evidence.join('\n')}>
              <span className="sbar-name">{r.name}</span>
              <div className="sbar-track">
                {Array.from({ length: r.proyek }).map((_, i) => <i key={`p${i}`} className="seg seg--p" style={{ width: `${100 / maxEv}%` }} />)}
                {Array.from({ length: r.sertifikat }).map((_, i) => <i key={`s${i}`} className="seg seg--s" style={{ width: `${100 / maxEv}%` }} />)}
              </div>
              <span className="sbar-count">{n === 0 ? 'Belum ada' : [r.proyek && `${r.proyek} proyek`, r.sertifikat && `${r.sertifikat} sertifikat`].filter(Boolean).join(', ')}</span>
            </div>
          );
        })}
      </section>

      {(map.gaps.length > 0 || map.thin.length > 0) && (
        <section className="smap-gaps">
          <h3>Yang perlu ditambah</h3>
          <p className="muted small">Keahlian yang dicari untuk posisi ini tapi belum ada buktinya. Ini saran langkah kecil untuk menutupnya.</p>
          <div className="gap-list">
            {gaps.map((g) => (
              <article key={g.id} className="gap">
                <h4>{g.name}</h4>
                <p>{g.tip}</p>
                <button type="button" className="link-btn" onClick={() => onAddFor(g)}>Sudah pernah? Tambahkan karyanya →</button>
              </article>
            ))}
            {thin.map((g) => (
              <article key={g.id} className="gap gap--thin">
                <h4>{g.name} <small>baru ada sertifikat</small></h4>
                <p>Tambah satu proyek praktik supaya lebih meyakinkan. {g.tip}</p>
              </article>
            ))}
          </div>
          {hiddenCount > 0 && <button type="button" className="link-btn more-gaps" onClick={() => setAll(true)}>Lihat {hiddenCount} saran lainnya</button>}
        </section>
      )}
    </div>
  );
}
