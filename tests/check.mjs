#!/usr/bin/env node
/*
 * Automated static checks for the personal website (Task 6).
 * Usage:  node tests/check.mjs            → placeholders reported as WARN
 *         node tests/check.mjs --release  → placeholders reported as FAIL
 * No dependencies; Node 18+.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const RELEASE = process.argv.includes('--release');
const LANGS = ['en', 'ru', 'kk', 'uz'];
const results = [];

function record(id, name, ok, details = [], level = 'FAIL') {
  results.push({ id, name, status: ok ? 'PASS' : level, details });
}

// ---------- load dictionaries ----------
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const lang of LANGS) {
  vm.runInContext(readFileSync(join(ROOT, 'assets/js/lang', `${lang}.js`), 'utf8'), sandbox);
}
const dicts = sandbox.window.I18N;

function shape(node, path = '', out = []) {
  if (Array.isArray(node)) {
    out.push(`${path}[len=${node.length}]`);
    node.forEach((item, i) => shape(item, `${path}[${i}]`, out));
  } else if (node && typeof node === 'object') {
    Object.keys(node).sort().forEach(k => shape(node[k], path ? `${path}.${k}` : k, out));
  } else {
    out.push(path);
  }
  return out;
}

function lookup(dict, key) {
  return key.split('.').reduce((n, p) => (n == null ? undefined : n[p]), dict);
}

// ---------- A1: dictionary parity ----------
{
  const base = new Set(shape(dicts.en));
  const details = [];
  for (const lang of ['ru', 'kk', 'uz']) {
    const other = new Set(shape(dicts[lang]));
    for (const k of base) if (!other.has(k)) details.push(`${lang} is missing ${k}`);
    for (const k of other) if (!base.has(k)) details.push(`${lang} has extra ${k}`);
  }
  record('A1', 'All dictionaries (KZ, RU, EN, UZ) have identical keys and list lengths', details.length === 0, details);
}

// ---------- read pages ----------
const pages = readdirSync(ROOT).filter(f => f.endsWith('.html'));
const html = Object.fromEntries(pages.map(p => [p, readFileSync(join(ROOT, p), 'utf8')]));
const attrs = (src, re) => [...src.matchAll(re)].map(m => m[1]);

// ---------- A2: every key used in HTML exists in every language ----------
{
  const details = [];
  for (const [page, src] of Object.entries(html)) {
    const keys = [
      ...attrs(src, /data-i18n="([^"]+)"/g),
      ...attrs(src, /data-i18n-attr="([^"]+)"/g).flatMap(v => v.split(';').map(p => p.split(':')[1].trim())),
      ...attrs(src, /data-collection="([^"]+)"/g)
    ];
    for (const key of keys) for (const lang of LANGS) {
      const v = lookup(dicts[lang], key);
      if (v === undefined || v === '') details.push(`${page}: "${key}" missing in ${lang}`);
    }
  }
  for (const key of ['ui.menuOpen', 'ui.menuClose', 'ui.newTab', 'projects.techLabel', 'projects.open']) {
    for (const lang of LANGS) if (lookup(dicts[lang], key) === undefined) details.push(`JS key "${key}" missing in ${lang}`);
  }
  record('A2', 'Every translation key used by pages and scripts exists in KZ, RU, EN and UZ', details.length === 0, details);
}

// ---------- A3: page structure ----------
{
  const details = [];
  for (const [page, src] of Object.entries(html)) {
    const need = {
      'html lang': /<html lang="(en|ru|kk)"/,
      'meta charset utf-8': /<meta charset="utf-8">/i,
      'viewport': /name="viewport"/,
      'title with key': /<title data-i18n="meta\.[a-zA-Z]+\.title">/,
      'meta description': /<meta name="description"[^>]+data-i18n-attr="content:meta\./,
      'skip link': /class="skip-link" href="#main"/,
      'main#main': /<main id="main"/,
      'language switch (4 buttons)': /data-lang="kk"[\s\S]*data-lang="ru"[\s\S]*data-lang="en"[\s\S]*data-lang="uz"/,
      'menu button with aria-controls': /class="menu-toggle"[^>]*aria-controls="site-nav"/
    };
    for (const [label, re] of Object.entries(need)) if (!re.test(src)) details.push(`${page}: missing ${label}`);
    const h1 = (src.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) details.push(`${page}: expected 1 <h1>, found ${h1}`);
    const navLinks = (src.match(/data-nav="/g) || []).length;
    if (navLinks !== 7) details.push(`${page}: expected 7 nav links, found ${navLinks}`);
  }
  record('A3', 'Every page has lang, UTF-8, viewport, title, description, one h1, skip link, menu and language switch', details.length === 0, details);
}

// ---------- A4: local links and assets resolve ----------
{
  const details = [];
  for (const [page, src] of Object.entries(html)) {
    const refs = [...attrs(src, /\shref="([^"]+)"/g), ...attrs(src, /\ssrc="([^"]+)"/g)];
    for (const ref of refs) {
      if (/^(https?:|mailto:|#)/.test(ref)) continue;
      const clean = ref.split('#')[0].split('?')[0];
      if (!existsSync(join(ROOT, clean))) details.push(`${page}: broken reference ${ref}`);
    }
  }
  if (!existsSync(join(ROOT, '.htaccess'))) details.push('.htaccess missing');
  record('A4', 'All internal links and assets exist (no broken links / missing assets)', details.length === 0, details);
}

// ---------- A5: images have alt text ----------
{
  const details = [];
  for (const [page, src] of Object.entries(html)) {
    for (const tag of src.match(/<img\b[^>]*>/g) || []) {
      if (!/\salt="[^"]+"/.test(tag)) details.push(`${page}: <img> without alt`);
      if (!/data-i18n-attr="[^"]*alt:/.test(tag)) details.push(`${page}: <img> alt is not translated`);
    }
  }
  record('A5', 'All images have translated alternative text', details.length === 0, details);
}

// ---------- A6: external links are safe ----------
{
  const details = [];
  for (const [page, src] of Object.entries(html)) {
    for (const tag of src.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) {
      if (!/rel="[^"]*noopener[^"]*"/.test(tag)) details.push(`${page}: target=_blank without rel=noopener`);
    }
    for (const tag of src.match(/<a\b[^>]*href="http:\/\/[^"]*"/g) || []) details.push(`${page}: insecure http link ${tag}`);
  }
  record('A6', 'External links use HTTPS and rel="noopener noreferrer"', details.length === 0, details);
}

// ---------- A7: no private data or secrets ----------
{
  const details = [];
  const files = [
    ...pages.map(p => join(ROOT, p)),
    ...LANGS.map(l => join(ROOT, 'assets/js/lang', `${l}.js`)),
    join(ROOT, 'assets/js/i18n.js'), join(ROOT, 'assets/js/main.js')
  ];
  const patterns = {
    'phone number': /(\+7|8)[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/,
    'IIN (12 digits)': /\b\d{12}\b/,
    'password': /password\s*[:=]/i,
    'API key / token': /(api[_-]?key|secret|token)\s*[:=]\s*['"][^'"]{8,}/i,
    'home address word': /\b(street|apartment|кв\.|үй|пәтер)\b/i
  };
  for (const f of files) {
    const src = readFileSync(f, 'utf8');
    for (const [label, re] of Object.entries(patterns)) if (re.test(src)) details.push(`${f.replace(ROOT + '/', '')}: possible ${label}`);
  }
  record('A7', 'No phone numbers, IIN, passwords, keys or addresses in published files', details.length === 0, details);
}

// ---------- A8: no unsafe DOM APIs ----------
{
  const details = [];
  for (const f of ['i18n.js', 'main.js']) {
    const src = readFileSync(join(ROOT, 'assets/js', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    for (const bad of ['innerHTML', 'outerHTML', 'eval(', 'document.write', 'new Function']) {
      if (src.includes(bad)) details.push(`${f} uses ${bad}`);
    }
  }
  record('A8', 'Scripts do not use innerHTML, eval or document.write (XSS-safe rendering)', details.length === 0, details);
}

// ---------- A9: placeholder text ----------
{
  const details = [];
  const scan = (label, text) => {
    const found = text.match(/\[[^\]\n]{2,80}\]/g) || [];
    if (found.length) details.push(`${label}: ${found.length} placeholder(s), e.g. ${[...new Set(found)].slice(0, 3).join(', ')}`);
  };
  const strings = (node) => typeof node === 'string' ? [node]
    : node && typeof node === 'object' ? Object.values(node).flatMap(strings) : [];
  for (const lang of LANGS) scan(`${lang}.js`, strings(dicts[lang]).join('\n'));
  for (const [page, src] of Object.entries(html)) scan(page, src);
  record('A9', 'No placeholder text left ([...])', details.length === 0, details, RELEASE ? 'FAIL' : 'WARN');
}

// ---------- report ----------
const pad = (s, n) => String(s).padEnd(n);
console.log(`\nAutomated checks — ${new Date().toISOString().slice(0, 10)} — ${pages.length} pages, ${LANGS.length} languages\n`);
for (const r of results) {
  console.log(`${pad(r.id, 4)} ${pad(r.status, 5)} ${r.name}`);
  for (const d of r.details.slice(0, 12)) console.log(`           - ${d}`);
  if (r.details.length > 12) console.log(`           … and ${r.details.length - 12} more`);
}
const fails = results.filter(r => r.status === 'FAIL').length;
const warns = results.filter(r => r.status === 'WARN').length;
console.log(`\n${results.length - fails - warns} passed, ${warns} warning(s), ${fails} failed\n`);
process.exit(fails ? 1 : 0);
