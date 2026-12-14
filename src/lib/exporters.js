import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import Portfolio from '../components/Portfolio.jsx';
import portfolioCss from '../portfolio.css?raw';
import { getTemplate } from './templates.js';
import { APP_NAME } from '../config.js';

const FONTS = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// HTML mandiri satu file: CSS disisipkan, tanpa JavaScript, bisa diunggah ke mana saja.
export function buildPortfolioHtml(data) {
  const body = renderToStaticMarkup(createElement(Portfolio, { data }));
  const tpl = getTemplate(data.profile.jurusan);
  const name = data.profile.name || 'Portofolio';
  const desc = data.profile.bio || `${tpl.role}, ${tpl.label}`;
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} · Portofolio ${esc(tpl.short)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(name)} · ${esc(tpl.role)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="generator" content="${esc(APP_NAME)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet">
<style>
html,body{margin:0;background:#fbfaf7}
${portfolioCss}
</style>
</head>
<body>
${body}
</body>
</html>`;
}

