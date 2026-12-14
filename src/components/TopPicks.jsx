import { topPicks } from '../lib/picks.js';

export default function TopPicks({ entries, onApply }) {
  const picks = topPicks(entries, 5);
  if (!picks.length) return null;
  const alreadyApplied = picks.every((p) => p.entry.pinned) && entries.filter((e) => e.pinned).length === picks.length;
  return (
    <section className="panel picks">
      <p className="eyebrow">Saran otomatis</p>
      <h3>5 teratas untuk portofolio</h3>
      <p className="muted small">Dinilai dari kebaruan, proyek nyata di atas sertifikat umum, hasil yang terukur, dan tautan yang bisa dibuka.</p>
      <ol>
        {picks.map(({ entry, score, reasons }) => (
          <li key={entry.id}>
            <div className="pick-title">{entry.title}</div>
            <div className="pick-why">{reasons.join(' · ')} <span className="pick-score">{score}</span></div>
          </li>
        ))}
      </ol>
      <button type="button" className="btn btn-primary block" disabled={alreadyApplied} onClick={() => onApply(picks.map((p) => p.entry.id))}>
        {alreadyApplied ? 'Sudah jadi sorotan' : 'Jadikan sorotan'}
      </button>
    </section>
  );
}
