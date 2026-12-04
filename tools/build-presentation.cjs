#!/usr/bin/env node
/*
 * Builds submission/05_presentation.pptx (dev-only tool).
 *   cd tools && npm install      # once
 *   node tools/build-presentation.cjs
 * Set NM=/path/to/node_modules to use packages installed elsewhere.
 */
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const NM = process.env.NM || path.join(ROOT, 'tools', 'node_modules');
const pptxgen = require(path.join(NM, 'pptxgenjs'));

const THEME = {
  name: 'Paper and Ink',
  headFontFace: 'Calibri',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '1C1B19', lt1: 'FFFFFF', dk2: '0B6B74', lt2: 'F6F3EC',
    accent1: '0B6B74', accent2: 'C8902E', accent3: '55534E',
    accent4: 'D9ECEC', accent5: '6FD0D8', accent6: 'DCD6C8',
    hlink: '0B6B74', folHlink: '55534E'
  }
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9'; // 10 x 5.625 in
pres.author = 'Asset Nurdilla';
pres.title = 'TSIS #01 — Vibe-Coded Multilingual Personal Website';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// ONLY=4,5 builds just those slides (used for visual QA of single slides).
const ONLY = process.env.ONLY ? process.env.ONLY.split(",").map(Number) : null;
let slideNo = 0;
const noop = new Proxy({}, { get: () => () => noop });
function newSlide(o) {
  slideNo++;
  if (ONLY && !ONLY.includes(slideNo)) return noop;
  return pres.addSlide(ONLY ? { masterName: o.masterName } : o);
}
function addSection(o) { if (!ONLY) pres.addSection(o); }

// ---------- layouts ----------
pres.defineSlideMaster({
  title: 'DARK',
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 1.55, w: 8.8, h: 1.5, fontSize: 40, bold: true, color: C.background1, align: "left", valign: "top", margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 0.6, y: 3.15, w: 8.8, h: 0.9, fontSize: 18, color: C.accent5, valign: 'top', margin: 0 }, text: '' } }
  ]
});
pres.defineSlideMaster({
  title: 'CONTENT',
  background: { color: C.background1 },
  margin: [0.5, 0.5, 0.6, 0.5],
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: 0.5, y: 0.35, w: 9.0, h: 0.75, fontSize: 32, bold: true, color: C.text1, align: "left", valign: "middle", margin: 0 }, text: '' } },
    { text: { text: 'Asset Nurdilla · TSIS #01 · Software Engineering', options: { x: 0.5, y: 5.2, w: 6, h: 0.3, fontSize: 10, color: C.accent3, margin: 0 } } }
  ],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent3, align: 'right' }
});

const S = (o) => Object.assign({ isTextBox: true, margin: 0, valign: 'top' }, o);
const card = (slide, name, x, y, w, h, fill) => slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
  objectName: name, x, y, w, h, rectRadius: 0.12, fill: { color: fill || C.background2 }, line: { color: C.accent6, width: 0.75 }
});

// ---------- 1. Title ----------
addSection({ title: 'Introduction' });
let s = newSlide({ masterName: 'DARK', sectionTitle: 'Introduction' });
s.addText('✦', S({ objectName: 'Star', x: 0.6, y: 0.7, w: 0.6, h: 0.6, fontSize: 36, color: C.accent2 }));
s.addText('Vibe-Coded Multilingual Personal Website', { placeholder: 'title' });
s.addText([
  { text: 'Asset Nurdilla · Information Systems, 3rd year · KBTU', options: { breakLine: true } },
  { text: 'Software Engineering · TSIS #01', options: { color: C.accent6 } }
], { placeholder: 'body' });
['ҚАЗ', 'РУС', 'ENG', 'UZB'].forEach((l, i) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: 'Lang chip ' + l, x: 0.6 + i * 1.05, y: 4.45, w: 0.9, h: 0.42, rectRadius: 0.21, fill: { color: i === 2 ? C.background1 : C.text1 }, line: { color: C.accent3, width: 1 } });
  s.addText(l, S({ objectName: 'Lang label ' + l, x: 0.6 + i * 1.05, y: 4.45, w: 0.9, h: 0.42, fontSize: 13, bold: true, align: 'center', valign: 'middle', color: i === 2 ? C.text1 : C.accent6 }));
});
s.addNotes('Hello. My TSIS #01 project is a personal website about me as a KBTU Information Systems student. It works in Kazakh, Russian and English, plus Uzbek as an extra language. I built it with a documented vibe-coding workflow: requirements and design first, then AI-generated code, then my own review, testing and deployment.');

