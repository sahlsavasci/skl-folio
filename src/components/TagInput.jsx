import { useState } from 'react';

export default function TagInput({ value, onChange, suggestions = [], id }) {
  const [draft, setDraft] = useState('');
  const add = (raw) => {
    const parts = raw.split(',').map((t) => t.trim()).filter(Boolean);
    if (!parts.length) return;
    const next = [...value];
    for (const p of parts) if (!next.some((t) => t.toLowerCase() === p.toLowerCase()) && next.length < 12) next.push(p);
    onChange(next);
    setDraft('');
  };
  const remove = (t) => onChange(value.filter((x) => x !== t));
  const unused = suggestions.filter((s) => !value.some((t) => t.toLowerCase() === s.toLowerCase())).slice(0, 8);

  return (
    <div className="tags-input">
      <div className="tags-box">
        {value.map((t) => (
          <span key={t} className="chip chip--on">
            {t}
            <button type="button" aria-label={`Hapus tag ${t}`} onClick={() => remove(t)}>×</button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          placeholder={value.length ? '' : 'Ketik lalu Enter, misal: Laravel'}
          onChange={(e) => (e.target.value.endsWith(',') ? add(e.target.value) : setDraft(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && draft.trim()) { e.preventDefault(); add(draft); }
            if (e.key === 'Backspace' && !draft && value.length) remove(value[value.length - 1]);
          }}
          onBlur={() => draft.trim() && add(draft)}
        />
      </div>
      {unused.length > 0 && (
        <div className="tag-suggest">
          {unused.map((s) => <button type="button" key={s} className="chip" onClick={() => add(s)}>+ {s}</button>)}
        </div>
      )}
    </div>
  );
}
