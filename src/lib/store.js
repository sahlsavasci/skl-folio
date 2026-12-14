import { useEffect, useState } from 'react';
import { STORAGE_KEY } from '../config.js';

export const EMPTY_PROFILE = {
  name: '', jurusan: 'RPL', kelas: '', sekolah: '', bio: '', email: '', link: '',
};

export const EMPTY_TARGET = { goal: 'kerja', role: '', customName: '', customSkills: '', overrides: {} };

export const EMPTY_CV = { headline: '', summary: '', phone: '', city: '', portfolioUrl: '', showQr: true };

export const EMPTY_DATA = { version: 1, onboarded: false, profile: EMPTY_PROFILE, entries: [], target: EMPTY_TARGET, cv: EMPTY_CV };

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

export const today = () => new Date().toISOString().slice(0, 10);

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_DATA;
    return sanitize(JSON.parse(raw)) || EMPTY_DATA;
  } catch {
    return EMPTY_DATA;
  }
}

// Membersihkan data dari file impor atau localStorage agar bentuknya selalu benar.
export function sanitize(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.entries)) return null;
  const str = (v, max = 400) => (typeof v === 'string' ? v.slice(0, max) : '');
  const entries = data.entries.map((e, i) => ({
    id: str(e.id, 40) || uid(),
    title: str(e.title, 160),
    type: e.type === 'sertifikat' ? 'sertifikat' : 'proyek',
    url: str(e.url, 600),
    date: /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? e.date : '',
    result: str(e.result, 300),
    issuer: str(e.issuer, 100),
    tags: Array.isArray(e.tags) ? e.tags.map((t) => str(t, 40)).filter(Boolean).slice(0, 12) : [],
    story: e.story && typeof e.story === 'object' ? {
      problem: str(e.story.problem, 300), role: str(e.story.role, 200), tools: str(e.story.tools, 200), outcome: str(e.story.outcome, 300),
    } : undefined,
    show: e.show !== false,
    pinned: !!e.pinned,
    order: Number.isFinite(e.order) ? e.order : i,
    createdAt: Number.isFinite(e.createdAt) ? e.createdAt : Date.now(),
  })).filter((e) => e.title);
  const p = data.profile || {};
  const profile = { ...EMPTY_PROFILE };
  for (const k of Object.keys(EMPTY_PROFILE)) profile[k] = str(p[k], k === 'bio' ? 500 : 160) || EMPTY_PROFILE[k];
  const t = data.target || {};
  const ids = new Set(entries.map((e) => e.id));
  const overrides = {};
  if (t.overrides && typeof t.overrides === 'object') for (const [k, v] of Object.entries(t.overrides)) if (ids.has(k) && typeof v === 'boolean') overrides[k] = v;
  const target = {
    goal: ['pkl', 'kerja', 'kuliah'].includes(t.goal) ? t.goal : 'kerja',
    role: str(t.role, 40), customName: str(t.customName, 80), customSkills: str(t.customSkills, 300), overrides,
  };
  const c = data.cv || {};
  const cv = {
    headline: str(c.headline, 120), summary: str(c.summary, 900), phone: str(c.phone, 40), city: str(c.city, 80),
    portfolioUrl: str(c.portfolioUrl, 300), showQr: c.showQr !== false,
  };
  // Pengguna lama yang sudah punya catatan dianggap sudah selesai panduan.
  const onboarded = typeof data.onboarded === 'boolean' ? data.onboarded : entries.length > 0;
  return { version: 1, onboarded, profile, entries, target, cv };
}

export function useStore() {
  const [data, setData] = useState(load);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* penuh atau diblokir */ }
  }, [data]);
  return [data, setData];
}

export function sortEntries(entries) {
  return [...entries].sort((a, b) => a.order - b.order);
}

export function formatDate(iso, opts = { month: 'short', year: 'numeric' }) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('id-ID', opts);
}