// ---------- 2. At a glance ----------
addSection({ title: 'Project' });
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Project' });
s.addText('The project at a glance', { placeholder: 'title' });
const stats = [
  ['8', 'pages, each with the language switch'],
  ['4', 'languages: KZ · RU · EN · UZ'],
  ['21', 'requirements: 12 functional, 9 non-functional'],
  ['17', 'acceptance criteria in Given / When / Then'],
  ['25', 'tests executed, 7 of them on the live site'],
  ['7', 'defects found by testing and fixed']
];
stats.forEach(([n, label], i) => {
  const x = 0.5 + (i % 3) * 3.15, y = 1.35 + Math.floor(i / 3) * 1.9;
  card(s, 'Stat card ' + (i + 1), x, y, 2.85, 1.65);
  s.addText(n, S({ objectName: 'Stat number ' + (i + 1), x: x + 0.25, y: y + 0.2, w: 2.35, h: 0.75, fontSize: 44, bold: true, color: C.accent1 }));
  s.addText(label, S({ objectName: 'Stat label ' + (i + 1), x: x + 0.25, y: y + 1.0, w: 2.35, h: 0.5, fontSize: 13, color: C.text1 }));
});
s.addNotes('In numbers: eight pages, four languages, twenty-one requirements with seventeen acceptance criteria, twenty-two executed tests, and seven real defects that testing found and I fixed.');

// ---------- 3. Development history ----------
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Project' });
s.addText('Development history', { placeholder: 'title' });
const steps = [
  ['Requirements', 'T1 · audience, scope, 12 FR, 9 NFR, user stories, backlog'],
  ['Privacy & ethics', 'T2 · content inventory, public / private / omitted data'],
  ['Design & UML', 'T3 · sitemap, wireframes, use-case, sequence, component'],
  ['AI generation', 'T4 · Claude Code generated the site from the documents'],
  ['Testing & review', 'T6–T7 · 25 tests, Lighthouse, user test, agentic review, 7 defects fixed'],
  ['Launch', 'T8 · live at assetnurdilla.site.je over HTTPS']
];
s.addShape(pres.shapes.LINE, { objectName: 'Timeline line', x: 1.25, y: 1.95, w: 7.5, h: 0, line: { color: C.accent6, width: 2 } });
steps.forEach(([t, d], i) => {
  const cx = 1.25 + i * 1.5;
  s.addShape(pres.shapes.OVAL, { objectName: 'Step dot ' + (i + 1), x: cx - 0.28, y: 1.67, w: 0.56, h: 0.56, fill: { color: i === 5 ? C.accent2 : C.accent1 }, line: { color: C.background1, width: 2 } });
  s.addText(String(i + 1), S({ objectName: 'Step number ' + (i + 1), x: cx - 0.28, y: 1.67, w: 0.56, h: 0.56, fontSize: 14, bold: true, color: C.background1, align: 'center', valign: 'middle' }));
  s.addText(t, S({ objectName: 'Step title ' + (i + 1), x: cx - 0.72, y: 2.4, w: 1.44, h: 0.55, fontSize: 14, bold: true, color: C.text1, align: 'center' }));
  s.addText(d, S({ objectName: 'Step text ' + (i + 1), x: cx - 0.72, y: 2.95, w: 1.44, h: 1.2, fontSize: 11, color: C.accent3, align: 'center' }));
});
s.addText('Every step produced a document with stable IDs (FR, NFR, US, AC, DEF, REV), so each line of code traces back to a requirement and a test.',
  S({ objectName: 'Timeline takeaway', x: 0.5, y: 4.35, w: 9.0, h: 0.6, fontSize: 14, italic: true, color: C.accent1 }));
