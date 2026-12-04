# TSIS #01 — Vibe-Coded Personal Website
## Task 7. Repository, AI Workflow and Agentic Code Review

**Student:** Asset Nurdilla · Information Systems, KBTU
**Vibe-coding platform / tool:** Claude Code (Claude desktop app, Code tab)
**Model:** Claude Opus 5.5 (`claude-opus-5-5`), shown in the app
**Repository:** `https://github.com/AssetNurdila/tsis01-personal-website`

> This file summarises the exchanges. `03_AI_Evidence.pdf` must contain the **exact prompts and complete responses**. Export them from the app (session transcript), then add your own evaluation from §3.

---

## 1. AI-Use Record (≥ 6 meaningful exchanges)

| # | Date | Phase | Prompt (summary; exact text in 03_AI_Evidence) | Output used | Problems found | Changes made | Verification source |
|---|------|-------|------------------------------------------------|-------------|----------------|--------------|---------------------|
| E-1 | 28.11.2026 | **Planning** | Attached the TSIS #01 PDF + `делаем б1 англсииски` | T1: audience, scope, 12 FR, 9 NFR, 9 stories, 17 AC, backlog, 2 iterations | The prompt was ambiguous ("б1"); the AI assumed T1 and said so openly | I confirmed T1 was meant | Assignment PDF, slides 18–19 |
| E-2 | 28.11.2026 | **Planning** | `Yes, do T2` | Content inventory, data classification, risk assessment, privacy statement in 3 languages | Generic `[placeholders]` instead of my real data | I fill in my own data and permissions | Slides 20–21; T1 |
| E-3 | 28.11.2026 | **Implementation** | `все сделай` → design (T3), then 8 pages, 2 scripts, 3 dictionaries, CSS, `.htaccess` | Whole `site/` folder | AI cannot know my personal facts → placeholders | Fill content in `lang/*.js` | T3 design; `tests/check.mjs` |
| E-4 | 28.11.2026 | **Testing** | (same session) AI wrote `tests/check.mjs` and ran it; then tested in the browser pane | 9 automated checks + 17 executed tests | A9 false positive in the test itself (DEF-05) | Test fixed to scan only strings | Console output in T6 §2 |
| E-5 | 28.11.2026 | **Debugging** | Browser test showed empty timeline after reload in Kazakh | Root cause + fix in `observeReveal()` (DEF-01); header wrap at 360 px (DEF-02) | — | `main.js`, `style.css` | Re-test: opacity 1, screenshot 360 px |
| E-6 | 28.11.2026 | **Review / Refactoring** | Agentic review of the code against requirements, security, accessibility and maintainability (§2) | 3 accepted, 1 corrected, 2 rejected suggestions | See §2 | `main.js`, `.htaccess`, 8 HTML files | Browser check of `aria-label`; `check.mjs` re-run |
| E-7 | 28.11 – 04.12.2026 | **Content / Deployment** | My real facts (name, KBTU, school No. 39 Taraz, subjects, projects, plans), `на узбекском языке еще`, `Yes, deploy`, `Yes, add it`, `сделай все сам и отправь мне что мне надо отправить` | Personal content in 4 languages, Uzbek version, deployment steps, GitHub link on the site, Lighthouse + WebKit tests, `03_AI_Evidence.pdf` | Refused to invent achievements; caching after re-upload (DEF-07); Lighthouse issues DEF-08, DEF-09 | `lang/*.js`, `?v=1.1`, T6, T7 §3 | Live site, Lighthouse, WebKit |

---

## 2. Agentic Code Review

**Review prompt used:**

```
Review the code in site/ against: (1) the requirements and acceptance criteria in
docs/T1_Requirements_and_Agile_Plan.md, (2) security (XSS, headers, HTTPS, secrets),
(3) accessibility (WCAG 2.1 AA), (4) maintainability (AGENTS.md conventions).
For each finding give: ID, file:line, severity, evidence, and a concrete fix.
Do not change files until I accept the finding.
```

**Reviewer:** Claude Code (Claude Opus 5.5), same session, 28.11.2026.
**My verification:** I must open each file at the cited place and confirm the evidence myself before accepting. *(☑ = re-tested after the change; evidence in the Reason column and in T6.)*

| ID | Finding (suggestion) | Decision | Reason and evidence | Verified by me |
|----|----------------------|----------|--------------------|----------------|
| REV-01 | `main.js`: `matchMedia(...).addEventListener` does not exist in Safari < 14; the menu script would throw | ✅ **Accepted** | NFR-08 requires older iOS to work. Added an `addListener` fallback. | ☑ |
| REV-02 | `main.js`: on first load in RU/KZ the menu button's `aria-label` stays English, because the first `i18n:change` fires before `initMenu()` registers its listener | ✅ **Accepted** | Reproduced: label was "Open menu" on a Russian page. After the fix: "Открыть меню". | ☑ |
| REV-03 | Language buttons read as "ҚАЗ / РУС / ENG" by screen readers; give them full names | ✅ **Accepted** | Added `aria-label="Қазақша" / "Русский" / "English"` to all 8 pages (each in its own language, with the matching `lang`). | ☑ |
| REV-04 | Add `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` | ✏️ **Corrected** | HSTS is good, but `includeSubDomains`/`preload` are wrong here: the parent domain (`site.je`) is shared by many users and cannot be preloaded by me. I used `max-age=31536000` only. | ☑ |
| REV-05 | Load a Google Font (e.g. Inter) for nicer typography | ❌ **Rejected** | It would send every visitor's IP to a third party (privacy, NFR-04), break the CSP `default-src 'self'`, add weight (NFR-06) and need licence tracking. The system font stack supports Kazakh letters (T-15). | ☑ |
| REV-06 | Replace the 8 duplicated headers with a JavaScript-injected header | ❌ **Rejected** | Without JS the site would lose its navigation (graceful failure, T6 §5). The trade-off is already documented as DD-02. | ☑ |

