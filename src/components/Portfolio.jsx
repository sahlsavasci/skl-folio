import { getTemplate } from '../lib/templates.js';
import { linkInfo, normalizeUrl, isValidUrl } from '../lib/links.js';
import { formatDate, sortEntries } from '../lib/store.js';
import { APP_NAME } from '../config.js';

// Halaman portofolio murni (tanpa state), dipakai untuk pratinjau dan ekspor HTML.
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function initials(title) {
  return title.replace(/[^\p{L}\p{N} ]/gu, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

function Cover({ entry, index }) {
  const h = hash(entry.title);
  const variants = ['a', 'b', 'c', 'd'];
  return (
    <div className={`pf-cover pf-cover--${variants[h % 4]}`} aria-hidden="true">
      <span className="pf-cover-mark">{initials(entry.title)}</span>
      <span className="pf-cover-no">{String(index + 1).padStart(2, '0')}</span>
    </div>
  );
}

function EntryLink({ url }) {
  if (!isValidUrl(url)) return null;
  const info = linkInfo(url);
  return (
    <a className="pf-link" href={normalizeUrl(url)} target="_blank" rel="noopener noreferrer">
      <span className="pf-link-platform">{info.name}</span>
      <span className="pf-link-verb">{info.verb} ↗</span>
    </a>
  );
}

function Tags({ tags }) {
  if (!tags.length) return null;
  return <ul className="pf-tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Highlight({ entry, index, tpl }) {
  const visual = tpl.style === 'desain' || tpl.style === 'game';
  return (
    <article className={`pf-hl ${visual ? 'pf-hl--visual' : ''}`}>
      {visual && <Cover entry={entry} index={index} />}
      <div className="pf-hl-body">
        <div className="pf-meta">
          {!visual && <span className="pf-no">{String(index + 1).padStart(2, '0')}</span>}
          <span>{entry.type === 'sertifikat' ? 'Sertifikat' : 'Proyek'}</span>
          {entry.date && <span>{formatDate(entry.date)}</span>}
        </div>
        <h3>{entry.title}</h3>
        {entry.issuer && <p className="pf-issuer">{entry.issuer}</p>}
        {entry.result && <p className="pf-result">{entry.result}</p>}
        <Tags tags={entry.tags} />
        <EntryLink url={entry.url} />
      </div>
    </article>
  );
}

function ProjectRow({ entry, tpl, index }) {
  if (tpl.style === 'desain') {
    return (
      <article className="pf-tile">
        <Cover entry={entry} index={index} />
        <h4>{entry.title}</h4>
        {entry.result && <p>{entry.result}</p>}
        <div className="pf-row-foot">
          <span className="pf-date">{formatDate(entry.date)}</span>
          <EntryLink url={entry.url} />
        </div>
      </article>
    );
  }
  return (
    <article className="pf-row">
      <span className="pf-date">{formatDate(entry.date)}</span>
      <div className="pf-row-main">
        <h4>{entry.title}</h4>
        {entry.result && <p>{entry.result}</p>}
        <Tags tags={entry.tags} />
      </div>
      <EntryLink url={entry.url} />
    </article>
  );
}

function CertCard({ entry, prominent }) {
  return (
    <article className={`pf-cert ${prominent ? 'pf-cert--big' : ''}`}>
      <div className="pf-cert-seal" aria-hidden="true">{initials(entry.issuer || entry.title).slice(0, 2) || '✓'}</div>
      <div className="pf-cert-body">
        <h4>{entry.title}</h4>
        <p className="pf-issuer">{[entry.issuer, formatDate(entry.date)].filter(Boolean).join(' · ')}</p>
        {prominent && entry.result && <p className="pf-cert-result">{entry.result}</p>}
        <EntryLink url={entry.url} />
      </div>
    </article>
  );
}

export function skillCounts(entries) {
  const map = new Map();
  for (const e of entries) for (const t of e.tags) map.set(t, (map.get(t) || 0) + 1);
  return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export default function Portfolio({ data }) {
  const { profile } = data;
  const tpl = getTemplate(profile.jurusan);
  const visible = sortEntries(data.entries.filter((e) => e.show));
  const pinned = visible.filter((e) => e.pinned);
  const rest = visible.filter((e) => !e.pinned);
  const skills = skillCounts(visible);
  const nProj = visible.filter((e) => e.type === 'proyek').length;
  const nCert = visible.length - nProj;
  const years = visible.map((e) => e.date && e.date.slice(0, 4)).filter(Boolean).sort();
  const name = profile.name || 'Nama Kamu';
  const parts = name.trim().split(/\s+/);
  const last = parts.length > 1 ? parts.pop() : '';
  const updated = formatDate(new Date().toISOString().slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <article className={`pf pf--${tpl.style}`}>
      <header className="pf-hero">
        <div className="pf-topline">
          <span>Portofolio · {tpl.short}</span>
          <span>{[profile.kelas, profile.sekolah].filter(Boolean).join(' — ')}</span>
        </div>
        <h1 className="pf-name">{parts.join(' ')}{last && <> <em>{last}</em></>}</h1>
        <p className="pf-role"><span className="pf-dot" />{tpl.role} <span className="pf-role-sub">· {tpl.label}</span></p>
        {profile.bio && <p className="pf-bio">{profile.bio}</p>}
        <div className="pf-contact">
          {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          {isValidUrl(profile.link) && <a href={normalizeUrl(profile.link)} target="_blank" rel="noopener noreferrer">{profile.link.replace(/^https?:\/\/(www\.)?/, '')} ↗</a>}
        </div>
        <dl className="pf-stats">
          <div><dt>Proyek</dt><dd>{nProj}</dd></div>
          <div><dt>Sertifikat</dt><dd>{nCert}</dd></div>
          <div><dt>Keahlian</dt><dd>{skills.length}</dd></div>
          {years.length > 0 && <div><dt>Aktif sejak</dt><dd>{years[0]}</dd></div>}
        </dl>
      </header>

      {visible.length === 0 && (
        <section className="pf-empty"><p>Belum ada karya yang ditampilkan. Tandai entri sebagai “masuk portofolio” untuk mengisi halaman ini.</p></section>
      )}

      {skills.length > 0 && (
        <section className="pf-section pf-skills">
          <h2><span>Keahlian</span></h2>
          <ul>{skills.map(([t, n]) => <li key={t} style={{ '--w': Math.min(n, 4) }}>{t}<sup>{n}</sup></li>)}</ul>
        </section>
      )}

      {pinned.length > 0 && (
        <section className="pf-section">
          <h2><span>Sorotan</span><small>{pinned.length} karya pilihan</small></h2>
          <div className={`pf-hls pf-hls--${Math.min(pinned.length, 3)}`}>
            {pinned.map((e, i) => <Highlight key={e.id} entry={e} index={i} tpl={tpl} />)}
          </div>
        </section>
      )}

      {tpl.order.map((type) => {
        const items = rest.filter((e) => e.type === type);
        if (!items.length) return null;
        const isCert = type === 'sertifikat';
        return (
          <section key={type} className="pf-section">
            <h2><span>{tpl.titles[type]}</span><small>{items.length}</small></h2>
            {isCert ? (
              <div className={`pf-certs ${tpl.style === 'tkj' ? 'pf-certs--big' : ''}`}>
                {items.map((e) => <CertCard key={e.id} entry={e} prominent={tpl.style === 'tkj'} />)}
              </div>
            ) : (
              <div className={tpl.style === 'desain' ? 'pf-tiles' : 'pf-rows'}>
                {items.map((e, i) => <ProjectRow key={e.id} entry={e} tpl={tpl} index={pinned.length + i} />)}
              </div>
            )}
          </section>
        );
      })}

      <footer className="pf-foot">
        <span>{name} · {new Date().getFullYear()}</span>
        <span>Diperbarui {updated} · dibuat dengan {APP_NAME}</span>
      </footer>
    </article>
  );
}