s.addNotes('The order mattered. I did not start with "make me a website". First the requirements and privacy rules, then the design and UML, and only then the AI generated code from those documents. Testing and an agentic review found defects, which I fixed before launch.');

// ---------- 4. Key features ----------
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Project' });
s.addText('Key features and attributes', { placeholder: 'title' });
const feats = [
  ['Four languages', 'Switching keeps you on the same page and is remembered for the next visit.'],
  ['Mobile-first layout', 'No horizontal scroll from 360 px; menu works with touch, keyboard and Escape.'],
  ['Accessible', 'Skip link, visible focus, translated alt text and ARIA labels, AA contrast.'],
  ['Privacy by design', 'No cookies, analytics or forms; no phone, address, IIN or grades published.'],
  ['Secure', 'HTTPS redirect, HSTS, CSP and security headers; no innerHTML in scripts.'],
  ['Maintainable', 'All text in one file per language; automated checks guard every change.']
];
feats.forEach(([t, d], i) => {
  const x = 0.5 + (i % 3) * 3.15, y = 1.3 + Math.floor(i / 3) * 1.95;
  card(s, 'Feature card ' + (i + 1), x, y, 2.85, 1.75, C.background1);
  s.addText('0' + (i + 1), S({ objectName: 'Feature number ' + (i + 1), x: x + 0.25, y: y + 0.2, w: 1, h: 0.3, fontSize: 12, bold: true, color: C.accent2, charSpacing: 2 }));
  s.addText(t, S({ objectName: 'Feature title ' + (i + 1), x: x + 0.25, y: y + 0.5, w: 2.4, h: 0.4, fontSize: 16, bold: true, color: C.text1 }));
  s.addText(d, S({ objectName: 'Feature text ' + (i + 1), x: x + 0.25, y: y + 0.92, w: 2.4, h: 0.75, fontSize: 12, color: C.accent3 }));
});
s.addNotes('Six attributes: four languages, a mobile-first layout, accessibility, privacy by design, security headers and safe scripts, and maintainability, because all text lives in one dictionary file per language and automated checks run on every change.');

// ---------- 5. Architecture ----------
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Project' });
s.addText('Architecture of the static site', { placeholder: 'title' });
const layers = [
  ['Structure', '8 HTML pages', 'Semantic markup with data-i18n keys and English fallback text'],
  ['Content', 'lang/kk · ru · en · uz.js', 'All text and lists, identical keys in every language'],
  ['Behaviour', 'i18n.js · main.js', 'Detect and switch language, render lists with textContent'],
  ['Presentation', 'style.css', 'Design tokens, responsive grid, dark mode, reduced motion']
];
layers.forEach(([t, f, d], i) => {
  const x = 0.5 + i * 2.3;
  card(s, 'Layer card ' + (i + 1), x, 1.3, 2.1, 2.2, i === 1 ? C.accent4 : C.background2);
  s.addText(t, S({ objectName: 'Layer title ' + (i + 1), x: x + 0.2, y: 1.45, w: 1.7, h: 0.4, fontSize: 16, bold: true, color: C.text1 }));
  s.addText(f, S({ objectName: 'Layer files ' + (i + 1), x: x + 0.2, y: 1.9, w: 1.7, h: 0.5, fontSize: 12, bold: true, color: C.accent1, fontFace: 'Courier New' }));
  s.addText(d, S({ objectName: 'Layer text ' + (i + 1), x: x + 0.2, y: 2.45, w: 1.7, h: 0.95, fontSize: 12, color: C.accent3 }));
});
const flow = ['Visitor', 'HTTPS · .htaccess', 'HTML page', 'i18n.js picks language', 'main.js renders lists'];
flow.forEach((t, i) => {
  const x = 0.5 + i * 1.86;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: 'Flow step ' + (i + 1), x, y: 3.95, w: 1.5, h: 0.6, rectRadius: 0.3, fill: { color: i === 0 ? C.text1 : C.background1 }, line: { color: C.accent1, width: 1 } });
  s.addText(t, S({ objectName: 'Flow label ' + (i + 1), x, y: 3.95, w: 1.5, h: 0.6, fontSize: 11, bold: true, align: 'center', valign: 'middle', color: i === 0 ? C.background1 : C.text1 }));
  if (i < flow.length - 1) s.addText('→', S({ objectName: 'Flow arrow ' + (i + 1), x: x + 1.5, y: 3.95, w: 0.36, h: 0.6, fontSize: 16, bold: true, align: 'center', valign: 'middle', color: C.accent2 }));
});
s.addNotes('The site is static HTML, CSS and JavaScript with no database and no server code, which fits free hosting and removes server-side attack surface. Structure, content, behaviour and presentation are separate layers. The language choice is stored only in the browser.');

