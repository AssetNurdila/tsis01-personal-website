#!/usr/bin/env node
/*
 * Builds submission/03_AI_Evidence.pdf from a Claude Code session transcript (.jsonl).
 * Dev-only tool; nothing here is deployed.
 *
 *   node tools/build-evidence.mjs <transcript.jsonl>
 *
 * The evaluation page is taken from docs/T7_AI_Workflow_and_Review.md, section 3.
 *
 * Keeps: every prompt typed by the student (exact text) and every reply written by the AI
 * (exact text), in order, with time stamps. Tool calls are listed as one line each
 * (tool name + what it did). Tool outputs, hidden reasoning, app-injected system notes and
 * images are left out. Image attachments are marked as "[screenshot attached]".
 */
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NM = process.env.NM || join(ROOT, 'tools', 'node_modules');
const { marked } = createRequire(join(NM, 'noop.js'))('marked');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const transcript = process.argv[2];
if (!transcript) { console.error('usage: build-evidence.mjs <transcript.jsonl>'); process.exit(1); }

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stripSystem = s => s.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '')
  .replace(/<(command-[a-z-]+|local-command-[a-z-]+)>[\s\S]*?<\/\1>/g, '').trim();
// Shorten the machine-specific project path; hide any e-mail address that is not the public site address.
const clean = s => s
  .replace(/(?:\/Users\/[a-z0-9_]+|~)\/Library\/Application Support\/Claude\/scratch-workspaces\/[^"'`)\s]*?scratch-2026-11-28-8884f8/gi, '<project>')
  .replace(/\/(?:private\/)?tmp\/claude-[^\s"'`)]*/g, '<temp>')
  .replace(/\/Users\/[a-z0-9_]+/gi, '~')
  .replace(/\b[\w.+-]+@(?!kbtu\.kz|anthropic\.com)[\w-]+\.[\w.]+\b/g, '[e-mail hidden]')
  // A reply mentioned which characters the real hosting password contained; hide that detail.
  .replace(/Нижнее подчёркивание _ и другие символы не принимаются\. Если ваш настоящий пароль такой, уберите символ\./g, '[redacted: a detail about the hosting password]');

const fmtTime = iso => {
  const d = new Date(iso);
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

function toolLine(t) {
  const i = t.input || {};
  let what = i.description || i.action_summary || i.file_path || i.url || i.query || i.title || i.skill || '';
  if (!what && i.command) what = i.command.split('\n')[0].slice(0, 120);
  if (!what && i.items) what = 'task list: ' + i.items.map(x => x.content).join(' · ');
  if (!what && i.advance) what = 'next step';
  if (!what && i.recap) what = 'recap: ' + i.recap;
  if (!what && i.actions) what = i.actions.map(a => a.name).join(' → ');
  return `${t.name.replace(/^mcp__.*__/, '')}: ${clean(String(what))}`;
}

const entries = [];
let prompts = 0, replies = 0, tools = 0, pendingTools = [];
const flushTools = () => {
  if (pendingTools.length) { entries.push({ kind: 'tools', items: pendingTools }); pendingTools = []; }
};

for (const line of readFileSync(transcript, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  let o; try { o = JSON.parse(line); } catch { continue; }
  if (o.isSidechain || o.isMeta) continue;
  if (o.type === 'user') {
    if (o.isCompactSummary) { flushTools(); entries.push({ kind: 'note', text: 'The conversation became too long. The app summarised the earlier part automatically and the session continued.' }); continue; }
    const c = o.message.content;
    if (Array.isArray(c) && c.some(x => x.type === 'tool_result')) continue;
    const blocks = typeof c === 'string' ? [{ type: 'text', text: c }] : c;
    const text = blocks.filter(b => b.type === 'text').map(b => stripSystem(b.text)).filter(Boolean).join('\n');
    const imgs = blocks.filter(b => b.type === 'image').length;
    const docs = blocks.filter(b => b.type === 'document').length;
    if (text.startsWith('<task-notification>')) continue;
    if (/^\[Request interrupted/.test(text)) { flushTools(); entries.push({ kind: 'note', text: 'The student interrupted the AI here.' }); continue; }
    if (!text && !imgs && !docs) continue;
    flushTools();
    const att = [docs ? '[PDF attached]' : '', imgs ? `[${imgs} screenshot${imgs > 1 ? 's' : ''} attached — not reproduced: may show account details]` : ''].filter(Boolean).join(' ');
    prompts++;
    entries.push({ kind: 'prompt', n: prompts, time: o.timestamp, text: clean(text), att });
  } else if (o.type === 'assistant') {
    for (const b of o.message.content || []) {
      if (b.type === 'text' && b.text.trim()) {
        flushTools(); replies++;
        entries.push({ kind: 'reply', time: o.timestamp, text: clean(b.text) });
      } else if (b.type === 'tool_use') { tools++; pendingTools.push(toolLine(b)); }
    }
  }
}
flushTools();

const t7 = readFileSync(join(ROOT, 'docs', 'T7_AI_Workflow_and_Review.md'), 'utf8');
const sec3 = t7.slice(t7.indexOf('## 3.'), t7.indexOf('## 4.')).replace(/\n---\s*$/, '').replace(/^## 3\. My/, '# My');
const evaluation = marked.parse(sec3);
const promptIndex = entries.filter(e => e.kind === 'prompt')
  .map(e => `<tr><td>P${e.n}</td><td>${fmtTime(e.time)}</td><td>${esc(e.text.slice(0, 160))}${e.text.length > 160 ? '…' : ''} ${esc(e.att)}</td></tr>`).join('');

const body = entries.map(e => {
  if (e.kind === 'prompt') return `<div class="msg prompt"><div class="who">Prompt P${e.n} · Student · ${fmtTime(e.time)}</div><pre class="exact">${esc(e.text)}</pre>${e.att ? `<div class="att">${esc(e.att)}</div>` : ''}</div>`;
  if (e.kind === 'reply') return `<div class="msg reply"><div class="who">AI response · Claude Opus 5.5 · ${fmtTime(e.time)}</div>${marked.parse(e.text)}</div>`;
  if (e.kind === 'tools') return `<div class="tools"><div class="tl">AI actions (${e.items.length} tool call${e.items.length > 1 ? 's' : ''})</div><ul>${e.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
  return `<div class="note">${esc(e.text)}</div>`;
}).join('\n');

const times = entries.filter(e => e.time).map(e => e.time).sort();
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>03 AI Evidence — Asset Nurdilla</title>
<style>
  @page { size: A4; margin: 15mm 14mm 16mm; }
  body { font-family: -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif; font-size: 9pt; line-height: 1.42; color: #1c1b19; }
  h1 { font-size: 18pt; color: #0b6b74; margin: 0 0 3mm; } h2 { font-size: 12.5pt; margin: 6mm 0 2mm; } h3 { font-size: 10.5pt; margin: 4mm 0 1.5mm; }
  table { border-collapse: collapse; width: 100%; font-size: 8pt; margin: 2mm 0 4mm; } th, td { border: 1px solid #dcd6c8; padding: 1.2mm 1.8mm; text-align: left; vertical-align: top; } th { background: #eaf3f3; }
  tr { break-inside: avoid; }
  code { font-family: Menlo, Consolas, monospace; font-size: 7.8pt; background: #f1efe8; padding: 0 2px; border-radius: 3px; }
  pre { background: #f6f3ec; border: 1px solid #dcd6c8; border-radius: 5px; padding: 2.5mm; font-size: 7.4pt; white-space: pre-wrap; word-break: break-word; }
  pre code { background: none; padding: 0; }
  .page { break-before: page; }
  .msg { margin: 3mm 0; padding: 2.5mm 3.5mm; border-radius: 6px; }
  .prompt { background: #eaf3f3; border-left: 4px solid #0b6b74; break-inside: avoid; }
  .prompt pre.exact { background: #fff; font-size: 9pt; font-family: inherit; margin: 1mm 0 0; }
  .reply { background: #fff; border: 1px solid #dcd6c8; border-left: 4px solid #c8902e; }
  .who { font-size: 7.6pt; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #55534e; }
  .att { font-size: 8pt; color: #55534e; margin-top: 1mm; font-style: italic; }
  .tools { font-size: 7.2pt; color: #55534e; margin: 1.5mm 0 1.5mm 4mm; } .tools .tl { font-weight: 700; } .tools ul { margin: 0.5mm 0; padding-left: 5mm; } .tools li { margin: 0; word-break: break-word; }
  .note { font-size: 8pt; color: #7a4f0a; background: #fbf3e2; padding: 1.5mm 3mm; border-radius: 4px; margin: 2mm 0; }
  .cover dl { display: grid; grid-template-columns: 42mm 1fr; gap: 1.5mm 5mm; font-size: 10pt; } .cover dt { color: #55534e; } .cover dd { margin: 0; font-weight: 600; }
</style></head><body>
<section class="cover">
  <h1>03 — AI Evidence</h1>
  <p><strong>Software Engineering · TSIS #01: Vibe-Coded Personal Website</strong></p>
  <dl>
    <dt>Student</dt><dd>Asset Nurdilla · Information Systems, KBTU</dd>
    <dt>AI tool</dt><dd>Claude Code (Claude desktop app, Code tab)</dd>
    <dt>Model</dt><dd>Claude Opus 5.5 (claude-opus-5-5)</dd>
    <dt>Session</dt><dd>${fmtTime(times[0])} – ${fmtTime(times[times.length - 1])} (one session, local time)</dd>
    <dt>Contents</dt><dd>${prompts} prompts, ${replies} AI text responses, ${tools} recorded AI actions</dd>
    <dt>Website</dt><dd>https://assetnurdilla.site.je</dd>
    <dt>Repository</dt><dd>https://github.com/AssetNurdila/tsis01-personal-website</dd>
  </dl>
  <h2>How this file was made</h2>
  <p>Exported from the app's own session transcript with <code>tools/build-evidence.mjs</code> (in the repository). Prompts and AI responses are reproduced <strong>exactly</strong>, in order. Each AI response is followed by a one-line list of the actions it took (file edits, commands, browser checks). Left out on purpose: the raw output of those actions (very long), the model's hidden reasoning, notes that the app adds automatically, and screenshots sent to the AI (they showed the hosting dashboard). Local folder paths are shortened to <code>&lt;project&gt;</code>.</p>
  <h2>Index of prompts</h2>
  <table><tr><th>#</th><th>Time</th><th>Prompt (start)</th></tr>${promptIndex}</table>
</section>
<section class="page">${evaluation}</section>
<section class="page"><h1>Full conversation</h1>${body}</section>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), 'evidence-'));
const htmlPath = join(tmp, 'evidence.html');
writeFileSync(htmlPath, html);
if (process.env.KEEP_HTML) writeFileSync(process.env.KEEP_HTML, html);
const out = join(ROOT, 'submission', '03_AI_Evidence.pdf');
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer',
  `--user-data-dir=${join(tmp, 'profile')}`, `--print-to-pdf=${out}`, pathToFileURL(htmlPath).href], { stdio: 'ignore' });
rmSync(tmp, { recursive: true, force: true });
console.log(`Written ${out}: ${prompts} prompts, ${replies} replies, ${tools} tool calls`);