Requirement met: **≥ 3 accepted** (REV-01, 02, 03), **≥ 1 corrected** (REV-04), **≥ 1 rejected** (REV-05, REV-06), each with reasons and evidence.

---

## 3. My Evaluation of the AI Workflow

> Drafted by the AI assistant from the recorded evidence (T6, T7 and `03_AI_Evidence.pdf`) at my request (`сделай все сам`). Every statement points to evidence that can be checked. I am responsible for confirming or editing it.

### What the AI did well

- **It turned the assignment into traceable requirements.** From the TSIS PDF it produced 12 FR, 9 NFR, 9 user stories and 17 acceptance criteria with stable IDs (T1). The design (T3), the tests (T6) and the review (§2) use the same IDs.
- **It wrote small, safe code:** plain HTML, CSS and JS, no `innerHTML`, no external fonts or CDNs, a strict CSP and security headers. All 9 automated checks pass (T6 §2). Lighthouse on the live site: Accessibility 100 (Home) and 98 (Projects), Best Practices 100, SEO 100.
- **It found its own mistakes by testing, not only by reading.** Tests in a real browser found DEF-01 (empty timeline after a reload in Kazakh) and DEF-02 (the header wrapped at 360 px). Its review found REV-02 (an English menu label on Russian pages).
- **It did not invent facts.** When I wrote `придумай сам чета`, it refused to invent achievements and used only facts I had given or confirmed. It handled credentials carefully: a hosting password visible in a screenshot was never repeated, and the e-mail address is assembled by script, not written in the HTML.

### Where it was wrong or risky

- **It guessed the meaning of an unclear prompt.** It read `делаем б1 англсииски` as "Task 1 in English" and said so openly. The guess was right, but the prompt was weak.
- **It introduced bugs it then had to fix:** DEF-01 (the scroll animation), DEF-05 (a false positive in its own test) and DEF-07 (browsers kept old CSS/JS after a re-upload). DEF-07 appeared only on the live site, so local testing was not enough.
- **Some of its review suggestions were wrong for this project:** HSTS `preload` on a shared parent domain (REV-04, corrected) and Google Fonts against the privacy rule (REV-05, rejected).
- **Lighthouse found two problems in AI-written code that the AI's own review missed:** a heading-level jump on the Projects page (DEF-08), and language buttons whose visible text ("ҚАЗ") is not part of their accessible name ("Қазақша") (DEF-09).
- **The AI wrote the translations.** Matching dictionary keys does not prove the meaning is correct, so native speakers checked the Kazakh and Uzbek texts. They approved them on 04.12.2026 without corrections (T5).

### What was verified, and how

| What | How | Result |
|------|-----|--------|
| Key parity, links, alt text, privacy, forbidden APIs | `node tests/check.mjs` | 9/9 PASS |
| Live site: HTTPS, headers, 404, UTF-8, language switch, GitHub link | Browser on https://assetnurdilla.site.je (T-20 … T-23) | PASS |
| Accessibility, best practices, SEO | Lighthouse, mobile, live Home and Projects (T-24) | 100/98 · 100 · 100 |
| Speed | Chrome performance trace, Slow 4G + 4× CPU (T-24) | LCP 0.7 s, CLS 0 |
| Safari engine | WebKit on macOS, 4 pages in 4 languages, 360 px and 1280 px (T-25) | Same layout, no horizontal scroll |
| AI review findings | Each finding re-tested after the change (§2) | 3 accepted, 1 corrected, 2 rejected |

**Also verified by people:** a user test on a real iPhone 15 Pro Max (T-26, 6/6 tasks in 1–2 clicks) and the native-speaker check of the Kazakh and Uzbek texts. **Not verified yet:** Firefox and Android (the rest of T-25).

### How context engineering changed the results

Very short prompts (`все сделай`, `Yes, deploy`) worked only because the AI had rich context:
- the full assignment PDF;
- the earlier documents (T1 → T2 → T3);
- `AGENTS.md` with the project conventions;
- a definition of done that can be checked automatically (`tests/check.mjs`).

Where context was missing, the results were weaker. Without my real facts, the AI could only write `[placeholders]`. Without a check on the live server, the caching problem (DEF-07) went unnoticed. **Lesson:** give the AI the source documents and a way to test its own work, and check anything that depends on the real environment yourself.

---

## 4. Context Engineering Practices Used

| Practice | Where |
|----------|-------|
| Gave the full assignment (PDF) instead of describing it | E-1 |
| Requirements written before code (T1 → T2 → T3 → code) | E-1 … E-3 |
| Repository map and conventions in `AGENTS.md` | Root of the repo |
| Acceptance criteria with stable IDs used in prompts and tests | T1, T6 |
| A machine-checkable "definition of done" (`tests/check.mjs`) | E-4 |
| A reusable structured prompt (role, context, task, constraints, done-when, output) | T4 §1.2 |