// ---------- 6. Screenshots ----------
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Project' });
s.addText('The website in four languages', { placeholder: 'title' });
const shot = (f) => path.join(ROOT, 'docs', 'screenshots', f);
s.addImage({ objectName: 'Desktop home EN', path: shot('desktop-home-en.png'), x: 0.5, y: 1.25, w: 5.3, h: 3.56, altText: 'Home page on desktop in English' });
s.addImage({ objectName: 'Mobile projects RU', path: shot('mobile-projects-ru.jpg'), x: 6.05, y: 1.25, w: 1.65, h: 3.56, altText: 'Projects page on mobile in Russian' });
s.addImage({ objectName: 'Mobile activities UZ', path: shot('mobile-activities-uz.jpg'), x: 7.85, y: 1.25, w: 1.65, h: 3.56, altText: 'Activities page on mobile in Uzbek' });
s.addText('Desktop · English', S({ objectName: 'Caption desktop', x: 0.5, y: 4.88, w: 5.3, h: 0.25, fontSize: 10, color: C.accent3, align: 'center' }));
s.addText('Mobile · Russian', S({ objectName: 'Caption RU', x: 6.05, y: 4.88, w: 1.65, h: 0.25, fontSize: 10, color: C.accent3, align: 'center' }));
s.addText('Mobile · Uzbek', S({ objectName: 'Caption UZ', x: 7.85, y: 4.88, w: 1.65, h: 0.25, fontSize: 10, color: C.accent3, align: 'center' }));
s.addNotes('Here is the site on desktop in English and on a phone in Russian and Uzbek. On phones the language switch becomes a full-width row under my name, and the menu collapses behind a button.');

// ---------- 7. Testing ----------
addSection({ title: 'Quality' });
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Quality' });
s.addText('Testing: what was verified', { placeholder: 'title' });
s.addChart(pres.charts.BAR, [{ name: 'Tests', labels: ['Passed', 'Partial', 'Failed'], values: [24, 1, 0] }], {
  objectName: 'Test results chart', x: 0.5, y: 1.25, w: 4.8, h: 3.7, barDir: 'bar',
  chartColors: [HEX.accent1, HEX.accent2, HEX.accent3], invertedColors: [HEX.accent1, HEX.accent2, HEX.accent3],
  showTitle: true, title: 'Test cases by result', titleFontSize: 13, titleColor: HEX.dk1, titleFontFace: '+mn-lt',
  showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 12, dataLabelColor: HEX.dk1, dataLabelFontFace: '+mn-lt',
  catAxisLabelColor: HEX.accent3, catAxisLabelFontSize: 11, catAxisLabelFontFace: '+mn-lt',
  valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: false, valAxisMaxVal: 24
});
card(s, 'Checks card', 5.6, 1.25, 3.9, 1.65);
s.addText('9 / 9', S({ objectName: 'Checks number', x: 5.85, y: 1.4, w: 3.4, h: 0.75, fontSize: 40, bold: true, color: C.accent1 }));
s.addText('automated checks pass: key parity in 4 languages, links, alt text, privacy scan, no innerHTML, no placeholders',
  S({ objectName: 'Checks text', x: 5.85, y: 2.15, w: 3.4, h: 0.7, fontSize: 12, color: C.text1 }));
