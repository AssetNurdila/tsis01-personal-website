#!/usr/bin/env node
/*
 * Builds submission/01_Report.pdf from docs/T1…T8 (Markdown + Mermaid) and docs/screenshots.
 * Dev-only tool; nothing here is deployed.
 *
 *   cd tools && npm install          # once: installs marked + mermaid
 *   node tools/build-report.mjs      # from the repository root
 *
 * Needs Google Chrome (used headless to print the PDF).
 * Set NM=/path/to/node_modules to use packages installed elsewhere.
 */
import { readFileSync, writeFileSync, readdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NM = process.env.NM || join(ROOT, 'tools', 'node_modules');
const require = createRequire(join(NM, 'noop.js'));
const { marked } = require('marked');
const mermaidJs = join(NM, 'mermaid', 'dist', 'mermaid.min.js');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const docs = [
  'T1_Requirements_and_Agile_Plan.md',
  'T2_Content_Privacy_and_Ethics.md',
  'T3_Design_and_UML.md',
  'T4_Implementation.md',
  'T5_Multilingual_and_Accessibility.md',
  'T6_Testing_and_Quality.md',
  'T7_AI_Workflow_and_Review.md',
  'T8_Deployment_and_Reflection.md'
];

const unescape = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

function section(file) {
  let md = readFileSync(join(ROOT, 'docs', file), 'utf8');
  md = md.replace(/^# TSIS #01 — Vibe-Coded Personal Website\s*\n/, '');      // repeated header
  md = md.replace(/^## (Task \d\.[^\n]*)/m, '# $1');                          // task title → H1
  let html = marked.parse(md, { breaks: true });
  html = html.replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
    (_, src) => `<pre class="mermaid">${unescape(src)}</pre>`);
  return `<section class="task">${html}</section>`;
}

const shots = existsSync(join(ROOT, 'docs/screenshots'))
  ? readdirSync(join(ROOT, 'docs/screenshots')).filter(f => /\.(png|jpe?g)$/i.test(f)).sort()
  : [];
const captions = {
  'desktop-home-en': 'Home page, desktop, English',
  'desktop-education-kk': 'Education, desktop, Kazakh',
  'desktop-subjects-en': 'Subjects & Portfolio, desktop, English',
  'mobile-projects-ru': 'Projects, mobile 390 px, Russian',
  'mobile-activities-uz': 'Activities, mobile 390 px, Uzbek',
  'mobile-contact-kk': 'Contact & Privacy, mobile 390 px, Kazakh',
  'live-1-home-en': 'https://assetnurdilla.site.je/ — Home, desktop, English',
  'live-2-education-kk': 'https://assetnurdilla.site.je/education.html — Education, desktop, Kazakh',
  'live-3-projects-ru-menu': 'https://assetnurdilla.site.je/projects.html — Projects, mobile 360 px, Russian, menu open',
  'live-4-contact-kk': 'https://assetnurdilla.site.je/contact.html — Contact & Privacy, mobile 360 px, Kazakh (full page)',
  'live-5-404-en': 'https://assetnurdilla.site.je/does-not-exist — custom 404 page (HTTP 404)',
  'live-6-lighthouse-home': 'Lighthouse (mobile) on the live Home page: Accessibility 100, Best Practices 100, SEO 100',
  'live-7-webkit-projects-uz': 'WebKit (Safari engine) on macOS — live Projects page, 360 px, Uzbek'
};
const figure = f => {
  const key = f.replace(/\.[^.]+$/, '');
  const cls = /^mobile|^live-[347]/.test(key) ? 'shot mobile' : 'shot';
  return `<figure class="${cls}"><img src="${pathToFileURL(join(ROOT, 'docs/screenshots', f))}" alt="${captions[key] || key}"><figcaption>${captions[key] || key}</figcaption></figure>`;
};
const gallery = shots.filter(f => !f.startsWith('live-')).map(figure).join('\n');
const liveGallery = shots.filter(f => f.startsWith('live-')).map(figure).join('\n');

const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>TSIS #01 Report — Asset Nurdilla</title>
<style>
  @page { size: A4; margin: 16mm 15mm 18mm; }
  * { box-sizing: border-box; }
  body { font-family: -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif; font-size: 9.6pt; line-height: 1.45; color: #1c1b19; }
  h1 { font-size: 19pt; margin: 0 0 4mm; letter-spacing: -0.01em; color: #0b6b74; }
  h2 { font-size: 13pt; margin: 6mm 0 2mm; break-after: avoid; }
  h3 { font-size: 11pt; margin: 4mm 0 1.5mm; break-after: avoid; }
  p, li { orphans: 3; widows: 3; }
  a { color: #0b6b74; text-decoration: none; }
  code { font-family: Menlo, Consolas, monospace; font-size: 8.4pt; background: #f1efe8; padding: 0 2px; border-radius: 3px; }
  pre { background: #f6f3ec; border: 1px solid #dcd6c8; border-radius: 6px; padding: 3mm; font-size: 7.6pt; line-height: 1.3; white-space: pre-wrap; break-inside: avoid; }
  pre code { background: none; padding: 0; font-size: inherit; }
  pre.mermaid { background: #fff; text-align: center; white-space: pre; }
  pre.mermaid svg { max-width: 100% !important; height: auto; max-height: 150mm; }
  table { border-collapse: collapse; width: 100%; margin: 2mm 0 4mm; font-size: 8.2pt; }
  th, td { border: 1px solid #dcd6c8; padding: 1.4mm 2mm; text-align: left; vertical-align: top; }
  th { background: #eaf3f3; }
  tr { break-inside: avoid; }
  blockquote { margin: 3mm 0; padding: 2mm 4mm; border-left: 3px solid #c8902e; background: #fbf8f1; color: #4a4843; }
  hr { border: 0; border-top: 1px solid #dcd6c8; margin: 5mm 0; }
  .task { break-before: page; }
  .cover { height: 255mm; display: flex; flex-direction: column; justify-content: space-between; }
  .cover .kicker { font-size: 10pt; letter-spacing: 0.18em; text-transform: uppercase; color: #0b6b74; font-weight: 700; margin-top: 30mm; }
  .cover h1 { font-size: 34pt; color: #1c1b19; line-height: 1.1; margin: 6mm 0 4mm; }
  .cover .sub { font-size: 14pt; color: #55534e; }
  .cover dl { display: grid; grid-template-columns: 45mm 1fr; gap: 2mm 6mm; font-size: 10.5pt; }
  .cover dt { color: #55534e; } .cover dd { margin: 0; font-weight: 600; }
  .star { color: #c8902e; font-size: 30pt; }
  .toc ol { font-size: 11pt; line-height: 2; }
  .gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
  .shot { margin: 0; break-inside: avoid; } .shot img { width: 100%; border: 1px solid #dcd6c8; border-radius: 4px; }
  .shot.mobile img { width: auto; max-width: 62%; max-height: 120mm; display: block; margin: 0 auto; }
  figcaption { font-size: 8pt; color: #55534e; text-align: center; margin-top: 1.5mm; }
</style></head>
<body>
<section class="cover">
  <div>
    <div class="star">✦</div>
    <div class="kicker">Software Engineering · TSIS #01</div>
    <h1>Vibe-Coded Multilingual Personal Website</h1>
    <div class="sub">Report: requirements, design, implementation, testing, AI workflow and launch</div>
  </div>
  <dl>
    <dt>Student</dt><dd>Asset Nurdilla</dd>
    <dt>Programme</dt><dd>Information Systems, 3rd year</dd>
    <dt>University</dt><dd>Kazakh-British Technical University (KBTU), Almaty</dd>
    <dt>Languages of the site</dt><dd>Kazakh, Russian, English (required) + Uzbek</dd>
    <dt>AI tool</dt><dd>Claude Code (desktop app), Claude Opus 5.5</dd>
    <dt>Public URL</dt><dd>https://assetnurdilla.site.je</dd>
    <dt>Repository</dt><dd>https://github.com/AssetNurdila/tsis01-personal-website</dd>
    <dt>Report generated</dt><dd>${today}</dd>
  </dl>
</section>
<section class="task toc">
  <h1>Contents</h1>
  <ol>
    <li>Requirements Baseline and Agile Plan</li>
    <li>Content, Privacy and Ethical Review</li>
    <li>Software Design and UML Models</li>
    <li>Vibe-Coded Implementation</li>
    <li>Multilingual and Accessible Experience</li>
    <li>Testing, Security and Quality Improvement</li>
    <li>Repository, AI Workflow and Agentic Code Review</li>
    <li>Deployment, Launch Evidence and Reflection</li>
  </ol>
  <p>Appendix A — Screenshots of the website (local test build)<br>Appendix B — Screenshots of the deployed website (04.12.2026)</p>
</section>
${docs.map(section).join('\n')}
<section class="task">
  <h1>Appendix A. Screenshots (local test build)</h1>
  <p>Taken on the local test server before deployment. Screenshots of the deployed HTTPS site are listed in Task 8 §2.</p>
  <div class="gallery">${gallery}</div>
</section>
<section class="task">
  <h1>Appendix B. Deployed website (04.12.2026)</h1>
  <p>Taken from the live HTTPS site with Chrome DevTools (screenshots 1–6) and WebKit (screenshot 7). These are the launch screenshots listed in Task 8 §2.</p>
  <div class="gallery">${liveGallery}</div>
</section>
<script src="${pathToFileURL(mermaidJs)}"></script>
<script>
  mermaid.initialize({ startOnLoad: false, theme: 'neutral', securityLevel: 'loose', flowchart: { useMaxWidth: true }, sequence: { useMaxWidth: true } });
  mermaid.run({ querySelector: 'pre.mermaid' }).then(() => { document.title += ' ✓'; });
</script>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), 'report-'));
const htmlPath = join(tmp, 'report.html');
writeFileSync(htmlPath, html);
const out = join(ROOT, 'submission', '01_Report.pdf');
execFileSync(CHROME, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files',
  `--user-data-dir=${join(tmp, 'profile')}`, '--virtual-time-budget=15000',
  `--print-to-pdf=${out}`, pathToFileURL(htmlPath).href
], { stdio: 'ignore' });
if (process.env.KEEP_HTML) writeFileSync(join(ROOT, 'submission', '01_Report.debug.html'), html);
rmSync(tmp, { recursive: true, force: true });
console.log('Written', out);