card(s, 'Trace card', 5.6, 3.1, 3.9, 1.85);
s.addText('17 / 17', S({ objectName: 'Trace number', x: 5.85, y: 3.25, w: 3.4, h: 0.75, fontSize: 40, bold: true, color: C.accent1 }));
s.addText('acceptance criteria pass, including the checks on the live site',
  S({ objectName: 'Trace text', x: 5.85, y: 4.0, w: 3.4, h: 0.85, fontSize: 12, color: C.text1 }));
s.addNotes('Twenty-five tests were executed with real results, seven of them on the live site: navigation, language switching and persistence, responsive layout at 360 pixels, the mobile menu, keyboard focus, alt text, links, a privacy scan, safe rendering, error handling, and Lighthouse. Lighthouse gave the home page 100 for accessibility, best practices and SEO, and it loads in 0.7 seconds on a throttled phone connection. In the user test, a friend did all six tasks on an iPhone 15 Pro Max without help, in one or two taps each. Cross-browser is partial: Chrome, the Safari engine and a real iPhone pass; Firefox and Android are still to do. The traceability table maps every acceptance criterion to a test.');

// ---------- 8. Challenges ----------
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Quality' });
s.addText('Challenges and how they were solved', { placeholder: 'title' });
const ch = [
  ['Content invisible after reload in KZ / RU', 'Reveal items already in view on the next frame (DEF-01)'],
  ['Header broke on a 360 px phone', 'Full-width language row under the name (DEF-02)'],
  ['Menu button label stayed in English', 'Translate the label when the page starts (REV-02)'],
  ['The AI cannot know my personal facts', 'Only confirmed facts; release check blocks placeholders'],
  ['A short, ambiguous first prompt', 'Context-engineered prompt template and AGENTS.md']
];
s.addText('Challenge', S({ objectName: 'Col head challenge', x: 0.5, y: 1.2, w: 4.3, h: 0.3, fontSize: 12, bold: true, color: C.accent3, charSpacing: 1 }));
s.addText('Solution', S({ objectName: 'Col head solution', x: 5.2, y: 1.2, w: 4.3, h: 0.3, fontSize: 12, bold: true, color: C.accent3, charSpacing: 1 }));
ch.forEach(([p, f], i) => {
  const y = 1.55 + i * 0.68;
  card(s, 'Problem ' + (i + 1), 0.5, y, 4.3, 0.56, C.background2);
  s.addText(p, S({ objectName: 'Problem text ' + (i + 1), x: 0.7, y, w: 3.9, h: 0.56, fontSize: 13, color: C.text1, valign: 'middle' }));
  s.addText('→', S({ objectName: 'Row arrow ' + (i + 1), x: 4.8, y, w: 0.4, h: 0.56, fontSize: 18, bold: true, color: C.accent2, align: 'center', valign: 'middle' }));
  card(s, 'Fix ' + (i + 1), 5.2, y, 4.3, 0.56, C.accent4);
  s.addText(f, S({ objectName: 'Fix text ' + (i + 1), x: 5.4, y, w: 3.9, h: 0.56, fontSize: 13, color: C.text1, valign: 'middle' }));
});
s.addNotes('The most serious defect: after reloading in Kazakh or Russian, the education timeline stayed invisible, because the animation started while the page was hidden. Testing in a real browser found it. Another challenge was honesty: the AI cannot know my achievements, so only facts I confirmed are on the site.');

// ---------- 9. Agentic review ----------
s = newSlide({ masterName: 'CONTENT', sectionTitle: 'Quality' });
s.addText('Agentic code review decisions', { placeholder: 'title' });
const rev = [
  ['3', 'Accepted', ['Safari < 14 fallback for the menu', 'Translated menu label on start', 'Full language names for screen readers'], C.accent1],
  ['1', 'Corrected', ['HSTS without includeSubDomains / preload: the parent domain is shared'], C.accent2],
  ['2', 'Rejected', ['Google Fonts: sends visitor data to a third party', 'JS-injected header: breaks navigation without JS'], C.accent3]
];
rev.forEach(([n, t, items, col], i) => {
  const x = 0.5 + i * 3.15;
  card(s, 'Review card ' + (i + 1), x, 1.3, 2.85, 3.6, C.background1);
  s.addText(n, S({ objectName: 'Review number ' + (i + 1), x: x + 0.25, y: 1.45, w: 0.9, h: 0.8, fontSize: 48, bold: true, color: col }));
  s.addText(t, S({ objectName: 'Review title ' + (i + 1), x: x + 1.1, y: 1.65, w: 1.6, h: 0.45, fontSize: 18, bold: true, color: C.text1 }));
  s.addText(items.map((it, k) => ({ text: it, options: { breakLine: k < items.length - 1 } })),
    S({ objectName: 'Review items ' + (i + 1), x: x + 0.25, y: 2.45, w: 2.4, h: 2.3, fontSize: 13, color: C.accent3, paraSpaceAfter: 6 }));
});
s.addNotes('I asked an agent to review the code against the requirements, security, accessibility and maintainability. I verified every finding: three accepted, one corrected, and two rejected because they conflicted with my privacy and graceful-failure requirements.');

// ---------- 10. Summary ----------
addSection({ title: 'Summary' });
s = newSlide({ masterName: 'DARK', sectionTitle: 'Summary' });
s.addText('Report summary and next steps', S({ objectName: 'Summary title', x: 0.6, y: 0.55, w: 8.8, h: 0.7, fontSize: 32, bold: true, color: C.background1 }));
const col = (x, head, items, color, name) => {
  s.addText(head, S({ objectName: name + ' head', x, y: 1.5, w: 4.1, h: 0.4, fontSize: 18, bold: true, color }));
  s.addText(items.map((it, k) => ({ text: it, options: { bullet: true, breakLine: k < items.length - 1 } })),
    S({ objectName: name + ' list', x, y: 2.0, w: 4.1, h: 2.9, fontSize: 14, color: C.background1, paraSpaceAfter: 8 }));
};
col(0.6, 'Done', [
  'Requirements, privacy review, design and UML before any code',
  'A static site in KZ, RU, EN and UZ; native speakers approved KZ and UZ',
  '25 tests incl. a user test (6/6 tasks), Lighthouse 100, 7 defects fixed',
  'Report T1–T8 with diagrams, test evidence and reflection'
], C.accent5, 'Done');
col(5.3, 'Next', [
  'Add links to my other projects',
  'Fix 2 small Lighthouse findings (DEF-08, DEF-09)',
  'Firefox and real phones; native-speaker check of new text',
  'Separate pages per language for search engines'
], C.accent2, 'Next');
s.addNotes('To summarise: the engineering process came first, the AI wrote code from it, and testing and review made it reliable. The site is live at assetnurdilla dot site dot je. Next I add project links, fix two small Lighthouse findings, test in Firefox and on real phones, and later generate separate pages per language for search engines. Thank you.');

(async () => {
  const out = process.env.OUT || path.join(ROOT, 'submission', '05_presentation.pptx');
  await pres.writeFile({ fileName: out });
  try {
    const { applyTheme } = require(process.env.APPLY_THEME || path.join(__dirname, 'apply_theme.js'));
    await applyTheme(out, THEME);
    console.log('Theme applied');
  } catch (e) {
    console.warn('applyTheme not available:', e.message);
  }
  console.log('Written', out);
})();
